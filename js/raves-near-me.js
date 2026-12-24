/* raves-near-me.js: the /raves-near-me page. Needs data.js, event-schema.js,
   events-data.js and festival-map.js first (Leaflet is optional: without it the
   list still works). The visitor's location is only kept in memory here. Never
   store it, put it in the URL or send it to analytics. */
(function () {
  'use strict';

  var PAGE = 12;       // rows shown before "Show all"
  var NEAREST = 5;     // rows shown when nothing is inside the chosen distance
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var CITIES = [
    ['Albuquerque, NM', 35.084, -106.65], ['Atlanta, GA', 33.749, -84.388], ['Austin, TX', 30.267, -97.743],
    ['Baltimore, MD', 39.29, -76.612], ['Birmingham, AL', 33.519, -86.81], ['Boise, ID', 43.615, -116.202],
    ['Boston, MA', 42.36, -71.059], ['Buffalo, NY', 42.886, -78.878], ['Calgary, AB', 51.045, -114.072],
    ['Charlotte, NC', 35.227, -80.843], ['Chicago, IL', 41.878, -87.63], ['Cincinnati, OH', 39.103, -84.512],
    ['Cleveland, OH', 41.499, -81.694], ['Columbus, OH', 39.961, -82.999], ['Dallas, TX', 32.777, -96.797],
    ['Denver, CO', 39.739, -104.99], ['Des Moines, IA', 41.587, -93.624], ['Detroit, MI', 42.331, -83.046],
    ['El Paso, TX', 31.762, -106.485], ['Hartford, CT', 41.766, -72.673], ['Honolulu, HI', 21.307, -157.858],
    ['Houston, TX', 29.76, -95.37], ['Indianapolis, IN', 39.768, -86.158], ['Jacksonville, FL', 30.332, -81.656],
    ['Kansas City, MO', 39.1, -94.579], ['Las Vegas, NV', 36.17, -115.14], ['Little Rock, AR', 34.746, -92.29],
    ['Los Angeles, CA', 34.052, -118.244], ['Louisville, KY', 38.253, -85.759], ['Memphis, TN', 35.15, -90.049],
    ['Miami, FL', 25.762, -80.192], ['Milwaukee, WI', 43.039, -87.906], ['Minneapolis, MN', 44.978, -93.265],
    ['Montreal, QC', 45.502, -73.567], ['Nashville, TN', 36.163, -86.781], ['New Orleans, LA', 29.951, -90.072],
    ['New York, NY', 40.713, -74.006], ['Oklahoma City, OK', 35.468, -97.516], ['Omaha, NE', 41.257, -95.935],
    ['Orlando, FL', 28.538, -81.379], ['Philadelphia, PA', 39.953, -75.165], ['Phoenix, AZ', 33.448, -112.074],
    ['Pittsburgh, PA', 40.441, -79.996], ['Portland, OR', 45.515, -122.678], ['Providence, RI', 41.824, -71.413],
    ['Raleigh, NC', 35.78, -78.638], ['Richmond, VA', 37.541, -77.436], ['Sacramento, CA', 38.582, -121.494],
    ['Salt Lake City, UT', 40.761, -111.891], ['San Antonio, TX', 29.425, -98.494], ['San Diego, CA', 32.716, -117.161],
    ['San Francisco, CA', 37.775, -122.419], ['Seattle, WA', 47.606, -122.332], ['St. Louis, MO', 38.627, -90.199],
    ['Tampa, FL', 27.951, -82.457], ['Toronto, ON', 43.653, -79.383], ['Vancouver, BC', 49.283, -123.121],
    ['Washington, DC', 38.907, -77.037]
  ];

  var $ = function (id) { return document.getElementById(id); };
  var listEl = $('nm-list');
  if (!listEl) return;
  var P = window.PlurEvents, D = window.PLURGASM_DATA;
  if (!P || !D) {
    listEl.innerHTML = '<p class="nm-msg">Something went wrong loading events. Try reloading the page.</p>';
    return;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Visitor's local date: an event stays up until its last day is over for them.
  var now = new Date();
  var TODAY = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var YEAR = P.NEAR_ME_YEAR;

  function shortDate(iso) {
    var p = iso.split('-').map(Number);
    return MONTHS[p[1] - 1].slice(0, 3) + ' ' + p[2];
  }

  // One row = one festival (its data.js entry as is) or one EVENTS entry in the
  // same shape, so the shared map popup can draw both.
  var items = P.upcomingInYear(D, YEAR, TODAY).map(function (ev) {
    var s = ev.schemaSource;
    if (s.dates) {
      return { f: s, tba: ev.tba, href: ev.detailPage || ev.infoUrl, tickets: ev.tba ? '' : ev.ticketUrl, genres: s.genres || [] };
    }
    var f = {
      id: ev.id, name: ev.name, location: s.location, lat: s.lat, lng: s.lng,
      sortDate: s.sortDate, endDate: s.endDate, headliners: ev.artists, genres: [], url: ev.ticketUrl || ev.infoUrl,
      dates: shortDate(ev.startDate) + (ev.endDate !== ev.startDate ? ' to ' + shortDate(ev.endDate) : '') + ', ' + ev.startDate.slice(0, 4)
    };
    return { f: f, tba: false, href: ev.infoUrl || ev.ticketUrl, tickets: ev.ticketUrl, genres: ev.tags };
  });

  var state = { me: null, label: '', miles: 250, month: '', genre: '', all: false };
  var map = null;
  var US = [[25, -124], [49, -67]];   // map view until we know where they are

  function hasCoords(f) { return typeof f.lat === 'number' && typeof f.lng === 'number'; }
  function milesTo(f) {
    if (!state.me || !hasCoords(f)) return null;
    var r = Math.PI / 180, a = state.me, dLat = (f.lat - a.lat) * r, dLng = (f.lng - a.lng) * r;
    var h = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(a.lat * r) * Math.cos(f.lat * r) * Math.pow(Math.sin(dLng / 2), 2);
    return Math.round(3958.8 * 2 * Math.asin(Math.sqrt(h)));
  }

  // Every month of YEAR an event touches (New Year's Eve parties count as January).
  function inMonth(f, m) {
    var from = f.sortDate < YEAR + '-01-01' ? 1 : Number(f.sortDate.slice(5, 7));
    var end = f.endDate || f.sortDate;
    var to = end > YEAR + '-12-31' ? 12 : Number(end.slice(5, 7));
    return m >= from && m <= to;
  }

  /* ── RESULTS ── */
  function results() {
    var list = items.filter(function (it) {
      if (state.month && (it.tba || !inMonth(it.f, state.month))) return false;
      if (state.genre && it.genres.indexOf(state.genre) === -1) return false;
      return true;
    });
    if (!state.me) return { list: list, fallback: false };
    list.forEach(function (it) { it.mi = milesTo(it.f); });
    var byDist = function (a, b) { return (a.mi == null) - (b.mi == null) || a.mi - b.mi || a.f.sortDate.localeCompare(b.f.sortDate); };
    list = list.sort(byDist);
    if (!state.miles) return { list: list, fallback: false };
    var near = list.filter(function (it) { return it.mi != null && it.mi <= state.miles; });
    if (near.length || !list.length) return { list: near, fallback: false };
    return { list: list.filter(function (it) { return it.mi != null; }).slice(0, NEAREST), fallback: true };
  }

  function rowHtml(it) {
    var f = it.f, ext = /^https?:/i.test(it.href || '');
    var name = it.href
      ? '<a href="' + esc(it.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(f.name) + '</a>'
      : esc(f.name);
    return '<article class="nm-row">' +
      '<p class="nm-date' + (it.tba ? ' is-tba' : '') + '">' + esc(f.dates) + '</p>' +
      '<p class="nm-dist">' + (state.me && it.mi != null ? it.mi.toLocaleString('en-US') + ' mi' : '') + '</p>' +
      '<h3 class="nm-name">' + name + '</h3>' +
      '<p class="nm-place">' + esc(f.location) + (f.genres.length ? '<br>' + esc(f.genres.slice(0, 4).join(', ')) : '') + '</p>' +
      '<div class="nm-acts">' +
        (it.tickets ? '<a href="' + esc(it.tickets) + '" target="_blank" rel="noopener">Tickets</a>' : '') +
        (map && hasCoords(f) ? '<button type="button" data-pin="' + esc(f.id) + '">Show on map</button>' : '') +
      '</div></article>';
  }

  function render() {
    var res = results(), list = res.list, n = list.length;
    var shown = state.all ? list : list.slice(0, PAGE);
    var msg = '';
    if (res.fallback) {
      msg = '<p class="nm-msg">Nothing listed within ' + state.miles + ' miles of ' + esc(state.label) + ' yet. These are the closest.</p>';
    } else if (!n) {
      msg = '<p class="nm-msg">No upcoming ' + YEAR + ' raves match. Try another month or genre.</p>';
    }
    listEl.innerHTML = msg + shown.map(rowHtml).join('');
    $('nm-more').hidden = n <= shown.length;
    $('nm-more').textContent = 'Show all ' + n + ' raves';
    $('nm-count').textContent = res.fallback ? '0 raves within ' + state.miles + ' mi'
      : n + (n === 1 ? ' rave' : ' raves') + (state.me && state.miles ? ' within ' + state.miles + ' mi' : ' coming up');
    if (map) {
      if (state.me) map.setUser(state.me.lat, state.me.lng, state.miles);
      else map.clearUser();
      mapOpts.fitToMarkers = !!state.me;
      map.render(list.map(function (it) { return it.f; }).filter(hasCoords));
      if (!state.me) map.map.fitBounds(US, { animate: false });
    }
  }

  /* ── LOCATION ── */
  function status(text, cls) {
    $('nm-status').textContent = text;
    $('nm-status').className = 'nm-status' + (cls ? ' ' + cls : '');
  }
  function setPlace(lat, lng, label, method) {
    state.me = { lat: lat, lng: lng };
    state.label = label;
    state.all = false;
    $('nm-miles').hidden = false;
    status(method === 'city' ? 'Showing raves closest to ' + label + '.' : 'Got it. Showing the raves closest to you.', 'is-ok');
    render();
    // Only how it was set, never where.
    try { if (window.gtag) window.gtag('event', 'near_me_search', { method: method }); } catch (e) { /* analytics blocked */ }
  }
  function locate() {
    var btn = $('nm-locate');
    if (!navigator.geolocation) { status('This browser cannot share a location. Pick a city instead.', 'is-warn'); return; }
    btn.disabled = true;
    status('Finding you. Tap Allow if your browser asks.');
    navigator.geolocation.getCurrentPosition(function (pos) {
      btn.disabled = false;
      $('nm-city').value = '';
      setPlace(pos.coords.latitude, pos.coords.longitude, 'you', 'gps');
    }, function (err) {
      btn.disabled = false;
      status(err && err.code === 1
        ? 'Location is blocked for this site. Allow it in your browser settings, or pick a city.'
        : 'We could not get your location. Try again, or pick a city.', 'is-warn');
    }, { timeout: 12000, maximumAge: 600000 });
  }

  /* ── CONTROLS ── */
  $('nm-city').insertAdjacentHTML('beforeend', CITIES.map(function (c, i) { return '<option value="' + i + '">' + c[0] + '</option>'; }).join(''));
  $('nm-month').insertAdjacentHTML('beforeend', MONTHS.map(function (m, i) {
    return items.some(function (it) { return !it.tba && inMonth(it.f, i + 1); }) ? '<option value="' + (i + 1) + '">' + m + '</option>' : '';
  }).join(''));
  $('nm-genre').insertAdjacentHTML('beforeend', ['Bass', 'Dubstep', 'DnB', 'EDM', 'House', 'Techno', 'Trance', 'Hardstyle', 'Psychedelic'].filter(function (g) {
    return items.some(function (it) { return it.genres.indexOf(g) !== -1; });
  }).map(function (g) { return '<option>' + g + '</option>'; }).join(''));

  $('nm-locate').addEventListener('click', locate);
  $('nm-city').addEventListener('change', function () {
    var c = CITIES[this.value];
    if (this.value !== '' && c) { setPlace(c[1], c[2], c[0], 'city'); return; }
    state.me = null;
    $('nm-miles').hidden = true;
    status('Your location stays in your browser. We never save it.');
    render();
  });
  $('nm-miles').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.miles = Number(b.dataset.miles);
    state.all = false;
    this.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    render();
  });
  $('nm-month').addEventListener('change', function () { state.month = Number(this.value) || ''; state.all = false; render(); });
  $('nm-genre').addEventListener('change', function () { state.genre = this.value; state.all = false; render(); });
  $('nm-more').addEventListener('click', function () { state.all = true; render(); });
  listEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pin]');
    if (!b || !map) return;
    var el = $('nm-map'), r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) el.scrollIntoView({ block: 'center' });
    map.open(b.dataset.pin);
  });

  /* ── START ── */
  // The by-state list is built ahead of time, so hide anything that ended since.
  document.querySelectorAll('#nm-states li[data-end]').forEach(function (li) {
    if (li.dataset.end && li.dataset.end < TODAY) li.hidden = true;
  });
  document.querySelectorAll('#nm-states .nm-state').forEach(function (d) {
    if (d.querySelector('li:not([hidden])')) return;
    d.hidden = true;
    var a = document.querySelector('#nm-states .sch-jump a[href="#' + d.querySelector('h3').id + '"]');
    if (a) a.hidden = true;
  });

  var mapOpts = {
    center: [39.8, -98.6], zoom: 4, maxBounds: [[10, -175], [72, -45]],
    scrollWheelZoom: false, fitMaxZoom: 9, distance: milesTo,
    isPast: function (f) { return (f.endDate || f.sortDate) < TODAY; }
  };
  try {
    map = window.createFestivalMap ? window.createFestivalMap('nm-map', mapOpts) : null;
  } catch (e) { console.error('[raves-near-me] map', e); }
  if (map) {
    // Scrolling the page past the map shouldn't zoom it; click the map first.
    map.map.on('click', function () { map.map.scrollWheelZoom.enable(); });
    map.map.on('mouseout', function () { map.map.scrollWheelZoom.disable(); });
  } else {
    $('nm-map').innerHTML = '<p class="nm-msg">The map could not load. The list still works.</p>';
  }
  render();

  // Already allowed on an earlier visit? Go straight to nearby results. Anyone
  // else is only asked after they press the button.
  try {
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then(function (p) {
        if (p.state === 'granted' && !state.me) locate();
      }).catch(function () { /* not supported */ });
    }
  } catch (e) { /* not supported */ }
})();
