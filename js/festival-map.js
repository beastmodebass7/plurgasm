/* PLURGASM shared festival map — single source of truth for the Leaflet map used by
   calendar.html (all festivals) and blog-post.html (embedded region maps).
   Requires Leaflet (window.L) to be loaded first. */
(function () {
  'use strict';

  var ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';

  function defaultIsPast(f) {
    var today = new Date().toISOString().slice(0, 10);
    return (f.endDate || f.sortDate) < today;
  }

  function defaultCalUrl(f) {
    try {
      if (window.PLURGASM_DATA.isDateTBA?.(f)) return null;
      var start = f.sortDate.replace(/-/g, '');
      var end = new Date(f.endDate + 'T00:00:00Z');
      end.setUTCDate(end.getUTCDate() + 1);
      var endStr = end.toISOString().slice(0, 10).replace(/-/g, '');
      var lineup = (f.headliners && f.headliners.length) ? 'Lineup: ' + f.headliners.join(', ') + '\n\n' : '';
      var details = encodeURIComponent(lineup + (f.desc || '') + (f.url ? '\n\nTickets: ' + f.url : ''));
      return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(f.name) +
             '&dates=' + start + '/' + endStr + '&details=' + details + '&location=' + encodeURIComponent(f.location || '');
    } catch (e) { return null; }
  }

  // Valid numeric coords only (rejects null/undefined/''/NaN).
  function hasCoords(f) {
    return typeof f.lat === 'number' && isFinite(f.lat) && typeof f.lng === 'number' && isFinite(f.lng);
  }

  function buildFestPopup(f, distMiles, opts) {
    var past = (opts.isPast || defaultIsPast)(f);
    var cal = (opts.calUrl || defaultCalUrl)(f);

    var distHtml = distMiles != null ? '<div class="mp-dist">' + distMiles + ' mi away</div>' : '';

    var genresHtml = (f.genres && f.genres.length)
      ? '<div class="cal-genres mp-genres">' + f.genres.slice(0, 4).map(function (g) { return '<span class="cal-genre">' + g + '</span>'; }).join('') + '</div>'
      : '';

    var headlineHtml = (f.headliners && f.headliners.length)
      ? '<div class="mp-headliners"><span>Lineup</span> ' + f.headliners.slice(0, 5).join(', ') + (f.headliners.length > 5 ? ' +more' : '') + '</div>'
      : '';

    var ticketBtn = (f.url && f.url !== '#')
      ? '<a class="mp-btn mp-btn-primary" href="' + f.url + '" target="_blank" rel="noopener">Get Tickets →</a>' : '';
    var calBtn = (!past && cal)
      ? '<a class="mp-btn mp-btn-ghost" href="' + cal + '" target="_blank" rel="noopener">+ Google Calendar</a>' : '';
    var actionsHtml = (ticketBtn || calBtn) ? '<div class="mp-actions">' + ticketBtn + calBtn + '</div>' : '';

    var pastNote = past ? '<div class="mp-past">Past event</div>' : '';
    var detailLink = f.detailPage ? '<a class="mp-detail" href="/' + f.detailPage.replace(/^\//, '') + '">View details →</a>' : '';

    return '<div class="map-popup">' +
      '<div class="mp-name">' + f.name + '</div>' +
      '<div class="mp-dates">' + f.dates + '</div>' +
      '<div class="mp-loc"><img src="/images/icons/icon-pin.webp" class="icon-pin-inline" alt="location"> ' + f.location + '</div>' +
      distHtml + genresHtml + headlineHtml + actionsHtml + pastNote + detailLink +
      '</div>';
  }

  /* Create the Leaflet map in `container` (element or id). Returns a handle
     { map, markerGroup, render(list) } so callers can re-render on filter changes.
     options: center, zoom, maxBounds, scrollWheelZoom, fitToMarkers, fitPadding,
              fitMaxZoom, isPast(f), calUrl(f), distance(f) (miles or null, shown in the popup).
     The handle also has setUser(lat, lng, miles) / clearUser() for a "you are here"
     dot with an optional radius ring, and open(id) to pop a pin. */
  function createFestivalMap(container, options) {
    options = options || {};
    var el = typeof container === 'string' ? document.getElementById(container) : container;
    if (!el || !window.L) return null;

    var map = L.map(el, {
      scrollWheelZoom: options.scrollWheelZoom !== false,
      dragging: options.dragging !== false
    }).setView(options.center || [39.8, -98.6], options.zoom || 4);
    if (options.maxBounds) map.setMaxBounds(options.maxBounds);

    // CARTO's free basemap tiles now return an "API KEY REQUIRED" placeholder,
    // so use Esri's keyless Dark Gray canvas (base + labels overlay) instead.
    L.tileLayer(ESRI + 'World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ', maxZoom: 16
    }).addTo(map);
    L.tileLayer(ESRI + 'World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16 }).addTo(map);

    var markerGroup = L.layerGroup().addTo(map);
    var userGroup = L.layerGroup().addTo(map);
    var userPt = null;
    var markersById = {};
    var isPast = options.isPast || defaultIsPast;

    function render(list) {
      map.invalidateSize();
      markerGroup.clearLayers();
      markersById = {};
      var pts = userPt ? [userPt] : [];
      // Festivals at the same venue share coordinates. Fan their pins out so
      // every one can be tapped, not just the top one.
      var stack = {}, seen = {};
      function spot(f) { return f.lat.toFixed(2) + ',' + f.lng.toFixed(2); }
      (list || []).filter(hasCoords).forEach(function (f) { stack[spot(f)] = (stack[spot(f)] || 0) + 1; });
      (list || []).forEach(function (f) {
        if (!hasCoords(f)) {
          console.warn('[PLURGASM map] Missing lat/lng:', f.name, '(id:', f.id + ')');
          return;
        }
        var past = isPast(f);
        var key = spot(f);
        var n = seen[key] = (seen[key] || 0) + 1;
        var dx = Math.round((n - (stack[key] + 1) / 2) * 18);
        var icon = L.divIcon({
          className: '',
          html: past
            ? '<div style="width:10px;height:10px;border-radius:50%;background:#666;opacity:0.45;"></div>'
            : '<img src="/images/icons/icon-pin.webp" alt="" style="width:16px;height:22px;object-fit:contain;filter:drop-shadow(0 0 5px rgba(182,77,255,0.7));">',
          iconSize: past ? [10, 10] : [16, 22],
          iconAnchor: past ? [5 - dx, 5] : [8 - dx, 22],
          popupAnchor: [dx, past ? -4 : -18],
          tooltipAnchor: [dx, past ? -4 : -18]
        });
        var marker = L.marker([f.lat, f.lng], { icon: icon });
        marker.bindPopup(buildFestPopup(f, options.distance ? options.distance(f) : null, options));
        marker.bindTooltip(
          '<strong>' + f.name + '</strong><br><span style="font-size:11px;opacity:0.8;">' + f.dates + '</span>',
          { direction: 'top', className: 'map-pin-tooltip' }
        );
        marker.addTo(markerGroup);
        markersById[f.id] = marker;
        pts.push([f.lat, f.lng]);
      });
      // Not animated: Leaflet drops a second fitBounds that lands mid-animation.
      if (options.fitToMarkers && pts.length) {
        map.fitBounds(pts, { padding: options.fitPadding || [40, 40], maxZoom: options.fitMaxZoom || 8, animate: false });
      }
    }

    function clearUser() { userPt = null; userGroup.clearLayers(); }

    // miles: radius ring to draw, or falsy for just the dot. Call before render().
    function setUser(lat, lng, miles) {
      clearUser();
      userPt = [lat, lng];
      if (miles) {
        L.circle(userPt, {
          radius: miles * 1609.34, color: '#3dff85', weight: 1, opacity: 0.5,
          fillColor: '#3dff85', fillOpacity: 0.05, interactive: false
        }).addTo(userGroup);
      }
      L.circleMarker(userPt, {
        radius: 7, color: '#06060c', weight: 2, fillColor: '#3dff85', fillOpacity: 1
      }).bindTooltip('You are here', { direction: 'top', className: 'map-pin-tooltip' }).addTo(userGroup);
    }

    function open(id) {
      var m = markersById[id];
      if (!m) return false;
      map.setView(m.getLatLng(), Math.max(map.getZoom(), 7));
      m.openPopup();
      return true;
    }

    return { map: map, markerGroup: markerGroup, render: render, setUser: setUser, clearUser: clearUser, open: open };
  }

  /* One-shot helper: build a map into `container` plotting `festivalList`. */
  function buildFestivalMap(container, festivalList, options) {
    var handle = createFestivalMap(container, options);
    if (handle) handle.render(festivalList);
    return handle;
  }

  window.createFestivalMap = createFestivalMap;
  window.buildFestivalMap = buildFestivalMap;
})();
