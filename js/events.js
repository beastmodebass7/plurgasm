/* events.js: the /events page. Needs data.js, event-schema.js and events-data.js first. */
(function () {
  'use strict';

  var PAGE_SIZE = 20;
  var ORG_LIMIT = 8;       // organizer chips shown before "+ N more"
  var MAX_ARTISTS = 6;
  var VIEWS = ['upcoming', 'past', 'all'];
  var SORTS = ['date', 'name', 'city', 'state'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  var $ = function (id) { return document.getElementById(id); };
  var listEl = $('ev-list');
  if (!listEl) return;

  var P = window.PlurEvents;
  if (!P || !window.PLURGASM_DATA) {
    listEl.innerHTML = '<p class="ev-empty">Something went wrong loading events. Try reloading the page.</p>';
    return;
  }

  var events = P.buildEventList(window.PLURGASM_DATA);
  // Local date, not UTC: an event stays "upcoming" until its last day is over for the visitor.
  var now = new Date();
  var TODAY = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  events.forEach(function (ev) {
    ev.haystack = P.fold([ev.name, ev.artists.join(' | '), ev.venue, ev.city].join(' | '));
    ev.tagSlugs = ev.tags.map(P.slug);
    ev.orgSlug = ev.organizer ? P.slug(ev.organizer) : '';
    ev.past = P.isPast(ev, TODAY);
  });

  /* ── FILTER OPTIONS (built from the data) ── */

  // slug -> label for every tag we know about, split into the filter rows.
  var tagLabels = {}, tagGroupOf = {};
  function addTag(label, group) {
    var s = P.slug(label);
    if (!tagLabels[s]) { tagLabels[s] = label; tagGroupOf[s] = group; }
  }
  P.TYPE_TAGS.forEach(function (t) { addTag(t, 'type'); });
  P.GENRE_TAGS.forEach(function (t) { addTag(t, 'genre'); });
  P.SCENE_TAGS.forEach(function (t) { addTag(t, 'scene'); });
  events.forEach(function (ev) { ev.tags.forEach(function (t) { addTag(t, 'other'); }); });

  var usedTags = {}, states = {}, orgs = {};
  events.forEach(function (ev) {
    ev.tagSlugs.forEach(function (s) { usedTags[s] = true; });
    if (ev.state) states[ev.state] = true;
    if (ev.orgSlug) {
      orgs[ev.orgSlug] = orgs[ev.orgSlug] || { value: ev.orgSlug, label: ev.organizer, count: 0 };
      orgs[ev.orgSlug].count++;
    }
  });

  /* ── STATE ── choices are OR within a row, AND across rows ── */
  var state;
  function emptyState() {
    return { view: 'upcoming', sort: 'date', from: '', to: '', q: '', tag: [], state: [], org: [] };
  }
  var shown = PAGE_SIZE;
  var orgsExpanded = false;

  function isDate(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = new Date(s + 'T00:00:00Z');
    return !isNaN(d) && d.toISOString().slice(0, 10) === s;
  }

  function readUrl() {
    var p = new URLSearchParams(location.search);
    var many = function (key) {
      return p.getAll(key).join(',').split(',').map(function (v) { return v.trim(); }).filter(Boolean);
    };
    var unique = function (a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); };
    var s = emptyState();
    if (VIEWS.indexOf(p.get('view')) !== -1) s.view = p.get('view');
    if (SORTS.indexOf(p.get('sort')) !== -1) s.sort = p.get('sort');
    if (isDate(p.get('from') || '')) s.from = p.get('from');
    if (isDate(p.get('to') || '')) s.to = p.get('to');
    s.q = (p.get('q') || '').trim();
    s.tag = unique(many('tag').map(P.slug).filter(function (v) { return Object.prototype.hasOwnProperty.call(tagLabels, v); }));
    s.state = unique(many('state').map(function (v) { return v.toUpperCase(); }).filter(function (v) { return /^[A-Z]{2}$/.test(v); }));
    s.org = unique(many('org').map(P.slug).filter(function (v) { return Object.prototype.hasOwnProperty.call(orgs, v); }));
    return s;
  }

  // Written by hand so shared links stay readable. Other params (utm_* etc.) are kept.
  function writeUrl() {
    var other = new URLSearchParams(location.search);
    ['view', 'sort', 'from', 'to', 'q', 'tag', 'state', 'org'].forEach(function (k) { other.delete(k); });
    var parts = [];
    if (state.view !== 'upcoming') parts.push('view=' + state.view);
    if (state.sort !== 'date') parts.push('sort=' + state.sort);
    ['state', 'tag', 'org'].forEach(function (k) { if (state[k].length) parts.push(k + '=' + state[k].join(',')); });
    if (state.from) parts.push('from=' + state.from);
    if (state.to) parts.push('to=' + state.to);
    if (state.q.trim()) parts.push('q=' + encodeURIComponent(state.q.trim()));
    if (other.toString()) parts.push(other.toString());
    try {
      history.replaceState(history.state, '', location.pathname + (parts.length ? '?' + parts.join('&') : '') + location.hash);
    } catch (e) { console.error('replaceState failed:', e); }
  }

  /* ── FILTER + SORT ── */
  function rangeInverted() { return !!(state.from && state.to && state.from > state.to); }

  function matches(ev) {
    if (state.view === 'upcoming' && ev.past) return false;
    if (state.view === 'past' && !ev.past) return false;

    if (state.from || state.to) {
      // No announced dates means it can't be placed in a date range.
      if (ev.tba || rangeInverted()) return false;
      // Any overlap with the range counts.
      if (state.from && ev.endDate < state.from) return false;
      if (state.to && ev.startDate > state.to) return false;
    }

    var tagsOk = ['type', 'genre', 'scene', 'other'].every(function (group) {
      var wanted = state.tag.filter(function (s) { return tagGroupOf[s] === group; });
      return !wanted.length || wanted.some(function (s) { return ev.tagSlugs.indexOf(s) !== -1; });
    });
    if (!tagsOk) return false;
    if (state.state.length && state.state.indexOf(ev.state) === -1) return false;
    if (state.org.length && state.org.indexOf(ev.orgSlug) === -1) return false;

    return P.fold(state.q).split(' ').every(function (word) { return ev.haystack.indexOf(word) !== -1; });
  }

  function text(a, b) { return a.localeCompare(b, 'en', { sensitivity: 'base' }); }
  // Blank values (no state, no city) go last.
  function textBlankLast(a, b) { return (!a - !b) || text(a, b); }

  // Upcoming soonest first, then Dates TBA (A to Z), then past with the most recent first.
  function byDate(a, b) {
    var bucket = function (e) { return e.past ? 2 : e.tba ? 1 : 0; };
    var diff = bucket(a) - bucket(b);
    if (diff) return diff;
    if (a.tba) return text(a.name, b.name);
    var order = a.startDate.localeCompare(b.startDate);
    return (a.past ? -order : order) || text(a.name, b.name);
  }

  var SORTERS = {
    date: byDate,
    name: function (a, b) { return text(a.name, b.name) || byDate(a, b); },
    city: function (a, b) { return textBlankLast(a.city, b.city) || byDate(a, b); },
    state: function (a, b) { return textBlankLast(a.state, b.state) || textBlankLast(a.city, b.city) || byDate(a, b); }
  };

  /* ── CARD ── */
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Only web links and site paths ever reach an href or src.
  function safeUrl(u) { return /^(https?:\/\/|\/)/i.test(u || '') ? u : ''; }

  // Dates are read as UTC parts so they never shift a day in US time zones.
  function dayParts(iso) {
    var d = new Date(iso + 'T00:00:00Z');
    return { text: DAYS[d.getUTCDay()] + ', ' + MONTHS[d.getUTCMonth()].slice(0, 3) + ' ' + d.getUTCDate(), year: d.getUTCFullYear() };
  }

  function dateLabel(ev) {
    if (ev.tba) return 'Dates TBA';
    if (ev.dateText) return ev.dateText;
    var a = dayParts(ev.startDate), b = dayParts(ev.endDate);
    if (ev.startDate === ev.endDate) return a.text + ', ' + a.year;
    return a.text + (a.year !== b.year ? ', ' + a.year : '') + ' - ' + b.text + ', ' + b.year;
  }

  function placeLabel(ev) {
    // "Black Rock City, NV", not the same name twice.
    var city = P.fold(ev.city) === P.fold(ev.venue) ? '' : ev.city;
    return [ev.venue, city, ev.state || ev.country].filter(Boolean).join(', ');
  }

  function initials(name) {
    var words = name.split(/[\s\/&+.,:-]+/).filter(function (w) { return w && w.toLowerCase() !== 'x'; });
    return words.slice(0, 3).map(function (w) { return Array.from(w)[0]; }).join('').toUpperCase();
  }

  function gradient(id) {
    var n = 0;
    for (var i = 0; i < id.length; i++) n = (n + id.charCodeAt(i)) % 4;
    return 'ev-g' + n;
  }

  // Outside links open in a new tab; `newTab` forces it (Tickets).
  function link(href, label, cls, name, newTab) {
    var blank = newTab || /^https?:/i.test(href);
    return '<a class="' + cls + '" href="' + esc(href) + '"' + (blank ? ' target="_blank" rel="noopener"' : '') +
      (name ? ' aria-label="' + esc(label + ': ' + name) + '"' : '') + '>' + esc(label) + '</a>';
  }

  function card(ev) {
    var tickets = safeUrl(ev.ticketUrl);
    var info = safeUrl(ev.detailPage) || safeUrl(ev.infoUrl);
    var showTickets = tickets && !ev.past && !ev.note;
    // Don't show two buttons that open the same page.
    var showInfo = info && !(showTickets && info === tickets);
    var image = safeUrl(ev.image);
    var artists = ev.artists.slice(0, MAX_ARTISTS).join(', ') + (ev.artists.length > MAX_ARTISTS ? ' + more' : '');
    var place = placeLabel(ev);

    return '<article class="ev-card' + (ev.past ? ' is-past' : '') + '" data-id="' + esc(ev.id) + '">' +
      '<div class="ev-thumb ' + gradient(ev.id) + '" aria-hidden="true"><span>' + esc(initials(ev.name)) + '</span>' +
        (image ? '<img src="' + esc(image) + '" alt="" width="88" height="88" loading="lazy" onerror="this.remove()">' : '') +
      '</div>' +
      '<div class="ev-info">' +
        '<p class="ev-date">' + esc(dateLabel(ev)) + '</p>' +
        '<h3 class="ev-name">' + (info ? link(info, ev.name, 'ev-name-link') : esc(ev.name)) +
          (ev.past ? '<span class="ev-ended">Ended</span>' : '') + '</h3>' +
        (place ? '<p class="ev-place">' + esc(place) + '</p>' : '') +
        (artists ? '<p class="ev-artists">' + esc(artists) + '</p>' : '') +
        (ev.note ? '<p class="ev-warn">' + esc(ev.note) + '</p>' : '') +
        (ev.tags.length ? '<ul class="ev-tags">' + ev.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>' +
      (showTickets || showInfo ? '<div class="ev-actions">' +
        (showTickets ? link(tickets, 'Tickets', 'ev-btn ev-btn-primary', ev.name, true) : '') +
        (showInfo ? link(info, 'More Info', 'ev-btn', ev.name) : '') +
      '</div>' : '') +
    '</article>';
  }

  function monthLabel(ev) {
    if (ev.tba) return 'Dates TBA';
    var parts = ev.startDate.split('-');
    return MONTHS[Number(parts[1]) - 1] + ' ' + parts[0] + (ev.past && state.view === 'all' ? ' · Past' : '');
  }

  /* ── RENDER ── */
  function filterCount() {
    return state.tag.length + state.state.length + state.org.length + (state.from ? 1 : 0) + (state.to ? 1 : 0);
  }

  function render() {
    var list = events.filter(matches).sort(SORTERS[state.sort]);
    var page = list.slice(0, shown);

    var html = '', lastMonth = null;
    page.forEach(function (ev) {
      if (state.sort === 'date') {
        var month = monthLabel(ev);
        if (month !== lastMonth) { html += '<h2 class="ev-month">' + esc(month.toUpperCase()) + '</h2>'; lastMonth = month; }
      }
      html += card(ev);
    });

    if (!list.length) {
      var filtered = filterCount() || state.q.trim();
      var message = rangeInverted() ? 'The From date is after the To date.'
        : filtered ? 'No events match these filters.' + (state.view !== 'all' ? ' Try switching to All.' : '')
        : state.view === 'past' ? 'No past events yet.'
        : 'No events to show yet.';
      html = '<div class="ev-empty">' + message +
        (filtered ? '<button type="button" class="ev-link-btn" data-clear>Clear filters</button>' : '') + '</div>';
    }
    listEl.innerHTML = html;

    $('ev-count').textContent = 'Showing ' + page.length + ' of ' + list.length + ' event' + (list.length === 1 ? '' : 's');
    $('ev-more').hidden = page.length >= list.length;

    var note = $('ev-note');
    note.hidden = !((state.from || state.to) && !rangeInverted() && state.view !== 'past');
    note.textContent = 'Events with dates TBA are hidden while a date range is set.';

    var active = filterCount();
    $('ev-filter-count').textContent = active ? ' · ' + active : '';
    $('ev-clear').hidden = !(active || state.q.trim());
  }

  /* ── CONTROLS ── */
  function chipRow(label, key, options, limit) {
    if (!options.length) return '';
    var chips = options.map(function (o, i) {
      var pressed = state[key].indexOf(o.value) !== -1;
      var folded = limit && !orgsExpanded && i >= limit && !pressed;
      return '<button type="button" class="ev-chip" data-key="' + key + '" data-value="' + esc(o.value) + '" aria-pressed="' + pressed + '"' +
        (folded ? ' hidden' : '') + '>' + esc(o.label) + '</button>';
    }).join('');
    if (limit && options.length > limit) {
      chips += '<button type="button" class="ev-chip-more" data-more aria-expanded="' + orgsExpanded + '">' +
        (orgsExpanded ? 'Show fewer' : '+ ' + (options.length - limit) + ' more') + '</button>';
    }
    return '<div class="ev-group" role="group" aria-label="' + label + '"><span class="ev-label">' + label + '</span><div class="ev-chips">' + chips + '</div></div>';
  }

  function renderChips() {
    // A tag or state from a shared link still gets a chip (even with no events), so it can be switched off.
    var tagOptions = function (group) {
      return Object.keys(tagLabels)
        .filter(function (s) { return tagGroupOf[s] === group && (usedTags[s] || state.tag.indexOf(s) !== -1); })
        .map(function (s) { return { value: s, label: tagLabels[s] }; });
    };
    var stateList = Object.keys(states);
    state.state.forEach(function (s) { if (!states[s]) stateList.push(s); });
    var orgList = Object.keys(orgs).map(function (k) { return orgs[k]; })
      .sort(function (a, b) { return b.count - a.count || text(a.label, b.label); });

    $('ev-groups').innerHTML =
      chipRow('Type', 'tag', tagOptions('type')) +
      chipRow('Genre', 'tag', tagOptions('genre')) +
      chipRow('Scene', 'tag', tagOptions('scene')) +
      chipRow('More', 'tag', tagOptions('other')) +
      chipRow('State', 'state', stateList.sort().map(function (s) { return { value: s, label: s }; })) +
      chipRow('Organizer', 'org', orgList, ORG_LIMIT);
  }

  function syncControls() {
    $('ev-search').value = state.q;
    $('ev-sort').value = state.sort;
    $('ev-from').value = state.from;
    $('ev-to').value = state.to;
    Array.prototype.forEach.call($('ev-views').children, function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === state.view));
    });
    renderChips();
  }

  // Any change starts the list again from the first page.
  function update() {
    shown = PAGE_SIZE;
    writeUrl();
    render();
  }

  function clearFilters() {
    var next = emptyState();
    next.view = state.view;
    next.sort = state.sort;
    state = next;
    syncControls();
    update();
  }

  $('ev-search').addEventListener('input', function () { state.q = this.value; update(); });
  $('ev-sort').addEventListener('change', function () { state.sort = this.value; update(); });
  ['from', 'to'].forEach(function (key) {
    $('ev-' + key).addEventListener('change', function () {
      state[key] = isDate(this.value) ? this.value : '';
      update();
    });
  });

  $('ev-views').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-view]');
    if (!btn) return;
    state.view = btn.getAttribute('data-view');
    Array.prototype.forEach.call(this.children, function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
    update();
  });

  $('ev-groups').addEventListener('click', function (e) {
    if (e.target.closest('[data-more]')) {
      orgsExpanded = !orgsExpanded;
      renderChips();
      $('ev-groups').querySelector('[data-more]').focus();
      return;
    }
    var chip = e.target.closest('.ev-chip');
    if (!chip) return;
    var picked = state[chip.getAttribute('data-key')];
    var value = chip.getAttribute('data-value');
    var at = picked.indexOf(value);
    if (at === -1) picked.push(value); else picked.splice(at, 1);
    chip.setAttribute('aria-pressed', String(at === -1));
    update();
  });

  $('ev-clear').addEventListener('click', clearFilters);
  listEl.addEventListener('click', function (e) { if (e.target.closest('[data-clear]')) clearFilters(); });
  $('ev-more').addEventListener('click', function () { shown += PAGE_SIZE; render(); });

  $('ev-filter-toggle').addEventListener('click', function () {
    var open = $('ev-panel').classList.toggle('open');
    this.setAttribute('aria-expanded', String(open));
  });

  state = readUrl();
  syncControls();
  render();
})();
