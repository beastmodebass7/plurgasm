/**
 * event-schema.js: the ONE place PLURGASM builds Event JSON-LD.
 *
 * build-schedule.js (run by generate-sitemap.js) calls it for the /calendar
 * graph and for every festivals/*.html detail page, so the markup is static
 * HTML and both places always carry the same fields. Reads only data.js.
 * It also builds the /events graph. Small events (data.js EVENTS) arrive from
 * js/events-data.js shaped like a festival, with schemaType and schemaName set:
 * anything they don't have (description, performers, links) is left out.
 *
 * Rules:
 *  - No announced dates (TBA, TBD, est) means no Event at all. Never put a
 *    placeholder date in startDate.
 *  - availability, validFrom and price are output only when data.js has them.
 *    Never guess any of them.
 */
(function (root) {
  'use strict';

  var SITE = 'https://plurgasm.com';
  var DEFAULT_IMAGE = SITE + '/images/og-default.webp';
  var MAX_PERFORMERS = 15;
  var MAX_DESCRIPTION = 300;

  var AVAILABILITY = {
    onsale:  'https://schema.org/InStock',
    presale: 'https://schema.org/PreOrder',
    soldout: 'https://schema.org/SoldOut'
  };
  var EVENT_STATUS = {
    scheduled: 'https://schema.org/EventScheduled',
    postponed: 'https://schema.org/EventPostponed',
    cancelled: 'https://schema.org/EventCancelled'
  };

  var US_STATES = ('AL AK AZ AR CA CO CT DC DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO ' +
    'MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY').split(' ');
  var CA_PROVINCES = 'AB BC MB NB NL NS NT NU ON PE QC SK YT'.split(' ');

  var ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

  // Site copy rule: no em dashes in any output text.
  function clean(s) {
    return String(s == null ? '' : s).replace(/\s*—\s*/g, ', ').replace(/\s+/g, ' ').trim();
  }

  function absolute(url) {
    return /^https?:\/\//i.test(url) ? url : SITE + '/' + String(url).replace(/^\/+/, '');
  }

  function hasConfirmedDates(f) {
    return !!f && ISO_DATE.test(f.sortDate || '') && ISO_DATE.test(f.endDate || '') &&
      !/\bTB[AD]\b|\(est\)/i.test(f.dates || '');
  }

  // PLURGASM detail page if there is one, otherwise the official website.
  function eventUrl(f) {
    if (f.detailPage) return SITE + '/' + f.detailPage.replace(/^\/+/, '').replace(/\.html$/, '');
    return f.url || '';
  }

  // Cut at a sentence end where possible, otherwise at a word.
  function description(f) {
    var text = clean(f.desc || f.tagline);
    if (text.length <= MAX_DESCRIPTION) return text;
    var cut = text.slice(0, MAX_DESCRIPTION);
    var sentence = cut.lastIndexOf('. ');
    if (sentence > 80) return cut.slice(0, sentence + 1);
    return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '...';
  }

  // "Venue, City ST" / "Venue, City, ST" -> Place + PostalAddress. Strings that
  // don't follow that shape set `address: {venue, locality, region, country}`
  // on the festival in data.js, which wins over the parsed values.
  function place(f) {
    var parts = clean(f.location).split(',').map(function (p) { return p.trim(); }).filter(Boolean);
    var venue = parts.length > 1 ? parts[0] : clean(f.location);
    var locality, region, country;
    var tail = parts[parts.length - 1] || '';
    var m = tail.match(/^(?:(.*\S)\s+)?([A-Z]{2})$/);
    if (m && (US_STATES.indexOf(m[2]) !== -1 || CA_PROVINCES.indexOf(m[2]) !== -1)) {
      region = m[2];
      country = US_STATES.indexOf(region) !== -1 ? 'US' : 'CA';
      locality = m[1] || (parts.length > 2 ? parts[parts.length - 2] : undefined);
    }
    var o = f.address || {};
    var address = { '@type': 'PostalAddress' };
    if (o.street) address.streetAddress = o.street;
    if (o.locality || locality) address.addressLocality = o.locality || locality;
    if (o.region || region) address.addressRegion = o.region || region;
    if (o.country || country) address.addressCountry = o.country || country;
    return { '@type': 'Place', name: o.venue || venue, address: address };
  }

  function organizer(f, organizers) {
    if (!f.organizer) return null;
    var url = (organizers && organizers[f.organizer]) || (f.schemaType ? '' : f.url);
    var org = { '@type': 'Organization', name: clean(f.organizer) };
    if (url) org.url = url;
    return org;
  }

  function offers(f) {
    var t = f.tickets || {};
    var offer = { '@type': 'Offer', url: t.url || f.url };
    if (AVAILABILITY[t.status]) offer.availability = AVAILABILITY[t.status];
    if (t.onSale) offer.validFrom = t.onSale;
    // Only a price stored in data.js and checked against an official source.
    // Currency comes from tickets.currency. USD is assumed only when the event is
    // in the US or has no known country; a non-US event with no currency gets no price.
    if (typeof t.price === 'number') {
      var country = place(f).address.addressCountry;
      var currency = /^[A-Z]{3}$/.test(t.currency || '') ? t.currency
        : (!country || country === 'US') ? 'USD' : '';
      if (currency) { offer.price = t.price; offer.priceCurrency = currency; }
    }
    return offer;
  }

  function performers(f) {
    // A festival with no lineup yet is its own performer; a show with no artists lists none.
    var names = (f.headliners && f.headliners.length) ? f.headliners.slice(0, MAX_PERFORMERS)
      : (f.schemaType ? [] : [f.name]);
    return names.map(function (n) { return { '@type': 'PerformingGroup', name: clean(n) }; });
  }

  /**
   * One festival -> one schema.org event object (no @context), or null when the
   * festival has no confirmed dates. `organizers` = PLURGASM_DATA.organizers.
   */
  function buildEventSchema(f, organizers) {
    if (!hasConfirmedDates(f)) return null;
    var ev = {
      '@type': f.schemaType || 'Festival',
      name: f.schemaName ? clean(f.schemaName) : clean(f.name) + ' ' + f.sortDate.slice(0, 4),
      startDate: f.sortDate,
      endDate: f.endDate,
      eventStatus: EVENT_STATUS[f.eventStatus] || EVENT_STATUS.scheduled,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: place(f),
      // Festivals with a detail page have a share image from make-festival-art.js.
      image: [f.detailPage ? SITE + '/images/og/' + f.id + '.webp' : f.image ? absolute(f.image) : DEFAULT_IMAGE],
      description: description(f),
      url: eventUrl(f),
      offers: offers(f),
      performer: performers(f)
    };
    var org = organizer(f, organizers);
    if (org) ev.organizer = org;
    if (!ev.description) delete ev.description;
    if (!ev.url) delete ev.url;
    if (!ev.offers.url) delete ev.offers;
    if (!ev.performer.length) delete ev.performer;
    return ev;
  }

  /** Wrap a schema object as a script tag that is safe to place in HTML. */
  function eventSchemaScript(schema) {
    return '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>';
  }

  var api = { buildEventSchema: buildEventSchema, eventSchemaScript: eventSchemaScript, eventPlace: place };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.buildEventSchema = buildEventSchema; root.eventSchemaScript = eventSchemaScript; root.eventPlace = place; }
})(this);
