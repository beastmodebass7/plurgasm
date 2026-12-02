# Festival accuracy audit, November 30, 2026

## Summary

| Measure | Count |
|---|---|
| Festivals checked (every record in `FESTIVALS`) | 45 |
| Detail pages checked | 18 |
| Table rows marked FIXED | 165 (across 44 festivals) |
| Table rows marked FLAGGED - needs Logan | 81 (across 34 festivals) |
| Table rows marked OK | 422 |

Status key: **OK** = matches the source. **FIXED** = changed in this audit using the source shown. **FLAGGED - needs Logan** = left unchanged (or only partly changed) because it could not be confirmed, or it needs your call.

## New festivals added

Added November 30, 2026, after the audit above (the Summary counts do not include them).

| Festival (id) | Dates on site | Organizer | Venue / age | Lineup shown | Source URLs |
|---|---|---|---|---|---|
| FORBIDDEN KINGDOM (`forbidden-kingdom`) | Apr 23-25, 2027 (confirmed) | Insomniac (Bassrush) | Central Florida Fairgrounds, 4603 W Colonial Dr., Orlando FL; 18+; no camping | 2027, 129 billings from the official poster | https://www.forbiddenkingdomfestival.com/ ; https://www.forbiddenkingdomfestival.com/lineup/ ; poster https://d3vhc53cl8e8km.cloudfront.net/hello-staging/wp-content/uploads/sites/84/2026/11/09084350/fk_2027_mk_lu_full_soc_no_cta_1080x1350_r01.png ; https://www.forbiddenkingdomfestival.com/passes/ ; https://www.forbiddenkingdomfestival.com/stages/ ; https://www.forbiddenkingdomfestival.com/guide/hours-and-info/ ; https://www.forbiddenkingdomfestival.com/guide/amenities-services/ ; https://www.forbiddenkingdomfestival.com/guide/faq/ ; https://www.forbiddenkingdomfestival.com/travel/ ; https://press.insomniac.com/blog/forbidden-kingdom-reveals-100-artist-lineup-for-2027-edition-april-23---25 |
| WAKAAN MUSIC FESTIVAL (`wakaan-music-festival`) | 2027 dates TBA (sort date 2027-10-01 to 10-03) | Liquid Stranger / WAKAAN | Mulberry Mountain, Ozark AR; 18+; camping | 2026 (past edition), 62 acts from the official poster | https://wakaanfestival.com/ ; poster https://wakaanfestival.com/wp-content/uploads/2026/08/Wakaan_MusicFestival_2026_Lineup_Final.png ; https://wakaanfestival.com/event-info/ ; https://wakaanfestival.com/festival-faqs/ ; https://wakaanfestival.com/ticket-faqs/ ; https://wakaanfestival.com/camping-and-rv-faq/ ; https://wakaanfestival.com/location-directions/ ; https://wakaanfestival.com/terms-conditions/ ; https://wakaanfestival.com/ada/ ; tier choice (backup): https://www.edmsauce.com/2026/08/20/wakaan-music-festival-2026-lineup-lands-with-liquid-stranger-flux-pavilion-and-doctor-p/ ; https://thedailyfrequency.com/2026/09/30/wakaan-fest-2026-set-times/ |
| SUWANNEE HULAWEEN (`suwannee-hulaween`) | 2027 dates TBA (sort date 2027-10-22 to 10-25) | Hula V3 | Spirit of the Suwannee Music Park, Live Oak FL; all ages, under 18 with an adult; camping | 2026 (past edition), 82 acts from the official poster, poster tiers | https://hulaween.com/ ; poster https://hulaween.com/wp-content/uploads/2026/06/HulaLineup_6-23-26.png ; https://hulaween.com/faq/ ; https://hulaween.com/passes/ ; https://hulaween.com/kbyg/ ; https://hulaween.com/tou/ ; https://www.musicliveshere.com/ ; 2026 took place (backup): https://www.gratefulweb.com/articles/warren-haynes-string-cheese-highlight-hulaween-2026/ ; stage name spelling for Yousuke Yukimatsu (backup): https://www.jambase.com/festival/hulaween-2026 |

Coordinates for the map: US Census geocoder (Forbidden Kingdom, Hulaween) and OpenStreetMap (Wakaan, which the Census geocoder could not match).

### Open items for the new festivals

| Festival | Item | What was found |
|---|---|---|
| Forbidden Kingdom | Venue | Official pages say "Orlando Amphitheater at the Central Florida Fairgrounds". Nothing official for this festival mentions Tinker Field. |
| Forbidden Kingdom | Lineup sources differ | The poster has acts that the text on the lineup page omits (for example Audia b2b MadB, B-Rod b2b Xytron, Frizn b2b Persè, Malfunktion, Puffin). The poster was used. |
| Forbidden Kingdom | Tiers and headliners | The poster is A-Z with no tiers. Tier 1 and `headliners` are the seven acts named first in Insomniac's announcement; tier 2 is its "highlights" list. No act is officially labelled a headliner. |
| Forbidden Kingdom | Layaway deposit | Sources show $5, $10 and $20. Amount left off the page. |
| Forbidden Kingdom | Prices | $249 / $289 / $439 all-in on the passes page on Nov 30, 2026. Tiers can sell out. |
| Wakaan | 2027 | No official mention of 2027. |
| Wakaan | 2026 edition | No post-event recap found, so the page says the lineup was "billed" for 2026. |
| Wakaan | Tiers | The poster is A-Z. Tiers are an editorial read, and the page says so. |
| Wakaan | Organizer | Name as requested; "Liquid Stranger Presents" is on the official home page. The terms name MW Musical Oddities, LLC as the contracting company. |
| Wakaan | Rule conflicts | Gas generators: the festival FAQ bans external ones, the camping FAQ allows them in RV areas. Re-entry: the FAQ gives a 9am-4pm window, the terms say attendees may not exit and re-enter. The FAQ version is on the page. |
| Hulaween | 2027 | Only "See You In 2027!" on the home page, with no date. |
| Hulaween | Organizer | Official pages name Hula V3, LLC as promoter and Spirit of the Suwannee only as venue. SCI is not named as organizer, so "Hula V3" is used. |
| Hulaween | Rule conflicts | Campground vehicle re-entry cutoff time differs between the FAQ and the guide, so no time is shown. |
| All three | Region and type | Region `southeast` (including Arkansas) and type `regional` are site category choices, as are genre tags and taglines. |

### Added December 2, 2026 (7 festivals for Jan/Feb/Jun 2027)

All seven have confirmed dates, so all seven get Event JSON-LD through `buildEventSchema()`. None were left TBA. Checked against official pages on Dec 2, 2026.

| Festival (id) | Dates on site | Organizer | Venue / age | Source URLs |
|---|---|---|---|---|
| GROOVE CRUISE MIAMI (`groove-cruise-miami`) | Jan 21-25, 2027 (confirmed) | Whet Travel | Allure of the Seas, departs Miami FL, Royal Beach Club on Paradise Island; sold out, waitlist open; age not stated on the pages read | https://www.groovecruise.com/blog/groove-cruise-2027-announcement ; https://www.groovecruise.com/the-ship-2027 |
| EDSEA (`edsea`) | Jan 26-31, 2027 (confirmed) | Insomniac | Norwegian Joy, Miami to Harvest Caye, Belize; 21+ | https://edsea.com/ |
| EXCISION'S THUNDERDOME (`excision-thunderdome`) | Feb 5-7, 2027 (confirmed) | Excision | Tacoma Dome, 2727 East D St, Tacoma WA; 18+; lineup TBA | https://www.tacomadome.org/events/detail/excision-2027 ; https://excision.ca/tour-dates ; https://excision.ca/td27 |
| SUNSET ON THE RIVER (`sunset-on-the-river`) | Feb 20-21, 2027 (confirmed) | Disco Presents (presented by Sunset Events and Disco Presents) | Julian B. Lane Riverfront Park, Tampa FL; 21+ | https://sunsetotr.com/ ; https://www.sunsetotr.com/lineup |
| SKYLINE LOS ANGELES (`skyline-los-angeles`) | Feb 27-28, 2027 (confirmed) | Insomniac (Factory 93) | Ace*Mission, Los Angeles CA; 21+; lineup due Dec 4 | https://skylinefest.com/ |
| BEYOND WONDERLAND MIDWEST (`beyond-wonderland-midwest`) | Jun 10-13, 2027 (see open items) | Insomniac | Chicagoland Speedway, Joliet IL; 18+; camping | https://midwest.beyondwonderland.com/ ; https://midwest.beyondwonderland.com/travel/location/ ; https://midwest.beyondwonderland.com/guide/faq/ ; https://press.insomniac.com/blog/beyond-wonderland-midwest-expands-to-three-days-debuts-new-venue-for-2027-edition |
| BEYOND WONDERLAND AT THE GORGE (`beyond-wonderland-gorge`) | Jun 25-27, 2027 (confirmed) | Insomniac | The Gorge Amphitheatre, George WA; 18+; camping offered | https://pnw.beyondwonderland.com/ ; https://pnw.beyondwonderland.com/guide/faq/ ; https://beyondpnw.frontgatetickets.com/event/gnuyfknzuowasl2y |

Verified vs left TBA: every date, venue and age above was read on an official page. Nothing was left TBA. Coordinates (Census geocoder) are set for the Thunderdome, Skyline, Midwest and Gorge venues. The two cruises have no map pin, and Sunset has none because no official street address was found.

Bonnaroo: no change. bonnaroo.com says "Bonnaroo will be taking a much-needed year off in 2027" and shows no 2028 dates, so the existing "2028 dates TBA, no 2027 edition" entry is correct. Its `sortDate` of 2028-06-15 is only a sort placeholder.

#### Open items for the December 2 festivals

| Festival | Item | What was found |
|---|---|---|
| Bonnaroo | Brief vs official | The brief asked for a 2027 date. There is no 2027 edition, so none was set. |
| EDSEA | Dates and port | The brief said "January, verify". Official page: Jan 26-31, 2027, Miami. |
| EDSEA | Cruise line, sold out | The page links to NCL Sail & Sustain but does not name the cruise line in text. Sold-out status is not on the page, so no ticket status is set. |
| Groove Cruise | Age, organizer | No age limit on the pages read. "Whet Travel" comes from the brief and the booking links (booking.whettravel.com); the pages name only Groove Cruise. Age shows "See official site". |
| Thunderdome | Source | The brief named excision.ca or the Tacoma Dome site; both list Feb 5-7, 2027. Tacoma Dome says 18+. |
| Sunset on the River | Lineup | Official text names Alesso, Disco Lines, ACRAZE and Alok. Lost Frequencies, from the brief, is not in that text (the lineup graphic could not be read), so it is not listed. |
| Sunset on the River | Organizer | Stored as "Disco Presents" so it joins the existing organizer filter chip. The page says "presented by Sunset Events and Disco Presents". |
| Skyline | Dates, age | Brief said "February, verify". Official site: Feb 27-28, 2027, 21+. |
| Beyond Wonderland Midwest | Dates | Official site title and Front Gate overview say Jun 10-13. Insomniac's press release and the Front Gate header say Jun 11-13. The official site calls Jun 10 a camping and pre-party day. The entry uses Jun 10-13 and says so in the description. |
| Beyond Wonderland Midwest | Venue, tags | Venue is Chicagoland Speedway in Joliet, not Chicago. Camping is officially offered, so it carries the `Camping` tag (the brief listed only `Festival`). |
| Beyond Wonderland at the Gorge | Dates | The brief said Jun 26-27. The official site title says Jun 25+26+27; camping opens Thursday Jun 24. The entry uses Jun 25-27. |
| Beyond Wonderland at the Gorge | Camping | Confirmed: Fox Den, Cheshire Cove, Acorn Village, Caterpillar Cove, Castle Crossing, glamping. Some tiers showed sold out. |

## Cancellations and major changes

| Festival | What changed |
|---|---|
| Something Wicked | Appears defunct. The organizer's About page says the brand was shelved, and nothing after 2017 was found. Its website domain is dead. Record kept with a warning note; removal is your call. |
| Imagine Music Festival | On hiatus since the September 2023 edition (backup: Creative Loafing). Website is dead. Record kept with a warning note; removal is your call. |
| Bonnaroo | No 2027 edition (official). Plan to return in 2028 per backup reporting. |
| Movement Detroit | Site said 18+. General admission is all ages (VIP 21+). Official site is now movementfestival.com; six stages, not five. |
| Tomorrowland | Safety fix: the page claimed drug checking. VRT reports drug testing for festivalgoers is not possible in Belgium. Age is 18+, not All Ages. 2027 dates confirmed. |
| Project GLOW | Bag and water rules on the page were wrong (no ordinary backpacks; bottles must be empty). 2027 prices updated. |
| EDC Las Vegas | Prices, hydration pack, bag and water rules, and stage list updated. |
| EDC Mexico | Not 18+: under 16s may attend with a legal guardian. |
| VELD | 2027 dates announced (Jul 30 to Aug 1). All ages, not 18+. Tickets on sale. |
| Osheaga | 2027 dates announced (Jul 30 to Aug 1). |
| Dreamstate SoCal | 2026 passed; rolled to the announced Nov 19 to 20, 2027. |
| Dirtybird x Northern Nights | Announced as July 15 to 18, 2027 (four days), not the estimated Jul 16 to 18. |
| North Coast | Promoter is Collectiv Presents, not React Presents. |
| Breakaway Massachusetts and Carolina | Both links were 404. Now point to the 2027 pages; 2027 dates confirmed and on sale. |

## 2027 rollover status

| 2027 status | Festivals |
|---|---|
| Newly confirmed in this audit (estimate or TBD label removed) | Electric Forest, Tomorrowland, Escape Halloween, Bass Canyon, Breakaway Massachusetts, Breakaway Carolina, Elements, ÎleSoniq, VELD, Osheaga, Dreamstate, Dirtybird x Northern Nights |
| Not announced, now "2027 dates TBA" (sortDate rolled forward one year) | Lost Lands, North Coast, Bridge City Block Party, Nocturnal Wonderland, HARD Summer, Lollapalooza, Up in the Sky |
| Hiatus or defunct, now TBA with a warning | Imagine, Something Wicked, Bonnaroo (2028) |

## How the work was done

- Official sources first; backup outlets are labelled in the Source URL column. Six research passes ran in parallel, then the highest-impact findings were re-checked directly.
- Artist lineups were compared and differences flagged. No lineup list or `headliners` array was edited.
- Several official lineups are published only as images, so those comparisons rest on text sources or are incomplete.
- tomorrowland.com refused the research tool's page fetches; a plain request for the home page confirmed the 2027 dates. Its FAQ pages were not retried, so bag, camera and water rules are flagged.
- One automated probe of a ubbidubbifestival.com page-listing address was blocked by a permission check and was not retried. Ubbi Dubbi bag and re-entry rules are unverified.
- Ticket sale status and prices were true on November 30, 2026 and will change.

## Top items that need your decision

1. **Something Wicked and Imagine:** remove the listings, or keep them with the warning notes?
2. **Unverified safety claims:** "DanceSafe on-site" on Project GLOW, Electric Forest and Movement, and the DanceSafe and harm reduction lines on EDC Las Vegas, could not be confirmed on any official page. Left as is. Recommend removing.
3. **Basscon Wasteland "indoors":** nothing official supports it and the guide says rain or shine. Recommend removing the wording.
4. **ÎleSoniq age:** probably All Ages, not 18+. Check https://ilesoniq.com/en/faq in a browser.
5. **To The Future NYE age:** sources conflict (21+ or 18+). Check https://tixr.com/e/170213.
6. **Lineups:** missing or misspelled names on Nocturnal, Basscon, Electric Forest, Movement, North Coast, Lost Lands, Igloofest and Up in the Sky; announced lineups not yet in `headliners` for Ultra, Coachella, VELD, ÎleSoniq, Tomorrowland Winter, Lightning in a Bottle, EDC Mexico and Proper NYE.
7. **Page items that look wrong but lack a firm source:** Electric Forest wagons and ticket prices, Project GLOW address and stage genres, Elements alcohol limit and Narcan count, Tomorrowland allowed and banned lists.
8. **About sections:** Bass Canyon, Igloofest, VELD and Osheaga have an evergreen "What is" section. The other pages got the 2027 and Past edition layout but no new About copy.

## Site code changes made for "2027 dates TBA"

- Festivals with TBA dates keep a sort date (2026 dates plus one year) so they stay in order, but the homepage, calendar, map and profile page no longer show day numbers, countdowns or Google Calendar links for them. The date column reads "2027 TBA" (Bonnaroo "2028 TBA").
- Imagine and Something Wicked had no 2026 edition, so their old placeholder sort dates were kept.
- The calendar timeline still groups TBA festivals under the month their sort date falls in.
- The 2027 schedule builder now treats "TBA" like "TBD", so these get no Event structured data. Its intro text was updated.
- `CLAUDE.md` was updated to describe the TBA rule.
- Checked in a local preview: calendar list, order and all four filters, homepage countdown, grid, calendar view and filters, map pins, and the layout of the 2027 sections. The signed-in profile calendar was not tested (it needs a login).
- Noticed but not changed: on the homepage, `js/main.js` re-stamps festival card `data-id` by array position after render, which mislabels cards for search highlighting.

## Related content outside this audit (not changed)

| Where | Problem |
|---|---|
| Blog post-009 (English and Spanish) | Recommends Something Wicked as an active festival. |
| Blog post-001 (Project GLOW guide) and `llms.txt` | Written as upcoming for May 2026 and repeats old bag and water rules. |
| Blog electric-forest-2026-evacuated | Says the final night was shut down; a backup outlet says the festival resumed and closed out. Verify. |
| Blog december-2026-raves-nye-festivals | Calls Dreamstate "this weekend", and omits FISHER, Kaskade and Four Tet from Proper NYE. |

## All flagged rows

| Festival | Field | What was found |
|---|---|---|
| EDC MEXICO | Headliners/Lineup | Full lineup is on the official page, by day. No official headliner tier. Verified on page: Martin Garrix, FISHER, Cloonee, ILLENIUM, Kayzo (Fri); Dom Dolla (Sat); Tiesto (Sun); Fatboy Slim (Sat and Sun). Suggested: headliners:['Martin Garrix','Tiësto','FISHER','Dom Dolla','ILLENIUM','Fatboy Slim'] (top billing choice per press) |
| TOMORROWLAND WINTER | Headliners | Lineup is out (backup). data.js headliners still empty. Not applied: lineups were flagged, not edited. |
| TOMORROWLAND WINTER | desc "Seven stages" | Conflict: resort site says eight stages (https://www.alpedhuez.com/en/tomorrowland-winter-alpe-dhuez-3); EDMTunes says five but lists six (Orbyz, Frozen Lotus, Life, MainStage, The Cage, Planaxis) |
| ULTRA MIAMI | Organizer | not re-verified |
| ULTRA MIAMI | Headliners/Lineup | Official Phase 1 is out (25 entries). data.js headliners still empty. Not applied: lineups were flagged, not edited. |
| COACHELLA | Headliners/Lineup | Dua Lipa, Tame Impala, SZA, plus Daddy Yankee (backup). data.js headliners still empty. Not applied: lineups were flagged, not edited. |
| COACHELLA | desc "two identical weekends", "Sahara tent and Yuma warehouse" | Yuma is usually called a tent; not verified |
| UBBI DUBBI | KBYG: No camping | Not confirmable on current official site |
| UBBI DUBBI | KBYG: No re-entry, TSA-style search | No official source reachable |
| UBBI DUBBI | KBYG: Bags (12x12 single compartment, 10x9 fanny, clear hydration bladder, banned items, free water) | No official source reachable. One third-party ticket listing gives a different rule (clear bags 12x6x12), not enough to change |
| EDC LAS VEGAS | Pass availability | Backup reported Dawn and combo passes sold out (May and Oct 2026). Official page today shows Buy Passes on every tier but warns tiers may have sold out |
| EDC LAS VEGAS | KBYG earplugs, kandi, flow toys | LED poi, orbitals, hula hoops, glow items listed as allowed. Earplugs and kandi not listed |
| EDC LAS VEGAS | KBYG harm reduction orgs / DanceSafe | not on official health page; no source found |
| LIGHTNING IN A BOTTLE | Headliners/Lineup | Lineup is out: Justice (DJ set), Jungle, Pretty Lights and others (backup). data.js headliners still empty. Not applied: lineups were flagged, not edited. |
| MOVEMENT DETROIT | 2026 headliners on page | All 13 listed names confirmed. Sara Landry (headliner) is missing; Ellen Allien played b2b DJ Stingray 313. Not applied: lineups were flagged, not edited. |
| MOVEMENT DETROIT | Venue address | not shown on official pages checked |
| MOVEMENT DETROIT | DanceSafe present all weekend | not mentioned on official pages; search found nothing |
| PROJECT GLOW | 2026 set times on page | Official site no longer shows set times. One aggregator (festivaldust) matches all times it listed. Not officially confirmed |
| PROJECT GLOW | Venue address | Official guide says 2500 Independence Ave SE; official Front Gate event page says 2400 E Capitol St SE. Left as is. |
| PROJECT GLOW | Earplugs, sunscreen, hand fans | Not listed either way (personal misting fans listed; aerosols banned) |
| PROJECT GLOW | Kandi and flow toys | Flow toys (poi, orbitals, hoops) are listed as allowed; kandi is not mentioned. Left as is. |
| PROJECT GLOW | Stage genres (lines 441-702) | Official stages page gives no genres. Contradicted by the page's own 2026 lineup (Excision on Eternal; Mau P, Cloonee, LP Giobbi on Pulse; Cosmic Gate on Garden) |
| PROJECT GLOW | DanceSafe on-site both days | Not mentioned on official Health & Wellness, Amenities or FAQ pages; search found nothing |
| PROJECT GLOW | Cool-down zones and chill areas | Not listed for GA (only "VIP chill zones") |
| BONNAROO | sortDate/endDate/days | No 2028 dates announced; 2028-06-15 kept as a sort placeholder only |
| ELECTRIC FOREST | Organizer | Co-produced by Madison House Presents and Insomniac; official site footer uses AEG Presents terms |
| ELECTRIC FOREST | 2026 headliners on page | All 11 listed names confirmed. GRiZ (a top 2026 headliner) is missing. Not applied: lineups were flagged, not edited. |
| ELECTRIC FOREST | data.js desc | String Cheese Incident was billed for 2026. No 2027 lineup yet, so "residency" is unconfirmed for 2027. Left as is. |
| ELECTRIC FOREST | Ticket prices | No official prices published. Third-party figures conflict. Left as is, labelled 2026. |
| ELECTRIC FOREST | "year-round build" | not found |
| ELECTRIC FOREST | Small wagons for gear (ALLOWED) | Only a search-index copy of the official page lists wagons as prohibited. Check electricforest.com and remove the wagon line if confirmed. |
| ELECTRIC FOREST | Flow toys, kandi | not found in current official FAQ |
| ELECTRIC FOREST | DanceSafe on-site | Not found. Festival and DanceSafe have a past dispute (2015, Mixmag) |
| TOMORROWLAND | Organizer | WEAREONE.world organizes it; the page eyebrow says ID&T. Only seen in a search result, so left as is. |
| TOMORROWLAND | "First Ever TML Set" (Calvin Harris) | He played TomorrowWorld (US) in 2013, so "Belgium Debut" is safer. Search results only; left as is. |
| TOMORROWLAND | KBYG: "~30 min from Brussels by shuttle/train" | not confirmed |
| TOMORROWLAND | KBYG: Allowed (small bags, reusable bottles, GoPros, kandi, flow toys) | not confirmed against official FAQ |
| TOMORROWLAND | KBYG: Not allowed (pro cameras, drones, outside alcohol, banners) | only third-party guides for cameras/drones |
| TOMORROWLAND | KBYG: "Free water stations throughout" | not confirmed |
| TOMORROWLAND | KBYG: "Full medical facilities" | not confirmed |
| HARD SUMMER | Location | 2026: Hollywood Park adjacent to SoFi Stadium, 1011 Stadium Dr, Inglewood, CA 90305. 2027 venue not announced |
| ELEMENTS FESTIVAL | KBYG: Alcohol | FAQ contradicts itself: allowed list says "1 case of beer/seltzer or 1 box of wine per 21+ person"; Q&A says "(1) 12 pack of beer OR a box of wine" |
| ELEMENTS FESTIVAL | KBYG: Narcan | Official FAQ permits sealed single-dose Narcan; no "two per person" limit found. Left as is. |
| UP IN THE SKY | 2026 lineup | Headliners confirmed by Live Nation. JamBase (backup) also lists DJ Lo_G, Natti, Haasy and Kid Kamillion, which are not on the page. Official schedule is image only. Not applied: lineups were flagged, not edited. |
| UP IN THE SKY | Altitude ~8,000 feet | not on pages checked |
| UP IN THE SKY | Denver-to-valley shuttle passes | not found on home page or help center getting-there category |
| ÎLESONIQ | Age | Official FAQ appears to say all ages, but only a search summary of the 2025-labelled FAQ was readable. Left at 18+. |
| ÎLESONIQ | Headliners | First 2027 headliners (backup): FISHER, Kygo, SLANDER b2b SVDDEN DEATH, Nico Moreno. data.js headliners still empty. Not applied: lineups were flagged, not edited. |
| IGLOOFEST | Headliners (data.js) | The 8 listed are correct. Seven Lions (headlines Jan 29) is missing. Not applied: lineups were flagged, not edited. |
| IGLOOFEST | Lineup (detail page) | All 15 listed names are correct but many are missing (Seven Lions, tINI, Rodriguez Jr., Trivecta, MUST DIE!, Tony Romera, Marie Davidson, Taiki Nulight, Robbie Doherty, Chris Luno, Tini Gessler, SALOME and support acts). Only the stale "15 artists announced so far" line was fixed. |
| VELD MUSIC FESTIVAL | Headliners (data.js) | Phase one mainstage: Alesso, Chris Lake, deadmau5, Loud Luxury, Martin Garrix, Zedd. data.js headliners still empty. Not applied: lineups were flagged, not edited. |
| VELD MUSIC FESTIVAL | Desc: "Canada's second-biggest EDM festival, drawing six-figure crowds" | Not verified from any official source |
| BASS CANYON | 2026 lineup on page | Cannot verify from official text (image only). Matches JamBase closely. See open questions |
| BREAKAWAY MASSACHUSETTS | Location | Worcester confirmed by press; Palladium not stated officially for 2027 |
| BREAKAWAY MASSACHUSETTS | Age | not stated for 2027. 2026 listed 18+. One search summary claimed All Ages (describes the venue, unreliable) |
| BREAKAWAY MASSACHUSETTS | desc | true for 2026; 2027 venue unconfirmed |
| BREAKAWAY MASSACHUSETTS | KBYG: age, re-entry, bags, bottles, hydration, cashless, items, ticket delivery, weather, End Overdose | Cannot verify for 2027 (2026 page is gone, 2027 FAQ is empty). Rules left in place and now labelled as 2026. |
| BURNING MAN | desc "temporary city of 80,000" | not confirmed; 2026 pre-event coverage cited roughly 70,000+ (search results only) |
| NORTH COAST MUSIC FESTIVAL | 2026 lineup | Official lineup: "Cozyboy" should be Cozy Kev, "GRAVDGR" should be Gravedgr; DJ_Dave, Nimda and Prosecute are missing. Not applied: lineups were flagged, not edited. |
| BASSCON WASTELAND | Name | official: Wasteland SoCal / Wasteland Festival |
| BASSCON WASTELAND | KBYG indoor | No official page says the event is indoors. Official guide says rain or shine and lists ponchos and umbrellas; releases describe festival grounds. Likely wrong, but no source states "outdoors". Suggested: drop the "indoors" and "under a roof" wording. |
| BASSCON WASTELAND | 2026 lineup | 48 names, 3 differences: "Ben Nicky" is billed "Ben Nicky Presents Xtreme"; "Clawz" is "Clawz Presents: For The Floor"; Discovery Project is not on the final official list and Archon is missing. Not applied: lineups were flagged, not edited. |
| NOCTURNAL WONDERLAND | 2026 lineup on page | Official page lists 85. 11 missing (Dack Janiels b2b Mongrel; Dances b2b Techno Tupac; DMZ and Friends; Donald Glaude b2b Thee-O; Hekler; Jordan Savage; Kittamami b2b Tony H; Lily Ardalan; NEDA; THA4SAKEN; Woof Logik). Discovery Project and Fleur Shore are not on the final list. Rename B-Sides to B-Side, "Kendo & SLAYY" to "Kendo b2b SLAYY", and Teddy Pain "DJ Set" to "Bass Set". Not applied: lineups were flagged, not edited. |
| IMAGINE MUSIC FESTIVAL | sortDate / endDate / days | unverified placeholder |
| IMAGINE MUSIC FESTIVAL | Age | not verified |
| BREAKAWAY CAROLINA | Location | 2027: "Charlotte" area per press; venue not on official pages. zMAX listed by a ticket reseller; 2026 was zMAX |
| BREAKAWAY CAROLINA | Age | not stated for 2027; 2026 was 18+ (some tiers 21+) |
| LOST LANDS | 2026 lineup | Image-only officially. Aggregators suggest SQISH should be SQISHI, SJ may be $J, and Usaybflow, Zoey808 and Daxta MC are missing. Check the flyer. Not applied: lineups were flagged, not edited. |
| SOMETHING WICKED | sortDate / endDate / days | Existing placeholder kept. Remove the whole record? |
| SOMETHING WICKED | Location | Sam Houston Race Park was the venue through 2017 only. Left as is. |
| SOMETHING WICKED | Age | Cannot apply to a non-existent edition |
| ESCAPE HALLOWEEN | Name | Insomniac press now calls it "Escape Psycho Circus" for 2026 and 2027; official website title still "Escape Halloween" |
| JACKPOT FESTIVAL | lat/lng | Address is 900 E Fremont St; coordinates not independently verified |
| DECADENCE ARIZONA | Lineup changes since Phase 2 | Gorgon City, Steve Aoki and others added Nov 20 (backup plus official lineup page). Not applied: lineups were flagged, not edited. |
| HIJINX | Organizer | Probably Live Nation, but the sources are a 2022 vendor case study and 2018 venue news. Left empty. |
| HIJINX | Headliners | Official billing appears to be "Ray Volpe b2b Sullivan King" (backup). Not applied: lineups were flagged, not edited. |
| HIJINX | Description | Backup source bills it "Ray Volpe b2b Sullivan King". Left as is. |
| TO THE FUTURE | lat/lng | Not verified (Census geocoder had no match for the address) |
| TO THE FUTURE | Age | Not stated on the official site or FAQ text. Conflict: Nashville Guru says 21+ (backup, local) and resale listings show (21+); aggregator Rave Bonfire says 18+ and cites the official site (not reproducible); Music Festival Wizard reported (via search) 18+. Tixr (official seller) refused automated fetch |
| PROPER NYE / NYD | Headliners | Phase 2 added FISHER, Kaskade and Four Tet b2b Tiga (backup: EDMTunes). Not applied: lineups were flagged, not edited. |
| PROPER NYE / NYD | Description | Still true but omits FISHER, Kaskade and Four Tet. Left as is. |

## Per-festival tables

### EDC MEXICO (`edc-mexico`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Feb 19-21, 2027, days 3 | Feb 19-21, 2027 (Fri-Sun) | https://mexico.edc.com/ ; https://mexico.edc.com/lineup/ | OK |
| sortDate/endDate | 2027-02-19 / 2027-02-21 | same | https://mexico.edc.com/lineup/ | OK |
| Status | listed upcoming | upcoming, tickets on sale (3-day and 1-day), lineup out | https://mexico.edc.com/tickets/ | OK |
| Location | Autodromo Hermanos Rodriguez, Mexico City | same | https://mexico.edc.com/faq/ | OK |
| Organizer | Insomniac | Insomniac (with OCESA) | https://mexico.edc.com/ (Insomniac footer); OCESA co-production per backup coverage (official + backup) | OK |
| Age | 18+ | NOT 18+. FAQ: under 16 may attend with a legal guardian, ticket required age 3+, VIP and alcohol 18+. Hours page: over 16 recommended to attend without an adult. Suggested data.js value: 'All Ages' | https://mexico.edc.com/faq/ ; https://mexico.edc.com/guide/hours-info/ | FIXED |
| Website link | https://mexico.electricdaisycarnival.com | 301 redirects to https://mexico.edc.com/ | https://mexico.electricdaisycarnival.com | FIXED |
| Ticket link | none separate (url) | https://mexico.edc.com/tickets/ (US/CA outlet https://edcmexico.frontgatetickets.com/ , Mexico outlet Ticketmaster MX) | https://mexico.edc.com/tickets/ | OK |
| Headliners/Lineup | [] (empty) | Full lineup is on the official page, by day. No official headliner tier. Verified on page: Martin Garrix, FISHER, Cloonee, ILLENIUM, Kayzo (Fri); Dom Dolla (Sat); Tiesto (Sun); Fatboy Slim (Sat and Sun). Suggested: headliners:['Martin Garrix','Tiësto','FISHER','Dom Dolla','ILLENIUM','Fatboy Slim'] (top billing choice per press) | https://mexico.edc.com/lineup/ ; https://routenote.com/radar/?p=6200 (official + backup) | FLAGGED - needs Logan |
| Description facts | "One of the largest EDM events in Latin America... Formula 1 circuit" | consistent (venue hosts Mexico City Grand Prix, backup) | search coverage (backup) | OK |
| Tagline | Under the Electric Sky (CDMX) | 2027 theme reported as kineticJOURNEY (not a tagline conflict) | https://edmidentity.com/2026/09/08/edc-mexico-2027-theme/ (search result only) (backup) | OK |

### TOMORROWLAND WINTER (`tomorrowland-winter`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Mar 20–27, 2027 | same (Mar 20, 2027 is a Saturday) | https://www.alpedhuez.com/en/tomorrowland-winter-alpe-dhuez-3 ; https://weraveyou.com/2026/09/tomorrowland-winter-2027-alpe-dhuez/ (resort tourism site (host) + backup) | OK |
| sortDate/endDate/days | 2027-03-20 / 03-27 / 7 | 7-day pass product; calendar span is 8 dates | We Rave You (backup) | OK |
| Status | upcoming, lineup TBA | upcoming, lineup announced | https://www.edmtunes.com/2026/11/13/tomorrowland-winter-2027-lineup/ (backup) | FIXED |
| Location | Alpe d'Huez, France | same | same (backup) | OK |
| Organizer | Tomorrowland | Tomorrowland (WEAREONE.world) | search results (backup) | OK |
| Age | 18+ | 18+ | https://www.skiddle.com/festivals/tomorrowland-winter/ (fetched, 2027 listing) (ticket listing, backup) | OK |
| Website link | https://tomorrowlandwinter.com | 307 redirects to https://winter.tomorrowland.com/ | fetched | FIXED |
| Ticket link | (url field only) | https://winter.tomorrowland.com/ | We Rave You (backup) | OK |
| Headliners | [] | Lineup is out (backup). data.js headliners still empty. Not applied: lineups were flagged, not edited. | EDMTunes link above; https://weraveyou.com/2026/11/tomorrowland-winter-2027-full-lineup/ ; https://edmhousenetwork.com/tomorrowland-winter-reveals-full-2027-lineup/ (backup) | FLAGGED - needs Logan |
| desc "Seven stages" | 7 | Conflict: resort site says eight stages (https://www.alpedhuez.com/en/tomorrowland-winter-alpe-dhuez-3); EDMTunes says five but lists six (Orbyz, Frozen Lotus, Life, MainStage, The Cage, Planaxis) | those | FLAGGED - needs Logan |
| desc "2027 lineup TBA." |  | stale | EDMTunes (backup) | FIXED |
| desc ski resort, riding by day / dancing by night, full week |  | consistent | We Rave You (backup) | OK |

### ULTRA MIAMI (`ultra-miami`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Mar 26–28, 2027 | same (Fri-Sun) | https://ultramusicfestival.com/festival-info | OK |
| sortDate/endDate/days | 2027-03-26 / 03-28 / 3 | same | same | OK |
| Status | upcoming, lineup TBA | upcoming, Phase 1 lineup announced, on sale | https://ultramusicfestival.com/lineup/ | FIXED |
| Location | Bayfront Park, Miami FL | same (301 N. Biscayne Blvd) | festival-info | OK |
| Organizer | Ultra Enterprises | not re-verified | none | FLAGGED - needs Logan |
| Age | 18+ | 18+ GA; VIP 21+ | festival-info | OK |
| Website link | https://ultramusicfestival.com | loads, correct | https://ultramusicfestival.com/ | OK |
| Ticket link | (url only) | https://ultramusicfestival.com/tickets | https://ultramusicfestival.com/tickets | OK |
| Headliners/Lineup | [] | Official Phase 1 is out (25 entries). data.js headliners still empty. Not applied: lineups were flagged, not edited. | https://ultramusicfestival.com/lineup/ | FLAGGED - needs Logan |
| desc "7 stages" (mainstage, RESISTANCE, Live Stage, Worldwide) | 7 | 7 stages in 2026 (backup, search results incl. Miami New Times); 2027 stage count not published | https://www.miaminewtimes.com/?p=40534436 (backup) | OK |
| desc "2027 lineup TBA." |  | stale | lineup page | FIXED |
| desc "every March", "anchor of Miami Music Week" |  | consistent | n/a | OK |

### COACHELLA (`coachella`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Apr 9–11 + Apr 16–18, 2027 | same | https://www.coachella.com/ | OK |
| sortDate/endDate/days | 2027-04-09 / 04-18 / 6 | same | same | OK |
| Status | upcoming, lineup TBA | lineup out, sold out, resale only | https://www.coachella.com/ ; https://liveforlivemusic.com/news/coachella-2027-lineup/ (official + backup) | FIXED |
| Location | Empire Polo Club, Indio CA | same | search results (TheWrap and others) (backup) | OK |
| Organizer | Goldenvoice | same | search results (backup) | OK |
| Age | All Ages | All ages; 5 and under free; campers under 18 need parent/guardian | https://www.coachella.com/faq | OK |
| Website link | https://coachella.com | correct (www.coachella.com fetched) | https://www.coachella.com/ | OK |
| Ticket link | (url only) | Resale links listed on official homepage (not opened): https://www.axs.com/events/1407924/coachella-valley-music-arts-festival-2027-weekend-1-tickets?skin=coachella and https://www.axs.com/events/1407930/coachella-valley-music-arts-festival-2027-weekend-2-tickets?skin=coachella | https://www.coachella.com/ | OK |
| Headliners/Lineup | [] | Dua Lipa, Tame Impala, SZA, plus Daddy Yankee (backup). data.js headliners still empty. Not applied: lineups were flagged, not edited. | https://liveforlivemusic.com/news/coachella-2027-lineup/ ; https://www.thewrap.com/creative-content/music/coachella-2027-headliners-dua-lipa-tame-impala-sza-daddy-yankee/ (backup) | FLAGGED - needs Logan |
| desc "2027 lineup TBA - Coachella usually announces between October and December." |  | stale | above (backup) | FIXED |
| desc "two identical weekends", "Sahara tent and Yuma warehouse" |  | Yuma is usually called a tent; not verified | none | FLAGGED - needs Logan |

### UBBI DUBBI (`ubbi-dubbi`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Apr 23–24, 2027 | Same | https://ubbidubbifestival.com ; Eventim ticket page | OK |
| sortDate / endDate / days | 2027-04-23 / 2027-04-24 / 2 | Same | same | OK |
| Status | Upcoming, on sale | On sale (early bird GA $159 banner; Eventim sells GA Tier 1 and VIP Tier 2) | https://ubbidubbifestival.com ; https://wl.eventim.us/event/Ubbi-Dubbi-2027/708224?afflky=DiscoDonniePresents | OK |
| Location | Panther Island Pavilion, Fort Worth, TX | Panther Island, 395 Purcey Street, Fort Worth, TX 76102 | Eventim page | OK |
| Organizer | Disco Donnie Presents | Company rebranded as "Disco Presents" in Feb 2024 | https://news.pollstar.com/2024/02/06/disco-donnie-presents-celebrates-30-years-rebrands-as-disco-presents/ ; Eventim page title "Disco Presents - Ubbi Dubbi at Panther Island" (Backup + official) | FIXED |
| Age | 18+ | 18+ on all ticket types | Eventim page | OK |
| Website link | https://ubbidubbifestival.com | HTTP 200, 2027 content | same | OK |
| Ticket link | https://ubbidubbifestival.com | Direct: https://wl.eventim.us/event/Ubbi-Dubbi-2027/708224?afflky=DiscoDonniePresents | official homepage | OK |
| Headliners | ILLENIUM, Steve Aoki, Galantis, MK, Deorro, NGHTMRE, Adventure Club, Sullivan King | All on the bill | https://www.edmtunes.com/2026/11/06/ubbi-dubbi-2027-lineup/ (Backup (official lineup is image only)) | OK |
| Lineup (page, 42 names) | 42 acts | 42 names match a full transcription (aggregator); the 21 names in EDMTunes all match. No misspellings found. The aggregator says one poster slot is deliberately concealed | edmtunes above ; https://festivawl.com/festivals/ubbi-dubbi-festival/2027-lineup-ud/ (aggregator) (Backup) | OK |
| Tagline / desc / theme | Canditopia, eighth edition | Confirmed | https://ubbidubbifestival.com ; edmtunes 2027 (Official + backup) | OK |
| KBYG: No camping | stated | Not confirmable on current official site | none | FLAGGED - needs Logan |
| KBYG: Early bird $159, deposit $29 | stated | Matches official homepage today | https://ubbidubbifestival.com | OK |
| KBYG: 2025 gate hours | "In 2025, gates opened at 3 PM" | Stale 2025 gate times removed; page now says 2027 hours are not posted | https://ubbidubbifestival.com | FIXED |
| KBYG: 18+ photo ID, 21+ alcohol, ID rules, second ID | stated | 18+ confirmed; other details not confirmable | Eventim | OK |
| KBYG: No re-entry, TSA-style search | stated | No official source reachable | none | FLAGGED - needs Logan |
| KBYG: Bags (12x12 single compartment, 10x9 fanny, clear hydration bladder, banned items, free water) | stated | No official source reachable. One third-party ticket listing gives a different rule (clear bags 12x6x12), not enough to change | none | FLAGGED - needs Logan |
| KBYG: hotel link | "official site has a hotel booking link" | Confirmed ("Book Hotel") | https://ubbidubbifestival.com | OK |
| KBYG: location page | "Parking and rideshare drop-off details are on the official site's location page." | The location page does not exist; sentence replaced | https://ubbidubbifestival.com/location/ | FIXED |

### BEYOND WONDERLAND (`beyond-wonderland`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Mar 26-27, 2027; days 2 | same (Fri-Sat) | https://socal.beyondwonderland.com/ ; https://beyondsocal.frontgatetickets.com/event/6me135q7s6sk3yzd | OK |
| sortDate/endDate | 2027-03-26 / 2027-03-27 | same | same | OK |
| Status | upcoming | announced, on sale | https://socal.beyondwonderland.com/ | OK |
| Location | NOS Events Center, San Bernardino CA | same, 689 S E St, San Bernardino, CA 92408 | Front Gate page | OK |
| Organizer | Insomniac | Insomniac | https://press.insomniac.com/blog/beyond-wonderland-announces-2027-festival-with-limited-pre-sale | OK |
| Age | 18+ | 18+ | Front Gate page | OK |
| Website link | https://beyondwonderland.com | hub page linking SoCal, Midwest, PNW editions | https://beyondwonderland.com | FIXED |
| Ticket link | none separate | https://beyondsocal.frontgatetickets.com/ (event pages linked from SoCal site) | https://socal.beyondwonderland.com/ | OK |
| Headliners/Lineup | [] | none announced for 2027 | https://socal.beyondwonderland.com/lineup/ | OK |
| desc facts | "2027 lineup TBA", themed stages, NOS | still true | same | OK |

### EDC LAS VEGAS (`edc`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | May 14-16 + May 21-23, 2027; days 6 | same | https://lasvegas.edc.com/ ; https://press.insomniac.com/blog/edc-las-vegas-introduces-new-dusk-till-dawn-2027-12-day-festival-concept-spanning-two-consecutive-weekends | OK |
| sortDate/endDate | 2027-05-14 / 2027-05-23 | same | same | OK |
| Status | upcoming, on sale | upcoming, on sale | https://lasvegas.edc.com/tickets/ | OK |
| Location | Las Vegas Motor Speedway, NV | same, 7000 N Las Vegas Blvd, Las Vegas, NV 89115 | https://lasvegas.edc.com/guide/hours-and-info/ | OK |
| Organizer | Insomniac | Insomniac | https://press.insomniac.com (releases above) | OK |
| Age | 18+ | 18+ to enter (even with guardian), 21+ VIP/alcohol | https://lasvegas.edc.com/faq/ | OK |
| Website link | https://lasvegas.electricdaisycarnival.com | 301 to https://lasvegas.edc.com/ | https://lasvegas.electricdaisycarnival.com | FIXED |
| Ticket link (page) | lasvegas.electricdaisycarnival.com | https://lasvegas.edc.com/tickets/ | https://lasvegas.edc.com/tickets/ | FIXED |
| Headliners | [] | none announced | https://lasvegas.edc.com/lineup/ | OK |
| 2026 lineup on page (12 names) | Garrix, de Witte, Robinson, Fisher, Summit, Above & Beyond, Kaskade, Armin, Zedd, Chris Lake, Tiesto, Mau P | Garrix, Fisher, Summit, Kaskade, Tiesto in official release; de Witte, Robinson, Above & Beyond, Armin, Zedd in 2026 set times; Chris Lake and Mau P in pre-event coverage | release above; https://weraveyou.com/2026/05/edc-las-vegas-2026-set-times/ ; search coverage (official + backup) | OK |
| desc facts | two weekends first time, 12-day run, lower capacity | matches release | press release | OK |
| Price line | $399 / $599 | Launch prices (May 2026) were $399.99 / $599.99 all-in. Official ticket page now: GA $479.99 (Dusk), $529.99 (Dawn), $859.99 (both), all-in, $5 deposit | https://lasvegas.edc.com/tickets/ | FIXED |
| Pass availability | "passes are on sale" | Backup reported Dawn and combo passes sold out (May and Oct 2026). Official page today shows Buy Passes on every tier but warns tiers may have sold out | https://www.ticketnews.com/2026/10/edc-las-vegas-2027-12-day-programming/ (backup); https://lasvegas.edc.com/tickets/ | FLAGGED - needs Logan |
| KBYG venue address | 7000 Las Vegas Blvd N | same | hours-and-info | OK |
| KBYG shuttles | from the Strip, recommended | official shuttles on sale, Strip stops | https://lasvegas.edc.com/travel/shuttles/ | OK |
| KBYG tiers/layaway | GA, GA+, VIP; layaway via Front Gate | tiers confirmed; layaway from $5 deposit | tickets page; press release | OK |
| KBYG hydration packs | up to 70oz | no oz limit published: clear or non-clear, max two main compartments plus one small, empty on entry | hours-and-info | FIXED |
| KBYG small bags | "Small bags" | clear bags max 12x6x12 in; clutches max 6x9 in | hours-and-info | FIXED |
| KBYG sunscreen | no aerosol | aerosols prohibited; sunscreen itself not listed on LV page | hours-and-info | OK |
| KBYG sealed water bottles | allowed | wrong/unsupported: reusable bottles must be empty; outside food and beverages prohibited | hours-and-info | FIXED |
| KBYG earplugs, kandi, flow toys | allowed | LED poi, orbitals, hula hoops, glow items listed as allowed. Earplugs and kandi not listed | hours-and-info | FLAGGED - needs Logan |
| KBYG outside food/alcohol, pro cameras, drones, laser pointers | prohibited | confirmed | hours-and-info | OK |
| KBYG totems | over 10ft not allowed | max 10 ft | hours-and-info | OK |
| KBYG stages | includes pixel forest, lacks bionicJUNGLE | 9 stages: kineticFIELD, cosmicMEADOW, circuitGROUNDS, neonGARDEN, bassPOD, wasteLAND, quantumVALLEY, stereoBLOOM, bionicJUNGLE (plus art cars) | https://lasvegas.edc.com/experience/stages/ | FIXED |
| KBYG water stations, medical | yes | free hydration stations, free first aid, Ground Control | https://lasvegas.edc.com/guide/health-wellness/ | OK |
| KBYG harm reduction orgs / DanceSafe | "partnered with harm reduction orgs", "DanceSafe typically present" | not on official health page; no source found | https://lasvegas.edc.com/guide/health-wellness/ (no mention) | FLAGGED - needs Logan |

### LIGHTNING IN A BOTTLE (`lightning-in-a-bottle`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | May 26–30, 2027 | same (Wed-Sun) | https://www.libfestival.org/ | OK |
| sortDate/endDate/days | 2027-05-26 / 05-30 / 5 | same (campgrounds close Mon May 31) | https://www.libfestival.org/info-faq | OK |
| Status | no lineup | Announced and on sale; no stale text on the record | https://www.libfestival.org/ | OK |
| Location | Buena Vista Lake, Bakersfield CA | Buena Vista Aquatic Recreational Area, 13601 Ironbark Road, Bakersfield, CA | info-faq | OK |
| Organizer | Do LaB | same | info-faq (thedolab contact) | OK |
| Age | All Ages | All ages; under 18 needs parent or court-appointed guardian | info-faq | OK |
| Website link | https://lightninginabottle.org | 301 redirects to https://www.libfestival.org/ | fetched | FIXED |
| Ticket link | (url only) | https://www.tixr.com/groups/dolab/events/lightning-in-a-bottle-2027-190857 | https://www.libfestival.org/ | OK |
| Headliners/Lineup | [] | Lineup is out: Justice (DJ set), Jungle, Pretty Lights and others (backup). data.js headliners still empty. Not applied: lineups were flagged, not edited. | https://edmhousenetwork.com/lightning-in-a-bottle-unveils-2027-lineup/ (Nov 18, 2026) (backup) | FLAGGED - needs Logan |
| desc (camping, electronic music, art, yoga, community) |  | consistent; no stale text | n/a | OK |

### MOVEMENT DETROIT (`movement`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | May 29-31, 2027 | same | https://movementfestival.com/faqs | OK |
| sortDate/endDate/days | 2027-05-29 / 05-31 / 3 | same | same | OK |
| Status | lineup TBA | on sale, lineup TBA | https://movementfestival.com/tickets | OK |
| Location | Hart Plaza, Detroit MI | same | https://movementfestival.com | OK |
| Organizer | Paxahau | Paxahau | https://movementfestival.com (footer "Produced by Paxahau") | OK |
| Age | 18+ | WRONG. GA is all ages; VIP 21+; kids 12 and under free with a parent | https://movementfestival.com/start-here ; 2027 Eventim passes labelled GA All Ages / VIP 21+ (search result, https://www.eventim.us/event/Movement-Music-Festival-2027/694080) | FIXED |
| Website link | https://movement.us (data), https://www.movement.us (page) | https://movementfestival.com | https://movementfestival.com | FIXED |
| Ticket link | www.movement.us | https://movementfestival.com/tickets | same | FIXED |
| Headliners (data.js) | [] | 2027 lineup not announced | official | OK |
| 2026 headliners on page | 13 names | All 13 listed names confirmed. Sara Landry (headliner) is missing; Ellen Allien played b2b DJ Stingray 313. Not applied: lineups were flagged, not edited. | https://electronicgroove.com/movement-detroit-reveals-2026-program-with-over-115-acts/ ; https://www.jambase.com/article/movement-detroit-2026-lineup ; https://www.edmtunes.com/2026/01/movement-festival-2026-full-lineup/ (backup) | FLAGGED - needs Logan |
| Official lineup page | n/a | movementfestival.com/lineup meta says 2026 but its image names look like an older (2025) bill; do not use it | https://movementfestival.com/lineup | OK |
| Stages count | 5 Stages | 6 stages | https://movementfestival.com/experience-page/experience (2026) | FIXED |
| Stage names | Main Stage, Underground, Red Bull Music Stage, Stargate, Made In Detroit | Movement, Waterfront (presented by JARS), Pyramid, Stargate, Detroit, Underground | same | FIXED |
| Single Day / Weekend / VIP prices | $217 / $299 / Available (2026) | 2027 prices not shown on official page; only deposits ($60 GA / $65 VIP) | https://movementfestival.com/tickets | FIXED |
| No outside food or beverages | yes | prohibited | https://movementfestival.com/help/whats-allowed | OK |
| Cash and card accepted | yes | primarily cashless; some vendors take cash | https://movementfestival.com/start-here | FIXED |
| Venue address | 1 Hart Plaza, Detroit MI 48226 | not shown on official pages checked | none | FLAGGED - needs Logan |
| DTW ~30 min; QLINE and People Mover; rideshare | stated | QLINE, People Mover, rideshare zones confirmed; DTW drive time not checked | https://movementfestival.com/start-here | OK |
| DanceSafe present all weekend | claimed | not mentioned on official pages; search found nothing | https://movementfestival.com/help/public-safety | FLAGGED - needs Logan |
| Free water stations | yes | yes | https://movementfestival.com/start-here | OK |
| Medical staff | yes | medical tents / first aid | https://movementfestival.com/help/public-safety | OK |
| Re-entry (not on page) | none | re-entry allowed during festival hours | https://movementfestival.com/help/public-safety | OK |
| Bag policy (not on page) | none | bags max 12"x12"; no framed backpacks; empty plastic/aluminum bottles and hydration packs OK | https://movementfestival.com/help/whats-allowed | OK |

### PROJECT GLOW (`project-glow`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jun 5-6, 2027 | June 5-6, 2027 | https://projectglowfest.com/guide/hours-and-info/ | OK |
| sortDate/endDate/days | 2027-06-05 / 06-06 / 2 | same | same | OK |
| Status | next edition, lineup TBA | confirmed, passes on sale, lineup TBA | https://projectglowfest.com/tickets/ | OK |
| Location | RFK Festival Grounds, Washington DC | same | https://projectglowfest.com/travel/ | OK |
| Organizer | Insomniac | Insomniac with Club Glow | https://clubglow.com/about/ ; https://www.insomniac.com/events/our-world/project-glow/ | OK |
| Age | 18+ | 18+ (21+ alcohol, valid photo ID) | https://projectglowfest.com/guide/hours-and-info/ | OK |
| data.js url | https://projectglow.frontgatetickets.com/ | Front Gate page loads and sells tickets; left as is. Official site projectglowfest.com is linked on the detail page. | https://projectglowfest.com | OK |
| Detail page ticket link (line 377) | projectglow.frontgatetickets.com | works, 2027 events listed | https://projectglow.frontgatetickets.com/ | OK |
| Detail page official site (378, 423) | projectglowfest.com | works | https://projectglowfest.com | OK |
| Headliners (data.js) | [] | 2027 lineup not announced | https://projectglowfest.com/lineup/ | OK |
| 2026 lineup on page | 54 billings | Names and day/stage split match official 2026 lineup (27 + 27). Only billing nuances: official "Damon Pirko & Chase Norman" (page says B2B), "Gryffin (Sunset Set)", "Porter Robinson (DJ Set)". No missing/extra acts | https://projectglowfest.com/lineup/ | OK |
| 2026 set times on page | per-set times | Official site no longer shows set times. One aggregator (festivaldust) matches all times it listed. Not officially confirmed | https://www.festivaldust.com/festivals/project-glow-2026-washingtondc/lineup (aggregator only) | FLAGGED - needs Logan |
| Headliner badges (2026) | Prydz, Zeds Dead, Moudaber B2B Chasewest, Excision B2B Sullivan King, Mau P | closers confirmed for Prydz (Sat) and Excision B2B SK (Sun) | https://www.edmtunes.com/2026/06/event-review-five-years-of-washington-d-c-s-project-glow/ (backup) | OK |
| data.js desc | "Born from Club GLOW, the longest-running electronic music promoter on the East Coast" | Club Glow says "ONE OF the longest-running" | https://clubglow.com/about/ | FIXED |
| data.js desc | Three custom stages | 3 stages (Eternal, Pulse, Secret Garden) | https://projectglowfest.com/stages/ | OK |
| Ticket prices | GA from $119, GA+ from $139, VIP from $249, labelled 2026 | 2027 all-in: GA $139.99 ($119 + $20.99 fees), GA+ $179.99 ($159 + $20.99), VIP $279.99 ($239 + $40.99) | https://projectglowfest.com/tickets/ ; https://projectglow.frontgatetickets.com/event/81rf42r5ikwmctnm | FIXED |
| Layaway deposit | $5 | $20 deposit currently shown | https://projectglowfest.com/tickets/ | FIXED |
| Venue address | 2400 E Capitol St SE, DC 20003 | Official guide says 2500 Independence Ave SE; official Front Gate event page says 2400 E Capitol St SE. Left as is. | https://projectglowfest.com/guide/hours-and-info/ ; https://projectglow.frontgatetickets.com/event/81rf42r5ikwmctnm | FLAGGED - needs Logan |
| Metro | Stadium-Armory, Orange/Blue/Silver | same | https://projectglowfest.com/travel/ | OK |
| Rideshare | drop-off zones available | designated rideshare area | same | OK |
| Bag policy | Small backpacks (under 18") | Clear bags max 12"x6"x12"; clutch max 6"x9" (clear or not); hydration packs (clear or not) with max two main compartments + one smaller, empty at entry. NO ordinary backpacks | https://projectglowfest.com/guide/hours-and-info/ | FIXED |
| Water | Sealed water bottles up to 32oz | Reusable water bottles, must be EMPTY on entry; outside beverages banned | same | FIXED |
| Earplugs, sunscreen, hand fans | allowed | Not listed either way (personal misting fans listed; aerosols banned) | same | FLAGGED - needs Logan |
| Kandi and flow toys | allowed | Flow toys (poi, orbitals, hoops) are listed as allowed; kandi is not mentioned. Left as is. | same | FLAGGED - needs Logan |
| Outside food and alcohol | banned | banned | same | OK |
| Pro cameras / detachable lenses | banned | banned | same | OK |
| Umbrellas with metal tips | banned | "large umbrellas" banned; nothing about metal tips | same | FIXED |
| Laser pointers, drones, selfie sticks | banned | lasers and drones banned; selfie sticks not listed, GoPro extendable poles are ALLOWED | same | FIXED |
| Stage genres (lines 441-702) | Eternal "House/Techno/Progressive", Pulse "Bass/Dubstep/Experimental", Garden "Techno/Deep House/Underground" | Official stages page gives no genres. Contradicted by the page's own 2026 lineup (Excision on Eternal; Mau P, Cloonee, LP Giobbi on Pulse; Cosmic Gate on Garden) | https://projectglowfest.com/stages/ ; /lineup/ | FLAGGED - needs Logan |
| DanceSafe on-site both days | claimed | Not mentioned on official Health & Wellness, Amenities or FAQ pages; search found nothing | https://projectglowfest.com/guide/health-wellness/ | FLAGGED - needs Logan |
| Free water stations | yes | yes, free hydration stations | same | OK |
| Medical tents | yes | first aid stations and medical teams, free | same | OK |
| Cool-down zones and chill areas | yes | Not listed for GA (only "VIP chill zones") | https://projectglowfest.com/tickets/ | FLAGGED - needs Logan |
| GA+ perks | expedited entry + AC rest areas | expedited entry + premium air-conditioned RESTROOM trailers (not "rest areas") | https://projectglowfest.com/tickets/ | FIXED |
| VIP perks | Premium viewing + lounge | Fast entry, dedicated VIP dance areas, VIP chill zones, gourmet food and drink options | same | FIXED |
| Hours / re-entry / camping (not on page) | none | 1 PM to 11 PM daily; no re-entry; no camping; cashless | https://projectglowfest.com/guide/hours-and-info/ ; /guide/amenities-services/ | OK |

### BONNAROO (`bonnaroo`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jun 2028 (est) · No 2027 edition | '2028 dates TBA · No 2027 edition' | https://help.bonnaroo.com/article/1270-bonnaroo-2027 | FIXED |
| sortDate/endDate/days | 2028-06-15 / 06-18 / 4 | No 2028 dates announced; 2028-06-15 kept as a sort placeholder only | none | FLAGGED - needs Logan |
| Status | back in 2028 | No 2027 edition (official). Plan to return in 2028 reported by Stereogum (backup). | https://help.bonnaroo.com/article/1270-bonnaroo-2027 ; https://stereogum.com/2509115/bonnaroo-taking-a-much-needed-year-off-in-2027/news | OK |
| Location | Manchester, TN | Manchester, TN (The Farm) | https://www.bonnaroo.com | OK |
| Organizer | C3 Presents | help center is (c) C3 Presents | https://help.bonnaroo.com | OK |
| Age | All Ages | all ages, no minimum | https://help.bonnaroo.com/article/1120-age-kids-child-policy | OK |
| Website link | https://bonnaroo.com | 200, redirects to www | https://www.bonnaroo.com | OK |
| Ticket link | none | /tickets shows signup only | https://www.bonnaroo.com/tickets | OK |
| Headliners | [] | n/a | none | OK |
| Description / warning | storm damage from back-to-back years | official: The Farm needs to rest and recover after back-to-back years of storms | help article | OK |

### ELECTRIC FOREST (`eforest`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jun 24-27, 2027 (est) | Jun 24-27, 2027 CONFIRMED (drop "(est)") | https://electricforest.com | FIXED |
| sortDate/endDate/days | 2027-06-24 / 06-27 / 4 | same | same | OK |
| Status | expected | 2027 announced; sales TBA | same | FIXED |
| Location | Rothbury, Michigan | Double JJ Resort, Rothbury, MI | https://electricforest.frontkb.com/en/articles/8700161 | OK |
| Organizer | Insomniac | Co-produced by Madison House Presents and Insomniac; official site footer uses AEG Presents terms | https://en.wikipedia.org/wiki/Electric_Forest ; https://edmmaniac.com/festival-report-card-electric-forest-2026/ (search) (backup/weak) | FLAGGED - needs Logan |
| Age | All Ages (18+ for alcohol on detail page) | All ages; 2 and under free, 3+ need wristband; alcohol is 21+ | https://electricforest.frontkb.com/en/articles/8706369 ; /8703233 | FIXED |
| Website link | https://electricforest.com | 200 | same | OK |
| Ticket link | electricforest.com "BUY TICKETS" | loads, but nothing is on sale | https://electricforest.com | FIXED |
| data.js headliners | [] | 2027 lineup not announced | official | OK |
| 2026 headliners on page | 11 names | All 11 listed names confirmed. GRiZ (a top 2026 headliner) is missing. Not applied: lineups were flagged, not edited. | https://www.broadwayworld.com/article/Electric-Forest-Unveils-Initial-Music-Lineup-for-2026-Edition-20251208 ; https://www.jambase.com/article/electric-forest-2026-lineup-griz-illenium-sci-chris-lake (backup) | FLAGGED - needs Logan |
| data.js desc | "a String Cheese Incident residency" | String Cheese Incident was billed for 2026. No 2027 lineup yet, so "residency" is unconfirmed for 2027. Left as is. | https://relix.com/news/detail/electric-forest-unveils-2026-initial-artist-lineup-the-string-cheese-incident-with-shpongle-daniel-donatos-cosmic-country-griz-eggy-underscores-and-more/ (backup) | FLAGGED - needs Logan |
| Ticket prices | GA from $399, Good Life from $799, Day from $99 | No official prices published. Third-party figures conflict. Left as is, labelled 2026. | search only (https://camperchamp.com/usa/electric-forest-statistics/) (aggregator) | FLAGGED - needs Logan |
| Layaway | available | official FAQ calls it Payment Plans | https://electricforest.frontkb.com/en/articles/8706241 | OK |
| Camping | integral, on site | on-site campgrounds | frontkb campgrounds | OK |
| Sherwood Forest 24-hour installation | 24-hour | Venue closes 1 hour after music ends each night; campgrounds are what is 24 hours | https://electricforest.frontkb.com/en/articles/8699777 ; /8699713 | FIXED |
| "year-round build" | claimed | not found | none | FLAGGED - needs Logan |
| Small wagons for gear (ALLOWED) | allowed | Only a search-index copy of the official page lists wagons as prohibited. Check electricforest.com and remove the wagon line if confirmed. | https://electricforest.com/festival-info/ (search snippet) (official, indirect) | FLAGGED - needs Logan |
| Flow toys, kandi | allowed | not found in current official FAQ | none | FLAGGED - needs Logan |
| Reusable water bottles | allowed | search index of official page: empty bottles/hydration packs in venue, one factory-sealed bottle up to 1 gallon | same (official, indirect) | OK |
| Camping gear | allowed | yes in campgrounds (tents) | frontkb campgrounds | OK |
| DanceSafe on-site | claimed | Not found. Festival and DanceSafe have a past dispute (2015, Mixmag) | https://mixmag.net/read/harm-reduction-group-dancesafe-asked-to-leave-festival-news | FLAGGED - needs Logan |
| Medical staff | yes | yes, venue and campgrounds | https://electricforest.frontkb.com/en/articles/8700801 | OK |
| Free water stations | yes | yes, venue and campgrounds | https://electricforest.frontkb.com/en/articles/8699905 | OK |
| Re-entry (not on page) | none | no campground exit/re-entry without staff authorization | https://electricforest.frontkb.com/en/articles/8704257 | OK |

### TOMORROWLAND (`tomorrowland`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jul 16–18 + Jul 23–25, 2027 (est) | Jul 16–18 + Jul 23–25, 2027 (confirmed; also on the tomorrowland.com home page) | https://www.tomorrowland.com/ ; https://www.brusselstimes.com/2414356/tomorrowland-2027-everything-you-need-to-know-about-ticket-sales-in-belgium | FIXED |
| sortDate/endDate/days | 2027-07-16 / 2027-07-25 / 6 | same (Jul 16, 2027 is a Friday) | BT (backup) | OK |
| Status | dates not confirmed | 2027 announced; theme and lineup TBA | BT, EHN (backup) | FIXED |
| Location | Boom, Belgium / De Schorre | De Schorre, Boom | BT (backup) | OK |
| Organizer | data.js "Tomorrowland"; page "ID&T" | WEAREONE.world organizes it; the page eyebrow says ID&T. Only seen in a search result, so left as is. | https://news.pollstar.com/2026/01/23/calvin-harris-david-guetta-martin-garrix-headline-stacked-tomorrowland-belgium-lineup (search result) (backup) | FLAGGED - needs Logan |
| Age | data.js "All Ages"; page "18+ (some 16+ options)" | 18+ | https://www.vrt.be/vrtnws/nl/2022/07/14/tomorrowland-enkel-voor-meerderjarigen/ ; https://www.test-achats.be/famille-prive/loisirs/news/festival-tomorrowland | FIXED |
| Website link | https://tomorrowland.com / https://www.tomorrowland.com | official domain; page content not fetchable | search results | OK |
| Ticket link | https://www.tomorrowland.com | same | n/a | OK |
| Headliners/Lineup (data.js) | [] | 2027 lineup not announced | EHN (backup) | OK |
| Past lineup (page, 2026) | 13 names | Calvin Harris, Martin Garrix, Hardwell, David Guetta, Fisher, John Summit, The Chainsmokers, Sebastian Ingrosso, Armin van Buuren confirmed (https://electronicgroove.com/tomorrowland-share-full-consciencia-line-up-and-timetable/); Sara Landry and Nico Moreno (https://www.skiddle.com/news/all/Tomorrowland-reveals-massive-2026-lineup-/61205/); ILLENIUM and I Hate Models seen only in search results (DJ Mag live updates https://djmag.com/live/tomorrowland-2026-live-updates and others). Spellings fine. This is a selection, not an official "headliner" tier | listed (backup) | OK |
| "First Ever TML Set" (Calvin Harris) | badge | He played TomorrowWorld (US) in 2013, so "Belgium Debut" is safer. Search results only; left as is. | search results incl. https://kiss951.com/2026/01/26/calvin-harris-to-make-tomorrowland-belgium-debut-as-festival-unveils-2026-lineup/ (backup) | FLAGGED - needs Logan |
| Description facts (500+ artists, 16 stages, 400,000+, two weekends, DreamVille) |  | 2026: 850+ artists, 16 stages, about 400,000 visitors | VRT FR (backup) | OK |
| data.js desc "2027 theme and lineup TBA" |  | still true | EHN (backup) | OK |
| Ticket prices box | 2026: day from €95, weekend from €325 | 2027: day €144 pre-sale / €159 worldwide sale; weekend €335 pre-sale / €410 worldwide (residents €125 / €310). The €95/€325 figures could not be confirmed for 2026 | BT (backup) | FIXED |
| KBYG: Venue | De Schorre; DreamVille camping | confirmed (DreamVille next to grounds) | BT (backup) | OK |
| KBYG: "~30 min from Brussels by shuttle/train" |  | not confirmed | none | FLAGGED - needs Logan |
| KBYG: shuttles from Brussels and Antwerp |  | City shuttles from several Belgian cities (2026); airport shuttles for DreamVille from Brussels, Charleroi, Eindhoven | TA (backup) | OK |
| KBYG: "Weekend tickets sell out in minutes", pre-registration |  | pre-registration required step, opens Dec 2, 2026 | RTS, DJ Mag (backup) | OK |
| KBYG: Allowed (small bags, reusable bottles, GoPros, kandi, flow toys) |  | not confirmed against official FAQ | none official | FLAGGED - needs Logan |
| KBYG: Not allowed (pro cameras, drones, outside alcohol, banners) |  | only third-party guides for cameras/drones | none official | FLAGGED - needs Logan |
| KBYG: "Free water stations throughout" |  | not confirmed | none | FLAGGED - needs Logan |
| KBYG: "Full medical facilities" |  | not confirmed | none | FLAGGED - needs Logan |
| KBYG: "Drug checking via official partners" |  | FALSE. VRT (Jul 16, 2026): drug testing for festivalgoers is not possible in Belgium. The only on-site lab (NICC) is forensic testing of seized drugs. 2026 services mentioned: voluntary drug disposal "mercy bins" at the entrance, We Care A Lot referrals, aftercare | VRTd (backup) | FIXED |

### DIRTYBIRD CAMPOUT X NORTHERN NIGHTS (`dirtybird-northern-nights`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jul 16–18, 2027 (est) | Jul 15–18, 2027 | https://northernnights.org/ | FIXED |
| sortDate/endDate/days | 2027-07-16 / 07-18 / 3 | 2027-07-15 / 2027-07-18 / 4 | same | FIXED |
| Status | estimated | confirmed, on sale, lineup early 2027 | https://northernnights.org/lineup | FIXED |
| Location | Cook's Valley Campground, Piercy, CA | same | https://northernnights.org/ ; Mendo Voice (Piercy) (official + backup) | OK |
| Organizer | Dirtybird | Joint event of Northern Nights Music Festival and Dirtybird Campout | https://electronicgroove.com/dirtybird-campout-x-northern-nights-returns-2026/ (backup) | OK |
| Age | 18+ | 18+ on the 2026 listing; 2027 official policy not seen | https://lostcoastoutpost.com/lowdown/events/dirtybird-campout-x-northern-nights-music-festival/ (backup, local news listing) | OK |
| Website link | https://northernnights.org/ | correct, shows 2027 | fetched | OK |
| Ticket link | (url only) | https://www.tixr.com/pr/CENTER/200739 | https://northernnights.org/ | OK |
| Headliners/Lineup | [] | not announced for 2027 | https://northernnights.org/lineup | OK |
| 2026 past lineup (reference) | n/a | CloZee, Tape B, Walker & Royce b2b VNSSA, Hamdi, Justin Martin, LP Giobbi, Flowdan, Todd Edwards, Ivy Lab, DJ Minx | https://northernnights.org/lineup | OK |
| desc "three days" | 3 | four days | https://northernnights.org/ | FIXED |
| desc redwoods, Eel River, swim between sets |  | Eel River and redwoods confirmed | Electronic Groove (backup) | OK |

### LOLLAPALOOZA (`lollapalooza`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jul 29 - Aug 1, 2027 (est) | '2027 dates TBA' | https://help.lollapalooza.com/article/964-festival-dates-hours | FIXED |
| sortDate/endDate | 2027-07-29 / 08-01 | Rolled forward from the 2026 dates: 2027-07-30 / 2027-08-02 (sort only) | same | FIXED |
| days | 4 | billed as 4 days | https://www.lollapalooza.com | OK |
| Status | expected | official site is collecting signups for 2027 dates, lineup and tickets | same | FIXED |
| Location | Grant Park, Chicago IL | same | https://www.lollapalooza.com | OK |
| Organizer | C3 Presents | C3 Presents | https://help.lollapalooza.com | OK |
| Age | All Ages | all ages | https://help.lollapalooza.com/article/954-age-kids-child-policy | OK |
| Website link | https://lollapalooza.com | 200, redirects to www | https://www.lollapalooza.com | OK |
| Ticket link | none | /tickets shows "2026 Tickets" and signup only | https://www.lollapalooza.com/tickets | OK |
| Headliners | [] | n/a | none | OK |
| Description | 4-day, Grant Park, strong electronic stage | 4 days, Grant Park, 8 stages; electronic stage claim not separately checked | https://www.lollapalooza.com | OK |

### HARD SUMMER (`hard`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jul 31 - Aug 1, 2027 (est) | '2027 dates TBA' | https://www.hardsummer.com/ | FIXED |
| sortDate/endDate | 2027-07-31 / 2027-08-01 | Rolled forward from the 2026 dates: 2027-08-01 / 2027-08-02 (sort only) | n/a | FIXED |
| days | 2 | 2 in 2026 | /info/ | OK |
| Status | upcoming (est) | 2026 passed; 2027 not announced | official | FIXED |
| Location | Hollywood Park, Inglewood, CA | 2026: Hollywood Park adjacent to SoFi Stadium, 1011 Stadium Dr, Inglewood, CA 90305. 2027 venue not announced | /info/ ; 2026 release | FLAGGED - needs Logan |
| Organizer | Insomniac | release credits HARD Events (HARD is an Insomniac brand; published on Insomniac press site) | press.insomniac.com | OK |
| Age | 18+ | 18+ (no guardians exception), 21+ alcohol/VIP | https://www.hardsummer.com/info/ ; /faq/ | OK |
| Website link | https://www.hardsummer.com/ | loads | same | OK |
| Ticket link | none separate | /tickets/ is 2026 only | https://www.hardsummer.com/tickets/ | OK |
| Headliners | [] | n/a (2026 lineup led by Kali Uchis, Knock2 b2b Zedd, DJ Snake, Charlotte de Witte, Amelie Lens, Mau P, RL Grime per release) | 2026 lineup release | OK |
| desc facts | "returning to the 300-acre Hollywood Park ... for two days" | 300 acres confirmed for the venue; "returning" implies a confirmed 2027 venue | https://press.insomniac.com/blog/hard-summer-music-festival-announces-return-to-hollywood-park-for-2026-edition | FIXED |

### ELEMENTS FESTIVAL (`elements-festival`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Aug 6–8, 2027 (est) | Aug 6–8, 2027 CONFIRMED | https://www.elementsfest.us/faq/ | FIXED |
| sortDate / endDate / days | 2027-08-06 / 2027-08-08 / 3 | Correct | same | OK |
| Status | Estimated | Confirmed, on sale | https://www.elementsfest.us/ | FIXED |
| Location | Pocono Raceway, Long Pond, PA | Correct | https://www.elementsfest.us/faq/ ; edmtunes above (Official + backup) | OK |
| Organizer | null | Elements Production LLC (Brooklyn). Founded by the BangOn!NYC team (Brett Herman, Timothy Monkiewicz) | https://www.elementsfest.us/termsandconditions/ ; https://earmilk.com/news/20130910/bangonnyc-presents-elements-outdoor-music-art-festival (history, backup) | FIXED |
| Age | 18+ | 18+ with government photo ID | faq | OK |
| Website link | https://www.elementsfest.us/ | HTTP 200, correct | same | OK |
| Ticket link | https://www.elementsfest.us/ | https://tickets.elementsfest.us/book (linked from official homepage) | https://www.elementsfest.us/ | OK |
| Headliners (data.js) | [] | 2027 not announced | https://www.elementsfest.us/ | OK |
| Past lineup (page) | 2026 lineup, "97 artists announced" | Top names confirmed (Above & Beyond, Porter Robinson, Excision, Chris Lake, Subtronics, Charlotte de Witte, Sub Focus, GRiZ, CloZee, SVDDEN DEATH etc.). Full list is image only on https://www.elementsfest.us/past-lineup/ so not checked name by name | edmtunes above (Backup) | OK |
| Desc / tagline | camping, Fire/Water/Air/Earth stages, "2027 lineup TBA" | Consistent; lineup still TBA | edmtunes ; official | OK |
| KBYG: Thursday arrival | "typically available" | Thu Aug 5 with Early Arrival Pass (3-day pass holders) | faq | FIXED |
| KBYG: Main stage hours | noon to 2 AM, late stages after | Matches ("Main stage programming ... 12:00PM - 2:00AM"). Venue hours Thu 5:30PM-12AM, Fri-Sun 11AM-3AM | faq | OK |
| KBYG: 18+ / ID | correct | correct | faq | OK |
| KBYG: Camping options | car, tent-only, RV, glamping, Vibe Villages 15+ | Correct | faq | OK |
| KBYG: Walk / bikes | 5-15 min; bikes at camp only | Correct (e-bikes not permitted) | faq | OK |
| KBYG: Grills | small propane ok; no charcoal, open flame, generators | Correct | faq | OK |
| KBYG: Gates | Gate 3 (1234 Long Pond Rd), Gate 7 (1 Hulman Dr), Gate 6 single day | Correct | faq | OK |
| KBYG: Wristbands, decals, box office Gilbert PA | as written | Correct (West End Fair Association, 570 Fairground Rd) | faq | OK |
| KBYG: Bags | hydration pack, small backpack, 12x12 drawstring, fanny pack, purse, 2 main + 1 small compartment | Correct | faq | OK |
| KBYG: Bring items | water bottle 1L, non-aerosol sunblock 3 oz, hammock | Correct (bottle must be non-glass) | faq | OK |
| KBYG: Leave at home | glass, outside food/drink in venue, drones, lasers, aerosols, pro cameras, pets, coolers, umbrellas | Correct | faq | OK |
| KBYG: Totems | 10 ft, foam/PVC, poles "under 1 inch" | 10 ft; poles "no thicker than 1 inch"; flags max 4' x 6'; inflatables deflated | faq | FIXED |
| KBYG: Alcohol | one case beer/seltzer or one box wine, 21+ | FAQ contradicts itself: allowed list says "1 case of beer/seltzer or 1 box of wine per 21+ person"; Q&A says "(1) 12 pack of beer OR a box of wine" | faq | FLAGGED - needs Logan |
| KBYG: Narcan | sealed nasal Narcan, "up to two per person" | Official FAQ permits sealed single-dose Narcan; no "two per person" limit found. Left as is. | faq | FLAGGED - needs Logan |
| Re-entry (not on page) | none | 3-day pass holders may re-enter; only Commuter Lot vehicles may leave and return; single day passes have no re-entry | faq | OK |

### UP IN THE SKY (`up-in-the-sky`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Aug 6-7, 2027 (est) | '2027 dates TBA' | https://help.upintheskyfestival.com/article/738-festival-dates-hours | FIXED |
| sortDate/endDate | 2027-08-06 / 08-07 | Rolled forward from the 2026 dates: 2027-08-07 / 2027-08-08 (sort only) | same | FIXED |
| days | 2 | 2 | https://www.upintheskyfestival.com | OK |
| Status | details coming soon | 2026 past; 2027 TBA | same | OK |
| Location | Buttermilk, Aspen, CO | base of Buttermilk, 38700 Hwy 82, Aspen CO | https://help.upintheskyfestival.com/article/729-festival-location | OK |
| Organizer | C3 Presents | Producers: Belly Up Aspen and C3 Presents (site footer prints "C3 Presence") | https://www.upintheskyfestival.com | OK |
| Age | All Ages | all ages; 8 and under free with ticketed adult, max 2 per adult | https://help.upintheskyfestival.com/article/759-age-kids-child-policy | OK |
| Website link | https://www.upintheskyfestival.com | 200 | same | OK |
| Ticket link ("GET TICKETS") | home page | nothing on sale | https://www.upintheskyfestival.com/tickets | FIXED |
| 2026 lineup | 16 + orchestra | Headliners confirmed by Live Nation. JamBase (backup) also lists DJ Lo_G, Natti, Haasy and Kid Kamillion, which are not on the page. Official schedule is image only. Not applied: lineups were flagged, not edited. | https://news.livenationentertainment.com/news/john-summit-and-dom-dolla-to-headline-up-in-the-sky-music-festival-2026 ; https://www.jambase.com/festival/up-in-the-sky-2026 | FLAGGED - needs Logan |
| data.js desc/tagline | Music in the Mountains; two days; C3 | tagline and two days confirmed | https://www.upintheskyfestival.com | OK |
| Altitude ~8,000 feet | stated | not on pages checked | none | FLAGGED - needs Logan |
| VIP and Cabin tiers | yes | yes | https://www.upintheskyfestival.com | OK |
| Denver-to-valley shuttle passes | available | not found on home page or help center getting-there category | https://help.upintheskyfestival.com/category/707-getting-festival-getting-home | FLAGGED - needs Logan |
| Vegan and gluten-free food | yes | yes | https://www.upintheskyfestival.com | OK |
| Camping (not on page) | none | no on-site, parking-area, tent, RV or vehicle camping | https://help.upintheskyfestival.com/article/730-camping | OK |
| Re-entry (not on page) | none | no re-entry (policy: enter and exit once each day) | https://help.upintheskyfestival.com/article/737-reentry | OK |
| Bags (not on page) | none | max 20"x20"x12" | https://help.upintheskyfestival.com/article/726-bag-policy | OK |
| Water and items (not on page) | none | empty reusable bottles and hydration packs; free hydration stations; no umbrellas, chairs or selfie sticks | https://help.upintheskyfestival.com/article/725-allowed-prohibited ; https://help.upintheskyfestival.com/article/727-health-safety-security | OK |

### ÎLESONIQ (`ilesoniq`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Aug 7–8, 2027 (est) | Aug 7–8, 2027 CONFIRMED (remove "(est)") | https://ilesoniq.com/en | FIXED |
| sortDate / endDate / days | 2027-08-07 / 2027-08-08 / 2 | Correct (Aug 6 city event is separate) | https://ilesoniq.com/en | OK |
| Status | estimated, lineup TBA | Confirmed, on sale, phase one lineup out | https://ilesoniq.com/en/tickets | FIXED |
| Location | Parc Jean-Drapeau, Montréal, QC | Correct | https://ilesoniq.com/en | OK |
| Organizer | evenko | evenko (produced with Live Nation and INK Entertainment, support from I Love Neon) | https://montrealrocks.ca/ilesoniq-2027-fisher-kygo-lead-first-headliners/ (Backup) | OK |
| Age | 18+ | Official FAQ appears to say all ages, but only a search summary of the 2025-labelled FAQ was readable. Left at 18+. | https://ilesoniq.com/fr/faq (text seen via search results; direct fetch did not render answers) | FLAGGED - needs Logan |
| Website link | https://ilesoniq.com | HTTP 200, correct | same | OK |
| Ticket link (url) | https://ilesoniq.com | Deep link https://ilesoniq.com/en/tickets | same | OK |
| Headliners | [] | First 2027 headliners (backup): FISHER, Kygo, SLANDER b2b SVDDEN DEATH, Nico Moreno. data.js headliners still empty. Not applied: lineups were flagged, not edited. | https://ca.rollingstone.com/music/ilesoniq-2027-fisher-kygo-headliners/ ; https://montrealrocks.ca/ilesoniq-2027-fisher-kygo-lead-first-headliners/ (Backup (official site shows the headliner graphic as an image only)) | FLAGGED - needs Logan |
| tagline | Parc Jean-Drapeau | OK |  | OK |
| Desc: "companion ÎLESONIQ in the City night downtown" | as written | Confirmed, Aug 6 | https://ilesoniq.com/en (home slider "îLESONIQ en ville / August 6") | OK |
| Desc: "2027 lineup TBA." | data.js | Stale | above (Official + backup) | FIXED |

### IGLOOFEST (`igloofest`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Jan 14 - Feb 6, 2027; weekends Jan 14-16, 21-23, 28-30, Feb 4-6 | Same | https://igloofest.ca/en/festival ; https://igloofest.ca/en/infos-festivaliers/rules-and-faq | OK |
| sortDate/endDate/days | 2027-01-14 / 2027-02-06 / 12 | Same (12 events) | https://igloofest.ca/en/news/prog-2027 | OK |
| Status | Upcoming, lineup out | On sale since Oct 23, 2026; Igloopass sold out; Jan 22 (KETTAMA) listed sold out | https://igloofest.ca/en/passes-and-tickets ; https://igloofest.ca/en/festival/2027-week-end-2 | OK |
| Location | Old Port of Montreal, QC | Jacques-Cartier Pier, Old Port of Montreal | https://igloofest.ca/en/infos-festivaliers/location-and-transportation | OK |
| Organizer | null | Multicolore (produced by Multicolore, programmed by Courage mes amis) | https://igloofest.ca/en/news/prog-2027 | FIXED |
| Age | 18+ | 18+ with photo ID | https://igloofest.ca/en/infos-festivaliers/rules-and-faq | OK |
| Website link | https://igloofest.ca/en | Loads, correct | https://igloofest.ca/en | OK |
| Ticket link | https://igloofest.ca/en | Loads. Better deep link: https://igloofest.ca/en/passes-and-tickets | https://igloofest.ca/en/passes-and-tickets | OK |
| Headliners (data.js) | Kaytranada, deadmau5, Fatboy Slim, Subtronics, Boris Brejcha, James Hype, Chris Lorenzo, Kettama | The 8 listed are correct. Seven Lions (headlines Jan 29) is missing. Not applied: lineups were flagged, not edited. | https://igloofest.ca/en/festival/2027-week-end-3 | FLAGGED - needs Logan |
| Lineup (detail page) | 15 names, "15 artists announced so far" | All 15 listed names are correct but many are missing (Seven Lions, tINI, Rodriguez Jr., Trivecta, MUST DIE!, Tony Romera, Marie Davidson, Taiki Nulight, Robbie Doherty, Chris Luno, Tini Gessler, SALOME and support acts). Only the stale "15 artists announced so far" line was fixed. | https://igloofest.ca/en/festival (+ /2027-week-end-1 to -4) | FLAGGED - needs Logan |
| Description facts | Four weekends outdoors in Old Montreal, house/techno/bass, 18+ | Consistent | https://igloofest.ca/en | OK |
| KBYG: Venue | Old Port of Montreal, outdoor | Correct | location page above | OK |
| KBYG: When | Jan 14 - Feb 6, weekends as listed, 18+ | Correct. Hours: Thu 7:30pm-11pm, Fri/Sat 7:30pm-12:30am | rules-and-faq | OK |
| KBYG: Tickets | On sale at official site | Correct | passes-and-tickets | OK |
| Bag policy / re-entry (not on page) | none | No backpacks, cooler, sports, camping or frame bags; max 35 x 35 x 15.25 cm; no lockers; cashless (card only). Re-entry not addressed in Montreal FAQ | rules-and-faq | OK |

### VELD MUSIC FESTIVAL (`veld-music-festival`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | 2027 · Dates TBD | Jul 30 - Aug 1, 2027 | https://veldmusicfestival.com/festival-guide/ ; https://veld.frontgatetickets.com/ ; https://x.com/VELDFest/status/2123417817337020561 | FIXED |
| sortDate / endDate | 2027-08-01 / 2027-08-02 | 2027-07-30 / 2027-08-01 | same | FIXED |
| days | 3 | 3 | same | OK |
| Status | TBD, "coming soon" | Announced and on sale (general on-sale Nov 26, 2026, 10am ET) | Front Gate + X post | FIXED |
| Location | Downsview Park, Toronto, ON | Downsview Park, 35 Carl Hall Road, Toronto | https://veldmusicfestival.com/festival-guide/ | OK |
| Organizer | null | INK Entertainment (site copyright "INK Entertainment Group"; Live Nation Canada logo in presented-by area) | https://veldmusicfestival.com | FIXED |
| Age | 18+ | All ages. Under 16 must be with a parent or guardian. VIP is 19+ | festival-guide ; Front Gate | FIXED |
| Website link | https://veldmusicfestival.com | Loads, 2027 branding | same | OK |
| Ticket link | https://veldmusicfestival.com | https://veld.frontgatetickets.com/ (HTTP 200) | same | FIXED |
| Headliners (data.js) | [] | Phase one mainstage: Alesso, Chris Lake, deadmau5, Loud Luxury, Martin Garrix, Zedd. data.js headliners still empty. Not applied: lineups were flagged, not edited. | X post (official) ; https://nowtoronto.com/news/toronto-veld-2027-phase-one-lineup-announcement-deadmau5-martin-garrix-zedd/ (Official + backup) | FLAGGED - needs Logan |
| Lineup (detail page) | "to be announced" | Stale "to be announced" text replaced with the phase one headliners. Full list not rebuilt. | https://edmhousenetwork.com/veld-reveals-stacked-2027-festival-lineup/ ; https://magic983.com/2026/11/23/alesso-martin-garrix-and-deadmau5-headline-veld-music-festivals-first-2027-lineup/ (CamelPhat) (Backup) | FIXED |
| Desc: "Canada's second-biggest EDM festival, drawing six-figure crowds" | data.js desc and page | Not verified from any official source | none | FLAGGED - needs Logan |
| tagline "Toronto's Biggest EDM Weekend" | marketing line | not checkable | n/a | OK |
| Desc: "Typically held in late July or early August." | data.js desc | Obsolete | festival-guide | FIXED |
| KBYG: Venue | Downsview Park, large outdoor park | Correct | festival-guide | OK |
| KBYG: When | TBD, 18+ | Jul 30 - Aug 1, 2027, all ages, doors 3PM, ends 11PM | festival-guide | FIXED |
| KBYG: Tickets | "On sale & full info" | Now true; link to Front Gate | Front Gate | OK |
| Re-entry (not on page) | none | No in and out privileges | festival-guide | OK |
| Bags (not on page) | none | No large bags or backpacks; clear bags up to 12" x 6" x 12", small clutches up to 6" x 9", 1 gallon clear freezer bags (guide also has a conflicting "12 x 12" line) | festival-guide | OK |
| Payment (not on page) | none | Cashless | festival-guide | OK |

### OSHEAGA (`osheaga`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | 2027 · Dates TBD | Jul 30 - Aug 1, 2027 | https://osheaga.com/en | FIXED |
| sortDate / endDate | 2027-08-01 / 2027-08-03 | 2027-07-30 / 2027-08-01 | https://osheaga.com/en | FIXED |
| days | 3 | 3 | same | OK |
| Status | TBD | Dates announced; passes and lineup pending | https://osheaga.com/en ; https://osheaga.com/en/faq | FIXED |
| Location | Parc Jean-Drapeau, Montreal, QC | Same | https://osheaga.com/en | OK |
| Organizer | null | evenko (site newsletter is evenko's) | https://osheaga.com/en (newsletter link cloud.email.evenko.ca) | FIXED |
| Age | All Ages | All ages; 10 and under free in GA with a ticketed adult, 11+ need a ticket; premium areas require a premium ticket for everyone | https://osheaga.com/en/faq (via search result text) | OK |
| Website link | https://www.osheaga.com | HTTP 200, resolves to https://osheaga.com/ | same | OK |
| Ticket link | https://www.osheaga.com | Keep until 2027 on-sale; later https://osheaga.com/en/tickets | https://osheaga.com/en/tickets | OK |
| Headliners / lineup | [] / TBA | Not announced | https://osheaga.com/en/faq | OK |
| Desc: multi-genre on Parc Jean-Drapeau islands | as written | Consistent | n/a | OK |
| Desc: "Typically held in early August." | data.js | Obsolete, and 2027 starts Jul 30 | https://osheaga.com/en | FIXED |
| KBYG: Venue | Parc Jean-Drapeau, island park | OK | https://osheaga.com/en | OK |
| KBYG: When | TBD, typically early August | Jul 30 - Aug 1, 2027 | https://osheaga.com/en | FIXED |
| KBYG: Tickets | "On sale & full info at the official site." | 2027 passes not on sale yet | https://osheaga.com/en/faq | FIXED |

### BASS CANYON (`bass-canyon`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:26) | Aug 13–15, 2027 (est) | Aug 13–15, 2027 (confirmed, remove "(est)") | https://excision.ca/announcing-thunderdome-bass-canyon-2027-dates/ ; https://www.basscanyon.com/tickets/ | FIXED |
| sortDate / endDate / days | 2027-08-13 / 2027-08-15 / 3 | same | same | OK |
| Status | page says unconfirmed | 2027 officially announced; tickets not yet on sale | https://www.basscanyon.com/tickets/ | FIXED |
| Location | Gorge Amphitheatre, George, WA | same | https://excision.ca/ ; https://www.basscanyon.com/ | OK |
| Organizer | Excision | Excision (Excision Presents) | https://excision.ca/ | OK |
| Age | 18+ | 18+ to attend, 21+ to drink | https://www.basscanyon.com/faq | OK |
| Website link | https://www.basscanyon.com | loads, correct | https://www.basscanyon.com/ | OK |
| Ticket link | https://www.basscanyon.com | better: https://www.basscanyon.com/tickets/ | https://www.basscanyon.com/tickets/ | FIXED |
| Headliners (data.js) | [] | no 2027 lineup | https://www.basscanyon.com/lineup | OK |
| 2026 lineup on page | 88 artists | Cannot verify from official text (image only). Matches JamBase closely. See open questions | https://www.jambase.com/festival/bass-canyon-2026 (aggregator) | FLAGGED - needs Logan |
| Description facts | three nights, Gorge, camping, curated by Excision | consistent | https://www.basscanyon.com/ | OK |
| KBYG: venue / camping | Gorge, on-site camping | camping confirmed; sold separately from admission; opens Wed Aug 11 1pm PT (Standard, Premier, Wed passes), Thu Aug 12 10am others | https://www.basscanyon.com/faq/camping-questions/ | OK |
| KBYG: when | expected Aug 13–15, 2027 | confirmed | as above | FIXED |
| KBYG: tickets | "On sale & full info at the official site." | NOT on sale yet | https://www.basscanyon.com/tickets/ | FIXED |
| KBYG: bag policy (not on page) | none | optional add: clear bags max 12" x 12" x 6", small clutch/fanny pack under 6" x 9", non-clear hydration packs allowed | https://www.basscanyon.com/faq/what-can-i-bring | OK |
| KBYG: re-entry (not on page) | none | optional add: re-entry to the amphitheatre allowed | https://www.basscanyon.com/faq | OK |

### BREAKAWAY MASSACHUSETTS (`breakaway-mass`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:27) | Aug 20–21, 2027 (est) | Aug 20–21, 2027 confirmed | https://www.breakawayfestival.com/2027-season | FIXED |
| sortDate / endDate / days | 2027-08-20 / 08-21 / 2 | same | same | OK |
| Status | expected | announced, tickets on sale | https://www.breakawayfestival.com/festival/mass-2027 | FIXED |
| Location | The Palladium, Worcester, MA | Worcester confirmed by press; Palladium not stated officially for 2027 | https://www.edmtunes.com/2026/11/20/breakaway-festival-fills-out-full-2027-tour-schedule/ (backup (city)) | FLAGGED - needs Logan |
| Organizer | Breakaway | Breakaway (footer: Breakaway Inc.) | https://www.breakawayfestival.com/festival/mass-2027 | OK |
| Age | 18+ | not stated for 2027. 2026 listed 18+. One search summary claimed All Ages (describes the venue, unreliable) | https://festiplannr.com/festival/breakaway-mass-2026 (aggregator) | FLAGGED - needs Logan |
| Website link (data.js url) | https://www.breakawayfestival.com/festival/mass-2026 | 404 DEAD. Use https://www.breakawayfestival.com/festival/mass-2027 | fetched | FIXED |
| Website link (page) | https://www.breakawayfestival.com | loads; better /festival/mass-2027 | fetched | FIXED |
| Ticket link (page) | home page | Universe URL above | https://www.breakawayfestival.com/festival/mass-2027 | FIXED |
| Tagline (data.js) | Boston / Worcester 2026 | stale year | n/a | FIXED |
| Headliners (data.js) | [] | none announced | official | OK |
| 2026 lineup (24) | 24 names | matches the 24 names in the aggregator day lists and press list | https://festiplannr.com/festival/breakaway-mass-2026 ; ticketnews URL above (aggregator / backup) | OK |
| desc | indoors and outdoors at the Palladium, two days | true for 2026; 2027 venue unconfirmed | dancingastronaut URL above (backup) | FLAGGED - needs Logan |
| KBYG: hours | 4 PM to 11 PM (2026) | 2026 confirmed | dancingastronaut URL above (backup) | OK |
| KBYG: age, re-entry, bags, bottles, hydration, cashless, items, ticket delivery, weather, End Overdose | 2026 details | Cannot verify for 2027 (2026 page is gone, 2027 FAQ is empty). Rules left in place and now labelled as 2026. | n/a | FLAGGED - needs Logan |

### BURNING MAN (`burning-man`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Aug 29 – Sep 6, 2027 | same | https://burningman.org/black-rock-city/black-rock-city-2027/ | OK |
| sortDate/endDate | 2027-08-29 / 2027-09-06 | same | same | OK |
| days | 8 | 9 (Sun Aug 29 through Mon Sep 6 inclusive) | same | FIXED |
| Status | upcoming | upcoming; ticket dates TBA | https://burningman.org/black-rock-city/ticketing-information/ | OK |
| Location | Black Rock City, NV | Black Rock Desert, northern Nevada | https://burningman.org/black-rock-city/ | OK |
| Organizer | Burning Man Project | same | official site | OK |
| Age | All Ages | All ages; under 18 must be with parent or guardian over 21; kids 12 and under free with Kid's Ticket | https://burningman.org/black-rock-city/preparation/faq/ | OK |
| Website link | https://burningman.org | correct | fetched subpages | OK |
| Ticket link | (url only) | https://burningman.org/black-rock-city/ticketing-information/ | same | OK |
| Headliners | [] | none; FAQ: "There is no Main Stage" | FAQ | OK |
| desc "temporary city of 80,000" | 80,000 | not confirmed; 2026 pre-event coverage cited roughly 70,000+ (search results only) | search results | FLAGGED - needs Logan |
| desc "No headliners. No lineup." |  | correct | FAQ | OK |

### NORTH COAST MUSIC FESTIVAL (`north-coast-music-festival`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:29) | Sep 3–5, 2027 (est) | '2027 dates TBA' | https://northcoastfestival.com/ | FIXED |
| sortDate / endDate / days | 2027-09-03 / 09-05 / 3 | Rolled forward from the 2026 dates: 2027-09-04 / 2027-09-06 (sort only) | n/a | FIXED |
| Status | expected | 2026 happened; 2027 waitlist only | https://northcoastfestival.com/ | FIXED |
| Location | SeatGeek Stadium, Bridgeview, IL | same, 7000 S Harlem Ave | https://northcoastfestival.com/info/faq/ | OK |
| Organizer | React Presents | Collectiv Presents | https://collectivpresents.com/festivals ; https://www.gratefulweb.com/articles/north-coast-music-festival-unveils-phase-two-lineup-for-its-16th-year/ (festival press release) (official / press release) | FIXED |
| Age | 17+ | 17+ (stated for 2026; photo ID; some VIP tiers such as Platinum 21+) | https://northcoastfestival.com/info/faq/ | OK |
| Website link | https://northcoastfestival.com | loads | same | OK |
| Ticket link | https://northcoastfestival.com | buy link on site still points to 2026 Eventim | https://northcoastfestival.com/ | OK |
| Tagline (data.js) / subtitle | 16 Years Strong | was true for 2026; 2027 would be year 17 (founded 2010, skipped 2020) | https://northcoastfestival.com/info/about/ ; https://en.wikipedia.org/wiki/North_Coast_Music_Festival (official / backup) | FIXED |
| desc | "Chicago biggest Labor Day weekend party..." | grammar: Chicago's; six stages confirmed | https://northcoastfestival.com/info/about/ | FIXED |
| Headliners (data.js) | [] |  |  | OK |
| 2026 lineup | 65 artists | Official lineup: "Cozyboy" should be Cozy Kev, "GRAVDGR" should be Gravedgr; DJ_Dave, Nimda and Prosecute are missing. Not applied: lineups were flagged, not edited. | https://northcoastfestival.com/music/lineup/ | FLAGGED - needs Logan |
| KBYG: venue | six stages | confirmed | /info/about/ | OK |
| KBYG: when | expected Sep 3–5, 2027; 3 days; 17+ | TBA | official | FIXED |
| KBYG: tickets | On sale & full info at official site | 2027 not on sale; waitlist | https://northcoastfestival.com/ | FIXED |
| KBYG: camping/bag/re-entry (not on page) | none | no camping; no re-entry; only clear bags up to 12" x 6" x 12", 1-gallon clear bags, small clutch/fanny pack, hydration pack with clear empty removable pouch | https://northcoastfestival.com/info/faq/ | OK |

### BASSCON WASTELAND (`basscon-wasteland`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Sep 3-4, 2027; days 2 | same | 2027 release | OK |
| sortDate/endDate | 2027-09-03 / 2027-09-04 | same | same | OK |
| Status | 2027 confirmed | confirmed and tickets on sale | release; https://wasteland.frontgatetickets.com/ | OK |
| Location | NOS Events Center, San Bernardino, CA | same, 689 South E St, 92408 | https://www.wastelandfest.com/guide/hours-and-info/ | OK |
| Organizer | Insomniac | Insomniac | release | OK |
| Age | 18+ | 18+ (21+ VIP) | guide page; release | OK |
| Website link | https://wasteland.bassconmassive.com | 302 redirects to https://www.wastelandfest.com/ | https://wasteland.bassconmassive.com | FIXED |
| Ticket link | same as website | https://wasteland.frontgatetickets.com/ (also https://www.wastelandfest.com/tickets/) | home page | FIXED |
| Name | BASSCON WASTELAND | official: Wasteland SoCal / Wasteland Festival | release | FLAGGED - needs Logan |
| Headliners | [] | none for 2027 | lineup page | OK |
| desc / tagline facts | "Basscon brand goes all-in"; "hardstyle, hardcore, and hard techno"; Labor Day weekend | genres and Labor Day OK. Since 2026 stages are shared takeovers by Basscon, Mutate and Unreal Germany | releases | OK |
| KBYG indoor | "two indoor days", "indoor event", "under a roof", "This one is indoors" | No official page says the event is indoors. Official guide says rain or shine and lists ponchos and umbrellas; releases describe festival grounds. Likely wrong, but no source states "outdoors". Suggested: drop the "indoors" and "under a roof" wording. | guide page; releases; backup 2020 review reported an outdoor stage (https://edmidentity.com/2020/01/20/basscon-wasteland-2020-review/ , search result only) (official + backup) | FLAGGED - needs Logan |
| KBYG no camping | no camping | no camping | guide page | OK |
| KBYG ID 18+ | government photo ID | 18+, valid photo ID; no digital or expired IDs | guide page | OK |
| KBYG earplugs | bring them | earplugs allowed | guide page | OK |
| Optional additions | none | no re-entry; bags/purses max 12x12 in; empty hydration packs allowed; totems max 10 ft | guide page; https://www.wastelandfest.com/faq/ | OK |
| 2026 lineup | 48 names | 48 names, 3 differences: "Ben Nicky" is billed "Ben Nicky Presents Xtreme"; "Clawz" is "Clawz Presents: For The Floor"; Discovery Project is not on the final official list and Archon is missing. Not applied: lineups were flagged, not edited. | https://www.wastelandfest.com/lineup/ | FLAGGED - needs Logan |

### BRIDGE CITY BLOCK PARTY (`bridge-city-block-party`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:31) | Sep 4–5, 2027 (est) | '2027 dates TBA' | https://bridgecityblockparty.com/ | FIXED |
| sortDate / endDate / days | 2027-09-04 / 09-05 / 2 | Rolled forward from the 2026 dates: 2027-09-05 / 2027-09-06 (sort only) | n/a | FIXED |
| Status | expected | 2026 happened; 2027 sign-up teaser only | https://www.redcubepresents.co/p/bcbp2027 | FIXED |
| Location | Tom McCall Waterfront Park, Portland, OR | same, 98 SW Naito Pkwy (2026) | https://bridgecityblockparty.com/guide | OK |
| Organizer | Red Cube Presents | Red Cube Presents (official site socials and sign-up domain). One search summary mentioned a co-presenter "Disco Presents" (unverified) | https://bridgecityblockparty.com/ | OK |
| Age | 18+ | 18+, 21+ to drink | /guide | OK |
| Website link | https://bridgecityblockparty.com | loads | official | OK |
| Ticket link | same | site's Buy Tickets goes to the 2026 Tixr event (https://www.tixr.com/groups/redcube/events/bridge-city-block-party-2026-183348), no 2027 sale | /lineup | OK |
| Headliners (data.js) | [] |  |  | OK |
| desc (data.js) | "...headlined by Subtronics and Zeds Dead." | that was 2026; stale present tense | /lineup | FIXED |
| 2026 lineup | Subtronics, Zeds Dead, Whethan, Eprom, Dr. Fresch, Blossom, Costa, Gardella, Saka, Zingara | exact match with official 10 | https://bridgecityblockparty.com/lineup | OK |
| KBYG: dates | Sep 5–6, 2026 | confirmed | /guide | OK |
| KBYG: gates/hours | gates 4 PM, 4 PM–10 PM | gates 3:00 PM, box office 2:00 PM, ends 10:00 PM | /guide | FIXED |
| KBYG: "Six hours a day" | 6 hours | 7 hours (3 to 10 PM) | /guide | FIXED |
| KBYG: re-entry | none | none | /guide | OK |
| KBYG: ID | 18+ photo ID, 21+ separate wristband check | confirmed (21+ RFID tent) | /guide | OK |
| KBYG: outdoors, rain or shine | yes | yes, except life-threatening weather | /guide | OK |
| KBYG: no camping | yes | yes | /guide | OK |
| KBYG: bags (not on page) | none | optional add: clear bags up to 14" x 18" x 6"; small non-clear fanny pack/clutch up to 6.5" x 4.5"; clear empty bottle up to 32oz; hydration packs with removable clear empty bladder; no totems | /guide | OK |
| KBYG: MAX access, walkable | claim | not checked (general knowledge) | n/a | OK |

### NOCTURNAL WONDERLAND (`nocturnal-wonderland`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Sep 18-19, 2027 (est) | '2027 dates TBA' | https://www.nocturnalwonderland.com | FIXED |
| sortDate/endDate | 2027-09-18 / 2027-09-19 | Rolled forward from the 2026 dates: 2027-09-19 / 2027-09-20 (sort only, never displayed) | same | FIXED |
| days | 2 | 2 (2026 was 2 days) | lineup page | OK |
| Status | upcoming | 2026 passed; 2027 not announced | official pages | FIXED |
| Location | Glen Helen Regional Park, San Bernardino, CA | 2026 venue confirmed, 2555 Glen Helen Pkwy | https://www.nocturnalwonderland.com/guide/hours-and-info/ | OK |
| Organizer | Insomniac | Insomniac | press release | OK |
| Age | 18+ | 18+ (even with guardian); 21+ alcohol/VIP | https://www.nocturnalwonderland.com/faq/ | OK |
| Website link | https://www.nocturnalwonderland.com | loads | same | OK |
| Ticket link | same URL, labelled GET TICKETS | /tickets/ page is 2026 only; no 2027 sale | https://www.nocturnalwonderland.com/tickets/ | FIXED |
| Headliners | [] | n/a |  | OK |
| desc facts | oldest continuous Insomniac festival, since 1995 | official: "longest running dance music festival in the United States", 31st edition in 2026 | press release | OK |
| 2026 lineup on page | 76 names | Official page lists 85. 11 missing (Dack Janiels b2b Mongrel; Dances b2b Techno Tupac; DMZ and Friends; Donald Glaude b2b Thee-O; Hekler; Jordan Savage; Kittamami b2b Tony H; Lily Ardalan; NEDA; THA4SAKEN; Woof Logik). Discovery Project and Fleur Shore are not on the final list. Rename B-Sides to B-Side, "Kendo & SLAYY" to "Kendo b2b SLAYY", and Teddy Pain "DJ Set" to "Bass Set". Not applied: lineups were flagged, not edited. | https://www.nocturnalwonderland.com/lineup/ | FLAGGED - needs Logan |
| Camping (not on page) | none | 2026 had on-site camping (tent, car, waterfront, lakeside, RV) | https://www.nocturnalwonderland.com ; press release | OK |

### IMAGINE MUSIC FESTIVAL (`imagine`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:33) | Sep 17–19, 2027 (est) | '2027 dates TBA' | https://irispresents.com/new-events/ | FIXED |
| sortDate / endDate / days | 2027-09-17 / 09-19 / 3 | unverified placeholder | n/a | FLAGGED - needs Logan |
| Status | listed as active | On hiatus. Last held Sep 14-17, 2023 (Creative Loafing, backup). Warning note added. Decide whether to remove the listing. | https://creativeloafing.com/imagine-music-festival | FIXED |
| Location | Atlanta Motor Speedway, Atlanta GA | 'Venue TBA, Georgia' (map pin removed). The 2023 edition was at Kingston Downs near Rome, GA (backup). | https://creativeloafing.com/imagine-music-festival | FIXED |
| lat/lng | 33.3742, -84.5598 | Removed with the venue | n/a | FIXED |
| Organizer | IRIS Presents | IRIS Presents (produces Imagine per its About page) | https://irispresents.com/about/ | OK |
| Age | 18+ | not verified | n/a | FLAGGED - needs Logan |
| Website link | https://imaginefestival.com | DEAD (404). Only live official page found: https://irispresents.com/ (promoter, not a festival page) | fetched | FIXED |
| Ticket link | https://imaginefestival.com | DEAD; no ticket page found | fetched | FIXED |
| Headliners | [] | n/a |  | OK |
| desc | "The Southeast's biggest electronic festival at Atlanta Motor Speedway. Bass-heavy lineup with on-site camping." | Rewritten to remove the venue and camping claims | https://creativeloafing.com/imagine-music-festival | FIXED |

### BREAKAWAY CAROLINA (`breakaway-carolina`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:34) | Sep 24–25, 2027 (est) | Sep 24–25, 2027 | https://www.breakawayfestival.com/2027-season | FIXED |
| sortDate / endDate / days | 2027-09-24 / 09-25 / 2 | same | same | OK |
| Status | expected | announced, on sale | https://www.breakawayfestival.com/festival/carolina-2027 | FIXED |
| Location | zMAX Dragway, Concord, NC | 2027: "Charlotte" area per press; venue not on official pages. zMAX listed by a ticket reseller; 2026 was zMAX | https://www.tickpick.com/buy-2027-breakaway-music-festival-north-carolina-friday-(time-tbd-venue-tbd)-tickets-zmax-dragway-at-charlotte-motor-speedway-9-24-27-12pm/8381902/ (search result; its title also says venue TBD) (aggregator) | FLAGGED - needs Logan |
| Organizer | Breakaway | Breakaway | official footer | OK |
| Age | 18+ | not stated for 2027; 2026 was 18+ (some tiers 21+) | https://ravebonfire.com/breakaway-carolina-2026/ (fan site) | FLAGGED - needs Logan |
| Website link | https://www.breakawayfestival.com/festival/carolina-2026 | 404 DEAD. Use https://www.breakawayfestival.com/festival/carolina-2027 | fetched | FIXED |
| Ticket link | same dead link | Universe URL above | official page | FIXED |
| Headliners | [] | none yet | official | OK |
| desc | "The longest-running stop on the Breakaway tour returns to Charlotte Motor Speedway ... its biggest Carolina edition yet." | "longest-running" unsupported (sources put Columbus before Charlotte, which began 2017); "biggest edition yet" is 2026 language | https://riverbeats.life/breakaway-carolina-2026/ (Charlotte began 2017; 2026 was ninth year) (backup) | FIXED |

### LOST LANDS (`lost-lands`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates (data.js:35) | Sep 17–19, 2027 (est) | '2027 dates TBA' | https://www.lostlandsfestival.com/tickets | FIXED |
| sortDate / endDate / days | 2027-09-17 / 2027-09-19 / 3 | Rolled forward from the 2026 dates: 2027-09-18 / 2027-09-20 (sort only) | n/a | FIXED |
| Status | next edition shown as expected | 2026 happened; 2027 not announced. Page now says so. | https://www.lostlandsfestival.com/ | FIXED |
| Location | Legend Valley, Thornville OH | same | https://edm.com/events/lost-lands-2026-festival-review/ ; https://edmmaniac.com/lost-lands-lineup-2026/ (backup) | OK |
| Organizer | Excision | Excision | https://www.lostlandsfestival.com/ | OK |
| Age | 18+ | 18+ by day of arrival, government photo ID | https://www.lostlandsfestival.com/faq | OK |
| Website link | https://www.lostlandsfestival.com | loads, correct | same | OK |
| Ticket link | https://www.lostlandsfestival.com | /tickets exists, 2026 only | https://www.lostlandsfestival.com/tickets | OK |
| Headliners (data.js) | [] | n/a |  | OK |
| 2026 lineup | 208 artists | Image-only officially. Aggregators suggest SQISH should be SQISHI, SJ may be $J, and Usaybflow, Zoey808 and Daxta MC are missing. Check the flyer. Not applied: lineups were flagged, not edited. | https://www.jambase.com/festival/lost-lands-2026 ; https://festiplannr.com/festival/lost-lands-2026 ; official /lineup is image only (aggregator) | FLAGGED - needs Logan |
| Description | "Excision prehistoric bass mecca..." | missing possessive | n/a | FIXED |
| KBYG: camping | On-site camping all weekend | camping sold separately from admission; one pass per group | https://www.lostlandsfestival.com/faq | OK |
| KBYG: when | expected Sep 17–19, 2027; 3 days; 18+ | TBA; 18+ ok | official | FIXED |
| KBYG: tickets | "On sale & full info at the official site." | nothing on sale for 2027 | https://www.lostlandsfestival.com/tickets | FIXED |
| KBYG: re-entry/bag | not on page | no vehicle in/out from campgrounds; general bag policy not found in fetched FAQ text | https://www.lostlandsfestival.com/faq | OK |

### SOMETHING WICKED (`something-wicked`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Oct 29–30, 2027 (est) | '2027 dates TBA' (the estimated date was removed) | discopresents.com pages above | FIXED |
| sortDate / endDate / days | 2027-10-29 / 2027-10-30 / 2 | Existing placeholder kept. Remove the whole record? | same | FLAGGED - needs Logan |
| Status | presented as active | Brand shelved by the organizer (official About page). Warning note added. | https://discopresents.com/about | FIXED |
| Location | Sam Houston Race Park, Houston TX | Sam Houston Race Park was the venue through 2017 only. Left as is. | discopresents.com search | FLAGGED - needs Logan |
| Organizer | Disco Donnie Presents (desc adds NightCulture) | Historical; company now "Disco Presents" | https://news.pollstar.com/2024/02/06/disco-donnie-presents-celebrates-30-years-rebrands-as-disco-presents/ (Backup) | FIXED |
| Age | 18+ | Cannot apply to a non-existent edition | none | FLAGGED - needs Logan |
| Website link | https://somethingwickedfest.com | Dead domain replaced with the organizer page https://discopresents.com/about | direct check | FIXED |
| Ticket link | same | Dead domain replaced with the organizer page | direct check | FIXED |
| Headliners / lineup | [] | none |  | OK |
| Desc: "Texas's biggest Halloween electronic festival" | as written | False today | above | FIXED |

### ESCAPE HALLOWEEN (`escape-halloween`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Oct 29-30, 2027 (est) | Oct 29-30, 2027 CONFIRMED | 2027 release; https://escapehalloween.com/guide/hours-and-info/ | FIXED |
| sortDate/endDate | 2027-10-29 / 2027-10-30 | same | same | OK |
| days | 2 | 2 | same | OK |
| Status | estimated | announced, on sale | https://escapehalloween.com/ | FIXED |
| Location | NOS Events Center, San Bernardino, CA | same, 689 S E St, 92408 | guide page | OK |
| Organizer | Insomniac | Insomniac | release | OK |
| Age | 18+ | 18+, 21+ alcohol/VIP | https://escapehalloween.com/guide/hours-and-info/ ; /tickets/ | OK |
| Name | ESCAPE HALLOWEEN | Insomniac press now calls it "Escape Psycho Circus" for 2026 and 2027; official website title still "Escape Halloween" | press releases; https://escapehalloween.com/ | FLAGGED - needs Logan |
| Website link | https://escapehalloween.com/ | loads, shows 2027 dates | same | OK |
| Ticket link | none separate | https://escapehalloween.com/tickets/ | same | OK |
| Headliners | [] | not announced | home page | OK |
| desc facts | "biggest Halloween rave in North America"; Halloween weekend | release: "North America's largest Halloween music festival" | 2027 release | OK |

### EDC ORLANDO (`edc-orlando`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Nov 5-7, 2027; days 3 | same | https://orlando.edc.com/ ; https://edcorlando.frontgatetickets.com/ | OK |
| sortDate/endDate | 2027-11-05 / 2027-11-07 | same | same | OK |
| Status | upcoming | 2027 announced and on sale | https://edcorlando.frontgatetickets.com/ ; https://themusicuniverse.com/edc-orlando-returns-in-november-2027/ (official + backup) | OK |
| Location | Tinker Field, Orlando FL | Tinker Field, 287 S Tampa Ave, Orlando, FL 32805 | https://orlando.edc.com/guide/hours-and-info/ | OK |
| Organizer | Insomniac | Insomniac | https://orlando.edc.com/ | OK |
| Age | 18+ | 18+, 21+ VIP/alcohol | https://orlando.edc.com/guide/hours-and-info/ | OK |
| Website link | https://orlando.electricdaisycarnival.com | 301 to https://orlando.edc.com/ | https://orlando.electricdaisycarnival.com | FIXED |
| Ticket link | none separate | https://edcorlando.frontgatetickets.com/ | same | OK |
| Headliners/Lineup | [] | not announced | https://orlando.edc.com/ | OK |
| desc facts | smaller format of Las Vegas | consistent | search coverage (backup) | OK |

### DREAMSTATE SOCAL (`dreamstate`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | November 20-21, 2026 (PASSED) | 2027: Nov 19-20, 2027 | https://socal.dreamstateusa.com/ | FIXED |
| sortDate / endDate | 2026-11-20 / 2026-11-21 | 2027-11-19 / 2027-11-20 | same | FIXED |
| days | 2 | 2 | same | OK |
| Status | listed as upcoming | 2026 over; 2027 on sale | https://socal.dreamstateusa.com/tickets/ | FIXED |
| Location | Queen Mary Waterfront, Long Beach, CA | same for 2027 | Front Gate event page | OK |
| Organizer | Insomniac | Insomniac | https://www.insomniac.com/events/our-world/dreamstate/ | OK |
| Age | 18+ | 18+ (VIP areas 21+) | https://socal.dreamstateusa.com/guide/hours-and-info/ | OK |
| Website link | https://socal.dreamstateusa.com/ | 200, shows 2027 | same | OK |
| Ticket link | none separate | https://socal.dreamstateusa.com/tickets/ | same | OK |
| Headliners | [] | 2027 lineup not announced (site menu still links "2026 Lineup") | https://socal.dreamstateusa.com/ | OK |
| Description | "An all-trance festival ... two days ... from Insomniac" | Two days, Insomniac, trance. Note data genres also list Techno | official | OK |

### JACKPOT FESTIVAL (`jackpot-festival`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 26-27, 2026 (2 days) | Dec 26-27, 2026 (Sat/Sun), 5PM to 1AM daily | https://jackpotfestlv.com/frequently-asked-questions/ | OK |
| sortDate/endDate | 2026-12-26 / 2026-12-27 | Same | same | OK |
| Status | upcoming | On sale, some tiers sold out | https://wl.eventim.us/event/RVLTN-Presents-JACKPOT-18/704183?afflky=RVLTNEvents | OK |
| Location | The Llama Lot, Downtown Las Vegas NV | Llama Lot, 900 E Fremont St, Las Vegas, NV 89101 | https://jackpotfestlv.com/venue/ | OK |
| lat/lng | 36.1667, -115.1356 | Address is 900 E Fremont St; coordinates not independently verified |  | FLAGGED - needs Logan |
| Organizer | RVLTN Events | RVLTN Events | https://jackpotfestlv.com ; https://rvltnevents.com | OK |
| Age | Check age | 18+ (valid government photo ID; 21+ to buy or drink alcohol; VIP 18+) | https://jackpotfestlv.com/frequently-asked-questions/ | FIXED |
| Website link | https://rvltnevents.com (promoter home) | https://jackpotfestlv.com | https://jackpotfestlv.com | FIXED |
| Ticket link | none separate | https://wl.eventim.us/event/RVLTN-Presents-JACKPOT-18/704183?afflky=RVLTNEvents (linked from both official sites) | https://rvltnevents.com | OK |
| Headliners | GRiZ, Ganja White Night, Crankdat, Levity, ALLEYCVT, Whethan | All still billed. Dec 26: Crankdat, Ganja White Night, ALLEYCVT, TYNAN. Dec 27: GRiZ, Levity, Whethan, Mary Droppinz, AUTOMHATE, Izzy Vadim, Richard Finger. Phase 2 (Nov 5) added a hard techno / riddim stage, The Vault. No cancellations found. | https://thedailyfrequency.com/2026/11/25/jackpot-festival-2026-single-day/ ; https://www.fox5vegas.com/2026/09/11/downtown-las-vegas-festival-finds-new-home-following-venue-closure-announces-lineup/ (Backup (official lineup is image only at https://jackpotfestlv.com/lineup/)) | OK |
| Description: "moves to The Llama Lot near Fremont Street" | as listed | Confirmed (official: "New home. Bigger footprint. Same Jackpot.") | https://jackpotfestlv.com/venue/ | OK |
| Description: "a former Life Is Beautiful site" | as listed | Confirmed by backup | https://www.fox5vegas.com/2026/09/11/downtown-las-vegas-festival-finds-new-home-following-venue-closure-announces-lineup/ (Backup) | OK |
| Description: "after the Downtown Las Vegas Events Center closed" | as listed | Overstated: the article says part of the DLVEC site is being turned into a parking lot (its intro also uses the word "closure") | same (Backup) | FIXED |
| Description: "bass festival" | Two-day winter bass festival | Bass-led; 2026 adds hard techno stage | backup (Backup) | OK |

### DECADENCE COLORADO (`decadence-colorado`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 30-31, 2026 (2 days) | Dec 30-31, 2026 | https://decadencenye.com ; https://decadencenye.com/lineup/ | OK |
| sortDate/endDate | 2026-12-30 / 2026-12-31 | Same | same | OK |
| Status | upcoming | On sale, some tiers sold out | https://decadencenye.com/tickets/ga-tickets/ | OK |
| Location | Colorado Convention Center, Denver CO | Colorado Convention Center, 700 14th St, Denver, CO 80202 | https://decadencenye.com/location/venue-info/ | OK |
| Organizer | Global Dance | Global Dance (co-produced with AEG Presents Rocky Mountains) | https://www.gratefulweb.com/?p=676555 (press release) ; https://decadencenye.com footer (Press release / Official) | OK |
| Age | Check age | 18+ (21+ for bars; government ID required) | https://decadencenye.com/info/rules/ ; https://decadencenye.com/tickets/ga-tickets/ | FIXED |
| Website link | https://decadencenye.com | Correct, loads, shows 2026 | https://decadencenye.com | OK |
| Ticket link | none separate | https://www.axs.com/festivals/1583425 | https://decadencenye.com/tickets/ga-tickets/ | OK |
| Headliners | Alesso, DJ Snake, Marshmello, Excision, GRiZ, Seven Lions, Zeds Dead, Lane 8 | All on official lineup. Dec 30: Alesso, DJ Snake, Excision, Lane 8, Seven Lions, Zeds Dead. Dec 31: GRiZ, Marshmello. No changes found since the Aug 20 announcement. | https://decadencenye.com/lineup/ | OK |
| Description: "Colorado's biggest New Year's Eve festival" | as listed | Marketing claim; official site calls the brand "America's Biggest New Years Celebration" | https://decadencenye.com | OK |
| Description: two nights, CCC, Global Dance + AEG Presents Rocky Mountains | as listed | Confirmed | https://www.edmtunes.com/2026/08/20/decadence-colorado-reveals-stacked-lineup-to-close-out-2026/ (Backup + press release) | OK |
| Tagline "Denver's two-night NYE takeover" | as listed | Fine |  | OK |

### DECADENCE ARIZONA (`decadence-arizona`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 30-31, 2026 (2 days) | Dec 30-31, 2026 (Wed/Thu) | https://decadencearizona.com | OK |
| sortDate/endDate | 2026-12-30 / 2026-12-31 | Same | same | OK |
| Status | upcoming | Upcoming; final lineup additions reported Nov 20. Ticket buttons live (on-sale status not stated on the page text) | https://decadencearizona.com/tickets | OK |
| Location | Phoenix Raceway, Avondale AZ | Phoenix Raceway, 7602 Jimmie Johnson Dr, Avondale, AZ 85323 | https://decadencearizona.com | OK |
| Organizer | Relentless Beats | Relentless Beats, presented with Global Dance | https://decadencearizona.com/faq | OK |
| Age | Check age | 18+ strictly (21+ Platinum passes and table reservations) | https://decadencearizona.com/faq | FIXED |
| Website link | https://relentlessbeats.com (promoter home) | https://decadencearizona.com | https://decadencearizona.com | FIXED |
| Ticket link | none separate | https://tixr.com/e/182815 | https://decadencearizona.com/tickets | OK |
| Headliners | Chris Lake, Disclosure (DJ Set), SLANDER, Zomboy, I Hate Models, Eli Brown, ISOxo, Levity, Patrick Topping, Polo & Pan | All on official lineup. Day 1: Chris Lake, SLANDER, I Hate Models, Eli Brown, Polo & Pan. Day 2: Disclosure (DJ Set), Zomboy, ISOxo, Levity, Patrick Topping. | https://decadencearizona.com/lineup | OK |
| Lineup changes since Phase 2 | n/a | Gorgon City, Steve Aoki and others added Nov 20 (backup plus official lineup page). Not applied: lineups were flagged, not edited. | https://www.edmtunes.com/2026/11/20/decadence-arizona-2026-adds-gorgon-city-steve-aoki/ ; names confirmed on official lineup page (Backup + Official) | FLAGGED - needs Logan |
| Description: Disclosure DJ set for the midnight countdown | as listed | Confirmed: NYE countdown DJ set Dec 31 | https://www.edmtunes.com/2026/10/13/decadence-arizona-reveals-phase-2-lineup/ (Backup (official lineup confirms "Disclosure (DJ Set)" but does not mention countdown)) | OK |
| Description: "Heavy on house and techno this year" | as listed | Editorial. Lineup is mixed (house/techno plus Slander, Zomboy, ISOxo, Wankdat, and others) | https://decadencearizona.com/lineup | OK |
| Description: from Relentless Beats and Global Dance | as listed | Confirmed | https://decadencearizona.com/faq | OK |
| lat/lng | 33.3747, -112.3113 | Consistent with Phoenix Raceway (not independently re-geocoded) |  | OK |

### LIGHTS ALL NIGHT (`lights-all-night`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 30-31, 2026 (2 days) | Wed Dec 30 and Thu Dec 31, 2026. Gates 6PM, ends 2AM | https://lightsallnight.com/guide | OK |
| sortDate/endDate | 2026-12-30 / 2026-12-31 | Same | same | OK |
| Status | upcoming | Tickets purchasable | https://wl.eventim.us/event/Lights-All-Night-2026/696830?afflky=LightsAllNight | OK |
| Location | Fair Park, Dallas TX | Fair Park, 3809 Grand Ave, Dallas, TX 75210 (main stages indoors) | same ticket page ; https://lightsallnight.com/guide | OK |
| Organizer | null | 'Disco Presents' (the company's name since 2024, matching Ubbi Dubbi) | https://content.govdelivery.com/accounts/TXDALLAS/bulletins/41fbef0 (City of Dallas bulletin) ; https://news.pollstar.com/2026/07/08/tiesto-chris-lake-subtronics-headlining-dallas-lights-all-night/ ; official site footer policies on discopresents.com (Official city + backup) | FIXED |
| Age | Check age | 18+ (21+ to buy or drink alcohol) | https://lightsallnight.com/guide | FIXED |
| Website link | https://lightsallnight.com | Correct, loads, shows 2026 | https://lightsallnight.com | OK |
| Ticket link | none separate | https://wl.eventim.us/event/Lights-All-Night-2026/696830?afflky=LightsAllNight | https://lightsallnight.com | OK |
| Headliners | Tiësto, Chris Lake, Subtronics, Gryffin, KETTAMA, ATLiens | All on daily lineup. Dec 30: Tiësto, Gryffin, KETTAMA. Dec 31: Chris Lake, Subtronics, ATLiens. No later changes found | https://www.gratefulweb.com/articles/lights-all-night-reveals-2026-daily-lineup-ahead-of-single-day-ticket-sales/ (Press release (official lineup page is image only)) | OK |
| Description: day split | Tiësto and Gryffin lead Dec 30; Chris Lake and Subtronics lead NYE | Confirmed | same (Press release) | OK |
| Description: "long-running" at Fair Park | as listed | 16th anniversary; first Fair Park edition since 2012 | same (Press release) | OK |
| lat/lng | 32.7795, -96.7597 | Consistent with Fair Park |  | OK |

### HIJINX (`hijinx`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 30-31, 2026 (2 days) | Dec 30-31, 2026, doors 4PM ET | https://hijinxfest.com/faq/ | OK |
| sortDate/endDate | 2026-12-30 / 2026-12-31 | Same | same | OK |
| Status | upcoming | Upcoming, tickets listed (GA $239 all-in plus tax at time of check) | https://hijinxfest.com/tickets/ | OK |
| Location | Pennsylvania Convention Center, Philadelphia PA | Same, 1101 Arch Street, Philadelphia, PA 19107 | https://hijinxfest.com/general-info/ | OK |
| Organizer | null | Probably Live Nation, but the sources are a 2022 vendor case study and 2018 venue news. Left empty. | https://www.vari-lite.com/global/news/touring/hijinx-festival (vendor case study, 2022 edition) ; https://www.paconvention.com/news/detail/pa-convention-center-will-host-the-northeasts-largest-indoor-music-festival (venue, 2018) ; official site privacy link points to Live Nation (Backup) | FLAGGED - needs Logan |
| Age | Check age | 18+ (21+ with ID to buy alcohol; government photo ID) | https://hijinxfest.com/faq/ | FIXED |
| Website link | https://www.ticketmaster.com/hijinx-tickets/artist/2545626 (marketplace artist page) | https://hijinxfest.com | https://hijinxfest.com | FIXED |
| Ticket link | Ticketmaster artist page | https://hijinxfest.com/tickets/ (all tiers go to https://www.ticketmaster.com/event/020064C8E03CA2CB ; Ticketmaster refused automated fetch) | https://hijinxfest.com/tickets/ | FIXED |
| Headliners | Subtronics, Tape B, Excision b2b Wooli, Ray Volpe & Sullivan King, DJ Diesel, Dabin | Official billing appears to be "Ray Volpe b2b Sullivan King" (backup). Not applied: lineups were flagged, not edited. | https://edmmaniac.com/?p=6955 (Backup (official lineup is image only)) | FLAGGED - needs Logan |
| Description | "Subtronics, Excision b2b Wooli and Ray Volpe with Sullivan King" | Backup source bills it "Ray Volpe b2b Sullivan King". Left as is. | same (Backup) | FLAGGED - needs Logan |
| Description: "The East Coast's heaviest New Year's Eve party, indoors at the Pennsylvania Convention Center" | as listed | Venue confirmed; "heaviest" is editorial |  | OK |
| Tagline "Philly's bass-heavy NYE" | as listed | Fine |  | OK |
| lat/lng | 39.9551, -75.1597 | Consistent with 1101 Arch St |  | OK |

### ETERNAL NYE (`eternal-nye`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 30-31, 2026 (2 days) | Wed Dec 30 and Thu Dec 31, 2026, doors 1PM | https://eternalnye.frontgatetickets.com/event/13gjiixion7d4fmy | OK |
| sortDate/endDate | 2026-12-30 / 2026-12-31 | Same | same | OK |
| Status | upcoming | On sale (some tiers sold out) | same | OK |
| Location | Orlando Amphitheater, Orlando FL | Orlando Amphitheater, 4603 W Colonial Dr, Orlando, FL 32808 (Central Florida Fairgrounds) | same ; https://frontgatetickets.com/events/eternal-nye | OK |
| lat/lng | 28.5410, -81.4628 | 4603 W Colonial Dr geocodes to about 28.5527, -81.4372 (roughly 2.8 km off) | https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=4603+W+Colonial+Dr%2C+Orlando%2C+FL+32808&benchmark=Public_AR_Current&format=json | FIXED |
| Organizer | Sacred Hive | Sacred Hive with Primal Presents (also written Primal Productions) | https://thedailyfrequency.com/2025/09/03/eternal-nye-2025-lineup-zeds-dead (2025 edition) ; https://edmidentity.com/2026/07/01/eternal-nye-2026-lineup/ (search result only, site refused fetch) (Backup) | OK |
| Age | Check age | 18+ | https://eternalnye.frontgatetickets.com/event/13gjiixion7d4fmy ("18+ only" on 2026 2-day GA) | FIXED |
| Website link | https://frontgatetickets.com/events/eternal-nye | https://www.eternalnye.com (official site, titled Eternal NYE 2026) | https://www.eternalnye.com/ | FIXED |
| Ticket link | https://frontgatetickets.com/events/eternal-nye (loads; Front Gate overview page) | https://eternalnye.frontgatetickets.com/event/13gjiixion7d4fmy | direct fetch | OK |
| Headliners | Zeds Dead, RL Grime, KNOCK2, LSDREAM | Confirmed. Dec 30: KNOCK2, RL Grime, LYNY, Zomboy. Dec 31: Zeds Dead, LSDREAM, EPROM, NGHTMRE, Space Laces | https://www.livenation.com/event/17FOv0G6CkpI33X/eternal-nye ; https://www.livenation.com/event/17FOv0G6CkpM3f8/eternal-nye | OK |
| Description: "Two-night ... at the Orlando Amphitheater on the Central Florida Fairgrounds, from Sacred Hive and Primal Presents" | as listed | Confirmed (promoter via backup) | above (Official + backup) | OK |
| Description: "Zeds Dead play their last set of the year here" | as listed | Zeds Dead play night 2 (Dec 31). Search results attribute to EDM.com / EDM Identity that it is their final set before a 2027 hiatus (those pages refused automated fetch, so not read directly) | https://www.livenation.com/event/17FOv0G6CkpM3f8/eternal-nye ; https://edm.com/events/eternal-nye-lineup-2026/ (snippet) (Ticket listing + backup snippet) | OK |

### TO THE FUTURE (`to-the-future-nye`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 30-31, 2026 (2 days) | Dec 30-31, 2026. Doors 8PM, curfew 2AM | https://www.tothefuturenye.com/faqs | OK |
| sortDate/endDate | 2026-12-30 / 2026-12-31 | Same | same | OK |
| Status | upcoming | Upcoming, official ticket link live on site | https://tothefuturenye.com | OK |
| Location | The Warehouse at Nashville Fairgrounds, Nashville TN | The Warehouse at Nashville Fairgrounds, 625 Smith Ave, Nashville, TN 37204 | https://www.blnkcnvs.com/nashville | OK |
| lat/lng | 36.1347, -86.7604 | Not verified (Census geocoder had no match for the address) |  | FLAGGED - needs Logan |
| Organizer | BLNK CNVS | BLNK CNVS | https://tothefuturenye.com ; https://www.blnkcnvs.com/nashville | OK |
| Age | 21+ | Not stated on the official site or FAQ text. Conflict: Nashville Guru says 21+ (backup, local) and resale listings show (21+); aggregator Rave Bonfire says 18+ and cites the official site (not reproducible); Music Festival Wizard reported (via search) 18+. Tixr (official seller) refused automated fetch | https://nashvilleguru.com/?p=206186 ; https://ravebonfire.com/nye-raves/ ; https://www.tothefuturenye.com/faqs (Backup vs aggregator) | FLAGGED - needs Logan |
| Website link | https://tothefuturenye.com | Correct, loads, 2026 | https://tothefuturenye.com | OK |
| Ticket link | none separate | https://tixr.com/e/170213 | https://tothefuturenye.com | OK |
| Headliners | GRiZ, Tape B, TroyBoi, Kompany | All on official 2026 artist list (also Aych, Costa, Effin, Know Good, Richard Finger) | https://www.tothefuturenye.com/lineup | OK |
| Description | BLNK CNVS two-night NYE rave at The Warehouse, GRiZ and Tape B on top | Confirmed (GRiZ Dec 30, Tape B Dec 31 per backup) | https://nashvilleguru.com/?p=206186 (Backup) | OK |
| Tagline "Nashville's biggest NYE rave" | as listed | Editorial claim, not verified |  | OK |
| Name | TO THE FUTURE | Official: "To The Future NYE" | https://tothefuturenye.com | OK |

### PROPER NYE / NYD (`proper-nye`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 31, 2026 - Jan 1, 2027 | Same. Dec 31 3PM to 12:30AM; Jan 1 2PM to 11PM | https://events.leapevents.com/event/fngrs-crssd-presents-proper-nye-nyd-2027 | OK |
| sortDate/endDate | 2026-12-31 / 2027-01-01 | Same | same | OK |
| Status | upcoming | On sale; 2-day GA sold out at last-call tier, single-day GA available | same | OK |
| Location | Petco Park, San Diego CA | Petco Park, 100 Park Boulevard, San Diego, CA 92101 | same | OK |
| Organizer | FNGRS CRSSD | FNGRS CRSSD | same ; https://www.propernye.com/ | OK |
| Age | 21+ | 21+ | same | OK |
| Website link | edmtunes.com news article | https://www.propernye.com | https://www.propernye.com/ (loads, "Proper NYE 26/27") | FIXED |
| Ticket link | none separate | https://events.leapevents.com/event/fngrs-crssd-presents-proper-nye-nyd-2027 | https://dosd.com/events/2026/12/31/proper-nye-26-27-tickets (points to it) ; fetched directly | OK |
| Headliners | Cloonee b3b KETTAMA b3b Josh Baker, Lane 8, Green Velvet, Sara Landry | Phase 2 added FISHER, Kaskade and Four Tet b2b Tiga (backup: EDMTunes). Not applied: lineups were flagged, not edited. | https://www.edmtunes.com/2026/10/14/fisher-kaskade-four-tet-b2b-tiga-join-proper-nye-nyd-2026/ ; https://weraveyou.com/2026/11/proper-nye-nyd-2026-lineup-by-day-single-day-tickets/ ; https://edmlife.com/proper-nye-nyd-2026-reveals-its-day-by-day-lineup-kaskade-and-four-tet-b2b-tiga-on-nye-fisher-and-a-cloonee-kettama-and-josh-baker-b3b-on-nyd/ (Backup (official lineup did not render)) | FLAGGED - needs Logan |
| Daily split | n/a | Dec 31: Kaskade, Four Tet (solo and b2b Tiga), Sara Landry, Green Velvet b2b AYYBO, I Hate Models, This Never Happened takeover. Jan 1: FISHER, Lane 8, Cloonee b2b KETTAMA b2b Josh Baker, Daisy Chain takeover | same two daily-lineup articles (Backup) | OK |
| Description | "A Cloonee, KETTAMA and Josh Baker b3b, plus a Lane 8 This Never Happened takeover." | Still true but omits FISHER, Kaskade and Four Tet. Left as is. | same (Backup) | FLAGGED - needs Logan |
| lat/lng | 32.7073, -117.1566 | Consistent with Petco Park |  | OK |

### COUNTDOWN NYE (`countdown-nye`)

| Field | Current value | Verified value | Source URL | Status |
|---|---|---|---|---|
| Dates | Dec 31, 2026 - Jan 1, 2027 | same, 4 PM to 2 AM both days | https://countdownnye.com/guide/hours-and-info/ | OK |
| sortDate/endDate/days | 2026-12-31 / 2027-01-01 / 2 | same | same | OK |
| Status | upcoming | upcoming; lineup out ("2026 Lineup Locked"); passes on sale (Cyber Week special; no card carries the is-sold-out class) | https://countdownnye.com/tickets/ | OK |
| Location | NOS Event Center, San Bernardino CA | Official name "NOS Events Center", 689 S E St, San Bernardino, CA 92408 | https://countdownnye.com/guide/hours-and-info/ | FIXED |
| Organizer | Insomniac | Insomniac | https://press.insomniac.com/blog/countdown-nye-will-expand-to-two-days-and-return-to-nos-event-center-for-2026-festival | OK |
| Age | 18+ | 18+ to enter, VIP is 21+, 21+ alcohol | https://countdownnye.com/tickets/ ; /guide/hours-and-info/ | OK |
| Website link | https://countdownnye.com | 200 | https://countdownnye.com | OK |
| Ticket link | none separate | https://countdownnye.com/tickets/ (Front Gate https://countdownnye.frontgatetickets.com/) | search result + official | OK |
| Headliners | Alesso, DJ Snake, Marshmello, Subtronics, Tchami, DJ Diesel, S.Y.N (Svdden Death, YVM3, NIMDA) | All on official 2026 lineup (70 names, 35 per day). Official casing "yvm3". Alesso and Marshmello play Jan 1; DJ Snake, Subtronics, Tchami, DJ Diesel, S.Y.N play Dec 31 | https://countdownnye.com/lineup/ | OK |
| Description facts | two days (Dec 31 and Jan 1), midnight countdown, confetti | two days confirmed; re-entry not allowed; no camping | https://countdownnye.com/guide/hours-and-info/ | OK |

