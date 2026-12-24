/**
 * build-schedule.js — writes the crawlable "2027 Rave Schedule" into
 * calendar.html, built from js/data.js festivals.
 *
 * Called by generate-sitemap.js (so the sitemap Action rebuilds it on every
 * data.js push). It fills two regions in calendar.html:
 *   <!-- GEN:SCHEDULE-SCHEMA -->  Event JSON-LD (confirmed dates only) in <head>
 *   <!-- GEN:SCHEDULE -->         month-by-month tables + quick lists in <body>
 * It also writes the same Event JSON-LD into each festivals/*.html detail page
 * (<!-- GEN:EVENT-SCHEMA -->) and the /events graph into events.html
 * (<!-- GEN:EVENTS-SCHEMA -->), and the by-state list into raves-near-me.html
 * (<!-- GEN:NEAR-ME -->). All Event objects come from js/event-schema.js.
 * Never hand-edit inside those markers: they're overwritten.
 *
 * Why: /calendar ranks for "rave schedule 2027", but the interactive calendar
 * is drawn by JS, so the raw HTML search engines read had almost no festivals.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { buildEventSchema, eventSchemaScript } = require('./js/event-schema.js');
const { buildEventList, isPast, upcomingInYear, NEAR_ME_YEAR } = require('./js/events-data.js');

const SITE = 'https://plurgasm.com';
const YEAR = 2027;
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const REGIONS = [
  ['northeast', 'Northeast'], ['southeast', 'Southeast'], ['midwest', 'Midwest'],
  ['west', 'West Coast'], ['southwest', 'Southwest'], ['canada', 'Canada'], ['international', 'International']
];
const BASS = new Set(['Bass', 'Dubstep', 'Riddim', 'DnB']);

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
// Festival names stay as stored (ALL CAPS is the site convention).
const nice = name => String(name);
function status(f) {
  if (/\bTB[AD]\b/i.test(f.dates)) return 'tbd';
  if (/\(est\)/i.test(f.dates)) return 'est';
  return 'ok';
}
function cleanDates(f) { return String(f.dates).replace(/\s*\(est\)\s*/i, '').trim(); }
function festHref(root, f) {
  if (f.detailPage) {
    const rel = f.detailPage.replace(/^\/+/, '').replace(/\.html$/, '');
    if (fs.existsSync(path.join(root, rel + '.html'))) return '/' + rel;
  }
  return f.url || '';
}
function link(root, f) {
  const href = festHref(root, f);
  const ext = /^https?:/i.test(href);
  return href
    ? `<a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(nice(f.name))}</a>`
    : esc(nice(f.name));
}
// "Last updated" = date data.js last changed (stable between runs, so the
// generator doesn't create a diff every day). Falls back to today.
function lastUpdated(root) {
  try {
    const d = execSync('git log -1 --format=%cs -- js/data.js', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch (e) { /* no git */ }
  return new Date().toISOString().slice(0, 10);
}
function prettyDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return MONTHS[m - 1] + ' ' + d + ', ' + y;
}

function eventsFor(data) {
  const start = YEAR + '-01-01', end = (YEAR + 1) + '-01-01';
  return (data.festivals || [])
    .filter(f => f && f.sortDate && f.endDate && f.endDate >= start && f.sortDate < end)
    .sort((a, b) => a.sortDate.localeCompare(b.sortDate) || a.name.localeCompare(b.name));
}

function buildSchema(data, events) {
  const graph = events.map(f => buildEventSchema(f, data.organizers)).filter(Boolean);
  return { html: eventSchemaScript({ '@context': 'https://schema.org', '@graph': graph }), count: graph.length };
}

// Event JSON-LD on each festival detail page, between GEN:EVENT-SCHEMA markers
// just before </head> (added on first run). No confirmed dates = empty markers.
function buildDetailSchemas(root, data) {
  const withSchema = [], skipped = [], missing = [];
  (data.festivals || []).filter(f => f && f.detailPage).forEach(f => {
    const fp = path.join(root, f.detailPage.replace(/^\/+/, '').replace(/\.html$/, '') + '.html');
    if (!fs.existsSync(fp)) { missing.push(f.id); return; }
    const ev = buildEventSchema(f, data.organizers);
    const inner = ev ? eventSchemaScript(Object.assign({ '@context': 'https://schema.org' }, ev)) : '';
    let src = fs.readFileSync(fp, 'utf8');
    if (src.includes('<!-- GEN:EVENT-SCHEMA -->')) {
      src = fill(src, 'EVENT-SCHEMA', inner);
    } else {
      if (!src.includes('</head>')) throw new Error('build-schedule: no </head> in ' + fp);
      const eol = src.includes('\r\n') ? '\r\n' : '\n';
      src = src.replace('</head>', () => '<!-- GEN:EVENT-SCHEMA -->' + inner + '<!-- /GEN:EVENT-SCHEMA -->' + eol + '</head>');
    }
    fs.writeFileSync(fp, src, 'utf8');
    (ev ? withSchema : skipped).push(f.id);
  });
  return { withSchema, skipped, missing };
}

// Event JSON-LD for /events: every upcoming festival and event with real dates.
// TBA events are skipped (buildEventSchema also returns null for them).
function buildEventsSchema(root, data) {
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const graph = buildEventList(data)
    .filter(ev => !ev.tba && !isPast(ev, today))
    .sort((a, b) => a.startDate.localeCompare(b.startDate) || a.name.localeCompare(b.name))
    .map(ev => buildEventSchema(ev.schemaSource, data.organizers))
    .filter(Boolean);
  const fp = path.join(root, 'events.html');
  const inner = graph.length ? eventSchemaScript({ '@context': 'https://schema.org', '@graph': graph }) : '';
  fs.writeFileSync(fp, fill(fs.readFileSync(fp, 'utf8'), 'EVENTS-SCHEMA', inner), 'utf8');
  return { schemaEvents: graph.length };
}

function buildBody(root, data, events) {
  const updated = lastUpdated(root);
  const byMonth = {};
  events.forEach(f => {
    const iso = f.sortDate < YEAR + '-01-01' ? YEAR + '-01-01' : f.sortDate;   // NYE etc. -> January
    const m = Number(iso.split('-')[1]) - 1;
    (byMonth[m] = byMonth[m] || []).push(f);
  });
  const confirmed = events.filter(f => status(f) === 'ok').length;
  const badge = f => ({ ok: '<span class="sch-st sch-ok">Confirmed</span>', est: '<span class="sch-st sch-est">Expected</span>', tbd: '<span class="sch-st sch-tbd">Dates TBA</span>' })[status(f)];

  const monthsHtml = Object.keys(byMonth).map(Number).sort((a, b) => a - b).map(m => `
  <h3 id="schedule-${MONTHS[m].toLowerCase()}">${MONTHS[m]}</h3>
  <table class="sch-table">
    <thead><tr><th>Dates</th><th>Festival</th><th>Location</th><th>Genres</th><th>Status</th></tr></thead>
    <tbody>${byMonth[m].map(f => `
      <tr><td data-l="Dates">${esc(cleanDates(f))}</td><td data-l="Festival">${link(root, f)}</td><td data-l="Location">${esc(f.location)}</td><td data-l="Genres">${esc((f.genres || []).join(', '))}</td><td data-l="Status">${badge(f)}</td></tr>`).join('')}
    </tbody>
  </table>`).join('');

  const bass = events.filter(f => (f.genres || []).some(g => BASS.has(g)));
  const regionsHtml = REGIONS.map(([id, label]) => {
    const list = events.filter(f => f.region === id);
    if (!list.length) return '';
    return `<li><strong>${label}:</strong> ${list.map(f => link(root, f) + ' <span class="sch-d">(' + esc(cleanDates(f)) + ')</span>').join(', ')}</li>`;
  }).join('');

  const skipping = (data.festivals || []).filter(f => f.sortDate >= (YEAR + 1) + '-01-01' && /No \d{4} edition|no \d{4}/i.test(f.dates + ' ' + (f.warning || '')));
  const skipHtml = skipping.length
    ? `<p class="sch-note"><strong>Not happening in ${YEAR}:</strong> ${skipping.map(f => esc(nice(f.name)) + (f.warning ? ' (' + esc(f.warning.replace(/\.$/, '')) + ')' : '')).join('; ')}.</p>`
    : '';

  return `
<section class="sch" id="rave-schedule-${YEAR}" aria-labelledby="sch-title">
  <h2 id="sch-title" class="sch-title">${YEAR} Rave Schedule: Every Festival by Month</h2>
  <p class="sch-updated">Last updated <time datetime="${updated}">${prettyDate(updated)}</time> · ${events.length} festivals · ${confirmed} with confirmed dates</p>
  <p class="sch-intro">Here is the full ${YEAR} rave and festival schedule, month by month. <strong>Confirmed</strong> means the festival has announced its ${YEAR} dates. <strong>Dates TBA</strong> means the ${YEAR} dates are not official yet; those festivals sit in the month their last edition ran. Use the calendar above to filter by region, genre or distance, or tap a festival for the full guide.</p>
  <div class="sch-jump">${Object.keys(byMonth).map(Number).sort((a, b) => a - b).map(m => `<a href="#schedule-${MONTHS[m].toLowerCase()}">${MONTHS[m].slice(0, 3)}</a>`).join('')}</div>
  ${monthsHtml}
  ${skipHtml}

  <h3 id="bass-schedule-${YEAR}">${YEAR} Bass &amp; Dubstep Festival Schedule</h3>
  <ul class="sch-list">${bass.map(f => `<li>${link(root, f)} <span class="sch-d">${esc(cleanDates(f))} · ${esc(f.location)}</span></li>`).join('')}</ul>

  <h3 id="schedule-by-region-${YEAR}">${YEAR} Rave Schedule by Region</h3>
  <ul class="sch-list sch-regions">${regionsHtml}</ul>

  <p class="sch-note">Want the story behind the dates? Read our <a href="/posts/us-rave-festival-season-2027-dates/">${YEAR} festival season guide</a>. Know a date we are missing? <a href="/submit">Submit an event</a>.</p>
</section>`;
}

function fill(src, name, inner) {
  const re = new RegExp('(<!-- GEN:' + name + ' -->)[\\s\\S]*?(<!-- /GEN:' + name + ' -->)');
  if (!re.test(src)) throw new Error('build-schedule: marker GEN:' + name + ' not found in calendar.html');
  return src.replace(re, (m, a, b) => a + inner + b);
}

/** Fill calendar.html. Returns { festivals, schemaEvents }. */
function buildSchedule(root, data) {
  const fp = path.join(root, 'calendar.html');
  const events = eventsFor(data);
  const schema = buildSchema(data, events);
  let src = fs.readFileSync(fp, 'utf8');
  src = fill(src, 'SCHEDULE-SCHEMA', schema.html);
  src = fill(src, 'SCHEDULE', buildBody(root, data, events));
  fs.writeFileSync(fp, src, 'utf8');
  return { festivals: events.length, schemaEvents: schema.count };
}

const STATE_NAMES = {
  AL:'Alabama', AK:'Alaska', AZ:'Arizona', AR:'Arkansas', CA:'California', CO:'Colorado', CT:'Connecticut', DE:'Delaware',
  DC:'Washington DC', FL:'Florida', GA:'Georgia', HI:'Hawaii', ID:'Idaho', IL:'Illinois', IN:'Indiana', IA:'Iowa', KS:'Kansas',
  KY:'Kentucky', LA:'Louisiana', ME:'Maine', MD:'Maryland', MA:'Massachusetts', MI:'Michigan', MN:'Minnesota', MS:'Mississippi',
  MO:'Missouri', MT:'Montana', NE:'Nebraska', NV:'Nevada', NH:'New Hampshire', NJ:'New Jersey', NM:'New Mexico', NY:'New York',
  NC:'North Carolina', ND:'North Dakota', OH:'Ohio', OK:'Oklahoma', OR:'Oregon', PA:'Pennsylvania', RI:'Rhode Island',
  SC:'South Carolina', SD:'South Dakota', TN:'Tennessee', TX:'Texas', UT:'Utah', VT:'Vermont', VA:'Virginia', WA:'Washington',
  WV:'West Virginia', WI:'Wisconsin', WY:'Wyoming',
  AB:'Alberta', BC:'British Columbia', MB:'Manitoba', NB:'New Brunswick', NL:'Newfoundland', NS:'Nova Scotia', ON:'Ontario',
  PE:'Prince Edward Island', QC:'Quebec', SK:'Saskatchewan'
};

// Crawlable "raves by state" list on /raves-near-me. The page's map and distance
// list are drawn by JS, so this is what search engines read. data-end lets the
// page hide an event that ended after the last build.
function buildNearMe(root, data) {
  const today = new Date().toISOString().slice(0, 10);
  const items = upcomingInYear(data, NEAR_ME_YEAR, today);
  const groups = {};
  items.forEach(ev => {
    const label = STATE_NAMES[ev.state] || ev.country || ev.state || 'Location TBA';
    (groups[label] = groups[label] || []).push(ev);
  });
  const abroad = l => !Object.values(STATE_NAMES).includes(l);
  const labels = Object.keys(groups).sort((a, b) => (abroad(a) - abroad(b)) || a.localeCompare(b));
  const slug = l => 'raves-in-' + l.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const fmt = iso => { const [, m, d] = iso.split('-').map(Number); return MONTHS[m - 1].slice(0, 3) + ' ' + d; };
  const when = ev => {
    const s = ev.schemaSource;
    if (s.dates) return cleanDates(s);
    return fmt(ev.startDate) + (ev.endDate !== ev.startDate ? ' to ' + fmt(ev.endDate) : '') + ', ' + ev.startDate.slice(0, 4);
  };
  const href = ev => ev.schemaSource.dates ? festHref(root, ev.schemaSource) : (ev.infoUrl || ev.ticketUrl);
  const anchor = ev => {
    const h = href(ev);
    return h ? `<a href="${esc(h)}"${/^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : ''}>${esc(ev.name)}</a>` : esc(ev.name);
  };
  const html = `
<div class="sch-jump">${labels.map(l => `<a href="#${slug(l)}">${esc(l)}</a>`).join('')}</div>
${labels.map(l => `<div class="nm-state"><h3 id="${slug(l)}">Raves in ${esc(l)}</h3>
<ul class="sch-list">${groups[l].map(ev => `<li data-end="${ev.tba ? '' : ev.endDate}">${anchor(ev)} <span class="sch-d">${esc(when(ev))} · ${esc([ev.venue, ev.city].filter((v, i, a) => v && a.indexOf(v) === i).join(', '))}</span></li>`).join('')}</ul></div>`).join('\n')}
`;
  const fp = path.join(root, 'raves-near-me.html');
  fs.writeFileSync(fp, fill(fs.readFileSync(fp, 'utf8'), 'NEAR-ME', html), 'utf8');
  return { events: items.length, states: labels.length };
}

module.exports = { buildSchedule, buildDetailSchemas, buildEventsSchema, buildNearMe };
