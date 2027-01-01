/**
 * events-data.js: turns FESTIVALS + EVENTS from data.js into one list for
 * /events. Used by the page (js/events.js) and by build-schedule.js, which
 * writes the page's Event JSON-LD. Load after data.js and event-schema.js.
 *
 * Festival data is never copied into EVENTS: festivals are mapped here.
 */
(function (root) {
  'use strict';

  var eventPlace = (typeof module !== 'undefined' && module.exports)
    ? require('./event-schema.js').eventPlace
    : root.eventPlace;

  // Tags that get their own filter row. Any other tag shows under "More".
  var TYPE_TAGS = ['Festival', 'Club Show', 'NYE', 'Camping', 'Boat Party', 'Tour'];
  var GENRE_TAGS = ['Bass', 'Dubstep', 'Riddim', 'House', 'Techno', 'Trance', 'Drum & Bass'];

  // Local scenes, shown as their own row. Boston = Greater Boston. East Coast = Maine to Florida.
  var SCENE_TAGS = ['Boston', 'East Coast'];

  var COUNTRIES = { BE: 'Belgium', FR: 'France', MX: 'Mexico', GB: 'United Kingdom', NL: 'Netherlands', DE: 'Germany', ES: 'Spain' };

  var ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

  // Site copy rule: no em dashes in any output text.
  function clean(s) {
    return String(s == null ? '' : s).replace(/\s*—\s*/g, ', ').replace(/\s+/g, ' ').trim();
  }

  // Lowercase and accent-free, so "montreal" finds "Montréal".
  function fold(s) {
    return clean(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function slug(s) {
    return fold(s).replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function list(a) {
    return (Array.isArray(a) ? a : []).map(clean).filter(Boolean);
  }

  // "festivals/x.html" -> "/festivals/x"
  function pagePath(p) {
    return p ? '/' + String(p).replace(/^\/+/, '').replace(/\.html$/, '') : '';
  }

  function assetPath(p) {
    if (!p) return '';
    return /^https?:\/\//i.test(p) ? p : '/' + String(p).replace(/^\/+/, '');
  }

  function fromFestival(f) {
    var tba = /\bTB[AD]\b/i.test(f.dates || '') || !ISO_DATE.test(f.sortDate || '');
    var place = eventPlace(f);
    var address = place.address;
    var state = address.addressRegion || '';
    var ticketUrl = (f.tickets && f.tickets.url) || (f.url && f.url !== '#' ? f.url : '');
    return {
      id: f.id,
      name: clean(f.name),
      startDate: tba ? '' : f.sortDate,
      endDate: tba ? '' : (f.endDate || f.sortDate),
      tba: tba,
      // Two-weekend festivals: show the real split, not one long date range.
      dateText: !tba && /\+/.test(f.dates || '') ? clean(f.dates).replace(/\s*–\s*/g, '-') : '',
      venue: place.name,
      city: address.addressLocality || '',
      state: state,
      country: state ? '' : (COUNTRIES[address.addressCountry] || address.addressCountry || ''),
      artists: list(f.headliners),
      ticketUrl: ticketUrl,
      infoUrl: f.url && f.url !== '#' ? f.url : '',
      detailPage: pagePath(f.detailPage),
      image: assetPath(f.image),
      tags: list(f.tags).length ? list(f.tags) : ['Festival'],
      organizer: clean(f.organizer),
      // Year off, hiatus or shelved: shown as a note, and no Tickets button.
      note: clean(f.warning),
      // Handed to buildEventSchema() as is, so markup matches /calendar.
      schemaSource: f
    };
  }

  function fromEvent(e) {
    var start = ISO_DATE.test(e.startDate || '') ? e.startDate : '';
    var end = start ? (ISO_DATE.test(e.endDate || '') ? e.endDate : start) : '';
    var venue = clean(e.venue), city = clean(e.city), state = clean(e.state).toUpperCase();
    var country = eventPlace({ location: [venue, city, state].filter(Boolean).join(', ') }).address.addressCountry;
    return {
      id: e.id,
      name: clean(e.name),
      startDate: start,
      endDate: end,
      tba: !start,
      dateText: '',
      venue: venue,
      city: city,
      state: state,
      country: '',
      artists: list(e.artists),
      ticketUrl: e.ticketUrl || '',
      infoUrl: e.infoUrl || '',
      detailPage: '',
      image: assetPath(e.image),
      tags: list(e.tags),
      organizer: clean(e.organizer),
      note: '',
      schemaSource: {
        schemaType: list(e.tags).indexOf('Festival') !== -1 ? 'Festival' : 'MusicEvent',
        schemaName: clean(e.name),
        sortDate: start,
        endDate: end,
        location: [venue, city, state].filter(Boolean).join(', '),
        address: { venue: venue, locality: city, region: state, country: country },
        lat: e.lat,
        lng: e.lng,
        headliners: list(e.artists),
        image: e.image,
        url: e.infoUrl || e.ticketUrl || '',
        tickets: { url: e.ticketUrl || '' },
        organizer: clean(e.organizer)
      }
    };
  }

  /** Every festival plus every EVENTS entry, in one shape. */
  function buildEventList(data) {
    var d = data || {};
    return (d.festivals || []).filter(function (f) { return f && f.id && f.name; }).map(fromFestival)
      .concat((d.events || []).filter(function (e) { return e && e.id && e.name; }).map(fromEvent));
  }

  /** `today` is a local YYYY-MM-DD. An event is past the day after it ends. TBA is never past. */
  function isPast(ev, today) {
    return !ev.tba && ev.endDate < today;
  }

  // The year /raves-near-me covers. Roll it over here, then update the copy in raves-near-me.html.
  var NEAR_ME_YEAR = 2027;

  /**
   * What /raves-near-me shows: everything with at least one day in `year` that
   * has not ended yet. Dated events first, then "dates TBA" ones (their sortDate
   * is only a placeholder). Used by js/raves-near-me.js and build-schedule.js.
   */
  function upcomingInYear(data, year, today) {
    var from = year + '-01-01', to = year + '-12-31';
    if (today > from) from = today;
    return buildEventList(data).filter(function (ev) {
      var s = ev.schemaSource, start = s.sortDate || '', end = s.endDate || start;
      if (!start || start > to) return false;
      return ev.tba ? start >= year + '-01-01' : end >= from;
    }).sort(function (a, b) {
      return (a.tba - b.tba) || a.schemaSource.sortDate.localeCompare(b.schemaSource.sortDate) || a.name.localeCompare(b.name);
    });
  }

  var api = {
    NEAR_ME_YEAR: NEAR_ME_YEAR, upcomingInYear: upcomingInYear,
    TYPE_TAGS: TYPE_TAGS, GENRE_TAGS: GENRE_TAGS, SCENE_TAGS: SCENE_TAGS,
    buildEventList: buildEventList, isPast: isPast, fold: fold, slug: slug
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PlurEvents = api;
})(this);
