window.PLURGASM_DATA = window.PLURGASM_DATA || {};

const FESTIVALS = [
  { id:'edc-mexico', name:'EDC MEXICO', tagline:'Under the Electric Sky — CDMX', location:'Autódromo Hermanos Rodríguez, Mexico City', dates:'Feb 19–21, 2027', sortDate:'2027-02-19', endDate:'2027-02-21', days:3, age:'All Ages', type:'international', typeLabel:'International', genres:['EDM','House','Techno','Trance','Bass'], tags:['Festival','House','Techno','Trance','Bass'], desc:'One of the largest EDM events in Latin America. Insomniac production quality in Mexico City\'s iconic Formula 1 circuit. 2027 lineup TBA.', headliners:[], url:'https://mexico.edc.com/', featured:false, detailPage:null, region:'international', lat:19.4042, lng:-99.0907, organizer:'Insomniac', image:'/images/festivals/edc-mexico.webp', address:{ locality:'Mexico City', country:'MX' }, tickets:{ url:'https://mexico.edc.com/tickets/', status:'onsale' } },
  { id:'tomorrowland-winter', name:'TOMORROWLAND WINTER', tagline:'The Ski Resort Edition', location:'Alpe d\'Huez, France', dates:'Mar 20–27, 2027', sortDate:'2027-03-20', endDate:'2027-03-27', days:7, age:'18+', type:'international', typeLabel:'International', genres:['EDM','Techno','House','Trance','DnB'], tags:['Festival','House','Techno','Trance','Drum & Bass'], desc:'Tomorrowland\'s ski resort spin-off in the French Alps. Multiple stages spread across the Alpe d\'Huez estate — high-altitude restaurants, mountainside terraces, and the resort itself — for a full week of riding by day and dancing by night. The 2027 lineup is out.', headliners: ['Dimitri Vegas & Like Mike','Lost Frequencies','Charlotte de Witte','AFROJACK','Maceo Plex','Sub Zero Project','Nico Moreno','Steve Aoki','Alok','Kungs'], url:'https://winter.tomorrowland.com/', featured:false, detailPage:null, region:'international', organizer:'Tomorrowland', image:'/images/festivals/tomorrowland-winter.webp', address:{ locality:"Alpe d'Huez", country:'FR' } },
  { id:'ultra-miami', name:'ULTRA MIAMI', tagline:'World\'s Premier Electronic Festival', location:'Bayfront Park, Miami FL', dates:'Mar 26–28, 2027', sortDate:'2027-03-26', endDate:'2027-03-28', days:3, age:'18+', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Techno','Trance','Bass'], tags:['Festival','House','Techno','Trance','Bass','East Coast'], desc:'One of the world\'s biggest electronic festivals, taking over Bayfront Park in downtown Miami every March across 7 stages, including the mainstage, RESISTANCE techno, Live Stage, and the Worldwide arenas. The anchor of Miami Music Week. Phase 1 for 2027 has 25 acts, including Calvin Harris, Martin Garrix, Armin van Buuren, Dom Dolla, Mau P, Adam Beyer, Marshmello b2b Subtronics and Steve Aoki. GA is 18+ and VIP is 21+.', headliners:['Calvin Harris','Martin Garrix','Armin van Buuren','Dom Dolla','Mau P','Adam Beyer','Afrojack','Boris Brejcha b2b Eric Prydz presents CirezD','Marshmello b2b Subtronics','Steve Aoki','Boys Noize','Alison Wonderland b2b Tiffany Day','Nico Moreno b2b Novah','Michael Bibi','SOFI TUKKER presents Animal Talk'], url:'https://ultramusicfestival.com', featured:true, detailPage:null, region:'southeast', organizer:'Ultra Enterprises', lat:25.7751, lng:-80.1869, image:'/images/festivals/ultra-miami.webp', tickets:{ url:'https://ultramusicfestival.com/tickets', status:'onsale' } },
  { id:'coachella', name:'COACHELLA', tagline:'Valley of the Sun', location:'Empire Polo Club, Indio CA', dates:'Apr 9–11 + Apr 16–18, 2027', sortDate:'2027-04-09', endDate:'2027-04-18', days:6, age:'All Ages', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Techno','Indie','Hip-Hop'], tags:['Festival'], desc:'America\'s most famous festival, running two identical weekends at the Empire Polo Club. The Sahara tent and Yuma warehouse carry serious electronic programming across the California desert. The 2027 lineup is led by Dua Lipa, Tame Impala and SZA, with a special Daddy Yankee performance. Passes are sold out, with official resale through AXS.', headliners:['Dua Lipa','Tame Impala','SZA','Daddy Yankee'], url:'https://coachella.com', featured:false, detailPage:null, region:'west', organizer:'Goldenvoice', lat:33.6803, lng:-116.2372, image:'/images/festivals/coachella.webp', tickets:{ url:'https://www.coachella.com/passes', status:'soldout' } },
  { id:'ubbi-dubbi', name:'UBBI DUBBI', tagline:'Canditopia: Texas Kicks Off Rave Season', location:'Panther Island Pavilion, Fort Worth, TX', dates:'Apr 23–24, 2027', sortDate:'2027-04-23', endDate:'2027-04-24', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','House','Dubstep','EDM','Techno'], tags:['Festival','Bass','Dubstep','House','Techno'], desc:'Texas\'s spring rave on the Trinity River in Fort Worth, from Disco Presents. The 2027 edition is themed Canditopia and headlined by ILLENIUM, with Steve Aoki, Galantis, MK, Deorro and NGHTMRE.', url:'https://ubbidubbifestival.com', featured:false, detailPage:'festivals/ubbi-dubbi.html', cardTheme:null, region:'southwest', organizer:'Disco Presents', lat:32.7601, lng:-97.3393, headliners:['ILLENIUM','Steve Aoki','Galantis','MK','Deorro','NGHTMRE','Adventure Club','Sullivan King','Lilly Palmer'], tickets:{ url:'https://wl.eventim.us/event/Ubbi-Dubbi-2027/708224?afflky=DiscoDonniePresents', status:'onsale' }, image:'/images/festivals/ubbi-dubbi.webp' },
  { id:'forbidden-kingdom', name:'FORBIDDEN KINGDOM', tagline:'Venture Into the Kingdom', location:'Central Florida Fairgrounds, Orlando, FL', dates:'Apr 23–25, 2027', sortDate:'2027-04-23', endDate:'2027-04-25', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','Riddim','DnB'], tags:['Festival','Bass','Dubstep','Drum & Bass','East Coast'], desc:'Insomniac\'s Bassrush brand takes over the Central Florida Fairgrounds in Orlando for three days of bass music across five medieval-themed stages. Excision, ATLiens, Crankdat, Wooli, YDG, Ray Volpe, Cyclops and Black Tiger Sex Machine lead the 2027 lineup.', headliners:['Excision','ATLiens','Crankdat','Wooli','YDG','Ray Volpe','Cyclops','Black Tiger Sex Machine','S.Y.N'], url:'https://www.forbiddenkingdomfestival.com/', featured:false, detailPage:'festivals/forbidden-kingdom.html', cardTheme:null, region:'southeast', organizer:'Insomniac', lat:28.5527, lng:-81.4373, image:'/images/festivals/forbidden-kingdom.webp', tickets:{ url:'https://www.forbiddenkingdomfestival.com/passes/', status:'onsale', onSale:'2026-05-01' } },
  { id:'beyond-wonderland', name:'BEYOND WONDERLAND', tagline:'Fall Down the Rabbit Hole', location:'NOS Events Center, San Bernardino CA', dates:'Mar 26–27, 2027', sortDate:'2027-03-26', endDate:'2027-03-27', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','Bass','House','Techno'], tags:['Festival','Bass','House','Techno'], desc:'Insomniac\'s Alice in Wonderland themed festival and one of SoCal\'s longest-running raves. Immersive themed stages, costumed performers, and a heavy house and bass lineup at the NOS Events Center. 2027 lineup TBA.', headliners: [], url:'https://socal.beyondwonderland.com/', featured:false, detailPage:null, region:'west', organizer:'Insomniac', lat:34.0975, lng:-117.2873, image:'/images/festivals/beyond-wonderland.webp', tickets:{ url:'https://beyondsocal.frontgatetickets.com/event/6me135q7s6sk3yzd', status:'onsale' } },
  { id:'edc', name:'EDC LAS VEGAS', lat:36.2722, lng:-115.0107, tagline:'Dusk Till Dawn — Two Weekends', location:'Las Vegas Motor Speedway, NV', dates:'May 14–16 + May 21–23, 2027', sortDate:'2027-05-14', endDate:'2027-05-23', days:6, age:'18+', type:'mega', typeLabel:'Mega Festival', region:'west', organizer:'Insomniac', genres:['EDM','House','Techno','Trance','Bass'], tags:['Festival','House','Techno','Trance','Bass'], desc:'The crown jewel of North American raves expands to two weekends for the first time in its history — EDC Dusk (May 14–16) and EDC Dawn (May 21–23), with a 12-day Dusk Till Dawn run bridging them. Lower per-weekend capacity means more room and easier travel, with the same kinetic stages under the electric sky. 2027 lineup TBA.', headliners:[], url:'https://lasvegas.edc.com/', detailPage:'festivals/edc-las-vegas.html', featured:true, cardTheme:{ bg:'linear-gradient(145deg, #10081e 0%, #180a2e 50%, #0c0618 100%)', border:'rgba(182,77,255,0.3)', glow:'rgba(182,77,255,0.07)', accent:'#b64dff', label:'rgba(182,77,255,0.8)' }, image:'/images/festivals/edc.webp', address:{ locality:'Las Vegas' }, tickets:{ url:'https://lasvegas.edc.com/tickets/', status:'onsale', onSale:'2026-05-22', price:389, currency:'USD' } },
  { id:'lightning-in-a-bottle', name:'LIGHTNING IN A BOTTLE', tagline:'The Conscious Festival', location:'Buena Vista Lake, Bakersfield CA', dates:'May 26–30, 2027', sortDate:'2027-05-26', endDate:'2027-05-30', days:5, age:'All Ages', type:'regional', typeLabel:'Regional', genres:['Psychedelic','House','Bass','Jam'], tags:['Festival','Camping','House','Bass'], desc:'A conscious camping festival blending electronic music, art, yoga, and community. One of the most beloved boutique festivals in the US.', headliners:['Justice','JUNGLE','SOFI TUKKER','Pretty Lights','Amelie Lens','Basement Jaxx','RL Grime','Whethan','Honey Dijon','The Glitch Mob','Andy C','DJ Habibeats','Carlita','Notion','Fcukers DJs','nimino','Vandelux'], url:'https://www.libfestival.org/', featured:false, detailPage:null, region:'west', organizer:'Do LaB', lat:35.2273, lng:-119.2614, image:'/images/festivals/lightning-in-a-bottle.webp', tickets:{ url:'https://www.tixr.com/groups/dolab/events/lightning-in-a-bottle-2027-190857', status:'onsale', onSale:'2026-11-20' } },
  { id:'movement', name:'MOVEMENT DETROIT', lat:42.3291, lng:-83.0458, tagline:'The Birthplace of Techno', location:'Hart Plaza, Detroit MI', dates:'May 29–31, 2027', sortDate:'2027-05-29', endDate:'2027-05-31', days:3, age:'All Ages', type:'mega', typeLabel:'Mega Festival', region:'midwest', organizer:'Paxahau', genres:['Techno','House','Industrial'], tags:['Festival','Techno','House'], desc:'Memorial Day weekend at the birthplace of techno. Raw. Industrial. Undeniably Detroit. Multiple stages packed into Hart Plaza on the riverfront, plus one of the densest afterparty circuits in dance music. The first wave of the 2027 lineup is out, led by Amelie Lens.', headliners:['Amelie Lens','Kevin Saunderson','MK','Carl Craig b2b Seth Troxler','Richie Hawtin','Adam Beyer','Honey Dijon','Cloonee','KETTAMA'], url:'https://movementfestival.com', detailPage:'festivals/movement-detroit.html', featured:false, cardTheme:{ bg:'linear-gradient(145deg, #080810 0%, #0d0818 50%, #060610 100%)', border:'rgba(182,77,255,0.25)', glow:'rgba(120,60,255,0.07)', accent:'#b64dff', label:'rgba(182,77,255,0.7)' }, image:'/images/festivals/movement.webp', tickets:{ url:'https://movementfestival.com/tickets', status:'onsale' } },
  { id:'project-glow', name:'PROJECT GLOW', lat:38.8893, lng:-76.9723, tagline:'The Capital\'s Dance Music Weekend', location:'RFK Festival Grounds, Washington DC', dates:'Jun 5–6, 2027', sortDate:'2027-06-05', endDate:'2027-06-06', days:2, age:'18+', type:'regional', typeLabel:'Regional', region:'northeast', organizer:'Insomniac', genres:['EDM','House','Bass','Techno'], tags:['Festival','House','Bass','Techno','East Coast'], desc:'The East Coast\'s crown jewel. Born from Club GLOW — one of the longest-running electronic music promoters on the East Coast. Three custom stages, immersive art, and the electric energy of the nation\'s capital.', headliners: [], url:'https://projectglow.frontgatetickets.com/', detailPage:'festivals/project-glow.html', featured:true, cardTheme:{ bg:'linear-gradient(145deg, #080d1f 0%, #0a1628 50%, #060c1a 100%)', border:'rgba(0,229,255,0.28)', glow:'rgba(0,229,255,0.06)', accent:'#00e5ff', label:'rgba(0,229,255,0.7)' }, image:'/images/festivals/project-glow.webp', tickets:{ url:'https://projectglow.frontgatetickets.com/', status:'onsale', price:119, currency:'USD' } },
  { id:'bonnaroo', name:'BONNAROO', tagline:'The Farm', location:'Manchester, TN', dates:'No 2027 edition · return date TBA', sortDate:'2028-06-15', endDate:'2028-06-18', days:4, age:'All Ages', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Jam','Indie','Hip-Hop'], tags:['Festival','Camping'], address:{ locality:'Manchester' }, desc:'Taking 2027 off; no return date announced yet. One of America\'s original camping festivals. Strong electronic stages alongside rock, hip-hop, and jam bands in Tennessee.', headliners: [], url:'https://bonnaroo.com', featured:false, detailPage:null, region:'southeast', organizer:'C3 Presents', lat:35.4676, lng:-86.0914, image:'/images/festivals/bonnaroo.webp', warning:'Bonnaroo is taking 2027 off so The Farm can recover from back-to-back years of storm damage. No return date has been announced.' },
  { id:'eforest', name:'ELECTRIC FOREST', lat:43.6324, lng:-86.3447, tagline:'Back in the Michigan Woods', location:'Rothbury, Michigan', dates:'Jun 24–27, 2027', sortDate:'2027-06-24', endDate:'2027-06-27', days:4, age:'All Ages', type:'regional', typeLabel:'Regional', region:'midwest', organizer:'Insomniac', genres:['Bass','Jam','Psychedelic','House'], tags:['Festival','Camping','Bass','House'], desc:'A forest transformed by light and sound. Sherwood Forest\'s light installations, a String Cheese Incident residency, and a deep electronic bill across bass, house, and jam. Music meets nature meets magic in the Michigan woods. The 2027 lineup is out, led by Martin Garrix, KASKADE, Mau P, Subtronics, Pretty Lights, Ellie Goulding, GRiZ and Porter Robinson.', headliners:['Martin Garrix','KASKADE','Mau P','Subtronics','Pretty Lights','Ellie Goulding','GRiZ','The String Cheese Incident','Porter Robinson','Ninajirachi'], url:'https://electricforest.com', detailPage:'festivals/electric-forest.html', featured:false, cardTheme:{ bg:'linear-gradient(145deg, #040e06 0%, #081808 50%, #040e06 100%)', border:'rgba(61,255,133,0.25)', glow:'rgba(61,255,133,0.06)', accent:'#3dff85', label:'rgba(61,255,133,0.8)' }, image:'images/festivals/electric-forest.webp', address:{ venue:'Double JJ Resort', locality:'Rothbury', region:'MI', country:'US' }, tickets:{ url:'https://electricforest.com/pass-types', status:'onsale', price:600, currency:'USD' } },
  { id:'tomorrowland', name:'TOMORROWLAND', tagline:'Two Weekends in Boom', location:'Boom, Belgium', dates:'Jul 16–18 + Jul 23–25, 2027', sortDate:'2027-07-16', endDate:'2027-07-25', days:6, age:'18+', type:'international', typeLabel:'International', region:'international', organizer:'Tomorrowland', genres:['EDM','House','Techno','Trance'], tags:['Festival','Camping','House','Techno','Trance'], desc:'The world\'s most iconic festival, staged over two identical weekends at De Schorre in Boom. 500+ artists across 16 elaborately built stages, a new narrative theme each year, and 400,000+ people from every corner of the planet. 2027 theme and lineup TBA.', headliners:[], url:'https://tomorrowland.com', detailPage:'festivals/tomorrowland.html', featured:true, cardTheme:{ bg:'linear-gradient(145deg, #160f00 0%, #1e1500 50%, #0f0a00 100%)', border:'rgba(255,184,0,0.28)', glow:'rgba(255,184,0,0.06)', accent:'#ffb800', label:'rgba(255,184,0,0.8)' }, image:'images/festivals/tomorrowland.webp', address:{ venue:'De Schorre', locality:'Boom', country:'BE' }, tickets:{ url:'https://www.tomorrowland.com', status:'notyet' } },
  { id:'dirtybird-northern-nights', name:'DIRTYBIRD CAMPOUT X NORTHERN NIGHTS', tagline:'Redwoods, river, and bass', location:"Cook's Valley Campground, Piercy, CA", dates:'Jul 15–18, 2027', sortDate:'2027-07-15', endDate:'2027-07-18', days:4, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','House','Techno','Dubstep','Experimental'], tags:['Festival','Camping','Bass','House','Techno','Dubstep'], desc:'Two Northern California camping institutions joined into one — four days under towering redwoods on the Eel River, blending Dirtybird house with Northern Nights bass and a swim-between-sets vibe.', url:'https://northernnights.org/', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'Dirtybird', lat:39.9785, lng:-123.7892, headliners:[], image:'/images/festivals/dirtybird-northern-nights.webp', tickets:{ url:'https://www.tixr.com/groups/northernnights/events/dirtybird-campout-x-northern-nights-music-festival-2027-200739', status:'onsale', onSale:'2026-10-15' } },
  { id:'lollapalooza', name:'LOLLAPALOOZA', tagline:'Grant Park Goes Off', location:'Grant Park, Chicago IL', dates:'2027 dates TBA', sortDate:'2027-07-30', endDate:'2027-08-02', days:4, age:'All Ages', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Hip-Hop','Rock','Indie'], tags:['Festival'], desc:'Chicago\'s legendary 4-day festival in Grant Park. Strong electronic stage every year in one of America\'s greatest cities.', headliners: [], url:'https://lollapalooza.com', featured:false, detailPage:null, region:'midwest', organizer:'C3 Presents', lat:41.8700, lng:-87.6189, image:'images/festivals/lollapalooza.webp' },
  { id:'hard', name:'HARD SUMMER', tagline:'HARD Summer Music Festival', location:'Hollywood Park, Inglewood, CA', dates:'2027 dates TBA', sortDate:'2027-08-01', endDate:'2027-08-02', days:2, age:'18+', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Techno','Bass','Hip-Hop'], tags:['Festival','House','Techno','Bass'], desc:'A genre-spanning LA blowout from Insomniac, with two days of electronic, bass, and hip-hop across multiple stages. The 2026 edition filled the 300-acre Hollywood Park next to SoFi Stadium.', url:'https://www.hardsummer.com/', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'Insomniac', lat:33.9530, lng:-118.3392, headliners:[], image:'images/festivals/hard-summer.webp' },
  { id:'elements-festival', name:'ELEMENTS FESTIVAL', tagline:'An Escape Unlike Any Other', location:'Pocono Raceway, Long Pond, PA', dates:'Aug 6–8, 2027', sortDate:'2027-08-06', endDate:'2027-08-08', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','House','Techno','Dubstep','DnB','Trance','Experimental'], tags:['Festival','Camping','Bass','House','Techno','Dubstep','Drum & Bass','Trance','East Coast'], desc:'Elements transforms the forested grounds of Pocono Raceway into an immersive camping festival built around elemental stages — Fire, Water, Air, Earth — with large-scale art installations, art cars, and wellness programming spanning bass, house, techno, drum & bass, and experimental electronic. 2027 lineup TBA.', url:'https://www.elementsfest.us/', featured:false, detailPage:'festivals/elements-music-arts-festival.html', cardTheme:null, region:'northeast', organizer:'Elements Production', lat:41.0539, lng:-75.5113, headliners:[], image:'/images/festivals/elements-festival.webp', tickets:{ url:'https://tickets.elementsfest.us/book' } },
  { id:'up-in-the-sky', name:'UP IN THE SKY', tagline:'Music in the Mountains', location:'Buttermilk, Aspen, CO', dates:'2027 dates TBA', sortDate:'2027-08-07', endDate:'2027-08-08', days:2, age:'All Ages', type:'regional', typeLabel:'Regional', genres:['House','EDM','Indie'], tags:['Festival','House'], desc:'A two-day festival at the base of Buttermilk Mountain in Aspen, blending massive house headliners with indie-pop and electronic acts, all against a panoramic Rockies backdrop. Presented by C3 Presents.', url:'https://www.upintheskyfestival.com', featured:false, detailPage:'festivals/up-in-the-sky.html', cardTheme:null, region:'west', organizer:'C3 Presents', lat:39.2044, lng:-106.8608, headliners:[], image:'/images/festivals/up-in-the-sky.webp' },
  { id:'ilesoniq', name:'ÎLESONIQ', tagline:'Parc Jean-Drapeau', location:'Parc Jean-Drapeau, Montréal, QC', dates:'Aug 7–8, 2027', sortDate:'2027-08-07', endDate:'2027-08-08', days:2, age:'18+', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Techno','Bass','Trance'], tags:['Festival','House','Techno','Bass','Trance'], desc:'Montréal\'s massive two-day electronic festival on the island of Parc Jean-Drapeau, drawing global headliners across house, techno, bass and trance, with a companion ÎLESONIQ in the City night downtown. The first 2027 headliners have been announced.', url:'https://ilesoniq.com', featured:false, detailPage:null, cardTheme:null, region:'canada', organizer:'evenko', lat:45.5167, lng:-73.5333, headliners:['FISHER','Kygo','Nico Moreno','SLANDER b2b SVDDEN DEATH'], image:'/images/festivals/ilesoniq.webp', tickets:{ url:'https://ilesoniq.com/en/tickets', status:'onsale' } },
  { id:'igloofest', name:'IGLOOFEST', tagline:'The Coldest Party on Earth', location:'Old Port of Montreal, QC', dates:'Jan 14 – Feb 6, 2027', sortDate:'2027-01-14', endDate:'2027-02-06', days:12, age:'18+', type:'regional', typeLabel:'Regional', genres:['House','Techno','Bass'], tags:['Festival','House','Techno','Bass'], desc:'The world\'s coldest electronic music festival. Four weekends of outdoor raving under the stars in Old Montreal, where diehards dance in snowsuits through the Quebec winter. A rite of passage.', url:'https://igloofest.ca/en', featured:false, detailPage:'festivals/igloofest.html', cardTheme:null, region:'canada', organizer:'Multicolore', lat:45.5017, lng:-73.5536, headliners:['KAYTRANADA','deadmau5','Fatboy Slim','Subtronics','Boris Brejcha','James Hype','Chris Lorenzo','KETTAMA','Seven Lions','Mosimann','Rodriguez Jr. (DJ Set)','Ninajirachi','tINI','Miss Bashful'], image:'/images/festivals/igloofest.webp', address:{ locality:'Montreal' }, tickets:{ url:'https://igloofest.ca/en/passes-and-tickets', status:'onsale', onSale:'2026-10-23' } },
  { id:'veld-music-festival', name:'VELD MUSIC FESTIVAL', tagline:'Toronto\'s Biggest EDM Weekend', location:'Downsview Park, Toronto, ON', dates:'Jul 30 – Aug 1, 2027', sortDate:'2027-07-30', endDate:'2027-08-01', days:3, age:'All Ages (VIP 19+)', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Bass'], tags:['Festival','House','Bass'], desc:'Canada\'s second-biggest EDM festival, drawing six-figure crowds to Toronto\'s Downsview Park each summer for three days of mainstage dance music. The 2027 edition runs July 30 to August 1.', url:'https://veldmusicfestival.com', featured:false, detailPage:'festivals/veld-music-festival.html', cardTheme:null, region:'canada', organizer:'INK Entertainment', lat:43.7490, lng:-79.4720, headliners:['Martin Garrix','Zedd','deadmau5','Alesso','Chris Lake','Loud Luxury'], image:'/images/festivals/veld-music-festival.webp', tickets:{ url:'https://veld.frontgatetickets.com/', status:'onsale', onSale:'2026-11-26', price:359.99, currency:'CAD' } },
  { id:'osheaga', name:'OSHEAGA', tagline:'Montreal\'s Music & Arts Festival', location:'Parc Jean-Drapeau, Montreal, QC', dates:'Jul 30 – Aug 1, 2027', sortDate:'2027-07-30', endDate:'2027-08-01', days:3, age:'All Ages', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Indie'], tags:['Festival'], desc:'Montreal\'s premier summer music and arts festival on the islands of Parc Jean-Drapeau. A massive multi-genre event blending headline electronic acts with indie, hip-hop, and pop. The 2027 edition runs July 30 to August 1.', url:'https://www.osheaga.com', featured:false, detailPage:'festivals/osheaga.html', cardTheme:null, region:'canada', organizer:'evenko', lat:45.5133, lng:-73.5329, headliners:[], image:'/images/festivals/osheaga.webp' },
  { id:'bass-canyon', name:'BASS CANYON', tagline:'Curated by Excision', location:'Gorge Amphitheatre, George, WA', dates:'Aug 13–15, 2027', sortDate:'2027-08-13', endDate:'2027-08-15', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['Dubstep','Bass','Riddim'], tags:['Festival','Camping','Bass','Dubstep'], desc:'Excision curates three nights of pure bass at the Gorge, one of the most beautiful venues in North America. Camping under the stars on the Columbia River.', url:'https://www.basscanyon.com', featured:false, detailPage:'festivals/bass-canyon.html', cardTheme:null, region:'west', organizer:'Excision', lat:47.0989, lng:-119.9908, headliners:[], tickets:{ url:'https://www.basscanyon.com/tickets/', status:'notyet' }, image:'/images/festivals/bass-canyon.webp' },
  { id:'breakaway-mass', name:'BREAKAWAY MASSACHUSETTS', tagline:'Boston / Worcester', location:'The Palladium, Worcester, MA', dates:'Aug 20–21, 2027', sortDate:'2027-08-20', endDate:'2027-08-21', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','Bass','House','Dubstep'], tags:['Festival','Bass','House','Dubstep','East Coast'], desc:'The Massachusetts stop of the nationwide Breakaway tour, indoors and outdoors at the Palladium in Worcester. Two days of bass, house, and mainstage EDM just outside Boston.', url:'https://www.breakawayfestival.com/festival/mass-2027', featured:false, detailPage:'festivals/breakaway-massachusetts.html', cardTheme:null, region:'northeast', organizer:'Breakaway', lat:42.2626, lng:-71.8023, headliners:[], image:'/images/festivals/breakaway-mass.webp', tickets:{ url:'https://www.universe.com/events/breakaway-mass-2027-tickets-R7FZMT', status:'onsale' } },
  { id:'burning-man', name:'BURNING MAN', tagline:'The Playa', location:'Black Rock City, NV', dates:'Aug 29 – Sep 6, 2027', sortDate:'2027-08-29', endDate:'2027-09-06', days:9, age:'All Ages', type:'mega', typeLabel:'Mega Festival', genres:['Techno','House','Psychedelic','Experimental'], tags:['Festival','Camping','House','Techno'], desc:'Not a festival — a temporary city of 80,000 built on radical self-expression. 24/7 music, art cars, and underground stages across the Nevada desert. No headliners. No lineup.', headliners: [], url:'https://burningman.org', featured:false, detailPage:null, region:'west', organizer:'Burning Man Project', lat:40.7864, lng:-119.2065, image:'/images/festivals/burning-man.webp', address:{ locality:'Black Rock City' }, tickets:{ url:'https://burningman.org/black-rock-city/ticketing-information/', status:'notyet' } },
  { id:'north-coast-music-festival', name:'NORTH COAST MUSIC FESTIVAL', tagline:'Chicago Since 2010', location:'SeatGeek Stadium, Bridgeview, IL', dates:'2027 dates TBA', sortDate:'2027-09-04', endDate:'2027-09-06', days:3, age:'17+', type:'regional', typeLabel:'Regional', genres:['EDM','House','Bass','Techno'], tags:['Festival','House','Bass','Techno'], desc:'Chicago\'s biggest Labor Day weekend party, going strong since 2010. Six stages of house, bass, and everything between, just outside the city.', url:'https://northcoastfestival.com', featured:false, detailPage:'festivals/north-coast-music-festival.html', cardTheme:null, region:'midwest', organizer:'Collectiv Presents', lat:41.7748, lng:-87.8060, headliners:[], image:'/images/festivals/north-coast-music-festival.webp' },
  { id:'basscon-wasteland', name:'BASSCON WASTELAND', tagline:'Harder Styles Massive', location:'NOS Events Center, San Bernardino, CA', dates:'Sep 3–4, 2027', sortDate:'2027-09-03', endDate:'2027-09-04', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Hardstyle','Hard Dance','Bass'], tags:['Festival'], desc:'Insomniac\'s Basscon brand goes all-in on the harder styles of dance music. Two days of hardstyle, hardcore, and hard techno at the NOS Events Center over Labor Day weekend.', url:'https://www.wastelandfest.com/', featured:false, detailPage:'festivals/basscon-wasteland.html', cardTheme:null, region:'west', lat:34.0882, lng:-117.2921, headliners:[], organizer:'Insomniac', tickets:{ url:'https://wasteland.frontgatetickets.com/', status:'onsale', onSale:'2026-09-11' }, image:'/images/festivals/basscon-wasteland.webp' },
  { id:'bridge-city-block-party', name:'BRIDGE CITY BLOCK PARTY', tagline:'Portland Waterfront Bass', location:'Tom McCall Waterfront Park, Portland, OR', dates:'2027 dates TBA', sortDate:'2027-09-05', endDate:'2027-09-06', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','House'], tags:['Festival','Bass','Dubstep','House'], desc:'Portland\'s biggest bass party takes over the downtown waterfront for two days. Presented by Red Cube. Subtronics and Zeds Dead headlined in 2026.', url:'https://bridgecityblockparty.com', featured:false, detailPage:'festivals/bridge-city-block-party.html', cardTheme:null, region:'west', lat:45.5165, lng:-122.6764, headliners:[], organizer:'Red Cube Presents', image:'/images/festivals/bridge-city-block-party.webp' },
  { id:'nocturnal-wonderland', name:'NOCTURNAL WONDERLAND', tagline:'30+ Years of Dancing in the Dark', location:'Glen Helen Regional Park, San Bernardino, CA', dates:'2027 dates TBA', sortDate:'2027-09-19', endDate:'2027-09-20', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['House','Techno','Trance','Bass','Dubstep'], tags:['Festival','House','Techno','Trance','Bass','Dubstep'], desc:'The oldest continuous Insomniac festival and a SoCal rave institution since 1995. Two nights of enchanted-forest production and old school PLUR.', url:'https://www.nocturnalwonderland.com', featured:false, detailPage:'festivals/nocturnal-wonderland.html', cardTheme:null, region:'west', organizer:'Insomniac', lat:34.2010, lng:-117.4030, headliners:[], image:'/images/festivals/nocturnal-wonderland.webp' },
  { id:'imagine', name:'IMAGINE MUSIC FESTIVAL', tagline:'The Southeast EDM Home', location:'Venue TBA, Georgia', dates:'2027 dates TBA', sortDate:'2027-09-17', endDate:'2027-09-19', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','EDM','House','Dubstep'], tags:['Festival','Bass','House','Dubstep'], address:{ region:'GA', country:'US' }, desc:'IRIS Presents\' Georgia electronic music festival. On hiatus since the 2023 edition; 2027 plans have not been announced.', headliners:[], url:'https://irispresents.com/', featured:false, detailPage:null, region:'southeast', organizer:'IRIS Presents', warning:'Imagine has been on hiatus since its September 2023 edition. No new dates have been announced.', image:'/images/festivals/imagine.webp' },
  { id:'breakaway-carolina', name:'BREAKAWAY CAROLINA', tagline:'Breakaway Music Festival', location:'zMAX Dragway, Concord, NC', dates:'Sep 24–25, 2027', sortDate:'2027-09-24', endDate:'2027-09-25', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','House','Bass','Techno'], tags:['Festival','House','Bass','Techno','East Coast'], desc:'The Carolina stop on the Breakaway tour, bringing two days of house, bass, and dance music to the Charlotte area.', url:'https://www.breakawayfestival.com/festival/carolina-2027', featured:false, detailPage:null, cardTheme:null, region:'southeast', organizer:'Breakaway', lat:35.3540, lng:-80.6829, headliners:[], image:'/images/festivals/breakaway-carolina.webp', tickets:{ url:'https://www.universe.com/events/breakaway-carolina-2027-tickets-SKD4P9', status:'onsale' } },
  { id:'lost-lands', name:'LOST LANDS', tagline:'The Heaviest 3 Days in Bass', location:'Legend Valley, Thornville, OH', dates:'2027 dates TBA', sortDate:'2027-09-18', endDate:'2027-09-20', days:3, age:'18+', type:'mega', typeLabel:'Mega Festival', genres:['Dubstep','Bass','Riddim'], tags:['Festival','Camping','Bass','Dubstep'], desc:'Excision\'s prehistoric bass mecca and the heaviest three days in dubstep. Camping, dinosaurs, and the filthiest drops on the planet.', url:'https://www.lostlandsfestival.com', featured:false, detailPage:'festivals/lost-lands.html', cardTheme:null, region:'midwest', organizer:'Excision', lat:39.9010, lng:-82.4088, headliners:[], image:'/images/festivals/lost-lands-art.webp' },
  { id:'wakaan-music-festival', name:'WAKAAN MUSIC FESTIVAL', tagline:'Liquid Stranger Presents', location:'Mulberry Mountain, Ozark, AR', dates:'2027 dates TBA', sortDate:'2027-10-01', endDate:'2027-10-03', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','Experimental'], tags:['Festival','Camping','Bass','Dubstep'], desc:'Liquid Stranger\'s WAKAAN camping festival on Mulberry Mountain in the Arkansas Ozarks. The 2026 bill had two Liquid Stranger sets plus Of The Trees, Flux Pavilion, Getter, Doctor P and Whethan. 2027 lineup TBA.', headliners:[], url:'https://wakaanfestival.com/', featured:false, detailPage:'festivals/wakaan-music-festival.html', cardTheme:null, region:'southeast', organizer:'Liquid Stranger / WAKAAN', lat:35.7097, lng:-93.7948, image:'/images/festivals/wakaan-music-festival.webp' },
  { id:'suwannee-hulaween', name:'SUWANNEE HULAWEEN', tagline:'Four Days in the Suwannee Park', location:'Spirit of the Suwannee Music Park, Live Oak, FL', dates:'2027 dates TBA', sortDate:'2027-10-22', endDate:'2027-10-25', days:4, age:'All Ages', type:'regional', typeLabel:'Regional', genres:['Jam','EDM','Bass','House','Indie'], tags:['Festival','Camping','Bass','House','East Coast'], desc:'A four-day camping festival mixing jam, electronic and indie at Spirit of the Suwannee Music Park. The 2026 bill had The String Cheese Incident, Excision, My Morning Jacket, Pretty Lights and Geese. 2027 lineup TBA.', headliners:[], url:'https://hulaween.com/', featured:false, detailPage:'festivals/suwannee-hulaween.html', cardTheme:null, region:'southeast', organizer:'Hula V3', lat:30.4011, lng:-82.9503, image:'/images/festivals/suwannee-hulaween.webp' },
  { id:'something-wicked', name:'SOMETHING WICKED', tagline:'Halloween in Houston', location:'Sam Houston Race Park, Houston TX', dates:'2027 dates TBA', sortDate:'2027-10-29', endDate:'2027-10-30', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','Bass','House','Techno'], tags:['Festival','Bass','House','Techno'], desc:'A Houston Halloween electronic festival that ran at Sam Houston Race Park from 2012 to 2017. The organizer has since shelved the brand.', headliners:[], warning:'The organizer has shelved the Something Wicked brand. No new edition has been announced.', url:'https://discopresents.com/about', featured:false, detailPage:null, region:'southwest', organizer:'Disco Presents', lat:29.9364, lng:-95.5467, image:'/images/festivals/something-wicked.webp' },
  { id:'escape-halloween', name:'ESCAPE HALLOWEEN', tagline:'Psycho Circus', location:'NOS Events Center, San Bernardino, CA', dates:'Oct 29–30, 2027', sortDate:'2027-10-29', endDate:'2027-10-30', days:2, age:'18+', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Techno','Bass','Trance'], tags:['Festival','House','Techno','Bass','Trance'], desc:'The biggest Halloween rave in North America — Insomniac turns the NOS Events Center into a horror-themed playground of costumed chaos and top electronic talent over Halloween weekend.', url:'https://escapehalloween.com/', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'Insomniac', lat:34.0975, lng:-117.2873, headliners:[], image:'/images/festivals/escape-halloween.webp', tickets:{ url:'https://escapehalloween.frontgatetickets.com/', status:'onsale', onSale:'2026-11-05' } },
  { id:'edc-orlando', name:'EDC ORLANDO', tagline:'Under the Electric Sky — Florida', location:'Tinker Field, Orlando FL', dates:'Nov 5–7, 2027', sortDate:'2027-11-05', endDate:'2027-11-07', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','House','Techno','Bass','Trance'], tags:['Festival','House','Techno','Bass','Trance','East Coast'], desc:'The East Coast\'s EDC. Same Insomniac production as Las Vegas in a smaller format. Great entry point for Florida and Southeast ravers.', headliners:[], url:'https://orlando.edc.com/', featured:false, detailPage:null, region:'southeast', organizer:'Insomniac', lat:28.5388, lng:-81.4046, image:'/images/festivals/edc-orlando.webp', tickets:{ url:'https://orlando.edc.com/tickets/', status:'onsale', onSale:'2026-11-13' } },
  { id:'dreamstate', name:'DREAMSTATE SOCAL', tagline:'All-trance, all weekend', location:'Queen Mary Waterfront, Long Beach, CA', dates:'Nov 19–20, 2027', sortDate:'2027-11-19', endDate:'2027-11-20', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Trance','Techno'], tags:['Festival','Trance','Techno'], desc:'An all-trance festival on the Long Beach waterfront by the Queen Mary — two days of euphoric melodies and the biggest names in the genre, from Insomniac.', url:'https://socal.dreamstateusa.com/', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'Insomniac', lat:33.7518, lng:-118.1903, headliners:[], image:'/images/festivals/dreamstate.webp', tickets:{ url:'https://socal.dreamstateusa.com/tickets/', status:'onsale', onSale:'2026-11-25' } },
  { id:'jackpot-festival', name:'JACKPOT FESTIVAL', tagline:'Vegas bass between Christmas and NYE', location:'The Llama Lot, Downtown Las Vegas NV', dates:'Dec 26–27, 2026', sortDate:'2026-12-26', endDate:'2026-12-27', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','EDM'], tags:['Festival','Bass','Dubstep'], desc:'Two-day winter bass festival in downtown Las Vegas over Christmas weekend. For 2026 it moves to The Llama Lot near Fremont Street, a former Life Is Beautiful site, after changes at the Downtown Las Vegas Events Center.', headliners:['GRiZ','Ganja White Night','Crankdat','Levity','ALLEYCVT','Whethan'], url:'https://jackpotfestlv.com', featured:false, detailPage:null, region:'west', organizer:'RVLTN Events', lat:36.1667, lng:-115.1356, image:'/images/festivals/jackpot-festival.webp' },
  { id:'decadence-colorado', name:'DECADENCE COLORADO', tagline:'Denver\'s two-night NYE takeover', location:'Colorado Convention Center, Denver CO', dates:'Dec 30–31, 2026', sortDate:'2026-12-30', endDate:'2026-12-31', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','Bass','House','Dubstep'], tags:['Festival','NYE','Bass','House','Dubstep'], desc:'Colorado\'s biggest New Year\'s Eve festival takes over the Colorado Convention Center in downtown Denver for two nights, produced by Global Dance and AEG Presents Rocky Mountains.', headliners:['Alesso','DJ Snake','Marshmello','Excision','GRiZ','Seven Lions','Zeds Dead','Lane 8'], url:'https://decadencenye.com', featured:false, detailPage:null, region:'west', organizer:'Global Dance', lat:39.7426, lng:-104.9963, image:'/images/festivals/decadence-colorado.webp' },
  { id:'decadence-arizona', name:'DECADENCE ARIZONA', tagline:'NYE at Phoenix Raceway', location:'Phoenix Raceway, Avondale AZ', dates:'Dec 30–31, 2026', sortDate:'2026-12-30', endDate:'2026-12-31', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['House','Techno','Bass','Dubstep','EDM'], tags:['Festival','NYE','House','Techno','Bass','Dubstep'], desc:'Arizona\'s two-night New Year\'s Eve festival at Phoenix Raceway, from Relentless Beats and Global Dance. Heavy on house and techno this year, with a Disclosure DJ set for the midnight countdown.', headliners:['Chris Lake','Disclosure (DJ Set)','SLANDER','Zomboy','I Hate Models','Eli Brown','ISOxo','Levity','Patrick Topping','Polo & Pan','Steve Aoki','KETTAMA','Gorgon City','Coone'], url:'https://decadencearizona.com', featured:false, detailPage:null, region:'southwest', organizer:'Relentless Beats', lat:33.3747, lng:-112.3113, image:'/images/festivals/decadence-arizona.webp' },
  { id:'lights-all-night', name:'LIGHTS ALL NIGHT', tagline:'Dallas rings in the New Year', location:'Fair Park, Dallas TX', dates:'Dec 30–31, 2026', sortDate:'2026-12-30', endDate:'2026-12-31', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM','House','Bass','Dubstep'], tags:['Festival','NYE','House','Bass','Dubstep'], desc:'Texas\'s long-running New Year\'s Eve festival at Fair Park in Dallas. Tiësto and Gryffin lead Dec 30, and Chris Lake and Subtronics lead NYE.', headliners:['Tiësto','Chris Lake','Subtronics','Gryffin','KETTAMA','ATLiens'], url:'https://lightsallnight.com', featured:false, detailPage:null, region:'southwest', organizer:'Disco Presents', lat:32.7795, lng:-96.7597, image:'/images/festivals/lights-all-night.webp' },
  { id:'hijinx', name:'HIJINX', tagline:'Philly\'s bass-heavy NYE', location:'Pennsylvania Convention Center, Philadelphia PA', dates:'Dec 30–31, 2026', sortDate:'2026-12-30', endDate:'2026-12-31', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','Riddim','EDM'], tags:['Festival','NYE','Bass','Dubstep','East Coast'], desc:'The East Coast\'s heaviest New Year\'s Eve party, indoors at the Pennsylvania Convention Center. 2026 brings Subtronics, Excision b2b Wooli and Ray Volpe with Sullivan King.', headliners:['Subtronics','Tape B','Excision b2b Wooli','Ray Volpe & Sullivan King','DJ Diesel','Dabin'], url:'https://hijinxfest.com', featured:false, detailPage:null, region:'northeast', organizer:null, lat:39.9551, lng:-75.1597, image:'/images/festivals/hijinx.webp', tickets:{ url:'https://hijinxfest.com/tickets/', status:'onsale' } },
  { id:'eternal-nye', name:'ETERNAL NYE', tagline:'Orlando\'s bass NYE', location:'Orlando Amphitheater, Orlando FL', dates:'Dec 30–31, 2026', sortDate:'2026-12-30', endDate:'2026-12-31', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','EDM'], tags:['Festival','NYE','Bass','Dubstep'], desc:'Two-night New Year\'s Eve festival at the Orlando Amphitheater on the Central Florida Fairgrounds, from Sacred Hive and Primal Presents. Zeds Dead play their last set of the year here.', headliners:['Zeds Dead','RL Grime','KNOCK2','LSDREAM'], url:'https://www.eternalnye.com', featured:false, detailPage:null, region:'southeast', organizer:'Sacred Hive', lat:28.5527, lng:-81.4372, image:'/images/festivals/eternal-nye.webp' },
  { id:'to-the-future-nye', name:'TO THE FUTURE', tagline:'Nashville\'s biggest NYE rave', location:'The Warehouse at Nashville Fairgrounds, Nashville TN', dates:'Dec 30–31, 2026', sortDate:'2026-12-30', endDate:'2026-12-31', days:2, age:'21+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','EDM'], tags:['Festival','NYE','Bass','Dubstep'], desc:'BLNK CNVS\'s two-night New Year\'s Eve rave at The Warehouse at Nashville Fairgrounds, with GRiZ and Tape B on top.', headliners:['GRiZ','Tape B','TroyBoi','Kompany','AYCH','Costa','Effin','Know Good','Richard Finger'], url:'https://tothefuturenye.com', featured:false, detailPage:null, region:'southeast', organizer:'BLNK CNVS', lat:36.1347, lng:-86.7604, image:'/images/festivals/to-the-future-nye.webp', tickets:{ url:'https://tixr.com/e/170213', status:'onsale' } },
  { id:'proper-nye', name:'PROPER NYE / NYD', tagline:'House and techno at Petco Park', location:'Petco Park, San Diego CA', dates:'Dec 31, 2026 – Jan 1, 2027', sortDate:'2026-12-31', endDate:'2027-01-01', days:2, age:'21+', type:'regional', typeLabel:'Regional', genres:['House','Techno'], tags:['Festival','NYE','House','Techno'], desc:'FNGRS CRSSD\'s New Year\'s Eve and New Year\'s Day at Petco Park in San Diego. A Cloonee, KETTAMA and Josh Baker b3b, plus a Lane 8 This Never Happened takeover.', headliners:['Cloonee b3b KETTAMA b3b Josh Baker','Lane 8','Green Velvet','Sara Landry','FISHER','Kaskade','Four Tet B2B Tiga'], url:'https://www.propernye.com', featured:false, detailPage:null, region:'west', organizer:'FNGRS CRSSD', lat:32.7073, lng:-117.1566, image:'/images/festivals/proper-nye.webp', tickets:{ url:'https://events.leapevents.com/event/fngrs-crssd-presents-proper-nye-nyd-2027/tag/website', status:'onsale' } },
  { id:'countdown-nye', name:'COUNTDOWN NYE', tagline:'Ring in the New Year', location:'NOS Events Center, San Bernardino CA', dates:'Dec 31, 2026 – Jan 1, 2027', sortDate:'2026-12-31', endDate:'2027-01-01', days:2, age:'18+', type:'mega', typeLabel:'Mega Festival', genres:['EDM','House','Techno','Bass','Trance'], tags:['Festival','NYE','House','Techno','Bass','Trance'], desc:'Insomniac\'s massive New Year\'s Eve festival, now two days (Dec 31 and Jan 1). Midnight countdown, confetti, and a stacked lineup. One of the largest NYE events in the US.', headliners: ['Alesso','DJ Snake','Marshmello','Subtronics','Tchami','DJ Diesel','S.Y.N (Svdden Death, YVM3, NIMDA)','Seven Lions','NGHTMRE','TroyBoi'], url:'https://countdownnye.com', featured:false, detailPage:null, region:'west', organizer:'Insomniac', lat:34.0882, lng:-117.2921, image:'/images/festivals/countdown-nye.webp', tickets:{ url:'https://countdownnye.com/tickets/', status:'onsale', onSale:'2026-04-24' } },
  { id:'groove-cruise-miami', name:'GROOVE CRUISE MIAMI', tagline:'The 39th Sailing', location:'Allure of the Seas, Miami FL', dates:'Jan 21–25, 2027', sortDate:'2027-01-21', endDate:'2027-01-25', days:5, age:'See official site', type:'regional', typeLabel:'Regional', genres:['House','Techno','EDM'], tags:['Festival','Cruise','House','Techno'], desc:'A five-day house and techno cruise on Royal Caribbean\'s Allure of the Seas, sailing round trip from Miami with a private day at the new Royal Beach Club, Paradise Island, Bahamas. The 2027 sailing is sold out; a waitlist is open on the official site.', headliners:['Adam Beyer','BUNT.','Disco Lines','Eli Brown','Kettama'], url:'https://www.groovecruise.com/blog/groove-cruise-2027-announcement', featured:false, detailPage:null, region:'southeast', lat:25.7781, lng:-80.1794, organizer:'Whet Travel', image:'/images/festivals/groove-cruise-miami.webp', address:{ venue:'Allure of the Seas', locality:'Miami', region:'FL', country:'US' }, tickets:{ url:'https://www.groovecruise.com/blog/groove-cruise-2027-announcement', status:'soldout' } },
  { id:'edsea', name:'EDSEA', tagline:'Electric Daisy Carnival at Sea', location:'Norwegian Joy, Miami FL', dates:'Jan 26–31, 2027', sortDate:'2027-01-26', endDate:'2027-01-31', days:6, age:'21+', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival','Cruise'], desc:'Insomniac and Sixthman\'s five-night festival at sea aboard the Norwegian Joy, sailing round trip from Miami to Harvest Caye, Belize. The fourth EDSea voyage.', headliners:['Diplo','Fatboy Slim','Boys Noize','SLANDER','Tape B','NGHTMRE','San Holo','Chris Lorenzo','Crankdat','Walker & Royce'], url:'https://edsea.com/', featured:false, detailPage:null, region:'southeast', lat:25.7781, lng:-80.1794, organizer:'Insomniac', image:'/images/festivals/edsea.webp', address:{ venue:'Norwegian Joy', locality:'Miami', region:'FL', country:'US' } },
  { id:'excision-thunderdome', name:'EXCISION\'S THUNDERDOME', tagline:'Excision\'s Biggest Indoor Show', location:'Tacoma Dome, Tacoma WA', dates:'Feb 5–7, 2027', sortDate:'2027-02-05', endDate:'2027-02-07', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep'], tags:['Festival','Bass','Dubstep'], desc:'Three nights of bass music at the Tacoma Dome, hosted by Excision. Lineup TBA.', headliners:[], url:'https://excision.ca/td27', featured:false, detailPage:null, region:'west', organizer:'Excision', lat:47.2374, lng:-122.4287, image:'/images/festivals/excision-thunderdome.webp', tickets:{ url:'https://excision.ca/td27', status:'onsale' } },
  { id:'sunset-on-the-river', name:'SUNSET ON THE RIVER', tagline:'Tampa\'s Waterfront Dance Weekend', location:'Julian B. Lane Riverfront Park, Tampa FL', dates:'Feb 20–21, 2027', sortDate:'2027-02-20', endDate:'2027-02-21', days:2, age:'21+', type:'regional', typeLabel:'Regional', genres:['House','EDM'], tags:['Festival','House','East Coast'], desc:'The renamed Sunset Music Festival, a 21+ waterfront festival on the Hillsborough River presented by Sunset Events and Disco Presents. Alesso, Disco Lines, ACRAZE and Alok lead the lineup.', headliners:['Alesso','Disco Lines','ACRAZE','Alok'], url:'https://sunsetotr.com/', featured:false, detailPage:null, region:'southeast', lat:27.9531, lng:-82.4663, organizer:'Disco Presents', image:'/images/festivals/sunset-on-the-river.webp', address:{ venue:'Julian B. Lane Riverfront Park', locality:'Tampa', region:'FL', country:'US' }, tickets:{ url:'https://wl.eventim.us/event/Sunset-On-The-River-Music-and-Arts-Festival/691219' } },
  { id:'skyline-los-angeles', name:'SKYLINE LOS ANGELES', tagline:'Underground Dance Music, Street and Digital Art', location:'Ace*Mission Studios, Los Angeles CA', dates:'Feb 27–28, 2027', sortDate:'2027-02-27', endDate:'2027-02-28', days:2, age:'21+', type:'regional', typeLabel:'Regional', genres:['House','Techno'], tags:['Festival','House','Techno'], desc:'Factory 93\'s two-day festival dedicated to underground dance music, street and digital art, at Ace*Mission in Los Angeles. The lineup is out, with Honey Dijon, Joy Orbison B2B Ben UFO, Kerri Chandler and Boys Noize B2B VTSS.', headliners:['Honey Dijon','Joy Orbison B2B Ben UFO','Kerri Chandler','Boys Noize B2B VTSS','Donato Dozzy'], url:'https://skylinefest.com/', featured:false, detailPage:null, region:'west', organizer:'Insomniac', lat:34.0401, lng:-118.2266, image:'/images/festivals/skyline-los-angeles.webp', address:{ venue:'Ace*Mission Studios', locality:'Los Angeles', region:'CA', country:'US' }, tickets:{ url:'https://skylinela.frontgatetickets.com/', status:'onsale' } },
  { id:'beyond-wonderland-midwest', name:'BEYOND WONDERLAND MIDWEST', tagline:'Down the Rabbit Hole, Now With Camping', location:'Chicagoland Speedway, Joliet IL', dates:'Jun 10–13, 2027', sortDate:'2027-06-10', endDate:'2027-06-13', days:4, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival','Camping'], desc:'Insomniac\'s Alice in Wonderland festival for the Midwest, moving to Chicagoland Speedway in Joliet and adding on-site camping. Thursday, Jun 10 is a camping and pre-party day; the festival runs Jun 11-13. Lineup TBA.', headliners:[], url:'https://midwest.beyondwonderland.com/', featured:false, detailPage:null, region:'midwest', organizer:'Insomniac', lat:41.4666, lng:-88.0695, image:'/images/festivals/beyond-wonderland-midwest.webp', address:{ venue:'Chicagoland Speedway', locality:'Joliet', region:'IL', country:'US' }, tickets:{ url:'https://beyondmidwest.frontgatetickets.com/', status:'onsale' } },
  { id:'beyond-wonderland-gorge', name:'BEYOND WONDERLAND AT THE GORGE', tagline:'Wonderland Above the Columbia River', location:'The Gorge Amphitheatre, George WA', dates:'Jun 25–27, 2027', sortDate:'2027-06-25', endDate:'2027-06-27', days:3, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival','Camping'], desc:'Insomniac\'s Beyond Wonderland at the Gorge Amphitheatre in George, Washington, with on-site camping and glamping. Camp opens Thursday, Jun 24. Phase 1 of the lineup is out, led by ILLENIUM, ATLiens, Crankdat, Sullivan King and Tape B, with more to come.', headliners:['ILLENIUM','ATLiens','Crankdat','Sullivan King','Tape B','GORDO','I Hate Models'], url:'https://pnw.beyondwonderland.com/', featured:false, detailPage:null, region:'west', organizer:'Insomniac', lat:47.0999, lng:-119.9826, image:'/images/festivals/beyond-wonderland-gorge.webp', address:{ venue:'The Gorge Amphitheatre', locality:'George', region:'WA', country:'US' }, tickets:{ url:'https://beyondpnw.frontgatetickets.com/', status:'onsale' } },
  { id:'crssd-spring', name:'CRSSD FESTIVAL SPRING', tagline:'San Diego\'s Waterfront House and Techno Weekend', location:'Waterfront Park, San Diego CA', dates:'Mar 13–14, 2027', sortDate:'2027-03-13', endDate:'2027-03-14', days:2, age:'21+', type:'regional', typeLabel:'Regional', genres:['House','Techno'], tags:['Festival','House','Techno'], desc:'FNGRS CRSSD\'s spring festival on the San Diego waterfront. The 2027 lineup includes Eric Prydz, Adam Beyer and Boris Brejcha.', headliners:['Eric Prydz','Adam Beyer','Boris Brejcha'], url:'https://www.crssdfest.com/', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'FNGRS CRSSD', lat:32.7229, lng:-117.1734, image:'/images/festivals/crssd-spring.webp', tickets:{ url:'https://www.crssdfest.com/' } },
  { id:'wasteland-orlando', name:'WASTELAND ORLANDO', tagline:'Hard Dance Debuts in Florida', location:'Central Florida Fairgrounds, Orlando FL', dates:'Feb 5–6, 2027', sortDate:'2027-02-05', endDate:'2027-02-06', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['Hardstyle','Hard Dance'], tags:['Festival','East Coast'], desc:'The Orlando debut of Insomniac\'s Wasteland hard dance festival, with Basscon and Mutate stages and an Unreal Germany stage. Angerfist, KAYZO and Da Tweekaz are on the lineup.', headliners:['Angerfist','KAYZO','Da Tweekaz'], url:'https://orlando.wastelandfest.com', featured:false, detailPage:null, cardTheme:null, region:'southeast', organizer:'Insomniac', lat:28.5527, lng:-81.4373, image:'/images/festivals/wasteland-orlando.webp' },
  { id:'breakaway-tampa', name:'BREAKAWAY TAMPA', tagline:'The Breakaway Tour Opener', location:'Raymond James Stadium North Grounds, Tampa FL', dates:'Apr 16–17, 2027', sortDate:'2027-04-16', endDate:'2027-04-17', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival','East Coast'], desc:'The Tampa stop of the nationwide Breakaway tour and the 2027 tour opener, at the Raymond James Stadium North Grounds. Lineup TBA.', headliners:[], url:'https://www.breakawayfestival.com/festival/tampa-2027', featured:false, detailPage:null, cardTheme:null, region:'southeast', organizer:'Breakaway', lat:27.9759, lng:-82.5033, image:'/images/festivals/breakaway-tampa.webp', tickets:{ url:'https://www.breakawayfestival.com/festival/tampa-2027', status:'onsale', onSale:'2026-12-04' } },
  { id:'breakaway-atlanta', name:'BREAKAWAY ATLANTA', tagline:'Breakaway Hits Georgia', location:'Atlanta, GA', dates:'May 14–15, 2027', sortDate:'2027-05-14', endDate:'2027-05-15', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival','East Coast'], desc:'The Atlanta stop of the nationwide Breakaway tour. Venue and lineup TBA.', headliners:[], url:'https://www.breakawayfestival.com/festival/atlanta-2027', featured:false, detailPage:null, cardTheme:null, region:'southeast', organizer:'Breakaway', lat:33.749, lng:-84.388, image:'/images/festivals/breakaway-atlanta.webp', address:{ locality:'Atlanta', region:'GA', country:'US' }, tickets:{ url:'https://www.universe.com/breakawayatlanta2027' } },
  { id:'breakaway-ohio', name:'BREAKAWAY OHIO', tagline:'Breakaway in the Midwest', location:'Columbus, OH', dates:'May 28–29, 2027', sortDate:'2027-05-28', endDate:'2027-05-29', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival'], desc:'The Ohio stop of the nationwide Breakaway tour, reported to be in Columbus. Venue and lineup TBA.', headliners:[], url:'https://www.breakawayfestival.com/festival/ohio-2027', featured:false, detailPage:null, cardTheme:null, region:'midwest', organizer:'Breakaway', lat:39.9612, lng:-82.9988, image:'/images/festivals/breakaway-ohio.webp', address:{ locality:'Columbus', region:'OH', country:'US' }, tickets:{ url:'https://www.breakawayfestival.com/festival/ohio-2027' } },
  { id:'breakaway-minnesota', name:'BREAKAWAY MINNESOTA', tagline:'Breakaway in the Twin Cities', location:'St. Paul, MN', dates:'Jun 25–26, 2027', sortDate:'2027-06-25', endDate:'2027-06-26', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival'], desc:'The Minnesota stop of the nationwide Breakaway tour, reported to be in St. Paul. Venue and lineup TBA.', headliners:[], url:'https://www.breakawayfestival.com/festival/minnesota-2027', featured:false, detailPage:null, cardTheme:null, region:'midwest', organizer:'Breakaway', lat:44.9537, lng:-93.09, image:'/images/festivals/breakaway-minnesota.webp', address:{ locality:'St. Paul', region:'MN', country:'US' }, tickets:{ url:'https://www.breakawayfestival.com/festival/minnesota-2027' } },
  { id:'breakaway-michigan', name:'BREAKAWAY MICHIGAN', tagline:'A New Market on the Breakaway Tour', location:'Grand Rapids, MI', dates:'Aug 13–14, 2027', sortDate:'2027-08-13', endDate:'2027-08-14', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival'], desc:'Michigan joins the nationwide Breakaway tour for 2027, reported to be in Grand Rapids. Venue and lineup TBA.', headliners:[], url:'https://www.breakawayfestival.com/festival/michigan-2027', featured:false, detailPage:null, cardTheme:null, region:'midwest', organizer:'Breakaway', lat:42.9634, lng:-85.6681, image:'/images/festivals/breakaway-michigan.webp', address:{ locality:'Grand Rapids', region:'MI', country:'US' }, tickets:{ url:'https://www.universe.com/events/breakaway-michigan-2027-tickets-T698X4' } },
  { id:'lost-in-dreams', name:'LOST IN DREAMS', tagline:'Insomniac in Downtown LA', location:'Los Angeles State Historic Park, Los Angeles CA', dates:'Jul 10–11, 2027', sortDate:'2027-07-10', endDate:'2027-07-11', days:2, age:'See official site', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival'], desc:'Insomniac\'s Lost In Dreams festival at Los Angeles State Historic Park. Lineup TBA.', headliners:[], url:'https://www.lostindreamsfestival.com/', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'Insomniac', lat:34.0687, lng:-118.229, image:'/images/festivals/lost-in-dreams.webp', tickets:{ url:'https://lostindreams.frontgatetickets.com/' } },
  { id:'camp-alderwild', name:'CAMP ALDERWILD', tagline:'Of The Trees in the Colorado Mountains', location:'Hummingbird Ranch, Rye CO', dates:'Aug 20–22, 2027', sortDate:'2027-08-20', endDate:'2027-08-22', days:3, age:'See official site', type:'regional', typeLabel:'Regional', genres:['Bass'], tags:['Festival','Camping'], desc:'Of The Trees\' camping festival, moving from Telluride to Hummingbird Ranch in Rye, Colorado and growing to three days for 2027. Lineup TBA.', headliners:[], url:'https://theticketing.co/widgets/e/campalderwild2027', featured:false, detailPage:null, cardTheme:null, region:'west', organizer:'Of The Trees', lat:37.9208, lng:-104.9211, image:'/images/festivals/camp-alderwild.webp', tickets:{ url:'https://theticketing.co/widgets/e/campalderwild2027' } },
  { id:'northern-invasion', name:'NORTHERN INVASION', tagline:'The Riddim Olympics', location:'MTELUS, Montreal, QC', dates:'Feb 12–13, 2027', sortDate:'2027-02-12', endDate:'2027-02-13', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['Riddim','Dubstep','Bass'], tags:['Festival','Bass','Dubstep','Riddim'], desc:'Alpha Squadron\'s two-night indoor riddim festival at MTELUS in downtown Montreal, billed as the Riddim Olympics. Road to Northern Invasion warm-up shows hit Hartford and Philadelphia in January.', headliners:[], url:'https://www.livenation.com/event/1ad7Z_83919Zd2e5/northern-invasion-2027-vendredi-et-samedi', featured:false, detailPage:null, cardTheme:null, region:'canada', organizer:'Alpha Squadron', lat:45.5106, lng:-73.5634, image:'/images/festivals/northern-invasion.webp', address:{ locality:'Montreal' }, tickets:{ url:'https://www.livenation.com/event/1ad7Z_83919Zd2e5/northern-invasion-2027-vendredi-et-samedi' } },
  { id:'the-grid', name:'THE GRID', tagline:'New Jersey\'s New Stadium Rave', location:'Sports Illustrated Stadium, Harrison, NJ', dates:'Jun 26–27, 2027', sortDate:'2027-06-26', endDate:'2027-06-27', days:2, age:'18+', type:'regional', typeLabel:'Regional', genres:['EDM'], tags:['Festival','East Coast'], desc:'A brand new two-day, multi-stage electronic festival on the grounds of Sports Illustrated Stadium in Harrison, just outside New York City. The production team includes David Hauss, who worked on the Crater Stage at Lost Lands.', headliners:[], url:'https://edmidentity.com/2026/11/24/the-grid-new-jersey-announcement/', featured:false, detailPage:null, cardTheme:null, region:'northeast', organizer:null, lat:40.7369, lng:-74.1503, image:'/images/festivals/the-grid.webp' },
  { id:'big-dub-festival', name:'BIG DUB FESTIVAL', tagline:'Bass Camping on a Pennsylvania Farm', location:'Four Quarters Farm, Artemas, PA', dates:'Jul 20–25, 2027', sortDate:'2027-07-20', endDate:'2027-07-25', days:6, age:'See official site', type:'regional', typeLabel:'Regional', genres:['Bass','Dubstep','DnB','House','Techno'], tags:['Festival','Camping','Bass','Dubstep','Drum & Bass','House','Techno','East Coast'], desc:'An independent camping festival at Four Quarters Farm near the Maryland line, with four stages of bass music, dubstep, drum and bass, house and techno, plus daily swim parties and a nightly drum circle.', headliners:[], url:'https://bigdubfestival.com/', featured:false, detailPage:null, cardTheme:null, region:'northeast', organizer:null, lat:39.7450, lng:-78.3688, image:'/images/festivals/big-dub-festival.webp', tickets:{ url:'https://theticketing.co/e/bigdub2027' } },
];

/* Smaller events for /events: club shows, NYE parties, boat parties, tour stops.
   Festivals are NOT listed here: the Events page adds every FESTIVALS entry itself.
   Only add real, announced events. No dates yet: leave startDate out ("Dates TBA").

   Copy this example, remove the comment markers and fill it in:

   {
     id:'artist-venue-2027-03-12',              // unique, kebab-case
     name:'EVENT NAME',
     startDate:'2027-03-12',                    // YYYY-MM-DD
     endDate:'2027-03-13',                      // optional, multi-day only
     venue:'Venue Name',
     city:'Orlando',
     state:'FL',                                // 2-letter US state or Canadian province
     artists:['Artist One','Artist Two'],       // optional
     ticketUrl:'https://example.com/tickets',
     infoUrl:'https://example.com/event',
     image:'images/events/event-name.webp',     // optional, square works best
     tags:['Club Show','Bass','Dubstep'],       // tag list: see CLAUDE.md
     organizer:'Promoter Name'                  // or null if unknown
   },
*/
const EVENTS = [
  {
    id:'unity-sphere-2027-02-12',
    image:'/images/events/unity-sphere-2027-02-12.webp',
    name:'UNITY AT SPHERE',
    startDate:'2027-02-12',
    endDate:'2027-02-13',
    venue:'Sphere',
    city:'Las Vegas',
    state:'NV',
    lat:36.1208, lng:-115.1617,
    artists:['ZHU','Alok','Maddix'],
    infoUrl:'https://www.fox5vegas.com/2026/12/01/unity-returns-sphere-super-bowl-weekend-with-zhu-alok-maddix/',
    tags:['Club Show'],
    organizer:'Insomniac'
  },
  /* East Coast riddim, dubstep and bass shows (checked Jan 1, 2027) */
  { id:'a-hundred-drums-medford-2027-01-08', image:'/images/events/a-hundred-drums-medford-2027-01-08.webp', name:'A HUNDRED DRUMS', startDate:'2027-01-08', venue:'19 Washington St', city:'Medford', state:'MA', lat:42.4182, lng:-71.1022, artists:['A Hundred Drums','Cowson','Shwackem\'','Acid Kat','Migzbr'], infoUrl:'https://edmtrain.com/boston-ma/a-hundred-drums-cowson-564534', tags:['Club Show','Bass','Boston','East Coast'], organizer:null },
  { id:'izzy-vadim-boston-2027-01-08', image:'/images/events/izzy-vadim-boston-2027-01-08.webp', name:'IZZY VADIM', startDate:'2027-01-08', venue:'Royale', city:'Boston', state:'MA', lat:42.3501, lng:-71.0658, artists:['Izzy Vadim'], ticketUrl:'https://dice.fm/event/nyv7ql-izzy-vadim-8th-jan-royale-boston-boston-tickets', infoUrl:'https://edmtrain.com/boston-ma/izzy-vadim-562133', tags:['Club Show','Dubstep','Riddim','Boston','East Coast'], organizer:null },
  { id:'road-to-northern-invasion-hartford-2027-01-08', image:'/images/events/road-to-northern-invasion-hartford-2027-01-08.webp', name:'ROAD TO NORTHERN INVASION: INAKTIV', startDate:'2027-01-08', venue:'Arch Street Tavern', city:'Hartford', state:'CT', lat:41.7618, lng:-72.6709, artists:['INAKTIV'], infoUrl:'https://edmtrain.com/connecticut/road-to-northern-invasion-inaktiv-551450', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'road-to-northern-invasion-philadelphia-2027-01-15', image:'/images/events/road-to-northern-invasion-philadelphia-2027-01-15.webp', name:'ROAD TO NORTHERN INVASION 2027', startDate:'2027-01-15', venue:'Warehouse on Watts', city:'Philadelphia', state:'PA', lat:39.9707, lng:-75.1585, artists:['Izzy Vadim','HEXX','DJ AP b2b TSUN','KLAP b2b SpecialK','OWCH! b2b Ruck'], infoUrl:'https://edmtrain.com/philadelphia-pa/road-to-northern-invasion-2027-izzy-vadim-556160', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'dion-timmer-philadelphia-2027-01-16', image:'/images/events/dion-timmer-philadelphia-2027-01-16.webp', name:'DION TIMMER', startDate:'2027-01-16', venue:'The Ave Live', city:'Philadelphia', state:'PA', artists:['Dion Timmer'], infoUrl:'https://edmtrain.com/philadelphia-pa/dion-timmer-517449', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'heyz-brooklyn-2027-01-16', image:'/images/events/heyz-brooklyn-2027-01-16.webp', name:'HEYZ', startDate:'2027-01-16', venue:'SILO Brooklyn', city:'Brooklyn', state:'NY', lat:40.7105, lng:-73.9229, artists:['HEYZ','Ozztin'], infoUrl:'https://edmtrain.com/new-york-city-ny/heyz-ozztin-535698', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'nightshift-dungeon-sessions-cambridge-2027-01-16', image:'/images/events/nightshift-dungeon-sessions-cambridge-2027-01-16.webp', name:'NIGHTSHIFT: DUNGEON SESSIONS', startDate:'2027-01-16', venue:'Middle East (Corner/Bakery)', city:'Cambridge', state:'MA', lat:42.3638, lng:-71.1014, artists:['Rhythmahtic','Symbiosa','RVNSKLL','SOURCE'], infoUrl:'https://edmtrain.com/boston-ma/nightshift-dungeon-sessions-rhythmahtic-560002', tags:['Club Show','Dubstep','Boston','East Coast'], organizer:null },
  { id:'barely-alive-baltimore-2027-01-22', image:'/images/events/barely-alive-baltimore-2027-01-22.webp', name:'BARELY ALIVE: RECONNECT TOUR', startDate:'2027-01-22', venue:'Mosaic Nightclub', city:'Baltimore', state:'MD', lat:39.2897, lng:-76.6073, artists:['BARELY ALIVE'], ticketUrl:'https://wl.eventim.us/event/barely-alive-reconnect-tour-baltimore/710817', infoUrl:'https://laylo.com/barelyalive/m/UlfzSV', tags:['Club Show','Tour','Dubstep','Riddim','East Coast'], organizer:'Steez Promo' },
  { id:'dion-timmer-brooklyn-2027-01-22', image:'/images/events/dion-timmer-brooklyn-2027-01-22.webp', name:'DION TIMMER', startDate:'2027-01-22', venue:'The Meadows', city:'Brooklyn', state:'NY', lat:40.7109, lng:-73.9366, artists:['Dion Timmer','Otsukare','Coszmos'], infoUrl:'https://edmtrain.com/new-york-city-ny/dion-timmer-otsukare-543796', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'boogie-t-washington-2027-01-23', image:'/images/events/boogie-t-washington-2027-01-23.webp', name:'BASSRUSH: BOOGIE T', startDate:'2027-01-23', venue:'Echostage', city:'Washington', state:'DC', lat:38.9199, lng:-76.9724, artists:['Boogie T','Lumasi','SHOSH'], ticketUrl:'https://www.ticketmaster.com/event/1500656702B9F57F', infoUrl:'https://edmtrain.com/washington-dc/boogie-t-lumasi-551284', tags:['Club Show','Bass','Dubstep','Riddim','East Coast'], organizer:'Bassrush' },
  { id:'codd-dubz-columbia-2027-01-23', image:'/images/events/codd-dubz-columbia-2027-01-23.webp', name:'CODD DUBZ', startDate:'2027-01-23', venue:'Reckless Shepherd Brewing Co.', city:'Columbia', state:'MD', artists:['Codd Dubz','Finnuh'], ticketUrl:'https://theticketing.co/e/codd-dubz', infoUrl:'https://19hz.info/eventlisting_DC.php', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'buku-medford-2027-01-29', image:'/images/events/buku-medford-2027-01-29.webp', name:'BUKU', startDate:'2027-01-29', venue:'19 Washington St', city:'Medford', state:'MA', lat:42.4182, lng:-71.1022, artists:['Buku'], infoUrl:'https://edmtrain.com/boston-ma/buku-552585', tags:['Club Show','Dubstep','Boston','East Coast'], organizer:null },
  { id:'zingara-philadelphia-2027-01-29', image:'/images/events/zingara-philadelphia-2027-01-29.webp', name:'ZINGARA', startDate:'2027-01-29', venue:'The Ave Live', city:'Philadelphia', state:'PA', artists:['Zingara','Gardella','Hexxa'], infoUrl:'https://edmtrain.com/philadelphia-pa/zingara-gardella-548008', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'ydg-boston-2027-01-30', image:'/images/events/ydg-boston-2027-01-30.webp', name:'YDG: LUCID DREAMS TOUR', startDate:'2027-01-30', venue:'Big Night Live', city:'Boston', state:'MA', lat:42.3659, lng:-71.0614, artists:['YDG','Jaenga'], ticketUrl:'https://www.ticketmaster.com/event/01006565DB9F474B', infoUrl:'https://edmtrain.com/boston-ma/ydg-jaenga-551707', tags:['Club Show','Tour','Dubstep','Riddim','Boston','East Coast'], organizer:null },
  { id:'cyclops-philadelphia-2027-02-05', image:'/images/events/cyclops-philadelphia-2027-02-05.webp', name:'CYCLOPS', startDate:'2027-02-05', venue:'Otherworld Philly', city:'Philadelphia', state:'PA', lat:40.0775, lng:-75.025, artists:['CYCLOPS'], infoUrl:'https://edmtrain.com/philadelphia-pa/cyclops-544983', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'liquid-stranger-washington-2027-02-05', image:'/images/events/liquid-stranger-washington-2027-02-05.webp', name:'LIQUID STRANGER: ELECTRIC HELIX TOUR', startDate:'2027-02-05', venue:'Echostage', city:'Washington', state:'DC', lat:38.9199, lng:-76.9724, artists:['Liquid Stranger','Sully','TWOPERCENT','CHOZEN'], ticketUrl:'https://www.ticketmaster.com/event/15006562B12C595A', infoUrl:'https://edmtrain.com/washington-dc/liquid-stranger-sully-us-549628', tags:['Club Show','Tour','Bass','Dubstep','East Coast'], organizer:null },
  { id:'cyclops-brooklyn-2027-02-06', image:'/images/events/cyclops-brooklyn-2027-02-06.webp', name:'CYCLOPS', startDate:'2027-02-06', venue:'SILO Brooklyn', city:'Brooklyn', state:'NY', lat:40.7105, lng:-73.9229, artists:['CYCLOPS'], infoUrl:'https://edmtrain.com/new-york-city-ny/cyclops-544984', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'liquid-stranger-philadelphia-2027-02-06', image:'/images/events/liquid-stranger-philadelphia-2027-02-06.webp', name:'LIQUID STRANGER: ELECTRIC HELIX TOUR', startDate:'2027-02-06', venue:'The Fillmore Philadelphia', city:'Philadelphia', state:'PA', lat:39.9655, lng:-75.1349, artists:['Liquid Stranger','Sully','CHOZEN','TWOPERCENT'], infoUrl:'https://edmtrain.com/philadelphia-pa/liquid-stranger-sully-us-549630', tags:['Club Show','Tour','Bass','Dubstep','East Coast'], organizer:null },
  { id:'liquid-stranger-boston-2027-02-12', image:'/images/events/liquid-stranger-boston-2027-02-12.webp', name:'LIQUID STRANGER: ELECTRIC HELIX TOUR', startDate:'2027-02-12', venue:'Royale', city:'Boston', state:'MA', lat:42.3501, lng:-71.0658, artists:['Liquid Stranger','Sully','TWOPERCENT','CHOZEN'], infoUrl:'https://edmtrain.com/boston-ma/liquid-stranger-sully-us-549629', tags:['Club Show','Tour','Bass','Dubstep','Boston','East Coast'], organizer:null },
  { id:'dmvu-hartford-2027-02-13', image:'/images/events/dmvu-hartford-2027-02-13.webp', name:'DMVU', startDate:'2027-02-13', venue:'Arch Street Tavern', city:'Hartford', state:'CT', lat:41.7618, lng:-72.6709, artists:['DMVU'], infoUrl:'https://edmtrain.com/connecticut/dmvu-560791', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'effin-brooklyn-2027-02-13', image:'/images/events/effin-brooklyn-2027-02-13.webp', name:'EFFIN', startDate:'2027-02-13', venue:'Brooklyn Steel', city:'Brooklyn', state:'NY', lat:40.7194, lng:-73.9387, artists:['Effin','Nikita the Wicked','AYCH'], infoUrl:'https://edmtrain.com/new-york-city-ny/effin-nikita-the-wicked-546309', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'liquid-stranger-brooklyn-2027-02-13', image:'/images/events/liquid-stranger-brooklyn-2027-02-13.webp', name:'LIQUID STRANGER: ELECTRIC HELIX TOUR', startDate:'2027-02-13', venue:'Brooklyn Paramount', city:'Brooklyn', state:'NY', lat:40.6902, lng:-73.9812, artists:['Liquid Stranger','Sully','TWOPERCENT','CHOZEN'], infoUrl:'https://edmtrain.com/new-york-city-ny/liquid-stranger-sully-us-549636', tags:['Club Show','Tour','Bass','Dubstep','East Coast'], organizer:null },
  { id:'alleycvt-philadelphia-2027-02-18', image:'/images/events/alleycvt-philadelphia-2027-02-18.webp', name:'ALLEYCVT: BEGINNING OF FOREVER TOUR', startDate:'2027-02-18', venue:'The Fillmore Philadelphia', city:'Philadelphia', state:'PA', lat:39.9655, lng:-75.1349, artists:['ALLEYCVT','Kompany','MACHAKI'], infoUrl:'https://edmtrain.com/philadelphia-pa/alleycvt-kompany-544257', tags:['Club Show','Tour','Bass','Dubstep','East Coast'], organizer:null },
  { id:'effin-philadelphia-2027-02-18', image:'/images/events/effin-philadelphia-2027-02-18.webp', name:'EFFIN', startDate:'2027-02-18', venue:'Brooklyn Bowl Philadelphia', city:'Philadelphia', state:'PA', lat:39.9652, lng:-75.1349, artists:['Effin','Nikita the Wicked','AYCH'], infoUrl:'https://edmtrain.com/philadelphia-pa/effin-nikita-the-wicked-546310', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'gravedgr-boston-2027-02-18', image:'/images/events/gravedgr-boston-2027-02-18.webp', name:'GRAVEDGR', startDate:'2027-02-18', venue:'The Grand Boston', city:'Boston', state:'MA', lat:42.3531, lng:-71.0475, artists:['GRAVEDGR'], ticketUrl:'https://www.ticketmaster.com/event/0100655BD5612A9F', infoUrl:'https://edmtrain.com/boston-ma/gravedgr-550053', tags:['Club Show','Dubstep','Boston','East Coast'], organizer:null },
  { id:'alleycvt-washington-2027-02-19', image:'/images/events/alleycvt-washington-2027-02-19.webp', name:'ALLEYCVT: BEGINNING OF FOREVER TOUR', startDate:'2027-02-19', venue:'Echostage', city:'Washington', state:'DC', lat:38.9199, lng:-76.9724, artists:['ALLEYCVT','Kompany','MACHAKI'], ticketUrl:'https://www.ticketmaster.com/event/15006546AC3666F7', infoUrl:'https://edmtrain.com/washington-dc/alleycvt-kompany-544260', tags:['Club Show','Tour','Bass','Dubstep','East Coast'], organizer:'Bassrush' },
  { id:'alleycvt-new-york-2027-02-20', image:'/images/events/alleycvt-new-york-2027-02-20.webp', name:'ALLEYCVT: BEGINNING OF FOREVER TOUR', startDate:'2027-02-20', endDate:'2027-02-21', venue:'Terminal 5', city:'New York', state:'NY', lat:40.7697, lng:-73.9927, artists:['ALLEYCVT','Kompany','MACHAKI'], infoUrl:'https://edmtrain.com/new-york-city-ny/alleycvt-kompany-544261', tags:['Club Show','Tour','Bass','Dubstep','East Coast'], organizer:null },
  { id:'barely-alive-philadelphia-2027-02-26', image:'/images/events/barely-alive-philadelphia-2027-02-26.webp', name:'BARELY ALIVE: RECONNECT TOUR', startDate:'2027-02-26', venue:'The Ave Live', city:'Philadelphia', state:'PA', artists:['BARELY ALIVE'], infoUrl:'https://edmtrain.com/philadelphia-pa/barely-alive-554623', tags:['Club Show','Tour','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'ydg-brooklyn-2027-02-26', image:'/images/events/ydg-brooklyn-2027-02-26.webp', name:'YDG: TWO NIGHTS AT SILO', startDate:'2027-02-26', endDate:'2027-02-27', venue:'SILO Brooklyn', city:'Brooklyn', state:'NY', lat:40.7105, lng:-73.9229, artists:['YDG','Warlord','Zen Selekta'], infoUrl:'https://edmtrain.com/new-york-city-ny/ydg-warlord-551720', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'layz-samplifire-brooklyn-2027-02-27', image:'/images/events/layz-samplifire-brooklyn-2027-02-27.webp', name:'LAYZ + SAMPLIFIRE', startDate:'2027-02-27', venue:'Brooklyn Monarch', city:'Brooklyn', state:'NY', lat:40.7109, lng:-73.9362, artists:['LAYZ','Samplifire','MVRDA'], infoUrl:'https://edmtrain.com/new-york-city-ny/layz-samplifire-546773', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'sippy-brooklyn-2027-02-27', image:'/images/events/sippy-brooklyn-2027-02-27.webp', name:'SIPPY', startDate:'2027-02-27', venue:'The Woodshop', city:'Brooklyn', state:'NY', artists:['SIPPY'], infoUrl:'https://edmtrain.com/new-york-city-ny/sippy-546353', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'level-up-boston-2027-03-04', image:'/images/events/level-up-boston-2027-03-04.webp', name:'LEVEL UP: THE RITUAL TOUR', startDate:'2027-03-04', venue:'Big Night Live', city:'Boston', state:'MA', lat:42.3659, lng:-71.0614, artists:['LEVEL UP','Costa','St. Mary','Tazu'], ticketUrl:'https://www.ticketmaster.com/event/0100653D9C318234', infoUrl:'https://edmtrain.com/boston-ma/the-ritual-tour-level-up-546388', tags:['Club Show','Tour','Bass','Dubstep','Riddim','Boston','East Coast'], organizer:null },
  { id:'jkyl-hyde-boston-2027-03-05', image:'/images/events/jkyl-hyde-boston-2027-03-05.webp', name:'JKYL & HYDE', startDate:'2027-03-05', venue:'Royale', city:'Boston', state:'MA', lat:42.3501, lng:-71.0658, artists:['Jkyl & Hyde','Saka'], infoUrl:'https://edmtrain.com/boston-ma/jkyl-and-hyde-saka-554653', tags:['Club Show','Dubstep','Riddim','Boston','East Coast'], organizer:null },
  { id:'level-up-brooklyn-2027-03-05', image:'/images/events/level-up-brooklyn-2027-03-05.webp', name:'LEVEL UP: THE RITUAL TOUR', startDate:'2027-03-05', venue:'Brooklyn Paramount', city:'Brooklyn', state:'NY', lat:40.6902, lng:-73.9812, artists:['LEVEL UP','Modal Nodes','Tazu'], infoUrl:'https://edmtrain.com/new-york-city-ny/the-ritual-tour-level-up-542207', tags:['Club Show','Tour','Bass','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'sullivan-king-boston-2027-03-05', image:'/images/events/sullivan-king-boston-2027-03-05.webp', name:'SULLIVAN KING: ANTHEMS OF THE AFTERLIFE TOUR', startDate:'2027-03-05', venue:'Roadrunner', city:'Boston', state:'MA', lat:42.3566, lng:-71.1439, artists:['Sullivan King','TYNAN','Benda'], ticketUrl:'https://www.axs.com/events/1695070/sullivan-king-tickets', infoUrl:'https://edmtrain.com/boston-ma/sullivan-king-tynan-552592', tags:['Club Show','Tour','Dubstep','Boston','East Coast'], organizer:null },
  { id:'the-resistance-boston-2027-03-05', image:'/images/events/the-resistance-boston-2027-03-05.webp', name:'THE RESISTANCE', startDate:'2027-03-05', venue:'The Grand Boston', city:'Boston', state:'MA', lat:42.3531, lng:-71.0475, artists:['The Resistance'], infoUrl:'https://edmtrain.com/boston-ma/the-resistance-554616', tags:['Club Show','Dubstep','Riddim','Boston','East Coast'], organizer:null },
  { id:'cuffing-season-somerville-2027-03-06', image:'/images/events/cuffing-season-somerville-2027-03-06.webp', name:'CUFFING SEASON', startDate:'2027-03-06', venue:'Warehouse XI', city:'Somerville', state:'MA', lat:42.3801, lng:-71.0945, artists:['Hick3y','ZEI','Allwack','Between','frictus'], infoUrl:'https://edmtrain.com/boston-ma/cuffing-season-presented-by-bass-oasis-hick3y-561144', tags:['Club Show','Bass','Dubstep','Boston','East Coast'], organizer:'Bass Oasis' },
  { id:'level-up-washington-2027-03-06', image:'/images/events/level-up-washington-2027-03-06.webp', name:'LEVEL UP: THE RITUAL TOUR', startDate:'2027-03-06', venue:'Echostage', city:'Washington', state:'DC', lat:38.9199, lng:-76.9724, artists:['LEVEL UP','Modal Nodes','Z3LLA','Tazu'], ticketUrl:'https://www.ticketmaster.com/event/1500654198947006', infoUrl:'https://edmtrain.com/washington-dc/the-ritual-tour-level-up-542208', tags:['Club Show','Tour','Bass','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'space-laces-philadelphia-2027-03-12', image:'/images/events/space-laces-philadelphia-2027-03-12.webp', name:'SPACE LACES', startDate:'2027-03-12', venue:'The Ave Live', city:'Philadelphia', state:'PA', artists:['Space Laces'], infoUrl:'https://edmtrain.com/philadelphia-pa/space-laces-553768', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'zingara-brooklyn-2027-03-12', image:'/images/events/zingara-brooklyn-2027-03-12.webp', name:'ZINGARA', startDate:'2027-03-12', venue:'Brooklyn Steel', city:'Brooklyn', state:'NY', lat:40.7194, lng:-73.9387, artists:['Zingara','Gardella','Bella Renee','Lowkee'], infoUrl:'https://edmtrain.com/new-york-city-ny/zingara-gardella-547819', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'zingara-boston-2027-03-13', image:'/images/events/zingara-boston-2027-03-13.webp', name:'ZINGARA', startDate:'2027-03-13', venue:'Roadrunner', city:'Boston', state:'MA', lat:42.3566, lng:-71.1439, artists:['Zingara','Hairitage','Gardella','Bella Renee'], ticketUrl:'https://www.axs.com/events/1640657', infoUrl:'https://edmtrain.com/boston-ma/zingara-hairitage-547798', tags:['Club Show','Bass','Dubstep','Boston','East Coast'], organizer:null },
  { id:'boogie-t-brooklyn-2027-03-19', image:'/images/events/boogie-t-brooklyn-2027-03-19.webp', name:'BOOGIE T', startDate:'2027-03-19', venue:'SILO Brooklyn', city:'Brooklyn', state:'NY', lat:40.7105, lng:-73.9229, artists:['Boogie T','Flozone','Pretty Sweet'], infoUrl:'https://edmtrain.com/new-york-city-ny/boogie-t-flozone-551513', tags:['Club Show','Bass','Dubstep','East Coast'], organizer:null },
  { id:'lsdream-boston-2027-03-20', image:'/images/events/lsdream-boston-2027-03-20.webp', name:'LSDREAM', startDate:'2027-03-20', venue:'Roadrunner', city:'Boston', state:'MA', lat:42.3566, lng:-71.1439, artists:['LSDREAM','Vincent Antone','Moceans'], ticketUrl:'https://www.axs.com/events/1686634', infoUrl:'https://edmtrain.com/boston-ma/lsdream-vincent-antone-550085', tags:['Club Show','Bass','Dubstep','Boston','East Coast'], organizer:null },
  { id:'ydg-philadelphia-2027-04-02', image:'/images/events/ydg-philadelphia-2027-04-02.webp', name:'YDG', startDate:'2027-04-02', venue:'The Ave Live', city:'Philadelphia', state:'PA', artists:['YDG','OG Nixin','Wolfie'], infoUrl:'https://edmtrain.com/philadelphia-pa/ydg-og-nixin-551736', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'cyclops-boston-2027-04-03', image:'/images/events/cyclops-boston-2027-04-03.webp', name:'CYCLOPS', startDate:'2027-04-03', venue:'Royale', city:'Boston', state:'MA', lat:42.3501, lng:-71.0658, artists:['CYCLOPS','Paper Skies'], infoUrl:'https://edmtrain.com/boston-ma/cyclops-paper-skies-548638', tags:['Club Show','Dubstep','Riddim','Boston','East Coast'], organizer:null },
  { id:'sanzu-7l-philadelphia-2027-04-03', image:'/images/events/sanzu-7l-philadelphia-2027-04-03.webp', name:'SANZU B2B 7L', startDate:'2027-04-03', venue:'Warehouse on Watts', city:'Philadelphia', state:'PA', lat:39.9707, lng:-75.1585, artists:['Sanzu b2b 7L','BLVCKHOUND b2b Khold','Dubl DeeZ'], infoUrl:'https://edmtrain.com/philadelphia-pa/sanzu-7l-561591', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'infekt-riddimnyc-brooklyn-2027-05-01', image:'/images/events/infekt-riddimnyc-brooklyn-2027-05-01.webp', name:'INFEKT + CODD DUBZ B2B ROI*', startDate:'2027-05-01', venue:'Brooklyn Monarch', city:'Brooklyn', state:'NY', lat:40.7109, lng:-73.9362, artists:['INFEKT','Codd Dubz b2b roi*','Spass b2b Saigga','RiddimNYC'], infoUrl:'https://edmtrain.com/new-york-city-ny/infekt-codd-dubz-559666', tags:['Club Show','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'ravenscoon-boston-2027-05-07', image:'/images/events/ravenscoon-boston-2027-05-07.webp', name:'RAVENSCOON', startDate:'2027-05-07', venue:'Royale', city:'Boston', state:'MA', lat:42.3501, lng:-71.0658, artists:['Ravenscoon','Artifakts'], ticketUrl:'https://www.axs.com/events/1736957/ravenscoon-tickets', infoUrl:'https://edmtrain.com/boston-ma/ravenscoon-artifakts-561008', tags:['Club Show','Bass','Dubstep','Boston','East Coast'], organizer:null },
  { id:'ravenscoon-xaebor-philadelphia-2027-05-08', image:'/images/events/ravenscoon-xaebor-philadelphia-2027-05-08.webp', name:'RAVENSCOON + XAEBOR', startDate:'2027-05-08', venue:'Otherworld Philly', city:'Philadelphia', state:'PA', lat:40.0775, lng:-75.025, artists:['Ravenscoon','XaeboR','Zouth'], infoUrl:'https://edmtrain.com/philadelphia-pa/ravenscoon-xaebor-561009', tags:['Club Show','Bass','Dubstep','Riddim','East Coast'], organizer:null },
  { id:'bassurgence-cambridge-2027-05-22', image:'/images/events/bassurgence-cambridge-2027-05-22.webp', name:'BASS COLLECTIVE PRESENTS: BASSURGENCE', startDate:'2027-05-22', venue:'Sonia', city:'Cambridge', state:'MA', lat:42.3636, lng:-71.1016, artists:['Bassurgence','Migzbr','Dave The Wave','Boka'], infoUrl:'https://edmtrain.com/boston-ma/bass-collective-presents-bassurgence-bassurgence-563369', tags:['Club Show','Bass','Dubstep','Boston','East Coast'], organizer:'Bass Collective' },
];
window.PLURGASM_DATA.events = EVENTS;

/* ── ARTISTS — profile pages at /artist?id=… (rendered by renderArtist in main.js) ──
   Tour date rows: date/endDate are YYYY-MM-DD strings (sorting + past-date checks);
   dateLabel is the display string. festivalId links a row to PLURGASM_DATA.festivals
   so the artist page can cross-link to our festival page. */
const ARTISTS = [
  {
    id: 'slander',
    name: 'SLANDER',
    tagline: 'Heaven Sounds Like This',
    genres: ['Melodic Bass','Dubstep','Heaven Trap'],
    desc: 'The LA duo of Derek Andersen and Scott Land, pioneers of melodic bass and the heaven trap sound. Known for emotional drops, massive collabs, and one of the most devoted fanbases in bass music.',
    image: null,
    officialUrl: 'https://slanderofficial.com',
    tourUrl: 'https://slanderofficial.com/pages/slander-tour-dates',
    socials: {
      instagram: 'https://www.instagram.com/slanderofficial/',
      twitter: 'https://twitter.com/SlanderOfficial',
      youtube: 'https://www.youtube.com/channel/UC_D7aoxoyj5drj_1PKQNyMw',
      facebook: 'https://www.facebook.com/slanderofficial/'
    },
    featured: true,
    toursLastVerified: '2026-07-16',
    /* Highlights — notable past sets worth linking out to. Optional per artist.
       festivalId cross-links to PLURGASM_DATA.festivals exactly like a tour row. */
    highlights: [
      {
        title: 'Excision B2B SLANDER — Bass Canyon 2026',
        blurb: "Bass Canyon 2026 at the Gorge — SLANDER went back to back with Excision at his own festival on August 16. The full set is online in one piece.",
        festivalId: 'bass-canyon',
        linkUrl: 'https://www.youtube.com/watch?v=unkwxvBWQFo',
        linkLabel: 'Watch the full set'
      }
    ],
    tourDates: [
      { date:'2026-07-24', endDate:null, dateLabel:'Jul 24, 2026', venue:'Treefort Music Hall', city:'Boise, ID', note:null, festivalId:null, ticketUrl:'https://link.seated.com/d01f9af7-0a72-4ba3-a0db-f4d45e558aac' },
      { date:'2026-07-25', endDate:null, dateLabel:'Jul 25, 2026', venue:'Encore Beach Club', city:'Las Vegas, NV', note:null, festivalId:null, ticketUrl:'https://link.seated.com/8752a6d0-3392-403b-9360-1c9f0b26f946' },
      { date:'2026-07-31', endDate:'2026-08-02', dateLabel:'Jul 31 - Aug 2, 2026', venue:'Veld Festival', city:'Toronto, ON', note:null, festivalId:null, ticketUrl:'https://link.seated.com/ce6bd656-d733-454c-95ed-1be26147e92a' },
      { date:'2026-07-31', endDate:null, dateLabel:'Jul 31, 2026', venue:'Echostage', city:'Washington, DC', note:null, festivalId:null, ticketUrl:'https://link.seated.com/04d80a6b-7d20-4916-8018-65808e3c1b5e' },
      { date:'2026-08-01', endDate:null, dateLabel:'Aug 1, 2026', venue:'Echostage', city:'Washington, DC', note:null, festivalId:null, ticketUrl:'https://link.seated.com/2159a87a-b682-477c-b603-a5a7f0650e9b' },
      { date:'2026-08-07', endDate:null, dateLabel:'Aug 7, 2026', venue:'The Armory', city:'Minneapolis, MN', note:null, festivalId:null, ticketUrl:'https://link.seated.com/e2246f01-0809-439e-8a8d-748667d515d7' },
      { date:'2026-08-08', endDate:null, dateLabel:'Aug 8, 2026', venue:'The Armory', city:'Minneapolis, MN', note:null, festivalId:null, ticketUrl:'https://link.seated.com/2dcd6f7f-1a99-4089-b821-b95e0dc1600a' },
      { date:'2026-08-16', endDate:null, dateLabel:'Aug 16, 2026', venue:'The Gorge Amphitheatre', city:'George, WA', note:'Bass Canyon — SLANDER B2B Excision', festivalId:'bass-canyon', ticketUrl:'https://link.seated.com/5eb02a4c-8af2-45b7-8a11-7e239df251f1' },
      // Resolved Aug 2026: SLANDER's tour page listed this at "Northerly Island", but North
      // Coast has been at SeatGeek Stadium, Bridgeview IL since 2021 (Northerly Island was the
      // 2019 venue) — confirmed on northcoastfestival.com. Our festival record is correct and
      // the artist page renders it; the tour page is stale.
      { date:'2026-09-06', endDate:null, dateLabel:'Sep 6, 2026', venue:'North Coast Festival', city:'Chicago, IL', note:'SLANDER B2B ILLENIUM', festivalId:'north-coast-music-festival', ticketUrl:'https://link.seated.com/5cfc1feb-5e4d-434b-979b-9297968bd849' },
      { date:'2026-09-11', endDate:null, dateLabel:'Sep 11, 2026', venue:'Global Dance Festival', city:'Denver, CO', note:null, festivalId:null, ticketUrl:'https://link.seated.com/3ab08b15-a665-4e5c-98c3-1b9fb51ca0d5' },
      { date:'2026-09-12', endDate:null, dateLabel:'Sep 12, 2026', venue:'Skydeck at Assembly Food Hall', city:'Nashville, TN', note:null, festivalId:null, ticketUrl:'https://link.seated.com/bd3847b8-5b48-4596-8b4c-1da52c84dc06' },
      { date:'2026-09-18', endDate:'2026-09-20', dateLabel:'Sep 18-20, 2026', venue:'Lost Lands Music Festival', city:'Thornville, OH', note:null, festivalId:'lost-lands', ticketUrl:'https://link.seated.com/df6d01a0-ae51-40e8-b4a1-a7c32eac3e85' },
      { date:'2026-10-31', endDate:null, dateLabel:'Oct 31, 2026', venue:'Freaky Deaky', city:'Austin, TX', note:null, festivalId:null, ticketUrl:'https://link.seated.com/ade75041-7ed4-4443-a8bd-2b22ac533e7b' },
      { date:'2026-11-06', endDate:'2026-11-08', dateLabel:'Nov 6-8, 2026', venue:'Tinker Field', city:'Orlando, FL', note:'EDC Orlando', festivalId:'edc-orlando', ticketUrl:'https://link.seated.com/ac04020a-d49e-43f1-8d11-abd51e734544' },
      { date:'2026-11-27', endDate:null, dateLabel:'Nov 27, 2026', venue:'San Jose Convention Center', city:'San Jose, CA', note:'SLANDER B2B Seven Lions', festivalId:null, ticketUrl:'https://link.seated.com/49f64be0-a92f-4ff0-8f71-525ef8bb921a' },
    ]
  },
];

const CATEGORIES = [
  { id:'fem-clothing',  label:'Fem Clothing',   icon:'images/categories/icon-fem-clothing.webp' },
  { id:'male-clothing', label:'Male Clothing',   icon:'images/categories/icon-male-clothing.webp' },
  { id:'shoes',         label:'Shoes',           icon:'images/categories/icon-shoes.webp' },
  { id:'light-up-shoes', label:'Light-Up Shoes', icon:'images/categories/icon-lightsandtoys.webp', parent:'shoes' },
  { id:'accessories',   label:'Accessories',     icon:'images/categories/icon-accessories.webp' },
  { id:'kandi',         label:'Kandi',           icon:'images/categories/icon-kandi.webp' },
  { id:'jerseys',       label:'Jerseys & Merch', icon:'images/categories/icon-jerseymerch.webp' },
  { id:'events',        label:'Events',          icon:'images/categories/icon-events.webp' },
  { id:'supplements',   label:'Supplements',     icon:'images/categories/icon-supplements.webp', comingSoon:true },
  { id:'gear',          label:'Gear & Audio',    icon:'images/categories/icon-headphones.webp', comingSoon:true },
  { id:'lights',        label:'Lights & Toys',   icon:'images/categories/icon-lightsandtoys.webp', comingSoon:true },
  { id:'wellness',      label:'Wellness',        icon:'images/categories/icon-wellness.webp', comingSoon:true },
];

const BRANDS = [
  // ── FEM CLOTHING ──
  { id:'iheartraves', name:'iHEARTRAVES', badge:'IHR', cat:'fem-clothing', badgeCls:'b-cyan', priceCls:'price-budget',  price:'$',       ship:'~1 week',         loc:'California',     style:'All types, artist collabs',        tags:['fem','bodysuits','sets','spandex','bikini','rts'],                   desc:'One of the biggest US rave clothing retailers. Wide selection across all types.', note:'No returns, store credit only. Sometimes quality issues but will replace items.', ig:'@iheartRaves', url:'https://iheartRaves.com', logo:'images/brands/iheartraves.webp', featured:false, sortOrder:0 },
  { id:'freedom-rave-wear', name:'FREEDOM RAVE WEAR', badge:'FRW', cat:'fem-clothing', badgeCls:'b-pink', priceCls:'price-mid', price:'$–$$',   ship:'~1 week',         loc:'California',     style:'All types, spandex, bikini, mens',  tags:['fem','male','bodysuits','sets','spandex','bikini','tops','rts'],          desc:'Fan-favourite for quality spandex rave wear. Stocks fem sets AND mens shirts and tank tops.', note:'Highly rated across community feedback.', ig:'@freedomravewear', url:'https://freedomravewear.com', logo:'images/brands/freedom-rave-wear.webp', featured:true, sortOrder:0 },
  { id:'rage-kage', name:'RAGE KAGE', badge:'RK', cat:'fem-clothing', badgeCls:'b-cyan', priceCls:'price-budget',      price:'$',       ship:'1 wk / MTO 3 wks',loc:'California',     style:'Sequin, short sets, babydoll',      tags:['fem','sequin','babydoll','sets','bodysuits','rts','mto'],                 desc:'True to size with long-torso friendly bodysuits. Fan-loved for affordable sequin and babydoll looks.', note:'Long torso friendly. True to size.', ig:'@ragekage', url:'#', featured:false, sortOrder:0 },
  { id:'festyboo', name:'FESTYBOO', badge:'FBU', cat:'fem-clothing', badgeCls:'b-pink', priceCls:'price-mid',         price:'$–$$',    ship:'Pinned on site',  loc:'Florida',        style:'RTS & MTO: you pick style/color',  tags:['fem','sets','mto','rts','customizable'],                                 desc:'You pick the style and color. Highly customizable RTS and MTO sets.', note:'Check pinned post for current shipping timeline.', ig:'@festyboo', url:'#', featured:false, sortOrder:0 },
  { id:'vanishing-fae', name:'VANISHING FAE', badge:'VF', cat:'fem-clothing', badgeCls:'b-purple', priceCls:'price-luxury', price:'$$$–$$$$',ship:'1–4 weeks',       loc:'California',     style:'Fae, babydoll, sequin sets',        tags:['fem','fae','babydoll','sequin','fairy','sparkly','luxury'],               desc:'High-end, intricate fae and babydoll aesthetics. Community luxury pick.', note:'Check if set is lined. Sequins can itch for some wearers.', ig:'@vanishingfae', url:'#', featured:false, sortOrder:0 },
  { id:'enchantress-collection', name:'ENCHANTRESS COLLECTION', badge:'TEC', cat:'fem-clothing', badgeCls:'b-green', priceCls:'price-mid', price:'$–$$', ship:'1–2 weeks',   loc:'Georgia',        style:'Rompers, pants, dresses, shorts',   tags:['fem','rompers','dresses','pants','shorts','trippy','colorful','rts','sets'],      desc:'Lots of positive community feedback! Colorful trippy pieces at a great price-to-quality ratio.', note:'Lots of positive feedback from the rave community!', ig:'@theenchantresscollection', url:'#', featured:false, sortOrder:0 },
  { id:'neo4ic', name:'NEO4IC', badge:'N4C', cat:'fem-clothing', badgeCls:'b-cyan', priceCls:'price-mid',            price:'$–$$',    ship:'1–2 weeks',       loc:'California',     style:'Techwear, leggings, bodysuits',      tags:['fem','male','techwear','cyberpunk','leggings','bodysuits','techrave'],     desc:'Tech rave and cyberpunk aesthetic. Carries both fem and male styles.', note:'Leggings run small, so size up 1–2 sizes.', ig:'@neo4ic', url:'https://neo4ic.com', featured:false, sortOrder:0 },
  { id:'rave-wonderland', name:'RAVE WONDERLAND', badge:'RWL', cat:'fem-clothing', badgeCls:'b-purple', priceCls:'price-mid',  price:'$–$$',    ship:'~1 week',         loc:'California',     style:'All types',                         tags:['fem','sets','bodysuits','all-types','rts'],                              desc:'Broad selection similar to iHeartRaves. No returns, store credit only.', note:'Weird sizing charts, so always check reviews.', ig:'@ravewonderland', url:'https://ravewonderland.com', featured:false, sortOrder:0 },
  // ── NEW FEM CLOTHING ──
  { id:'get-ravy', name:'GET RAVY', badge:'GRV', cat:'fem-clothing', badgeCls:'b-green', priceCls:'price-budget', price:'$', ship:'1–2 weeks', loc:'Texas', style:'Rave sets, basics', tags:['fem','sets','basics','affordable','rts'], desc:'Affordable rave sets with quick turnaround. Also has an Etsy shop.', ig:'@getravy', url:'#', featured:false, sortOrder:0 },
  { id:'tribe-of-ravers', name:'TRIBE OF RAVERS', badge:'TOR', cat:'fem-clothing', badgeCls:'b-pink', priceCls:'price-budget', price:'$', ship:'1–2 weeks', loc:'California', style:'Bell sleeve sets, theme sets, bodysuits', tags:['fem','bell-sleeve','sets','bodysuits','themed','rts'], desc:'Bell sleeve sets, themed looks, and bodysuits. Community-loved California brand.', ig:'@tribeofrvaers', url:'#', featured:false, sortOrder:0 },
  { id:'hailstorm-apparel', name:'HAILSTORM APPAREL', badge:'HS', cat:'fem-clothing', badgeCls:'b-cyan', priceCls:'price-mid', price:'$–$$', ship:'3–4 weeks', loc:'Utah', style:'Bodysuits, sets, pashmina hoodie, sequin sets', tags:['fem','bodysuits','sets','sequin','pashmina','hoodie','pashminas'], desc:'Full range of bodysuits, sequin sets, and the coveted pashmina hoodie. Utah-based.', ig:'@hailstormapparel', url:'#', featured:false, sortOrder:0 },
  { id:'euphoric-rave-wear', name:'EUPHORIC RAVE WEAR', badge:'ERW', cat:'fem-clothing', badgeCls:'b-purple', priceCls:'price-mid', price:'$–$$', ship:'1 wk / MTO 2–3 wks', loc:'Florida', style:'All types, some unisex options', tags:['fem','male','unisex','sets','bodysuits','all-types','rts','mto'], desc:'Florida-based with a wide range of fem and some unisex styles. Good RTS and MTO options.', ig:'@euphoricravewear', url:'#', featured:false, sortOrder:0 },
  { id:'cloud999', name:'CLOUD999', badge:'C9', cat:'fem-clothing', badgeCls:'b-cyan', priceCls:'price-mid', price:'$–$$$$', ship:'MTO 4–6 wks / RTS 1 wk', loc:'USA', style:'Custom sets, chaps, pants, hoods', tags:['fem','custom','mto','rts','chaps','pants','hoods','sets'], desc:'Wide price range from budget to luxury. Custom sets, chaps, pants, and hoods in MTO and RTS options.', ig:'@cloud999', url:'#', featured:false, sortOrder:0 },
  { id:'littlekittyraves', name:'LITTLE KITTY RAVES', badge:'LKR', cat:'fem-clothing', badgeCls:'b-purple', priceCls:'price-high', price:'$$–$$$', ship:'MTO 2–3 weeks', loc:'California', style:'Fae, babydoll, sets', tags:['fem','fae','babydoll','sets','fairy','mto','luxury'], desc:'Fae and babydoll sets from California. Intricate handmade pieces in the higher price range.', ig:'@littlekittyraves', url:'#', featured:false, sortOrder:0 },
  // ── MALE CLOTHING ──
  { id:'psicodelico', name:'PSICODELICO', badge:'PSI', cat:'male-clothing', badgeCls:'b-green', priceCls:'price-budget',  price:'$',       ship:'RTS 1–2 weeks',   loc:'Texas',          style:'Mens shorts, shirts, bodysuits',    tags:['male','fem','shorts','shirts','sets','dresses','bodysuits','rts'],        desc:'Covers both male and fem styles at affordable prices. Great RTS turnaround.', note:'One of the few shops with solid men\'s AND women\'s options.', ig:'@psicodelico', url:'#', featured:false, sortOrder:0 },
  { id:'wear-jsd', name:'WEAR JSD', badge:'JSD', cat:'male-clothing', badgeCls:'b-amber', priceCls:'price-mid',         price:'$–$$',    ship:'MTO 2–4 weeks',   loc:'New York',       style:'Handmade MTO, unisex',             tags:['male','fem','mto','handmade','custom','sets','unisex'],                   desc:'Handmade MTO pieces. New York-based quality handmade rave wear for all.', note:'No refunds/returns (MTO). Handmade quality.', ig:'@wearjsd', url:'#', featured:false, sortOrder:0 },
  { id:'loose-lucys', name:'LOOSE LUCYS', badge:'LL', cat:'male-clothing', badgeCls:'b-green', priceCls:'price-mid',        price:'$–$$',    ship:'Check website',   loc:'South Carolina', style:'Tiedye sets, haram pants, overalls', tags:['male','fem','unisex','tiedye','hippie','haram-pants','overalls','shorts'],          desc:'Unisex hippie staple. Tie-dye sets, haram pants, overalls. The classic festival look for all genders.', note:'Unisex sizing, so check the chart carefully.', ig:'@looselucys', url:'#', featured:false, sortOrder:0 },
  { id:'rage-nation-apparel', name:'RAGE NATION APPAREL', badge:'RNA', cat:'male-clothing', badgeCls:'b-cyan', priceCls:'price-mid', price:'$–$$',  ship:'1–2 weeks',       loc:'California',     style:'Cybersigilism, joggers, pashminas',  tags:['male','fem','techwear','cyberpunk','joggers','pashminas','cybersigilism'], desc:'Tech-forward streetwear for ravers. Cybersigilism prints, joggers, and pashminas. Stocks both male and female cuts.', ig:'@ragenationapparel', url:'#', featured:false, sortOrder:0 },
  // ── SHOES ──
  { id:'demonia-cult', name:'DEMONIA CULT', badge:'DEM', cat:'shoes', badgeCls:'b-purple', priceCls:'price-mid',             price:'$–$$',    ship:'~1 week',         loc:'California',     style:'Gothic boots, platforms, pumps',     tags:['shoes','boots','platforms','goth','gothic','pumps','trainers','heels','platform-boots','gothic-shoes'],    desc:'The go-to for rave shoes. Gothic and alternative boots, platform trainers, heels, and pumps. Wide size range.', note:'Most recommended shoe brand in rave communities.', ig:'@demoniacult', url:'https://demonia.com', logo:'images/brands/demonia-cult.webp', featured:false, sortOrder:0 },
  { id:'yru-shoes', name:'YRU SHOES', badge:'YRU', cat:'shoes', badgeCls:'b-pink', priceCls:'price-high',                  price:'$–$$$',   ship:'~2 weeks',        loc:'California',     style:'Gothic boots, platforms, trainers',  tags:['shoes','boots','platforms','goth','gothic','trainers','heels','sneakers','platform-boots','chunky-sneakers'], desc:'Chunky platforms, boots, and trainers for the rave floor. Alternative and gothic aesthetic at a range of price points.', note:'Great alternative to Demonias. Wider styles.', ig:'@yrushoes', url:'https://yru.com', logo:'images/brands/yru-shoes.webp', featured:false, sortOrder:0 },
  // ── ACCESSORIES ──
  { id:'sasswear-shop', name:'SASSWEAR SHOP', badge:'SSW', cat:'accessories', badgeCls:'b-pink', priceCls:'price-budget',      price:'$',       ship:'1–2 weeks',       loc:'Florida',        style:'Pasties, glow stickers, body jewels', tags:['accessories','pasties','body-jewels','glow','stickers','hair','clips','glow-stickers'],   desc:'Everything glowy, sticky, and sparkly. Pasties, body jewels, glow stickers, and hair clips: the finishing touches.', ig:'@sasswearshop', url:'#', featured:false, sortOrder:0 },
  { id:'pashmaniac', name:'PASHMANIAC', badge:'PMN', cat:'accessories', badgeCls:'b-amber', priceCls:'price-budget',         price:'$',       ship:'1–2 weeks',       loc:'USA',            style:'EDM artist pashminas',               tags:['accessories','pashminas','hoodies','wraps','edm','artist','artist-merch'],               desc:'Artist-branded pashminas for EDM fans. One of the most unique accessories in the scene: warm and festival-essential.', note:'The go-to for EDM pashminas.', ig:'@pashmaniac', url:'#', featured:false, sortOrder:0 },
  { id:'kritter-klips', name:'KRITTER KLIPS', badge:'KKL', cat:'accessories', badgeCls:'b-pink', priceCls:'price-mid',          price:'$–$$',    ship:'1–2 weeks',       loc:'California',     style:'Hair clips, tails, fans, clothing',  tags:['accessories','hair','clips','tails','fans'],                             desc:'Hair clips, fuzzy tails, fans, and fun accessories.', note:'Mixed reviews, so check community feedback first.', ig:'@kritterklips', url:'#', featured:false, sortOrder:0 },
  {
    id: 'first-earth',
    name: 'FIRST EARTH',
    badge: 'FE',
    cat: 'accessories',
    badgeCls: 'b-green',
    priceCls: 'price-mid',
    price: '$$–$$$',
    ship: '1–2 weeks',
    loc: 'USA',
    style: 'Flowstars, flow props, LED poi, orbital',
    tags: ['flowstar','flow-toys','orbital','poi',
           'led-gloves','flow-props','performance'],
    desc: 'One of the most respected flow prop brands in the rave community. Quality flowstars, orbital sets, and LED poi for flow artists at every level.',
    note: 'Check their site for MTO vs RTS availability.',
    ig: '@firstearthflow',
    url: 'https://firstearth.com',
    featured: false,
    sortOrder: 0
  },
  {
    id: 'trippysquid',
    name: 'Trippy Squid',
    badge: 'TS',
    logo: '/images/brands/trippysquid.webp',
    cat: 'accessories',
    badgeCls: 'b-purple',
    priceCls: 'price-budget',
    price: '$',
    ship: 'Free US shipping',
    loc: 'USA',
    style: 'Handmade UV-reactive flowstars & ravewear',
    tags: ['flowstar','flow toys','uv','ravewear','led'],
    desc: 'Founder-run rave brand making handmade, UV-reactive flowstars at some of the best prices around, plus ravewear and accessories. Free shipping on US orders.',
    note: 'Use code PLURGASM for 10% off',
    ig: '@trippysquidraver',
    url: 'https://trippysquid.com/?ref=Plurgasm',
    featured: true,
    sortOrder: 0,
    warning: null
  },
  // ── NEW SHOES ──
  { id:'dr-martens', name:'DR. MARTENS', badge:'DM', cat:'shoes', badgeCls:'b-amber', priceCls:'price-mid', price:'$–$$', ship:'~1 week', loc:'Oregon', style:'Combat boots, platform boots', tags:['shoes','boots','combat','platform','grunge','alternative','goth','combat-boots'], desc:'The iconic combat boot. A rave staple for alternative and grunge aesthetics. Wide availability.', ig:'@drmartens', url:'https://drmartens.com', logo:'images/brands/dr-martens.webp', featured:false, sortOrder:0 },
  { id:'melissa-shoes', name:'MELISSA', badge:'MEL', cat:'shoes', badgeCls:'b-pink', priceCls:'price-mid', price:'$–$$', ship:'~1 week', loc:'USA', style:'Jelly shoes, platform boots, heels, sandals', tags:['shoes','jelly','platform','heels','sandals','colorful','fun'], desc:'Adult jelly shoes: platform boots, heels, and sandals. Playful and perfect for festival looks.', note:'Lower 48 US shipping only.', ig:'@melissashoes', url:'https://melissa.com.br/en', featured:false, sortOrder:0 },
  { id:'hot-dingding', name:'HOT DINGDING', badge:'HDD', cat:'light-up-shoes', badgeCls:'b-cyan', priceCls:'price-budget', price:'$', ship:'Amazon Prime / FBA', loc:'USA', style:'LED light-up high-top sneakers', tags:['led','light-up','sneakers','high-tops','shoes'], desc:'Adult high-top LED sneakers made for festivals and nights out. USB-rechargeable soles with seven steady colors and four changing modes. Comes in black, white, silver, pink and gold.', ig:null, url:'https://link.amazon/B0cLimaIG', amazonAffiliate:true, featured:false, sortOrder:100 },
  // ── KANDI ──
  { id:'kandies-world', name:'KANDIES WORLD', badge:'KW', cat:'kandi', badgeCls:'b-cyan', priceCls:'price-budget',              price:'$',       ship:'~1 week',         loc:'Florida',        style:'Beads, perlers, supplies, accessories',tags:['kandi','beads','perlers','supplies','accessories','bracelets','plur','kandi-supplies','premade-kandi'],  desc:'The kandi supply HQ. Beads, perler beads, kandi-making supplies, and pre-made accessories. PLUR from Florida.', note:'Great for stocking up on kandi supplies pre-festival.', ig:'@kandiesworld', url:'#', featured:false, sortOrder:0 },
  { id:'inplur', name:'INPLUR', badge:'IPL', cat:'kandi', badgeCls:'b-green', priceCls:'price-budget',                    price:'$',       ship:'~1 week',         loc:'Louisiana',      style:'Premade kandi, perlers',              tags:['kandi','beads','perlers','premade','bracelets','plur','premade-kandi'],                  desc:'Pre-made kandi and perler pieces ready to trade at your next rave. One of the most loved kandi shops in the community.', ig:'@inplur', url:'#', featured:false, sortOrder:0 },
  // ── NEW KANDI ──
  {
    id: 'psyde-quest',
    name: 'PSYDE QUEST',
    badge: 'PQ',
    cat: 'kandi',
    badgeCls: 'b-purple',
    priceCls: 'price-budget',
    price: '$',
    ship: '1–2 weeks',
    loc: 'USA',
    style: 'Rave trading cards: event cards & collectible booster packs',
    tags: ['kandi','trading-cards','collectibles',
           'community','gifting','plur','event-cards'],
    desc: 'Psyde Quest makes official trading cards of dance music, designed to be gifted and traded in-person at shows. Two types: Event Cards (ambassador packs made for specific events) and Serialized Cards (generic collectible booster packs). The mission is genuine human connection first, cool merch second.',
    note: 'Event Cards are where the magic is. Bring them to shows and gift them in person. That\'s the whole point.',
    ig: '@psydequestdesigns',
    url: 'https://psydequestdesigns.com',
    logo: 'images/brands/psyde-quest.webp',
    featured: true,
    sortOrder: 0
  },
  { id:'kandiqueeni', name:'KANDI QUEENI', badge:'KQI', cat:'kandi', badgeCls:'b-pink', priceCls:'price-budget', price:'$', ship:'~1 week', loc:'Utah', style:'Beads, perlers, supplies, accessories', tags:['kandi','beads','perlers','supplies','accessories','plur'], desc:'Utah-based kandi supply shop. Beads, perlers, and accessories for your kandi-making needs.', ig:'@kandiqueeni', url:'#', featured:false, sortOrder:0 },
  { id:'karmakandishop', name:'KARMA KANDI SHOP', badge:'KKS', cat:'kandi', badgeCls:'b-green', priceCls:'price-budget', price:'$', ship:'~1 week', loc:'California', style:'Kandi bracelets, stickers', tags:['kandi','beads','stickers','bracelets','plur','accessories','kandi-supplies'], desc:'California kandi shop with bracelets and festival stickers. PLUR all the way.', ig:'@karmakandishop', url:'#', featured:false, sortOrder:0 },
  { id:'nocturnal-print-shop', name:'NOCTURNAL PRINT SHOP', badge:'NPS', cat:'kandi', badgeCls:'b-cyan', priceCls:'price-budget', price:'$', ship:'~1 week', loc:'California', style:'EDM artist kandi beads', tags:['kandi','beads','edm','artist','perlers','merchandise','edm-artist-kandi'], desc:'EDM artist-themed kandi beads. Perfect for trading at your favorite artist\'s set.', ig:'@nocturnalprintshop', url:'#', featured:false, sortOrder:0 },
  // ── JERSEYS / MERCH ──
  { id:'electric-family', name:'ELECTRIC FAMILY', badge:'EF', cat:'jerseys', badgeCls:'b-cyan', priceCls:'price-mid', price:'$–$$', ship:'~1 week', loc:'USA', style:'Official artist merch: bracelets, tees, accessories', tags:['merch','artist','bracelets','accessories','edm','official','artist-merch','edm-merch'], desc:'Official merch collaborations with artists like BTSM, Slander, and more. High-quality artist bracelets and tees.', ig:'@electricfamily', url:'https://electricfamily.com', logo:'images/brands/electric-family.webp', featured:false, sortOrder:0 },
  { id:'scummy-bears', name:'SCUMMY BEARS', badge:'SCB', cat:'jerseys', badgeCls:'b-purple', priceCls:'price-mid', price:'$$', ship:'~1 week', loc:'USA', style:'Official artist merch: jerseys, pants, shirts', tags:['merch','artist','jerseys','shirts','pants','official','kompany','sullivan-king','artist-merch','edm-jerseys'], desc:'Official merch for artists like Kompany and Sullivan King. Jerseys, pants, and shirts with a bass music edge.', ig:'@scummybears', url:'#', featured:false, sortOrder:0 },
  // ── EVENTS ──
  { id:'insomniac', name:'INSOMNIAC', badge:'INS', cat:'events', badgeCls:'b-cyan', priceCls:'price-varies',                price:'Varies',  ship:'N/A',             loc:'California',     style:'Festival production, merch, collabs', tags:['events','festivals','merch','edm','edc','production'],                   desc:'Behind EDC, Project GLOW, Dreamstate, and more. The biggest name in US rave production.', ig:'@insomniac_events', url:'https://insomniac.com', logo:'images/brands/insomniac.webp', featured:false, sortOrder:0 },
  // ── ADDED: rave brands ──
  { id:'electro-threads', name:'Electro Threads', badge:'ET', logo:null, cat:'male-clothing', badgeCls:'b-cyan', priceCls:'price-mid', price:'$$', ship:'3–7 days', loc:'USA', style:'LED and light-up festival apparel', tags:['led','light-up','festival','graphic'], desc:'Light-up and LED festival apparel plus bold all-over-print styles. Known for glow and reflective pieces that pop under stage lights.', note:null, ig:'@electrothreads', url:'https://electrothreads.com', featured:false, sortOrder:100, warning:null },
  // VERIFY ig handle before it goes live (url confirmed)
  { id:'rolita-couture', name:'Rolita Couture', badge:'RC', logo:null, cat:'fem-clothing', badgeCls:'b-pink', priceCls:'price-mid', price:'$$', ship:'varies', loc:'USA', style:'Rave and festival fashion', tags:['rave-fashion','sets','bodysuits'], desc:'Festival and rave fashion with bold, colorful sets and statement pieces.', note:null, ig:'@rolitacouture', url:'https://rolitacouture.com', featured:false, sortOrder:100, warning:null },
  // VERIFY ig handle before it goes live (url confirmed)
  { id:'lyte-couture', name:'Lyte Couture', badge:'LC', logo:null, cat:'fem-clothing', badgeCls:'b-cyan', priceCls:'price-mid', price:'$$', ship:'varies', loc:'USA', style:'Rave and festival fashion', tags:['rave-fashion','sets'], desc:'Rave and festival apparel brand that partners with creators across Instagram and TikTok.', note:null, ig:'@lytecouture', url:'https://lytecouture.com', featured:false, sortOrder:100, warning:null },
  { id:'stylezea', name:'StyleZea', badge:'SZ', logo:'images/brands/stylezea.webp', cat:'fem-clothing', badgeCls:'b-purple', priceCls:'price-high', price:'$$$', ship:'Made to order', loc:'Pakistan', style:'Custom leather corsets, jackets, shirts and pants, handmade to measurements.', tags:[], desc:'Premium made-to-order leather apparel from Sialkot, Pakistan. Custom leather jackets, shirts, pants and corsets, all handmade to your measurements.', note:'Every piece is made to order, so expect longer lead times than ready-to-ship brands.', ig:'', url:'https://stylezea.com', featured:false, sortOrder:101, warning:null },
  { id:'into-the-am', name:'Into The AM', badge:'ITA', logo:null, cat:'male-clothing', badgeCls:'b-green', priceCls:'price-mid', price:'$$', ship:'3–7 days', loc:'San Diego, USA', style:'Graphic and lifestyle apparel', tags:['graphic-tees','lifestyle','mens','festival'], desc:'Graphic tees, joggers, and lifestyle apparel with a festival-friendly edge. More everyday-wearable than rave-specific.', note:null, ig:'@intotheam', url:'https://www.intotheam.com', featured:false, sortOrder:100, warning:null },
  { id:'vibewire', name:'VibeWire', badge:'VW', logo:null, cat:'male-clothing', badgeCls:'b-cyan', priceCls:'price-mid', price:'$$', ship:'3–7 days', loc:'USA', style:'Mens rave clothing', tags:['mens','reflective','kimono','rave-fashion'], desc:'Rave fashion built for the guys (and girls too): vests, kimonos, hoods, and reflective pieces. Founded in 2021 to fill the gap in mens festival wear.', note:null, ig:'@vibewire', url:'https://vibewire.co', featured:false, sortOrder:100, warning:null },
  { id:'ground-score', name:'Ground Score', badge:'GS', logo:null, cat:'accessories', badgeCls:'b-green', priceCls:'price-mid', price:'$$', ship:'varies', loc:'USA', style:'Festival accessories and flowstars', tags:['flowstar','cloak','accessories','festival'], desc:'Festival accessories, flowstars, and hooded robes and cloaks for the flow and rave crowd.', note:null, ig:null, url:'https://mygroundscore.com', featured:false, sortOrder:100, warning:null },
  { id:'sprout-swap', name:'Sprout Swap', badge:'SS', logo:'images/brands/sprout-swap-logo.webp', logoBlend:'screen', cat:'accessories', badgeCls:'b-green', priceCls:'price-varies', price:'Varies', ship:'varies', loc:'Colorado, USA', style:'Interchangeable 3D-printed festival hat sprouts', tags:['sprouts','hats','headwear','accessories','3d-printed','custom'], desc:'Sprout Swap makes 3D-printed festival sprouts that swap on and off one clip, so you can change your look without ever taking the clip off your hat or beanie. Think antlers, crystals, flames, twisty spirals, leaves, and clip-on charms like mushrooms, music notes, and tiny aliens. Made in Colorado by a raver who bought a 3D printer and got a little carried away.', note:'One clip, endless looks. Custom designs available, so DM them with your weirdest idea.', ig:'@sproutswapcommunity', url:'https://www.instagram.com/sproutswapcommunity/', featured:false, sortOrder:101, warning:null },
];

PLURGASM_DATA.blogPosts = [
  {
    id: 'this-month-in-edm-december-2026',
    title: 'This Month in EDM: December 2026, Plus the NYE Raves to Hit',
    seoTitle: 'This Month in EDM: December 2026 + NYE Raves',
    slug: 'this-month-in-edm-december-2026',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-12-24',
    category: 'festival-news',
    coverImage: '/images/blog/this-month-in-edm-december-2026.webp',
    excerpt: 'We are signing off next week for Christmas and New Year\'s. Before we go: nine NYE raves worth your night, plus the December stories that mattered, from John Summit to Ultra 2027.',
    published: true,
    featured: true,
    body: `
<p>We're signing off next week for Christmas and New Year's, so this is our last post of 2026. Before we go, here are two things: the NYE raves you should be at, and a quick recap of what happened in dance music this December.</p>

<div class="post-toc" role="navigation" aria-label="In this guide">
  <p class="post-toc-title">In This Post</p>
  <ul>
    <li><a href="#nye-raves">NYE Raves to Hit</a></li>
    <li><a href="#nye-clubs">One-Night Club Picks</a></li>
    <li><a href="#december-news">What Happened in December</a></li>
    <li><a href="#see-you-in-2027">See You in 2027</a></li>
  </ul>
</div>

<h2 id="nye-raves">NYE Raves to Hit</h2>
<p>New Year's Eve is a Thursday this year. Most of these run two nights, so check which day your favorite artist plays before you buy a single-day ticket.</p>
<table class="sch-table">
  <thead><tr><th>Dates</th><th>Rave</th><th>City</th><th>Go If You Love</th></tr></thead>
  <tbody>
    <tr><td data-l="Dates">Dec 26–27</td><td data-l="Rave"><a href="https://jackpotfestlv.com" target="_blank" rel="noopener">Jackpot Festival</a></td><td data-l="City">Las Vegas, NV</td><td data-l="Go If You Love">Bass, a few days early</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Rave"><a href="https://decadencenye.com" target="_blank" rel="noopener">Decadence Colorado</a></td><td data-l="City">Denver, CO</td><td data-l="Go If You Love">Big mainstage names, indoors</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Rave"><a href="https://decadencearizona.com" target="_blank" rel="noopener">Decadence Arizona</a></td><td data-l="City">Avondale, AZ</td><td data-l="Go If You Love">House and techno, with some bass</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Rave"><a href="https://lightsallnight.com" target="_blank" rel="noopener">Lights All Night</a></td><td data-l="City">Dallas, TX</td><td data-l="Go If You Love">A bit of everything</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Rave"><a href="https://hijinxfest.com/tickets/" target="_blank" rel="noopener">HiJinx</a></td><td data-l="City">Philadelphia, PA</td><td data-l="Go If You Love">Dubstep and heavy bass</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Rave"><a href="https://www.eternalnye.com" target="_blank" rel="noopener">Eternal NYE</a></td><td data-l="City">Orlando, FL</td><td data-l="Go If You Love">Bass and trap</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Rave"><a href="https://tothefuturenye.com" target="_blank" rel="noopener">To The Future</a></td><td data-l="City">Nashville, TN</td><td data-l="Go If You Love">GRiZ and funky bass</td></tr>
    <tr><td data-l="Dates">Dec 31 – Jan 1</td><td data-l="Rave"><a href="https://www.propernye.com" target="_blank" rel="noopener">Proper NYE / NYD</a></td><td data-l="City">San Diego, CA</td><td data-l="Go If You Love">House and techno, 21+</td></tr>
    <tr><td data-l="Dates">Dec 31 – Jan 1</td><td data-l="Rave"><a href="https://countdownnye.com/tickets/" target="_blank" rel="noopener">Countdown NYE</a></td><td data-l="City">San Bernardino, CA</td><td data-l="Go If You Love">Mainstage and bass</td></tr>
  </tbody>
</table>

<h3>Our picks by vibe</h3>
<ul>
  <li><strong>Best for bass heads: HiJinx.</strong> Subtronics, Tape B, Dabin, DJ Diesel and Excision b2b Wooli, all inside the Pennsylvania Convention Center.<sup class="fn"><a href="#src-1">[1]</a></sup></li>
  <li><strong>Best for house and techno: Proper NYE / NYD.</strong> Two days at Petco Park with a Cloonee, KETTAMA and Josh Baker b3b, plus Sara Landry and I Hate Models.<sup class="fn"><a href="#src-2">[2]</a></sup> It's 21+, and you need a physical ID to get in.<sup class="fn"><a href="#src-3">[3]</a></sup></li>
  <li><strong>Best mainstage lineup: Decadence Colorado.</strong> Alesso, DJ Snake, Marshmello, Excision, GRiZ, Seven Lions and Zeds Dead share one bill.<sup class="fn"><a href="#src-4">[4]</a></sup></li>
  <li><strong>Best midnight moment: Decadence Arizona.</strong> Disclosure plays a DJ set through the countdown.<sup class="fn"><a href="#src-5">[5]</a></sup></li>
  <li><strong>The emotional one: Eternal NYE.</strong> EDM Identity reports this is Zeds Dead's final set of the year before an indefinite hiatus.<sup class="fn"><a href="#src-6">[6]</a></sup></li>
</ul>
<p><strong>Heads up on Countdown:</strong> passes were still listed for sale on the festival's ticket page when we checked on December 24.<sup class="fn"><a href="#src-7">[7]</a></sup> Ticket tiers can sell out, so buy only through Front Gate Tickets, and be careful with strangers selling passes in comments and DMs.</p>
<p>Want full lineups and details? Read our <a href="/posts/december-2026-raves-nye-festivals/">complete NYE festival guide</a>. Still raving on January 1? Our <a href="/posts/january-2027-raves/">January 2027 guide</a> has you covered.</p>

<h2 id="nye-clubs">One-Night Club Picks</h2>
<p>Don't want a full festival? These club shows are all on New Year's Eve.<sup class="fn"><a href="#src-8">[8]</a></sup></p>
<ul>
  <li><strong>Los Angeles:</strong> RL Grime at Academy LA, Maddix at Exchange LA or Oliver Heldens at Avalon Hollywood</li>
  <li><strong>Miami:</strong> Dom Dolla at Factory Town or The Martinez Brothers at Club Space</li>
  <li><strong>New York:</strong> Yellow Claw at Nebula or Jimi Jules at Pacha NYC</li>
</ul>
<p>Wherever you end up, book your ride home before you go in, and go with people you trust. Our <a href="/safety">safety guide</a> has more.</p>

<h2 id="december-news">What Happened in December</h2>

<h3>John Summit played to 120,000 people in LA</h3>
<p>John Summit closed his CTRL ESCAPE tour with two sold-out nights at the Los Angeles Memorial Coliseum on December 11 and 12. About 120,000 fans came across both shows.<sup class="fn"><a href="#src-9">[9]</a></sup> Four years ago he was an opener in that same stadium, warming up for Kaskade and deadmau5's Kx5. This time Kaskade was his guest.<sup class="fn"><a href="#src-10">[10]</a></sup></p>

<h3>The fight over AI music got loud</h3>
<p>On December 20, Chris Lake posted on X that being able to use AI doesn't mean you should. 3LAU, who has backed AI in music for years, fired back at him personally. Dom Dolla took Lake's side.<sup class="fn"><a href="#src-11">[11]</a></sup> We covered <a href="/posts/dom-dolla-ai-music-beatport/">what Dom said about AI on Beatport</a> earlier this week.</p>

<h3>Ultra 2027 added more than 80 acts</h3>
<p>Ultra Miami dropped its phase two lineup for March 26 to 28 at Bayfront Park. New names include Kaskade with a sunset set, Pretty Lights, and 2manydjs. The new b2bs are wild too: Oliver Heldens with James Hype, Timmy Trumpet with Sub Zero Project, and Tape B with Mersiv. They join Marshmello b2b Subtronics from phase one.<sup class="fn"><a href="#src-12">[12]</a></sup></p>

<h3>Electric Forest and Beyond Wonderland Midwest showed their lineups</h3>
<p>Electric Forest revealed its 2027 bill on December 8, with Martin Garrix, Kaskade, Mau P, Subtronics and Pretty Lights.<sup class="fn"><a href="#src-13">[13]</a></sup> Beyond Wonderland Midwest followed with its first names, including Alison Wonderland, Kaskade, Boys Noize and Subtronics. It runs June 11 to 13 at Chicagoland Speedway in Joliet, Illinois, and you can camp.<sup class="fn"><a href="#src-14">[14]</a></sup></p>

<h3>Justice released the GTA VI score</h3>
<p>The French duo's score for <em>Grand Theft Auto VI</em> came out on December 11.<sup class="fn"><a href="#src-15">[15]</a></sup> It runs more than three hours, and Clash says that's more music than they had made in their whole career before it.<sup class="fn"><a href="#src-16">[16]</a></sup> That's your holiday road trip sorted.</p>

<h3>Purple Disco Machine is changing how he tours</h3>
<p>After sudden hearing loss and severe tinnitus forced him to cancel shows this year, Purple Disco Machine says he'll focus on sunset and early evening sets in 2027 instead of late club nights. His new album, <em>Cosmotropia</em>, is due April 30.<sup class="fn"><a href="#src-17">[17]</a></sup> Take the hint and pack earplugs for New Year's Eve.</p>

<h2 id="see-you-in-2027">See You in 2027</h2>
<p>That's it from us this year. Thank you for reading, sharing posts and sending us your raves. We're taking next week off to be with our people, and we hope you get to do the same.</p>
<p>While we're out, you can start planning with the <a href="/calendar#rave-schedule-2027">2027 rave schedule</a> or find something close to home on the <a href="/raves-near-me">rave map</a>.</p>
<p>Merry Christmas, happy holidays and happy New Year. Drink water, look out for each other, and we'll see you on the dance floor in 2027.</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">EDM Identity, "HiJinx 2026 Lineup": <a href="https://edmidentity.com/2026/09/09/hijinx-2026-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-2">EDMTunes, "Proper NYE/NYD Returns for a Two-Day New Year Celebration": <a href="https://www.edmtunes.com/2026/09/02/proper-nye-nyd-returns-for-a-two-day-new-year-celebration/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-3">EDMTunes, "CRSSD Proper NYE/NYD 26/27 Hype and Survival Guide": <a href="https://www.edmtunes.com/2026/12/24/crssd-proper-nye-nyd-26-27-hype-and-survival-guide/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-4">EDMTunes, "Decadence Colorado Reveals Stacked Lineup to Close Out 2026": <a href="https://www.edmtunes.com/2026/08/20/decadence-colorado-reveals-stacked-lineup-to-close-out-2026/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-5">EDMTunes, "Decadence Arizona Reveals Phase 2 Lineup": <a href="https://www.edmtunes.com/2026/10/13/decadence-arizona-reveals-phase-2-lineup/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-6">EDM Identity, "Eternal NYE 2026 Lineup": <a href="https://edmidentity.com/2026/07/01/eternal-nye-2026-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-7">Countdown NYE, official ticket page, checked December 24, 2026: <a href="https://countdownnye.com/tickets/" target="_blank" rel="noopener">countdownnye.com</a></li>
<li id="src-8">EDMTunes, "EDMTunes NYE 2026 Events Guide": <a href="https://www.edmtunes.com/2026/12/21/edmtunes-nye-2026-events-guide/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-9">We Rave You, "John Summit delivers a career-defining performance at the Los Angeles Memorial Coliseum": <a href="https://weraveyou.com/2026/12/john-summit-delivers-a-career-defining-performance-at-the-los-angeles-memorial-coliseum-event-review/" target="_blank" rel="noopener">weraveyou.com</a></li>
<li id="src-10">NewsBreak, "John Summit Puts in a Double Shift at the Coliseum to Close Out CTRL ESCAPE": <a href="https://www.newsbreak.com/news/5070365349291-photo-gallery-john-summit-puts-in-a-double-shift-at-the-coliseum-to-close-out-ctrl-escape" target="_blank" rel="noopener">newsbreak.com</a></li>
<li id="src-11">EDMTunes, "Chris Lake Questioned AI. 3LAU Made It Personal.": <a href="https://www.edmtunes.com/2026/12/23/chris-lake-questioned-ai-3lau-made-it-personal/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-12">Rave Jungle, "Ultra Music Festival 2027 Unveils Star-Studded Phase 2 Lineup": <a href="https://www.ravejungle.com/2026/12/24/ultra-music-festival-2027-lineup-phase-2/" target="_blank" rel="noopener">ravejungle.com</a></li>
<li id="src-13">We Rave You, "Electric Forest unveils 2027 lineup featuring Martin Garrix, Kaskade, Mau P and more": <a href="https://weraveyou.com/2026/12/electric-forest-unveils-2027-lineup-featuring-martin-garrix-kaskade-mau-p-and-more/" target="_blank" rel="noopener">weraveyou.com</a></li>
<li id="src-14">EDMTunes, "Beyond Wonderland Midwest Reveals Phase One Lineup for 2027": <a href="https://www.edmtunes.com/2026/12/24/beyond-wonderland-midwest-phase-one-lineup/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-15">Bandcamp Daily, "Justice, Grand Theft Auto VI: Original Score": <a href="https://daily.bandcamp.com/album-of-the-day/justice-grand-theft-auto-vi-original-score-review" target="_blank" rel="noopener">daily.bandcamp.com</a></li>
<li id="src-16">Clash, "Justice, Grand Theft Auto VI: Original Score": <a href="https://www.clashmusic.com/reviews/justice-grand-theft-auto-vi-original-score/" target="_blank" rel="noopener">clashmusic.com</a></li>
<li id="src-17">EDMTunes, "Purple Disco Machine Announces Cosmotropia Album and Hearing-Friendly 2027 Tour": <a href="https://www.edmtunes.com/2026/12/23/purple-disco-machine-announces-cosmotropia-album-and-hearing-friendly-2027-tour/" target="_blank" rel="noopener">edmtunes.com</a></li>
</ol>
`
  },
  {
    id: 'dom-dolla-ai-music-beatport',
    title: 'Dom Dolla Says AI Music on Beatport Leaves Him "Really Sad and Lost"',
    seoTitle: 'Dom Dolla on AI Music Flooding Beatport',
    slug: 'dom-dolla-ai-music-beatport',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-12-22',
    category: 'culture',
    coverImage: '/images/blog/dom-dolla-ai-music-beatport.webp',
    excerpt: 'Dom Dolla called out the flood of AI tracks on Beatport. Beatport already bans fully AI-made music, and YouTube is cutting its pay. So why is it still everywhere?',
    published: true,
    featured: true,
    body: `<p>Dom Dolla has had enough of AI music. On December 21 he posted on X that the amount of it on Beatport leaves him "feeling really sad and lost."<sup><a href="#src-1">[1]</a></sup> His advice to producers was simple: go find the joy in making music.</p>

<p>He was quick to add that Beatport isn't the target. He says the people he has met there can't stand AI music either.<sup><a href="#src-1">[1]</a></sup></p>

<h2>Wait, isn't it already banned?</h2>

<p>Mostly, yes. Since August, Beatport's rules block tracks made fully or mostly by AI. Songs that only got some help from AI can stay, but they get tagged behind the scenes.<sup><a href="#src-2">[2]</a></sup> If Dom is still seeing a flood, either tracks are slipping through or a lot of "AI-assisted" music is landing in the store.</p>

<h2>Now the money is moving</h2>

<p>On December 4, YouTube said fully AI-made tracks will stop earning from its music subscription payouts. They can still make ad money.<sup><a href="#src-3">[3]</a></sup></p>

<h2>Our take</h2>

<p>AI as a tool is one thing. Uploading piles of tracks nobody cared about making is another. The best moments on a dancefloor come from a person who had something to say. So buy a track from a small producer this week, and tell them you played it.</p>

<p><strong>Would you still dance to a track if you found out AI made it?</strong></p>

<h2>Sources</h2>
<ol class="sources">
  <li id="src-1"><a href="https://weraveyou.com/2026/12/dom-dolla-ai-music-beatport" target="_blank" rel="noopener">We Rave You, "Dom Dolla says the amount of AI music on Beatport leaves him 'sad and lost'," December 21, 2026</a></li>
  <li id="src-2"><a href="https://www.beatportal.com/articles/1571333-beatport-expands-beatdapp-partnership-to-detect-ai-generated-music" target="_blank" rel="noopener">Beatport, "Beatport Expands Beatdapp Partnership to Detect AI-Generated Music," August 12, 2026</a></li>
  <li id="src-3"><a href="https://www.musicbusinessworldwide.com/youtube-is-cutting-fully-ai-generated-tracks-out-of-its-subscription-payouts-and-launching-a-tool-to-detect-ai-clones-of-artists-singing-voices/" target="_blank" rel="noopener">Music Business Worldwide, "YouTube is cutting fully AI-generated tracks out of its subscription payouts," December 5, 2026</a></li>
</ol>
`
  },
  {
    id: 'clubstudiotime-denver-white-room',
    title: 'Inside the White Room: How Club Studio Time Became a Home for Riddim on YouTube',
    seoTitle: 'Club Studio Time: Inside the White Room in Denver',
    slug: 'clubstudiotime-denver-white-room',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-12-15',
    category: 'culture',
    coverImage: 'images/blog/clubstudiotime-denver.webp',
    excerpt: 'A plain white room in Denver has hosted SVDDEN DEATH, Infekt, FuntCase, and a wave of rising riddim artists. Here is how Club Studio Time got here.',
    published: true,
    featured: false,
    body: `
<p>No lasers. No LED wall. Just a white room in Denver, a set of decks, and a crowd packed in close enough to lean on the table.</p>

<p>That is the whole setup at <a href="https://www.clubstudiotime.com/" target="_blank" rel="noopener">Club Studio Time</a>, and if riddim is anywhere near your algorithm, you have probably seen it. The <a href="https://www.youtube.com/@clubstudiotime" target="_blank" rel="noopener">clubstudiotime YouTube channel</a> has passed 34,000 subscribers and 6.1 million views, with 194 full-length uploads and well over a thousand Shorts.<sup><a href="#src-1">[1]</a></sup></p>

<p>It can feel like the channel came out of nowhere. It didn't. This one took more than three years.</p>

<h2>It started with a white wall</h2>

<p>Club Studio Time was founded in 2023 by a group of visual and audio artists.<sup><a href="#src-2">[2]</a></sup> In a 2024 interview with Electric Hawk, founders Bondok, Kai, and Elan said they began recording that February and started posting in April.<sup><a href="#src-3">[3]</a></sup> The oldest set still on the channel, from <a href="https://www.youtube.com/watch?v=Bsz3IjrMU3I" target="_blank" rel="noopener">THRASHA</a>, went up on April 30, 2023.<sup><a href="#src-1">[1]</a></sup></p>

<p>The look was partly practical. Kai said a white wall was the easy option. It also turned out to be the hook, because most bass content is dark and full of flashing lights. A bright white room stops your thumb.<sup><a href="#src-3">[3]</a></sup></p>

<p>The first sign of something bigger came from a TikTok clip with spellthief, which the team says was their first video to break six figures in views.<sup><a href="#src-3">[3]</a></sup> He has been a big part of the story ever since.</p>

<h2>Riddim XXL is the main event</h2>

<p>Once a year, spellthief brings in four rising riddim artists and puts them in the room together for about an hour. Club Studio Time calls Riddim XXL its biggest video of the year.<sup><a href="#src-4">[4]</a></sup> The numbers agree. All three editions have passed 100,000 views:<sup><a href="#src-1">[1]</a></sup></p>

<ul>
  <li><a href="https://www.youtube.com/watch?v=g87MH_7N_LY" target="_blank" rel="noopener">Riddim XXL (2023)</a>: 136,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=kv7Kyh0x2Ww" target="_blank" rel="noopener">Riddim XXL 2024</a> with crysomemore, Mile32, Rane, and Yunit: 114,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=AQ-j2zq6s-E" target="_blank" rel="noopener">Riddim XXL 2025</a> with Joust, Ophion, Roi*, and Warlord: 108,000 views</li>
</ul>

<div style="position:relative;padding-bottom:56.25%;height:0;margin:24px 0;"><iframe src="https://www.youtube-nocookie.com/embed/AQ-j2zq6s-E" title="Riddim XXL 2025, Live From Denver" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>

<p>It also works as a launchpad. <a href="https://www.youtube.com/watch?v=7fbbqMwM2MQ" target="_blank" rel="noopener">Rane</a> and <a href="https://www.youtube.com/watch?v=KBfCalypaV4" target="_blank" rel="noopener">Yunit</a> were both in the 2024 class. Both have had their own solo sets posted in the past few weeks.<sup><a href="#src-1">[1]</a></sup></p>

<p>One thing to watch: every edition so far has landed in the last four days of December.<sup><a href="#src-1">[1]</a></sup> We haven't seen a 2026 edition announced, but the timing is worth noting.</p>

<h2>Then the big names walked in</h2>

<p>The channel's top video is <a href="https://www.youtube.com/watch?v=5xAsYMKg0dk" target="_blank" rel="noopener">SVDDEN DEATH b2b Prosecute</a>. It was posted in November 2024 and has more than 185,000 views.<sup><a href="#src-1">[1]</a></sup></p>

<div style="position:relative;padding-bottom:56.25%;height:0;margin:24px 0;"><iframe src="https://www.youtube-nocookie.com/embed/5xAsYMKg0dk" title="SVDDEN DEATH b2b Prosecute, Live From Denver" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>

<p>The rest of the guest list reads like a bass festival poster:<sup><a href="#src-1">[1]</a></sup></p>

<ul>
  <li><a href="https://www.youtube.com/watch?v=RDJtPrStaZo" target="_blank" rel="noopener">Samplifire</a>: 118,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=r4B_lg315oA" target="_blank" rel="noopener">Infekt</a>: 100,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=lHY1UP7oN0w" target="_blank" rel="noopener">ALLEYCVT</a>: 59,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=V2IIVr0o7Pg" target="_blank" rel="noopener">Jessica Audiffred</a>: 57,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=SbBK1lF2xcg" target="_blank" rel="noopener">Flux Pavilion b2b Doctor P</a>: 52,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=0jwovlw-UKA" target="_blank" rel="noopener">Midnight Tyrannosaurus</a>: 40,000 views</li>
  <li><a href="https://www.youtube.com/watch?v=GYnlAhT_YcY" target="_blank" rel="noopener">FuntCase</a>: 38,000 views</li>
</ul>

<p>But smaller names can outdraw the headliners here. <a href="https://www.youtube.com/watch?v=6AR_bcZaNaI" target="_blank" rel="noopener">Usaybflow</a> has 124,000 views, <a href="https://www.youtube.com/watch?v=td-XWwA7Ev0" target="_blank" rel="noopener">Hamro</a> has 112,000, and <a href="https://www.youtube.com/watch?v=lsTGAxHhCsI" target="_blank" rel="noopener">Izzy Vadim</a> has 108,000.<sup><a href="#src-1">[1]</a></sup> The channel's tagline is "Discover your next favorite artist." The view counts back it up.</p>

<h2>The Red Rocks connection</h2>

<p>Red Rocks Amphitheatre is just outside the city in Morrison, and the two scenes keep crossing paths.</p>

<p>SVDDEN DEATH played Red Rocks on November 13 and 14, 2025, for Valley of Darkness III.<sup><a href="#src-5">[5]</a></sup> The next month, Club Studio Time posted <a href="https://www.youtube.com/watch?v=zJm9In2vkS4" target="_blank" rel="noopener">After The Valley Of Darkness</a>, a four-way b2b with SVDDEN DEATH, Nimda, Prosecute, and YVM3. That one left the white room behind. It was filmed at Lost Lake in Denver.<sup><a href="#src-6">[6]</a></sup></p>

<div style="position:relative;padding-bottom:56.25%;height:0;margin:24px 0;"><iframe src="https://www.youtube-nocookie.com/embed/zJm9In2vkS4" title="SVDDEN DEATH b2b Nimda b2b Prosecute b2b YVM3, After The Valley Of Darkness" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>

<p>This fall brought a run of sets presented with Deadbeats, the label run by Zeds Dead. <a href="https://www.youtube.com/watch?v=74-tZ-oORiM" target="_blank" rel="noopener">Marah</a>, <a href="https://www.youtube.com/watch?v=VIjjHSSm6oU" target="_blank" rel="noopener">Hydraulix</a>, <a href="https://www.youtube.com/watch?v=8mzRa9uhCRg" target="_blank" rel="noopener">Axel Boy</a>, and <a href="https://www.youtube.com/watch?v=wgbpOHOIPb0" target="_blank" rel="noopener">Neumonic</a> all got videos.<sup><a href="#src-1">[1]</a></sup> All four were also on the Deadrocks XII lineup at Red Rocks on July 2 and 3.<sup><a href="#src-7">[7]</a></sup></p>

<p>A giant amphitheater one night, a crowd right up against the decks another. Same artists, very different view.</p>

<h2>Why it works</h2>

<p>Denver already had the crowd. Promoter Sub.mission has been building the city's dubstep scene since 2007, and Westword has called Denver the country's bass capital.<sup><a href="#src-8">[8]</a></sup> Club Studio Time gave that scene a camera and a look you can spot in half a second.</p>

<p>The money side is just as interesting. "We do it all for free too," Kai told Electric Hawk in 2024, explaining that the founders were paying out of their own pockets.<sup><a href="#src-3">[3]</a></sup> Video descriptions still say the team does not directly monetize its YouTube content because of music copyright, and that it is made "as artists for artists."<sup><a href="#src-9">[9]</a></sup></p>

<p>And it isn't only riddim. <a href="https://www.youtube.com/watch?v=2lLIRVv7914" target="_blank" rel="noopener">The Glitch Mob</a>, <a href="https://www.youtube.com/watch?v=03-B2G0rqrE" target="_blank" rel="noopener">Truth</a>, and <a href="https://www.youtube.com/watch?v=Jqx_0B7VHwg" target="_blank" rel="noopener">EAZYBAKED</a> have all come through.<sup><a href="#src-1">[1]</a></sup> Riddim just happens to own the top of the chart.</p>

<h2>Where to start</h2>

<ul>
  <li><strong>New to riddim:</strong> <a href="https://www.youtube.com/watch?v=g87MH_7N_LY" target="_blank" rel="noopener">the first Riddim XXL</a></li>
  <li><strong>Want the heaviest room:</strong> <a href="https://www.youtube.com/watch?v=5xAsYMKg0dk" target="_blank" rel="noopener">SVDDEN DEATH b2b Prosecute</a></li>
  <li><strong>Want something fresh:</strong> <a href="https://www.youtube.com/watch?v=g4Q-e02keak" target="_blank" rel="noopener">Trench Time</a>, which passed 42,000 views in about three weeks, or <a href="https://www.youtube.com/watch?v=nhLZUfS9EbU" target="_blank" rel="noopener">THA4SAKEN</a>, posted December 13</li>
</ul>

<p>Do you produce or DJ? Club Studio Time takes artist submissions through its <a href="https://www.clubstudiotime.com/playwithus" target="_blank" rel="noopener">Play With Us</a> page. You can also follow along on <a href="https://www.instagram.com/clubstudiotime/" target="_blank" rel="noopener">Instagram</a> or grab a shirt from the <a href="https://store.clubstudiotime.com" target="_blank" rel="noopener">store</a>.</p>

<p>Who should play the white room next? Tell us at <a href="https://x.com/plurgasmhq" target="_blank" rel="noopener">@plurgasmhq</a>.</p>

<p><em>View and subscriber counts were checked on December 15, 2026, and will change.</em></p>

<h2>Sources</h2>
<ol class="sources">
  <li id="src-1"><a href="https://www.youtube.com/@clubstudiotime/videos" target="_blank" rel="noopener">clubstudiotime, YouTube channel and video pages</a></li>
  <li id="src-2"><a href="https://www.clubstudiotime.com/about" target="_blank" rel="noopener">Club Studio Time, About</a></li>
  <li id="src-3"><a href="https://theelectrichawk.com/clubstudiotime-spotlight/" target="_blank" rel="noopener">Electric Hawk, "Step into Your Club Studio Time," July 2024</a></li>
  <li id="src-4"><a href="https://www.clubstudiotime.com/" target="_blank" rel="noopener">Club Studio Time, homepage</a></li>
  <li id="src-5"><a href="https://nysmusic.com/2025/11/19/svdden-death-performs-a-doubleheader-at-red-rocks-amphitheater/" target="_blank" rel="noopener">NYS Music, "SVDDEN DEATH Performs a Doubleheader at Red Rocks," November 2025</a></li>
  <li id="src-6"><a href="https://www.youtube.com/watch?v=zJm9In2vkS4" target="_blank" rel="noopener">clubstudiotime, "After The Valley Of Darkness," video description</a></li>
  <li id="src-7"><a href="https://www.edmtunes.com/2026/06/zeds-dead-reveals-lineup-for-deadrocks-xii/" target="_blank" rel="noopener">EDMTunes, "Zeds Dead Reveals Lineup for Deadrocks XII," June 2026</a></li>
  <li id="src-8"><a href="https://www.westword.com/music/how-denver-became-the-us-bass-capital-and-breeding-ground-for-dubstep-19378937/" target="_blank" rel="noopener">Westword, "How Denver Became the U.S. Bass Capital"</a></li>
  <li id="src-9"><a href="https://www.youtube.com/watch?v=g4Q-e02keak" target="_blank" rel="noopener">clubstudiotime, "Trench Time," video description</a></li>
</ol>
`
  },
  {
    id: 'tomorrowland-thailand-ticket-supplier-scam',
    title: 'Tomorrowland Thailand Ticket Scam: Hundreds of Fans Left Without Passes as Losses Top 10 Million Baht',
    seoTitle: 'Tomorrowland Thailand Ticket Scam: Fans Left Without Passes',
    slug: 'tomorrowland-thailand-ticket-supplier-scam',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-12-14',
    category: 'festival-news',
    coverImage: '/images/blog/tomorrowland-thailand-ticket-supplier-scam.webp',
    excerpt: 'A ticket supplier allegedly took full payment and never delivered hundreds of passes for Tomorrowland\'s first Asian edition. Here\'s what happened in Pattaya, who got burned, and how to protect yourself next year.',
    published: true,
    featured: true,
    body: `<p>Tomorrowland's first full-scale Asian edition was supposed to be a victory lap. All 150,000 passes for the December 11 to 13 debut at Wisdom Valley, near Pattaya, sold out shortly after sales opened.<sup><a href="#src-10">[10]</a></sup> But in the days before the gates opened, a very different story was playing out at Pattaya City Police Station.</p>

<p>Several event and travel companies say a third-party ticket supplier took their money and never delivered the passes. The result: hundreds of fans, many of them foreign tourists who had already flown in, arrived in Thailand with no way into the festival.</p>

<h2>The 10 million baht complaint</h2>

<p>Pattaya-based Zenith Global Events &amp; DMC filed a police complaint on December 9 against its supplier, GOD Solution, reporting losses of more than 10 million baht.<sup><a href="#src-1">[1]</a></sup> Speaking to reporters on December 10, Zenith director Silaporn Daowong said the company and a partner firm had paid the supplier in full for passes that were meant to go to hundreds of travel agents and foreign visitors.<sup><a href="#src-3">[3]</a></sup></p>

<p>According to local reporting, the supplier missed its December 5 deadline for e-tickets, offered to hand over wristbands on December 9 and 10 instead, and then stopped answering calls around December 7.<sup><a href="#src-3">[3]</a></sup> Zenith says it is a victim too and has promised to refund its customers.<sup><a href="#src-1">[1]</a></sup></p>

<h2>A second complaint: 1,300 tickets, 17.56 million baht</h2>

<p>Zenith was not alone. Two other travel companies filed a separate complaint at the same station, saying they paid an agency 17.56 million baht (about US$540,000) for 1,300 Tomorrowland Thailand tickets.<sup><a href="#src-2">[2]</a></sup> One firm ordered 950 tickets, paid 12.8 million baht, and received none. The other ordered 350, paid 4.76 million baht, and received only 83. Some of the wristbands that did arrive carried names that did not match the buyers' details.<sup><a href="#src-2">[2]</a></sup> That report did not name the agency involved, and police said they were gathering evidence to trace the people responsible.<sup><a href="#src-2">[2]</a></sup></p>

<h2>Indian tourists at the police station at 2:30am</h2>

<p>The fallout hit fans directly. In the early hours of December 11, opening day, more than 20 Indian tourists went to Pattaya City Police Station to report that they had paid for Tomorrowland packages that never came through.<sup><a href="#src-4">[4]</a></sup> The group said they had each paid more than 50,000 baht to an agency before flying to Thailand.<sup><a href="#src-5">[5]</a></sup> On top of the tickets, they said they were now out their travel costs as well.<sup><a href="#src-4">[4]</a></sup></p>

<h2>Facebook resale groups and gate scalpers</h2>

<p>The supplier complaints were the biggest cases, but not the only ones. Thai and foreign fans reported sending money to sellers in Facebook buy-and-sell groups and never getting a ticket or a refund.<sup><a href="#src-9">[9]</a></sup> Over the festival weekend, a video of people offering tickets outside the sold-out venue also spread online, though reporters could not confirm whether those tickets were real.<sup><a href="#src-7">[7]</a></sup></p>

<p>The Royal Thai Police warned fans not to buy from unverified sellers or social media accounts.<sup><a href="#src-6">[6]</a></sup> Tomorrowland Thailand had already told festivalgoers that passes bought through unauthorized channels could be cancelled or rejected.<sup><a href="#src-7">[7]</a></sup></p>

<h2>Is Tomorrowland at fault?</h2>

<p>Based on what has been reported so far, no. The complaints target third-party suppliers and agencies, and Tomorrowland itself has not been accused of wrongdoing.<sup><a href="#src-6">[6]</a></sup> These are still allegations under police investigation, and no charges had been reported at the time of writing.</p>

<p>That does not make it hurt any less if you are the person standing in Pattaya with a flight receipt and no wristband.</p>

<h2>How to avoid getting burned at Tomorrowland Thailand 2027</h2>

<p>Thailand has a five-year deal to host the festival, so this will come up again.<sup><a href="#src-10">[10]</a></sup> A few rules that would have saved most of these fans:</p>

<ul>
  <li><strong>Buy from Tomorrowland or a reseller it lists as official.</strong> If a package seller cannot point you to their authorization on Tomorrowland's own site, walk away.</li>
  <li><strong>Know that passes are personal.</strong> Tomorrowland Thailand passes are tied to a registered account and must match the holder's passport or ID at entry, so a "transfer" from a stranger in a Facebook group is not going to scan.<sup><a href="#src-8">[8]</a></sup></li>
  <li><strong>Get your ticket before you book flights.</strong> If a travel package bundles the pass, ask for proof the pass is already in your name before paying in full.</li>
  <li><strong>Skip the gate scalpers.</strong> Sold out means sold out. A wristband from a stranger outside the venue is a gamble you will probably lose.</li>
  <li><strong>If you get scammed, document everything.</strong> Save bank transfer slips and chat logs, file a police report, and alert the festival.<sup><a href="#src-8">[8]</a></sup></li>
</ul>

<p>Tomorrowland's Asian debut was a massive moment for the scene. Let's make sure next year the only thing people lose is their voice on the Mainstage. PLUR.</p>

<h2>Sources</h2>
<ol class="sources">
  <li id="src-1"><a href="https://thethaiger.com/news/national/tomorrowland-thailand-ticket-scam-tourists" target="_blank" rel="noopener">The Thaiger: Suspected scam leaves foreign tourists without Tomorrowland tickets</a></li>
  <li id="src-2"><a href="https://thethaiger.com/news/pattaya/tomorrowland-ticket-complaint-pattaya-travel-firms" target="_blank" rel="noopener">The Thaiger: 2 travel firms report 17.56m baht loss over Tomorrowland tickets in Pattaya</a></li>
  <li id="src-3"><a href="https://www.chiangraitimes.com/pattaya/tomorrowland-ticket-scam/" target="_blank" rel="noopener">Chiang Rai Times: Tomorrowland Ticket Scam: Firms Lose Millions of Baht</a></li>
  <li id="src-4"><a href="https://www.khaosodenglish.com/news/2026/12/11/indian-tourists-report-tomorrowland-ticket-scam-in-pattaya/" target="_blank" rel="noopener">Khaosod English: More than 20 Indian tourists report Tomorrowland ticket scam in Pattaya</a></li>
  <li id="src-5"><a href="https://www.pattayamail.com/news/pattaya-police-probe-alleged-tomorrowland-ticket-scam-targeting-indian-tourists-574648" target="_blank" rel="noopener">Pattaya Mail: Pattaya police probe alleged Tomorrowland ticket scam targeting Indian tourists</a></li>
  <li id="src-6"><a href="https://www.meetings-conventions-asia.com/News/Whats-On/tomorrowland-tests-thailands-mega-event-ambitions" target="_blank" rel="noopener">Meetings &amp; Conventions Asia: Tomorrowland tests Thailand's mega-event ambitions</a></li>
  <li id="src-7"><a href="https://www.nationthailand.com/life/entertainment/40074563" target="_blank" rel="noopener">The Nation: Ticket resellers spotted outside sold-out Tomorrowland Thailand</a></li>
  <li id="src-8"><a href="https://www.chiangraitimes.com/pattaya/tomorrowland-ticket-scams/" target="_blank" rel="noopener">Chiang Rai Times: Tomorrowland ticket scams in Facebook resale groups</a></li>
  <li id="src-9"><a href="https://aseannow.com/thailand-news/festivalgoers-report-tomorrowland-thailand-ticket-scams-r5333/" target="_blank" rel="noopener">ASEAN NOW: Festivalgoers report Tomorrowland Thailand ticket scams</a></li>
  <li id="src-10"><a href="https://www.khaosodenglish.com/life/2026/07/07/tomorrowland-thailand-sells-out-150000-tickets-expected-to-generate-6-billion-baht/" target="_blank" rel="noopener">Khaosod English: Tomorrowland Thailand sells out 150,000 tickets</a></li>
</ol>`
  },

  {
    id: 'january-2027-raves',
    title: 'January 2027 Raves: Every Big US Event to Start the Year',
    seoTitle: 'January 2027 Raves: Every Big US Rave and Festival',
    slug: 'january-2027-raves',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-12-10',
    category: 'festival-news',
    coverImage: '/images/blog/january-2027-raves.webp',
    excerpt: 'January is not a dead month. New Year\'s Day at Countdown and Proper, a hard techno takeover in San Francisco, and two rave cruises out of Miami. Dates, lineups and what you need to know.',
    published: true,
    featured: true,
    body: `
<p>Most people think rave season shuts down after New Year's Eve. It doesn't. January 2027 opens with two festivals still going on New Year's Day, then a hard techno takeover in San Francisco, and it ends with back-to-back rave cruises out of Miami. Here is every big US event this January, with dates, lineups and what to know before you go.</p>
<p>Still planning New Year's Eve? Our <a href="/posts/december-2026-raves-nye-festivals/">December 2026 rave guide</a> covers every NYE festival in the country.</p>

<div class="post-toc">
  <p class="post-toc-title">In This Guide</p>
  <ul>
    <li><a href="#at-a-glance">At a Glance</a></li>
    <li><a href="#new-years-day">New Year's Day</a></li>
    <li><a href="#fresh-start">Fresh Start x Teletech</a></li>
    <li><a href="#rave-cruises">Rave Cruise Season</a></li>
    <li><a href="#worth-the-trip">Worth the Trip: Igloofest</a></li>
    <li><a href="#january-tips">January Rave Tips</a></li>
  </ul>
</div>

<h2 id="at-a-glance">At a Glance</h2>
<table class="sch-table">
  <thead><tr><th>Dates</th><th>Event</th><th>City</th><th>Top of the Bill</th></tr></thead>
  <tbody>
    <tr><td data-l="Dates">Jan 1</td><td data-l="Event">Countdown NYE (Day 2)</td><td data-l="City">San Bernardino, CA</td><td data-l="Top of the Bill">Alesso, Marshmello, Seven Lions, TroyBoi</td></tr>
    <tr><td data-l="Dates">Jan 1</td><td data-l="Event">Proper NYE / NYD (Day 2)</td><td data-l="City">San Diego, CA</td><td data-l="Top of the Bill">FISHER, Kaskade, Lane 8, Sara Landry</td></tr>
    <tr><td data-l="Dates">Jan 2</td><td data-l="Event">Fresh Start x Teletech</td><td data-l="City">San Francisco, CA</td><td data-l="Top of the Bill">I Hate Models, Eli Brown, Nico Moreno, Kruelty</td></tr>
    <tr><td data-l="Dates">Jan 21–25</td><td data-l="Event">Groove Cruise Miami</td><td data-l="City">Miami, FL (at sea)</td><td data-l="Top of the Bill">Adam Beyer, Eli Brown, KETTAMA, BUNT., Disco Lines</td></tr>
    <tr><td data-l="Dates">Jan 26–31</td><td data-l="Event">EDSea</td><td data-l="City">Miami, FL (at sea)</td><td data-l="Top of the Bill">Fatboy Slim, SLANDER, NGHTMRE, Boys Noize</td></tr>
  </tbody>
</table>
<p>Every event here is also on the <a href="/calendar">PLURGASM festival calendar</a>, where you can filter by month, region or sound.</p>

<h2 id="new-years-day">New Year's Day</h2>
<p>Two of California's biggest NYE festivals now run a second day, so your first rave of 2027 can happen on January 1.</p>

<h3>Countdown NYE: January 1, San Bernardino</h3>
<p>Insomniac expanded Countdown back to two days this year, the first time since 2023, and moved it home to the NOS Events Center.<sup class="fn"><a href="#src-1">[1]</a></sup> The January 1 bill is a big one. Alesso, Marshmello, Seven Lions, Flosstradamus and TroyBoi top the day, with BUNT., Jessica Audiffred, Space Laces, Ranger Trucco and Of The Trees also on the schedule.<sup class="fn"><a href="#src-2">[2]</a></sup> Two-day GA, GA+ and VIP passes are sold through Front Gate.<sup class="fn"><a href="#src-2">[2]</a></sup> It is 18+.<sup class="fn"><a href="#src-3">[3]</a></sup></p>
<p><strong>Best for:</strong> Bass and big-room fans who want one more mainstage day before the holidays end.</p>

<h3>Proper NYE / NYD: January 1, San Diego</h3>
<p>FNGRS CRSSD's two-day party at Petco Park leans house and techno. The full bill includes FISHER, Kaskade, Lane 8, Sara Landry, I Hate Models, Green Velvet, Eli Brown and a Cloonee, KETTAMA and Josh Baker b3b.<sup class="fn"><a href="#src-4">[4]</a></sup><sup class="fn"><a href="#src-5">[5]</a></sup> New Year's Day runs 2 p.m. to 10 p.m., and the event is 21+.<sup class="fn"><a href="#src-6">[6]</a></sup></p>
<p><strong>Best for:</strong> House heads who want a daytime set under the San Diego skyline.</p>

<h2 id="fresh-start">Fresh Start x Teletech: January 2, San Francisco</h2>
<p>This is the new one to watch. San Francisco's Fresh Start, which has run New Year's parties at The Midway since 2019, teamed up with hard techno brand Teletech for a single day on January 2.<sup class="fn"><a href="#src-7">[7]</a></sup> The party spreads across three venues: Pier 80 Warehouse, The Midway and 888 Garage.<sup class="fn"><a href="#src-8">[8]</a></sup></p>
<p>The lineup is heavy. I Hate Models, Eli Brown, Nico Moreno, Kruelty, Restricted, Onlynumbers and MADGRRL are all booked, and Samuel Moriero makes his San Francisco debut.<sup class="fn"><a href="#src-7">[7]</a></sup> A mystery artist is still under wraps.<sup class="fn"><a href="#src-8">[8]</a></sup></p>
<p><strong>Best for:</strong> Anyone who wants to start 2027 at 150 BPM. Check the age policy on the ticket page before you buy.</p>

<h2 id="rave-cruises">Rave Cruise Season</h2>
<p>The last two weeks of January belong to the boats. Two festivals at sea leave Miami just days apart.</p>

<h3>Groove Cruise Miami: January 21–25</h3>
<p>Groove Cruise, which calls itself the world's largest floating music festival, sails on Royal Caribbean's Allure of the Seas.<sup class="fn"><a href="#src-9">[9]</a></sup> This year's stop is Royal Beach Club on Paradise Island in the Bahamas, Royal Caribbean's new private beach.<sup class="fn"><a href="#src-10">[10]</a></sup> Adam Beyer, Eli Brown and KETTAMA lead the techno side, while BUNT. and Disco Lines bring the feel-good house.<sup class="fn"><a href="#src-9">[9]</a></sup></p>
<p>Here is the catch: it is sold out. Every cabin was gone 11 months early, before a single artist was named. Groove Cruise runs paid priority and free waitlists if you still want a shot.<sup class="fn"><a href="#src-9">[9]</a></sup></p>

<h3>EDSea: January 26–31</h3>
<p>Insomniac's EDC at sea skipped 2026 entirely and moved to January for steadier weather.<sup class="fn"><a href="#src-11">[11]</a></sup> The fourth sailing leaves Miami on the Norwegian Joy, runs nine stages and stops at Harvest Caye in Belize.<sup class="fn"><a href="#src-12">[12]</a></sup> The lineup mixes bass and house: Fatboy Slim, SLANDER, NGHTMRE, San Holo, Crankdat, Chris Lorenzo, Tape B, Matroda, Boys Noize, Walker &amp; Royce and ACRAZE.<sup class="fn"><a href="#src-12">[12]</a></sup> It is 21+.<sup class="fn"><a href="#src-13">[13]</a></sup></p>
<p>The ship was full when the lineup dropped, but cabins sometimes open up through Insomniac's First Available Program before sail date.<sup class="fn"><a href="#src-12">[12]</a></sup></p>
<p><strong>Which boat?</strong> Groove Cruise is the move for house and techno. EDSea is the one if you want SLANDER and bass drops on the pool deck.</p>

<h2 id="worth-the-trip">Worth the Trip: Igloofest</h2>
<p>If you can handle the cold, Montreal's <a href="/festivals/igloofest">Igloofest</a> runs outdoors in the Old Port from January 14 to February 6.<sup class="fn"><a href="#src-14">[14]</a></sup> January nights include Kaytranada on opening night (Jan 14), James Hype (Jan 15), Chris Lorenzo (Jan 16), Fatboy Slim (Jan 21), KETTAMA (Jan 22), Ninajirachi (Jan 23), Mosimann (Jan 28) and deadmau5 (Jan 30).<sup class="fn"><a href="#src-14">[14]</a></sup> Snowsuits are basically the dress code.</p>

<h2 id="january-tips">January Rave Tips</h2>
<ul>
  <li><strong>Pace yourself after NYE.</strong> Back-to-back nights on December 31 and January 1 are a lot. Sleep, eat a real meal and drink water between days.</li>
  <li><strong>On a cruise, the sun is the sneaky part.</strong> Pool decks and beach days add sun and heat on top of late nights. Wear sunscreen, keep water on you and take breaks in the shade.</li>
  <li><strong>At a winter outdoor event, dress in layers.</strong> Cold hides how much you're sweating, and dehydration can still happen. Keep your hands and feet warm and know where the warming areas are.</li>
  <li><strong>Find medical and harm reduction first.</strong> Every big event has a medical tent. Know where it is before the headliner, and never let a friend go it alone. Our <a href="/safety">safety guide</a> has more.</li>
</ul>
<p>That's January. February picks up with even more festivals, so keep an eye on the <a href="/calendar">calendar</a>. See you on the dance floor.</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">Insomniac, "Countdown NYE Will Expand to Two Days and Return to NOS Event Center for 2026 Festival": <a href="https://press.insomniac.com/blog/countdown-nye-will-expand-to-two-days-and-return-to-nos-event-center-for-2026-festival" target="_blank" rel="noopener">press.insomniac.com</a></li>
<li id="src-2">EDM Identity, "The Countdown NYE 2026 Lineup by Day Has Landed": <a href="https://edmidentity.com/2026/11/02/countdown-nye-2026-lineup-by-day/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-3">Insomniac, Countdown event listing: <a href="https://www.insomniac.com/events/our-world/countdown/" target="_blank" rel="noopener">insomniac.com</a></li>
<li id="src-4">EDM Identity, "PROPER NYE/NYD 2026 Lineup: Lane 8, Cloonee, Sara Landry, and More": <a href="https://edmidentity.com/2026/09/01/proper-nye-nyd-2026-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-5">EDM Identity, "PROPER NYE/NYD Reveals Phase Two Lineup for 2026 Edition": <a href="https://edmidentity.com/2026/10/15/proper-nye-nyd-2026-phase-2-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-6">KPBS, "FNGRS CRSSD presents PROPER NYE/NYD 2027": <a href="https://www.kpbs.org/events/ongoing/fngrs-crssd-presents-proper-nye-nyd-2027" target="_blank" rel="noopener">kpbs.org</a></li>
<li id="src-7">EDM Identity, "Fresh Start x Teletech 2027 Announces Massive Hard Techno Lineup": <a href="https://edmidentity.com/2026/09/15/fresh-start-x-teletech-2027-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-8">EDM.com, "Teletech and Fresh Start to Kick Off 2027 With Massive Techno Takeover in San Francisco": <a href="https://edm.com/events/teletech-fresh-start-takeover-san-francisco-2027-lineup/" target="_blank" rel="noopener">edm.com</a></li>
<li id="src-9">Groove Cruise, "Set Sail with the Sound of 2027: Groove Cruise Lineup Revealed": <a href="https://www.groovecruise.com/blog/groove-cruise-2027-lineup-announcement" target="_blank" rel="noopener">groovecruise.com</a></li>
<li id="src-10">Groove Cruise, 2027 itinerary: <a href="https://www.groovecruise.com/itinerary-2027" target="_blank" rel="noopener">groovecruise.com</a></li>
<li id="src-11">EDM Identity, "EDSea to Skip 2026, Will Return in 2027 with January Dates": <a href="https://edmidentity.com/?p=270352" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-12">EDM.com, "Boys Noize, Fatboy Slim, NGHTMRE and More Setting Sail for EDSea 2027": <a href="https://edm.com/events/edsea-lineup-2027" target="_blank" rel="noopener">edm.com</a></li>
<li id="src-13">Insomniac, Miami 21+ festival listings (EDSea 2027): <a href="https://www.insomniac.com/events/miami-fl/21/" target="_blank" rel="noopener">insomniac.com</a></li>
<li id="src-14">The Music Universe, "Igloofest Unleashes 2027 Montreal Lineup": <a href="https://themusicuniverse.com/igloofest-unleashes-2027-montreal-lineup/" target="_blank" rel="noopener">themusicuniverse.com</a></li>
</ol>
`
  },
{
  id: 'plurgasm-temu-rave-picks',
  title: 'PLURGASM Picks on Temu: Rave Gear Without the Markup',
  slug: 'plurgasm-temu-rave-picks',
  author: 'PLURGASM',
  authorHandle: '@plurgasm',
  date: '2026-12-09',
  category: 'fashion',
  coverImage: 'images/blog/temu-rave-picks-cover.webp',
  excerpt: 'Tons of ravers already shop Temu. We dug through the noise and built a storefront of well-reviewed rave pieces so you can skip the scroll and the markup.',
  published: true,
  featured: false,
  body: `
<p class="disclosure"><strong>Heads up:</strong> this post links to our Temu storefront. If you buy through it, PLURGASM earns a commission at no extra cost to you. It helps keep the calendars and guides free.</p>

<p>Let's be real. A lot of ravers already shop on Temu. Kandi, LED gear, festival tops, hydration packs, all of it. The prices are hard to ignore when you're already paying for tickets, travel, and a hotel split five ways.</p>

<p>The problem is the scroll. Temu has millions of listings, and plenty of them are junk. You can lose an hour digging and still end up with a top that fits like a sandwich bag.</p>

<h2>The Part Nobody Tells You</h2>

<p>Here's something worth knowing. Many smaller online rave shops don't make their own products. They source from the same overseas factories, then resell with a big markup on a nice-looking Shopify site. That's a normal business model, and some of those shops add real value with sizing help, fast shipping, or quality checks.</p>

<p>But it means the well-reviewed item you find on Temu is often the same piece, or a near twin, of what you'd pay two or three times more for somewhere else. Not always. Sometimes. And the reviews are how you tell which is which.</p>

<h2>So We Did the Digging</h2>

<p>Instead of making you sort through endless listings, we built a PLURGASM storefront on Temu. It's a curated set of rave picks that are actually worth a look. We focus on items with solid reviews and real buyer photos, and we skip the stuff that looks sketchy.</p>

<p>Some of what you'll find:</p>
<ul>
  <li><strong>Glow-in-the-dark kandi cuffs.</strong> Stack them, trade them, or wear the whole arm.</li>
  <li><strong>Washed graphic tees.</strong> Gothic and metal-style prints that fit right in at a bass set.</li>
  <li><strong>Festival accessories.</strong> The small stuff you forget until the night before.</li>
</ul>

<p><a class="btn" href="https://temu.to/k/pn85c8m4h9l" target="_blank" rel="sponsored noopener">Shop the PLURGASM Storefront</a></p>

<p>New users can often grab a coupon bundle when they sign up through the link. Offers change, so check what's live when you click.</p>

<h2>How to Shop Temu Like a Pro</h2>

<ul>
  <li><strong>Read the reviews with photos.</strong> Buyer pics tell you more than the listing ever will.</li>
  <li><strong>Check the sizing chart.</strong> Sizes often run small. Measure yourself and compare.</li>
  <li><strong>Order early.</strong> Shipping can take a week or two. Don't wait until festival week.</li>
  <li><strong>Skip anything you put in your body.</strong> For earplugs, hydration gear, and anything safety related, stick with brands you trust. Our <a href="safety.html">harm reduction page</a> has good places to start.</li>
</ul>

<p>Cheap gear is great. Cheap gear that holds up for a full weekend is better. That's the whole point of the picks.</p>

<p>See you on the rail. 💜</p>
`
},
  {
    id: 'backlinks-for-rave-brands-vendors',
    title: 'Backlinks for Rave Brands and Vendors: How to Earn Good Ones',
    seoTitle: 'Backlinks for Rave Brands and Vendors',
    slug: 'backlinks-for-rave-brands-vendors',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-12-01',
    category: 'culture',
    coverImage: '/images/blog/backlinks-for-rave-brands-vendors.webp',
    excerpt: 'What backlinks are, why they matter, and how rave brands and festival vendors can earn good ones without getting into trouble with Google.',
    published: true,
    featured: false,
    body: `
<p>You make great festival outfits, light-up gear or late-night food. But when a raver searches for what you sell, does your site show up? A big part of that answer comes down to backlinks. Here's what they are, why they matter, and how to earn good ones in the rave scene without getting into trouble with Google.</p>

<h2>What is a backlink?</h2>
<p>A backlink is a link from someone else's website to yours. If a festival blog writes about your kandi shop and links to it, that's a backlink.</p>
<p>Search engines treat links a bit like recommendations. Google describes links as one of the ways it discovers new pages and figures out which pages are relevant.<sup class="fn"><a href="#src-1">[1]</a></sup> A link from a site that's trusted and on-topic tells Google your site is worth showing to people who care about that topic.</p>

<h2>What backlinks actually do for you</h2>
<ul>
  <li><strong>Help Google find you.</strong> New sites with no links pointing to them can take a long time to get noticed.</li>
  <li><strong>Build trust over time.</strong> Links from real, relevant sites help show that people in your scene vouch for you.</li>
  <li><strong>Send real visitors.</strong> This is the part people forget. A link in front of the right audience sends people who already want what you sell, whether or not it helps your Google ranking.</li>
  <li><strong>Give you proof to share.</strong> Being featured somewhere gives you something to post, pin, or send to festival organizers when you apply to vend.</li>
</ul>

<h2>A quick word on "domain authority"</h2>
<p>You'll see SEO tools give sites an "authority" score. Those scores come from third-party SEO companies, not from Google. They're useful for comparing sites, but they aren't something Google uses. Focus on getting links from sites your customers actually read, and the scores tend to follow.</p>

<h2>The links that can hurt you</h2>
<p>Not every link helps. Google's spam policies call out links made mainly to manipulate rankings. That includes:<sup class="fn"><a href="#src-2">[2]</a></sup></p>
<ul>
  <li>Paying for links, or trading free products for links, without labeling them</li>
  <li>Heavy "you link to me, I'll link to you" swaps</li>
  <li>Low-quality directories and spammy link networks</li>
  <li>Sponsored posts that pass ranking credit or stuff keywords into the link text</li>
</ul>
<p>Paid placements themselves are fine. Google says buying ads and sponsorships is a normal part of the web, as long as the links are marked with <code>rel="sponsored"</code> or <code>rel="nofollow"</code>.<sup class="fn"><a href="#src-2">[2]</a></sup><sup class="fn"><a href="#src-3">[3]</a></sup> Those labeled links still send traffic and get your name out. They just don't pass ranking credit, and that's how it should be.</p>
<p>So be careful with anyone who promises "dofollow backlinks" for a fee. That's the kind of deal Google's policy warns against.</p>

<h2>How to earn good backlinks in the rave scene</h2>
<p>The best links come from people who genuinely want to talk about you. A few ideas that work well for rave brands and vendors:</p>
<ul>
  <li><strong>Get listed where ravers look.</strong> Rave brand directories, festival vendor pages and local scene guides are natural places for a link.</li>
  <li><strong>Work with creators.</strong> Send gear to rave TikTokers or Instagram creators you actually like. If they post about it on their own sites or link trees, great. Just make sure any paid or gifted posts are disclosed.</li>
  <li><strong>Vend and get named.</strong> Festivals and promoters often list vendors on their sites or socials. Ask to be included, and link back to that page from your own site.</li>
  <li><strong>Support the community.</strong> Sponsoring a local rave meetup, a kandi-making night or a harm reduction table often earns a thank-you link and goodwill.</li>
  <li><strong>Make something worth linking to.</strong> A sizing guide for rave outfits, a festival packing checklist or a behind-the-scenes post about your food truck gives other sites a reason to link to you.</li>
  <li><strong>Pitch local press.</strong> Local news and city blogs love stories about small businesses at big events.</li>
</ul>

<h2>Festival food vendors: this applies to you too</h2>
<p>If you run a food truck or vendor booth, festival organizers often search you up before they book you. A website with a few real features and mentions, plus links from event pages you've worked, looks a lot more established than an Instagram page alone. Keep a "Featured In" or "Where We've Served" section on your site and link to each one.</p>

<h2>How to work with PLURGASM</h2>
<p>PLURGASM covers US festivals, rave culture and the brands that keep the scene going. Here's how you can get in front of our readers:</p>
<ul>
  <li><strong>Free brand directory listing.</strong> <a href="/submit">Submit your brand</a> for a free review. If it's a fit for the rave community, we'll add you to our <a href="/brands">brand directory</a> with a link to your site.</li>
  <li><strong>Paid features and partner tiers.</strong> Want more visibility? Our paid options include featured placements and festival spotlight articles. Paid links are marked as sponsored, as Google requires. You still get exposure to ravers, a link people can click, and content you can share on your own channels. See <a href="/partners">Partner With Us</a>.</li>
  <li><strong>Write for us.</strong> Have a story about rave culture, festival life or the scene? <a href="/submit-article">Pitch us an article</a>. We publish pieces on their merit, not as link placements.</li>
</ul>
<p>We'll always be upfront about what we can and can't do. We can't get you booked at a festival or guarantee a Google ranking. What we can do is put your brand in front of people who love this scene.</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">Google Search Central, "SEO link best practices for Google": <a href="https://developers.google.com/search/docs/crawling-indexing/links-crawlable" target="_blank" rel="noopener">developers.google.com</a></li>
<li id="src-2">Google Search Central, "Spam policies for Google web search" (Link spam): <a href="https://developers.google.com/search/docs/essentials/spam-policies#link-spam" target="_blank" rel="noopener">developers.google.com</a></li>
<li id="src-3">Google Search Central, "Qualify your outbound links to Google": <a href="https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" target="_blank" rel="noopener">developers.google.com</a></li>
</ol>
`
  },
  {
    id: 'this-month-in-edm-november-2026',
    title: 'This Month in EDM: November 2026',
    seoTitle: 'This Month in EDM: November 2026',
    slug: 'this-month-in-edm-november-2026',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-11-30',
    category: 'festival-news',
    coverImage: '/images/blog/this-month-in-edm-november-2026.webp',
    excerpt: 'John Summit doubles up at the LA Coliseum, Spotify fights AI fakes, Justice scores GTA VI, Armin Only returns and more. Here\'s everything that mattered in dance music this November.',
    published: true,
    featured: false,
    body: `
<p>November was a big month for dance music. A house DJ is now selling out stadiums, the biggest video game in years shipped with an electronic score, and two of the scene's legends got major news. Here's your recap of what mattered this month.</p>

<h2>John Summit adds a second night at the LA Coliseum</h2>
<p>John Summit's December 12 show at the Los Angeles Memorial Coliseum sold out, so he added a second night on Friday, December 11. The two shows close out his CTRL ESCAPE Tour, the biggest headline run of his career.<sup class="fn"><a href="#src-1">[1]</a></sup></p>
<p>The extra date makes Summit only the sixth artist ever to book two or more shows at the Coliseum.<sup class="fn"><a href="#src-1">[1]</a></sup> Both nights also double as a holiday toy drive with the Los Angeles Fire Department, so fans are asked to bring a new, unwrapped toy.<sup class="fn"><a href="#src-2">[2]</a></sup></p>
<p>A few years ago he was playing clubs. Now he's playing a stadium on back-to-back nights. If you still need proof that house music has gone mainstream in the US, this is it.</p>

<h2>Spotify lets every artist block fake releases under their name</h2>
<p>Spotify opened its Artist Profile Protection feature to all artists on November 17, after testing it in beta since March.<sup class="fn"><a href="#src-3">[3]</a></sup> Artists can turn it on in Spotify for Artists and get a heads up when new music is delivered under their name. If a release isn't theirs, they can remove it from their profile, their stats and their fans' recommendations.<sup class="fn"><a href="#src-3">[3]</a></sup><sup class="fn"><a href="#src-4">[4]</a></sup></p>
<p>There's a catch. Artists have 28 days after a release goes live to act, and the tool doesn't delete AI tracks from Spotify entirely. It just cuts them off from the real artist's page.<sup class="fn"><a href="#src-3">[3]</a></sup></p>
<p>This matters a lot for bass and underground producers, who often find AI knockoffs or mislabeled uploads sitting on their profiles. If you follow smaller artists, you should see fewer fake tracks in your Release Radar.</p>

<h2>GTA VI is out, and dance music is all over it</h2>
<p>Grand Theft Auto VI launched on November 19 alongside <em>Grand Theft Auto VI: The Album</em>, a 34-track soundtrack made with Atlantic Records.<sup class="fn"><a href="#src-5">[5]</a></sup> Fred again.. is among the artists on it.<sup class="fn"><a href="#src-6">[6]</a></sup></p>
<p>The bigger news for ravers is Justice. The French duo composed the game's entire original score, which drops as its own 30-track album on December 11.<sup class="fn"><a href="#src-5">[5]</a></sup><sup class="fn"><a href="#src-7">[7]</a></sup> Singles out now include "Flower in a Hurricane" with Tame Impala, SZA and King Gizzard &amp; The Lizard Wizard, plus "Pusher" with Gesaffelstein.<sup class="fn"><a href="#src-7">[7]</a></sup></p>
<p>Justice is also throwing a Rockstar-backed club night, "Grand Theft Auto VI: A Night With Justice," at Mia Mao in Paris.<sup class="fn"><a href="#src-8">[8]</a></sup></p>

<h2>Armin Only is back with a new album, AWAKE</h2>
<p>For the first time in 10 years, Armin van Buuren is bringing back Armin Only, his solo show that runs open to close. The new world tour, <em>Armin Only: AWAKE</em>, premieres on February 26, 2027, as the opening night of A State of Trance at Rotterdam Ahoy.<sup class="fn"><a href="#src-9">[9]</a></sup></p>
<p>He's releasing a new 36-track, two-sided album called <em>AWAKE</em> on the same day.<sup class="fn"><a href="#src-9">[9]</a></sup> More tour dates are coming, so trance fans in the US should keep an eye out.</p>

<h2>Martin Garrix sets his album MARTY for March</h2>
<p>Martin Garrix confirmed that <em>MARTY</em> will be out March 5, 2027, on STMPD RCRDS and Darkroom Records. It has 14 tracks, including his collaborations "Repeat It" with Ed Sheeran and "Fireflies" with U2.<sup class="fn"><a href="#src-10">[10]</a></sup></p>

<h2>Carl Cox receives his OBE at Windsor Castle</h2>
<p>On November 10, Prince William presented Carl Cox with his OBE at Windsor Castle. It honors nearly 50 years of service to electronic music and club culture.<sup class="fn"><a href="#src-11">[11]</a></sup> Cox was named in the King's Birthday Honours list back in June.<sup class="fn"><a href="#src-11">[11]</a></sup></p>
<p>"Music has been my whole life," Cox said.<sup class="fn"><a href="#src-12">[12]</a></sup> For a DJ who started out doing mobile gigs as a teenager, this one is huge for the whole scene.</p>

<h2>David Guetta will close Creamfields' 30th anniversary</h2>
<p>David Guetta is bringing his MONOLITH show to Creamfields 2027, closing the festival's Sunday on the ARC Stage.<sup class="fn"><a href="#src-13">[13]</a></sup> MONOLITH started at Ushuaïa Ibiza in 2023. Earlier this year, it sold out three nights at Stade de France for more than 240,000 people.<sup class="fn"><a href="#src-13">[13]</a></sup> The same edition also has Martin Garrix b2b Alesso on Saturday.<sup class="fn"><a href="#src-13">[13]</a></sup></p>

<h2>What to watch in December</h2>
<ul>
  <li><strong>December 11:</strong> Justice's <em>GTA VI Original Score</em> album drops, and John Summit plays his first Coliseum night</li>
  <li><strong>December 12:</strong> John Summit's sold-out CTRL ESCAPE Tour finale in LA</li>
</ul>
<p>Planning your 2027 festival season? Check out our <a href="/calendar">festival calendar</a>, and shop festival fits in our <a href="/brands">rave brand directory</a>.</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">EDMTunes, "John Summit Adds Second LA Coliseum Show After Sellout": <a href="https://www.edmtunes.com/2026/11/25/john-summit-second-la-coliseum-show/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-2">Digital Music News, "John Summit Quickly Sells Out LA's Coliseum and Adds Another Show": <a href="https://www.digitalmusicnews.com/2026/11/23/john-summit-la-coliseum-sellout/" target="_blank" rel="noopener">digitalmusicnews.com</a></li>
<li id="src-3">Spotify for Artists, "Introducing Artist Profile Protection": <a href="https://artists.spotify.com/blog/introducing-artist-profile-protection" target="_blank" rel="noopener">artists.spotify.com</a></li>
<li id="src-4">EDMTunes, "Spotify Lets All Artists Remove Their Names From AI Fakes": <a href="https://www.edmtunes.com/2026/11/20/spotify-lets-all-artists-remove-their-names-from-ai-fakes/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-5">ABC News, "Everything to know about the GTA 6 album": <a href="https://abcnews.com/culture/story/gta-6-album/?id=138117657" target="_blank" rel="noopener">abcnews.com</a></li>
<li id="src-6">DJ Mag, "GTA VI full soundtrack announced featuring Fred again.., PinkPantheress, more": <a href="https://djmag.com/news/gta-vi-full-soundtrack-announced-featuring-fred-again-pinkpantheress-more" target="_blank" rel="noopener">djmag.com</a></li>
<li id="src-7">Rockstar Games, "Grand Theft Auto VI Music": <a href="https://www.rockstargames.com/VI/music" target="_blank" rel="noopener">rockstargames.com</a></li>
<li id="src-8">YourEDM, "Justice Announces Special GTA VI Event in Paris": <a href="https://www.youredm.com/2026/11/30/justice-announces-special-gta-vi-event-in-paris/" target="_blank" rel="noopener">youredm.com</a></li>
<li id="src-9">FindYourSounds, "Armin van Buuren brings Armin Only back and announces new album AWAKE" (official press release): <a href="https://findyoursounds.com/armin-van-buuren-brings-armin-only-back-for-its-first-world-tour-in-10-years-and-announces-new-album-awake/" target="_blank" rel="noopener">findyoursounds.com</a></li>
<li id="src-10">YourEDM, "Martin Garrix Announces New Album MARTY for March 2027": <a href="https://www.youredm.com/2026/11/27/martin-garrix-announces-new-album-marty-for-march-2027-2/" target="_blank" rel="noopener">youredm.com</a></li>
<li id="src-11">DJ Mag, "Carl Cox awarded OBE by Prince William at Windsor Castle": <a href="https://djmag.com/news/carl-cox-awarded-obe-prince-william-windsor-castle" target="_blank" rel="noopener">djmag.com</a></li>
<li id="src-12">EDM Identity, "Carl Cox Receives OBE at Windsor Castle": <a href="https://edmidentity.com/2026/11/13/carl-cox-obe-prince-william/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-13">EDMTunes, "David Guetta Will Headline Creamfields 2027 With MONOLITH Show": <a href="https://www.edmtunes.com/2026/11/27/david-guetta-will-headline-creamfields-2027-with-monolith-show/" target="_blank" rel="noopener">edmtunes.com</a></li>
</ol>
`
  },
  {
    id: 'hottest-djs-2026-top-5-men-women',
    title: 'The Hottest DJs of 2026: Our Top 5 Men and Top 5 Women',
    seoTitle: 'Hottest DJs 2026: Top 5 Men & Top 5 Women Right Now',
    slug: 'hottest-djs-2026-top-5-men-women',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-11-21',
    category: 'culture',
    coverImage: '/images/blog/hottest-djs-2026-top-5-men-women.webp',
    excerpt: 'Our totally biased, completely unscientific ranking of the hottest DJs of 2026. Buzz, stage presence and style: Dom Dolla, John Summit, Sara Landry, Peggy Gou, Alyssa Jolee and more.',
    published: true,
    featured: false,
    body: `
<p>This is an opinion piece, and a fun one. "Hottest" here means two things at once: who has the most heat in 2026 (stadium shows, sold-out runs, surprise albums) and who brings the most presence and style to the booth. We ranked five men and five women. You will disagree with us, and that is the point.</p>

<div class="post-toc" role="navigation" aria-label="In this list">
  <p class="post-toc-title">In This List</p>
  <ul>
    <li><a href="#how-we-ranked">How We Ranked Them</a></li>
    <li><a href="#top-5-men">Top 5 Men</a></li>
    <li><a href="#top-5-women">Top 5 Women</a></li>
    <li><a href="#who-did-we-miss">Who Did We Miss?</a></li>
  </ul>
</div>

<h2 id="how-we-ranked">How We Ranked Them</h2>
<ul>
  <li><strong>The buzz:</strong> big 2026 moments like headline debuts, arena tours, new albums and festival slots.</li>
  <li><strong>The presence:</strong> how much energy they put into a room. You know it when you see it.</li>
  <li><strong>The style:</strong> the look, the swagger, the whole package.</li>
</ul>
<p>Every fact below is sourced. The rankings are pure PLURGASM opinion.</p>

<h2 id="top-5-men">Top 5 Men</h2>

<h3>1. Dom Dolla</h3>
<p>Nobody had a bigger year at home. Dom Dolla headlined Melbourne's Marvel Stadium on September 24, a homecoming that followed his sold-out Allianz Stadium debut in Sydney in December 2025<sup class="fn"><a href="#src-1">[1]</a></sup>. Next up is his biggest standalone headline show yet, at Auckland Domain in New Zealand on February 6, 2027<sup class="fn"><a href="#src-2">[2]</a></sup>.</p>
<p><strong>Why he's #1:</strong> stadium-level fame, and he still plays like he is in a sweaty club. Easy pick.</p>

<h3>2. John Summit</h3>
<p>John Summit went all in on 2026 with his album <em>CTRL ESCAPE</em> and a North American arena tour of the same name, running October 1 to December 4 with stops at TD Garden, United Center and Barclays Center<sup class="fn"><a href="#src-3">[3]</a></sup>. He also played Kinetic Field at EDC Las Vegas in May<sup class="fn"><a href="#src-4">[4]</a></sup>.</p>
<p><strong>Why he's here:</strong> the everyman-turned-arena-headliner story, plus a crowd that sings every word back to him.</p>

<h3>3. Mau P</h3>
<p>Mau P just announced his first arena tour behind his debut album, <em>Generation Rebrand</em>, due in spring 2027. It includes an open-to-close set at BMO Stadium in Los Angeles in January 2027 and a March 6 headline show at Madison Square Garden, which EDM Identity reports is the first single-headliner show for a dance music act at the venue<sup class="fn"><a href="#src-5">[5]</a></sup>.</p>
<p><strong>Why he's here:</strong> tech house's biggest glow-up. Same guy who made big room bangers as Maurice West, now headlining the Garden.</p>

<h3>4. Sammy Virji</h3>
<p>Sammy Virji surprise-dropped his third album, <em>Open Late</em>, on October 21, revealing it at a pop-up party at 93 Feet East in London<sup class="fn"><a href="#src-6">[6]</a></sup>. Days earlier he headlined Red Rocks on October 16, with Confidence Man (DJ set), Oppidan and Sam Alfred in support<sup class="fn"><a href="#src-7">[7]</a></sup>.</p>
<p><strong>Why he's here:</strong> UK garage's main character. Effortlessly cool, and he makes it look easy.</p>

<h3>5. KETTAMA</h3>
<p>KETTAMA played Circuit Grounds at EDC Las Vegas in May<sup class="fn"><a href="#src-4">[4]</a></sup>, and he closes the year in one of the biggest house sets on the calendar: a b3b with Cloonee and Josh Baker at Proper NYE / NYD in San Diego<sup class="fn"><a href="#src-8">[8]</a></sup>. See every New Year's festival in our <a href="/posts/december-2026-raves-nye-festivals/">December 2026 raves guide</a>.</p>
<p><strong>Why he's here:</strong> Relentless energy and that grin behind the decks. The b3b sets alone earn him a spot.</p>

<h2 id="top-5-women">Top 5 Women</h2>

<h3>1. Sara Landry</h3>
<p>The Austin-based hard techno queen made her long-awaited Red Rocks debut on October 10, sharing the bill with Pendulum, Supergloss and Lorely Mur<sup class="fn"><a href="#src-9">[9]</a></sup>. She is also on the Proper NYE / NYD bill in San Diego to close out the year<sup class="fn"><a href="#src-8">[8]</a></sup>.</p>
<p><strong>Why she's #1:</strong> nobody owns a stage like she does. Dark, fast and impossible to look away from.</p>

<h3>2. Peggy Gou</h3>
<p>Peggy Gou, the Incheon-born DJ behind "(It Goes Like) Nanana," headlined the Saturday night concert at LIV Golf Korea in Busan on May 30<sup class="fn"><a href="#src-10">[10]</a></sup>. She also played Neon Garden at EDC Las Vegas, including a b2b with KI/KI<sup class="fn"><a href="#src-4">[4]</a></sup>.</p>
<p><strong>Why she's here:</strong> she was dubbed the "world's hippest DJ" for a reason<sup class="fn"><a href="#src-11">[11]</a></sup>. A real fashion icon, and her sets are still a party.</p>

<h3>3. Indira Paganotto</h3>
<p>The Spanish DJ, born in the Canary Islands and raised in Madrid, runs her own label, Artcore, and has collaborated with Armin van Buuren on "Dragon"<sup class="fn"><a href="#src-12">[12]</a></sup>. In 2026 she brought her psychedelic, trance-tinged techno to Neon Garden at EDC Las Vegas<sup class="fn"><a href="#src-4">[4]</a></sup>.</p>
<p><strong>Why she's here:</strong> pure fire energy behind the decks. When she plays, the whole crowd locks in.</p>

<h3>4. Mary Droppinz</h3>
<p>Mary Droppinz had a stacked 2026. Her festival run included Okeechobee, EDC Las Vegas, Project Glow, Electric Forest, HARD Summer, North Coast, EDC Korea and III Points<sup class="fn"><a href="#src-13">[13]</a></sup>, including a Basspod set at EDC<sup class="fn"><a href="#src-4">[4]</a></sup>. She is also booked for Jackpot in Las Vegas and HiJinx in Philadelphia this December<sup class="fn"><a href="#src-14">[14]</a></sup>.</p>
<p><strong>Why she's here:</strong> bass music's hardest-working woman, and she always looks like she is having the time of her life.</p>

<h3>5. Alyssa Jolee</h3>
<p>Repping Long Beach, Alyssa Jolee is one of the names most tied to West Coast hard techno right now<sup class="fn"><a href="#src-15">[15]</a></sup>. She played the Wasteland stage at EDC Las Vegas in May<sup class="fn"><a href="#src-4">[4]</a></sup>, and she is booked for Toxic Winter in San Francisco on February 5 and 6, 2027<sup class="fn"><a href="#src-15">[15]</a></sup>. Follow her at <a href="https://www.instagram.com/alyssajmo/" target="_blank" rel="noopener">@alyssajmo</a>.</p>
<p><strong>Why she's here:</strong> our rising-star pick. Big style, harder kicks, and a SoCal following that keeps growing.</p>

<h2 id="who-did-we-miss">Who Did We Miss?</h2>
<p>This list is all love and all opinion. Every DJ here earned their spot with the music first. Think we got it wrong? Tell us who belongs on the list at <a href="https://x.com/PlurgasmHQ" target="_blank" rel="noopener">@PlurgasmHQ</a> or <a href="mailto:beastmodebass7@gmail.com">beastmodebass7@gmail.com</a>.</p>
<p>Want to see them live? Check the <a href="/calendar#rave-schedule-2027">2027 rave schedule</a> for every festival by month, or find out what genre your favorite bass artist plays in our <a href="/posts/what-genre-is-bass-artist-directory/">bass artist genre directory</a>.</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">Frontier Touring, "Dom Dolla reveals line up for his Marvel Stadium homecoming": <a href="https://www.frontiertouring.com/news/dom-dolla-reveals-line-up-for-his-marvel-stadium-homecoming" target="_blank" rel="noopener">frontiertouring.com</a></li>
<li id="src-2">Rova, "Dom Dolla announces record headline show in New Zealand for 2027": <a href="https://www.rova.nz/events/dom-dolla-announces-record-headline-show-in-new-zealand-for-2027" target="_blank" rel="noopener">rova.nz</a></li>
<li id="src-3">Consequence, "John Summit Announces CTRL ESCAPE Arena Tour": <a href="https://concerts.consequence.net/articles/john-summit-ctrl-escape-2026-north-american-arena-tour" target="_blank" rel="noopener">consequence.net</a></li>
<li id="src-4">EDC Las Vegas, "2026 Lineup": <a href="https://lasvegas.edc.com/lineup/" target="_blank" rel="noopener">lasvegas.edc.com</a></li>
<li id="src-5">EDM Identity, "Mau P To Play First-Ever Open-to-Close Set At Madison Square Garden": <a href="https://edmidentity.com/2026/11/18/mau-p-generation-rebrand-arena-tour/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-6">Beatportal, "Sammy Virji Releases Surprise New Album 'Open Late'": <a href="https://www.beatportal.com/articles/1691841-sammy-virji-releases-surprise-new-album-open-late" target="_blank" rel="noopener">beatportal.com</a></li>
<li id="src-7">Red Rocks Amphitheatre, "Sammy Virji": <a href="https://www.redrocksonline.com/events/sammy-virji-1330899/" target="_blank" rel="noopener">redrocksonline.com</a></li>
<li id="src-8">EDMTunes, "Proper NYE/NYD Returns for a Two-Day New Year Celebration": <a href="https://www.edmtunes.com/2026/09/02/proper-nye-nyd-returns-for-a-two-day-new-year-celebration/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-9">Ground News, "Sara Landry announces long-awaited Red Rocks debut": <a href="https://ground.news/article/sara-landry-announces-long-awaited-red-rocks-debut" target="_blank" rel="noopener">ground.news</a></li>
<li id="src-10">LIV Golf, "International DJ Peggy Gou to headline Saturday night concert at LIV Golf Korea": <a href="https://www.livgolf.com/news/peggy-gou-to-headline-saturday-concert-at-liv-golf-korea" target="_blank" rel="noopener">livgolf.com</a></li>
<li id="src-11">Lifestyle.INQ, "Dubbed the 'world's hippest DJ,' Peggy Gou's style is as cool as her tunes": <a href="https://lifestyle.inquirer.net/342982/dubbed-the-worlds-hippest-dj-peggy-gous-style-is-as-cool-as-her-tunes/" target="_blank" rel="noopener">inquirer.net</a></li>
<li id="src-12">Wikipedia, "Indira Paganotto": <a href="https://en.wikipedia.org/wiki/Indira_Paganotto" target="_blank" rel="noopener">wikipedia.org</a></li>
<li id="src-13">Music Festival Wizard, "Mary Droppinz Tour Dates": <a href="https://www.musicfestivalwizard.com/artist/mary-droppinz/" target="_blank" rel="noopener">musicfestivalwizard.com</a></li>
<li id="src-14">JamBase, "Mary Droppinz Tickets and Tour Dates": <a href="https://www.jambase.com/band/mary-droppinz" target="_blank" rel="noopener">jambase.com</a></li>
<li id="src-15">Insomniac, "Alyssa Jolee": <a href="https://insomniac.com/music/artists/alyssa-jolee" target="_blank" rel="noopener">insomniac.com</a></li>
</ol>
`
  },
  {
    id: 'december-2026-raves-nye-festivals',
    title: 'December 2026 Raves & NYE Festivals: Every Big US Event Left This Year',
    seoTitle: 'December 2026 Raves & NYE Festivals: Every US Event',
    slug: 'december-2026-raves-nye-festivals',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-11-19',
    category: 'festival-news',
    coverImage: '/images/blog/december-2026-raves-nye-festivals.webp',
    excerpt: 'Every big US rave left in 2026: Jackpot over Christmas weekend, then Decadence, Lights All Night, HiJinx, Eternal, To The Future, Countdown and Proper for New Year\'s Eve. Dates, lineups and which one fits your sound.',
    published: true,
    featured: true,
    body: `
<p>2026 is not done yet. There is still a bass festival in Las Vegas over Christmas weekend, and then the biggest run of the winter: eight multi-day New Year's Eve festivals across seven states from December 30 to January 1. Here is every big US rave left this year, with dates, lineups and which one fits your sound.</p>

<div class="post-toc" role="navigation" aria-label="In this guide">
  <p class="post-toc-title">In This Guide</p>
  <ul>
    <li><a href="#at-a-glance">At a Glance</a></li>
    <li><a href="#november">November Recap</a></li>
    <li><a href="#christmas-weekend">Christmas Weekend</a></li>
    <li><a href="#nye-festivals">NYE Festivals, Coast to Coast</a></li>
    <li><a href="#pick-your-nye">Which NYE Fits Your Sound?</a></li>
    <li><a href="#nye-tips">NYE Rave Tips</a></li>
  </ul>
</div>

<h2 id="at-a-glance">At a Glance</h2>
<table class="sch-table">
  <thead><tr><th>Dates</th><th>Festival</th><th>City</th><th>Top of the Bill</th></tr></thead>
  <tbody>
    <tr><td data-l="Dates">Dec 26–27</td><td data-l="Festival">Jackpot Festival</td><td data-l="City">Las Vegas, NV</td><td data-l="Top of the Bill">GRiZ, Ganja White Night, Crankdat, Levity</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Festival">Decadence Colorado</td><td data-l="City">Denver, CO</td><td data-l="Top of the Bill">Alesso, DJ Snake, Marshmello, Excision</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Festival">Decadence Arizona</td><td data-l="City">Avondale, AZ</td><td data-l="Top of the Bill">Chris Lake, Disclosure (DJ set), SLANDER, Zomboy</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Festival">Lights All Night</td><td data-l="City">Dallas, TX</td><td data-l="Top of the Bill">Tiësto, Chris Lake, Subtronics, Gryffin</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Festival">HiJinx</td><td data-l="City">Philadelphia, PA</td><td data-l="Top of the Bill">Subtronics, Excision b2b Wooli, Tape B</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Festival">Eternal NYE</td><td data-l="City">Orlando, FL</td><td data-l="Top of the Bill">Zeds Dead, RL Grime, KNOCK2, LSDREAM</td></tr>
    <tr><td data-l="Dates">Dec 30–31</td><td data-l="Festival">To The Future</td><td data-l="City">Nashville, TN</td><td data-l="Top of the Bill">GRiZ, Tape B, TroyBoi</td></tr>
    <tr><td data-l="Dates">Dec 31 – Jan 1</td><td data-l="Festival">Countdown NYE</td><td data-l="City">San Bernardino, CA</td><td data-l="Top of the Bill">Alesso, DJ Snake, Marshmello, Subtronics</td></tr>
    <tr><td data-l="Dates">Dec 31 – Jan 1</td><td data-l="Festival">Proper NYE / NYD</td><td data-l="City">San Diego, CA</td><td data-l="Top of the Bill">FISHER, Kaskade, Four Tet b2b Tiga, Lane 8, Cloonee b3b KETTAMA b3b Josh Baker</td></tr>
  </tbody>
</table>
<p>Every event here is also on the <a href="/calendar">PLURGASM festival calendar</a>, where you can filter by region or find the closest one to you.</p>

<h2 id="november">November Recap</h2>
<h3>Dreamstate SoCal: November 20–21, Long Beach</h3>
<p>Insomniac's trance festival has wrapped for 2026. It was booked at the Queen Mary Waterfront with an Above &amp; Beyond Anjunabeats Classics set on the bill<sup class="fn"><a href="#src-1">[1]</a></sup>, and that set delivered, according to EDMTunes' review<sup class="fn"><a href="#src-15">[15]</a></sup>. Dreamstate returns to Long Beach on November 19–20, 2027<sup class="fn"><a href="#src-16">[16]</a></sup>.</p>

<h2 id="christmas-weekend">Christmas Weekend</h2>
<h3>Jackpot Festival: December 26–27, Las Vegas</h3>
<p>Jackpot is the bridge between Christmas and NYE, and it has a new home this year. The Downtown Las Vegas Events Center closed, so the festival moves to The Llama Lot near 9th and Fremont, a former Life Is Beautiful site<sup class="fn"><a href="#src-2">[2]</a></sup>. The bill is heavy on bass: GRiZ, Ganja White Night, Crankdat and Levity, with ALLEYCVT and Whethan as special guests<sup class="fn"><a href="#src-3">[3]</a></sup>.</p>

<h2 id="nye-festivals">NYE Festivals, Coast to Coast</h2>
<p>Most NYE festivals now run two nights. Six of the eight below go December 30 and 31. Countdown and Proper go December 31 into New Year's Day.</p>

<h3>Decadence Colorado: December 30–31, Denver</h3>
<p>Global Dance and AEG Presents Rocky Mountains bring Decadence back to the Colorado Convention Center. It has one of the most mainstage-heavy lineups of the NYE run: Alesso, DJ Snake, Marshmello, Excision, GRiZ, Seven Lions, Zeds Dead and Lane 8<sup class="fn"><a href="#src-4">[4]</a></sup>. It is fully indoors, which matters in Denver in December.</p>

<h3>Decadence Arizona: December 30–31, Phoenix Raceway</h3>
<p>Relentless Beats' Arizona edition leans toward house and techno this year. Chris Lake, Eli Brown, I Hate Models, Patrick Topping and Polo &amp; Pan share the bill with SLANDER, Zomboy, Levity and ISOxo. Disclosure plays a DJ set for the midnight countdown<sup class="fn"><a href="#src-5">[5]</a></sup>.</p>

<h3>Lights All Night: December 30–31, Dallas</h3>
<p>Texas's long-running NYE festival returns to Fair Park. Tiësto and Gryffin lead December 30, and Chris Lake and Subtronics lead New Year's Eve<sup class="fn"><a href="#src-6">[6]</a></sup>. Single-day passes are available if you only want one night.</p>

<h3>HiJinx: December 30–31, Philadelphia</h3>
<p>A bass-heavy NYE party, indoors at the Pennsylvania Convention Center. Subtronics, Tape B, Excision b2b Wooli, Ray Volpe and Sullivan King, DJ Diesel and Dabin are on the bill<sup class="fn"><a href="#src-7">[7]</a></sup>. If you are in the Northeast and love bass, this is the one.</p>

<h3>Eternal NYE: December 30–31, Orlando</h3>
<p>Sacred Hive and Primal Presents bring Eternal back to the Orlando Amphitheater. Zeds Dead, RL Grime, KNOCK2 and LSDREAM headline. EDM Identity reports this will be Zeds Dead's final set of the year before an indefinite hiatus<sup class="fn"><a href="#src-8">[8]</a></sup>, so expect this one to be emotional. It is also Orlando's second big festival weekend in two months, after <a href="/posts/edc-orlando-2026-review-best-sets/">EDC Orlando</a>.</p>

<h3>To The Future: December 30–31, Nashville</h3>
<p>BLNK CNVS's NYE rave at The Warehouse at Nashville Fairgrounds has GRiZ and Tape B on top, with TroyBoi, Kompany and more<sup class="fn"><a href="#src-9">[9]</a></sup>. Ticket listings show it as 21+<sup class="fn"><a href="#src-10">[10]</a></sup>.</p>

<h3>Countdown NYE: December 31 – January 1, San Bernardino</h3>
<p>Insomniac's NYE festival is two days for the first time since 2023, back at the NOS Event Center<sup class="fn"><a href="#src-11">[11]</a></sup>. The 75+ artist lineup is led by Alesso, DJ Snake, Marshmello, Subtronics, Tchami, DJ Diesel and S.Y.N, the trio of Svdden Death, YVM3 and NIMDA, across five stages<sup class="fn"><a href="#src-12">[12]</a></sup>.</p>

<h3>Proper NYE / NYD: December 31 – January 1, San Diego</h3>
<p>FNGRS CRSSD's house and techno celebration at Petco Park. The headline draws include a b3b from Cloonee, KETTAMA and Josh Baker, plus a Lane 8 This Never Happened takeover, Green Velvet and Sara Landry<sup class="fn"><a href="#src-13">[13]</a></sup>. FISHER, Kaskade and a Four Tet b2b Tiga set joined in the second lineup phase<sup class="fn"><a href="#src-17">[17]</a></sup>. By day, Kaskade, Four Tet, Sara Landry and Green Velvet b2b AYYBO play December 31, while FISHER, Lane 8 and the Cloonee, KETTAMA and Josh Baker set land on January 1<sup class="fn"><a href="#src-18">[18]</a></sup>. It is 21+<sup class="fn"><a href="#src-14">[14]</a></sup>.</p>

<h3>Not a festival, but worth knowing</h3>
<p>ILLENIUM plays two nights at Bill Graham Civic Auditorium in San Francisco on December 30 and 31, and New Year's Eve was already listed as sold out in October<sup class="fn"><a href="#src-14">[14]</a></sup>.</p>

<h2 id="pick-your-nye">Which NYE Fits Your Sound?</h2>
<ul>
  <li><strong>Bass and dubstep:</strong> HiJinx, Eternal NYE, To The Future, or Jackpot the weekend before. Not sure what you are into? Our <a href="/posts/what-genre-is-bass-artist-directory/">bass artist genre directory</a> breaks down who plays what.</li>
  <li><strong>House and techno:</strong> Proper NYE / NYD or Decadence Arizona.</li>
  <li><strong>Big mainstage names:</strong> Countdown NYE, Decadence Colorado or Lights All Night.</li>
  <li><strong>GRiZ fans:</strong> he is on three end-of-year bills: Jackpot, Decadence Colorado and To The Future.</li>
</ul>

<h2 id="nye-tips">NYE Rave Tips</h2>
<ul>
  <li><strong>Book your ride home now.</strong> Rideshare prices spike after midnight on New Year's. Plan a pickup spot or a pre-booked ride before you go in.</li>
  <li><strong>Check indoor vs. outdoor.</strong> Decadence Colorado and HiJinx are inside convention centers. Decadence Arizona, Proper and Jackpot are outdoors, and desert nights in Phoenix and Vegas get cold. Bring a layer you can check or tie around your waist.</li>
  <li><strong>Check the age limit.</strong> Proper and To The Future are 21+. Confirm the age rules on each festival's ticket page before you buy.</li>
  <li><strong>Go in with a plan.</strong> Pick a meetup spot, charge your phone, and set the festival's map as your lock screen. Our <a href="/safety">safety page</a> has more.</li>
</ul>

<p>Already planning next year? See the full <a href="/calendar#rave-schedule-2027">2027 rave schedule</a>, with every festival by month.</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">We Rave You, "Above &amp; Beyond return to Dreamstate SoCal 2026 with exclusive Anjunabeats Classics set": <a href="https://weraveyou.com/2026/07/above-beyond-dreamstate-socal-2026-anjunabeats-classics/" target="_blank" rel="noopener">weraveyou.com</a></li>
<li id="src-2">FOX5 Las Vegas, "Downtown Las Vegas festival finds new home following venue closure, announces lineup": <a href="https://www.fox5vegas.com/2026/09/11/downtown-las-vegas-festival-finds-new-home-following-venue-closure-announces-lineup/" target="_blank" rel="noopener">fox5vegas.com</a></li>
<li id="src-3">RouteNote, "Jackpot Festival 2026 Lineup: GRiZ, Ganja White Night, Crankdat and More": <a href="https://routenote.com/radar/jackpot-festival-2026-lineup-griz-ganja-white-night-crankdat-and-more/" target="_blank" rel="noopener">routenote.com</a></li>
<li id="src-4">EDMTunes, "Decadence Colorado Reveals Stacked Lineup to Close Out 2026": <a href="https://www.edmtunes.com/2026/08/20/decadence-colorado-reveals-stacked-lineup-to-close-out-2026/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-5">EDMTunes, "Decadence Arizona Reveals Phase 2 Lineup": <a href="https://www.edmtunes.com/2026/10/13/decadence-arizona-reveals-phase-2-lineup/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-6">Grateful Web, "Lights All Night Reveals 2026 Daily Lineup Ahead of Single-Day Ticket Sales": <a href="https://www.gratefulweb.com/articles/lights-all-night-reveals-2026-daily-lineup-ahead-of-single-day-ticket-sales/" target="_blank" rel="noopener">gratefulweb.com</a></li>
<li id="src-7">EDM Identity, "HiJinx 2026 Lineup": <a href="https://edmidentity.com/2026/09/09/hijinx-2026-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-8">EDM Identity, "Eternal NYE 2026 Lineup": <a href="https://edmidentity.com/2026/07/01/eternal-nye-2026-lineup/" target="_blank" rel="noopener">edmidentity.com</a></li>
<li id="src-9">The Daily Frequency, "To The Future 2026 Lineup Taps GRiZ &amp; Tape B": <a href="https://thedailyfrequency.com/2026/08/10/to-the-future-2026-lineup/" target="_blank" rel="noopener">thedailyfrequency.com</a></li>
<li id="src-10">Songkick, "To The Future: NYE 2026, 2 Day Pass (21+)": <a href="https://www.songkick.com/festivals/3803311-to-the-future-nye-2026-2-day-pass-21-with-griz-tape-b-troyboi-and-more/id/43011511-to-the-future-nye-2026--2-day-pass-21--with-griz-tape-b-troyboi-and-more-2026" target="_blank" rel="noopener">songkick.com</a></li>
<li id="src-11">Insomniac, "Countdown NYE Will Expand to Two Days and Return to NOS Event Center for 2026 Festival": <a href="https://press.insomniac.com/blog/countdown-nye-will-expand-to-two-days-and-return-to-nos-event-center-for-2026-festival" target="_blank" rel="noopener">press.insomniac.com</a></li>
<li id="src-12">EDMTunes, "Countdown NYE 2026 Unveils 75+ Artist Lineup, Adds Second Day": <a href="https://www.edmtunes.com/2026/09/22/countdown-nye-lineup/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-13">EDMTunes, "Proper NYE/NYD Returns for a Two-Day New Year Celebration": <a href="https://www.edmtunes.com/2026/09/02/proper-nye-nyd-returns-for-a-two-day-new-year-celebration/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-14">Rave Bonfire, "NYE Raves 2026: New Year's Eve Music Festivals by Date": <a href="https://ravebonfire.com/nye-raves/" target="_blank" rel="noopener">ravebonfire.com</a></li>
<li id="src-15">EDMTunes, "Dreamstate SoCal Was a Breath of Fresh Air": <a href="https://www.edmtunes.com/2026/11/30/dreamstate-socal-was-a-breath-of-fresh-air/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-16">Dreamstate SoCal official site: <a href="https://socal.dreamstateusa.com/" target="_blank" rel="noopener">socal.dreamstateusa.com</a></li>
<li id="src-17">EDMTunes, "FISHER, Kaskade, Four Tet B2B Tiga Join PROPER NYE/NYD 2026": <a href="https://www.edmtunes.com/2026/10/14/fisher-kaskade-four-tet-b2b-tiga-join-proper-nye-nyd-2026/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-18">Leap Event Technology ticket page, "FNGRS CRSSD presents PROPER NYE/NYD 2027": <a href="https://events.leapevents.com/event/fngrs-crssd-presents-proper-nye-nyd-2027" target="_blank" rel="noopener">events.leapevents.com</a></li>
</ol>
`
  },
  {
    id: 'edc-orlando-2026-review-best-sets',
    title: 'EDC Orlando 2026 in Review: Best Sets, Big Upgrades and What Needs Fixing',
    seoTitle: 'EDC Orlando 2026 Review: Best Sets, Upgrades & Fixes',
    slug: 'edc-orlando-2026-review-best-sets',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-11-15',
    category: 'festival-news',
    coverImage: '/images/blog/edc-orlando-2026-header.webp',
    excerpt: 'EDC Orlando turned 15 with a monster Sunday of techno from Holy Priest, Klangkuenstler and Boys Noize b2b Brutalismus 3000, Garrix closing kineticFIELD, smoother grounds and the first Hotel EDC on the East Coast. Here is our full recap.',
    published: true,
    featured: true,
    body: `
<p>EDC Orlando turned 15 this year, and it threw itself a proper party. Over three nights, November 6 to 8, more than 95,000 people a day filled Tinker Field next to Camping World Stadium<sup class="fn"><a href="#src-3">[3]</a></sup>. Here is our look back at the best sets, the stage upgrades, what still needs fixing, and what is already locked in for 2027.</p>

<div class="post-toc" role="navigation" aria-label="In this guide">
  <p class="post-toc-title">In This Recap</p>
  <ul>
    <li><a href="#quick-take">The Quick Take</a></li>
    <li><a href="#best-sets">Best Sets of the Weekend</a></li>
    <li><a href="#stages">Stages &amp; Production</a></li>
    <li><a href="#what-improved">What Got Better</a></li>
    <li><a href="#what-needs-work">What Still Needs Work</a></li>
    <li><a href="#hotel-edc">Hotel EDC Orlando</a></li>
    <li><a href="#edc-orlando-2027">EDC Orlando 2027</a></li>
  </ul>
</div>

<h2 id="quick-take">The Quick Take</h2>
<ul>
  <li><strong>Sunday was the techno night of the year.</strong> Holy Priest closed circuitGROUNDS, Klangkuenstler closed neonGARDEN, and Boys Noize went back to back with Brutalismus 3000. Picking between them was the hardest call of the weekend.</li>
  <li><strong>The mainstage delivered.</strong> David Guetta closed Friday, Kaskade closed Saturday, and Hardwell into Martin Garrix closed out Sunday.</li>
  <li><strong>The grounds felt better.</strong> Reviewers credited wider walkways, free water stations and less crowding at the big stages<sup class="fn"><a href="#src-1">[1]</a></sup><sup class="fn"><a href="#src-5">[5]</a></sup>.</li>
  <li><strong>Phone theft is still a problem</strong>, especially near the end of the night<sup class="fn"><a href="#src-1">[1]</a></sup>.</li>
  <li><strong>2027 is already set:</strong> November 5 to 7, back at Tinker Field<sup class="fn"><a href="#src-8">[8]</a></sup>.</li>
</ul>

<h2 id="best-sets">Best Sets of the Weekend</h2>
<p>This year's lineup leaned hard into house and techno (we called it in our <a href="/posts/edc-orlando-2026-lineup/">lineup breakdown</a>). That bet paid off. Here are the sets people kept talking about.</p>

<h3>Holy Priest closes circuitGROUNDS (Sunday)</h3>
<p>circuitGROUNDS is usually where Orlando's bassheads live, so handing its final slot of the weekend to a hard techno act was a statement. Holy Priest played the 10:55 PM to midnight closer on Sunday<sup class="fn"><a href="#src-7">[7]</a></sup>, under the stage's huge screens, pyro and hanging acrobats. EDMTunes named him among the standouts of a stacked Sunday techno run<sup class="fn"><a href="#src-1">[1]</a></sup>.</p>

<h3>Klangkuenstler closes neonGARDEN (Sunday)</h3>
<p>At the same time across the grounds, Klangkuenstler played a 90-minute closer at neonGARDEN from 10:30 PM to midnight<sup class="fn"><a href="#src-7">[7]</a></sup>. EDMTunes called him the "headmaster" of schranz<sup class="fn"><a href="#src-1">[1]</a></sup>, the fast, pounding German hard techno style. With Holy Priest, Klangkuenstler and Martin Garrix all playing at once, The Festival Babes summed up Sunday stage-hopping as "a serious dilemma"<sup class="fn"><a href="#src-5">[5]</a></sup>.</p>

<h3>Boys Noize b2b Brutalismus 3000 (Sunday)</h3>
<p>The back-to-back we flagged in June as a "dark-techno fever dream" happened at neonGARDEN on Sunday<sup class="fn"><a href="#src-2">[2]</a></sup>. Boys Noize stayed in town for Hotel EDC afterward too<sup class="fn"><a href="#src-1">[1]</a></sup>.</p>

<h3>The rest of the Sunday techno run</h3>
<p>Sunday at neonGARDEN was wall-to-wall techno. EDMTunes singled out SHDW, KI/KI, Marlon Hoffstadt and Adrián Mills<sup class="fn"><a href="#src-1">[1]</a></sup>, and The Festival Babes called the whole day "a techno head's dream"<sup class="fn"><a href="#src-5">[5]</a></sup>. EDMTunes also praised I Hate Models and Nico Moreno for high-intensity, storytelling sets<sup class="fn"><a href="#src-1">[1]</a></sup>.</p>

<h3>Hardwell into Martin Garrix (Sunday)</h3>
<p>kineticFIELD's Sunday night was pure big-room nostalgia. SLANDER played the sunset set, then Alok, then Hardwell from 9:15 to 10:25 PM, and finally Martin Garrix closed the festival from 10:28 to 11:56 PM<sup class="fn"><a href="#src-2">[2]</a></sup><sup class="fn"><a href="#src-7">[7]</a></sup>.</p>

<h3>Kaskade, KREAM and SLANDER on the mainstage</h3>
<p>EDMTunes picked KREAM, Kaskade and SLANDER as the mainstage sets that best balanced emotional and upbeat<sup class="fn"><a href="#src-1">[1]</a></sup>. Kaskade closed kineticFIELD on Saturday<sup class="fn"><a href="#src-7">[7]</a></sup>. On Friday, a "Space Rave" interlude bridged KREAM and Afrojack before David Guetta closed the night<sup class="fn"><a href="#src-2">[2]</a></sup>.</p>

<h3>Bass highlights</h3>
<p>The bass side of the lineup was lighter than past years, with no Subtronics. The sets that did happen still landed. EDMTunes praised Level Up, Adventure Club, Jkyl &amp; Hyde, Levity, AVELLO and Sippy, plus Of The Trees, whose sunset set mixed trap with heavy wubs<sup class="fn"><a href="#src-1">[1]</a></sup>. Alison Wonderland closed circuitGROUNDS on Saturday and Wooli closed it on Friday<sup class="fn"><a href="#src-7">[7]</a></sup>. CBS12 named Alison Wonderland, Ray Volpe and ALLEYCVT as Saturday's bass leaders<sup class="fn"><a href="#src-2">[2]</a></sup>. Not sure what genre any of these artists play? Look them up in our <a href="/posts/what-genre-is-bass-artist-directory/">bass artist genre directory</a>.</p>

<h3>House and garage</h3>
<p>EDMTunes called Josh Baker, AYYBO, Interplanetary Criminal, Mau P and Roddy Lima some of the best sets of the weekend<sup class="fn"><a href="#src-1">[1]</a></sup>. Josh Baker closed neonGARDEN on Friday, and Chris Lorenzo closed stereoBLOOM<sup class="fn"><a href="#src-7">[7]</a></sup>. On Saturday, Miami's Club Space and Brooklyn's Factory 93 teamed up to host neonGARDEN<sup class="fn"><a href="#src-2">[2]</a></sup>.</p>

<h2 id="stages">Stages &amp; Production</h2>
<ul>
  <li><strong>kineticFIELD</strong> dropped last year's owl look for a retro boombox design<sup class="fn"><a href="#src-5">[5]</a></sup>, running the kineticJOURNEY visuals carried over from EDC Las Vegas<sup class="fn"><a href="#src-1">[1]</a></sup>. Fireworks opened the festival on Friday night<sup class="fn"><a href="#src-2">[2]</a></sup>.</li>
  <li><strong>circuitGROUNDS</strong> brought big screens, pyro and hanging acrobats<sup class="fn"><a href="#src-1">[1]</a></sup>.</li>
  <li><strong>neonGARDEN</strong> brought back its shipping-container build, now curved around the back of the DJ booth<sup class="fn"><a href="#src-1">[1]</a></sup>.</li>
  <li><strong>stereoBLOOM</strong> earned praise as the cozy stage, and <strong>Casa Bacardí</strong> became the go-to sunset and house meetup spot<sup class="fn"><a href="#src-1">[1]</a></sup>.</li>
  <li>Between sets: carnival rides, arcade games and a new <strong>Kandi Casino</strong><sup class="fn"><a href="#src-5">[5]</a></sup>.</li>
</ul>

<h2 id="what-improved">What Got Better</h2>
<p>Both recaps we read said Insomniac clearly listened to feedback from 2025.</p>
<ul>
  <li><strong>Wider walkways</strong> between kineticFIELD, circuitGROUNDS and stereoBLOOM, which had been bottlenecks in past years<sup class="fn"><a href="#src-5">[5]</a></sup>.</li>
  <li><strong>Free water stations</strong> added to cut down on lines<sup class="fn"><a href="#src-1">[1]</a></sup>.</li>
  <li><strong>Less crowding.</strong> EDMTunes said no stage felt overpacked, even during headliners<sup class="fn"><a href="#src-1">[1]</a></sup>.</li>
  <li><strong>Food, drinks, vendors and restrooms</strong> were "noticeably better," and finding your friends was easier<sup class="fn"><a href="#src-5">[5]</a></sup>.</li>
</ul>

<h2 id="what-needs-work">What Still Needs Work</h2>
<ul>
  <li><strong>Phone theft.</strong> EDMTunes flagged it as the weekend's one real problem, especially near the end of the festival<sup class="fn"><a href="#src-1">[1]</a></sup>. Keep your phone in a zipped front pocket or on a phone leash, and turn on Find My before you go in. More tips on our <a href="/safety">safety page</a>.</li>
  <li><strong>The neighbors.</strong> Residents near Tinker Field told Spectrum News 13 that the bass rattles their windows and that some festivalgoers wander into yards. They also credited a bigger police presence for making this year better than last<sup class="fn"><a href="#src-3">[3]</a></sup>.</li>
  <li><strong>Getting there.</strong> The Orange County Sheriff's Office ran its largest-ever event zone for EDC, with doubled traffic fines and towing. Some nearby private lots charged $40 to $50 a night<sup class="fn"><a href="#src-4">[4]</a></sup>. Plan your ride before you go.</li>
  <li><strong>Bass depth.</strong> Bass fans got good sets, but fewer of them than in past years. We are hoping 2027 brings back a deeper heavy bass lineup.</li>
</ul>

<h2 id="hotel-edc">Hotel EDC Orlando</h2>
<p>For the first time, Hotel EDC came to the East Coast. It took over the Margaritaville Resort Orlando from November 6 to 9, with poolside sets, themed rooms and official afterparties running until 6 AM<sup class="fn"><a href="#src-1">[1]</a></sup>. More than 5,000 people went over the weekend<sup class="fn"><a href="#src-1">[1]</a></sup>. The bill included Svdden Death, Kai Wachi, Boys Noize, ALLEYCVT, Levity, Jkyl &amp; Hyde, Maddix and LAYZ<sup class="fn"><a href="#src-1">[1]</a></sup><sup class="fn"><a href="#src-6">[6]</a></sup>. The Festival Babes called the after-hours sets "some of the BEST sets I have seen from the artists"<sup class="fn"><a href="#src-6">[6]</a></sup>. Insomniac has not said yet whether Hotel EDC will return in 2027.</p>

<h2 id="edc-orlando-2027">EDC Orlando 2027</h2>
<p>EDC Orlando returns <strong>November 5 to 7, 2027</strong> at Tinker Field for its 16th edition. Tickets went on sale November 13, with three-day GA, GA+ and 21+ VIP passes and payment plans starting with a $5 deposit<sup class="fn"><a href="#src-8">[8]</a></sup>. It is already on the <a href="/calendar#rave-schedule-2027">PLURGASM 2027 rave schedule</a>.</p>

<p style="margin-top:32px;padding:20px;background:rgba(0,229,255,0.06);border-left:3px solid #00e5ff;line-height:1.8;">
  Were you there? Tell us your set of the weekend. Tag <a href="https://x.com/PlurgasmHQ" target="_blank" rel="noopener" style="color:var(--cyan);">@PlurgasmHQ</a> or <a href="/submit-article" style="color:var(--cyan);">send us your recap</a>.
</p>

<h3>Sources</h3>
<ol class="sources">
<li id="src-1">EDMTunes, "[Event Review] EDC Orlando Gloriously Celebrated Its 15th Anniversary": <a href="https://www.edmtunes.com/2026/11/13/event-review-edc-orlando-15th-anniversary/" target="_blank" rel="noopener">edmtunes.com</a></li>
<li id="src-2">CBS12, "David Guetta, Kaskade and Martin Garrix lead a packed weekend at EDC Orlando": <a href="https://cbs12.com/news/entertainment/david-guetta-kaskade-and-martin-garrix-lead-a-packed-weekend-at-edc-orlando" target="_blank" rel="noopener">cbs12.com</a></li>
<li id="src-3">Spectrum News 13, "EDC boosts business, but raises neighborhood concerns near Camping World": <a href="https://mynews13.com/fl/orlando/news/2026/11/09/edc-orlando-brings-business-opportunities-and-neighborhood-concerns-near-camping-world-stadium" target="_blank" rel="noopener">mynews13.com</a></li>
<li id="src-4">The Florida Press, "EDC Orlando 2026 brings 300,000 fans, a record sheriff's event zone and festival-weekend cash to Tinker Field neighbors": <a href="https://www.thefloridapress.com/news/edc-orlando-2026-brings-300000-fans-a-record-sheriffs-event-zone-and-festival-we" target="_blank" rel="noopener">thefloridapress.com</a></li>
<li id="src-5">The Festival Babes, "EDC Orlando 2026: Forever One of a Kind": <a href="https://thefestivalbabes.com/edc-orlando-2026-forever-one-of-a-kind-%E2%9C%A8%F0%9F%8E%A1/" target="_blank" rel="noopener">thefestivalbabes.com</a></li>
<li id="src-6">The Festival Babes, "EDC Orlando Hotel 2026: A Weekend That Will Go Down in History": <a href="https://thefestivalbabes.com/edc-orlando-hotel-2026-a-weekend-that-will-go-down-in-history/" target="_blank" rel="noopener">thefestivalbabes.com</a></li>
<li id="src-7">Ones To Watch, "EDC Orlando Set Times At Tinker Field 2026: Stage Guide": <a href="https://onestowatch.com/live/edc-orlando-set-times-2026/" target="_blank" rel="noopener">onestowatch.com</a></li>
<li id="src-8">EDM House Network, "EDC Orlando Returns for Its 16th Edition in 2027": <a href="https://edmhousenetwork.com/edc-orlando-returns-for-its-16th-edition-in-2027/" target="_blank" rel="noopener">edmhousenetwork.com</a></li>
</ol>
`
  },
  {
    id: 'what-genre-is-bass-artist-directory',
    shareImage: '/images/og/what-genre-is-bass-artist-directory.webp',
    title: 'What Genre Is Your Favorite Bass Artist? The Dubstep, Riddim & Melodic Bass Artist Directory',
    seoTitle: 'What Genre Is Your Favorite Bass Artist? Full Directory',
    slug: 'what-genre-is-bass-artist-directory',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-11-11',
    category: 'culture',
    coverImage: '/images/blog/what-genre-is-bass-artist-directory.webp',
    excerpt: 'What genre is Subtronics, Excision, ILLENIUM or Skrillex? Search 96 bass artists and see every dubstep, riddim, tearout and melodic style they play.',
    published: true,
    featured: true,
    body: `
    <p>Bass music fans ask the same question every festival season: what genre is this artist, actually? Below is our directory of 96 dubstep, riddim, tearout, melodic bass and adjacent artists. Click any name to see the genres they play, the styles they have played in the past, and who they sound like.</p>

    <div class="gdir-cta gdir-cta-top">
      <p class="gdir-cta-head">Are you a DJ or producer?</p>
      <p class="gdir-cta-text">Want to be added, or has your sound changed? Send us your genres and we will update the directory.</p>
      <a class="gdir-cta-btn" href="mailto:beastmodebass7@gmail.com?subject=PLURGASM%20Genre%20Directory%3A%20Add%20/%20Update%20Artist&amp;body=Artist%20/%20DJ%20name%3A%0AAdd%20me%20or%20update%20my%20listing%3F%3A%0AMain%20genre%3A%0AOther%20genres%20/%20subgenres%3A%0AWhere%20you%20are%20based%3A%0ALinks%20%28SoundCloud%2C%20Instagram%2C%20Spotify%29%3A%0A">Request a Listing or Genre Update</a>
      <p class="gdir-cta-mail">Or email <a href="mailto:beastmodebass7@gmail.com">beastmodebass7@gmail.com</a></p>
    </div>

    <div class="post-toc" role="navigation" aria-label="In this guide">
      <p class="post-toc-title">In This Guide</p>
      <ul>
        <li><a href="#quick-answers">Quick Answers</a></li>
        <li><a href="#directory">The Artist Genre Directory</a></li>
        <li><a href="#genre-cheat-sheet">Genre Cheat Sheet</a></li>
        <li><a href="#genre-faq">FAQ</a></li>
        <li><a href="#get-listed">DJs: Get Listed</a></li>
      </ul>
    </div>

    <h2 id="quick-answers">Quick Answers: What Genre Is…?</h2>
    <p>The most searched bass artists, in one line each. Tap a name for the full breakdown.</p>
    <ul class="gdir-quick"><li><a href="#artist-subtronics"><strong>Subtronics</strong></a> Dubstep: riddim and tearout, with newer melodic bass</li><li><a href="#artist-excision"><strong>Excision</strong></a> Heavy dubstep, riddim and tearout</li><li><a href="#artist-skrillex"><strong>Skrillex</strong></a> Brostep and dubstep roots, now genre-fluid</li><li><a href="#artist-illenium"><strong>ILLENIUM</strong></a> Melodic dubstep and future bass</li><li><a href="#artist-zeds-dead"><strong>Zeds Dead</strong></a> Dubstep, genre-hopping across DnB and hip-hop</li><li><a href="#artist-seven-lions"><strong>Seven Lions</strong></a> Melodic dubstep with trance influence</li><li><a href="#artist-slander"><strong>SLANDER</strong></a> Melodic bass and heaven trap</li><li><a href="#artist-svdden-death"><strong>Svdden Death</strong></a> Riddim and heavy dubstep (VOYD: metal-tinged heavy bass)</li><li><a href="#artist-rezz"><strong>REZZ</strong></a> Midtempo bass</li><li><a href="#artist-griz"><strong>GRiZ</strong></a> Future funk, glitch hop and dubstep</li><li><a href="#artist-virtual-riot"><strong>Virtual Riot</strong></a> Complex, sound-design-heavy dubstep</li><li><a href="#artist-ganja-white-night"><strong>Ganja White Night</strong></a> Wobble / wonky dubstep</li><li><a href="#artist-liquid-stranger"><strong>Liquid Stranger</strong></a> Experimental wonky bass</li><li><a href="#artist-sullivan-king"><strong>Sullivan King</strong></a> Metal-meets-dubstep (metalstep)</li><li><a href="#artist-wooli"><strong>Wooli</strong></a> Heavy and melodic dubstep</li><li><a href="#artist-kai-wachi"><strong>Kai Wachi</strong></a> Dark heavy dubstep with metal influence</li></ul>

    <h2 id="directory">The Bass Artist Genre Directory</h2>
    <p>Search by name, filter by genre, or jump by letter. Headliners get a full history of how their sound changed. The first tag on each artist is the genre they are best known for.</p>
    
<div class="gdir" id="gdir">
  <div class="gdir-controls">
    <label class="gdir-search-label" for="gdir-search">Find an artist</label>
    <input type="search" id="gdir-search" class="gdir-search" placeholder="Type an artist or genre…" autocomplete="off">
    <div class="gdir-pills" role="group" aria-label="Filter by genre">
      <button type="button" class="gdir-pill is-on" data-g="">All</button><button type="button" class="gdir-pill" data-g="dubstep">Dubstep</button><button type="button" class="gdir-pill" data-g="riddim">Riddim</button><button type="button" class="gdir-pill" data-g="tearout">Tearout</button><button type="button" class="gdir-pill" data-g="heavy">Heavy</button><button type="button" class="gdir-pill" data-g="melodic">Melodic</button><button type="button" class="gdir-pill" data-g="futurebass">Future Bass</button><button type="button" class="gdir-pill" data-g="trap">Trap</button><button type="button" class="gdir-pill" data-g="midtempo">Midtempo</button><button type="button" class="gdir-pill" data-g="wonky">Wonky</button><button type="button" class="gdir-pill" data-g="basshouse">Bass House</button><button type="button" class="gdir-pill" data-g="deep">UK / Deep</button><button type="button" class="gdir-pill" data-g="dnb">Drum &amp; Bass</button><button type="button" class="gdir-pill" data-g="metal">Metal</button>
    </div>
    <div class="gdir-letters"><a href="#gdir-A">A</a><a href="#gdir-B">B</a><a href="#gdir-C">C</a><a href="#gdir-D">D</a><a href="#gdir-E">E</a><a href="#gdir-F">F</a><a href="#gdir-G">G</a><a href="#gdir-H">H</a><a href="#gdir-I">I</a><a href="#gdir-J">J</a><a href="#gdir-K">K</a><a href="#gdir-L">L</a><a href="#gdir-M">M</a><a href="#gdir-N">N</a><a href="#gdir-O">O</a><a href="#gdir-P">P</a><a href="#gdir-R">R</a><a href="#gdir-S">S</a><a href="#gdir-T">T</a><a href="#gdir-V">V</a><a href="#gdir-W">W</a><a href="#gdir-Z">Z</a></div>
    <p class="gdir-count" id="gdir-count">96 artists</p>
  </div>
  <div class="gdir-group" data-letter="A"><p class="gdir-letter" id="gdir-A">A</p><details class="gdir-item" id="artist-ac-slater" data-g="basshouse ukg" data-s="ac slater bass house uk garage / bassline"><summary><span class="gdir-name">AC Slater</span><span class="gdir-sum">Bass House · UK Garage / Bassline</span></summary><div class="gdir-body"><h3>What genre is AC Slater?</h3><p class="gdir-answer">AC Slater's main genre is Bass House, with UK Garage / Bassline also in the mix. Bass house pioneer and founder of Night Bass.</p><div class="gdir-tags"><span class="gdir-tag is-main">Bass House</span><span class="gdir-tag">UK Garage / Bassline</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>New York, NY</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-chris-lorenzo">Chris Lorenzo</a><a href="#artist-jauz">JAUZ</a></p></div></details>
<details class="gdir-item" id="artist-ace-aura" data-g="tearout wonky dubstep" data-s="ace aura tearout wonky / experimental dubstep"><summary><span class="gdir-name">Ace Aura</span><span class="gdir-sum">Tearout · Wonky / Experimental · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Ace Aura?</h3><p class="gdir-answer">Ace Aura's main genre is Tearout, with Wonky / Experimental and Dubstep also in the mix. Chaotic, glitchy dubstep with wonky and tearout elements.</p><div class="gdir-tags"><span class="gdir-tag is-main">Tearout</span><span class="gdir-tag">Wonky / Experimental</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-peekaboo">PEEKABOO</a><a href="#artist-subtronics">Subtronics</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-adventure-club" data-g="melodic dubstep" data-s="adventure club melodic dubstep dubstep"><summary><span class="gdir-name">Adventure Club</span><span class="gdir-sum">Melodic Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Adventure Club?</h3><p class="gdir-answer">Adventure Club are early melodic dubstep pioneers. Their 2011 remixes helped define the melodic sound before ILLENIUM's era.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Christian Srigley and Leighton James (duo)</dd></div><div><dt>From</dt><dd>Montreal, QC, Canada</dd></div><div><dt>Label</dt><dd>Various</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> "Crave You" (remix), "Wonder" and Red//Blue, later heavier sets.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Crave You" (remix) · "Wonder"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-seven-lions">Seven Lions</a><a href="#artist-flux-pavilion">Flux Pavilion</a><a href="#artist-illenium">ILLENIUM</a><a href="#artist-mitis">MitiS</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-atliens" data-g="trap dubstep heavy" data-s="atliens trap dubstep heavy dubstep"><summary><span class="gdir-name">ATLiens</span><span class="gdir-sum">Trap · Dubstep · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is ATLiens?</h3><p class="gdir-answer">ATLiens is a masked duo playing heavy trap and dubstep with a space-alien theme. They went back to back with Excision at Bass Canyon 2025.</p><div class="gdir-tags"><span class="gdir-tag is-main">Trap</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>USA (masked duo)</dd></div><div><dt>Label</dt><dd>Various</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Hybrid trap and heavy bass, big Lost Lands and Bass Canyon sets.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-excision">Excision</a><a href="#artist-herobust">HEROBUST</a><a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-snails">SNAILS</a></p></div></details>
<details class="gdir-item" id="artist-au5" data-g="melodic dubstep wonky" data-s="au5 melodic dubstep dubstep wonky / experimental"><summary><span class="gdir-name">Au5</span><span class="gdir-sum">Melodic Dubstep · Dubstep · Wonky / Experimental</span></summary><div class="gdir-body"><h3>What genre is Au5?</h3><p class="gdir-answer">Au5's main genre is Melodic Dubstep, with Dubstep and Wonky / Experimental also in the mix. Spacey, intricate melodic dubstep with complex sound design.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Wonky / Experimental</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-mitis">MitiS</a><a href="#artist-virtual-riot">Virtual Riot</a></p></div></details></div>
<div class="gdir-group" data-letter="B"><p class="gdir-letter" id="gdir-B">B</p><details class="gdir-item" id="artist-badklaat" data-g="riddim deep" data-s="badklaat riddim uk / deep dubstep"><summary><span class="gdir-name">Badklaat</span><span class="gdir-sum">Riddim · UK / Deep Dubstep</span></summary><div class="gdir-body"><h3>What genre is Badklaat?</h3><p class="gdir-answer">Badklaat's main genre is Riddim, with UK / Deep Dubstep also in the mix. UK riddim with sound system roots.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">UK / Deep Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-bukez-finezt">Bukez Finezt</a><a href="#artist-truth">TRUTH</a></p></div></details>
<details class="gdir-item" id="artist-barely-alive" data-g="dubstep heavy electro" data-s="barely alive dubstep heavy dubstep electro house"><summary><span class="gdir-name">Barely Alive</span><span class="gdir-sum">Dubstep · Heavy Dubstep · Electro House</span></summary><div class="gdir-body"><h3>What genre is Barely Alive?</h3><p class="gdir-answer">Barely Alive's main genre is Dubstep, with Heavy Dubstep and Electro House also in the mix. Bright, punchy dubstep and electro, longtime Disciple act.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Electro House</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-virtual-riot">Virtual Riot</a><a href="#artist-eptic">Eptic</a></p></div></details>
<details class="gdir-item" id="artist-benga" data-g="deep dubstep ukg" data-s="benga uk / deep dubstep dubstep uk garage / bassline"><summary><span class="gdir-name">Benga</span><span class="gdir-sum">UK / Deep Dubstep · Dubstep · UK Garage / Bassline</span></summary><div class="gdir-body"><h3>What genre is Benga?</h3><p class="gdir-answer">Benga's main genre is UK / Deep Dubstep, with Dubstep and UK Garage / Bassline also in the mix. Founding UK dubstep producer and Magnetic Man member.</p><div class="gdir-tags"><span class="gdir-tag is-main">UK / Deep Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">UK Garage / Bassline</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Croydon, London, UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-skream">Skream</a><a href="#artist-digital-mystikz">Digital Mystikz</a></p></div></details>
<details class="gdir-item" id="artist-big-gigantic" data-g="funk glitch futurebass" data-s="big gigantic future funk glitch hop future bass"><summary><span class="gdir-name">Big Gigantic</span><span class="gdir-sum">Future Funk · Glitch Hop · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Big Gigantic?</h3><p class="gdir-answer">Big Gigantic's main genre is Future Funk, with Glitch Hop and Future Bass also in the mix. Live sax and drums over funky electronic bass.</p><div class="gdir-tags"><span class="gdir-tag is-main">Future Funk</span><span class="gdir-tag">Glitch Hop</span><span class="gdir-tag">Future Bass</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Boulder, CO</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-griz">GRiZ</a><a href="#artist-ganja-white-night">Ganja White Night</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-black-tiger-sex-machine" data-g="dubstep electro midtempo" data-s="black tiger sex machine dubstep electro house midtempo"><summary><span class="gdir-name">Black Tiger Sex Machine</span><span class="gdir-sum">Dubstep · Electro House · Midtempo</span></summary><div class="gdir-body"><h3>What genre is Black Tiger Sex Machine?</h3><p class="gdir-answer">Black Tiger Sex Machine plays cyberpunk dubstep and electro. Their dark, sci-fi bass sits between heavy dubstep and midtempo.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Electro House</span><span class="gdir-tag">Midtempo</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Montreal trio in LED helmets</dd></div><div><dt>From</dt><dd>Montreal, QC, Canada</dd></div><div><dt>Label</dt><dd>Kannibalen (founders)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Kannibalen Records and the cyberpunk live show.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-rezz">REZZ</a><a href="#artist-kill-the-noise">Kill The Noise</a><a href="#artist-space-laces">Space Laces</a><a href="#artist-dirtyphonics">Dirtyphonics</a></p></div></details>
<details class="gdir-item" id="artist-blanke" data-g="melodic heavy dubstep" data-s="blanke melodic dubstep heavy dubstep dubstep"><summary><span class="gdir-name">Blanke</span><span class="gdir-sum">Melodic Dubstep · Heavy Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Blanke?</h3><p class="gdir-answer">Blanke's main genre is Melodic Dubstep, with Heavy Dubstep and Dubstep also in the mix. Shifts between melodic bass and heavy, cinematic dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Australia</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-seven-lions">Seven Lions</a><a href="#artist-trivecta">Trivecta</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-boogie-t" data-g="riddim dubstep funk" data-s="boogie t riddim dubstep future funk"><summary><span class="gdir-name">Boogie T</span><span class="gdir-sum">Riddim · Dubstep · Future Funk</span></summary><div class="gdir-body"><h3>What genre is Boogie T?</h3><p class="gdir-answer">Boogie T plays riddim and dubstep with a funk and live-band side. He also fronts Boogie T.Rio, a live funk-dubstep band.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Future Funk</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Brock Thornton</dd></div><div><dt>From</dt><dd>New Orleans, LA</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Goofy, groovy riddim plus live funk shows.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-griz">GRiZ</a><a href="#artist-subtronics">Subtronics</a><a href="#artist-dubloadz">Dubloadz</a><a href="#artist-ganja-white-night">Ganja White Night</a></p></div></details>
<details class="gdir-item" id="artist-bukez-finezt" data-g="riddim dubstep" data-s="bukez finezt riddim dubstep"><summary><span class="gdir-name">Bukez Finezt</span><span class="gdir-sum">Riddim · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Bukez Finezt?</h3><p class="gdir-answer">Bukez Finezt's main genre is Riddim, with Dubstep also in the mix. UK riddim pioneer with minimal, bouncy drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subfiltronik">Subfiltronik</a><a href="#artist-badklaat">Badklaat</a></p></div></details></div>
<div class="gdir-group" data-letter="C"><p class="gdir-letter" id="gdir-C">C</p><details class="gdir-item" id="artist-calcium" data-g="heavy dubstep" data-s="calcium heavy dubstep dubstep"><summary><span class="gdir-name">Calcium</span><span class="gdir-sum">Heavy Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Calcium?</h3><p class="gdir-answer">Calcium's main genre is Heavy Dubstep, with Dubstep also in the mix. Heavy dubstep with gritty drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-eptic">Eptic</a><a href="#artist-barely-alive">Barely Alive</a></p></div></details>
<details class="gdir-item" id="artist-caspa" data-g="dubstep deep" data-s="caspa dubstep uk / deep dubstep"><summary><span class="gdir-name">Caspa</span><span class="gdir-sum">Dubstep · UK / Deep Dubstep</span></summary><div class="gdir-body"><h3>What genre is Caspa?</h3><p class="gdir-answer">Caspa's main genre is Dubstep, with UK / Deep Dubstep also in the mix. Early UK dubstep with heavy, wobbly basslines. Rusko's Sub Soldiers partner.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">UK / Deep Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>London, UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-rusko">Rusko</a><a href="#artist-doctor-p">Doctor P</a></p></div></details>
<details class="gdir-item" id="artist-chase-and-status" data-g="dnb dubstep ukg" data-s="chase &amp; status drum &amp; bass dubstep uk garage / bassline"><summary><span class="gdir-name">Chase &amp; Status</span><span class="gdir-sum">Drum &amp; Bass · Dubstep · UK Garage / Bassline</span></summary><div class="gdir-body"><h3>What genre is Chase &amp; Status?</h3><p class="gdir-answer">Chase &amp; Status's main genre is Drum &amp; Bass, with Dubstep and UK Garage / Bassline also in the mix. UK drum &amp; bass heavyweights who also made dubstep anthems.</p><div class="gdir-tags"><span class="gdir-tag is-main">Drum &amp; Bass</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">UK Garage / Bassline</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>London, UK</dd></div></dl><p class="gdir-listen"><span class="gdir-label">On PLURGASM</span> <a href="/posts/post-010/">Chase &amp; Status in a Bond game</a></p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-sub-focus">Sub Focus</a><a href="#artist-nero">Nero</a></p></div></details>
<details class="gdir-item" id="artist-chris-lorenzo" data-g="basshouse ukg" data-s="chris lorenzo bass house uk garage / bassline"><summary><span class="gdir-name">Chris Lorenzo</span><span class="gdir-sum">Bass House · UK Garage / Bassline</span></summary><div class="gdir-body"><h3>What genre is Chris Lorenzo?</h3><p class="gdir-answer">Chris Lorenzo's main genre is Bass House, with UK Garage / Bassline also in the mix. UK bass house and bassline.</p><div class="gdir-tags"><span class="gdir-tag is-main">Bass House</span><span class="gdir-tag">UK Garage / Bassline</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-ac-slater">AC Slater</a><a href="#artist-hamdi">Hamdi</a></p></div></details>
<details class="gdir-item" id="artist-clozee" data-g="glitch wonky funk" data-s="clozee glitch hop wonky / experimental future funk"><summary><span class="gdir-name">CloZee</span><span class="gdir-sum">Glitch Hop · Wonky / Experimental · Future Funk</span></summary><div class="gdir-body"><h3>What genre is CloZee?</h3><p class="gdir-answer">CloZee's main genre is Glitch Hop, with Wonky / Experimental and Future Funk also in the mix. World-music-inspired glitch hop and downtempo bass. Founded Odyzey.</p><div class="gdir-tags"><span class="gdir-tag is-main">Glitch Hop</span><span class="gdir-tag">Wonky / Experimental</span><span class="gdir-tag">Future Funk</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>France</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-tipper">Tipper</a><a href="#artist-griz">GRiZ</a></p></div></details>
<details class="gdir-item" id="artist-code-pandorum" data-g="riddim heavy" data-s="code: pandorum riddim heavy dubstep"><summary><span class="gdir-name">Code: Pandorum</span><span class="gdir-sum">Riddim · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is Code: Pandorum?</h3><p class="gdir-answer">Code: Pandorum's main genre is Riddim, with Heavy Dubstep also in the mix. Dark, heavy riddim and dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Heavy Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Germany</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-infekt">INFEKT</a><a href="#artist-svdden-death">Svdden Death</a></p></div></details>
<details class="gdir-item" id="artist-crankdat" data-g="dubstep trap melodic" data-s="crankdat dubstep trap melodic dubstep"><summary><span class="gdir-name">Crankdat</span><span class="gdir-sum">Dubstep · Trap · Melodic Dubstep</span></summary><div class="gdir-body"><h3>What genre is Crankdat?</h3><p class="gdir-answer">Crankdat's main genre is Dubstep, with Trap and Melodic Dubstep also in the mix. Dubstep and trap known for heavy remixes of pop and hip-hop hits.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Trap</span><span class="gdir-tag">Melodic Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-nghtmre">NGHTMRE</a><a href="#artist-said-the-sky">Said The Sky</a></p></div></details>
<details class="gdir-item" id="artist-crystal-skies" data-g="melodic futurebass" data-s="crystal skies melodic dubstep future bass"><summary><span class="gdir-name">Crystal Skies</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Crystal Skies?</h3><p class="gdir-answer">Crystal Skies's main genre is Melodic Dubstep, with Future Bass also in the mix. Bright melodic dubstep with uplifting vocal hooks.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-said-the-sky">Said The Sky</a><a href="#artist-seven-lions">Seven Lions</a></p></div></details></div>
<div class="gdir-group" data-letter="D"><p class="gdir-letter" id="gdir-D">D</p><details class="gdir-item gdir-big" id="artist-dabin" data-g="melodic futurebass" data-s="dabin melodic dubstep future bass"><summary><span class="gdir-name">Dabin</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Dabin?</h3><p class="gdir-answer">Dabin makes melodic dubstep and future bass, often with live guitar. His music is warm and emotional, close to the ILLENIUM and Seven Lions sound.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Dabin Lee</dd></div><div><dt>From</dt><dd>Toronto, ON, Canada</dd></div><div><dt>Label</dt><dd>Seeking Blue and others</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Two Hearts (2018), Wild Youth (2021) and the ILLENIUM collab "Feel Alive" (2026).</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Rings &amp; Roses" · "Feel Alive" (with ILLENIUM &amp; Bastille)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-illenium">ILLENIUM</a><a href="#artist-said-the-sky">Said The Sky</a><a href="#artist-seven-lions">Seven Lions</a><a href="#artist-crystal-skies">Crystal Skies</a></p></div></details>
<details class="gdir-item" id="artist-digital-mystikz" data-g="deep dubstep" data-s="digital mystikz uk / deep dubstep dubstep"><summary><span class="gdir-name">Digital Mystikz</span><span class="gdir-sum">UK / Deep Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Digital Mystikz?</h3><p class="gdir-answer">Digital Mystikz's main genre is UK / Deep Dubstep, with Dubstep also in the mix. Mala and Coki, founders of the DMZ label and night. Deep, spiritual sound system dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">UK / Deep Dubstep</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>London, UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-skream">Skream</a><a href="#artist-truth">TRUTH</a></p></div></details>
<details class="gdir-item" id="artist-dimension" data-g="dnb" data-s="dimension drum &amp; bass"><summary><span class="gdir-name">Dimension</span><span class="gdir-sum">Drum &amp; Bass</span></summary><div class="gdir-body"><h3>What genre is Dimension?</h3><p class="gdir-answer">Dimension's main genre is Drum &amp; Bass. Modern festival drum &amp; bass with big melodic drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Drum &amp; Bass</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-sub-focus">Sub Focus</a><a href="#artist-chase-and-status">Chase &amp; Status</a></p></div></details>
<details class="gdir-item" id="artist-dirtyphonics" data-g="dubstep electro dnb" data-s="dirtyphonics dubstep electro house drum &amp; bass"><summary><span class="gdir-name">Dirtyphonics</span><span class="gdir-sum">Dubstep · Electro House · Drum &amp; Bass</span></summary><div class="gdir-body"><h3>What genre is Dirtyphonics?</h3><p class="gdir-answer">Dirtyphonics's main genre is Dubstep, with Electro House and Drum &amp; Bass also in the mix. French electro-bass and dubstep, known for Vantablack with Sullivan King.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Electro House</span><span class="gdir-tag">Drum &amp; Bass</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Paris, France</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-sullivan-king">Sullivan King</a><a href="#artist-black-tiger-sex-machine">Black Tiger Sex Machine</a></p></div></details>
<details class="gdir-item" id="artist-doctor-p" data-g="dubstep brostep" data-s="doctor p dubstep brostep"><summary><span class="gdir-name">Doctor P</span><span class="gdir-sum">Dubstep · Brostep</span></summary><div class="gdir-body"><h3>What genre is Doctor P?</h3><p class="gdir-answer">Doctor P's main genre is Dubstep, with Brostep also in the mix. Circus Records co-founder whose "Sweet Shop" was a key brostep record.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Brostep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-flux-pavilion">Flux Pavilion</a><a href="#artist-rusko">Rusko</a></p></div></details>
<details class="gdir-item" id="artist-dubloadz" data-g="riddim dubstep" data-s="dubloadz riddim dubstep"><summary><span class="gdir-name">Dubloadz</span><span class="gdir-sum">Riddim · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Dubloadz?</h3><p class="gdir-answer">Dubloadz's main genre is Riddim, with Dubstep also in the mix. Classic American riddim with a goofy, meme-heavy streak.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-boogie-t">Boogie T</a></p></div></details></div>
<div class="gdir-group" data-letter="E"><p class="gdir-letter" id="gdir-E">E</p><details class="gdir-item" id="artist-eliminate" data-g="riddim heavy dubstep" data-s="eliminate riddim heavy dubstep dubstep"><summary><span class="gdir-name">Eliminate</span><span class="gdir-sum">Riddim · Heavy Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Eliminate?</h3><p class="gdir-answer">Eliminate's main genre is Riddim, with Heavy Dubstep and Dubstep also in the mix. Heavy dubstep and riddim with hard-hitting sound design.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-excision">Excision</a><a href="#artist-subtronics">Subtronics</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-eptic" data-g="heavy dubstep electro" data-s="eptic heavy dubstep dubstep electro house"><summary><span class="gdir-name">Eptic</span><span class="gdir-sum">Heavy Dubstep · Dubstep · Electro House</span></summary><div class="gdir-body"><h3>What genre is Eptic?</h3><p class="gdir-answer">Eptic is a Belgian heavy dubstep producer known for precise, metallic sound design and fast changes.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Electro House</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Belgium</dd></div><div><dt>Label</dt><dd>Never Say Die and others</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Never Say Die releases and frequent heavy collabs.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-virtual-riot">Virtual Riot</a><a href="#artist-zomboy">Zomboy</a><a href="#artist-space-laces">Space Laces</a><a href="#artist-marauda">Marauda</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-excision" data-g="heavy dubstep riddim dnb" data-s="excision heavy dubstep dubstep riddim drum &amp; bass"><summary><span class="gdir-name">Excision</span><span class="gdir-sum">Heavy Dubstep · Dubstep · Riddim</span></summary><div class="gdir-body"><h3>What genre is Excision?</h3><p class="gdir-answer">Excision is a heavy dubstep artist. He started in drum &amp; bass and early dubstep, became the face of loud, aggressive "brostep"-era bass, and today mostly plays heavy dubstep, riddim and tearout, often with a huge custom production rig.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Riddim</span><span class="gdir-tag">Drum &amp; Bass</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Jeff Abel</dd></div><div><dt>From</dt><dd>Kelowna, BC, Canada</dd></div><div><dt>Label</dt><dd>Rottun Recordings, Subsidia (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Roots (2000s)</strong> Started as a drum &amp; bass DJ in BC, then moved into early dubstep and founded Rottun Recordings.</li><li><strong>Shambhala &amp; X Rated (2009–2013)</strong> The Shambhala mixes and X Rated (2011) made him the loudest name in North American dubstep.</li><li><strong>Festival era (2015–now)</strong> Albums Codename X, Virus, Apex and Onyx (2022). Founded Lost Lands (2017), Bass Canyon and the Subsidia label. Sets now span riddim, tearout, melodic moments and his slower "Detox" sets.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Throwin' Elbows" (with Space Laces) · "Gold (Stupid Love)" (with Illenium) · "Bass Head"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-wooli">Wooli</a><a href="#artist-sullivan-king">Sullivan King</a><a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-zomboy">Zomboy</a></p></div></details></div>
<div class="gdir-group" data-letter="F"><p class="gdir-letter" id="gdir-F">F</p><details class="gdir-item" id="artist-flume" data-g="futurebass wonky hybrid" data-s="flume future bass wonky / experimental hybrid / genre-fluid"><summary><span class="gdir-name">Flume</span><span class="gdir-sum">Future Bass · Wonky / Experimental · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is Flume?</h3><p class="gdir-answer">Flume's main genre is Future Bass, with Wonky / Experimental and Hybrid / Genre-Fluid also in the mix. The artist most credited with the future bass sound, now experimental electronic.</p><div class="gdir-tags"><span class="gdir-tag is-main">Future Bass</span><span class="gdir-tag">Wonky / Experimental</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Sydney, Australia</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-san-holo">San Holo</a><a href="#artist-porter-robinson">Porter Robinson</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-flux-pavilion" data-g="dubstep brostep melodic" data-s="flux pavilion dubstep brostep melodic dubstep"><summary><span class="gdir-name">Flux Pavilion</span><span class="gdir-sum">Dubstep · Brostep · Melodic Dubstep</span></summary><div class="gdir-body"><h3>What genre is Flux Pavilion?</h3><p class="gdir-answer">Flux Pavilion is a UK dubstep producer from the 2010s brostep wave, known for big melodic hooks over heavy drops. Kanye West and Jay-Z sampled his biggest track.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Brostep</span><span class="gdir-tag">Melodic Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Joshua Steele</dd></div><div><dt>From</dt><dd>UK</dd></div><div><dt>Label</dt><dd>Circus Records (co-founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Circus Records (2010–2013)</strong> "I Can't Stop" and "Bass Cannon" became the anthems of early festival dubstep.</li><li><strong>Later</strong> Tesla (2015) and more vocal, melodic bass.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "I Can't Stop" · "Bass Cannon"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-doctor-p">Doctor P</a><a href="#artist-rusko">Rusko</a><a href="#artist-nero">Nero</a><a href="#artist-adventure-club">Adventure Club</a></p></div></details></div>
<div class="gdir-group" data-letter="G"><p class="gdir-letter" id="gdir-G">G</p><details class="gdir-item gdir-big" id="artist-ganja-white-night" data-g="wonky dubstep deep" data-s="ganja white night wonky / experimental dubstep uk / deep dubstep"><summary><span class="gdir-name">Ganja White Night</span><span class="gdir-sum">Wonky / Experimental · Dubstep · UK / Deep Dubstep</span></summary><div class="gdir-body"><h3>What genre is Ganja White Night?</h3><p class="gdir-answer">Ganja White Night plays "wobble" dubstep: slow, groovy, heavy and melodic, with reggae and dub roots. They are the reference point for the wonky, chill-heavy sound.</p><div class="gdir-tags"><span class="gdir-tag is-main">Wonky / Experimental</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">UK / Deep Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Benjamin Bayeul and Charlie Dodson (duo)</dd></div><div><dt>From</dt><dd>Brussels, Belgium</dd></div><div><dt>Label</dt><dd>SubCarbon (founders)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Reggae dubstep (2009–2016)</strong> Dub-heavy, reggae-sampling dubstep.</li><li><strong>Wobble era (2017–now)</strong> The Wobble, Dark Wobble and later albums, and big North American tours.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Mr. Wobble" · "Journey" (with Big Gigantic)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-liquid-stranger">Liquid Stranger</a><a href="#artist-griz">GRiZ</a><a href="#artist-of-the-trees">Of The Trees</a><a href="#artist-mersiv">Mersiv</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-getter" data-g="dubstep trap hybrid" data-s="getter dubstep trap hybrid / genre-fluid"><summary><span class="gdir-name">Getter</span><span class="gdir-sum">Dubstep · Trap · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is Getter?</h3><p class="gdir-answer">Getter is a dubstep producer who also makes trap, hip-hop and indie-electronic music. His album Visceral (2018) went almost fully emo and indie, and he later returned to heavy bass.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Trap</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Tanner Petulla</dd></div><div><dt>From</dt><dd>Los Angeles, CA</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Heavy era (2013–2017)</strong> Hard dubstep and trap on OWSLA and Mad Decent.</li><li><strong>Visceral (2018)</strong> Downtempo, guitar-led, emotional album.</li><li><strong>Return</strong> Back to dubstep and trap.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Head Splitter" · "Rip N Dip"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-nghtmre">NGHTMRE</a><a href="#artist-herobust">HEROBUST</a><a href="#artist-skrillex">Skrillex</a><a href="#artist-kill-the-noise">Kill The Noise</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-griz" data-g="funk glitch dubstep" data-s="griz future funk glitch hop dubstep"><summary><span class="gdir-name">GRiZ</span><span class="gdir-sum">Future Funk · Glitch Hop · Dubstep</span></summary><div class="gdir-body"><h3>What genre is GRiZ?</h3><p class="gdir-answer">GRiZ plays future funk: electro-soul, glitch hop and dubstep with live saxophone. His sets get heavy, but the base is funk and soul sampling.</p><div class="gdir-tags"><span class="gdir-tag is-main">Future Funk</span><span class="gdir-tag">Glitch Hop</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Grant Kwiecinski</dd></div><div><dt>From</dt><dd>Detroit, MI</dd></div><div><dt>Label</dt><dd>All Good Records (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Glitch hop (2011–2016)</strong> Mad Liberation and Rebel Era: sax-heavy electro-soul.</li><li><strong>Bass crossover (2017–now)</strong> "Griztronics" with Subtronics and heavier dubstep moments. Rainbow Brain (2021) and Future Funk Volume 1 (2026).</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Griztronics" (with Subtronics) · "Good Times Roll" (with Big Gigantic) · "Gettin' Live"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-ganja-white-night">Ganja White Night</a><a href="#artist-liquid-stranger">Liquid Stranger</a><a href="#artist-boogie-t">Boogie T</a><a href="#artist-big-gigantic">Big Gigantic</a></p></div></details>
<details class="gdir-item" id="artist-gryffin" data-g="melodic futurebass" data-s="gryffin melodic dubstep future bass"><summary><span class="gdir-name">Gryffin</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Gryffin?</h3><p class="gdir-answer">Gryffin's main genre is Melodic Dubstep, with Future Bass also in the mix. Melodic house and future bass with live guitar and keys, lighter than dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Los Angeles, CA</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-illenium">ILLENIUM</a><a href="#artist-dabin">Dabin</a></p></div></details></div>
<div class="gdir-group" data-letter="H"><p class="gdir-letter" id="gdir-H">H</p><details class="gdir-item" id="artist-habstrakt" data-g="basshouse" data-s="habstrakt bass house"><summary><span class="gdir-name">Habstrakt</span><span class="gdir-sum">Bass House</span></summary><div class="gdir-body"><h3>What genre is Habstrakt?</h3><p class="gdir-answer">Habstrakt's main genre is Bass House. Wobbly, aggressive bass house.</p><div class="gdir-tags"><span class="gdir-tag is-main">Bass House</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>France</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-malaa">Malaa</a><a href="#artist-jauz">JAUZ</a></p></div></details>
<details class="gdir-item" id="artist-hamdi" data-g="ukg dubstep" data-s="hamdi uk garage / bassline dubstep"><summary><span class="gdir-name">Hamdi</span><span class="gdir-sum">UK Garage / Bassline · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Hamdi?</h3><p class="gdir-answer">Hamdi's main genre is UK Garage / Bassline, with Dubstep also in the mix. UK bassline and dubstep, known for the viral hit "Skanka."</p><div class="gdir-tags"><span class="gdir-tag is-main">UK Garage / Bassline</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-skrillex">Skrillex</a><a href="#artist-caspa">Caspa</a></p></div></details>
<details class="gdir-item" id="artist-herobust" data-g="trap dubstep" data-s="herobust trap dubstep"><summary><span class="gdir-name">HEROBUST</span><span class="gdir-sum">Trap · Dubstep</span></summary><div class="gdir-body"><h3>What genre is HEROBUST?</h3><p class="gdir-answer">HEROBUST's main genre is Trap, with Dubstep also in the mix. Hard trap and dubstep with heavy hip-hop energy.</p><div class="gdir-tags"><span class="gdir-tag is-main">Trap</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Atlanta, GA</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-getter">Getter</a><a href="#artist-atliens">ATLiens</a></p></div></details></div>
<div class="gdir-group" data-letter="I"><p class="gdir-letter" id="gdir-I">I</p><details class="gdir-item gdir-big" id="artist-illenium" data-g="melodic futurebass dubstep" data-s="illenium melodic dubstep future bass dubstep"><summary><span class="gdir-name">ILLENIUM</span><span class="gdir-sum">Melodic Dubstep · Future Bass · Dubstep</span></summary><div class="gdir-body"><h3>What genre is ILLENIUM?</h3><p class="gdir-answer">ILLENIUM plays melodic dubstep and future bass. His music pairs emotional pop vocals with big dubstep drops, and he is one of the biggest-selling acts melodic bass has produced.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Nick Miller</dd></div><div><dt>From</dt><dd>Denver, CO</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Ashes era (2016–2018)</strong> Ashes and Awake built the emotional, piano-and-vocal future bass sound.</li><li><strong>Arena era (2019–2023)</strong> Ascend, Fallen Embers and the self-titled ILLENIUM (2023) brought rock vocalists and stadium shows.</li><li><strong>Odyssey (2026)</strong> Odyssey (Feb 2026) became another No. 1 dance album and launched a Sphere Las Vegas residency.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Good Things Fall Apart" (with Jon Bellion) · "Takeaway" (with The Chainsmokers) · "Feel Alive" (with Bastille &amp; Dabin)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-seven-lions">Seven Lions</a><a href="#artist-said-the-sky">Said The Sky</a><a href="#artist-slander">SLANDER</a><a href="#artist-dabin">Dabin</a></p></div></details>
<details class="gdir-item" id="artist-infekt" data-g="riddim heavy" data-s="infekt riddim heavy dubstep"><summary><span class="gdir-name">INFEKT</span><span class="gdir-sum">Riddim · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is INFEKT?</h3><p class="gdir-answer">INFEKT's main genre is Riddim, with Heavy Dubstep also in the mix. Heavy riddim and dubstep, long associated with Excision's Rottun crew.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Heavy Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>France</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-excision">Excision</a><a href="#artist-code-pandorum">Code: Pandorum</a></p></div></details></div>
<div class="gdir-group" data-letter="J"><p class="gdir-letter" id="gdir-J">J</p><details class="gdir-item gdir-big" id="artist-jauz" data-g="basshouse dubstep electro" data-s="jauz bass house dubstep electro house"><summary><span class="gdir-name">JAUZ</span><span class="gdir-sum">Bass House · Dubstep · Electro House</span></summary><div class="gdir-body"><h3>What genre is JAUZ?</h3><p class="gdir-answer">JAUZ plays bass house and dubstep. He is known for his "Off The Deep End" shark theme and swings between house grooves and heavy drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Bass House</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Electro House</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Sam Vogel</dd></div><div><dt>From</dt><dd>Los Angeles, CA</dd></div><div><dt>Label</dt><dd>Bite This! (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> "Feel The Volume," "Rock The Party" (with Pegboard Nerds) and the Bite This! label.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Feel The Volume" · "Rock The Party"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-ray-volpe">Ray Volpe</a><a href="#artist-malaa">Malaa</a><a href="#artist-habstrakt">Habstrakt</a><a href="#artist-ac-slater">AC Slater</a></p></div></details>
<details class="gdir-item" id="artist-jessica-audiffred" data-g="heavy riddim" data-s="jessica audiffred heavy dubstep riddim"><summary><span class="gdir-name">Jessica Audiffred</span><span class="gdir-sum">Heavy Dubstep · Riddim</span></summary><div class="gdir-body"><h3>What genre is Jessica Audiffred?</h3><p class="gdir-answer">Jessica Audiffred's main genre is Heavy Dubstep, with Riddim also in the mix. Heavy dubstep and riddim from one of Latin America's biggest bass names.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Riddim</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Mexico</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-level-up">LEVEL UP</a><a href="#artist-excision">Excision</a></p></div></details>
<details class="gdir-item" id="artist-joyryde" data-g="basshouse dubstep" data-s="joyryde bass house dubstep"><summary><span class="gdir-name">Joyryde</span><span class="gdir-sum">Bass House · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Joyryde?</h3><p class="gdir-answer">Joyryde's main genre is Bass House, with Dubstep also in the mix. Hot-rod-themed bass house with dubstep weight.</p><div class="gdir-tags"><span class="gdir-tag is-main">Bass House</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-jauz">JAUZ</a><a href="#artist-habstrakt">Habstrakt</a></p></div></details></div>
<div class="gdir-group" data-letter="K"><p class="gdir-letter" id="gdir-K">K</p><details class="gdir-item gdir-big" id="artist-kai-wachi" data-g="heavy tearout metal" data-s="kai wachi heavy dubstep tearout metal &amp; rock bass"><summary><span class="gdir-name">Kai Wachi</span><span class="gdir-sum">Heavy Dubstep · Tearout · Metal &amp; Rock Bass</span></summary><div class="gdir-body"><h3>What genre is Kai Wachi?</h3><p class="gdir-answer">Kai Wachi plays heavy, dark dubstep with metal and horror influence. His tracks are slow, crushing and moody, with guitar and screamed vocals.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Tearout</span><span class="gdir-tag">Metal &amp; Rock Bass</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>USA</dd></div><div><dt>Label</dt><dd>Never Say Die; Excision's camp</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Rise (2017–2020)</strong> Dark heavy dubstep releases and Lost Lands sets.</li><li><strong>Recent</strong> Metalcore collabs and darker, cinematic heavy bass.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-svdden-death">Svdden Death</a><a href="#artist-sullivan-king">Sullivan King</a><a href="#artist-marauda">Marauda</a><a href="#artist-excision">Excision</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-kayzo" data-g="dubstep hardstyle metal" data-s="kayzo dubstep hardstyle crossover metal &amp; rock bass"><summary><span class="gdir-name">Kayzo</span><span class="gdir-sum">Dubstep · Hardstyle Crossover · Metal &amp; Rock Bass</span></summary><div class="gdir-body"><h3>What genre is Kayzo?</h3><p class="gdir-answer">Kayzo blends dubstep, hardstyle and metal. His sets swing between heavy bass and rock collabs.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Hardstyle Crossover</span><span class="gdir-tag">Metal &amp; Rock Bass</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Hayden Capuozzo</dd></div><div><dt>From</dt><dd>Dallas, TX</dd></div><div><dt>Label</dt><dd>Welcome Records (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Unleashed (2018), Blueprint (2019) and rock-band collabs.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-sullivan-king">Sullivan King</a><a href="#artist-excision">Excision</a><a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-dirtyphonics">Dirtyphonics</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-kill-the-noise" data-g="dubstep electro brostep" data-s="kill the noise dubstep electro house brostep"><summary><span class="gdir-name">Kill The Noise</span><span class="gdir-sum">Dubstep · Electro House · Brostep</span></summary><div class="gdir-body"><h3>What genre is Kill The Noise?</h3><p class="gdir-answer">Kill The Noise makes aggressive dubstep and electro with punk and rock energy. He was an OWSLA-era staple.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Electro House</span><span class="gdir-tag">Brostep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Jake Stanczak</dd></div><div><dt>From</dt><dd>Rochester, NY</dd></div><div><dt>Label</dt><dd>OWSLA (classic era)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Black Magic and Occult Classic, plus "Kill It 4 The Kids."</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Kill It 4 The Kids" · "Kill The Noise (Part 1)"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-skrillex">Skrillex</a><a href="#artist-space-laces">Space Laces</a><a href="#artist-knife-party">Knife Party</a><a href="#artist-getter">Getter</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-knife-party" data-g="electro dubstep brostep" data-s="knife party electro house dubstep brostep"><summary><span class="gdir-name">Knife Party</span><span class="gdir-sum">Electro House · Dubstep · Brostep</span></summary><div class="gdir-body"><h3>What genre is Knife Party?</h3><p class="gdir-answer">Knife Party plays electro house and dubstep. The Pendulum duo made some of the biggest festival tracks of the 2010s with a mix of electro and brostep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Electro House</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Brostep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Rob Swire and Gareth McGrillen (duo, of Pendulum)</dd></div><div><dt>From</dt><dd>Perth, Australia / UK</dd></div><div><dt>Label</dt><dd>Earstorm (founders)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>2011–2014 peak</strong> "Internet Friends," "Bonfire" and "Centipede" defined the electro-dubstep crossover. They also returned to Pendulum.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Bonfire" · "Internet Friends" · "Centipede"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-skrillex">Skrillex</a><a href="#artist-nero">Nero</a><a href="#artist-pendulum">Pendulum</a><a href="#artist-zomboy">Zomboy</a></p></div></details>
<details class="gdir-item" id="artist-kompany" data-g="heavy riddim" data-s="kompany heavy dubstep riddim"><summary><span class="gdir-name">Kompany</span><span class="gdir-sum">Heavy Dubstep · Riddim</span></summary><div class="gdir-body"><h3>What genre is Kompany?</h3><p class="gdir-answer">Kompany's main genre is Heavy Dubstep, with Riddim also in the mix. Heavy dubstep and riddim, frequent Excision camp collaborator.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Riddim</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-excision">Excision</a><a href="#artist-wooli">Wooli</a></p></div></details></div>
<div class="gdir-group" data-letter="L"><p class="gdir-letter" id="gdir-L">L</p><details class="gdir-item" id="artist-last-heroes" data-g="melodic futurebass" data-s="last heroes melodic dubstep future bass"><summary><span class="gdir-name">Last Heroes</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Last Heroes?</h3><p class="gdir-answer">Last Heroes's main genre is Melodic Dubstep, with Future Bass also in the mix. Dreamy melodic bass, often on Ophelia.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-crystal-skies">Crystal Skies</a><a href="#artist-seven-lions">Seven Lions</a></p></div></details>
<details class="gdir-item" id="artist-leotrix" data-g="tearout dubstep" data-s="leotrix tearout dubstep"><summary><span class="gdir-name">Leotrix</span><span class="gdir-sum">Tearout · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Leotrix?</h3><p class="gdir-answer">Leotrix's main genre is Tearout, with Dubstep also in the mix. Complex, high-speed tearout dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Tearout</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-marauda">Marauda</a><a href="#artist-phiso">Phiso</a></p></div></details>
<details class="gdir-item" id="artist-level-up" data-g="heavy tearout riddim" data-s="level up heavy dubstep tearout riddim"><summary><span class="gdir-name">LEVEL UP</span><span class="gdir-sum">Heavy Dubstep · Tearout · Riddim</span></summary><div class="gdir-body"><h3>What genre is LEVEL UP?</h3><p class="gdir-answer">LEVEL UP's main genre is Heavy Dubstep, with Tearout and Riddim also in the mix. Heavy dubstep and tearout with a high-energy, chaotic style.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Tearout</span><span class="gdir-tag">Riddim</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-jessica-audiffred">Jessica Audiffred</a><a href="#artist-sippy">SIPPY</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-liquid-stranger" data-g="wonky dubstep midtempo" data-s="liquid stranger wonky / experimental dubstep midtempo"><summary><span class="gdir-name">Liquid Stranger</span><span class="gdir-sum">Wonky / Experimental · Dubstep · Midtempo</span></summary><div class="gdir-body"><h3>What genre is Liquid Stranger?</h3><p class="gdir-answer">Liquid Stranger plays experimental, "wonky" bass. His sets mix dubstep, dub, midtempo and psychedelic sound design. His label WAKAAN is a home base for the weird side of bass.</p><div class="gdir-tags"><span class="gdir-tag is-main">Wonky / Experimental</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Midtempo</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Martin Stääf</dd></div><div><dt>From</dt><dd>Sweden</dd></div><div><dt>Label</dt><dd>WAKAAN (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Dub roots (2000s)</strong> Started in dub and reggae-based bass music.</li><li><strong>WAKAAN (2016–now)</strong> Founded WAKAAN and its festival, signing experimental producers from around the world.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-rezz">REZZ</a><a href="#artist-ganja-white-night">Ganja White Night</a><a href="#artist-of-the-trees">Of The Trees</a><a href="#artist-tipper">Tipper</a></p></div></details></div>
<div class="gdir-group" data-letter="M"><p class="gdir-letter" id="gdir-M">M</p><details class="gdir-item" id="artist-malaa" data-g="basshouse" data-s="malaa bass house"><summary><span class="gdir-name">Malaa</span><span class="gdir-sum">Bass House</span></summary><div class="gdir-body"><h3>What genre is Malaa?</h3><p class="gdir-answer">Malaa's main genre is Bass House. Masked French bass house producer known for grimy, swinging drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Bass House</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>France (masked)</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-jauz">JAUZ</a><a href="#artist-habstrakt">Habstrakt</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-marauda" data-g="tearout heavy riddim" data-s="marauda tearout heavy dubstep riddim"><summary><span class="gdir-name">Marauda</span><span class="gdir-sum">Tearout · Heavy Dubstep · Riddim</span></summary><div class="gdir-body"><h3>What genre is Marauda?</h3><p class="gdir-answer">Marauda plays tearout and heavy dubstep. His sound is fast-moving, gritty and aggressive, and he is a big part of the tearout revival.</p><div class="gdir-tags"><span class="gdir-tag is-main">Tearout</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Riddim</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>USA</dd></div><div><dt>Label</dt><dd>Never Say Die and others</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Riddim and tearout EPs, heavy collabs and big festival bass stages.</li></ul><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-svdden-death">Svdden Death</a><a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-eptic">Eptic</a></p></div></details>
<details class="gdir-item" id="artist-mersiv" data-g="wonky glitch" data-s="mersiv wonky / experimental glitch hop"><summary><span class="gdir-name">Mersiv</span><span class="gdir-sum">Wonky / Experimental · Glitch Hop</span></summary><div class="gdir-body"><h3>What genre is Mersiv?</h3><p class="gdir-answer">Mersiv's main genre is Wonky / Experimental, with Glitch Hop also in the mix. Groovy, wonky bass with hip-hop swing.</p><div class="gdir-tags"><span class="gdir-tag is-main">Wonky / Experimental</span><span class="gdir-tag">Glitch Hop</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-of-the-trees">Of The Trees</a><a href="#artist-ganja-white-night">Ganja White Night</a></p></div></details>
<details class="gdir-item" id="artist-midnight-tyrannosaurus" data-g="heavy riddim tearout" data-s="midnight tyrannosaurus heavy dubstep riddim tearout"><summary><span class="gdir-name">Midnight Tyrannosaurus</span><span class="gdir-sum">Heavy Dubstep · Riddim · Tearout</span></summary><div class="gdir-body"><h3>What genre is Midnight Tyrannosaurus?</h3><p class="gdir-answer">Midnight Tyrannosaurus's main genre is Heavy Dubstep, with Riddim and Tearout also in the mix. Brutal heavy dubstep and riddim, a Lost Lands regular.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Riddim</span><span class="gdir-tag">Tearout</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-svdden-death">Svdden Death</a></p></div></details>
<details class="gdir-item" id="artist-mitis" data-g="melodic futurebass" data-s="mitis melodic dubstep future bass"><summary><span class="gdir-name">MitiS</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is MitiS?</h3><p class="gdir-answer">MitiS's main genre is Melodic Dubstep, with Future Bass also in the mix. Piano-led melodic dubstep, one of the genre's early specialists.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-adventure-club">Adventure Club</a><a href="#artist-said-the-sky">Said The Sky</a></p></div></details>
<details class="gdir-item" id="artist-monxx" data-g="heavy riddim" data-s="monxx heavy dubstep riddim"><summary><span class="gdir-name">MONXX</span><span class="gdir-sum">Heavy Dubstep · Riddim</span></summary><div class="gdir-body"><h3>What genre is MONXX?</h3><p class="gdir-answer">MONXX's main genre is Heavy Dubstep, with Riddim also in the mix. Fast-paced heavy riddim and tearout.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Riddim</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-marauda">Marauda</a><a href="#artist-midnight-tyrannosaurus">Midnight Tyrannosaurus</a></p></div></details>
<details class="gdir-item" id="artist-must-die" data-g="dubstep heavy wonky" data-s="must die! dubstep heavy dubstep wonky / experimental"><summary><span class="gdir-name">MUST DIE!</span><span class="gdir-sum">Dubstep · Heavy Dubstep · Wonky / Experimental</span></summary><div class="gdir-body"><h3>What genre is MUST DIE!?</h3><p class="gdir-answer">MUST DIE!'s main genre is Dubstep, with Heavy Dubstep and Wonky / Experimental also in the mix. Experimental heavy dubstep with technical sound design.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Wonky / Experimental</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-virtual-riot">Virtual Riot</a><a href="#artist-zomboy">Zomboy</a></p></div></details></div>
<div class="gdir-group" data-letter="N"><p class="gdir-letter" id="gdir-N">N</p><details class="gdir-item gdir-big" id="artist-nero" data-g="dubstep dnb electro" data-s="nero dubstep drum &amp; bass electro house"><summary><span class="gdir-name">Nero</span><span class="gdir-sum">Dubstep · Drum &amp; Bass · Electro House</span></summary><div class="gdir-body"><h3>What genre is Nero?</h3><p class="gdir-answer">Nero made cinematic dubstep, drumstep and drum &amp; bass with 80s-style synths. Welcome Reality (2011) is one of dubstep's landmark albums.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Drum &amp; Bass</span><span class="gdir-tag">Electro House</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Dan Stephens, Joe Ray and Alana Watson</dd></div><div><dt>From</dt><dd>London, UK</dd></div><div><dt>Label</dt><dd>MTA Records (classic era)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>2010–2015</strong> Welcome Reality and Between II Worlds. Their "Promises" was a UK No. 1.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Promises" · "Me &amp; You" · "Guilt"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-knife-party">Knife Party</a><a href="#artist-flux-pavilion">Flux Pavilion</a><a href="#artist-pendulum">Pendulum</a><a href="#artist-sub-focus">Sub Focus</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-nghtmre" data-g="trap dubstep melodic" data-s="nghtmre trap dubstep melodic dubstep"><summary><span class="gdir-name">NGHTMRE</span><span class="gdir-sum">Trap · Dubstep · Melodic Dubstep</span></summary><div class="gdir-body"><h3>What genre is NGHTMRE?</h3><p class="gdir-answer">NGHTMRE started in festival trap and plays dubstep, trap and melodic bass. He co-founded Gud Vibes with SLANDER.</p><div class="gdir-tags"><span class="gdir-tag is-main">Trap</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Melodic Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Tyler Marenyi</dd></div><div><dt>From</dt><dd>USA</dd></div><div><dt>Label</dt><dd>Gud Vibes (co-founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Trap (2014–2017)</strong> "Street" and "Hold Me Down," peak festival trap.</li><li><strong>Later</strong> Heavier dubstep and melodic bass, plus Gud Vibes.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Street" · "Gud Vibes" (with SLANDER)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-slander">SLANDER</a><a href="#artist-getter">Getter</a><a href="#artist-zeds-dead">Zeds Dead</a><a href="#artist-herobust">HEROBUST</a></p></div></details>
<details class="gdir-item" id="artist-nikki-nair" data-g="wonky hybrid ukg" data-s="nikki nair wonky / experimental hybrid / genre-fluid uk garage / bassline"><summary><span class="gdir-name">Nikki Nair</span><span class="gdir-sum">Wonky / Experimental · Hybrid / Genre-Fluid · UK Garage / Bassline</span></summary><div class="gdir-body"><h3>What genre is Nikki Nair?</h3><p class="gdir-answer">Nikki Nair's main genre is Wonky / Experimental, with Hybrid / Genre-Fluid and UK Garage / Bassline also in the mix. Glitchy breakbeat bass that mixes dubstep, UK bass and house.</p><div class="gdir-tags"><span class="gdir-tag is-main">Wonky / Experimental</span><span class="gdir-tag">Hybrid / Genre-Fluid</span><span class="gdir-tag">UK Garage / Bassline</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Atlanta, GA</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-tape-b">Tape B</a><a href="#artist-skrillex">Skrillex</a></p></div></details>
<details class="gdir-item" id="artist-nurko" data-g="melodic futurebass" data-s="nurko melodic dubstep future bass"><summary><span class="gdir-name">Nurko</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Nurko?</h3><p class="gdir-answer">Nurko's main genre is Melodic Dubstep, with Future Bass also in the mix. Emotional melodic dubstep with pop vocals.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-illenium">ILLENIUM</a><a href="#artist-said-the-sky">Said The Sky</a></p></div></details></div>
<div class="gdir-group" data-letter="O"><p class="gdir-letter" id="gdir-O">O</p><details class="gdir-item" id="artist-of-the-trees" data-g="wonky deep midtempo" data-s="of the trees wonky / experimental uk / deep dubstep midtempo"><summary><span class="gdir-name">Of The Trees</span><span class="gdir-sum">Wonky / Experimental · UK / Deep Dubstep · Midtempo</span></summary><div class="gdir-body"><h3>What genre is Of The Trees?</h3><p class="gdir-answer">Of The Trees's main genre is Wonky / Experimental, with UK / Deep Dubstep and Midtempo also in the mix. Psychedelic, dub-heavy wonky bass.</p><div class="gdir-tags"><span class="gdir-tag is-main">Wonky / Experimental</span><span class="gdir-tag">UK / Deep Dubstep</span><span class="gdir-tag">Midtempo</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-liquid-stranger">Liquid Stranger</a><a href="#artist-mersiv">Mersiv</a></p></div></details></div>
<div class="gdir-group" data-letter="P"><p class="gdir-letter" id="gdir-P">P</p><details class="gdir-item" id="artist-peekaboo" data-g="tearout wonky riddim" data-s="peekaboo tearout wonky / experimental riddim"><summary><span class="gdir-name">PEEKABOO</span><span class="gdir-sum">Tearout · Wonky / Experimental · Riddim</span></summary><div class="gdir-body"><h3>What genre is PEEKABOO?</h3><p class="gdir-answer">PEEKABOO's main genre is Tearout, with Wonky / Experimental and Riddim also in the mix. Experimental, wubby tearout with strange, bouncy sound design.</p><div class="gdir-tags"><span class="gdir-tag is-main">Tearout</span><span class="gdir-tag">Wonky / Experimental</span><span class="gdir-tag">Riddim</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-mersiv">Mersiv</a></p></div></details>
<details class="gdir-item" id="artist-pendulum" data-g="dnb metal electro" data-s="pendulum drum &amp; bass metal &amp; rock bass electro house"><summary><span class="gdir-name">Pendulum</span><span class="gdir-sum">Drum &amp; Bass · Metal &amp; Rock Bass · Electro House</span></summary><div class="gdir-body"><h3>What genre is Pendulum?</h3><p class="gdir-answer">Pendulum's main genre is Drum &amp; Bass, with Metal &amp; Rock Bass and Electro House also in the mix. Drum &amp; bass with rock and metal energy.</p><div class="gdir-tags"><span class="gdir-tag is-main">Drum &amp; Bass</span><span class="gdir-tag">Metal &amp; Rock Bass</span><span class="gdir-tag">Electro House</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Perth, Australia / UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-knife-party">Knife Party</a><a href="#artist-sub-focus">Sub Focus</a></p></div></details>
<details class="gdir-item" id="artist-phiso" data-g="riddim tearout" data-s="phiso riddim tearout"><summary><span class="gdir-name">Phiso</span><span class="gdir-sum">Riddim · Tearout</span></summary><div class="gdir-body"><h3>What genre is Phiso?</h3><p class="gdir-answer">Phiso's main genre is Riddim, with Tearout also in the mix. Glitchy, technical riddim and tearout.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Tearout</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-samplifire">Samplifire</a></p></div></details>
<details class="gdir-item" id="artist-porter-robinson" data-g="futurebass electro hybrid" data-s="porter robinson future bass electro house hybrid / genre-fluid"><summary><span class="gdir-name">Porter Robinson</span><span class="gdir-sum">Future Bass · Electro House · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is Porter Robinson?</h3><p class="gdir-answer">Porter Robinson's main genre is Future Bass, with Electro House and Hybrid / Genre-Fluid also in the mix. Started in complextro, then made the influential Worlds (2014) and Nurture (2021).</p><div class="gdir-tags"><span class="gdir-tag is-main">Future Bass</span><span class="gdir-tag">Electro House</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Chapel Hill, NC</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-flume">Flume</a><a href="#artist-san-holo">San Holo</a></p></div></details></div>
<div class="gdir-group" data-letter="R"><p class="gdir-letter" id="gdir-R">R</p><details class="gdir-item gdir-big" id="artist-ray-volpe" data-g="dubstep basshouse heavy" data-s="ray volpe dubstep bass house heavy dubstep"><summary><span class="gdir-name">Ray Volpe</span><span class="gdir-sum">Dubstep · Bass House · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is Ray Volpe?</h3><p class="gdir-answer">Ray Volpe plays dubstep with hard bass house crossover. "Laserbeam" became a festival meme anthem, and his debut album FOREVER, VOLPETRON (2025) mixes heavy drops with melody.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Bass House</span><span class="gdir-tag">Heavy Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>USA</dd></div><div><dt>Label</dt><dd>Various</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Breakout</strong> "Laserbeam" took over festival main stages.</li><li><strong>Album</strong> FOREVER, VOLPETRON (2025) blended dubstep and melody, plus bass house tracks like "Payback."</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Laserbeam" · "Payback"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-jauz">JAUZ</a><a href="#artist-space-laces">Space Laces</a><a href="#artist-level-up">LEVEL UP</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-rezz" data-g="midtempo dubstep wonky" data-s="rezz midtempo dubstep wonky / experimental"><summary><span class="gdir-name">REZZ</span><span class="gdir-sum">Midtempo · Dubstep · Wonky / Experimental</span></summary><div class="gdir-body"><h3>What genre is REZZ?</h3><p class="gdir-answer">REZZ is the leading name in midtempo bass. Her sound is dark, slow and hypnotic, around 100 BPM, with techno and dubstep influence.</p><div class="gdir-tags"><span class="gdir-tag is-main">Midtempo</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Wonky / Experimental</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Isabelle Rezazadeh</dd></div><div><dt>From</dt><dd>Niagara Falls, ON, Canada</dd></div><div><dt>Label</dt><dd>mau5trap (early releases)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>mau5trap (2016–2019)</strong> Mass Manipulation (2017) and Certain Kind of Magic (2018) made her the face of midtempo.</li><li><strong>Later albums</strong> Spiral (2021), Can You See Me? (2024) and As The Pendulum Swings (2025). She also headlines Rezz Rocks at Red Rocks each year.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Edge" · "Someone Else" (with Grabbitz) · "Hypnocurrency" (with deadmau5)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-liquid-stranger">Liquid Stranger</a><a href="#artist-space-laces">Space Laces</a><a href="#artist-black-tiger-sex-machine">Black Tiger Sex Machine</a></p></div></details>
<details class="gdir-item" id="artist-riot-ten" data-g="trap dubstep" data-s="riot ten trap dubstep"><summary><span class="gdir-name">Riot Ten</span><span class="gdir-sum">Trap · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Riot Ten?</h3><p class="gdir-answer">Riot Ten's main genre is Trap, with Dubstep also in the mix. "Hype trap" and dubstep for mosh-pit crowds.</p><div class="gdir-tags"><span class="gdir-tag is-main">Trap</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-herobust">HEROBUST</a><a href="#artist-snails">SNAILS</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-rusko" data-g="brostep dubstep deep" data-s="rusko brostep dubstep uk / deep dubstep"><summary><span class="gdir-name">Rusko</span><span class="gdir-sum">Brostep · Dubstep · UK / Deep Dubstep</span></summary><div class="gdir-body"><h3>What genre is Rusko?</h3><p class="gdir-answer">Rusko is an early UK dubstep producer who helped invent the wobbly, party-ready style that became brostep. He bridged London dubstep and the American scene.</p><div class="gdir-tags"><span class="gdir-tag is-main">Brostep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">UK / Deep Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Christopher Mercer</dd></div><div><dt>From</dt><dd>Leeds, UK</dd></div><div><dt>Label</dt><dd>Mad Decent (classic era)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Sub Soldiers (2006–2009)</strong> UK dubstep with Caspa, including FabricLive 37.</li><li><strong>Mainstream (2009–2012)</strong> "Woo Boost," "Cockney Thug" and Mad Decent releases took wobble bass to US festivals.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Woo Boost" · "Cockney Thug" · "Everyday"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-caspa">Caspa</a><a href="#artist-flux-pavilion">Flux Pavilion</a><a href="#artist-doctor-p">Doctor P</a><a href="#artist-skream">Skream</a></p></div></details></div>
<div class="gdir-group" data-letter="S"><p class="gdir-letter" id="gdir-S">S</p><details class="gdir-item gdir-big" id="artist-said-the-sky" data-g="melodic futurebass" data-s="said the sky melodic dubstep future bass"><summary><span class="gdir-name">Said The Sky</span><span class="gdir-sum">Melodic Dubstep · Future Bass</span></summary><div class="gdir-body"><h3>What genre is Said The Sky?</h3><p class="gdir-answer">Said The Sky makes melodic dubstep and future bass with piano at the center. His shows often feature live piano.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Future Bass</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Trevor Christensen</dd></div><div><dt>From</dt><dd>Denver, CO</dd></div><div><dt>Label</dt><dd>Ophelia, Seeking Blue and others</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Early</strong> Future bass and remixes, frequent ILLENIUM collabs.</li><li><strong>Albums</strong> Sentiment (2019) and Sentiment II, plus Seven Lions and ILLENIUM collabs.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Rush Over Me" (with Seven Lions &amp; Illenium) · "All I Got" (with Kwesi)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-illenium">ILLENIUM</a><a href="#artist-seven-lions">Seven Lions</a><a href="#artist-dabin">Dabin</a><a href="#artist-crystal-skies">Crystal Skies</a></p></div></details>
<details class="gdir-item" id="artist-samplifire" data-g="riddim heavy" data-s="samplifire riddim heavy dubstep"><summary><span class="gdir-name">Samplifire</span><span class="gdir-sum">Riddim · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is Samplifire?</h3><p class="gdir-answer">Samplifire's main genre is Riddim, with Heavy Dubstep also in the mix. Bouncy heavy riddim with a playful streak.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Heavy Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-dubloadz">Dubloadz</a><a href="#artist-phiso">Phiso</a></p></div></details>
<details class="gdir-item" id="artist-san-holo" data-g="futurebass hybrid" data-s="san holo future bass hybrid / genre-fluid"><summary><span class="gdir-name">San Holo</span><span class="gdir-sum">Future Bass · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is San Holo?</h3><p class="gdir-answer">San Holo's main genre is Future Bass, with Hybrid / Genre-Fluid also in the mix. Future bass with guitar and indie warmth. Founded bitbird.</p><div class="gdir-tags"><span class="gdir-tag is-main">Future Bass</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>Netherlands</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-flume">Flume</a><a href="#artist-said-the-sky">Said The Sky</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-seven-lions" data-g="melodic dubstep hybrid" data-s="seven lions melodic dubstep dubstep hybrid / genre-fluid"><summary><span class="gdir-name">Seven Lions</span><span class="gdir-sum">Melodic Dubstep · Dubstep · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is Seven Lions?</h3><p class="gdir-answer">Seven Lions makes melodic dubstep with heavy trance influence. His signature move is mixing euphoric trance builds with dubstep drops, and he sometimes plays straight trance sets.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Jeff Montalvo</dd></div><div><dt>From</dt><dd>Santa Barbara, CA</dd></div><div><dt>Label</dt><dd>Ophelia Records (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Early (2012–2016)</strong> "Days to Come" and the Worlds Apart EP set the melodic dubstep template.</li><li><strong>Ophelia (2016–2022)</strong> Founded Ophelia Records, a home for melodic bass. Debut album Beyond the Veil (2022).</li><li><strong>Recent</strong> Asleep in the Garden of Infernal Stars (Dec 2025), plus collabs with trance names like Andrew Bayer.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Days to Come" · "Strangers" (with Myon &amp; Shane 54) · "Rush Over Me" (with Illenium &amp; Said The Sky)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-illenium">ILLENIUM</a><a href="#artist-said-the-sky">Said The Sky</a><a href="#artist-crystal-skies">Crystal Skies</a><a href="#artist-dabin">Dabin</a></p></div></details>
<details class="gdir-item" id="artist-sippy" data-g="heavy dubstep" data-s="sippy heavy dubstep dubstep"><summary><span class="gdir-name">SIPPY</span><span class="gdir-sum">Heavy Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is SIPPY?</h3><p class="gdir-answer">SIPPY's main genre is Heavy Dubstep, with Dubstep also in the mix. Heavy, gritty dubstep with big low-end drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-level-up">LEVEL UP</a><a href="#artist-snails">SNAILS</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-skream" data-g="deep dubstep ukg" data-s="skream uk / deep dubstep dubstep uk garage / bassline"><summary><span class="gdir-name">Skream</span><span class="gdir-sum">UK / Deep Dubstep · Dubstep · UK Garage / Bassline</span></summary><div class="gdir-body"><h3>What genre is Skream?</h3><p class="gdir-answer">Skream is one of the original UK dubstep producers from Croydon. He later moved into house and disco, but "Midnight Request Line" is a founding dubstep record.</p><div class="gdir-tags"><span class="gdir-tag is-main">UK / Deep Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">UK Garage / Bassline</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Oliver Jones</dd></div><div><dt>From</dt><dd>Croydon, London, UK</dd></div><div><dt>Label</dt><dd>Tempa</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Founders (2004–2010)</strong> Tempa releases and Magnetic Man with Benga and Artwork.</li><li><strong>Later</strong> House, disco and techno DJ sets, with occasional dubstep throwbacks.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Midnight Request Line" · "In For The Kill" (remix)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-benga">Benga</a><a href="#artist-digital-mystikz">Digital Mystikz</a><a href="#artist-caspa">Caspa</a><a href="#artist-rusko">Rusko</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-skrillex" data-g="brostep dubstep hybrid ukg trap" data-s="skrillex brostep dubstep hybrid / genre-fluid uk garage / bassline trap"><summary><span class="gdir-name">Skrillex</span><span class="gdir-sum">Brostep · Dubstep · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is Skrillex?</h3><p class="gdir-answer">Skrillex is best known for brostep, the aggressive American style of dubstep he made famous around 2010. He has since moved through trap, UK garage, house, techno and pop, so today he is fairly called a genre-fluid electronic producer with dubstep roots.</p><div class="gdir-tags"><span class="gdir-tag is-main">Brostep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Hybrid / Genre-Fluid</span><span class="gdir-tag">UK Garage / Bassline</span><span class="gdir-tag">Trap</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Sonny Moore</dd></div><div><dt>From</dt><dd>Los Angeles, CA</dd></div><div><dt>Label</dt><dd>OWSLA (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Brostep (2010–2013)</strong> Scary Monsters and Nice Sprites (2010) defined the sound: screeching mid-range bass, metal energy, and Grammy wins that took dubstep mainstream.</li><li><strong>Crossover (2014–2020)</strong> Jack Ü with Diplo, "Where Are Ü Now" with Justin Bieber, trap and pop production, and the OWSLA label.</li><li><strong>Return (2023–now)</strong> Quest for Fire and Don't Get Too Close (2023) mixed dubstep, UK garage and pop. A surprise dubstep-heavy album dropped on April 1, 2025, and he announced the album SOMA in 2026.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Scary Monsters and Nice Sprites" · "Bangarang" · "Rumble" (with Fred again.. &amp; Flowdan)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-rusko">Rusko</a><a href="#artist-knife-party">Knife Party</a><a href="#artist-zomboy">Zomboy</a><a href="#artist-kill-the-noise">Kill The Noise</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-slander" data-g="melodic dubstep trap" data-s="slander melodic dubstep dubstep trap"><summary><span class="gdir-name">SLANDER</span><span class="gdir-sum">Melodic Dubstep · Dubstep · Trap</span></summary><div class="gdir-body"><h3>What genre is SLANDER?</h3><p class="gdir-answer">SLANDER is a melodic bass duo best known for "heaven trap" and emotional melodic dubstep. Live, they swing hard between tearjerker drops and heavy dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Trap</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Derek Andersen and Scott Land (duo)</dd></div><div><dt>From</dt><dd>Los Angeles, CA</dd></div><div><dt>Label</dt><dd>Gud Vibes (co-founders)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Trap era (2014–2017)</strong> Festival trap and the "Heaven Trap" EP.</li><li><strong>Melodic era (2018–now)</strong> "Love Is Gone" turned them into melodic bass stars. Debut album Thrive (2022). Frequent B2Bs with Excision, ILLENIUM and Seven Lions.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Love Is Gone" · "Potions" (with Said The Sky) · "Superhuman"</p><p class="gdir-listen"><span class="gdir-label">On PLURGASM</span> <a href="/artist?id=slander">SLANDER tour dates on PLURGASM</a></p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-illenium">ILLENIUM</a><a href="#artist-nghtmre">NGHTMRE</a><a href="#artist-said-the-sky">Said The Sky</a><a href="#artist-seven-lions">Seven Lions</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-snails" data-g="heavy dubstep trap" data-s="snails heavy dubstep dubstep trap"><summary><span class="gdir-name">SNAILS</span><span class="gdir-sum">Heavy Dubstep · Dubstep · Trap</span></summary><div class="gdir-body"><h3>What genre is SNAILS?</h3><p class="gdir-answer">SNAILS plays heavy dubstep he calls "vomitstep," a gritty, filthy style with trap influence.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Trap</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Fred Lortie</dd></div><div><dt>From</dt><dd>Montreal, QC, Canada</dd></div><div><dt>Label</dt><dd>Slugz Music (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> "King Is Back" and the Slugz Music label.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "King Is Back"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-excision">Excision</a><a href="#artist-herobust">HEROBUST</a><a href="#artist-zomboy">Zomboy</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-space-laces" data-g="dubstep heavy electro" data-s="space laces dubstep heavy dubstep electro house"><summary><span class="gdir-name">Space Laces</span><span class="gdir-sum">Dubstep · Heavy Dubstep · Electro House</span></summary><div class="gdir-body"><h3>What genre is Space Laces?</h3><p class="gdir-answer">Space Laces makes robotic, punchy dubstep with electro and hip-hop influence. He is a sound design favorite and runs the Vaultage label.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Electro House</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>USA</dd></div><div><dt>Label</dt><dd>Vaultage (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Career</strong> Electro and dubstep releases, then the Vaultage compilations and Excision collabs.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Throwin' Elbows" (with Excision)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-virtual-riot">Virtual Riot</a><a href="#artist-excision">Excision</a><a href="#artist-kill-the-noise">Kill The Noise</a><a href="#artist-eptic">Eptic</a></p></div></details>
<details class="gdir-item" id="artist-sub-focus" data-g="dnb dubstep" data-s="sub focus drum &amp; bass dubstep"><summary><span class="gdir-name">Sub Focus</span><span class="gdir-sum">Drum &amp; Bass · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Sub Focus?</h3><p class="gdir-answer">Sub Focus's main genre is Drum &amp; Bass, with Dubstep also in the mix. Big-room drum &amp; bass with early dubstep tracks.</p><div class="gdir-tags"><span class="gdir-tag is-main">Drum &amp; Bass</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-chase-and-status">Chase &amp; Status</a><a href="#artist-pendulum">Pendulum</a></p></div></details>
<details class="gdir-item" id="artist-subfiltronik" data-g="riddim dubstep" data-s="subfiltronik riddim dubstep"><summary><span class="gdir-name">Subfiltronik</span><span class="gdir-sum">Riddim · Dubstep</span></summary><div class="gdir-body"><h3>What genre is Subfiltronik?</h3><p class="gdir-answer">Subfiltronik's main genre is Riddim, with Dubstep also in the mix. Original Disciple-era riddim with stripped-back, repeating drops.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-dubloadz">Dubloadz</a><a href="#artist-infekt">INFEKT</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-subtronics" data-g="dubstep riddim tearout melodic" data-s="subtronics dubstep riddim tearout melodic dubstep"><summary><span class="gdir-name">Subtronics</span><span class="gdir-sum">Dubstep · Riddim · Tearout</span></summary><div class="gdir-body"><h3>What genre is Subtronics?</h3><p class="gdir-answer">Subtronics is a dubstep producer best known for riddim and tearout. He built his name on wonky, cartoonish riddim, then grew into one of the most technical heavy dubstep acts alive, and his recent albums lean into melodic bass and big vocal moments.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Riddim</span><span class="gdir-tag">Tearout</span><span class="gdir-tag">Melodic Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Jesse Kardon</dd></div><div><dt>From</dt><dd>Philadelphia, PA</dd></div><div><dt>Label</dt><dd>Cyclops Recordings (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Early (2016–2019)</strong> Wonky, robotic riddim and the long-running "Now That's What I Call Riddim" mixes, plus early hits on Never Say Die and Rottun. He has joked that those mixes were never really riddim.</li><li><strong>Breakout (2019–2021)</strong> Launched Cyclops Recordings in 2020. Signature sound settles into bouncy, glitchy heavy dubstep with weird sound design and memes everywhere.</li><li><strong>Album era (2022–2025)</strong> Fractals and Antifractals (2022), then Tesseract (2024), which mixed tearout with trap, DnB and melodic tracks. FIBONACCI (Dec 2025) pushed further into cinematic, vocal-led bass with ILLENIUM, Wooli, Grabbitz and others.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Griztronics" (with GRiZ) · "Got Away" (with ILLENIUM) · "Lock In" (with Wooli)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-svdden-death">Svdden Death</a><a href="#artist-wooli">Wooli</a><a href="#artist-marauda">Marauda</a><a href="#artist-excision">Excision</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-sullivan-king" data-g="metal dubstep heavy dnb" data-s="sullivan king metal &amp; rock bass dubstep heavy dubstep drum &amp; bass"><summary><span class="gdir-name">Sullivan King</span><span class="gdir-sum">Metal &amp; Rock Bass · Dubstep · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is Sullivan King?</h3><p class="gdir-answer">Sullivan King blends metal and dubstep. He plays guitar and sings live over heavy dubstep, and his albums lean closer to rock and metal. Fans call the sound metalstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Metal &amp; Rock Bass</span><span class="gdir-tag">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Drum &amp; Bass</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Keaton Prescott</dd></div><div><dt>From</dt><dd>Los Angeles, CA</dd></div><div><dt>Label</dt><dd>Monstercat (Thrones of Blood)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Dubstep era (2016–2020)</strong> Heavy dubstep with guitar riffs, plus the Vantablack EP with Dirtyphonics.</li><li><strong>Rock crossover</strong> Loud (2021), Thrones of Blood (2023) and Chaos Will Bring Peace (2025).</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Thrones of Blood"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-svdden-death">Svdden Death</a><a href="#artist-kayzo">Kayzo</a><a href="#artist-dirtyphonics">Dirtyphonics</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-svdden-death" data-g="riddim heavy metal tearout" data-s="svdden death riddim heavy dubstep metal &amp; rock bass tearout"><summary><span class="gdir-name">Svdden Death</span><span class="gdir-sum">Riddim · Heavy Dubstep · Metal &amp; Rock Bass</span></summary><div class="gdir-body"><h3>What genre is Svdden Death?</h3><p class="gdir-answer">Svdden Death plays riddim and heavy dubstep. His darker VOYD side is slower, more metal-influenced and more sinister, and many fans treat VOYD as its own subgenre.</p><div class="gdir-tags"><span class="gdir-tag is-main">Riddim</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Metal &amp; Rock Bass</span><span class="gdir-tag">Tearout</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Danny Howland</dd></div><div><dt>From</dt><dd>San Jose, CA</dd></div><div><dt>Label</dt><dd>Voyd Music (founder)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Riddim era (2017–2019)</strong> Spelljam and Junkworld EPs on Never Say Die: minimal, demonic riddim.</li><li><strong>VOYD (2018–now)</strong> Voyd Vol. I, Vol. II (2022), Harbinger (2024) and Voyd Vol. 2.5 (2025): heavy, horror-themed bass with metal and halftime energy.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Dissent" (with YVM3) · Voyd Vol. II (album)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-kai-wachi">Kai Wachi</a><a href="#artist-marauda">Marauda</a><a href="#artist-sullivan-king">Sullivan King</a></p></div></details></div>
<div class="gdir-group" data-letter="T"><p class="gdir-letter" id="gdir-T">T</p><details class="gdir-item" id="artist-tape-b" data-g="dubstep hybrid" data-s="tape b dubstep hybrid / genre-fluid"><summary><span class="gdir-name">Tape B</span><span class="gdir-sum">Dubstep · Hybrid / Genre-Fluid</span></summary><div class="gdir-body"><h3>What genre is Tape B?</h3><p class="gdir-answer">Tape B's main genre is Dubstep, with Hybrid / Genre-Fluid also in the mix. Dubstep with breakbeats, hip-hop samples and humor, including "Word Scramble" with Zeds Dead and Subtronics.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-zeds-dead">Zeds Dead</a><a href="#artist-nikki-nair">Nikki Nair</a></p></div></details>
<details class="gdir-item" id="artist-tipper" data-g="glitch wonky deep" data-s="tipper glitch hop wonky / experimental uk / deep dubstep"><summary><span class="gdir-name">Tipper</span><span class="gdir-sum">Glitch Hop · Wonky / Experimental · UK / Deep Dubstep</span></summary><div class="gdir-body"><h3>What genre is Tipper?</h3><p class="gdir-answer">Tipper's main genre is Glitch Hop, with Wonky / Experimental and UK / Deep Dubstep also in the mix. Glitch and experimental bass legend with intricate, psychedelic sound design.</p><div class="gdir-tags"><span class="gdir-tag is-main">Glitch Hop</span><span class="gdir-tag">Wonky / Experimental</span><span class="gdir-tag">UK / Deep Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>UK</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-clozee">CloZee</a><a href="#artist-liquid-stranger">Liquid Stranger</a></p></div></details>
<details class="gdir-item" id="artist-trivecta" data-g="melodic heavy" data-s="trivecta melodic dubstep heavy dubstep"><summary><span class="gdir-name">Trivecta</span><span class="gdir-sum">Melodic Dubstep · Heavy Dubstep</span></summary><div class="gdir-body"><h3>What genre is Trivecta?</h3><p class="gdir-answer">Trivecta's main genre is Melodic Dubstep, with Heavy Dubstep also in the mix. Melodic dubstep that leans heavy, frequent Wooli collaborator.</p><div class="gdir-tags"><span class="gdir-tag is-main">Melodic Dubstep</span><span class="gdir-tag">Heavy Dubstep</span></div><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-wooli">Wooli</a><a href="#artist-seven-lions">Seven Lions</a></p></div></details>
<details class="gdir-item" id="artist-truth" data-g="deep dubstep" data-s="truth uk / deep dubstep dubstep"><summary><span class="gdir-name">TRUTH</span><span class="gdir-sum">UK / Deep Dubstep · Dubstep</span></summary><div class="gdir-body"><h3>What genre is TRUTH?</h3><p class="gdir-answer">TRUTH's main genre is UK / Deep Dubstep, with Dubstep also in the mix. Deep, dark sound system dubstep.</p><div class="gdir-tags"><span class="gdir-tag is-main">UK / Deep Dubstep</span><span class="gdir-tag">Dubstep</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>New Zealand</dd></div></dl><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-digital-mystikz">Digital Mystikz</a><a href="#artist-badklaat">Badklaat</a></p></div></details></div>
<div class="gdir-group" data-letter="V"><p class="gdir-letter" id="gdir-V">V</p><details class="gdir-item gdir-big" id="artist-virtual-riot" data-g="dubstep heavy electro hybrid" data-s="virtual riot dubstep heavy dubstep electro house hybrid / genre-fluid"><summary><span class="gdir-name">Virtual Riot</span><span class="gdir-sum">Dubstep · Heavy Dubstep · Electro House</span></summary><div class="gdir-body"><h3>What genre is Virtual Riot?</h3><p class="gdir-answer">Virtual Riot makes complex, sound-design-heavy dubstep. He is known as a producer's producer, blending dubstep with electro, DnB and melodic sections, and many bass producers learned from his tutorials.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Electro House</span><span class="gdir-tag">Hybrid / Genre-Fluid</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Christian Valentin Brunn</dd></div><div><dt>From</dt><dd>Germany</dd></div><div><dt>Label</dt><dd>Disciple (long-time)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Early (2012–2016)</strong> Complextro and dubstep, including "Energy Drink" and "Idols."</li><li><strong>Disciple era</strong> Leading Disciple producer, with dense, technical heavy dubstep EPs.</li><li><strong>Recent</strong> Burning Out (2026) is a more personal, introspective album.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Energy Drink" · "Idols"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-eptic">Eptic</a><a href="#artist-zomboy">Zomboy</a><a href="#artist-barely-alive">Barely Alive</a><a href="#artist-space-laces">Space Laces</a></p></div></details></div>
<div class="gdir-group" data-letter="W"><p class="gdir-letter" id="gdir-W">W</p><details class="gdir-item gdir-big" id="artist-wooli" data-g="heavy melodic tearout" data-s="wooli heavy dubstep melodic dubstep tearout"><summary><span class="gdir-name">Wooli</span><span class="gdir-sum">Heavy Dubstep · Melodic Dubstep · Tearout</span></summary><div class="gdir-body"><h3>What genre is Wooli?</h3><p class="gdir-answer">Wooli plays heavy dubstep with a strong melodic side. He is known for huge melodic tearout drops and frequent work with Excision and Trivecta.</p><div class="gdir-tags"><span class="gdir-tag is-main">Heavy Dubstep</span><span class="gdir-tag">Melodic Dubstep</span><span class="gdir-tag">Tearout</span></div><dl class="gdir-facts"><div><dt>From</dt><dd>USA</dd></div><div><dt>Label</dt><dd>Excision camp</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Rise</strong> Heavy dubstep on Excision's labels and Lost Lands.</li><li><strong>Recent</strong> Melodic heavy work and the Subtronics collab "Lock In" (2025).</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Lock In" (with Subtronics)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-excision">Excision</a><a href="#artist-subtronics">Subtronics</a><a href="#artist-trivecta">Trivecta</a><a href="#artist-dabin">Dabin</a></p></div></details></div>
<div class="gdir-group" data-letter="Z"><p class="gdir-letter" id="gdir-Z">Z</p><details class="gdir-item gdir-big" id="artist-zeds-dead" data-g="dubstep hybrid dnb melodic" data-s="zeds dead dubstep hybrid / genre-fluid drum &amp; bass melodic dubstep"><summary><span class="gdir-name">Zeds Dead</span><span class="gdir-sum">Dubstep · Hybrid / Genre-Fluid · Drum &amp; Bass</span></summary><div class="gdir-body"><h3>What genre is Zeds Dead?</h3><p class="gdir-answer">Zeds Dead is a dubstep duo whose sound is famously hard to pin down. They came up in early dubstep and drum &amp; bass, and their sets jump between dubstep, hip-hop, DnB, house and melodic bass.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Hybrid / Genre-Fluid</span><span class="gdir-tag">Drum &amp; Bass</span><span class="gdir-tag">Melodic Dubstep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>DC and Hooks (duo)</dd></div><div><dt>From</dt><dd>Toronto, ON, Canada</dd></div><div><dt>Label</dt><dd>Deadbeats (founders)</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Blog era (2009–2013)</strong> Gritty, soulful dubstep and remixes like "Eyes On Fire."</li><li><strong>Northern Lights (2014–2019)</strong> Debut album Northern Lights (2016), launch of the Deadbeats label and Deadrocks at Red Rocks.</li><li><strong>Recent (2020–now)</strong> We Are Deadbeats compilations, a big 2025 album, then a surprise prequel album in June 2026. Still genre-hopping across bass.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Collapse" · "Lost You" (with Twin Shadow &amp; D'Angelo Lacy) · "Eyes On Fire" (remix)</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-subtronics">Subtronics</a><a href="#artist-tape-b">Tape B</a><a href="#artist-ganja-white-night">Ganja White Night</a><a href="#artist-nghtmre">NGHTMRE</a></p></div></details>
<details class="gdir-item gdir-big" id="artist-zomboy" data-g="dubstep heavy brostep" data-s="zomboy dubstep heavy dubstep brostep"><summary><span class="gdir-name">Zomboy</span><span class="gdir-sum">Dubstep · Heavy Dubstep · Brostep</span></summary><div class="gdir-body"><h3>What genre is Zomboy?</h3><p class="gdir-answer">Zomboy is a heavy dubstep producer from the UK. His sound is tight, punchy and horror-themed, sitting between UK dubstep and American brostep.</p><div class="gdir-tags"><span class="gdir-tag is-main">Dubstep</span><span class="gdir-tag">Heavy Dubstep</span><span class="gdir-tag">Brostep</span></div><dl class="gdir-facts"><div><dt>Who</dt><dd>Joshua Mellody</dd></div><div><dt>From</dt><dd>UK</dd></div><div><dt>Label</dt><dd>Never Say Die; Rott n' Roll</dd></div></dl><p class="gdir-label">How the sound changed</p><ul class="gdir-eras"><li><strong>Never Say Die (2011–2016)</strong> "Nuclear (Hands Up)" and "Like a Bitch" made him a top heavy dubstep name.</li><li><strong>Rott n' Roll (2017–now)</strong> Concept albums and EPs, plus Excision and Skrillex collabs.</li></ul><p class="gdir-listen"><span class="gdir-label">Start with</span> "Nuclear (Hands Up)" · "Like a Bitch"</p><p class="gdir-like"><span class="gdir-label">Sounds like</span> <a href="#artist-excision">Excision</a><a href="#artist-eptic">Eptic</a><a href="#artist-virtual-riot">Virtual Riot</a><a href="#artist-must-die">MUST DIE!</a></p></div></details></div>
  <p class="gdir-empty" id="gdir-empty" hidden>No artists match that. Try a different name or genre.</p>
</div>

    <h2 id="genre-cheat-sheet">Genre Cheat Sheet</h2>
    <p>Not sure what tearout or wonky means? Here is the short version of every tag used above. Our <a href="/posts/post-009/">bass music subgenres guide</a> goes deeper.</p>
    <ul class="gdir-defs"><li><strong>Dubstep</strong> Half-time beats around 140 BPM with heavy, sculpted bass. Started in South London in the early 2000s. <a href="/posts/post-009/#dubstep">More on dubstep →</a></li><li><strong>Brostep</strong> The loud, mid-range, metal-flavored American take on dubstep from around 2010. Skrillex is the textbook example.</li><li><strong>Riddim</strong> Stripped-back dubstep built on one repeating, bouncy bass pattern. Minimal on purpose. <a href="/posts/post-009/#riddim">More on riddim →</a></li><li><strong>Tearout</strong> The most aggressive branch of dubstep: chaotic, distorted, constantly shifting bass and fast fills.</li><li><strong>Heavy dubstep</strong> A catch-all for the harder side of dubstep, from riddim to tearout. Think Lost Lands main stage.</li><li><strong>Melodic dubstep / melodic bass</strong> Emotional chords and vocals with dubstep drops. <a href="/posts/post-009/#melodic-bass">More on melodic dubstep →</a></li><li><strong>Future bass</strong> Bright, swelling synth chords and pitched vocals. Softer than dubstep. <a href="/posts/post-009/#future-bass">More on future bass →</a></li><li><strong>Midtempo</strong> Dark, slow (around 90 to 110 BPM), hypnotic bass. REZZ is the face of it. <a href="/posts/post-009/#midtempo">More on midtempo →</a></li><li><strong>Wonky / experimental</strong> Groovy, warped, psychedelic bass that skips the usual drop structure.</li><li><strong>Bass house</strong> House tempo (around 125 BPM) with dubstep-style bass. <a href="/posts/post-009/#bass-house">More on bass house →</a></li><li><strong>Drum &amp; bass</strong> Fast breakbeats around 174 BPM with heavy basslines. <a href="/posts/post-009/#drum-and-bass">More on drum &amp; bass →</a></li></ul>

    <h2 id="genre-faq">FAQ</h2>
    <h3>What is the difference between riddim and tearout?</h3>
    <p>Riddim repeats one simple bass pattern and leaves space. Tearout does the opposite: it changes sounds constantly and stays aggressive the whole time. Many artists, like Subtronics and Marauda, play both.</p>
    <h3>Is melodic dubstep the same as future bass?</h3>
    <p>No, but they overlap. Melodic dubstep keeps a dubstep drop under emotional chords. Future bass swaps the drop for bright, swelling synths. ILLENIUM and Said The Sky move between both.</p>
    <h3>Is Skrillex still dubstep?</h3>
    <p>Partly. Skrillex made brostep famous, then spent years in trap, pop, UK garage and house. His 2025 surprise album brought dubstep back to the front of his sets, so the honest answer is dubstep roots, genre-fluid today.</p>
    <h3>Who is the biggest dubstep artist right now?</h3>
    <p>By festival draw, Excision, Subtronics and ILLENIUM sit at the top of North American bass, with Skrillex as the crossover giant. Excision also runs two of the biggest bass festivals, Lost Lands and Bass Canyon.</p>
    <h3>Why do artists have so many genres listed?</h3>
    <p>Bass artists rarely stay in one lane. Their DJ sets mix styles, and their sound shifts across albums. We list the main genre first, then the others they play or have played.</p>

    <div class="gdir-cta" id="get-listed">
      <p class="gdir-cta-head">Are you a DJ? Get listed.</p>
      <p class="gdir-cta-text">If you want to be added to the directory, or your genres and subgenres have changed, send a request. Include your main genre, the other styles you play, and a link to your music. Fans can use this too if we got something wrong.</p>
      <a class="gdir-cta-btn" href="mailto:beastmodebass7@gmail.com?subject=PLURGASM%20Genre%20Directory%3A%20Add%20/%20Update%20Artist&amp;body=Artist%20/%20DJ%20name%3A%0AAdd%20me%20or%20update%20my%20listing%3F%3A%0AMain%20genre%3A%0AOther%20genres%20/%20subgenres%3A%0AWhere%20you%20are%20based%3A%0ALinks%20%28SoundCloud%2C%20Instagram%2C%20Spotify%29%3A%0A">Request a Listing or Genre Update</a>
      <p class="gdir-cta-mail">Or email <a href="mailto:beastmodebass7@gmail.com">beastmodebass7@gmail.com</a></p>
    </div>
  `
  },
  {
    id: 'canadian-rave-festival-guide',
    title: 'The Ultimate Guide to Canadian Rave & Festival Culture: By Season and Province',
    seoTitle: 'Canadian Rave & Festival Guide: By Season and Province',
    slug: 'canadian-rave-festival-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-10-23',
    category: 'culture',
    coverImage: '/images/blog/canadian-rave-festival-guide.webp',
    excerpt: 'From dancing in a Montreal winter at Igloofest to BC mountain bass at Shambhala, here is your cross-country guide to Canada\'s electronic music festivals, by season and province.',
    published: true,
    featured: true,
    body: `<p>Canada has one of the most distinct rave scenes on the planet. Where else can you dance outdoors in a snowsuit at -20°C, camp in the Kootenay mountains for a family-run bass gathering, and catch a stadium-sized EDM weekend in the same year? The country's festival circuit is shaped by its geography: brutal winters, huge open spaces, and a handful of cities (Montreal above all) with deep underground roots.</p>

<p>This guide breaks Canadian electronic and rave festivals down <strong>by season first, then by province</strong>. It is built to stay useful year after year. Where a 2027 date is confirmed we give it; where it is not, we say when the festival <em>typically</em> runs. It is also a great starting point for US ravers planning a cross-border trip: many of these festivals are a short drive or flight from the border, and the exchange rate and the lineups are both worth the passport stamp.</p>

<div id="post-canada-map" class="post-embed-map"></div>
<p class="post-embed-caption">Canadian festivals on the map — tap a pin for details</p>

<h2>Winter</h2>

<h3>Quebec</h3>
<ul>
<li><a href="/festivals/igloofest"><strong>Igloofest</strong></a> (Montreal, QC): the world's coldest festival. Outdoor winter raving in Old Montreal, running <strong>January 14 to February 6, 2027</strong> across four weekends. Layer up, wear the snowsuit, and dance to stay warm. It is a rite of passage for Canadian ravers. See the full <a href="/festivals/igloofest">Igloofest festival page</a> for details.</li>
</ul>

<h2>Summer</h2>
<p>Almost the entire Canadian festival calendar lives between June and September, and each region has its own flavour.</p>

<h3>British Columbia: the heartland</h3>
<p>BC is home to Canada's most beloved boutique and camping festivals, set in mountains, forests and river valleys.</p>
<ul>
<li><a href="https://shambhalamusicfestival.com" target="_blank" rel="noopener"><strong>Shambhala Music Festival</strong></a> (Salmo, BC): Canada's largest and longest-running electronic festival, running since 1998. It is family-run with no corporate sponsorship, and it is a pillar of the country's rave community. Confirmed for <strong>July 23-26, 2027</strong>.</li>
<li><a href="https://basscoast.ca" target="_blank" rel="noopener"><strong>Bass Coast</strong></a> (Merritt, BC): a boutique, artist-owned, DIY celebration of bass music and electronic culture. It is 19+ and confirmed for <strong>July 9-12, 2027</strong>.</li>
<li><a href="https://www.fvdedinthepark.com" target="_blank" rel="noopener"><strong>FVDED in the Park</strong></a> (Vancouver area): a big-production EDM and hip-hop weekend in the Vancouver area each summer.</li>
</ul>

<h3>Ontario</h3>
<ul>
<li><a href="/festivals/veld-music-festival"><strong>Veld Music Festival</strong></a> (Toronto, ON): Canada's second-biggest EDM festival, pulling roughly 105,000 people to Downsview Park. It typically runs in late July or early August. Details on the <a href="/festivals/veld-music-festival">Veld festival page</a>.</li>
<li><a href="https://www.escapademf.com" target="_blank" rel="noopener"><strong>Escapade Music Festival</strong></a> (Ottawa, ON): a major EDM festival in the capital since 2010, held in summer.</li>
<li><a href="https://www.electricisland.to" target="_blank" rel="noopener"><strong>Electric Island</strong></a> (Toronto, ON): a summer electronic concert and picnic series on the Toronto waterfront, a lower-key, house-and-techno-friendly alternative to the big mainstage weekends.</li>
</ul>

<h3>Quebec</h3>
<p>Montreal has an underground heritage few cities can match, and in summer it hosts both the biggest and the deepest events in the country.</p>
<ul>
<li><a href="https://ilesoniq.com" target="_blank" rel="noopener"><strong>ÎleSoniq</strong></a> (Montreal, QC): now Canada's biggest EDM festival at roughly 76,000 people, held at Parc Jean-Drapeau in early August. We list it on our <a href="/calendar">festival calendar</a>.</li>
<li><a href="/festivals/osheaga"><strong>Osheaga</strong></a> (Montreal, QC): a massive multi-genre festival blending electronic acts with indie and hip-hop, also at Parc Jean-Drapeau in early August. See the <a href="/festivals/osheaga">Osheaga festival page</a>.</li>
<li><a href="https://mutek.org" target="_blank" rel="noopener"><strong>MUTEK</strong></a> (Montreal, QC): more than 27 years of underground electronic music and digital arts, typically in late August. If you want the thinking-person's rave, this is it.</li>
<li><a href="https://piknicelectronik.com" target="_blank" rel="noopener"><strong>Piknic Électronik</strong></a> (Montreal, QC): a weekly outdoor electronic series that runs all summer. It is the easiest way to experience Montreal's scene without buying a festival ticket.</li>
</ul>

<h3>Prairies and the East</h3>
<ul>
<li><strong>Chasing Summer</strong> (Calgary, AB): a summer EDM festival in Alberta's biggest city.</li>
<li><strong>Badlands</strong> (Calgary, AB): an electronic and hip-hop festival timed to the Calgary Stampede in July.</li>
<li><a href="https://futureforest.ca" target="_blank" rel="noopener"><strong>Future Forest</strong></a> (near Fredericton, NB): an off-grid forest electronic festival with stages built from salvaged materials, typically in early August. A true Maritime hidden gem.</li>
</ul>

<h2>Planning your trip</h2>
<ol>
<li><strong>Expect announcements in spring.</strong> Most Canadian summer 2027 lineups and dates are announced in spring. Check each festival's official site, and keep an eye on our <a href="/calendar">festival calendar</a>, where we add dates as they land.</li>
<li><strong>Heading up from the US?</strong> Bring a valid passport, check the border rules for your situation, and book flexible travel until dates are locked. Many festivals sit within a few hours of the border, or a short flight from a major US hub.</li>
<li><strong>Check age limits.</strong> Canadian festivals range from all-ages to 19+ (the legal age varies by province), so confirm before you buy.</li>
<li><strong>Buy from official sources only.</strong> Use the festival's own site or its listed ticketing partner to avoid scams.</li>
</ol>

<h2>Stay safe out there</h2>
<p>Whether you are in a Montreal snowbank or a BC mountain meadow, look after yourself and the people around you. Drink water, take breaks (and dress for the weather, especially at winter events), know where the medical and harm-reduction tents are, and never let a friend go it alone. Read our <a href="/safety">safety guide</a> for more.</p>

<p>Ready to plan? Browse every date we have in the <a href="/calendar">PLURGASM festival calendar</a> and filter by Canada. Peace, love, unity, respect.</p>`
  },

  {
    id: 'us-rave-festival-season-2027-dates',
    shareImage: '/images/og/us-rave-festival-season-2027-dates.webp',
    title: 'US Rave & Festival Season 2027: Dates to Know',
    slug: 'us-rave-festival-season-2027-dates',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-10-09',
    category: 'festival-news',
    coverImage: '/images/blog/us-rave-festival-season-2027-dates.webp',
    excerpt: 'A month-by-month look at the 2027 US rave and festival season: EDC Las Vegas, Project GLOW, Electric Forest, Bass Canyon, Up in the Sky and more, with timing and links to each festival page.',
    published: true,
    featured: true,
    body: `<p>The 2027 rave and festival season is already taking shape. Early dates are landing, headliner rumors are circulating, and the usual crowd is booking flights before lineups even drop. Here is a month-by-month guide to the major US festivals worth planning around, with links to every festival page we have built.</p>

<p>Looking for the rest of this year first? See our guide to <a href="/posts/december-2026-raves-nye-festivals/">December 2026 raves and NYE festivals</a>.</p>
<p><strong>A quick honesty note:</strong> most 2027 dates are still unannounced or unconfirmed. Where a festival has not published its 2027 dates, we say when it <em>typically</em> runs. Always confirm on the festival's official site before you buy tickets or book travel. Want to see everything in one place? Check the <a href="/calendar#rave-schedule-2027">full 2027 rave schedule</a>, or use the <a href="/calendar">raves near me festival calendar</a> and filter by region or distance.</p>
<div style="margin:24px 0;padding:18px 20px;background:rgba(61,255,133,0.06);border-left:3px solid #3dff85;line-height:1.7;">
<p style="margin:0 0 8px;"><strong>Updated November 12, 2026:</strong> more 2027 dates are now official.</p>
<ul style="margin:0;">
<li><strong>Igloofest Montréal:</strong> Jan 14 – Feb 6, with Kaytranada, deadmau5, Fatboy Slim and Subtronics.</li>
<li><strong>Wasteland Orlando</strong> (new): Feb 5–6 at the Central Florida Fairgrounds.</li>
<li><strong>EDC Mexico:</strong> Feb 19–21, Mexico City.</li>
<li><strong>Tomorrowland Winter:</strong> Mar 20–27, Alpe d'Huez, France.</li>
<li><strong>Ultra Miami:</strong> Mar 26–28. <strong>Beyond Wonderland SoCal:</strong> Mar 26–27.</li>
<li><strong>Coachella:</strong> Apr 9–11 and Apr 16–18.</li>
<li><strong>Breakaway 2027:</strong> Tampa Apr 16–17, Atlanta May 14–15, Ohio May 28–29, Minnesota Jun 25–26. Massachusetts and Carolina are not announced yet.</li>
<li><strong>EDC Las Vegas:</strong> confirmed as a two-weekend "Dusk Till Dawn" run: EDC Dusk May 14–16 and EDC Dawn May 21–23.</li>
<li><strong>Burning Man:</strong> Aug 29 – Sep 6.</li>
<li><strong>Wasteland SoCal:</strong> Sep 3–4, NOS Events Center.</li>
<li><strong>EDC Orlando:</strong> Nov 5–7, Tinker Field.</li>
<li><strong>Bonnaroo is taking 2027 off</strong> so The Farm can recover from storm damage. It plans to return in 2028.</li>
</ul>
</div>

<h2>Spring 2027: The season kicks off</h2>
<p>The big Southern California and Miami weekends open the year. <a href="/calendar">Ultra Miami</a>, <a href="/calendar">Beyond Wonderland</a> and Coachella fill late March and April: Ultra runs March 26-28, Beyond Wonderland SoCal March 26-27, and Coachella April 9-11 and 16-18. All three are on the calendar. In Texas, <a href="/festivals/ubbi-dubbi">Ubbi Dubbi</a> returns to Panther Island Pavilion in Fort Worth on April 23-24, 2027, headlined by ILLENIUM.</p>

<h2>May 2027: Vegas and Detroit</h2>
<ul>
<li><a href="/festivals/edc-las-vegas">EDC Las Vegas</a>: typically mid-May at the Las Vegas Motor Speedway, and the biggest electronic music festival in the country. Confirmed for 2027 as two weekends: EDC Dusk May 14-16 and EDC Dawn May 21-23.</li>
<li><a href="/festivals/movement-detroit">Movement Detroit</a>: typically Memorial Day weekend at Hart Plaza, the birthplace of techno. Listed for May 29-31, 2027.</li>
<li><a href="/calendar">Lightning in a Bottle</a>: typically late May in Bakersfield, California.</li>
</ul>

<h2>June 2027: East Coast and the Michigan woods</h2>
<ul>
<li><a href="/festivals/project-glow">Project GLOW</a>: typically early June at RFK Festival Grounds in Washington, DC. The calendar lists June 5-6, 2027.</li>
<li><a href="/festivals/electric-forest">Electric Forest</a>: typically the last full weekend of June in Rothbury, Michigan. Currently estimated at June 24-27, 2027.</li>
</ul>

<h2>July 2027: Summer peaks</h2>
<ul>
<li><a href="/festivals/tomorrowland">Tomorrowland</a>: typically two weekends in mid to late July in Boom, Belgium. Not in the US, but a bucket-list trip for many American ravers.</li>
<li><a href="/calendar">HARD Summer</a> and <a href="/calendar">Dirtybird Campout x Northern Nights</a> usually land in late July or early August in California.</li>
</ul>

<h2>August 2027: Mountains, canyons and bass</h2>
<ul>
<li><a href="/festivals/elements-music-arts-festival">Elements Music &amp; Arts Festival</a>: typically early August at Pocono Raceway in Pennsylvania.</li>
<li><a href="/festivals/up-in-the-sky">Up in the Sky</a>: typically early August in Aspen, Colorado, at Buttermilk.</li>
<li><a href="/festivals/bass-canyon">Bass Canyon</a>: typically mid-August at the Gorge Amphitheatre in George, Washington, curated by Excision.</li>
</ul>

<h2>Fall 2027: Heavy bass and Halloween</h2>
<p>The fall run is stacked with bass and trance. Based on the 2026 season, expect these to return around the same time of year:</p>
<ul>
<li><a href="/festivals/basscon-wasteland">Wasteland SoCal</a>: confirmed for September 3-4, 2027, Labor Day weekend. <a href="/festivals/north-coast-music-festival">North Coast Music Festival</a> typically lands the same weekend.</li>
<li><a href="/festivals/bridge-city-block-party">Bridge City Block Party</a>: typically September in Portland, Oregon.</li>
<li><a href="/festivals/lost-lands">Lost Lands</a>: typically mid to late September in Thornville, Ohio.</li>
<li><a href="/festivals/nocturnal-wonderland">Nocturnal Wonderland</a>: typically September at Glen Helen in San Bernardino.</li>
<li><a href="/festivals/breakaway-massachusetts">Breakaway Massachusetts</a>: typically late August in Worcester. Not announced yet.</li>
<li><a href="/calendar">EDC Orlando</a>: confirmed for November 5-7, 2027 at Tinker Field.</li>
</ul>

<h2>How to plan your 2027 season</h2>
<ol>
<li><strong>Start with the calendar.</strong> Filter by region, genre or organizer on the <a href="/calendar">festival calendar</a>, or tap Near Me to find raves close to you.</li>
<li><strong>Save the ones you want.</strong> Sign in and save festivals to build your own rave calendar.</li>
<li><strong>Book flexible.</strong> Because many dates are not final, choose refundable hotels and flights until your festival confirms.</li>
<li><strong>Buy tickets from official sources only.</strong> Resale scams spike every season. See our <a href="/safety">safety guide</a>.</li>
</ol>

<p>We will update the calendar as 2027 dates are announced. Bookmark <a href="/calendar">plurgasm.com/calendar</a> and check back often.</p>`
  },


  {
    id: 'rave-harm-reduction-organizations',
    title: 'The Harm Reduction Heroes of Rave Culture: Who They Are and How They Keep Us Alive',
    seoTitle: 'Rave Harm Reduction Organizations: Who Keeps Us Safe',
    slug: 'rave-harm-reduction-organizations',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-07-16',
    category: 'safety',
    coverImage: '/images/blog/rave-harm-reduction-organizations.webp',
    excerpt: 'Rave culture and drug use have always been linked. These organizations show up to festivals to keep people alive, and knowing who they are might let you save a life too.',
    published: true,
    featured: true,
    body: `<p>Let's be honest about something the rave scene doesn't always say out loud: electronic music culture and drug use have been intertwined for decades. That's not an endorsement, it's just reality. And with today's drug supply more dangerous than ever, pretending otherwise costs lives. PLUR (Peace, Love, Unity, Respect) is the code that PLUR festivals and rave culture were built on, and our community has never been about judgment. It's about looking out for each other. That's exactly what harm reduction is.</p>

<p>Harm reduction is a simple, evidence-based idea: meet people where they are and reduce the dangers of drug use without demanding abstinence first.<sup>1</sup> Instead of "just don't," it's "if you're going to, here's how to stay alive, and here's help if something goes wrong." For a culture that packs hundreds of thousands of people into fields every summer, that mindset saves real lives.</p>

<h2>Why this matters more than ever</h2>

<p>The single biggest reason is fentanyl. This synthetic opioid is showing up in counterfeit pills and contaminating non-opioid drugs, meaning people can take something laced with a potentially lethal opioid without ever knowing it.<sup>2</sup> Newer threats like nitazenes (which can be even more potent than fentanyl) and xylazine (a sedative that naloxone can't reverse) are making an already dangerous supply worse.<sup>3</sup></p>

<p>The one tool everyone should know about is naloxone, better known by the brand name Narcan. It's an opioid antagonist: if someone's breathing has slowed or stopped from an opioid overdose, naloxone can knock the opioids off their brain receptors and restore normal breathing within minutes.<sup>4</sup> It's a nasal spray, it's safe to give even if you're not sure opioids are involved, it has no potential for abuse, and anyone can carry it and use it.<sup>4</sup> The scale of need is real: one festival-focused harm reduction nonprofit distributed 16,755 doses of Narcan in a single year.<sup>5</sup> Fentanyl's potency means it can take multiple doses, and you should always call 911.<sup>4</sup></p>

<p>Here's the PLUR part: if a volunteer at a festival hands you Narcan, take it. Clip it to your backpack or fanny pack. You may never need it, but you could be the person standing next to someone who does, someone whose supply got tampered with, or who never got a good education on any of this. Carrying it costs you nothing and could let you save a stranger's life. That's about as rave-family as it gets.</p>

<h2>The organizations doing the work</h2>

<p>These are the groups you'll see setting up tents, training volunteers, and handing out supplies at festivals across the country. Get to know them, and if you see them at a show, say thank you.</p>

<details class="org-accordion">
<summary>DanceSafe</summary>
<p>The best-known harm reduction nonprofit in North American rave culture, and the only nonprofit manufacturer of drug-checking kits in the country, setting the standard since 1999.<sup>6</sup> They provide reagent testing kits, fentanyl test strips, nonjudgmental drug education literature, a mail-in secondary drug-checking service, and even consent education through their WeLoveConsent program.<sup>6</sup> You'll find their booths at major festivals across the continent.<sup>7</sup></p>
</details>

<details class="org-accordion">
<summary>End Overdose</summary>
<p>Focused on overdose prevention through free naloxone (Narcan) training and education. Their free virtual training takes about 20 minutes and teaches you how to recognize and respond to an opioid overdose.<sup>7</sup> They're a frequent presence at EDM festivals and concerts, and their mission is exactly the "everyone can save a life" ethos.</p>
</details>

<details class="org-accordion">
<summary>Bunk Police</summary>
<p>Longtime providers of drug-checking supplies and education, known for distributing testing kits at festivals like Electric Forest.<sup>8</sup> They've been a fixture of the on-site testing movement, though which festivals allow drug checking varies year to year as promoters navigate the legal gray area.<sup>9</sup></p>
</details>

<details class="org-accordion">
<summary>DrugsData (formerly EcstasyData)</summary>
<p>An independent laboratory testing database run by Erowid. People anonymously submit pills, powders, and crystals, and the lab publishes what's actually in them, one of the most trusted public records of what's circulating.</p>
</details>

<details class="org-accordion">
<summary>Erowid</summary>
<p>A long-running, extensively referenced library of drug information, effects, risks, and health resources. It's frequently cited by harm reduction organizations as a factual reference.</p>
</details>

<details class="org-accordion">
<summary>RollSafe</summary>
<p>An education resource focused specifically on MDMA harm reduction, covering topics like hydration, overheating, recovery, and common myths, aimed at helping people understand the risks.</p>
</details>

<details class="org-accordion">
<summary>Rave Safe Inc.</summary>
<p>A regional nonprofit serving the Kansas City and St. Louis areas, providing naloxone education, fentanyl test strip information, and festival outreach at the local level, the grassroots backbone of this movement.</p>
</details>

<details class="org-accordion">
<summary>PLURderapolis</summary>
<p>A Minnesota harm reduction crew, run by ravers for ravers. Their site offers harm reduction resources, education, and support for Minnesota's electronic music community, including an overdose response guide, a test strip guide, and a night out checklist. They also run a harm reduction booth at warehouse shows, clubs, and events. Visit <a href="https://plurderapolis.org" target="_blank" rel="noopener">plurderapolis.org</a> or follow <a href="https://www.instagram.com/plurderapolis" target="_blank" rel="noopener">@plurderapolis</a> on Instagram.</p>
</details>

<h2>What you'll see at festivals</h2>

<p>Increasingly, festivals themselves are embracing this. Naloxone is now as standard on-site as first aid kits, medics carry it, and some events have installed Narcan vending machines.<sup>3</sup> Drug checking is more contested, some promoters allow DanceSafe or similar groups to run fentanyl-testing tents, while others still won't, wary of appearing to condone drug use.<sup>9</sup> You'll also see peer support and welfare teams (sometimes called sanctuary or ground control spaces) trained to help someone having a hard time.</p>

<h2>Be the help</h2>

<p>You don't have to use anything to be part of this. Learn the signs of an overdose. Take a free 20-minute Narcan training. Carry naloxone. Check on the person sitting down alone who doesn't look right. Keep an eye on your crew and the strangers around you. In a scene built on peace, love, unity, and respect, looking out for each other isn't extra, it's the whole point.</p>

<p>This is a sensitive topic, and if you or someone you know is struggling with substance use, reaching out to a doctor or a support service is always worth it. But at the festival, right now, knowing this stuff could mean someone goes home to their family. That's the most PLUR thing there is.</p>

<h3>Sources</h3>
<ol class="sources">
<li><a href="https://www.grata-health.com/blog/harm-reduction-at-music-events" target="_blank" rel="noopener">Grata Health — Harm Reduction at Music Festivals</a></li>
<li><a href="https://kffhealthnews.org/news/article/music-festivals-overdose-reversal-drugs-fentanyl-testing-kits-naloxone/" target="_blank" rel="noopener">KFF Health News — Music Festivals Embrace Overdose Reversal Drugs</a></li>
<li><a href="https://www.festivalpro.com/festival-management/5340/news/2026/2/2/Drug-Safety-and-Harm-Reduction-for-Music-Festivals.html" target="_blank" rel="noopener">FestivalPro — Drug Safety and Harm Reduction for Music Festivals</a></li>
<li><a href="https://magazine.medlineplus.gov/article/how-naloxone-reverses-opioid-overdoses-and-why-its-important-to-have-on-hand" target="_blank" rel="noopener">NIH MedlinePlus — How Naloxone Reverses Opioid Overdoses</a></li>
<li><a href="https://stilldetox.com/staying-safe-at-music-festivals-drug-risks-and-safety-tips-for-festival-goers/" target="_blank" rel="noopener">Still Detox — Narcan distribution at festivals</a></li>
<li><a href="https://dancesafe.org/" target="_blank" rel="noopener">DanceSafe — official site</a></li>
<li><a href="https://raveival.com/harm-reduction-resources-ravers/" target="_blank" rel="noopener">Raveival — Harm Reduction Resources for Ravers</a></li>
<li><a href="https://stilldetox.com/staying-safe-at-music-festivals-drug-risks-and-safety-tips-for-festival-goers/" target="_blank" rel="noopener">Still Detox — Bunk Police at Electric Forest</a></li>
<li><a href="https://kffhealthnews.org/news/article/music-festivals-overdose-reversal-drugs-fentanyl-testing-kits-naloxone/" target="_blank" rel="noopener">KFF Health News — drug checking remains contested</a></li>
</ol>`
  },

  {
    id: 'tomorrowland-2026-fireworks-ban',
    title: 'Tomorrowland Hit With Fireworks Ban for Weekend 1 as Drought Grips Belgium',
    seoTitle: 'Tomorrowland 2026 Fireworks Ban as Drought Grips Belgium',
    slug: 'tomorrowland-2026-fireworks-ban',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-07-15',
    category: 'festival-news',
    coverImage: '/images/blog/tomorrowland-2026-fireworks-ban.webp',
    excerpt: 'Days before gates open, Belgian authorities banned fireworks and pyro at Tomorrowland Weekend 1 over wildfire risk. Here is what happened and what it means for the spectacle.',
    published: true,
    featured: true,
    body: `<p>One of <a href="/festivals/tomorrowland">Tomorrowland</a>'s most iconic traditions is going dark for its opening weekend. Days before gates open, Belgian authorities have banned all fireworks and pyrotechnics at the world's biggest EDM festival for Weekend 1, citing extreme drought and wildfire risk around the Boom site.<sup>1</sup></p>

<p>Here is the breakdown.</p>

<h2>What got banned</h2>

<p>The ban covers both traditional aerial fireworks and on-stage pyrotechnics for Weekend 1 (July 17 to 19). It applies to the festival grounds at De Schorre in Boom and the neighboring DreamVille campsite in Rumst, where thousands of attendees camp.<sup>2</sup> The decision came from the mayors of Boom and Rumst together with Antwerp Provincial Governor Cathy Berx, acting on advice from the fire department.<sup>1</sup></p>

<h2>Why</h2>

<p>Belgium is baking. The region is under a Code Orange warning, the second-highest wildfire risk level in the country, after a stretch of extreme heat left the area dangerously dry. As the mayor of Rumst put it, it is simply too dry, and officials said the assessment would not change in the 48 hours before the festival.<sup>2</sup></p>

<p>The caution is not abstract. Last year, Tomorrowland's famous mainstage burned to the ground just two days before the festival, and a recent Belgian report suggests the blaze may have been caused by an ethanol spill during pyrotechnic testing.<sup>3</sup> That history hangs over every spark decision this year.</p>

<h2>No easy plan B</h2>

<p>The obvious alternative, a drone light show like the one Tomorrowland Brasil has used, is off the table here. The Boom site sits too close to Antwerp International Airport for drones to fly legally.<sup>1</sup> Lasers and lighting will continue, but as spokesperson Debby Wilmsen admitted, replacing the fireworks with something equally magical is a real challenge.<sup>2</sup></p>

<h2>Organizers say they were blindsided</h2>

<p>Tomorrowland says it found out about the ban through the media rather than directly from officials, and that neither the festival nor its pyro experts were consulted first. Wilmsen called the lack of communication very regrettable.<sup>1</sup> The mayor of Rumst disputes that, saying organizers were told as soon as the decision was final.<sup>2</sup></p>

<h2>What about Weekend 2?</h2>

<p>For now, the ban is Weekend 1 only. A decision on fireworks for Weekend 2 (July 24 to 26) will be made closer to the time, pending conditions and a final security meeting.<sup>2</sup> So the spectacle could return for the second wave, or the drought could keep it grounded.</p>

<h2>The bigger picture</h2>

<p>This is not happening in a vacuum. Europe's heatwave is battering festival season across the continent. Just next door in the Netherlands, Defqon.1 was called off entirely under the country's first-ever Code Red warning.<sup>4</sup> Tomorrowland losing its fireworks, frustrating as it is, counts as getting off relatively easy.</p>

<p>The show goes on either way. Nearly 25,000 fans from over 100 countries are already flying in, and more than 200,000 people will fill De Schorre across the weekend.<sup>2</sup> Fireworks or not, Tomorrowland is still Tomorrowland.</p>

<p>Want to plan your sets? You can browse the full lineup and timetable on <a href="https://belgium.tomorrowland.com/en/line-up/?day=2026-07-17" target="_blank" rel="noopener">Tomorrowland's official lineup page</a>.</p>

<p>Stay tuned to <a href="/">plurgasm.com</a> (@plurgasm) for updates on the Weekend 2 call. Peace, love, unity, respect. ⚡</p>

<h3>Sources</h3>
<ol class="sources">
<li><a href="https://edm.com/news/tomorrowland-fireworks-ban-2026-festival/" target="_blank" rel="noopener">EDM.com — Tomorrowland Organizers Blindsided by Fireworks Ban</a></li>
<li><a href="https://djmag.com/news/tomorrowland-2026-fireworks-and-pyrotechnics-banned-weekend-one-due-fire-risk" target="_blank" rel="noopener">DJ Mag — Fireworks and pyrotechnics banned for weekend one</a></li>
<li><a href="https://djmag.com/news/tomorrowland-2025-mainstage-fire-reportedly-caused-ethanol-spill-during-testing" target="_blank" rel="noopener">DJ Mag — 2025 mainstage fire reportedly caused by ethanol spill</a></li>
<li><a href="https://edmidentity.com/2026/07/15/tomorrowland-2025-no-fireworks/" target="_blank" rel="noopener">EDM Identity — Tomorrowland Banned From Lighting Fireworks</a></li>
</ol>`
  },

  {
    id: 'post-014',
    title: 'Where to Party in Cape Verde: A Festival & Nightlife Guide',
    slug: 'cape-verde-festivals-nightlife-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-07-08',
    category: 'culture',
    coverImage: '/images/blog/post-014.webp',
    excerpt: 'Cape Verde stole hearts at the World Cup, and now everyone wants to visit. Here is where to catch live music, beach festivals, and late-night dancing across the islands.',
    published: true,
    featured: false,
    body: `<p>Cape Verde just pulled off one of the great World Cup stories ever, and suddenly everyone is Googling this ten-island archipelago off the coast of West Africa. If the Blue Sharks' run put the islands on your travel radar, here's the honest rundown of the party and music scene you'll actually find there.</p>

<p>First, a reality check: Cape Verde is not an EDC-style rave destination. Its soul is live music, born from a blend of African and Portuguese roots, and it runs deep in daily life. Think Morna (the soulful, melancholic ballad style), the accordion-driven Funaná, the drum-and-dance Batuku, plus Coladeira, Kizomba, and Zouk. The real magic here is festivals and live sets on the beach, not warehouse bass. But if you want to dance late, there's a scene for that too.</p>

<h2>The big festivals worth planning around</h2>

<p><strong>Festival de Baía das Gatas</strong> (São Vicente) — The heartbeat of the islands. Held around the August full moon on the beach at Baía das Gatas, this is one of the oldest and largest open-air music festivals in West Africa, drawing tens of thousands. Families camp on the sand, the lagoon stays warm, and the music runs till sunrise.</p>

<p><strong>Mindelo Carnival</strong> (São Vicente) — Often called the "little Rio." Held in February or March around Shrove Tuesday, it's the country's most visually stunning event: floats, feathers, sequins, and competing dance troupes that prepare all year.</p>

<p><strong>Gamboa Festival</strong> (Praia, Santiago) — Typically in May, the capital's premier music event and a great place to hear modern, high-energy Funaná.</p>

<p><strong>Kriol Jazz Festival</strong> (Praia) — Usually in April, an internationally acclaimed festival blending Creole rhythms with world-class jazz.</p>

<p><strong>Santa Maria Music Festival / "Sal Stage"</strong> (Sal) — Usually mid-September on Santa Maria beach, geared toward the island's big international tourist crowd, mixing folk, pop, and world music steps from the water.</p>

<p><strong>Tabanka</strong> (Santiago) — More cultural ritual than party: rhythmic drum-and-conch processions rooted in the history of resistance and mutual aid, peaking around late spring feast days.</p>

<h2>Where to actually dance (Sal Island)</h2>

<p>Most of the club-style nightlife is concentrated on Sal, in the tourist hub of Santa Maria. A few spots that come up repeatedly:</p>

<ul>
<li><strong>Bikini Beach Club</strong> (Algodoeiro Beach) — An upscale beach club with daybeds, poolside sets, guest DJs, and big Friday-night parties.</li>
<li><strong>Club One</strong> (Santa Maria) — European-style clubbing with resident DJs spinning commercial house and electronic, busiest on Fridays and Saturdays.</li>
<li><strong>Disco Pirata</strong> — One of Santa Maria's longest-running dance spots; heavy on Latin and Afro-pop with electronic mixed in late.</li>
<li><strong>Ocean Café</strong> (main square, Santa Maria) — A solid pre-club spot for drinks and DJ sets before you head out.</li>
</ul>

<p>Heads up on timing: Cape Verde nightlife starts <em>late</em>. Things rarely get going before 11:30 PM, and clubs often run until 4 to 6 AM.</p>

<h2>Practical tips</h2>

<p>Inter-island flights sell out weeks ahead during big festivals like Baía das Gatas and Carnival, so book early. A little Kriolu goes a long way ("Obrigadu" for thank you). And since venues and exact festival dates shift year to year, confirm everything on official sources before you book travel; treat the specifics above as a starting point, not a guarantee.</p>

<p>It's a different flavor than a US mainstage weekend, but the spirit is the same: music, community, and dancing under the stars. Peace, love, unity, respect, wherever the beat takes you. 🌍</p>`
  },

  {
    id: 'post-013',
    title: 'EDC Orlando 2026 Lineup by Day: Who Plays Friday, Saturday & Sunday',
    seoTitle: 'EDC Orlando 2026 Lineup by Day: Fri, Sat & Sun',
    slug: 'edc-orlando-2026-lineup-by-day',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-07-08',
    category: 'festival-news',
    coverImage: '/images/blog/post-013.webp',
    excerpt: 'The EDC Orlando 2026 daily lineup is here. See exactly who plays Friday, Saturday, and Sunday at Tinker Field, November 6 to 8.',
    published: true,
    featured: true,
    body: `<p>The full lineup poster already dropped, but now Insomniac has broken <strong>EDC Orlando 2026</strong> down by day, so you can start building your set schedule. The festival returns to Tinker Field <strong>November 6, 7, and 8</strong>. Here's who plays each night.</p>

<p>(Want the full poster and headliner rundown? Check our <a href="/posts/edc-orlando-2026-lineup/">EDC Orlando 2026 lineup post</a>.)</p>

<h2>Friday, November 6</h2>

<p>AAT, Adventure Club (Sunset Set), Afrojack, Alesso (Sunset Set), Azzecca, Benda b2b Vastive, Big Florida, Bou b2b Kanine, Brunello (Sunset Set), Bullet Tooth b2b Sidney Charles, Chris Lorenzo, David Guetta, HAYLA, IDEMI, Inbal, Interplanetary Criminal, JOA, Josh Baker, Joshwa, Kompany, KREAM, Level Up, Levity, MALUGI (Sunset Set), Matthias, Mau P, MPH, Omar+, Pegassi, Prospa b2b Josh Baker, Prospa, RAJE, Sloth, Whethan, Wooli, Zack Martino.</p>

<h2>Saturday, November 7</h2>

<p>Aaron Hibell, ACRAZE b2b CID, Alan Walker (Sunset Set), Alison Wonderland, ALLEYCVT, Alves, AVELLO, AYYBO, ChaseWest, Dennis Cruz, Devault (Sunset Set), Discip, Disco Lines, Fallon, Franky Rizardo, Fury with MC Dino, Gabss, Greg 99, Jkyl & Hyde, Kaskade, KinAhau, LAYZ, MADVKTM, Mai Iachetti, Max Dean b2b Luke Dean, Me n ü, Miguelle & Tons, Monoky, Nico Moreno, Ray Volpe, Roddy Lima, Rossi. (Sunset Set), Skull Machine (Black Tiger Sex Machine x Kai Wachi), Steve Aoki, Subsonic, Twinsick.</p>

<h2>Sunday, November 8</h2>

<p>A Little Sound, Adrián Mills, Alok, AR/CO, ATLiens, Boogie T, Boys Noize b2b Brutalismus 3000, Chef Boyarbeatz, CØNTRA, Deorro b2b DJ Diesel, Discovery Project, ESSE, Hardwell, Holy Priest, I Hate Models, Ian Asher, Jessica Audiffred, Kaivon, KI/KI, Klangkuenstler, Know Good, M81!, Maddix, Marlon Hoffstadt (Sunset Set), Martin Garrix, Meduza, Of The Trees (Sunset Set), phrva, Ravenscoon, San Holo (Wholesome Riddim Set), SHDW, Sippy, SLANDER (Sunset Set), Taiki Nulight, TroyBoi, Ultrathem.</p>

<h2>A couple of notes</h2>

<p>The "Sunset Set" tag means that artist plays a special set timed to golden hour, usually a looser, more melodic vibe than their peak-time slot. And "b2b" (back to back) means two artists share the decks and trade tracks live, so those slots are often the most unpredictable and fun of the weekend.</p>

<p>Single-day pass holders can eye which day stacks up best for their taste, while weekend headliners get all three. And as Insomniac always reminds you, the most important headliner of all is you. See you at Tinker Field.</p>

<p>Track dates and more on the <a href="/calendar">PLURGASM festival calendar</a>. Peace, love, unity, respect. ⚡</p>`,
  },
  {
    id: 'rave-slang-dictionary',
    shareImage: '/images/og/rave-slang-dictionary.webp',
    title: 'Rave Slang Dictionary: Every Term You Need to Know',
    slug: 'rave-slang-dictionary',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-30',
    category: 'culture',
    coverImage: '/images/blog/rave-slang-dictionary.webp',
    excerpt: 'The complete rave slang dictionary. From PLUR and kandi to rail riders and bass face, learn every festival term before your next show.',
    published: true,
    featured: false,
    body: `<p>Every scene has its own language, and rave culture has one of the richest. Walk into your first festival and you will hear people talk about riding rail, trading kandi, catching an ID, and sending it, and none of it will make sense unless someone breaks it down. So here is that breakdown. Bookmark it, share it with your rave babies, and welcome to the family.</p>

<aside class="slang-of-month">
<p class="slang-of-month__title">🔊 SLANG OF THE MONTH: #StayPLUR</p>
<p class="slang-of-month__def"><strong>#StayPLUR</strong>: a rallying cry (used both sincerely and half-jokingly) reminding ravers to look out for each other even when the pit gets wild.</p>
<p>The phrase blew up after UK tearout artist Nimda's set at Lost Lands 2026. Mid-set, as the mosh pit got brutal, he stopped the music to check on the crowd, telling everyone that as hard as they were going, they needed to actually look after each other: go hard, but look out for each other, with consent.</p>
<p>The set went viral on TikTok and Instagram, partly for how chaotic the crowd got (one attendee reportedly stapled their own lip, which is extreme and not something to copy). The #StayPLUR tag spread as a nod to the contrast: the heaviest, most aggressive music paired with an explicit "look out for one another" rule.</p>
<p class="slang-of-month__takeaway">It's all love. People do crazy stuff out there, and it's definitely not for everyone. But the real message stuck: go hard, but keep your crew (and strangers) safe. That's PLUR.</p>
<p class="slang-of-month__credit">Promoters like Stupid UK Tearout and firehouse666 helped spread the #StayPLUR tag. Looking out for each other is the whole idea behind <a href="/posts/rave-harm-reduction-organizations/">rave harm reduction</a>.</p>
</aside>

<h2>The Core (PLUR and the Philosophy)</h2>
<ul>
<li><strong>PLUR</strong>: Peace, Love, Unity, Respect. The four-word moral code of rave culture, born in the 90s and still the heartbeat of the scene.</li>
<li><strong>PLURR</strong>: The same idea with a second R added for Responsibility. The reminder that looking out for each other is part of the deal, not an afterthought.</li>
<li><strong>PLURNT</strong>: PLUR plus turnt. When someone is living the PLUR values and going absolutely all in at the same time.</li>
<li><strong>Rave fam (rave family)</strong>: Your people. The crew you go to every show with, whether they are your everyday best friends or the friends you only ever see on a dancefloor.</li>
<li><strong>Rave mom / rave dad</strong>: The nurturer of the group. Carries the water, the gum, the snacks, and the spare hair tie. Earns the title through care, not age or gender.</li>
<li><strong>Rave baby</strong>: Someone at their first few shows, still wide-eyed and figuring out their style and favorite genre. Be kind to them. We all were one.</li>
<li><strong>Vibe / vibe check</strong>: The energy of a space or a person. A vibe check is a quick read of whether everyone around you is good.</li>
</ul>

<h2>The People You will Meet</h2>
<ul>
<li><strong>Basshead</strong>: Someone who lives for heavy low-end music, dubstep, riddim, drum and bass. If the speakers are rattling their chest, they are home.</li>
<li><strong>Rail rider</strong>: A person who claims a spot at the front barrier and holds it all set (or all day). See "riding rail" below.</li>
<li><strong>Flowstar / flow artist</strong>: A performer who spins, whips, and dances with flow toys, orbits, levitation wands, and other light props.</li>
<li><strong>Wook</strong>: Affectionate (and sometimes teasing) slang for a scene veteran with a very lived-in, festival-worn, free-spirited look. Wear it with pride or use it carefully.</li>
<li><strong>Headliner</strong>: The marquee act, the one whose name sells the ticket and usually closes the night.</li>
<li><strong>Opener / support</strong>: The artist who warms up the crowd before the headliner.</li>
</ul>

<h2>Kandi and Gifting</h2>
<ul>
<li><strong>Kandi</strong>: Handmade beaded bracelets, often spelling words or phrases, that ravers create to trade with each other as tokens of connection.</li>
<li><strong>Perler</strong>: Beads melted together into a flat design, often worn as a pin or charm rather than a bracelet.</li>
<li><strong>Kandi trade (the PLUR handshake)</strong>: The ritual of exchanging kandi. Hands form Peace, then Love, then Unity, then Respect, and the bracelet slides from one wrist to the other.</li>
<li><strong>Totem</strong>: A tall handmade sign or object held above the crowd so your group can find each other. Also just a great excuse to be creative.</li>
</ul>

<h2>The Music</h2>
<ul>
<li><strong>The drop</strong>: The payoff. The moment after the build when the bass and rhythm hit full force and the whole crowd goes off.</li>
<li><strong>The build (build-up)</strong>: The rising tension before the drop, designed to make the release hit harder.</li>
<li><strong>ID</strong>: An unreleased or unidentified track. If a set lists "ID - ID," nobody officially knows the artist or title yet.</li>
<li><strong>B2B (back to back)</strong>: Two or more DJs sharing one set, trading tracks in turn.</li>
<li><strong>Banger / heater</strong>: A track so good it sets the room on fire.</li>
<li><strong>Edit / bootleg</strong>: An unofficial rework of a song made without the original stems.</li>
<li><strong>Set times</strong>: The schedule of who plays which stage and when. Plan your day around them or risk missing your favorite.</li>
<li><strong>Sunrise set (or sunset set)</strong>: A set timed to the rising or setting sun, usually a slower, more melodic, emotional vibe. Watching the sky change with the right track playing is one of the most sacred experiences in the scene, and the artists who own that slot become legends for it.</li>
</ul>

<h2>Dancing and Flow</h2>
<ul>
<li><strong>Shuffle</strong>: The signature rave dance, all sliding, kicking footwork and bouncing rhythm.</li>
<li><strong>Flow arts</strong>: Movement-based performance with props like poi, hoops, fans, and levitation wands.</li>
<li><strong>Gloving</strong>: Finger-light shows performed with LED-tipped gloves, often given to someone one-on-one.</li>
<li><strong>Light show</strong>: A close-up display of LED gloves or orbits performed for one person, a small act of PLUR generosity.</li>
<li><strong>Throwing down</strong>: Dancing hard and fully committing to the moment.</li>
</ul>

<h2>The Venue and the Logistics</h2>
<ul>
<li><strong>Riding rail (the rail)</strong>: Posting up at the front barrier against the stage. The closest you can get, at the cost of freedom to move, hydrate, or hit the bathroom.</li>
<li><strong>Rave train (also called an Asian train)</strong>: A single-file line of people holding onto each other's shoulders or hands to move through a packed crowd without getting separated. Done courteously it is a clever way to keep a group together; done by shoving through people's spots it is bad etiquette. The name comes from the groups it was first associated with, but most ravers now just call it a rave train.</li>
<li><strong>Massive</strong>: A huge dance event, essentially festival-scale, with major headliners and a big production.</li>
<li><strong>GA vs VIP</strong>: General Admission is the standard ticket. VIP usually buys better viewing areas, shorter lines, and nicer facilities.</li>
<li><strong>Afters (afterparty)</strong>: The smaller party that keeps going once the main event ends.</li>
<li><strong>Pregame</strong>: Gathering with your crew to get hyped before heading in.</li>
<li><strong>Silent disco</strong>: A set where the music plays through wireless headphones instead of speakers, so you can switch channels and dance in near silence.</li>
</ul>

<h2>The Attitude</h2>
<ul>
<li><strong>Send it / full send</strong>: To go all in with zero hesitation.</li>
<li><strong>Rage / rage cage</strong>: To party as hard as possible. A rage cage is the room or space made for exactly that.</li>
<li><strong>Heady (headie)</strong>: Describes music, art, or visuals that are deep, trippy, and immersive.</li>
<li><strong>Rinsed</strong>: A track or sound that has been played absolutely everywhere all season.</li>
</ul>

<h2>Safety and Harm Reduction</h2>
<p>You will hear these too, and knowing them is part of keeping the family safe. We list them plainly so you can recognize a situation and look out for the people around you. For the real guidance, read our <a href="https://plurgasm.com/safety">safety guide</a>.</p>
<ul>
<li><strong>Molly / candy</strong>: Street slang for MDMA. What gets sold under these names is frequently not pure and can be cut with other substances, which is exactly why testing exists.</li>
<li><strong>Rolling</strong>: Being under the influence of MDMA.</li>
<li><strong>The comedown</strong>: The depleted, low feeling in the days after, as the brain rebalances. Rest, food, and water matter here.</li>
<li><strong>Gurning</strong>: Involuntary jaw clenching and face tension associated with stimulants.</li>
<li><strong>K-hole</strong>: A heavy dissociative state from ketamine. Listed so you recognize when someone needs help, never as a goal.</li>
<li><strong>Candy flipping</strong>: Slang for combining LSD and MDMA. Mixing substances stacks the risk, and our safety guide explains why.</li>
<li><strong>Test kit / fent strips</strong>: Reagent kits and fentanyl test strips used to check what a substance actually is. The single most important harm-reduction tool at any event.</li>
<li><strong>Harm reduction</strong>: The whole philosophy in two words. Hydrate, know your limits, never use alone, test everything, and watch out for the people next to you.</li>
</ul>

<p>Want to see harm reduction run by ravers for ravers? Minnesota crew <a href="https://plurderapolis.org" target="_blank" rel="noopener">PLURderapolis</a> shares harm reduction resources, education, and support for the state's electronic music community.</p>

<p>Did we miss one? The scene is always inventing new slang, so if there is a phrase you swear by that is not here, send it our way and we will keep this dictionary growing. Until then: stay hydrated, trade some kandi, and we will see you on the rail. PLUR.</p>`
  },

  {
    id: 'electric-forest-2026-evacuated',
    title: 'Electric Forest 2026 Evacuated as Severe Storms Pause the Final Night',
    seoTitle: 'Electric Forest 2026 Evacuated: Storms Pause Final Night',
    slug: 'electric-forest-2026-evacuated-storm',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-28',
    category: 'festival-news',
    coverImage: 'images/electric-forest-2026-storm.webp',
    excerpt: 'Tens of thousands were evacuated from Electric Forest on its final night as a severe storm line rolled in off Lake Michigan, cutting Griz’s set short. The venue reopened early Monday for late sets.',
    published: true,
    featured: true,
    body: `<p><a href="/festivals/electric-forest">Electric Forest</a> 2026 did not get a normal final night. On Sunday, June 28, tens of thousands of festivalgoers were sent streaming out of the Double JJ Resort in Rothbury, Michigan as a line of severe storms pushed in off Lake Michigan on the festival’s final evening. The venue reopened early Monday, and the festival closed out with a shortened run of late sets.</p>

<h2>The storms rolled in fast</h2>
<p>A long band of storms tracked across the lake into Muskegon and Oceana counties and the wider West Michigan area, some of it potentially severe. Lightning lit the sky and heavy rain started to fall as the system closed in. The evacuation order went out around 8:45 p.m., right as the crowd packed Sherwood Court for Michigan native Griz and his much-anticipated Golden Hours set. He was only about half an hour in when the call came.</p>
<p>The alert was blunt and to the point: severe weather approaching, exit the way you came, shelter in your vehicle or a protected area. Festivalgoers turned and headed for the exits, filtering back toward the campground and other cover. Organizers told everyone to watch the official Electric Forest app for updates on whether the grounds would reopen.</p>
<h2>What the night was supposed to be</h2>
<p>The final night had one of the weekend’s biggest lineups still to come, with music scheduled until roughly 2 a.m. Monday and headlining sets from Kaskade, Illenium, and LSDREAM on the board. The evacuation threw all of it into question. It also capped a weekend that had been running full-throttle: Saturday night’s late hours stretched until 4 a.m.</p>
<p>This isn’t the first time weather has cut Electric Forest’s final day short. Severe storms have forced the festival to pull the plug on its closing stretch in past years too, a recurring hazard of a late-June outdoor event in the Midwest.</p>
<h2>The Forest reopened to close out the night</h2>
<p>This time the night was not over. MLive reported that Electric Forest announced at 1:43 a.m. Monday that the venue gates had reopened, with music stopping by 3 a.m. The late sets it listed included ILLENIUM b2b Wooli at Ranch Arena, Lane 8 at Tripolee and LSDREAM at Sherwood Court. <a href="https://localspins.com/electric-forest-highlights-deep-woods-grooves-gems-and-a-storm-local-spins/" target="_blank" rel="noopener noreferrer">Local Spins</a> reported that the pause canceled many sets, and <a href="https://edmmaniac.com/festival-report-card-electric-forest-2026/" target="_blank" rel="noopener noreferrer">EDM Maniac</a> counted Kaskade among the artists fans missed.</p>
<h2>Part of a brutal stretch for festivals</h2>
<p>Electric Forest is now the second major festival in a matter of days to be disrupted by extreme weather. Just before this, <a href="/posts/defqon1-2026-cancelled-heat/">Defqon.1 in the Netherlands was cancelled entirely</a> after the country issued its first-ever Code Red warning for extreme heat. Different hemisphere of the weather spectrum, one cancelled by heat and one paused by storms, but the same takeaway: outdoor festivals are increasingly at the mercy of volatile, dangerous weather, and organizers are being forced to make hard calls in real time.</p>
<h2>If you’re ever in a festival evacuation</h2>
<p>Storm evacuations are not a buzzkill to grumble through. Lightning and high winds at an open-air venue are genuinely lethal, and the safest place is almost never the dancefloor. A few things worth keeping in your head:</p>
<ul>
<li><strong>Move immediately, don’t wait it out.</strong> The gap between “looks fine” and a lightning strike is short. Follow the order the first time.</li>
<li><strong>A hard-topped vehicle is real shelter; a tent or canopy is not.</strong> Get to your car if you can.</li>
<li><strong>Stay off high ground and away from metal, poles, and stage rigging.</strong></li>
<li><strong>Keep your group together and check the official app</strong> rather than chasing rumors about whether things reopen.</li>
</ul>
<h2>A heavier note from this weekend</h2>
<p>Separately, and far more soberly: Michigan State Police confirmed that the body of a newborn was found Sunday morning in a portable restroom in the festival’s camping area, discovered by a restroom-servicing employee during routine maintenance. Authorities say there is no known threat to the public and have released no further details as the investigation continues. Anyone who was in the area and may have relevant information has been asked to contact the Michigan State Police. Our thoughts are with everyone affected.</p>
<p>To everyone who made the trek to the Forest this year, get home safe, look out for the people next to you, and hold the good moments close. That’s the whole point of this thing we do.</p>
<h2>Sources</h2>
<ol class="sources">
<li id="src-1">MLive, Joel Bissell, "Tens of thousands of festivalgoers forced to evacuate on final night of Electric Forest 2026": <a href="https://www.yahoo.com/news/weather-news/articles/tens-thousands-festivalgoers-forced-evacuate-035152635.html" target="_blank" rel="noopener noreferrer">mlive.com (syndicated)</a></li>
<li id="src-2">Local Spins, Electric Forest 2026 highlights and storm-paused finale: <a href="https://localspins.com/electric-forest-highlights-deep-woods-grooves-gems-and-a-storm-local-spins/" target="_blank" rel="noopener noreferrer">localspins.com</a></li>
<li id="src-3">CBS News Detroit, Nick Lentz, on the Michigan State Police investigation into the newborn found in the camping area.</li>
<li id="src-4">Electric Forest official site and event app: <a href="https://www.electricforest.com/" target="_blank" rel="noopener noreferrer">electricforest.com</a></li>
<li id="src-5">EDM Maniac, Peter Volpe, "Festival Report Card: Electric Forest 2026": <a href="https://edmmaniac.com/festival-report-card-electric-forest-2026/" target="_blank" rel="noopener noreferrer">edmmaniac.com</a></li>
</ol>`
  },

  {
    id: 'defqon1-2026-cancelled-heat',
    title: 'Defqon.1 2026 Cancelled: How a Historic Code Red Shut Down the World’s Biggest Hardstyle Festival',
    seoTitle: 'Defqon.1 2026 Cancelled: Code Red Shuts Down Festival',
    slug: 'defqon-1-2026-cancelled-heat',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-26',
    category: 'festival-news',
    coverImage: '/images/blog/defqon1-2026-cancelled-heat.webp',
    excerpt: 'Defqon.1 2026 was called off mid-weekend after the Netherlands issued its first-ever Code Red heat warning. Here is what happened, why it was the right call, and what it signals for outdoor raves everywhere.',
    published: true,
    featured: true,
    body: `<p>The unthinkable happened. On Friday, June 26, Q-dance pulled the plug on the rest of Defqon.1 2026 in Biddinghuizen, Netherlands (the largest hard dance festival on Earth) with tens of thousands of campers already on the grounds. The reason was not a lineup collapse or a logistical failure. It was the weather.</p>

<h2>The first Code Red for heat in Dutch history</h2>

<p>The Royal Netherlands Meteorological Institute (KNMI) issued a Code Red warning for extreme heat, the first time the country has ever done so for high temperatures rather than storms or snow. Forecasts called for 36–39°C across much of the country, with isolated pockets pushing toward 40°C (104°F). A Code Red in the Netherlands is not triggered by temperature alone: it factors in the broader threat to public safety, emergency services, and critical infrastructure. With that warning in place and authorities on board, Q-dance said it had no choice but to cancel the remaining days.</p>

<h2>It did not happen all at once</h2>

<p>The cancellation came in stages. The day before, organizers had already scrapped Friday and Saturday day tickets, trimming the crowd down to weekend campers in an attempt to keep the event running at a safer capacity. When the Code Red landed, that compromise was no longer enough. The festival that draws more than 250,000 fans from over 100 countries each year went from a fully operational site (stages built, artists ready, gates open) to a shutdown in a matter of hours.</p>

<h2>The human cost</h2>

<p>This is the part that stings. Defqon.1 is a pilgrimage. Fans plan for it for months, book flights and accommodation far in advance, and travel from across the globe, including a contingent of American Weekend Warriors who flew transatlantic for a lifelong-bucket-list weekend. Many got the cancellation notice while already on site, mid-trip, with non-refundable flights home days away. Reports from the campground described stunned silence, and in some pockets, frustration that spilled over into unrest. For the artists, several of whom were set to debut new music on the festival’s coveted RED stage, a year of buildup evaporated overnight.</p>

<h2>What happens now</h2>

<ul>
<li><strong>Refunds:</strong> Q-dance confirmed all tickets bought through official channels will be refunded, with early refund requests opening July 2.</li>
<li><strong>Getting home safely:</strong> The campgrounds and essential facilities stayed open Friday so attendees could rest and arrange their departure rather than being forced out into the heat immediately.</li>
<li><strong>Extra costs:</strong> Organizers said they cannot cover additional travel or accommodation costs, a hard reminder of why travel insurance with a cancellation option matters for any international festival trip.</li>
<li><strong>Compensation beyond refunds:</strong> Q-dance said more information would come after the weekend.</li>
</ul>

<h2>Why this was the right call, even though it hurts</h2>

<p>It is easy to be angry. Plenty of fans pointed out that festivals in Las Vegas, Australia, and the Gulf run in comparable or worse heat. But the comparison misses the math that makes a hardstyle festival uniquely dangerous in a heatwave: enormous, dense crowds, sustained high-intensity dancing for hours, and widespread use of stimulants that suppress thirst and sabotage the body’s ability to regulate temperature. Stack those on top of 40°C and high humidity, and you approach conditions where the human body cannot cool itself fast enough. A mass heat-casualty event at that scale would overwhelm any on-site medical team within hours. Cancelling a festival is devastating. Evacuating one mid-crisis, with thousands already in distress, is catastrophic.</p>

<h2>The bigger picture for ravers everywhere</h2>

<p>Defqon.1 did not happen in a vacuum. The same heatwave pushed the UK to its hottest June day on record and hit France and Spain hard. Europe’s summers are getting hotter and more volatile, and large outdoor events are increasingly forced to adapt on the fly. That is not just a European problem. American festivals, from desert mega-events to summer camping weekends, are facing the same trajectory, and the Defqon.1 cancellation is a preview of conversations US organizers will be having more often: more shade, more free water, misting and cooling infrastructure, smarter set times that move peak hours out of the midday sun, and the willingness to make a brutal call when the forecast demands it.</p>

<h2>If you’re raving in the heat, take it seriously</h2>

<p>Whether you’re at a mega-festival or a daytime set, heat is not a vibe to push through. Hydrate constantly with water and electrolytes, not just whatever’s in your cup. Find shade and actually use it. Know that stimulants dramatically raise your risk of overheating and mask the warning signs your body sends. Watch your friends: confusion, stopping sweating, or dizziness are emergencies, not someone who needs to walk it off. The whole point of PLUR is that we get each other home.</p>

<p>To every Weekend Warrior stuck far from home tonight: this one is brutal, and it is okay to be gutted. The tribe is bigger than one weekend. Get home safe, and we’ll see you on the dancefloor again.</p>
<h2>Sources</h2>
<ol class="sources">
<li id="src-1">Q-dance official cancellation statement, posted to the Defqon.1 Instagram and the Q-dance site, June 2026: <a href="https://www.q-dance.com/l/defqon1-2026" target="_blank" rel="noopener noreferrer">q-dance.com</a></li>
<li id="src-2">Q-dance refund and compensation update: <a href="https://www.q-dance.com/l/defqon1-2026-important-update" target="_blank" rel="noopener noreferrer">q-dance.com (important update)</a></li>
<li id="src-3">EDM.com, coverage of the first-ever Code Red heat cancellation: <a href="https://edm.com/events/defqon-1-festival-2026-cancelled-first-ever-code-red-heat-warning-netherlands/" target="_blank" rel="noopener noreferrer">edm.com</a></li>
<li id="src-4">EDM Identity, cancellation report and European heatwave context: <a href="https://edmidentity.com/2026/06/25/defqon-1-weekend-festival-2026-canceled/" target="_blank" rel="noopener noreferrer">edmidentity.com</a></li>
</ol>`
  },

  {
    id: 'post-012',
    title: 'How Many Days Is Each US Festival? A Length Guide to the Majors',
    seoTitle: 'How Many Days Is Each US Festival? Length Guide',
    slug: 'how-many-days-us-music-festivals',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-25',
    category: 'culture',
    coverImage: '/images/blog/post-012.webp',
    excerpt: 'Wondering how many days a festival runs before you book travel? Here is a scannable guide to the typical length of the major US music festivals: EDM, multi-genre, country, rock, and jam.',
    published: true,
    featured: false,
    body: `<p>One of the first questions anyone asks before pulling the trigger on a festival is simple: how many days is this thing? Two-day send or a four-day marathon changes everything: your PTO, your travel budget, how much kandi you need to make.</p>

<p>So here's a clean, scannable rundown of how long the major US festivals typically run, grouped by genre. Use it to plan, then lock in the details.</p>

<p><strong>One important note:</strong> the lengths below are the <em>typical</em> format. Festivals shift dates and add or drop days year to year, so always confirm the current-year dates on the official site (or our calendar) before booking anything. A <strong>*</strong> marks events that have notably changed length or format recently.</p>

<h2>EDM &amp; Electronic Festivals</h2>

<ul>
<li><strong>EDC Las Vegas</strong>: 3 days * (per weekend; expanding to two weekends and a 12-day "Dusk Till Dawn" run in 2027)</li>
<li><strong>Ultra Music Festival</strong> (Miami): 3 days</li>
<li><strong>Electric Forest</strong>: 4 days * (has alternated between one and two weekends over the years)</li>
<li><strong>EDC Orlando</strong>: 3 days * (expanded from 2 days)</li>
<li><strong>Lost Lands</strong>: 3 days * (often adds a Thursday pre-party; has steadily grown)</li>
<li><strong>Lightning in a Bottle</strong>: 5 days (one of the longest in the US)</li>
<li><strong>Bass Canyon</strong>: 3 days</li>
<li><strong>North Coast</strong> (Chicago): 3 days</li>
<li><strong>Imagine Music Festival</strong>: 3 days</li>
<li><strong>Dancefestopia</strong>: 4 days</li>
<li><strong>Wakaan Music Festival</strong>: 3 days</li>
<li><strong>Elements Music &amp; Arts Festival</strong>: 3 days</li>
<li><strong>Dirtybird CampINN</strong>: 3 days</li>
<li><strong>Okeechobee</strong>: 4 days</li>
<li><strong>Sonic Bloom</strong> (CO): 4 days</li>
<li><strong>Gem &amp; Jam</strong> (AZ): 4 days</li>
<li><strong>Beyond Wonderland at the Gorge</strong>: 2 days</li>
<li><strong>Beyond Wonderland SoCal</strong>: 2 days</li>
<li><strong>Project GLOW</strong> (DC): 2 days</li>
<li><strong>Forbidden Kingdom</strong>: 2 days</li>
<li><strong>Escape Halloween</strong>: 2 days</li>
<li><strong>Hard Summer</strong>: 2 days</li>
<li><strong>Nocturnal Wonderland</strong>: 2 days</li>
<li><strong>Countdown NYE</strong>: 2 days</li>
<li><strong>Dreamstate SoCal</strong>: 2 days</li>
<li><strong>ARC Music Festival</strong> (Chicago): 3 days</li>
<li><strong>CRSSD Festival</strong> (San Diego): 2 days</li>
<li><strong>Sunset Music Festival</strong> (Tampa): 2 days</li>
<li><strong>Decadence</strong> (CO / AZ, NYE): 2 days</li>
<li><strong>Global Dance Festival</strong>: 2 days</li>
<li><strong>Lights All Night</strong>: 2 days</li>
<li><strong>Ubbi Dubbi</strong>: 2 days</li>
<li><strong>Freaky Deaky</strong>: 2 days</li>
<li><strong>Goldrush</strong> (AZ): 2 days</li>
<li><strong>Phoenix Lights</strong>: 2 days</li>
<li><strong>Same Same But Different</strong>: 3 days</li>
<li><strong>Northern Nights</strong>: 3 days</li>
<li><strong>Desert Hearts</strong>: 3 days</li>
<li><strong>Infrasound</strong> (MN): 3 days</li>
<li><strong>Breakaway Festival series</strong> (Ohio, Boston, Carolina, Nashville, and many more cities): typically 2 days each</li>
</ul>

<h2>Major Multi-Genre Festivals</h2>

<ul>
<li><strong>Coachella</strong>: 3 days per weekend, across 2 weekends</li>
<li><strong>Bonnaroo</strong>: 4 days * (taking 2027 off; plans to return in 2028)</li>
<li><strong>Lollapalooza</strong>: 4 days * (grew from 3 days)</li>
<li><strong>Austin City Limits</strong>: 3 days per weekend, across 2 weekends</li>
<li><strong>Outside Lands</strong>: 3 days</li>
<li><strong>Governors Ball</strong>: 3 days</li>
<li><strong>Life Is Beautiful</strong>: 3 days * (has gone through format changes)</li>
<li><strong>Hangout Music Festival</strong>: 3 days</li>
<li><strong>Sea.Hear.Now</strong>: 2 days</li>
</ul>

<h2>Country Festivals</h2>

<ul>
<li><strong>Country Thunder</strong> (Arizona &amp; Wisconsin): 4 days</li>
<li><strong>Stagecoach</strong>: 3 days</li>
<li><strong>Watershed</strong>: 3 days</li>
<li><strong>Tortuga Music Festival</strong>: 3 days</li>
<li><strong>Faster Horses</strong>: 3 days</li>
</ul>

<h2>Rock / Alternative / Metal</h2>

<ul>
<li><strong>Aftershock</strong>: 4 days</li>
<li><strong>Sonic Temple</strong>: 4 days</li>
<li><strong>Welcome to Rockville</strong>: 4 days</li>
<li><strong>Louder Than Life</strong>: 4 days</li>
<li><strong>Riot Fest</strong>: 3 days</li>
<li><strong>Inkcarceration</strong>: 3 days</li>
</ul>

<h2>Jam / Camping Festivals</h2>

<ul>
<li><strong>Hulaween</strong>: 4 days</li>
<li><strong>Peach Music Festival</strong>: 4 days</li>
<li><strong>High Sierra Music Festival</strong>: 4 days</li>
<li><strong>Summer Camp Music Festival</strong>: historically 3 days * (cancelled for 2026)</li>
</ul>

<h2>The Longest US Festivals</h2>

<p>If you want maximum days per trip, these go the longest: <strong>Lightning in a Bottle</strong> leads at 5 days, followed by a big cluster of 4-day events: <strong>Bonnaroo, Electric Forest, Country Thunder, Aftershock, Sonic Temple, Welcome to Rockville, Louder Than Life, Lollapalooza, Hulaween, Okeechobee,</strong> and more.</p>

<h2>The short version</h2>

<p>Most US festivals land at 2 or 3 days, the big destination camping events run 4, and a rare few stretch to 5. But the only number that actually matters is the one on this year's official lineup: formats change, weekends get added, and events get cancelled (RIP Summer Camp 2026). When in doubt, check the source before you book the flight.</p>

<p>Find your next one on the <a href="/calendar#rave-schedule-2027">PLURGASM 2027 rave schedule</a>. Peace, love, unity, respect, and may all your sets run long. 🌈</p>`
  },
  {
    id: 'post-011',
    title: 'Cercle Cancels Its Mexico Festival as the Company Faces a Financial Crisis',
    seoTitle: 'Cercle Cancels Mexico Festival Amid Financial Crisis',
    slug: 'cercle-cancels-mexico-festival-financial-crisis',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-24',
    category: 'festival-news',
    coverImage: 'images/cercle-mexico-cancelled.webp',
    excerpt: 'Cercle has pulled its upcoming Mexico festival and gone public with serious money trouble, and for the first time in a decade, the team is asking fans for help.',
    published: true,
    featured: true,
    body: `<p>One of electronic music's most recognizable brands just delivered news nobody in the scene wanted to hear. <strong>Cercle has canceled its upcoming festival in Mexico</strong>, and founder Derek Barbolla says the company is in serious financial trouble.</p>

<p>If you've spent any late night falling down a YouTube rabbit hole, you know Cercle even if you didn't know the name. For ten years they've been the crew filming the world's biggest DJs in places that shouldn't be possible (the Eiffel Tower, a Bolivian salt flat, châteaux, mountaintops, ancient landmarks) and streaming it all for free. More than 200 shows. Millions of viewers. They basically invented a genre of livestream and made the location part of the music.</p>

<p>That's what makes this one sting.</p>

<h2>What happened</h2>

<p>In a statement posted to Instagram, Barbolla said the Mexico festival could no longer be delivered under the conditions it was built and planned for, and that the team couldn't run it to Cercle's own standard. Anyone holding a ticket will be refunded automatically within 24 to 48 hours.</p>

<p>The reasons are the same ones squeezing live events everywhere right now. Cercle started a decade ago on a 10,000-euro budget (some GoPros, mics, a laptop, a mixer) and scaled into a 35-person operation producing massive shows around the globe. After COVID, Barbolla says, costs climbed, taxes climbed, and margins got thinner and thinner. The balance the team had always managed to hold finally stopped holding.</p>

<h2>The ask, for the first time ever</h2>

<p>Here's the part that makes this different from a normal cancellation. Barbolla wrote that fans have asked for years how they could support Cercle directly, and that today, for the first time, the company actually needs that help. They've opened a way to donate at <a href="https://www.cercle.io" target="_blank" rel="noopener">cercle.io</a>.</p>

<p>He was clear it isn't pay-to-play: if you can't give money, a like, a share, or a kind comment genuinely helps too. Everything they've already filmed stays free on YouTube for as long as it's in their control.</p>

<p>We're not here to tell you to open your wallet or keep it shut. That's a personal call. If Cercle has soundtracked your 2am, the link is right there. If not, no judgment. We just think the scene deserves to know the option exists.</p>

<h2>The community showed up</h2>

<p>The comments under the post turned into something rare. Artists offered to play fundraiser shows for free. DJs floated no-fee benefit events to help the books recover. Fans flooded in with stories about the shows that changed how they heard music. There was some sharper criticism too: a few pointed to ticket pricing and logistics on past Odyssey dates as warning signs. But the overwhelming tone was gratitude and a refusal to treat this as the end.</p>

<p>One detail we keep coming back to: the post closed with a small line noting it had been handwritten. After a decade of cinematic 4K productions, the goodbye-for-now came as a person typing out something real. That's about as PLUR as a corporate statement gets.</p>

<h2>Where this leaves us</h2>

<p>Cercle says it's working to keep the dream alive and will share next steps as they come. Nothing about the brand's future is fully settled yet.</p>

<p>Zoom out and this is bigger than one festival. When a brand this beloved and this established hits a wall, it says something uncomfortable about how hard it's become to actually produce live electronic music, even when the art is undeniable and the audience is right there. The whole scene runs on people betting everything on a feeling. Sometimes the math catches up with the magic.</p>

<p>Peace, love, unity, respect, and to the Cercle team, gratitude for ten years of making the world feel a little less alone at 2am.</p>`,
  },
  {
    id: 'edc-orlando-2026-lineup',
    title: 'EDC Orlando 2026 Lineup Breakdown: A House & Techno Takeover',
    slug: 'edc-orlando-2026-lineup-breakdown',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-23',
    category: 'festival-news',
    coverImage: '/images/blog/edc-orlando-2026-lineup.webp',
    excerpt: 'EDC Orlando 2026 is here: 100+ artists at Tinker Field this November. House and techno dominate, the mainstage is stacked, and one big bass name is missing. Our full breakdown.',
    published: true,
    featured: true,
    body: `<p style="padding:14px 18px;background:rgba(61,255,133,0.06);border-left:3px solid #3dff85;"><strong>The festival has happened:</strong> read our <a href="/posts/edc-orlando-2026-review-best-sets/">EDC Orlando 2026 recap and best sets</a>.</p>

<p>The wait is over. EDC Orlando just dropped its 2026 lineup, and the rave internet lit up within minutes. Returning to <strong>Tinker Field</strong> from <strong>November 6–8</strong> for its 15th edition (all under the new <em>kineticJOURNEY</em> theme carried over from EDC Las Vegas' 30th anniversary), this year's bill runs more than 100 artists deep. Here's our honest breakdown of what stands out, and what's quietly missing.</p>

<img class="blog-body-img" src="/images/blog/edc-orlando-2026.webp" alt="EDC Orlando 2026 official lineup poster — Nov 6-8 at Tinker Field">

<h2>The mainstage is absolutely stacked</h2>
<p>Insomniac did not come to play. The top of the bill reads like a festival-house hall of fame: <strong>Martin Garrix, David Guetta, Hardwell, Alesso, Kaskade, Afrojack, Steve Aoki, Alan Walker,</strong> and <strong>Alison Wonderland</strong>. David Guetta in particular is a rare get for a US festival outside of Vegas and Ultra, so seeing him on an Orlando bill turned a lot of heads. Add sunset sets from Alesso, Alan Walker, Adventure Club, SLANDER, and Of The Trees, and the marquee alone could carry the weekend.</p>

<h2>House and techno are the real winners</h2>
<p>If there's a clear theme this year, it's that house and techno absolutely run the lineup. On the house side you've got <strong>Chris Lorenzo, Mau P, Disco Lines, Meduza, KREAM, Marlon Hoffstadt, Franky Rizardo, Joshwa,</strong> and <strong>Dennis Cruz</strong>. The techno and hard-techno contingent is even more notable: <strong>I Hate Models, Nico Moreno, Holy Priest, Klangkuenstler, Maddix, SHDW,</strong> and a <strong>Boys Noize b2b Brutalismus 3000</strong> set that reads like a dark-techno fever dream. The back-to-backs are a highlight all on their own: Deorro b2b Diesel, Bou b2b Kanine, Prospa b2b Josh Baker, and ACRAZE b2b CID. House and techno heads are eating very, very well.</p>

<h2>Bass heads, we need to talk</h2>
<p>Here's where the conversation gets spicy. Compared to recent years, the dubstep and riddim presence is noticeably lighter. There are still heaters: <strong>Jessica Audiffred, Kompany, Level Up, Wooli, Ray Volpe, ATLiens,</strong> the <strong>Skull Machine</strong> project (Black Tiger Sex Machine x Kai Wachi), and a "Wholesome Riddim" set from San Holo. But the depth isn't what bass fans have come to expect from Orlando.</p>
<p>And then there's the elephant in the room: <strong>Subtronics isn't on the lineup.</strong> After becoming a near-annual fixture at EDC Orlando, his absence is easily the most talked-about omission of the drop, and bassheads are not thrilled. One quick PSA to save you some confusion: <strong>Subsonic</strong>, who <em>is</em> on the bill, is a drum & bass artist, not Subtronics. Easy mix-up, very different set.</p>

<h2>No trance this year</h2>
<p>Worth flagging for the uplifting crowd: there's essentially no trance presence on this lineup. No Tiësto, no Armin, no dedicated trance day. It's part of a broader trend at EDC's regional events, but trance fans are coming up empty in Orlando this year.</p>

<h2>New for 2026: Hotel EDC comes east</h2>
<p>The biggest non-music news is <strong>Hotel EDC Orlando</strong>, the first East Coast version of Insomniac's luxury festival hotel concept, taking over the Margaritaville Resort from November 6–9 in partnership with Vibee. Think festival-themed rooms, onsite concierge, and exclusive daytime and after-party events. If you've ever wanted the full immersive experience without the 4am drive home, this is it.</p>

<h2>The details</h2>
<p>EDC Orlando 2026 hits Tinker Field on <strong>November 6–8</strong>, 18+. Three-day GA, GA+, and 21+ VIP tickets go on sale <strong>Thursday, June 25 at 12pm EST</strong> through Insomniac. Stage takeovers come courtesy of Factory 93 and Bassrush, all under the kineticJOURNEY banner.</p>

<p>Genre gripes aside, this is one of the deepest Orlando bills in years, and as the poster reminds everyone, the most important headliner of all is still <strong>you</strong>. <a href="/calendar">Add it to your calendar</a> and start planning your sets.</p>`,
  },
  {
    id: 'trippysquid-flowstars',
    title: 'Trippy Squid Flowstars: Affordable UV Flow Toys (10% Off with Code PLURGASM)',
    seoTitle: 'Trippy Squid Flowstars: UV Flow Toys + 10% Off Code',
    slug: 'trippysquid-flowstars',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-16',
    category: 'gear',
    coverImage: '/images/blog/trippysquid-flowstars.webp',
    // Optimized, silent, looping video header (webm first, mp4 fallback). coverImage is the poster/still.
    headerVideo: '/images/blog/trippysquid-header.webm',
    headerVideoMp4: '/images/blog/trippysquid-header.mp4',
    excerpt: 'Trippy Squid makes handmade, UV-reactive flowstars at some of the best prices in the scene. Plurgasm readers get 10% off with code PLURGASM.',
    published: true,
    featured: true,
    body: `
    <p><em>Disclosure: Plurgasm earns a small commission when you shop through our link or use our code, at no extra cost to you. We only feature brands we actually rate.</em></p>
    <p>If you have been eyeing your first flow star &mdash; or your fifth &mdash; <a href="https://trippysquid.com/?ref=Plurgasm" target="_blank" rel="noopener">Trippy Squid</a> is one of the best-value makers in the game, and Plurgasm readers get <strong>10% off with code PLURGASM</strong>.</p>
    <a href="https://trippysquid.com/?ref=Plurgasm" target="_blank" rel="noopener sponsored"><img class="blog-brand-logo" src="/images/brands/trippysquid.webp" alt="Trippy Squid logo"></a>
    <h2>Who is Trippy Squid?</h2>
    <p>Trippy Squid is the work of Fahim, a Seattle-based founder who built the brand alongside his partner Yami. He comes from a family of entrepreneurs and struck out on his own at 23 &mdash; first with the viral Tiny Hand Finger Puppet (yes, the little hands) that became a festival sensation, and eventually with Trippy Squid, born from more than a decade deep in the EDM scene. The mission is simple: high-quality flow toys, ravewear, and accessories at prices anyone can afford &mdash; or as they put it, where raving meets affordability.</p>
    <h2>Why flowstars?</h2>
    <p>Flowstars are the most beginner-friendly flow prop out there: soft, weighted fabric you spin from the wrist, fun from day one but with a trick ceiling that goes on forever. New to them? Start with our <a href="/posts/flowstar-guide/">Flow Star Tutorial Guide</a> for the full beginner-to-advanced progression.</p>
    <h2>The deal: 10% off with code PLURGASM</h2>
    <p>Head to <a href="https://trippysquid.com/?ref=Plurgasm" target="_blank" rel="noopener">trippysquid.com</a>, pick your star (UV-reactive and non-UV options, around 26 inches), and enter code <strong>PLURGASM</strong> at checkout for 10% off. UV-reactive patterns are the move if you spin at night sets and blacklight stages.</p>
    <p>First star or fifth, Trippy Squid is a solid, affordable place to start. Tag <a href="https://instagram.com/beastmodebass" target="_blank" rel="noopener">@beastmodebass</a> when you get yours spinning.</p>
    `,
  },
  {
    id: 'flowstar-guide',
    shareImage: '/images/og/flowstar-guide.webp',
    title: 'Flow Star Tutorial Guide: Every Trick from Beginner to Advanced',
    seoTitle: 'Flow Star Tutorial: Every Trick, Beginner to Advanced',
    slug: 'flow-star-tutorial-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-16',
    category: 'culture',
    coverImage: '/images/blog/flowstar-guide.webp',
    excerpt: 'The complete flow star trick progression, from your first Pizza Toss to advanced barrel rolls and color switches, plus the master video library to learn every move.',
    published: true,
    featured: false,
    body: `
    <p>Of all the flow props, the flow star might be the most beginner-friendly and the most addictive. It is a soft, weighted fabric prop you spin from the wrist, letting momentum and gravity carry it as it folds, floats, and glides through the air. The modern flow star grew out of Chinese handkerchief spinning and took off after catching on in Spain in the 2010s, and today it is one of the fastest-spreading props in the festival scene.</p>
    <aside class="squid-deal" aria-label="Trippy Squid flowstar discount">
      <div class="squid-deal__inner">
        <span class="squid-deal__badge">Plurgasm reader deal</span>
        <img class="squid-deal__logo" src="/images/brands/trippysquid.webp" alt="Trippy Squid" width="600" height="300">
        <p class="squid-deal__title">Need a star? Get <span>10% off</span> at Trippy Squid</p>
        <p class="squid-deal__sub">Handmade, UV-reactive flowstars from a founder-run Seattle brand. Free US shipping.</p>
        <div class="squid-deal__actions">
          <button type="button" class="squid-deal__code" data-copy="PLURGASM" aria-label="Copy discount code PLURGASM">
            <span class="squid-deal__code-label">Code</span>
            <strong>PLURGASM</strong>
            <span class="squid-deal__copy" data-copied="Copied!">Tap to copy</span>
          </button>
          <a class="squid-deal__cta" href="https://trippysquid.com/?ref=Plurgasm" target="_blank" rel="noopener sponsored" data-deal="trippysquid-top">Shop flowstars &rarr;</a>
        </div>
        <p class="squid-deal__note">Affiliate link. Plurgasm earns a small commission at no extra cost to you.</p>
      </div>
    </aside>
    <p>The best part: you get instant fun on day one, but the trick ceiling is sky-high. Below is the full progression, from your first Pizza Toss to advanced barrel rolls and color switches, so you always know what to learn next.</p>

    <h2>The Master Class: The Flowstar Tricktionary</h2>
    <p>The single best video library for flow star tricks is the <a href="https://dawn-judo-111.notion.site/Tricktionary-51fe8ecf756941f6a56f886a7fdcf114" target="_blank" rel="noopener">Flowstar Tricktionary</a>, a community-built resource with a tutorial video for nearly every trick below, organized into Single Star, Two Star, and Partner Flow. Bookmark it &mdash; it is the closest thing the flow star world has to a complete encyclopedia. Use the progression on this page as your roadmap, and head to the Tricktionary to watch each trick broken down.</p>

    <h2>Single Star Tricks</h2>

    <h3>Beginner</h3>
    <ul>
    <li>Pizza Toss</li>
    <li>Finger Spin</li>
    <li>Finger Poke</li>
    <li>Big Js</li>
    <li>Vertical 8s (Reverse)</li>
    <li>Vertical 8s (Forward)</li>
    <li>Vertical 8 Hand Pass</li>
    <li>Horizontal Figure 8s</li>
    <li>Horizontal 8 Hand Pass</li>
    <li>Pinky Horizontal 8s</li>
    <li>Color Switch Break</li>
    <li>Over Head Weave</li>
    <li>Long Catch</li>
    <li>Vertical Magic Color Switch</li>
    <li>Drop Spin</li>
    <li>J Spin</li>
    <li>Open Hand Stall (Wipers)</li>
    <li>Flowers</li>
    <li>Waiter</li>
    <li>Foot Swing Recovery</li>
    <li>Stalls</li>
    </ul>

    <h3>Intermediate</h3>
    <ul>
    <li>2-Beat Figure 8 (Whipper Snipper)</li>
    <li>Penguin Catch</li>
    <li>Vertical Behind the Back Pass</li>
    <li>Vertical Behind the Back Toss</li>
    <li>Horizontal Behind the Back Pass</li>
    <li>Horizontal Behind the Head Toss</li>
    <li>Around the World</li>
    <li>Around the World (Reverse)</li>
    <li>Behind the Legs Toss</li>
    <li>Under the Leg Toss</li>
    <li>Kirby Wrap</li>
    <li>Cross Over Wrist Spin (Money Hands/Bus Driver)</li>
    <li>Nunchuck Pass</li>
    <li>Buzz Saw (Reverse)</li>
    <li>Vertical Pinch</li>
    <li>Two Hand Drop Spin</li>
    <li>Shoulder Roll</li>
    <li>Above the Head Pass (Orbit)</li>
    <li>ET Pass</li>
    <li>Elbow Stall</li>
    <li>U Spin Color Switch</li>
    <li>Hand Wraps</li>
    <li>Levitating Vertical Spin</li>
    <li>2-Beat Drop Spin</li>
    <li>Princess Spin (Vertical and Horizontal)</li>
    <li>Horizontal Magic Switch</li>
    <li>Ground Roll (Reverse)</li>
    <li>Jelly Fish</li>
    <li>Cross Over Wrist Spin Around the World</li>
    <li>Flowers (Int.)</li>
    <li>2-Beat Color Switch (Basic Color Switch)</li>
    <li>Over the Shoulder Penguin Toss</li>
    <li>Continuous Kirby Wraps</li>
    <li>Horizontal 8 Color Switch Pass</li>
    <li>Escalator</li>
    <li>Horizontal Body Break</li>
    <li>Big J Variations</li>
    <li>Creating Variety in Your Flow - Catches and Body Orientation</li>
    <li>Swipe Pinch Spin</li>
    <li>Toss-Flicks</li>
    <li>Vertical 8 to Pinch Transition</li>
    <li>Horizontal Pinch</li>
    <li>Horizontal Figure 8 to Pinch Transition</li>
    <li>Reverse Elevator Slide</li>
    <li>Around the World Hand Off</li>
    </ul>

    <h3>Advanced</h3>
    <ul>
    <li>2-Beat Figure Eights (Whipper Snipper) Variations</li>
    <li>Diagonal Shoulder Roll (Elevator/Slides)</li>
    <li>Flowers (Adv.)</li>
    <li>Dino Roll (Reverse)</li>
    <li>Pinch Spin (Barrel Rolls)</li>
    <li>Dino Roll</li>
    <li>Single Finger Behind the Back Pass Off</li>
    <li>5-Beat Color Switch</li>
    <li>Behind the Back Vertical Pinch Pass</li>
    <li>Vertical Pinch Color Switch</li>
    <li>Cross Over Wrist Spin (Money Hands) Anti-Spin</li>
    <li>Cart-Wheel Around the World</li>
    <li>Cross Over Wrist Spin (Money Hands) Color Switch</li>
    <li>Snap Back - Combo</li>
    <li>Over the Hill</li>
    <li>Finger Spin to Vertical Pinch Transition</li>
    </ul>

    <p>Beyond single star, the Tricktionary also covers <strong>Two Star Flow</strong> and <strong>Partner Flow</strong> tricks once you are ready to add a second star or spin with a friend.</p>

    <h2>How to Use This Progression</h2>
    <p>Work top to bottom. Nail the beginner foundations &mdash; the tosses, spins, basic figure 8s and color switches &mdash; before chasing the flashy advanced combos, because almost everything later is built from those fundamentals. Practice with both hands, ride the momentum instead of forcing it, and film yourself to catch what to clean up.</p>
    <p class="squid-deal-inline">Still need your first star? <a href="https://trippysquid.com/?ref=Plurgasm" target="_blank" rel="noopener sponsored" data-deal="trippysquid-end">Trippy Squid</a> makes handmade UV flowstars, and code <strong>PLURGASM</strong> takes 10% off. (Affiliate link.)</p>
  `
  },

  {
    id: 'post-010',
    title: 'Chase & Status in a Bond Game: What Electronic Music in Video Games Actually Means',
    seoTitle: 'Chase & Status in a Bond Game: EDM in Video Games',
    slug: 'chase-status-007-first-light-electronic-music-games',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-02',
    category: 'culture',
    coverImage: '/images/blog/post-010.webp',
    excerpt: 'Chase & Status are DJing in the new James Bond game. Dimitri Vegas remixed the Bond theme. FISHER is voicing a garden gnome in Toy Story 5. Electronic music is everywhere right now and video games might be one of the most interesting places it is showing up.',
    published: true,
    featured: true,
    body: `
    <p>A few weeks ago IO Interactive dropped something that went quietly viral
    in electronic music circles. In 007: First Light, the new James Bond game
    released at the end of May, there is a mission called A Night Out.
    Bond enters a packed nightclub.
    The dance floor is heaving.
    The lighting system is detailed enough to draw comparisons
    to Club Hölle from Hitman 3, still considered one of the best
    club environments ever put in a video game.
    And in the elevated DJ booth above the crowd,
    rendered in full polygonal detail,
    are Chase and Status.</p>

    <p>The mission plays two unreleased Chase and Status tracks.
    Fans started pulling the audio from game files within days of launch.
    The scene is not a cutscene.
    You move through it.
    You feel the crowd, the lights, the bass pushing
    through a fictional sound system in a fictional club
    while one of the UK's most important drum and bass duos
    plays overhead.</p>

    <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80"
      alt="DJ set with crowd"
      style="width:100%;height:280px;object-fit:cover;margin:24px 0;">

    <h2>The Reaction</h2>

    <p>The response online was immediate and genuinely enthusiastic,
    which does not always happen when games try to integrate
    contemporary music acts.
    One X user described the sequence as
    "absolutely stunning, the neon-soaked atmosphere,
    dynamic crowd, and that classic Bond tension while staying stealthy
    is chef's kiss."
    Others pointed specifically to the lighting system and
    crowd animation as evidence that IO Interactive understood
    what a club actually looks like from the inside,
    not from a distance.</p>

    <p>IO Interactive's statement on the inclusion was direct:
    "It's a modern pop-culture touchstone that keeps Bond
    in step with the world around him.
    Their inclusion adds a distinct edge to 007: First Light,
    not just as a cameo, but bringing immersive energy
    that amplifies Bond's journey."</p>

    <p>That framing matters.
    They did not say Chase and Status were added to appeal
    to a younger demographic or to generate press.
    They said electronic music is part of the world Bond moves through.
    That is a different statement about where club culture sits
    in the cultural landscape right now.</p>

    <h2>The Bigger Picture</h2>

    <p>Chase and Status are not the only electronic act in the game.
    Dimitri Vegas appears as a character players can interact with
    and created a remix of the Bond theme that he debuted at Tomorrowland Winter.
    Lana Del Rey performs the title track alongside a score
    composed by The Flight, a UK duo whose work sits
    at the intersection of orchestral and electronic production.
    The entire musical world of 007: First Light
    is built around contemporary sounds rather than
    the orchestral tradition that defined the franchise for decades.</p>

    <p>This is not an accident.
    Video games have been one of the most interesting
    places to watch electronic music expand its cultural footprint
    for at least fifteen years.
    The GTA series introduced entire generations to
    house music, drum and bass, and techno through its radio stations.
    Hitman 3's Club Hölle mission became a genuine talking point
    among people who had never set foot in a techno club
    but spent hours inside a virtual one.
    Games create immersive environments that can communicate
    the feeling of a subculture in ways that a playlist or
    a documentary cannot.</p>

    <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80"
      alt="Club lighting and crowd"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2>DJs Are Everywhere Right Now</h2>

    <p>The Chase and Status cameo lands in the middle of
    an unusually concentrated moment for electronic artists
    crossing into other media.
    FISHER, the Australian house DJ best known for Losing It,
    announced around the same time that he would be voicing
    a garden gnome in the Australia and New Zealand release of Toy Story 5.
    That detail went viral faster than most actual music news does.
    The image of a gnome with FISHER's energy is objectively funny
    but it also says something real about how visible
    these artists have become outside the festival circuit.</p>

    <p>Five years ago a Bond game putting a drum and bass duo
    in a club scene would have been considered niche at best.
    Now it is a selling point.
    The trailer clips featuring the club sequence
    performed well enough that IO Interactive put them front and center
    in the game's marketing.
    Chase and Status fans who have never played a James Bond game
    are downloading 007: First Light because they want to
    stand on that virtual dance floor.</p>

    <h2>What This Means for the Culture</h2>

    <p>There is a version of this story that is just press release material.
    Big game, famous artists, everyone wins.
    But the more interesting version is about legitimacy
    moving in an unexpected direction.</p>

    <p>Electronic music spent decades fighting for cultural recognition.
    The British press spent years dismissing rave culture as a drug problem.
    American mainstream media ignored it almost entirely
    until EDM became impossible to ignore commercially.
    Even now there is a version of the conversation that treats
    club music as background, as atmosphere, as something that happens
    while the real story unfolds elsewhere.</p>

    <p>What IO Interactive did with the A Night Out mission is treat
    the club sequence as the story.
    Bond is in that room because that is where the world is.
    Chase and Status are in that booth because that is who is
    shaping the sound of that world.
    The music is not wallpaper.
    It is architecture.</p>

    <p>That is a small thing to notice in a game that has
    Lenny Kravitz playing a pirate king and Lana Del Rey
    on the soundtrack.
    But it is the kind of small thing that accumulates.
    The culture shifts because a lot of small things
    point in the same direction at the same time.</p>

    <p>Chase and Status have been making drum and bass for over twenty years.
    The fact that a major video game in 2026 uses their music
    as the sonic identity of its most praised level
    is not just good for them.
    It is good evidence that the culture they helped build
    is now part of the furniture of the world.</p>

    <p style="margin-top:32px;padding:20px;
      background:rgba(0,229,255,0.06);
      border-left:3px solid #00e5ff;
      line-height:1.8;">
      New to drum and bass?
      Our
      <a href="/posts/post-009/"
        style="color:var(--cyan);">
        Bass Music 101 guide
      </a>
      covers Chase and Status, the full subgenre landscape,
      and which festivals to attend based on where you live.
    </p>
  `
  },

  {
    id: 'post-009',
    shareImage: '/images/og/post-009.webp',
    es: {
      title: 'Subgéneros de la música bass: guía completa de cada sonido',
      seoTitle: 'Subgéneros de la música bass: guía completa',
      excerpt: 'Los subgéneros de la música bass explicados: dubstep, riddim, melodic bass, future bass, midtempo, bass house y drum & bass, con sus artistas clave y festivales.',
      body: `
    <div class="post-toc" role="navigation" aria-label="En esta guía">
      <p class="post-toc-title">En esta guía</p>
      <ul>
        <li><a href="#what-is-bass-music">¿Qué es la música bass?</a></li>
        <li><a href="#dubstep">Dubstep</a></li>
        <li><a href="#riddim">Riddim</a></li>
        <li><a href="#melodic-bass">Melodic bass</a></li>
        <li><a href="#future-bass">Future bass</a></li>
        <li><a href="#midtempo">Midtempo</a></li>
        <li><a href="#bass-house">Bass house</a></li>
        <li><a href="#drum-and-bass">Drum &amp; bass</a></li>
        <li><a href="#festivals-by-region">Festivales de bass por región</a></li>
        <li><a href="#find-your-sound">Cómo encontrar tu sonido</a></li>
      </ul>
    </div>
    <h2 id="what-is-bass-music">¿Qué es la música bass?</h2>
    <p>La música bass (bass music) es un término general para los géneros de música electrónica de baile
    construidos alrededor de frecuencias sub bass pesadas y un diseño de sonido de alta energía.
    Es una familia que incluye dubstep, riddim, melodic bass, future bass,
    midtempo, bass house y drum & bass.</p>

    <p>No es una sola cosa. Los subgéneros se ramifican en direcciones muy distintas
    a partir de esa base común.
    El riddim no suena nada parecido al melodic bass.
    El future bass no suena nada parecido al midtempo.
    Los artistas que dominan un rincón de la escena
    muchas veces casi no coinciden con los que dominan otro.</p>

    <p>Si descubriste la música bass por un solo artista o un solo festival
    y quieres entender el panorama completo, este es el punto de partida.
    Y si estás tratando de decidir qué festivales valen tu dinero
    según los sonidos que de verdad te gustan,
    al final lo desglosamos por región.</p>

    <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80"
      alt="Multitud en un festival de música bass"
      style="width:100%;height:300px;object-fit:cover;margin:24px 0;">

    <h2 id="dubstep">¿Qué es el dubstep?</h2>
    <p>El dubstep es un género de música bass construido sobre ritmos half-time, sub bass profundo
    y drops pesados y agresivos. Nació en el sur de Londres a finales de los 90
    como un sonido oscuro y minimalista, espacioso y atmosférico,
    con una fuerte influencia del reggae y el dub.
    Para 2010 la versión estadounidense ya tenía un carácter completamente propio,
    con drops agresivos, wobbles de bajo distorsionados y buildups de alta energía.
    Esta versión estadounidense es a la que casi todos se refieren hoy cuando dicen dubstep.</p>

    <p>El tempo ronda los 140 BPM. Los drops son pesados.
    La reacción del público en un buen set de dubstep es física:
    el bajo te golpea el pecho de una forma que se siente más como un fenómeno del clima que como música.</p>

    <p><strong>Artistas clave:</strong> Excision, Zomboy, Datsik, Feed Me,
    12th Planet, Downlink, Space Laces, Barely Alive</p>

    <p><strong>Para empezar:</strong> escucha las colaboraciones de Excision y Datsik
    de 2011 para entender de dónde viene el dubstep moderno,
    y luego sigue a Excision hacia adelante para escuchar cómo evolucionó.</p>

    <h2 id="riddim">¿Qué es el riddim?</h2>
    <p>El riddim es un subgénero minimalista del dubstep construido alrededor de un patrón
    de bajo que se repite, un ritmo simple y un diseño de sonido preciso y mecánico.
    Se separó del dubstep alrededor de 2015 y desarrolló su propia base de fans.
    La diferencia clave es el minimalismo. Donde el dubstep tradicional acumula complejidad,
    el riddim lo reduce todo a lo esencial.
    Los wobbles son más limpios y más mecánicos.
    Los drops se sienten como maquinaria y no como caos.</p>

    <p>Los fans del riddim están entre los más dedicados del mundo bass.
    El subgénero tiene sus propios sellos, sus propios festivales
    y una estética propia, claramente separada de la escena dubstep en general.</p>

    <p><strong>Artistas clave:</strong> Svdden Death, Chomppa, Virtual Riot,
    Griz (no es riddim puro, pero es influyente), Peekaboo, Yakz, Wooli</p>

    <p><strong>Para empezar:</strong> arranca con los remixes de Svdden Death
    y ve hacia atrás por el catálogo de Virtual Riot
    para entender cómo se desarrolló el sonido.</p>

    <h2 id="melodic-bass">¿Qué es el melodic bass?</h2>
    <p>El melodic bass (también llamado melodic dubstep) es un subgénero de la música bass
    que combina el peso y la energía del dubstep con melodías cinematográficas,
    vocal chops y estructuras de canción más cercanas al pop que a la música de club underground.
    Es el rincón más accesible emocionalmente del mundo bass.
    Los drops siguen pegando fuerte, pero también es probable que sientas algo en el pecho
    que no tiene nada que ver con el volumen.</p>

    <p>Es el subgénero que el público nuevo descubre primero
    y el que ha producido algunos de los artistas con más éxito comercial
    del mundo bass.
    También es el subgénero con más probabilidades de encabezar un festival masivo.</p>

    <p><strong>Artistas clave:</strong> ILLENIUM, Seven Lions, Said the Sky,
    Dabin, Trivecta, Woodes, Kompany, Rezz (cercano),
    Excision (cuando se pone melódico)</p>

    <p><strong>Para empezar:</strong> las colaboraciones de ILLENIUM y Said the Sky
    son la puerta de entrada más accesible.
    De ahí, Seven Lions te lleva más profundo hacia el lado
    psicodélico y más complejo del sonido.</p>

    <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80"
      alt="Multitud en un festival con luces"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2 id="future-bass">¿Qué es el future bass?</h2>
    <p>El future bass es un subgénero brillante y eufórico de la música bass, construido alrededor de
    drops llenos de acordes, sintetizadores supersaw y vocal chops con el tono subido.
    Está en el cruce entre la música bass y la electrónica pop,
    con melodías que se sienten casi abrumadoramente eufóricas.
    La energía es para levantar el ánimo, no agresiva.
    El público suele ser más joven y las contrataciones en festivales
    muchas veces coinciden con la programación de los escenarios principales de EDM.</p>

    <p>El future bass tuvo su punto comercial más alto entre 2016 y 2019,
    pero sigue evolucionando, con artistas nuevos que lo llevan
    a territorios más experimentales.</p>

    <p><strong>Artistas clave:</strong> Flume, San Holo, Jai Wolf,
    Odesza (cercano), Kasbo, Unlike Pluto, Slushii, Valentino Khan</p>

    <p><strong>Para empezar:</strong> el álbum homónimo de Flume
    definió el género. <em>album1</em> de San Holo
    lo llevó hacia un lado más emocional que vale la pena explorar.</p>

    <h2 id="midtempo">¿Qué es el midtempo?</h2>
    <p>El midtempo es un subgénero oscuro y cinematográfico de la música bass, más lento
    que casi toda la música bass (normalmente entre 90 y 110 BPM),
    lo que crea un peso que se siente menos frenético y más deliberado.
    Es uno de los subgéneros definidos más recientemente.
    El bajo es profundo, las atmósferas son oscuras
    y la música suele tener una calidad cinematográfica
    que se disfruta tanto con audífonos como en el sistema de sonido de un festival.</p>

    <p>Rezz es la artista más destacada de este espacio
    y ha construido un público de culto que va mucho más allá
    de la audiencia típica de la música bass.</p>

    <p><strong>Artistas clave:</strong> Rezz, Phase (ahora el sello de Rezz),
    Blanke, artistas de Sable Valley, Marauda, 1788-L, Lxstfire</p>

    <p><strong>Para empezar:</strong> el álbum <em>Mass Manipulation</em> de Rezz
    es el disco definitivo del midtempo.
    Empieza ahí y métete de lleno en el mundo de Rezz Nation.</p>

    <h2 id="bass-house">¿Qué es el bass house?</h2>
    <p>El bass house es un subgénero que fusiona la estructura four-on-the-floor
    del house con las líneas de bajo distorsionadas y potentes de la música bass.
    El resultado funciona en una pista de house
    pero pega bastante más fuerte que el house tradicional.
    Es uno de los subgéneros más amigables para los DJs dentro del mundo bass
    y ha dado algunos de los sets de festival más divertidos y constantes
    de los últimos cinco años.</p>

    <p><strong>Artistas clave:</strong> Habstrakt, Valentino Khan,
    Walker and Royce, AC Slater, Jauz, Joyryde, Tchami</p>

    <p><strong>Para empezar:</strong> "Deep Down Low" de Valentino Khan
    fue el momento en que el género cruzó al gran público.
    El catálogo de Habstrakt es la puerta de entrada más constante
    para entender todo su rango sonoro.</p>

    <h2 id="drum-and-bass">¿Qué es el drum &amp; bass?</h2>
    <p>El drum & bass (DnB) es un género electrónico rápido, de 160 a 180 BPM,
    definido por baterías breakbeat sincopadas y líneas de bajo profundas y ondulantes.
    Es el género más antiguo de esta guía
    y el que tiene la cultura más desarrollada fuera de Estados Unidos.
    Surgió de la escena jungle del Reino Unido a principios de los 90
    y creció hasta convertirse en un género enorme con varios subgéneros propios.</p>

    <p>Su rasgo principal es el tempo,
    mucho más rápido que cualquier otro género de esta guía.
    Las baterías son sincopadas y complejas,
    y las líneas de bajo, profundas y ondulantes.
    Un buen set de DnB en un club con un buen sistema de sonido
    es una de las experiencias más intensas físicamente de la música electrónica.</p>

    <p>La escena de DnB en Estados Unidos es más pequeña que la del Reino Unido,
    pero ha crecido bastante en los últimos años,
    sobre todo en la Costa Oeste.</p>

    <h3>Subgéneros del drum &amp; bass</h3>
    <p>Los principales subgéneros del drum and bass son liquid, neurofunk, jump-up
    y jungle, cada uno con su propio sonido y su propia escena.
    Así puedes distinguirlos.</p>

    <p><strong>El liquid DnB</strong> es el lado suave y melódico del drum & bass.
    Mantiene los breakbeats rápidos, pero les suma voces con soul,
    acordes con sabor a jazz y líneas de bajo cálidas y ondulantes.
    Es la puerta de entrada más accesible para quien empieza a escuchar.
    Artistas clave: Netsky, Logistics, Calibre, Hybrid Minds.</p>

    <p><strong>El neurofunk</strong> es el extremo oscuro y técnico del espectro,
    construido sobre líneas de bajo retorcidas y muy procesadas, con un diseño de sonido quirúrgico.
    Es el subgénero de DnB más cercano en espíritu a los rincones más pesados del dubstep.
    Artistas clave: Noisia, Black Sun Empire, Mefjus, Phace.</p>

    <p><strong>El jump-up</strong> es la variante más alborotada y fiestera,
    impulsada por líneas de bajo saltarinas y pegajosas, hechas para sacar la máxima reacción del público.
    Domina el circuito actual de clubes y festivales del Reino Unido.
    Artistas clave: Hedex, Macky Gee, DJ Guv, Turno.</p>

    <p><strong>El jungle</strong> es donde empezó todo el género:
    breaks Amen recortados, samples de reggae y dancehall,
    y una producción cruda y cargada de bajo.
    Un revival moderno del jungle ha vuelto a llevar el sonido a los escenarios de festivales.
    Artistas clave: Congo Natty, Shy FX, Nia Archives, Goldie.</p>

    <p>También vas a escuchar hablar del techstep (una variante más dura y fría de los 90
    que dio origen al neurofunk) y de los rollers (DnB minimalista y enfocado en el groove),
    pero liquid, neurofunk, jump-up y jungle
    cubren casi todo lo que se programa hoy.</p>

    <p><strong>Artistas clave:</strong> Chase and Status, Andy C, Noisia,
    Pendulum, Dimension, Netsky, Shy FX, Sub Focus, Wilkinson,
    Delta Heavy, Logistics</p>

    <p><strong>Para empezar:</strong> <em>Hold Your Colour</em> de Pendulum
    es el álbum que llevó a la mayoría de los fans estadounidenses
    al DnB por primera vez.
    Chase and Status son los artistas en vivo más consistentes del género.</p>

    <img src="https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=800&q=80"
      alt="Festival de noche con multitud"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2 id="festivals-by-region">A qué festivales ir según tu región</h2>
    <p>La música bass no está repartida de forma pareja por el país.
    Algunas regiones tienen una escena muy activa con varios eventos al año.
    Otras tienen menos opciones cerca, pero están a distancia de manejo
    de algo que vale la pena.
    Aquí te decimos dónde buscar según dónde vives en Estados Unidos.</p>

    <h3>Noreste (DC, Nueva York, Filadelfia, Boston)</h3>
    <p>El Noreste tiene pocos eventos grandes de bass
    para la cantidad de gente que vive ahí, por eso Project GLOW en Washington DC
    es el evento principal de la región.
    El Pulse Stage del festival es un escenario dedicado al bass
    con un line-up fuerte que incluye dubstep,
    riddim y bass experimental, junto a los headliners melódicos
    del escenario principal.
    Para DnB en particular, las noches de club en Nueva York
    son más confiables que los festivales de esta región.</p>

    <p><strong>Ideal para:</strong> dubstep, melodic bass, bass house</p>
    <p><strong>Ve a:</strong> Project GLOW (DC, mayo)</p>

    <h3>Sureste (Atlanta, Miami, Orlando, Nashville)</h3>
    <p>El Sureste ha desarrollado una de las escenas regionales de bass
    más fuertes del país en la última década.
    Imagine Music Festival en Atlanta es el evento principal,
    con un line-up muy cargado hacia el dubstep y el riddim,
    con apoyo de melodic bass y future bass.
    Ultra Miami cubre la música electrónica de forma más amplia,
    pero tiene buenas contrataciones de bass en sus escenarios Resistance y Live.
    EDC Orlando en noviembre es más accesible
    que Las Vegas para la gente del Sureste
    y cubre todos los subgéneros de bass.</p>

    <p><strong>Ideal para:</strong> dubstep, riddim, bass house</p>
    <p><strong>Ve a:</strong> Imagine Music Festival (Atlanta, septiembre),
    Ultra Miami (marzo), EDC Orlando (noviembre)</p>

    <h3>Medio Oeste (Chicago, Detroit, Columbus, Minneapolis)</h3>
    <p>Lost Lands en Thornville, Ohio, es el festival de música bass más importante
    del Medio Oeste y posiblemente del país en programación de bass pura.
    El evento anual de Excision dura tres días, con un line-up
    que cubre todos los rincones de la música bass, del dubstep al riddim
    y lo experimental.
    La producción es excepcional y el público
    está entre los que más saben de bass en cualquier parte.
    Bonnaroo en Tennessee (que se toma 2027 libre y vuelve en 2028) cubre bien el melodic bass y el future bass
    y queda al alcance para el sur del Medio Oeste.</p>

    <p><strong>Ideal para:</strong> dubstep, riddim, melodic bass, experimental</p>
    <p><strong>Ve a:</strong> Lost Lands (Ohio, octubre), Bonnaroo (Tennessee, junio)</p>

    <h3>Costa Oeste (Los Ángeles, San Francisco, Seattle, Portland)</h3>
    <p>La Costa Oeste tiene la escena de bass más desarrollada fuera del Reino Unido.
    Hard Summer en Los Ángeles cubre bass house, dubstep
    y melodic bass con uno de los line-ups anuales más fuertes del país.
    Bass Canyon en Quincy, Washington, es un festival dedicado al bass
    organizado por Excision, más cercano al dubstep pesado y al riddim.
    Nocturnal Wonderland en San Bernardino es uno de los
    eventos con más trayectoria en la historia rave de Estados Unidos
    y siempre contrata buenos artistas de bass de distintos subgéneros.
    La Costa Oeste también tiene la escena de clubes de DnB más desarrollada del país,
    sobre todo en San Francisco y Seattle.</p>

    <p><strong>Ideal para:</strong> todos los subgéneros, la escena regional más fuerte</p>
    <p><strong>Ve a:</strong> Hard Summer (LA, agosto),
    Bass Canyon (Washington, agosto),
    Nocturnal Wonderland (San Bernardino, septiembre)</p>

    <h3>Texas y el Suroeste (Houston, Dallas, Austin, Phoenix)</h3>
    <p>Ubbi Dubbi en Fort Worth es el festival que hay que marcar
    en la región de Texas. La edición 2027 es el 23 y 24 de abril
    en Panther Island Pavilion, con un line-up que incluye artistas de bass
    como Sullivan King, NGHTMRE, Adventure Club y Flux Pavilion junto a ILLENIUM.
    La escena de clubes de Austin cubre bien el melodic bass y el future bass todo el año.
    Phoenix tiene una escena en crecimiento, con fechas de bass frecuentes
    en clubes que muchas veces traen a artistas de gira
    que viajan entre sus fechas en LA y Texas.</p>

    <p><strong>Ideal para:</strong> dubstep, bass house</p>
    <p><strong>Ve a:</strong> Ubbi Dubbi (Fort Worth, abril)</p>

    <h2 id="find-your-sound">Cómo descubrir lo que de verdad te gusta</h2>
    <p>La forma más rápida de entender las diferencias entre subgéneros
    no es leer sobre ellos, sino escucharlos uno tras otro.
    Pon un set de Excision, luego uno de Seven Lions,
    luego uno de Rezz y luego uno de Valentino Khan.
    Las diferencias se escuchan de inmediato,
    de una forma que ninguna descripción logra captar del todo.</p>

    <p>Casi todas las comunidades de subgéneros tienen sus propios subreddits,
    servidores de Discord y curadores de playlists.
    El mundo bass en general recibe bien a quien llega nuevo
    con curiosidad de verdad,
    y la mayoría de los fans veteranos te recomiendan cosas con gusto
    si les dices qué es lo que ya sabes que te gusta.</p>

    <p>Empieza con un artista. Síguelo hasta los artistas con los que colabora.
    Sigue a esos artistas hasta los sellos donde publican.
    Sigue a esos sellos hasta los otros artistas que firman.
    En tres o cuatro pasos vas a tener un mapa de
    todo un rincón del mundo bass,
    armado con tu propio gusto y no con el de otra persona.</p>

    <p style="margin-top:32px;padding:20px;
      background:rgba(0,229,255,0.06);
      border-left:3px solid #00e5ff;
      line-height:1.8;">
      Encuentra todos los festivales de música bass en un solo lugar en el
      <a href="/calendar" style="color:var(--cyan);">
        calendario de festivales de PLURGASM
      </a>.
      Usa el filtro de género para ver solo eventos de Bass, Dubstep
      o Riddim y encontrar algo cerca de ti.
    </p>
`
    },
    title: 'Bass Music Subgenres: A Complete Guide to Every Sound',
    slug: 'bass-music-101-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-06-01',
    category: 'culture',
    coverImage: '/images/blog/post-009.webp',
    excerpt: 'Bass music subgenres explained: dubstep, riddim, melodic bass, future bass, midtempo, bass house, and drum & bass — plus key artists and festivals.',
    published: true,
    featured: false,
    body: `
    <div class="post-toc" role="navigation" aria-label="In this guide">
      <p class="post-toc-title">In This Guide</p>
      <ul>
        <li><a href="#what-is-bass-music">What Is Bass Music?</a></li>
        <li><a href="#dubstep">Dubstep</a></li>
        <li><a href="#riddim">Riddim</a></li>
        <li><a href="#melodic-bass">Melodic Bass</a></li>
        <li><a href="#future-bass">Future Bass</a></li>
        <li><a href="#midtempo">Midtempo</a></li>
        <li><a href="#bass-house">Bass House</a></li>
        <li><a href="#drum-and-bass">Drum &amp; Bass</a></li>
        <li><a href="#festivals-by-region">Bass Festivals by Region</a></li>
        <li><a href="#find-your-sound">How to Find Your Sound</a></li>
      </ul>
    </div>
    <h2 id="what-is-bass-music">What Is Bass Music?</h2>
    <p>Bass music is an umbrella term for electronic dance music genres built
    around heavy sub-bass frequencies and high-energy sound design —
    a family that includes dubstep, riddim, melodic bass, future bass,
    midtempo, bass house, and drum & bass.</p>

    <p>It is not one thing. The subgenres branch in wildly different directions
    from that shared foundation.
    Riddim sounds nothing like melodic bass.
    Future bass sounds nothing like midtempo.
    The artists who dominate one corner of the scene
    often have almost no overlap with the artists who dominate another.</p>

    <p>If you discovered bass music through a single artist or a single festival
    and want to understand the larger landscape, this is where to start.
    And if you are trying to figure out which festivals are worth your money
    based on the sounds you actually love,
    we have broken that down by region at the end.</p>

    <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80"
      alt="Bass music festival crowd"
      style="width:100%;height:300px;object-fit:cover;margin:24px 0;">

    <h2 id="dubstep">What Is Dubstep?</h2>
    <p>Dubstep is a bass music genre built on half-time rhythms, deep sub bass,
    and heavy, aggressive drops. It started in South London in the late 1990s
    as a dark, minimal sound — spacious and atmospheric,
    with a strong reggae and dub influence.
    By 2010 the American version had developed its own character entirely,
    emphasizing aggressive drops, distorted bass wobbles, and high-energy buildups.
    This American take is what most people mean when they say dubstep today.</p>

    <p>The tempo sits around 140 BPM. The drops are heavy.
    The crowd response at a good dubstep set is physical,
    bass hitting your chest in ways that feel more like weather than music.</p>

    <p><strong>Key artists:</strong> Excision, Zomboy, Datsik, Feed Me,
    12th Planet, Downlink, Space Laces, Barely Alive</p>

    <p><strong>Gateway track:</strong> Listen to Excision and Datsik
    collaborations from 2011 to understand where modern dubstep came from,
    then follow Excision forward to hear how it evolved.</p>

    <h2 id="riddim">What Is Riddim?</h2>
    <p>Riddim is a stripped-back subgenre of dubstep built around a repeating
    bass pattern, a simple rhythm, and precise, mechanical sound design.
    It split from dubstep around 2015 and developed its own dedicated following.
    The key difference is minimalism. Where traditional dubstep piles on complexity,
    riddim strips everything back.
    The wobbles are cleaner and more mechanical.
    The drops feel like machinery rather than chaos.</p>

    <p>Riddim fans are among the most dedicated in the bass world.
    The subgenre has its own labels, its own festivals,
    and its own aesthetic that is distinctly separate from the broader dubstep scene.</p>

    <p><strong>Key artists:</strong> Svdden Death, Chomppa, Virtual Riot,
    Griz (not purely riddim but influential), Peekaboo, Yakz, Wooli</p>

    <p><strong>Gateway track:</strong> Start with Svdden Death remixes
    and work backward through the Virtual Riot catalog
    to understand how the sound developed.</p>

    <h2 id="melodic-bass">What Is Melodic Bass?</h2>
    <p>Melodic bass (also called melodic dubstep) is a bass music subgenre
    that pairs the weight and energy of dubstep with cinematic melodies,
    vocal chops, and song structures closer to pop than underground club music.
    It is the most emotionally accessible corner of the bass world.
    The drops still hit hard but you are also likely to feel something in your chest
    that has nothing to do with the volume.</p>

    <p>This is the subgenre that crossover audiences discover first
    and that has produced some of the most commercially successful artists
    in the bass world.
    It is also the subgenre most likely to headline a mainstream festival.</p>

    <p><strong>Key artists:</strong> ILLENIUM, Seven Lions, Said the Sky,
    Dabin, Trivecta, Woodes, Kompany, Rezz (adjacent),
    Excision (when he goes melodic)</p>

    <p><strong>Gateway track:</strong> ILLENIUM and Said the Sky
    collaborations are the most accessible entry point.
    From there, Seven Lions takes you deeper into the more complex
    psychedelic side of the sound.</p>

    <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80"
      alt="Festival crowd with lights"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2 id="future-bass">What Is Future Bass?</h2>
    <p>Future bass is a bright, euphoric bass music subgenre built around
    chord-heavy drops, supersaw synths, and pitched-up vocal chops.
    It sits at the intersection of bass music and pop electronic music,
    with melodies that feel almost overwhelmingly euphoric.
    The energy is uplifting rather than aggressive.
    The crowds tend to be younger and the festival bookings
    often overlap with EDM mainstage programming.</p>

    <p>Future bass had its commercial peak around 2016 to 2019
    but continues to evolve, with newer artists pushing it
    toward more experimental territory.</p>

    <p><strong>Key artists:</strong> Flume, San Holo, Jai Wolf,
    Odesza (adjacent), Kasbo, Unlike Pluto, Slushii, Valentino Khan</p>

    <p><strong>Gateway track:</strong> Flume's self-titled album
    defined the genre. San Holo's album1
    pushed it in a more emotional direction worth exploring.</p>

    <h2 id="midtempo">What Is Midtempo?</h2>
    <p>Midtempo is a dark, cinematic bass music subgenre that runs slower
    than most bass music — usually around 90 to 110 BPM —
    which creates a heaviness that feels less frantic and more deliberate.
    It is one of the more recently defined subgenres.
    The bass is deep, the atmospheres are dark,
    and the music tends to have a cinematic quality
    that rewards headphone listening as much as festival sound systems.</p>

    <p>Rezz is the most prominent artist in this space
    and has built a cult following that extends well beyond
    the typical bass music audience.</p>

    <p><strong>Key artists:</strong> Rezz, Phase (now Rezz's label),
    Blanke, Sable Valley artists, Marauda, 1788-L, Lxstfire</p>

    <p><strong>Gateway track:</strong> Rezz's Mass Manipulation album
    is the definitive midtempo record.
    Start there and follow the Rezz Nation rabbit hole.</p>

    <h2 id="bass-house">What Is Bass House?</h2>
    <p>Bass house is a subgenre that fuses the four-on-the-floor structure
    of house music with the distorted, driving bass lines of bass music.
    The result is something that works on a house dancefloor
    but hits considerably harder than traditional house.
    It is one of the most DJ-friendly subgenres in the bass world
    and has produced some of the most consistently fun festival sets
    of the last five years.</p>

    <p><strong>Key artists:</strong> Habstrakt, Valentino Khan,
    Walker and Royce, AC Slater, Jauz, Joyryde, Tchami</p>

    <p><strong>Gateway track:</strong> Valentino Khan's Deep Down Low
    became a crossover moment for the genre.
    Habstrakt's catalog is the most consistent entry point
    for understanding the full sonic range.</p>

    <h2 id="drum-and-bass">What Is Drum & Bass?</h2>
    <p>Drum & bass (DnB) is a fast electronic genre, running 160 to 180 BPM,
    defined by syncopated breakbeat drums and deep, rolling basslines.
    It is the oldest genre in this guide
    and the one with the most developed culture outside of America.
    It emerged from the UK jungle scene in the early 1990s
    and grew into a sprawling genre with multiple subgenres of its own.</p>

    <p>The defining feature is tempo,
    significantly faster than any other genre in this guide.
    The drums are syncopated and complex,
    the bass lines deep and rolling.
    A good DnB set in a club with a proper sound system
    is one of the most physically consuming experiences in electronic music.</p>

    <p>The American DnB scene is smaller than the UK scene
    but has grown substantially in the last few years,
    particularly on the West Coast.</p>

    <h3>Drum & Bass Subgenres</h3>
    <p>The main drum and bass subgenres are liquid, neurofunk, jump-up,
    and jungle, each with its own sound and its own scene.
    Here is how to tell them apart.</p>

    <p><strong>Liquid DnB</strong> is the smooth, melodic side of drum & bass.
    It keeps the fast breakbeats but layers them with soulful vocals,
    jazzy chords, and warm, rolling basslines —
    the most accessible entry point for new listeners.
    Key artists: Netsky, Logistics, Calibre, Hybrid Minds.</p>

    <p><strong>Neurofunk</strong> is the dark, technical end of the spectrum,
    built on twisting, heavily processed basslines and surgical sound design.
    It is the DnB subgenre closest in spirit to the heavier corners of dubstep.
    Key artists: Noisia, Black Sun Empire, Mefjus, Phace.</p>

    <p><strong>Jump-up</strong> is the rowdiest, most party-focused strain,
    driven by bouncy, hooky basslines engineered for maximum crowd reaction.
    It dominates the current UK club and festival circuit.
    Key artists: Hedex, Macky Gee, DJ Guv, Turno.</p>

    <p><strong>Jungle</strong> is where the whole genre started:
    chopped Amen breaks, reggae and dancehall samples,
    and raw, bass-heavy production.
    A modern jungle revival has brought the sound back to festival stages.
    Key artists: Congo Natty, Shy FX, Nia Archives, Goldie.</p>

    <p>You will also hear techstep (a harder, colder 90s strain that fed
    into neurofunk) and rollers (stripped-back, groove-focused DnB)
    mentioned, but liquid, neurofunk, jump-up, and jungle
    cover most of what gets booked today.</p>

    <p><strong>Key artists:</strong> Chase and Status, Andy C, Noisia,
    Pendulum, Dimension, Netsky, Shy FX, Sub Focus, Wilkinson,
    Delta Heavy, Logistics</p>

    <p><strong>Gateway track:</strong> Pendulum's Hold Your Colour
    is the crossover album that brought most American fans
    to DnB for the first time.
    Chase and Status are the most consistent live performers in the genre.</p>

    <img src="https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=800&q=80"
      alt="Festival at night with crowd"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2 id="festivals-by-region">Which Festivals to Go To Based on Your Region</h2>
    <p>Bass music is not evenly distributed across the country.
    Some regions have a thriving scene with multiple annual events.
    Others have less to choose from locally but are within driving distance
    of something worth attending.
    Here is where to look based on where you live.</p>

    <h3>Northeast (DC, New York, Philadelphia, Boston)</h3>
    <p>The Northeast is underserved for major bass events
    relative to its population, which makes Project GLOW in Washington DC
    the anchor event for the region.
    The festival's Pulse Stage is a dedicated bass stage
    with a consistently strong lineup that includes dubstep,
    riddim, and experimental bass acts alongside the melodic headliners
    on the main stage.
    For DnB specifically, New York City club nights
    are more reliable than festival bookings in this region.</p>

    <p><strong>Best for:</strong> Dubstep, Melodic Bass, Bass House</p>
    <p><strong>Go to:</strong> Project GLOW (DC, May)</p>

    <h3>Southeast (Atlanta, Miami, Orlando, Nashville)</h3>
    <p>The Southeast has developed one of the strongest
    regional bass scenes in the country over the last decade.
    Imagine Music Festival in Atlanta is the anchor event,
    with a lineup that leans heavily toward dubstep and riddim
    with melodic and future bass support.
    Ultra Miami covers the electronic spectrum more broadly
    but has strong bass bookings in its Resistance and Live stages.
    EDC Orlando in November is more accessible
    than Las Vegas for Southeast attendees
    and covers every bass subgenre.</p>

    <p><strong>Best for:</strong> Dubstep, Riddim, Bass House</p>
    <p><strong>Go to:</strong> Imagine Music Festival (Atlanta, September),
    Ultra Miami (March), EDC Orlando (November)</p>

    <h3>Midwest (Chicago, Detroit, Columbus, Minneapolis)</h3>
    <p>Lost Lands in Thornville Ohio is the most important bass music festival
    in the Midwest and arguably in the country for pure bass programming.
    Excision's annual event runs for three days with a lineup
    that covers every corner of bass music from dubstep to riddim
    to experimental.
    The production is exceptional and the crowd
    is among the most knowledgeable bass audiences anywhere.
    Bonnaroo in Tennessee (taking 2027 off, back in 2028) covers melodic bass and future bass well
    and is within reach for the southern Midwest.</p>

    <p><strong>Best for:</strong> Dubstep, Riddim, Melodic Bass, Experimental</p>
    <p><strong>Go to:</strong> Lost Lands (Ohio, October), Bonnaroo (Tennessee, June)</p>

    <h3>West Coast (Los Angeles, San Francisco, Seattle, Portland)</h3>
    <p>The West Coast has the most developed bass scene outside of the UK.
    Hard Summer in Los Angeles covers bass house, dubstep,
    and melodic bass with one of the strongest annual lineups in the country.
    Bass Canyon in Quincy Washington is a dedicated bass festival
    run by Excision and stays closer to heavy dubstep and riddim territory.
    Nocturnal Wonderland in San Bernardino is one of the
    longest-running events in American rave history
    and consistently books strong bass acts across subgenres.
    The West Coast also has the most developed DnB club scene in the US,
    particularly in San Francisco and Seattle.</p>

    <p><strong>Best for:</strong> Every subgenre, strongest regional scene</p>
    <p><strong>Go to:</strong> Hard Summer (LA, August),
    Bass Canyon (Washington, August),
    Nocturnal Wonderland (San Bernardino, September)</p>

    <h3>Texas and Southwest (Houston, Dallas, Austin, Phoenix)</h3>
    <p>Ubbi Dubbi in Fort Worth is the festival to circle
    for the Texas region. The 2027 edition runs April 23 and 24
    at Panther Island Pavilion, with a lineup that includes bass acts
    such as Sullivan King, NGHTMRE, Adventure Club, and Flux Pavilion alongside ILLENIUM.
    Austin's club scene covers melodic bass and future bass well year-round.
    Phoenix has a growing scene with regular bass bookings
    in club venues that often bring touring artists
    who are traveling between LA and Texas dates.</p>

    <p><strong>Best for:</strong> Dubstep, Bass House</p>
    <p><strong>Go to:</strong> Ubbi Dubbi (Fort Worth, April)</p>

    <h2 id="find-your-sound">How to Figure Out What You Actually Like</h2>
    <p>The fastest way to understand the distinctions between subgenres
    is not to read about them but to listen back to back.
    Put on an Excision set, then a Seven Lions set,
    then a Rezz set, then a Valentino Khan set.
    The differences are immediately audible
    in a way that no amount of description fully captures.</p>

    <p>Most subgenre communities have dedicated subreddits,
    Discord servers, and playlist curators.
    The bass music world is generally welcoming to new listeners
    who are genuinely curious,
    and most veteran fans are happy to make recommendations
    if you tell them what you already know you like.</p>

    <p>Start with one artist. Follow them to the acts they collaborate with.
    Follow those acts to the labels they release on.
    Follow those labels to the other artists they sign.
    In three or four steps you will have a map of
    an entire corner of the bass world,
    built from your own taste rather than someone else's.</p>

    <p style="margin-top:32px;padding:20px;
      background:rgba(0,229,255,0.06);
      border-left:3px solid #00e5ff;
      line-height:1.8;">
      Find every bass music festival in one place on the
      <a href="/calendar" style="color:var(--cyan);">
        PLURGASM festival calendar
      </a>.
      Use the genre filter to show only Bass, Dubstep,
      or Riddim events and find something near you.
    </p>
  `
  },

  {
    id: 'post-008',
    title: 'The History of PLUR: Where It Actually Came From',
    slug: 'history-of-plur',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-05-30',
    category: 'culture',
    coverImage: '/images/blog/post-008.webp',
    excerpt: 'Peace, Love, Unity, Respect. Four words that became the backbone of an entire culture. But where did PLUR actually come from, who coined it, and how did it travel from illegal New York warehouse parties to becoming the defining philosophy of global rave culture?',
    published: true,
    featured: false,
    body: `
    <p>Walk into any rave today and PLUR is everywhere. It is on kandi bracelets.
    It is in the handshake people do when they trade them. It is in how someone
    turns around to apologize when they bump into you, or the way a stranger
    presses a cold water bottle into your hand when you look overheated.
    PLUR is a word but it is also a behavior, a code, a way of being in a
    room full of people you have never met.</p>

    <p>Most people in the scene know what PLUR stands for.
    Fewer know where it actually came from.
    The full story is messier and more interesting than the version
    that usually gets told.</p>

    <img src="https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80"
      alt="Crowd at underground music event"
      style="width:100%;height:300px;object-fit:cover;margin:24px 0;">

    <h2>New York City, Late 1980s</h2>

    <p>To understand PLUR you have to understand what raving was before it
    had a name, a brand, or a $400 ticket price.
    The American rave scene grew out of two things happening at the same time:
    the explosion of house music coming out of Chicago and Detroit in the mid-80s,
    and a generation of young people in New York City who needed somewhere to go.</p>

    <p>The parties were not legal. They were in warehouses, in tunnels,
    in empty lots in parts of the city that nobody was paying attention to.
    The flyers were photocopied and handed out in person.
    You found out about a party through someone who already knew,
    and that social trust mattered because the whole thing could
    get shut down at any moment.</p>

    <p>In that environment, the culture that developed around the music was
    not accidental. When you are in an illegal space with strangers at 3am,
    the social contract has to be explicit.
    You look out for each other. You do not bring drama.
    You treat the space like it belongs to everyone,
    because for one night it does.</p>

    <p>Walk into any show and you'll see it: four letters on a sign, a bracelet, a tattoo, a chant. P-L-U-R: Peace, Love, Unity, Respect, the closest thing rave culture has to a creed. But ask where it came from and you'll usually get a legend. The real story is messier, older, and honestly more beautiful, because no single person invented it. A whole community did.</p>
    <h3>The legend</h3>
    <p>The version most people know credits Frankie Bones, the Brooklyn DJ widely called the founding father of American raves through his early-'90s Storm Rave parties. As the story goes (told and retold on NE-RAVES, the University of Maryland mailing list where a lot of East Coast rave culture lived online), Bones finished a blistering set, stepped up, and explained what the scene was really about: peace, love, unity, and respect. The whole warehouse threw their hands in the air as one. It's a great story. It's also, according to someone who was in those rooms, not quite what happened.</p>
    <h3>The correction</h3>
    <p>In 1996, a DJ named Laura LaGassa posted her own account to that same list, and she'd been at nearly every Storm Rave. Her version pulls the credit apart and spreads it around. "Peace, love, unity" was already common slang in the New York scene by 1992. The missing piece was respect, and it came from elsewhere: a booklet called <em>Cybertribe Rising</em> by Geoff White, which laid out the "four pillars of the house community" and placed respect alongside the other three. The idea traveled east when San Francisco's Brian Behlendorf brought the literature to the coast.</p>
    <p>Then came the moment that actually mattered. At a renegade party in the RFK Stadium parking lot in Washington DC in June 1993, Laura was talking about the spirit of raving and said "peace, love, unity," and Brian immediately added the line that completed it: <em>and don't forget Respect</em>. That stuck with her. She wrote an essay tying all four words together and posted it to NE-RAVES. It didn't have a name yet. Shortly after, another list member, Rishad Quazi, signed off an email with the acronym <strong>PLUR</strong>, and it spread fast and never left.</p>
    <h3>So what about Frankie Bones?</h3>
    <p>Laura doesn't erase him. He was a real catalyst and a genuine figurehead for the whole movement. But the speeches she actually witnessed tended to land on "peace, love and unity" without the fourth word. Her favorite Frankie moment wasn't even a sermon: a fight broke out at a party, and he leapt onto the turntables and threatened to break some faces if the crowd didn't show a little peace, love, and unity, right then. Pure Brooklyn.</p>
    <h3>Why the messy version is the right one</h3>
    <p>Put it together and PLUR has no single author. It's a booklet from one coast, a phrase from another, one person who added the fourth word, one who wrote it down, and one who turned it into four letters that fit in an email signature. Which is about the most PLUR origin story imaginable: a bunch of strangers, connected by a scene, each adding a piece. As they used to say on those old mailing lists: we are all connected.</p>
    <h3>The four words, then and now</h3>
    <p><strong>Peace</strong>: with the room, and with yourself. <strong>Love</strong>: for friends, for strangers, for the version of you that showed up tonight. <strong>Unity</strong>: the thing that takes over when the bass drops and everybody, regardless of who they are, is in it together. <strong>Respect</strong>: for other people, for the music, and for your own body and limits. Thirty years on, ravers still argue about who said it first. Almost nobody argues about what it means.</p>

    <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80"
      alt="DJ performing at underground event"
      style="width:100%;height:280px;object-fit:cover;margin:24px 0;">

    <h2>The Kandi Handshake</h2>

    <p>At some point in the early 90s New York scene,
    someone started making bracelets out of plastic beads and trading them.
    The beads were cheap. The elastic was cheap.
    The making of them was meditative,
    something to do with your hands during the long weeks between parties.
    The trading of them became a ritual.</p>

    <img src="/images/plur/plur-handshake.webp" alt="The PLUR handshake: Peace, Love, Unity and Respect hand gestures showing how to trade kandi" style="width:100%;max-width:100%;margin:24px 0;" />

    <p>The PLUR handshake formalized that ritual.
    Four gestures, one for each letter.
    Press palms together for Peace.
    Lace fingers together for Love.
    Join thumbs for Unity.
    Slide the bracelet from your wrist to theirs for Respect.</p>

    <p>What made the handshake significant was not the steps themselves
    but what the steps required.
    You had to slow down.
    You had to make eye contact.
    You had to be present with another person,
    in a genuine physical exchange,
    for long enough to feel it.</p>

    <p>In a room where hundreds of people were moving to the same music,
    the handshake was the moment of actual connection.
    The bracelet you left with was proof of it.</p>

    <img src="https://images.unsplash.com/photo-1598387993441-a364f854cfba?w=800&q=80"
      alt="Kandi bracelets and festival accessories"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2>How PLUR Spread</h2>

    <p>Through the early and mid 90s the rave scene expanded rapidly
    out of New York into other American cities.
    Chicago, Los Angeles, San Francisco, Miami.
    Each city developed its own character but the
    core cultural values traveled with the music.</p>

    <p>The internet accelerated this.
    Early rave forums and mailing lists in the mid-90s
    carried PLUR discussions across cities and later across countries.
    People who had never been to a New York party understood what
    it meant because someone had taken the time to write it down and share it.</p>

    <p>By the late 90s PLUR had become the de facto philosophy of rave culture worldwide.
    It showed up on flyers, on merchandise, in DJ dedications.
    It became so widespread that it also became,
    in some corners of the scene, shorthand for naivety.
    People who took it too seriously were mocked.
    PLUR was for kids who didn't know better.</p>

    <p>That tension has never fully resolved.
    It is still there today every time someone rolls their eyes at a kandi trade
    and every time a stranger in a crowd quietly makes space
    without being asked.</p>

    <h2>The Commercial Era</h2>

    <p>When EDM exploded into mainstream American culture in the early 2010s,
    PLUR came with it.
    Suddenly it was on Urban Outfitters shirts.
    On jewelry in mall stores.
    On social media captions from people who had never been to a party
    that wasn't held in an amphitheater.</p>

    <p>The scene veterans mostly hated this.
    PLUR had been theirs. A code from the underground.
    Watching it appear on a chain store rack felt like theft.</p>

    <p>The critique was real but it missed something.
    Every generation of ravers had to discover PLUR for the first time.
    The kids buying the shirts were the same kids who would eventually
    show up to their first festival, trade their first kandi,
    and understand in their chest what the words actually meant.
    Commodification is ugly but it is also how subcultures reproduce themselves.
    The thing spreads further than it ever would have in the warehouse.</p>

    <h2>PLUR in 2026</h2>

    <p>The rave landscape today looks almost nothing like a Brooklyn warehouse in 1990.
    EDC Las Vegas draws 500,000 people.
    Festival tickets cost as much as rent.
    The artists headline arenas between their festival sets.
    The money involved would have been inconceivable
    to the people who coined the phrase.</p>

    <p>And yet PLUR is still there.
    You can feel it in the moments that matter.
    When someone passes you a water bottle without you asking.
    When the crowd parts for a flow artist and closes again gently around them.
    When a stranger sits with someone who is having a hard time
    instead of stepping over them and walking on.</p>

    <p>Some crews make that second kind of moment their whole mission.
    <a href="https://plurderapolis.org" target="_blank" rel="noopener">PLURderapolis</a>
    describes itself as a Minnesota harm reduction crew, run by ravers for ravers,
    sharing harm reduction resources, education, and support
    with the state's electronic music community.</p>

    <p>Those moments do not happen because of a shirt or a bracelet or a phrase.
    They happen because someone in the room chose to act that way,
    and someone else saw it and did the same,
    and it accumulated into a culture that is still recognizable
    thirty-five years after someone stopped the music in Brooklyn
    and said something that needed to be said.</p>

    <p>That is what PLUR actually is.
    Not a slogan. A decision. Made over and over again,
    by different people, in different rooms,
    every night the music plays.</p>

    <p style="margin-top:32px;padding:20px;
      background:rgba(182,77,255,0.06);
      border-left:3px solid #b64dff;
      line-height:1.8;">
      New to rave culture? Read our
      <a href="/posts/post-003/"
        style="color:var(--cyan);">
        PLUR 101 beginner guide
      </a>
      and visit the
      <a href="/safety"
        style="color:var(--cyan);">
        Safety and PLUR page
      </a>
      for everything you need to know before your first festival.
    </p>
  `
  },

  {
    id: 'post-001',
    title: 'Project GLOW Guide: 2027 Rules and 2026 Lineup Recap',
    slug: 'project-glow-2026-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-05-15',
    category: 'festival-news',
    coverImage: '/images/blog/post-001.webp',
    excerpt: 'Project GLOW returns to RFK Festival Grounds June 5-6, 2027. Current bag and water rules, 2027 ticket prices, how to get there, and a recap of the 2026 lineup by stage.',
    published: true,
    featured: true,
    body: `
      <p><em>Updated November 30, 2026.</em></p>

      <p>Project GLOW returns to Washington DC on <strong>June 5–6, 2027</strong> at RFK Festival Grounds. The 2027 lineup has not been announced yet. The fifth edition ran May 30–31, 2026, and you will find that lineup recapped below, along with the current entry rules and ticket prices.</p>

      <p>Born from <strong>Club GLOW</strong>, one of the longest-running electronic music promoters on the East Coast, <a href="/festivals/project-glow">Project GLOW</a> has grown from a local DC staple into one of the most respected regional festivals in the country. Here is everything you need to know before you go.</p>

      <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80" alt="Festival crowd under lights" style="width:100%;height:300px;object-fit:cover;margin:24px 0;">

      <h2>The 2026 Lineup</h2>

      <h3>🌐 Eternal Stage</h3>
      <p><strong>Eric Prydz</strong> closed out Saturday, on a bill that also included Disco Lines, Sara Landry, DJ Mandy, Lilly Palmer, and Kream.</p>
      <p>Sunday brought a DJ set from <strong>Porter Robinson</strong>, <strong>Excision B2B Sullivan King</strong>, and a sunset set from Gryffin. Alleycvt, Ninajirachi, YDG, and Probcause were also on the bill.</p>

      <h3>🔊 Pulse Stage</h3>
      <p>Saturday featured <strong>Zeds Dead</strong>, G Jones B2B Eprom, Wooli, Dimension, and Ray Volpe. <strong>Mau P</strong> closed the stage on Sunday.</p>

      <h3>🌿 Secret Garden</h3>
      <p>The underground stage is the hidden gem of Project GLOW. <strong>Nicole Moudaber B2B Chasewest</strong> played Saturday. Sunday brought Spencer Brown B2B Qrion, Cosmic Gate, Eli & Fur, and Cassian.</p>

      <img src="https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80" alt="Concert stage lights" style="width:100%;height:280px;object-fit:cover;margin:24px 0;">

      <h2>Getting There</h2>
      <p>RFK Festival Grounds sits just off the <strong>Stadium-Armory Metro stop</strong> on the Orange, Blue, and Silver lines. If you are coming from anywhere in the DC/Maryland/Virginia area, metro is genuinely your best option. Parking is available but limited and expensive, so budget an extra 30 minutes if you drive.</p>
      <p>All rideshare pickups and drop-offs go through the designated Rideshare area, which stays open for up to an hour after the show ends. Uber and Lyft surge hard after the show ends, so consider splitting with your group.</p>

      <h2>Entry Rules</h2>
      <ul style="margin:16px 0 16px 20px;line-height:2;">
        <li>Event hours are 1PM to 11PM daily</li>
        <li>18+ to enter and 21+ for alcohol, with a valid photo ID</li>
        <li>No re-entry and no camping</li>
        <li>The festival is cashless. Cash can be exchanged on site for a prepaid card</li>
      </ul>
      <p>These rules come from the official <a href="https://projectglowfest.com/guide/hours-and-info/" target="_blank" rel="noopener noreferrer">hours and info page</a>, checked November 30, 2026. Read it again before you pack.</p>

      <h2>What to Bring</h2>
      <ul style="margin:16px 0 16px 20px;line-height:2;">
        <li>A clear bag no larger than 12" x 6" x 12"</li>
        <li>Or a small clutch no larger than 6" x 9", clear or not</li>
        <li>A hydration pack, clear or not, with no more than two main compartments and one smaller one (empty at entry)</li>
        <li>An empty reusable water bottle (free refill stations are throughout the venue)</li>
        <li>Earplugs (seriously, your ears will thank you)</li>
        <li>Sunscreen (no aerosol)</li>
        <li>Kandi and flow toys (no sharp edges)</li>
        <li>Phone charger / portable battery</li>
        <li>A credit or debit card, or Apple Pay, Samsung Pay, or Android Pay</li>
      </ul>

      <h2>What NOT to Bring</h2>
      <ul style="margin:16px 0 16px 20px;line-height:2;">
        <li>Ordinary backpacks or any other bag outside the rules above</li>
        <li>Outside food or drinks, including alcohol</li>
        <li>Professional cameras with detachable lenses</li>
        <li>Drones and laser pointers</li>
        <li>Large umbrellas, chairs, blankets, or tents</li>
        <li>Aerosols, glass, cans, and coolers</li>
      </ul>

      <h2>Harm Reduction</h2>
      <p><strong>DanceSafe will be on-site both days.</strong> Free water stations are located throughout the venue. Medical tents with trained staff are clearly marked on the festival map. Cool-down zones are available if you need to step away from the crowd.</p>
      <p>Project GLOW has a Good Samaritan policy: if someone needs help, seek it. You will not get in trouble for doing the right thing.</p>

      <h2>Tickets</h2>
      <p>As of November 30, 2026, 2027 two-day GA passes are listed at <strong>$139.99 all-in</strong>. GA+ ($179.99) includes expedited entry and premium air-conditioned restroom trailers. VIP is $279.99. A $20 deposit option is listed, and passes are sold through Front Gate Tickets. Buy through the <a href="https://projectglowfest.com/tickets/" target="_blank" rel="noopener noreferrer">official site</a>, never from third-party resellers or Facebook groups.</p>

      <p style="margin-top:32px;padding:20px;background:rgba(0,229,255,0.06);border-left:3px solid #00e5ff;"><strong>Bottom line:</strong> Project GLOW is one of the best-run festivals on the East Coast. The stages are close together, the crowd is welcoming, and the production punches above its weight. If you are within driving distance of DC, go.</p>
    `
  },

  {
    id: 'post-002',
    title: 'EDC Las Vegas 2026: What to Expect at the 30th Anniversary',
    slug: 'edc-las-vegas-2026-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-05-01',
    category: 'festival-news',
    coverImage: '/images/blog/post-002.webp',
    excerpt: 'EDC turns 30 in 2026 and it\'s shaping up to be the biggest edition ever. 9 stages, 200+ artists, 500,000 headliners under the electric sky of Las Vegas. Here\'s what you need to know.',
    published: true,
    featured: false,
    body: `
      <p>Electric Daisy Carnival turns <strong>30 years old in 2026</strong>, and Insomniac is pulling out everything for the anniversary. <a href="/festivals/edc-las-vegas">EDC Las Vegas</a> runs <strong>May 15–17</strong> at the Las Vegas Motor Speedway, and if you have ever considered going, this is the year.</p>

      <p>EDC is not just a festival. It is the single largest electronic music event in North America, and arguably the most important. Three nights. Nine stages. 200+ artists. 500,000 headliners from around the world, all under what Insomniac calls "the electric sky."</p>

      <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80" alt="Massive festival crowd at night" style="width:100%;height:300px;object-fit:cover;margin:24px 0;">

      <h2>The Stages</h2>
      <p>EDC's stage lineup is unlike anything else in festival production:</p>
      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>kineticFIELD</strong>: the iconic mainstage. The centerpiece of the entire festival. Production that takes a full year to build.</li>
        <li><strong>cosmicMEADOW</strong>: the second mainstage. Typically progressive house and techno.</li>
        <li><strong>circuitGROUNDS</strong>: bass and hard dance. One of the loudest stages on the property.</li>
        <li><strong>neonGARDEN</strong>: the underground techno stage. Dark, sweaty, and relentless.</li>
        <li><strong>wasteLAND</strong>: the experimental and hard techno stage. Industrial and raw.</li>
        <li><strong>basspod</strong>: dubstep, riddim, and bass music</li>
        <li><strong>quantumVALLEY</strong>: trance and progressive</li>
        <li><strong>stereoBLOOM</strong>: house and disco</li>
        <li><strong>pixel forest</strong>: art installation with live music</li>
      </ul>

      <h2>Confirmed Headliners</h2>
      <p>The 30th anniversary lineup features Martin Garrix, Tiësto, Alesso, Excision, Seven Lions, Fisher, Eric Prydz, and Subtronics, with more names being announced in waves. Full lineup drops typically happen 2–3 months before the event on the official EDC website.</p>

      <img src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80" alt="DJ on stage" style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

      <h2>Surviving EDC: The Practical Guide</h2>
      <p>EDC is a 3-night outdoor desert festival. It runs from roughly <strong>7PM to 5AM</strong> each night. The Las Vegas desert can be cold at night even in May. Temperatures drop significantly after midnight. Here is what veteran headliners recommend:</p>

      <h3>Sleep and Recovery</h3>
      <p>You will not sleep much. Plan for it. Book your hotel with blackout curtains and try to get 6+ hours during the day before each night. Most experienced EDC attendees stay at hotels directly on the Las Vegas Strip and use the official shuttle service to the speedway, which is strongly recommended over driving or rideshare.</p>

      <h3>Hydration and Heat</h3>
      <p>Hydration packs (up to 70oz) are allowed and highly recommended. The Speedway is massive. You will walk miles each night. Bring electrolyte packets. Water refill stations are throughout the venue and free. Do not drink alcohol without matching it with water.</p>

      <h3>What to Wear</h3>
      <p>Layers. Desert nights go from warm to cold fast. A pashmina or light jacket is essential. Comfortable shoes you can stand and dance in for 8+ hours. Bring earplugs. At EDC this is non-negotiable: the stages are loud.</p>

      <h2>Tickets and Cost</h2>
      <p>GA 3-day passes start around <strong>$459 all-in</strong> with layaway available through Front Gate Tickets. GA+ and VIP options exist at higher price points. Hotel packages are available through Insomniac's official travel partners and sell out fast, so book early if you want on-site convenience.</p>

      <p style="margin-top:32px;padding:20px;background:rgba(182,77,255,0.06);border-left:3px solid #b64dff;"><strong>30 years is a milestone.</strong> EDC 2026 will be remembered. If there is one festival to splurge on this decade, this is it.</p>
    `
  },

  {
    id: 'post-003',
    shareImage: '/images/og/post-003.webp',
    es: {
      title: 'PLUR 101: Guía para principiantes de la cultura rave',
      excerpt: '¿Nuevo en los raves? Todo lo que necesitas saber sobre la cultura, la etiqueta, el intercambio de kandi y por qué PLUR no es solo un eslogan: es cómo nos cuidamos de verdad en la pista de baile.',
      body: `
      <p>Todos empezamos en algún lado. Quizás un amigo te invitó a tu primer festival y no tenías idea de qué esperar. Quizás llevas tiempo con curiosidad por la cultura rave y por fin decidiste lanzarte. Sea como sea, bienvenido. Estás en el lugar correcto.</p>

      <p>Esta guía cubre todo lo que necesitas saber para tu primer rave: qué significa realmente PLUR, cómo funciona el intercambio de kandi, la etiqueta en la pista de baile y cómo pasarla increíble y de forma segura.</p>

      <h2>¿Qué es PLUR?</h2>
      <p>PLUR son las siglas en inglés de <strong>Peace, Love, Unity, Respect</strong>: paz, amor, unidad y respeto. Nació a principios de los 90 en la escena rave de Nueva York como saludo y como filosofía, y se convirtió en la base de la cultura rave en todo el mundo por una razón.</p>

      <p>PLUR no es solo un eslogan. Es cómo funciona la comunidad rave en su mejor versión:</p>

      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Paz (Peace)</strong>: sin juicios, sin exclusión, sin ego. La pista de baile es una zona libre de juicios. No importa qué traes puesto, qué música te gusta ni cuánto tiempo llevas yendo a raves.</li>
        <li><strong>Amor (Love)</strong>: amor incondicional hacia desconocidos. El tipo de amor que hace que alguien te pase agua cuando te ve acalorado, o que se acerque a ver cómo estás si te ve solo afuera de una carpa.</li>
        <li><strong>Unidad (Unity)</strong>: una sola multitud, una sola energía. Todos los orígenes, todos los gustos musicales, todos los cuerpos. La pista de baile borra todo eso.</li>
        <li><strong>Respeto (Respect)</strong>: por el espacio personal, por el consentimiento, por la música y por los demás. Respetar significa cuidar a la gente que tienes alrededor.</li>
      </ul>

      <h2>Kandi: qué es y cómo funciona el intercambio</h2>
      <p>Las kandi son las pulseras de cuentas de colores que verás a los ravers usar apiladas a lo largo del brazo. Cada una la hizo alguien a mano, la usó y la intercambió. Cada pieza tiene una historia.</p>

      <p>Intercambiar kandi es uno de los rituales más queridos de la cultura rave. Se hace con el <strong>saludo PLUR</strong>, un gesto de cuatro pasos que representa cada letra:</p>

      <ol style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Paz</strong>: junten las palmas abiertas (como un namasté)</li>
        <li><strong>Amor</strong>: entrelacen los dedos</li>
        <li><strong>Unidad</strong>: enganchen los pulgares, sin soltar las manos</li>
        <li><strong>Respeto</strong>: desliza la pulsera kandi de tu muñeca a la suya</li>
      </ol>

      <p>Algunas reglas de etiqueta: siempre pregunta antes de empezar. Acepta el intercambio con gusto aunque la pulsera no sea de tu estilo, porque lo que importa es la conexión, no la pulsera. Nunca exijas kandi ni intercambies con alguien que se vea incómodo. Siempre puedes decir que no con amabilidad.</p>

      <h2>Cómo hacer el saludo PLUR</h2>
      <p>Si alguna vez viste a dos ravers juntar las manos e intercambiar pulseras, viste el saludo PLUR, el pequeño ritual detrás del intercambio de <em>kandi</em> (las pulseras de cuentas que verás en cualquier show). Representa las cuatro palabras sobre las que se construye toda la escena: paz, amor, unidad y respeto. Así se hace.</p>
      <img src="/images/plur/plur-handshake.webp" alt="El saludo PLUR: los gestos de paz, amor, unidad y respeto para intercambiar kandi" style="width:100%;max-width:100%;margin:24px 0;" />
      <ol style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Paz</strong>: cada uno hace la señal de paz y junta sus dos dedos con los de la otra persona.</li>
        <li><strong>Amor</strong>: cada uno forma medio corazón con la mano y los unen en uno solo.</li>
        <li><strong>Unidad</strong>: junten las palmas abiertas, con las manos encontrándose en el medio.</li>
        <li><strong>Respeto</strong>: entrelacen los dedos y luego desliza una pulsera kandi de tu muñeca a la suya.</li>
      </ol>
      <p>Eso es todo. La pulsera que pasas es suya para siempre, un pedacito de la noche que dice que te alegra que esté ahí. No lo pienses demasiado: el primer intercambio de todos es un poco torpe, y esa es la mitad de la diversión.</p>

      <h2>Etiqueta en la pista de baile</h2>
      <p>La etiqueta rave es casi puro sentido común, pero esto es lo que importa:</p>

      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Cuida tu espacio.</strong> Los festivales se llenan. Ten en cuenta a la gente a tu alrededor, sobre todo cerca del frente de los escenarios.</li>
        <li><strong>Pregunta antes de tocar.</strong> El consentimiento no se negocia. Siempre pregunta antes de abrazar, bailar con alguien o tocar a cualquier persona.</li>
        <li><strong>Pregunta cómo están los demás.</strong> Si alguien se ve mal, acércate. Si necesita ayuda, busca a un paramédico. Para eso están.</li>
        <li><strong>No empujes para llegar al frente.</strong> La gente que llegó temprano se ganó su lugar.</li>
        <li><strong>Deja espacio para los flow artists.</strong> Si alguien está girando o haciendo flow arts, dale espacio. Es hermoso de ver y peligroso de interrumpir.</li>
      </ul>

      <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80" alt="Multitud bailando en un festival" style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

      <h2>Seguridad básica para tu primer rave</h2>
      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li>Dile a alguien a dónde vas y a qué hora piensas volver</li>
        <li>Ve con al menos una persona de confianza</li>
        <li>Acuerden un punto de encuentro antes de entrar, porque los celulares se descargan y las multitudes separan a los grupos</li>
        <li>Toma agua. Más o menos 500 ml por hora si estás bailando</li>
        <li>Lleva tapones para los oídos. La música está fuerte y el daño auditivo es permanente</li>
        <li>Ubica la carpa médica en cuanto llegues</li>
        <li>DanceSafe está en la mayoría de los festivales grandes. Búscalos para información de reducción de daños</li>
      </ul>

      <h2>Qué ponerte</h2>
      <p>La moda rave es expresiva y de verdad no hay reglas, pero en la práctica: usa zapatos con los que puedas estar de pie por horas, lleva una capa extra si el evento es al aire libre y, si vas a estar entre la multitud, ponte algo con lo que te muevas cómodo.</p>

      <p>Las kandi, los accesorios LED y los flow toys son bienvenidos en la mayoría de los festivales. Revisa las reglas del evento sobre lo que está permitido antes de ir.</p>

      <p style="margin-top:32px;padding:20px;background:rgba(61,255,133,0.06);border-left:3px solid #3dff85;"><strong>Lo más importante:</strong> llega con la mente abierta y respeto real por la gente a tu alrededor. La comunidad rave es una de las más acogedoras del mundo cuando PLUR se practica de verdad. Nos alegra que estés aquí.</p>
`
    },
    title: 'PLUR 101: A Beginner\'s Guide to Rave Culture',
    slug: 'plur-101-beginners-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-04-20',
    category: 'culture',
    coverImage: 'images/plur/plur-101-cover.svg',
    excerpt: 'New to raving? Here\'s everything you need to know about the culture, etiquette, kandi trading, and why PLUR isn\'t just a slogan: it\'s how we actually look out for each other on the dancefloor.',
    published: true,
    featured: false,
    body: `
      <p>Everyone starts somewhere. Maybe a friend invited you to your first festival and you had no idea what to expect. Maybe you have been curious about rave culture for a while and finally decided to dive in. Either way, welcome. You are in the right place.</p>

      <p>This guide covers everything a first-time raver needs to know: what PLUR actually means, how kandi trading works, dancefloor etiquette, and how to have a safe and genuinely amazing time.</p>

      <h2>What is PLUR?</h2>
      <p>PLUR stands for <strong>Peace, Love, Unity, Respect</strong>. It started in the early 90s New York rave scene as both a greeting and a philosophy, and it became the backbone of global rave culture for a reason.</p>

      <p>PLUR is not just a slogan. It is how the rave community actually operates at its best:</p>

      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Peace</strong>: no judgment, no gatekeeping, no ego. The dancefloor is a judgment-free zone. It doesn\'t matter what you\'re wearing, what music you like, or how long you\'ve been going to raves.</li>
        <li><strong>Love</strong>: unconditional love for strangers. The kind that makes someone hand you water when you look overheated, or check on you if you\'re sitting alone outside a tent.</li>
        <li><strong>Unity</strong>: one crowd, one energy. Every background, every genre preference, every body. The dancefloor erases all of it.</li>
        <li><strong>Respect</strong>: for personal space, for consent, for the music, and for each other. Respect means looking out for people around you.</li>
      </ul>

      <h2>Kandi: What It Is and How Trading Works</h2>
      <p>Kandi are the colorful beaded bracelets you will see ravers wearing stacked up their arms. Each one was handmade by someone, worn, and traded. Every piece has a story.</p>

      <p>Trading kandi is one of the most beloved rituals in rave culture. It happens through the <strong>PLUR handshake</strong>, a four-step gesture that physically represents each letter:</p>

      <ol style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Peace</strong>: press your flat palms together (like a namaste)</li>
        <li><strong>Love</strong>: interlock your fingers together</li>
        <li><strong>Unity</strong>: hook your thumbs together, hands still joined</li>
        <li><strong>Respect</strong>: slide the kandi bracelet from your wrist to theirs</li>
      </ol>

      <p>A few etiquette rules: always ask before initiating. Accept a trade graciously even if the piece isn\'t your style, because it\'s about the connection, not the bracelet. Never demand kandi or trade with someone who seems uncomfortable. You can always politely decline.</p>

      <h2>How to Do the PLUR Handshake</h2>
      <p>If you\'ve ever watched two ravers press their hands together and swap bracelets, you\'ve seen the PLUR handshake, the little ritual behind trading <em>kandi</em> (the beaded bracelets you\'ll see all over any show). It spells out the four words the whole scene is built on: Peace, Love, Unity, Respect. Here\'s how it goes.</p>
      <img src="/images/plur/plur-handshake.webp" alt="The PLUR handshake: Peace, Love, Unity and Respect hand gestures showing how to trade kandi" style="width:100%;max-width:100%;margin:24px 0;" />
      <ol style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Peace</strong>: You each make a peace sign and touch your two fingers to theirs.</li>
        <li><strong>Love</strong>: You each form half a heart with your hand and bring them together into one.</li>
        <li><strong>Unity</strong>: Press your palms flat together, hands meeting in the middle.</li>
        <li><strong>Respect</strong>: Interlock your fingers, then slide a kandi bracelet off your wrist and onto theirs.</li>
      </ol>
      <p>That\'s it. The bracelet you pass along is theirs to keep, a small piece of the night that says you\'re glad they\'re here. Don\'t overthink it; everyone\'s first trade is a little awkward, and that\'s half the fun.</p>

      <h2>Dancefloor Etiquette</h2>
      <p>Rave etiquette is mostly common sense, but here are the things that matter:</p>

      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Watch your space.</strong> Festivals are crowded. Be aware of the people around you, especially near the front of stages.</li>
        <li><strong>Ask before touching.</strong> Consent is non-negotiable. Always ask before hugging, dancing with, or touching anyone.</li>
        <li><strong>Check on people.</strong> If someone looks unwell, check on them. If they need help, find a medic. That is what they are there for.</li>
        <li><strong>Don\'t push to the front.</strong> The people who got there early earned their spot.</li>
        <li><strong>Leave space for flow artists.</strong> If someone is spinning or doing flow arts, give them room. It is genuinely beautiful to watch and dangerous to interrupt.</li>
      </ul>

      <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80" alt="Festival crowd dancing" style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

      <h2>Safety Basics for Your First Rave</h2>
      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li>Tell someone where you\'re going and when you expect to be back</li>
        <li>Go with at least one person you trust</li>
        <li>Agree on a meeting spot before you go in, because phones die and crowds split groups</li>
        <li>Drink water. Roughly 500ml per hour if you\'re dancing</li>
        <li>Bring earplugs. The music is loud and hearing damage is permanent</li>
        <li>Know where the medical tent is when you first arrive</li>
        <li>DanceSafe is at most major festivals. Find them for harm reduction information</li>
      </ul>

      <h2>What to Wear</h2>
      <p>Rave fashion is expressive and there are truly no rules, but practically speaking: wear shoes you can stand in for hours, bring a layer if you\'re at an outdoor event, and if you\'re in a crowd, wear something you\'re comfortable moving in.</p>

      <p>Kandi, LED accessories, and flow toys are all welcome at most festivals. Check the specific event\'s rules on what\'s allowed before you go.</p>

      <p style="margin-top:32px;padding:20px;background:rgba(61,255,133,0.06);border-left:3px solid #3dff85;"><strong>The most important thing:</strong> show up with an open mind and genuine respect for the people around you. The rave community is one of the most welcoming on earth when PLUR is actually practiced. We are glad you\'re here.</p>
    `
  },

  {
    id: 'post-004',
    title: 'Electric Forest 2026: Why This is Unlike Any Other Festival',
    slug: 'electric-forest-2026-guide',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-04-10',
    category: 'festival-news',
    coverImage: '/images/blog/post-004.webp',
    excerpt: 'Electric Forest is not just a festival. It\'s a world built inside a Michigan pine forest. ILLENIUM, GRiZ, and Subtronics headline a 4-day experience that is genuinely unlike anything else.',
    published: true,
    featured: false,
    body: `
      <p>There is Electric Forest, and then there is every other festival. That sounds like hype, but ask anyone who has been and they will tell you the same thing. The forest changes people.</p>

      <p><a href="/festivals/electric-forest">Electric Forest</a> runs <strong>June 25–28, 2026</strong> at Double JJ Resort in Rothbury, Michigan. It is a 4-day camping festival built around and inside <strong>Sherwood Forest</strong>, a real pine forest that the production team spends an entire year transforming into something that defies description.</p>

      <img src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80" alt="Forest lights at night" style="width:100%;height:300px;object-fit:cover;margin:24px 0;">

      <h2>Sherwood Forest: The Heart of It All</h2>
      <p>Sherwood Forest is not a stage. It is a 24-hour art installation: a winding network of paths through the trees, each one lit differently, filled with art pieces, secret stages, performers, and moments that happen nowhere else on earth.</p>

      <p>You might turn a corner at 3AM and find a string quartet playing in a clearing. Or a fire performer. Or an entire crowd of people dancing to a DJ set underneath a canopy of lights strung through the trees. The forest runs all night and it is worth staying up for.</p>

      <h2>The 2026 Lineup</h2>
      <p>The headline acts for 2026 include <strong>ILLENIUM</strong>, <strong>GRiZ performing twice</strong> (a tradition at EF), and <strong>Subtronics</strong>. The booking that has everyone talking: <strong>Shaquille O\'Neal B2B T-Pain</strong> in a DJ set that will absolutely be unhinged in the best possible way.</p>

      <p>Electric Forest\'s strength is always the depth of the lineup, with bass music, jam bands, psychedelic electronic, house, and experimental acts filling 4 days across multiple stages. There is always something happening worth seeing.</p>

      <h2>Camping is Part of the Experience</h2>
      <p>Electric Forest is a camping festival in the truest sense. <strong>On-site camping is strongly recommended</strong>: the experience of waking up in the forest, walking to stages, and spending 4 full days in this environment is fundamentally different from commuting in each day.</p>

      <p>General camping is included with GA Camping passes. Good Life (VIP) camping offers upgraded amenities. The campgrounds have showers, though lines get long, so shower at off-peak hours (early morning or late afternoon).</p>

      <img src="https://images.unsplash.com/photo-1478827387698-1527781a4887?w=800&q=80" alt="Camping at festival" style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

      <h2>Practical Tips from Veterans</h2>
      <ul style="margin:16px 0 16px 20px;line-height:2.2;">
        <li><strong>Bring a wagon.</strong> You will haul gear from your car to your campsite and a wagon makes it manageable. Many people rent them on-site.</li>
        <li><strong>Michigan weather is unpredictable.</strong> Pack a poncho and a layer. June can be beautiful and it can also rain hard for a full day.</li>
        <li><strong>Get lost in the forest.</strong> The scheduled FOMO is real but some of the best Electric Forest moments happen when you wander with no plan.</li>
        <li><strong>Bring lights for your campsite.</strong> String lights, LED stakes, anything to mark your tent so you can find it at 4AM.</li>
        <li><strong>The Good Life Lounge</strong> is worth it if you can afford it: AC, private bathrooms, and a shaded viewing area.</li>
      </ul>

      <h2>Tickets</h2>
      <p>GA Camping passes start around <strong>$399</strong>. Good Life (VIP) from $799. Day tickets are available at a lower price point if you cannot commit to all 4 days. Layaway is available. Electric Forest typically sells out well before the event, so do not wait.</p>

      <p style="margin-top:32px;padding:20px;background:rgba(61,255,133,0.06);border-left:3px solid #3dff85;"><strong>If you can only go to one new festival this year, make it Electric Forest.</strong> It is the kind of experience that becomes a reference point, before and after.</p>
    `
  },

  {
    id: 'post-006',
    title: 'The Coachella Effect: What Happens When the Mainstream Finds Our Festivals',
    seoTitle: 'The Coachella Effect: When the Mainstream Finds Raves',
    slug: 'coachella-effect-plur-culture',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-05-28',
    category: 'culture',
    coverImage: '/images/blog/post-006.webp',
    excerpt: 'Subtronics went viral on TikTok. Coachella booked Fisher. Bass music is everywhere. A new wave of fans is discovering our festivals, and some of them have never heard of PLUR. Here\'s what that means for the culture, and what we all have a responsibility to do about it.',
    published: true,
    featured: true,
    body: `
    <p>Something shifted in the last two years. Bass music started showing up in mainstream playlists. Subtronics went viral on TikTok. Coachella booked Fisher, then four Anyma sets. Your coworker who has never been to a festival suddenly bought EDC tickets. Your little brother discovered Excision through a YouTube algorithm rabbit hole.</p>

    <p>This is not a bad thing. Growth is how culture survives. But it comes with a tension that anyone who has been in the rave scene for more than a few years can feel in real time, especially at festivals like Project Glow, which used to be a tight-knit East Coast family event and now draws crowds that include people who have genuinely never heard the word PLUR.</p>

    <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80" alt="Festival crowd at night" style="width:100%;height:300px;object-fit:cover;margin:24px 0;border-radius:2px;">

    <h2>What the Coachella Effect Actually Is</h2>

    <p>Coachella has always been a mainstream festival with an electronic component. But in 2024 and 2025 something changed: the electronic acts stopped being a side attraction and started being the reason people went. The Sahara tent became the most talked-about stage. Artists like Subtronics, Anyma, and Dom Dolla were pulling crowds that rivaled the headliners.</p>

    <p>The result is a generation of fans who discovered electronic music through Coachella, through TikTok clips, through Spotify algorithmic playlists, and then bought tickets to underground and mid-sized festivals that were built on an entirely different set of values. They came for the music. They had no idea the music came with a culture.</p>

    <p>That is not their fault. Nobody told them. And that is partly our fault as a community.</p>

    <h2>What You Actually Notice in the Crowds</h2>

    <p>If you have been to Project Glow, Movement, or any regional festival in the last two years, you have probably felt it. The pushing at the rail. The phones held up blocking everyone behind them for forty-five minutes. The group that bulldozes through a crowd mid-set like they are walking through a shopping mall. The person who steps on your feet and does not turn around.</p>

    <p>None of these people are villains. Most of them just do not know. They went to Coachella where the crowd behavior is different, or they went to a stadium show, and they carried those habits with them into spaces that operate on different rules. Rules that were never written down anywhere, because for a long time, everyone in the room already knew them.</p>

    <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80" alt="Crowd at electronic music festival" style="width:100%;height:280px;object-fit:cover;margin:24px 0;border-radius:2px;">

    <h2>Why PLUR Is Not Just a Slogan</h2>

    <p>Peace, Love, Unity, Respect. It sounds like something you would print on a tote bag. But PLUR was never a marketing slogan. It was a code of conduct that developed organically in the early 90s New York rave scene because the people in those rooms needed one. Raves were illegal. The crowds were in basements and warehouses. Everyone was in an unfamiliar situation together, and the culture that emerged said: we look after each other here.</p>

    <p>That ethos is what makes a rave different from a concert. At a concert you go to be entertained. At a rave you are part of the experience. The energy of the crowd is the experience. When the person next to you is looking out for you, when a stranger hands you water, when someone apologizes for bumping into you and you end up talking for an hour. That is PLUR working. That is what people who discovered this culture through a TikTok clip do not know they are missing.</p>

    <p>And honestly? Once they experience it, most of them love it. The problem is someone has to introduce them to it.</p>

    <h2>The Unwritten Rules, Written Down</h2>

    <p>Consider this the handbook nobody gave you when you bought your first festival ticket.</p>

    <h3>Moving Through Crowds</h3>
    <p>When you need to move through a crowd during a set (and sometimes you do), you say excuse me before you move, not after. You touch people on the shoulder gently to signal you are coming through. You say thank you when they make space. If you accidentally step on someone or knock into them, you turn around, you make eye contact, and you apologize. This is not optional. This is the baseline.</p>

    <p>The crowd is not an obstacle between you and the rail. The crowd is people who got there first and have as much right to their space as you do to yours.</p>

    <h3>Phone Culture</h3>
    <p>Record the drop. Film the moment. Nobody is telling you to put your phone away forever. But holding your phone up for full sets, blocking the view of everyone behind you, is one of the most common complaints in the rave community right now and it comes almost entirely from the newer wave of festival attendees. Be present. Film thirty seconds. Put it down. The memory in your body is better than the video on your phone.</p>

    <h3>Flow Artists and Space</h3>
    <p>If someone is spinning poi, using a flowstar, or doing any kind of flow art near you, give them room. Do not crowd into their space out of curiosity. Watch from a respectful distance. Flow artists are part of the event. Some of them have practiced for years. Bumping into someone mid-flow with an expensive LED prop is not a small thing.</p>

    <h3>Looking Out</h3>
    <p>If someone near you looks unwell (too hot, too disoriented, too quiet), check on them. Ask if they are okay. If they are not, find medical staff. Do not step over someone sitting on the ground and assume someone else will handle it. PLUR is not a personal philosophy. It is a collective one. It only works when everyone participates.</p>

    <h3>The Rail</h3>
    <p>Pushing to the front mid-set is one of the most universally disliked behaviors in rave crowds. The people at the rail got there early. They planned for it. They gave up their spot elsewhere for it. Forcing your way through to join them mid-set is taking something that was not yours to take. If you want the rail, get there early.</p>

    <h3>Kandi</h3>
    <p>If someone initiates the PLUR handshake with you, participate or decline gracefully. Do not leave them hanging. If you receive kandi, accept it with genuine appreciation even if you do not know what it is. Someone made it by hand, wore it, and chose you. That is a meaningful gesture in this culture. Treat it like one.</p>

    <img src="https://images.unsplash.com/photo-1598387993441-a364f854cfba?w=800&q=80" alt="Colorful kandi bracelets" style="width:100%;height:260px;object-fit:cover;margin:24px 0;border-radius:2px;">

    <h2>What the Community Owes Newcomers</h2>

    <p>Here is the part that is harder to say: the rave community is not without blame here. Gatekeeping is real. The attitude of "you should already know this" is real. Newcomers who show up not knowing the culture are sometimes made to feel unwelcome rather than educated.</p>

    <p>That is not PLUR either.</p>

    <p>If you see someone doing something that violates the norms of the space (phones up, pushing through crowds, not giving flow artists room), the response that serves the culture is not to glare at them or complain to your friends. It is to gently, non-aggressively, say something. "Hey, just so you know, at raves we usually do it this way." Most people, when told the culture exists, want to be part of it. They just needed someone to tell them.</p>

    <p>Subtronics going viral is good. More people discovering bass music is good. Project Glow selling out is good. A bigger tent means more resources, more artists, more production. But a bigger tent also means more people who need to be welcomed into what the tent actually stands for.</p>

    <p>That is on all of us.</p>

    <h2>To the New Ravers Reading This</h2>

    <p>Welcome. Genuinely. The fact that you found this article, whether through an algorithm or a friend or a Google search after your first festival, means you are already doing something right. You are curious about the culture, not just the music.</p>

    <p>The music is why you came. The culture is why you will stay.</p>

    <p>PLUR is not a test you pass or fail. It is a practice. It is imperfect and it is ongoing and some days the crowd is beautiful and some days it is frustrating and that is true of every community that has ever existed. But at its best, the version that exists at 2AM when the bass is rattling your chest and a stranger hands you their last electrolyte packet because you look like you need it, there is nothing like it anywhere else in the world.</p>

    <p>That is what we are protecting when we talk about PLUR. Not a slogan. A feeling. And it belongs to anyone willing to show up for it.</p>

    <p style="margin-top:32px;padding:20px;background:rgba(0,229,255,0.06);border-left:3px solid #00e5ff;line-height:1.8;">
      <strong>New to raving?</strong> Check out our
      <a href="/posts/post-003/" style="color:var(--cyan);">PLUR 101 guide</a>
      and our <a href="/safety" style="color:var(--cyan);">Safety & PLUR page</a>
      for everything you need to know before your first festival.
    </p>
  `
  },

  {
    id: 'post-007',
    es: {
      title: 'Qué llevar a un rave: la lista completa de lo que de verdad necesitas',
      seoTitle: 'Qué llevar a un rave o festival: lista completa',
      excerpt: 'La lista definitiva de qué llevar a un festival, hecha con experiencia real y no con tableros de Pinterest. Lo que de verdad necesitas, lo que seguro vas a olvidar, lo que debes dejar en casa y por qué los tapones para los oídos son lo más importante de toda la lista.',
      body: `
    <p>Cada temporada de festivales pasa lo mismo. Alguien arma su mochila, llega
    y se pasa la primera hora buscando desesperado en la zona de vendedores
    algo que se le olvidó. Casi siempre es el bloqueador solar. A veces es el cargador del celular.
    De vez en cuando son los calcetines.</p>

    <p>Esta es la lista que nos hubiera gustado tener en nuestro primer festival.
    No la versión de Pinterest. La real, hecha con experiencia,
    con errores y viendo a desconocidos sufrir con el calor
    por llevar los zapatos equivocados.</p>

    <img src="https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=800&q=80"
      alt="Equipo de campamento para festival"
      style="width:100%;height:280px;object-fit:cover;margin:24px 0;">

    <h2>Lo que no puede faltar</h2>
    <p>Si se te olvida cualquiera de estas cosas,
    tu experiencia en el festival empeora de verdad.
    No es solo una molestia: es peor.</p>

    <h3>🎧 Tapones para los oídos: lo más importante de esta lista</h3>
    <p>Los ponemos primero porque casi todos los ponen al final y luego se les olvidan.
    Los escenarios de los festivales son ruidosos. Peligrosamente ruidosos: la exposición prolongada
    a más de 85 dB causa daño auditivo permanente, y los escenarios principales
    suelen pasar de 100 dB. Los tapones de alta fidelidad (Eargasm, Loop, Earasers,
    Etymotic) bajan el volumen sin arruinar la calidad del sonido.
    La música se sigue escuchando increíble. Y tus oídos siguen funcionando a los 40.</p>
    <p>Los tapones desechables de espuma sirven en una emergencia, pero apagan mucho el sonido.
    Invierte entre 20 y 40 dólares en un buen par. Te van a durar años.</p>

    <h3>💧 Botella de agua sellada, máximo 32 oz (unos 946 ml)</h3>
    <p>La mayoría de los festivales permiten botellas de agua selladas de hasta 32 oz.
    Lleva una. Llénala en las estaciones de agua gratis que
    hay en todos los festivales con permiso.
    No dependas de comprar agua adentro.
    Vas a pagar 8 dólares por botella y se te va a acabar todo el tiempo.</p>

    <h3>🎒 Mochila pequeña, de menos de 18 pulgadas (unos 45 cm)</h3>
    <p>Es el tamaño permitido estándar en la mayoría de los festivales.
    Mide la tuya antes de ir. Una mochila de hidratación (tipo CamelBak)
    es todavía mejor si vas a bailar mucho:
    manos libres, siempre hidratado, y la mayoría de los eventos permiten hasta 70 oz (unos 2 litros).</p>

    <h3>🪪 Identificación y boletos</h3>
    <p>Toma captura de pantalla de tus boletos Y ten la app descargada.
    Guarda las capturas en tu galería para que abran
    sin señal. Te piden la identificación en la entrada y en
    cualquier zona con restricción de edad adentro. No la dejes en el carro.</p>

    <h3>💊 Sobres de electrolitos, mínimo 2 por día</h3>
    <p>Liquid IV, LMNT, tabletas Nuun, lo que prefieras.
    La deshidratación en los festivales casi nunca es por no tomar suficiente agua.
    Es por tomar agua sin reponer los electrolitos
    que pierdes al sudar. Un sobre disuelto en tu botella
    por sesión cambia muchísimo cómo te sientes.</p>

    <h3>🔋 Cargador portátil para el celular</h3>
    <p>Tu celular se va a descargar. Siempre se descarga.
    Una batería portátil de 10,000 mAh carga la mayoría de los celulares
    2 o 3 veces y cabe en el bolsillo de una mochila pequeña.
    Cárgala completa la noche anterior.
    Lleva el cable correcto para tu celular.</p>

    <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80"
      alt="Multitud en un festival de noche"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2>Seguridad y reducción de daños</h2>

    <h3>🧪 Tiras para detectar fentanilo</h3>
    <p>Las encuentras en la mayoría de las farmacias sin receta
    y con DanceSafe en dancesafe.org.
    El fentanilo está en el suministro de drogas.
    Las tiras tardan 30 segundos y pueden salvar una vida.
    Llévalas. Úsalas. Dales a tus amigos.</p>

    <h3>💊 Narcan (naloxona)</h3>
    <p>Se vende sin receta en CVS, Walgreens y Rite Aid.
    Revierte las sobredosis de opioides.
    No necesitas receta.
    No necesitas saber usarla de antemano:
    las instrucciones vienen en la caja.
    Tenla a la mano en tu mochila, no enterrada en el fondo.</p>

    <h3>🩹 Primeros auxilios básicos</h3>
    <p>Un botiquín pequeño de viaje:
    curitas, parches para ampollas (te van a salir ampollas),
    ibuprofeno, antiácidos.
    Nada glamoroso. Pero necesario.</p>

    <h3>🌡️ Abanico de mano o ventilador con atomizador</h3>
    <p>El agotamiento por calor en los festivales es serio y
    pasa más rápido de lo que la gente cree.
    Un ventilador pequeño de pilas con atomizador cuesta entre 10 y 15 dólares
    y te cambia la vida en un festival de verano al aire libre.
    Apúntalo a las muñecas y al cuello para enfriarte más rápido.</p>

    <h3>☀️ Bloqueador solar, sin aerosol</h3>
    <p>La mayoría de los festivales prohíben el bloqueador en aerosol por seguridad contra incendios.
    Lleva crema o spray en botella sin aerosol.
    SPF 50. Vuelve a ponértelo cada dos horas si estás al aire libre.
    Quemarte hace que un festival de tres días sea mucho menos divertido
    a partir de la sexta hora del primer día.</p>

    <h2>Qué ponerte y qué llevar para más tarde</h2>

    <h3>👟 Zapatos para estar de pie más de 8 horas</h3>
    <p>Aquí es donde la gente comete el error más grande.
    Las botas de plataforma se ven increíbles.
    Las botas de plataforma después de seis horas bailando sobre concreto
    se sienten como un castigo. Si vas a usar plataformas,
    amánsalas primero. Úsalas en la casa,
    para caminar, donde sea, al menos unas semanas antes del festival.
    Lleva parches para ampollas y moleskin de todos modos.</p>

    <h3>🧣 Una capa para después de medianoche</h3>
    <p>Los festivales de verano al aire libre se ponen fríos de noche.
    Esto sorprende a la gente cada vez.
    Vas a estar sudado y de repente vas a estar a oscuras
    con brisa y vas a necesitar algo encima.
    Un pashmina ligero o una sudadera se doblan planos
    y te salvan de sufrir después de medianoche.
    También sirve para sentarte durante los sets
    y de almohada si terminas en algún lugar inesperado.</p>

    <h3>👙 Tu outfit, más uno de repuesto</h3>
    <p>Lleva al menos una prenda de repuesto:
    un top extra, unos shorts extra, algo.
    Los festivales son impredecibles.
    Las cosas se derraman, se rompen, el clima cambia.
    Un repuesto casi no ocupa espacio y ha salvado
    más experiencias de festival de las que podemos contar.</p>

    <h3>🧦 Calcetines extra</h3>
    <p>Los mencionamos aparte porque siempre se olvidan.
    Un par extra. Créenos.</p>

    <img src="https://images.unsplash.com/photo-1598387993441-a364f854cfba?w=800&q=80"
      alt="Moda de festival y kandi"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2>Kandi y cultura</h2>

    <h3>📿 Kandi para intercambiar</h3>
    <p>No necesitas llevar muchas.
    Con cinco o seis piezas basta para una buena experiencia de intercambio.
    Si no tienes, visita el directorio de marcas de PLURGASM:
    hay varias tiendas que venden kandi ya hechas,
    listas para intercambiar la misma semana en que las pides.</p>

    <h3>🎨 Glitter, joyas corporales y accesorios</h3>
    <p>El glitter cosmético está bien.
    El glitter de manualidades es microplástico y daña el medio ambiente,
    y la mayoría de los festivales lo están dejando atrás.
    Las joyas corporales, las gemas para la cara y los accesorios LED son geniales
    y están permitidos en la mayoría de los eventos.
    Revisa las reglas del festival antes de empacar algo fuera de lo común.</p>

    <h3>🌀 Flow props: revisa las reglas primero</h3>
    <p>Los flowstars, los poi, los guantes LED y la mayoría de los flow props
    están permitidos en casi todos los festivales, con la condición de que
    no tengan bordes filosos y no se usen
    de forma peligrosa en zonas llenas de gente.
    Revisa la política del festival antes de empacar los tuyos.
    Llévalos bien guardados en la mochila durante el trayecto.</p>

    <h2>Tecnología y equipo práctico</h2>

    <h3>📱 Toma captura de todo</h3>
    <p>Las apps de los festivales fallan. La señal de celular en los festivales es pésima:
    50,000 personas en un mismo terreno saturan las antenas.
    Toma captura de tu boleto, del mapa del festival,
    de los horarios de los sets, de la ubicación de tu campamento (si acampas)
    y de la dirección de donde te estás quedando.
    De todo. Guardado en tu galería y disponible sin conexión.</p>

    <h3>💵 Efectivo</h3>
    <p>La mayoría de los festivales aceptan tarjeta en todos lados, pero los cajeros de adentro
    cobran entre 8 y 12 dólares por retiro y se quedan sin efectivo para el segundo día.
    Lleva entre 60 y 100 dólares en billetes chicos.
    Los vas a usar para propinas, vendedores pequeños
    y emergencias cuando no funcione la terminal de tarjetas.</p>

    <h3>🔦 Linterna pequeña o lámpara de cabeza</h3>
    <p>Sobre todo en festivales con campamento.
    Encontrar tu casa de campaña a las 3 a. m. en un campamento a oscuras
    sin luz es toda una experiencia.
    Una lámpara de cabeza pequeña o una linterna de clip
    es de esas cosas que cuestan 8 dólares
    y se ganan su lugar cada vez que las usas.</p>

    <h2>Qué NO llevar</h2>
    <p>Lo que dejas en casa importa tanto como lo que empacas.</p>

    <ul style="margin:16px 0 24px 20px;line-height:2.2;">
      <li><strong>Mochilas grandes de más de 18 pulgadas</strong>:
        te las van a rechazar en seguridad. Mide primero.</li>
      <li><strong>Alcohol de fuera</strong>:
        lo confiscan en todos los festivales, sin excepción.</li>
      <li><strong>Cámaras profesionales con lentes intercambiables</strong>:
        prohibidas en la mayoría de los eventos.
        La cámara de tu celular es más que suficiente.</li>
      <li><strong>Cualquier cosa en aerosol</strong>:
        bloqueador, shampoo en seco, desodorante en spray. Todo prohibido.</li>
      <li><strong>Cualquier cosa que no puedas darte el lujo de perder</strong>:
        joyas caras, objetos irremplazables,
        el anillo de tu abuela.
        Las cosas se pierden, las cosas se roban.
        Deja tus objetos de valor en casa.</li>
      <li><strong>Drones</strong>: prohibidos en todos lados.</li>
      <li><strong>Palos de selfie, apuntadores láser</strong>:
        te los confiscan de inmediato.</li>
      <li><strong>Más de lo que puedas cargar cómodamente</strong>:
        vas a cargar esa mochila más de 8 horas.
        Si se siente pesada en tu cuarto,
        se va a sentir imposible a la sexta hora.</li>
    </ul>

    <h2>La lista de verificación completa</h2>
    <p>Imprímela o tómale captura antes de empacar:</p>

    <div style="background:rgba(0,229,255,0.05);
      border:1px solid rgba(0,229,255,0.2);
      padding:24px 28px;margin:20px 0;">

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--cyan);
        margin-bottom:16px;">
        ESENCIALES
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:20px;">
        ☐ Tapones para los oídos de alta fidelidad<br>
        ☐ Botella de agua sellada (máx. 32 oz)<br>
        ☐ Mochila pequeña (menos de 18")<br>
        ☐ Identificación + boletos (capturas sin conexión)<br>
        ☐ Sobres de electrolitos (2 por día)<br>
        ☐ Cargador portátil + cable<br>
        ☐ Bloqueador solar (sin aerosol)<br>
        ☐ Efectivo (60 a 100 dólares en billetes chicos)<br>
        ☐ Celular cargado al 100% al salir
      </p>

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--green);
        margin-bottom:16px;">
        SEGURIDAD
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:20px;">
        ☐ Tiras para detectar fentanilo<br>
        ☐ Narcan / naloxona<br>
        ☐ Botiquín básico de primeros auxilios<br>
        ☐ Abanico o ventilador con atomizador<br>
        ☐ Medicamentos que tomas a diario
      </p>

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--pink);
        margin-bottom:16px;">
        QUÉ PONERTE
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:20px;">
        ☐ Zapatos ya amansados<br>
        ☐ Parches para ampollas + moleskin<br>
        ☐ Pashmina o capa ligera<br>
        ☐ Prenda de repuesto<br>
        ☐ Calcetines extra
      </p>

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--purple);
        margin-bottom:16px;">
        CULTURA
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:0;">
        ☐ Kandi para intercambiar<br>
        ☐ Flow props (si se permiten)<br>
        ☐ Linterna pequeña (para acampar)<br>
        ☐ Captura del mapa del festival<br>
        ☐ Punto de encuentro acordado con tu grupo
      </p>
    </div>

    <p style="margin-top:32px;padding:20px;
      background:rgba(255,45,120,0.06);
      border-left:3px solid #ff2d78;
      line-height:1.8;">
      <strong>Una última cosa:</strong> acuerden un punto
      de encuentro físico con tu grupo antes de entrar.
      No una zona general. Elijan un lugar específico,
      la entrada de un escenario en particular, algo imposible de confundir.
      La señal va a fallar en el peor momento.
      El punto de encuentro ha salvado a más grupos en festivales
      que cualquier otra cosa de esta lista.
    </p>

    <p style="margin-top:24px;font-size:15px;
      color:var(--muted);line-height:1.8;">
      Para todos los recursos de reducción de daños, los enlaces de DanceSafe
      y qué hacer en una emergencia en un festival,
      visita nuestra
      <a href="/safety" style="color:var(--cyan);">
        página de Seguridad y PLUR (en inglés) →
      </a>
    </p>
`
    },
    title: 'The Complete Rave Packing List: What to Actually Bring',
    slug: 'complete-rave-packing-list',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-05-29',
    category: 'festival-news',
    coverImage: '/images/blog/post-007.webp',
    excerpt: 'The definitive festival packing list, built from real experience, not Pinterest boards. What you actually need, what you will definitely forget, what to leave at home, and why earplugs are the most important thing on this entire list.',
    published: true,
    featured: false,
    body: `
    <p>Every festival season the same thing happens. Someone packs a bag, shows up,
    and spends the first hour desperately searching the vendor area for something
    they forgot. Usually it is sunscreen. Sometimes it is a phone charger.
    Occasionally it is socks.</p>

    <p>This is the list we wish someone had given us at our first festival.
    Not the Pinterest version. The real one, built from experience,
    from mistakes, and from watching strangers suffer in the heat because
    they brought the wrong shoes.</p>

    <img src="https://images.unsplash.com/photo-1504680177321-2e6a879aac86?w=800&q=80"
      alt="Festival camping gear laid out"
      style="width:100%;height:280px;object-fit:cover;margin:24px 0;">

    <h2>The Non-Negotiables</h2>
    <p>These are the items that if you forget them,
    your festival experience is actively worse.
    Not just inconvenient: actually worse.</p>

    <h3>🎧 Earplugs: the most important thing on this list</h3>
    <p>We are putting this first because most people put it last and then forget it.
    Festival stages are loud. Genuinely dangerously loud: sustained exposure
    above 85dB causes permanent hearing damage and festival main stages
    regularly hit 100dB+. High-fidelity earplugs (Eargasm, Loop, Earasers,
    Etymotic) reduce volume without killing sound quality.
    The music still sounds incredible. Your ears still work at 40.</p>
    <p>Foam disposable earplugs work in a pinch but muffle the sound badly.
    Invest $20-40 in a real pair. You will use them for years.</p>

    <h3>💧 Water bottle, sealed, 32oz max</h3>
    <p>Most festivals allow sealed water bottles up to 32oz.
    Bring one. Fill it at the free water stations that are
    located throughout every licensed festival.
    Do not rely on buying water inside.
    You will spend $8 per bottle and run out constantly.</p>

    <h3>🎒 Small backpack, under 18 inches</h3>
    <p>The standard allowed size at most festivals.
    Measure yours before you go. A hydration pack (CamelBak style)
    is even better if you are dancing heavily:
    hands free, always hydrated, up to 70oz allowed at most events.</p>

    <h3>🪪 ID and tickets</h3>
    <p>Screenshot your tickets AND have the app downloaded.
    Screenshot them saved to your camera roll so they load
    without signal. Your ID gets checked at entry and at
    any age-restricted area inside. Do not leave it in the car.</p>

    <h3>💊 Electrolyte packets, 2 per day minimum</h3>
    <p>Liquid IV, LMNT, Nuun tablets, whatever your preference.
    Dehydration at festivals is rarely about not drinking enough water.
    It is about drinking water without replacing the electrolytes
    lost through sweat. One packet dissolved in your water bottle
    per session changes how you feel dramatically.</p>

    <h3>🔋 Portable phone charger</h3>
    <p>Your phone will die. It always dies.
    A 10,000mAh power bank charges most phones
    2-3 times and fits in a small bag pocket.
    Charge it fully the night before.
    Bring the right cable for your phone.</p>

    <img src="https://images.unsplash.com/photo-1571266752756-0fe20de8dde1?w=800&q=80"
      alt="Festival crowd at night"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2>Safety & Harm Reduction</h2>

    <h3>🧪 Fentanyl test strips</h3>
    <p>Available at most pharmacies without a prescription
    and from DanceSafe at dancesafe.org.
    Fentanyl is in the drug supply.
    Test strips take 30 seconds and can save a life.
    Bring them. Use them. Give them to friends.</p>

    <h3>💊 Narcan (naloxone)</h3>
    <p>Available over the counter at CVS, Walgreens, and Rite Aid.
    Reverses opioid overdoses.
    You do not need a prescription.
    You do not need to know how to use it in advance:
    the instructions are on the box.
    Keep it accessible in your bag, not buried at the bottom.</p>

    <h3>🩹 Basic first aid</h3>
    <p>A small travel first aid kit:
    band-aids, blister pads (you will blister),
    ibuprofen, antacids.
    Not glamorous. Necessary.</p>

    <h3>🌡️ Hand fan or personal misting fan</h3>
    <p>Heat exhaustion at festivals is serious and
    it happens faster than people expect.
    A small battery-powered misting fan is $10-15
    and genuinely life-changing at an outdoor summer festival.
    Aim it at your wrists and neck for fastest cooling.</p>

    <h3>☀️ Sunscreen, no aerosol</h3>
    <p>Most festivals ban aerosol sunscreen for fire safety reasons.
    Bring lotion or spray in a non-aerosol bottle.
    SPF 50. Reapply every two hours if you are outdoors.
    Sunburn makes a three-day festival significantly less fun
    starting around hour six of day one.</p>

    <h2>What to Wear, and What to Bring for Later</h2>

    <h3>👟 Shoes you can stand in for 8+ hours</h3>
    <p>This is where people make the biggest mistake.
    Platform boots look incredible.
    Platform boots after six hours of dancing on concrete
    feel like punishment. If you are going to wear platforms,
    break them in first. Wear them around the house,
    on walks, anywhere for at least a few weeks before the festival.
    Bring blister pads and moleskin regardless.</p>

    <h3>🧣 A layer for after midnight</h3>
    <p>Outdoor summer festivals get cold at night.
    This surprises people every single time.
    You will be sweaty and then suddenly you will be in the dark
    with a breeze and you will need a layer.
    A lightweight pashmina or pullover packs flat
    and saves you from misery after midnight.
    This doubles as something to sit on during sets
    and a pillow if you end up somewhere unexpected.</p>

    <h3>👙 Your actual outfit, plus a backup</h3>
    <p>Bring one backup outfit element:
    a spare top, spare shorts, something.
    Festivals are unpredictable.
    Things spill, things tear, weather happens.
    A backup takes up almost no space and has saved
    more festival experiences than we can count.</p>

    <h3>🧦 Extra socks</h3>
    <p>Specifically mentioned because specifically forgotten.
    One extra pair. Trust us.</p>

    <img src="https://images.unsplash.com/photo-1598387993441-a364f854cfba?w=800&q=80"
      alt="Festival fashion and kandi"
      style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

    <h2>Kandi & Culture Items</h2>

    <h3>📿 Kandi to trade</h3>
    <p>You do not need to bring a lot.
    Even five or six pieces is enough for a meaningful trading experience.
    If you do not have any, visit the PLURGASM brand directory:
    there are several shops that sell premade kandi
    ready to trade the same week you order.</p>

    <h3>🎨 Glitter, body jewels, accessories</h3>
    <p>Cosmetic glitter is fine.
    Craft glitter is microplastic and bad for the environment,
    and most festivals are moving away from it.
    Body jewels, face gems, and LED accessories are all great
    and allowed at most events.
    Check the specific festival rules before you pack anything unconventional.</p>

    <h3>🌀 Flow props: check rules first</h3>
    <p>Flowstars, poi, LED gloves, and most flow props are
    allowed at most festivals with the caveat that
    they cannot have sharp edges and cannot be used
    in crowded areas unsafely.
    Check the specific festival policy before you pack yours.
    Keep them secured in your bag during transit.</p>

    <h2>Tech & Practical Gear</h2>

    <h3>📱 Screenshot everything</h3>
    <p>Festival apps crash. Cell service at festivals is genuinely terrible:
    50,000 people in one field destroys tower capacity.
    Screenshot your ticket, the festival map,
    the set times, your campsite location (if camping),
    and the address of where you are staying.
    All of it. Saved to your camera roll, accessible offline.</p>

    <h3>💵 Cash</h3>
    <p>Most festivals accept card everywhere but the ATMs inside
    charge $8-12 per transaction and run out of cash by day two.
    Bring $60-100 in small bills.
    You will use it for tips, for small vendors,
    and for emergencies when a card reader is down.</p>

    <h3>🔦 Small flashlight or headlamp</h3>
    <p>Camping festivals specifically.
    Finding your tent at 3AM in a dark campground
    without a light is an experience.
    A small headlamp or clip-on flashlight
    is one of those things that costs $8
    and earns its place every single time you use it.</p>

    <h2>What NOT to Bring</h2>
    <p>What you leave at home matters as much as what you pack.</p>

    <ul style="margin:16px 0 24px 20px;line-height:2.2;">
      <li><strong>Large backpacks over 18 inches</strong>:
        will be turned away at security. Measure first.</li>
      <li><strong>Outside alcohol</strong>:
        confiscated at every festival, no exceptions.</li>
      <li><strong>Professional cameras with detachable lenses</strong>:
        banned at most events.
        Your phone camera is genuinely good enough.</li>
      <li><strong>Aerosol anything</strong>:
        sunscreen, dry shampoo, body spray. All banned.</li>
      <li><strong>Anything you cannot afford to lose</strong>:
        expensive jewelry, irreplaceable items,
        your grandmother's ring.
        Things get lost, things get stolen.
        Leave valuables at home.</li>
      <li><strong>Drones</strong>: banned universally.</li>
      <li><strong>Selfie sticks, laser pointers</strong>:
        confiscated immediately.</li>
      <li><strong>More than you can comfortably carry</strong>:
        you will be carrying this bag for 8+ hours.
        If it feels heavy in your bedroom
        it will feel impossible at hour six.</li>
    </ul>

    <h2>The Master Checklist</h2>
    <p>Print this or screenshot it before you pack:</p>

    <div style="background:rgba(0,229,255,0.05);
      border:1px solid rgba(0,229,255,0.2);
      padding:24px 28px;margin:20px 0;">

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--cyan);
        margin-bottom:16px;">
        ESSENTIALS
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:20px;">
        ☐ High-fidelity earplugs<br>
        ☐ Sealed water bottle (32oz max)<br>
        ☐ Small backpack (under 18")<br>
        ☐ ID + tickets (screenshotted offline)<br>
        ☐ Electrolyte packets (2 per day)<br>
        ☐ Portable phone charger + cable<br>
        ☐ Sunscreen (no aerosol)<br>
        ☐ Cash ($60-100 in small bills)<br>
        ☐ Phone fully charged at departure
      </p>

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--green);
        margin-bottom:16px;">
        SAFETY
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:20px;">
        ☐ Fentanyl test strips<br>
        ☐ Narcan / naloxone<br>
        ☐ Basic first aid kit<br>
        ☐ Hand fan or misting fan<br>
        ☐ Medications you take daily
      </p>

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--pink);
        margin-bottom:16px;">
        WHAT TO WEAR
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:20px;">
        ☐ Broken-in shoes<br>
        ☐ Blister pads + moleskin<br>
        ☐ Pashmina or light layer<br>
        ☐ Backup outfit element<br>
        ☐ Extra socks
      </p>

      <p style="font-family:'DM Mono',monospace;
        font-size:10px;letter-spacing:3px;
        text-transform:uppercase;color:var(--purple);
        margin-bottom:16px;">
        CULTURE
      </p>
      <p style="font-size:14px;color:var(--muted);
        line-height:2.2;margin-bottom:0;">
        ☐ Kandi to trade<br>
        ☐ Flow props (if allowed)<br>
        ☐ Small flashlight (camping)<br>
        ☐ Festival map screenshotted<br>
        ☐ Meetup spot agreed with your group
      </p>
    </div>

    <p style="margin-top:32px;padding:20px;
      background:rgba(255,45,120,0.06);
      border-left:3px solid #ff2d78;
      line-height:1.8;">
      <strong>One last thing:</strong> Agree on a physical
      meetup spot with your group before you walk in.
      Not a general area. Pick a specific landmark,
      a specific stage entrance, something unmistakable.
      Cell service will fail at the worst moment.
      The meetup spot has saved more festival groups
      than any other item on this list.
    </p>

    <p style="margin-top:24px;font-size:15px;
      color:var(--muted);line-height:1.8;">
      For full harm reduction resources, DanceSafe links,
      and what to do in an emergency at a festival,
      visit our
      <a href="/safety" style="color:var(--cyan);">
        Safety & PLUR page →
      </a>
    </p>
  `
  },

  {
    id: 'post-005',
    title: 'The Best Rave Brands of 2026: Community Picks',
    slug: 'best-rave-brands-2026',
    author: 'PLURGASM',
    authorHandle: '@plurgasm',
    date: '2026-03-28',
    category: 'fashion',
    coverImage: '/images/blog/post-005.webp',
    excerpt: 'We pulled together the most-recommended rave clothing, kandi, and accessory brands from community feedback. From affordable everyday sets to high-end fae pieces. Here is what the community actually rates.',
    published: true,
    featured: false,
    body: `
      <p>Every season the rave fashion conversation cycles through the same questions: who is actually worth buying from? Which brands have quality issues? Who ships on time? Who has good return policies?</p>

      <p>We pulled this list from real community feedback across rave subreddits, Facebook groups, and direct submissions. These are not sponsored picks. They are brands the community actually rates.</p>

      <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80" alt="Festival fashion outfits" style="width:100%;height:280px;object-fit:cover;margin:24px 0;">

      <h2>Best for Everyday Rave Sets, All Price Points</h2>

      <h3>Freedom Rave Wear, California · $–$$</h3>
      <p>Consistently the most-recommended brand in the community for a reason. Quality spandex sets at reasonable prices, ships within a week, and one of the few brands that stocks solid options for all body types. They also carry men\'s shirts and tank tops, which is rare in the rave clothing space.</p>

      <h3>iHeartRaves, California · $</h3>
      <p>The biggest rave clothing retailer in the US. Wide selection, artist collabs, and affordable prices. Note: no returns, only store credit. Quality can be inconsistent but they will replace defective items. Size generally runs true.</p>

      <h3>Rage Kage, California · $</h3>
      <p>Specifically beloved for long-torso-friendly bodysuits and affordable sequin looks. True to size, quick shipping, and MTO options available if you want something specific. Great entry point for fancier looks without the luxury price tag.</p>

      <h2>Best for Fae, Babydoll, and High-End Looks</h2>

      <h3>Vanishing Fae, California · $$$–$$$$</h3>
      <p>The community luxury pick. Intricate fae and babydoll aesthetics handmade at a premium price point. If you are investing in a statement piece, Vanishing Fae is consistently cited as worth it. Check if sets are lined before purchasing, as some sequin pieces can cause irritation.</p>

      <h3>Little Kitty Raves, California · $$–$$$</h3>
      <p>MTO fae and babydoll sets with a dedicated following. Expect 2–3 week turnaround for made-to-order pieces. The quality is consistently praised across community reviews.</p>

      <h2>Best Shoes</h2>

      <h3>Demonia Cult, California · $–$$</h3>
      <p>Still the undisputed king of rave shoes. Platform boots, trainers, pumps, and Gothic styles in a wide size range. Ships within a week. If you are buying your first pair of platform shoes for a festival, start here.</p>

      <h3>YRU, California · $–$$$</h3>
      <p>A strong Demonia alternative with wider styles and a higher price ceiling. Chunky platforms, boots, and trainers with more experimental colorways. Worth browsing if you want something different.</p>

      <h2>Best Kandi Supplies</h2>

      <h3>Kandies World, Florida · $</h3>
      <p>The kandi supply headquarters. If you make your own kandi, this is your first stop: beads, perler beads, elastic, and accessories. Ships fast, prices are fair.</p>

      <h3>inPLUR, Louisiana · $</h3>
      <p>For those who want premade kandi ready to trade without making it themselves. One of the most loved kandi shops in the community. PLUR through and through.</p>

      <img src="https://images.unsplash.com/photo-1516450137517-162bfbeb8dba?w=800&q=80" alt="Rave accessories and kandi" style="width:100%;height:260px;object-fit:cover;margin:24px 0;">

      <h2>A Note on Red Flags</h2>
      <p>The rave clothing space has a dropshipping problem. Some warning signs: the website has no clear location listed, the same items appear on AliExpress at a fraction of the price, shipping takes 4–6 weeks with no explanation, and reviews are suspiciously generic.</p>
      <p>Always check community reviews before buying from an unfamiliar brand. The Facebook groups and Reddit\'s r/festivals are good resources. When in doubt, stick to community-tested names.</p>

      <p style="margin-top:32px;padding:20px;background:rgba(0,229,255,0.06);border-left:3px solid #00e5ff;"><strong>All brands listed in this article are in the PLURGASM directory</strong> with full details on pricing, shipping times, and community notes. Click any brand name to see more.</p>
    `
  }

];

// Official website for each festival `organizer`, used in the Event JSON-LD
// (js/event-schema.js). Only add a URL you have opened and confirmed belongs to
// that company. A name missing here falls back to the festival's own website.
// Checked 2026-12-08. Left out because they could not be confirmed that way:
// Tomorrowland (site blocked our fetch), FNGRS CRSSD (no promoter site linked),
// Do LaB (thedolab.com only redirects to libfestival.org).
const ORGANIZERS = {
  'Insomniac': 'https://www.insomniac.com',
  'Ultra Enterprises': 'https://ultramusicfestival.com/',
  'Goldenvoice': 'https://goldenvoice.com/',
  'Disco Presents': 'https://discopresents.com/',
  'Paxahau': 'https://www.paxahau.com/',
  'Dirtybird': 'https://dirtybirdrecords.com/',
  'Elements Production': 'https://www.elementsfest.us/',
  'evenko': 'https://evenko.ca/',
  'Multicolore': 'https://multicolore.ca/',
  'INK Entertainment': 'https://inkentertainment.com/',
  'Excision': 'https://excision.ca/',
  'Breakaway': 'https://breakawayfestival.com/',
  'Burning Man Project': 'https://burningman.org/',
  'C3 Presents': 'https://www.c3presents.com/',
  'Collectiv Presents': 'https://collectivpresents.com/',
  'Red Cube Presents': 'https://www.redcubepresents.com/',
  'IRIS Presents': 'https://irispresents.com/',
  'Liquid Stranger / WAKAAN': 'https://wakaanfestival.com/',
  'Hula V3': 'https://hulaween.com/',
  'RVLTN Events': 'https://www.rvltnevents.com/',
  'Global Dance': 'https://globaldance.com/',
  'Relentless Beats': 'https://relentlessbeats.com/',
  'Sacred Hive': 'https://sacredhiveofficial.com/',
  'BLNK CNVS': 'https://www.blnkcnvs.com/',
  'Whet Travel': 'https://www.whettravel.com/'
};
window.PLURGASM_DATA.organizers = ORGANIZERS;

window.PLURGASM_DATA.festivals  = FESTIVALS;
// True when a festival has no announced dates ("2027 dates TBA"). Its sortDate /
// endDate are then only sort placeholders (last edition + 1 year): never show them
// as real days, count down to them, or put them in a calendar.
window.PLURGASM_DATA.isDateTBA  = f => /\bTB[AD]\b/i.test((f && f.dates) || '');
window.PLURGASM_DATA.brands     = BRANDS;
window.PLURGASM_DATA.categories = CATEGORIES;
window.PLURGASM_DATA.artists    = ARTISTS;

// Should a brand be listed under a category? True for its own category, and for
// the `parent` of its category (Light-Up Shoes brands also show under Shoes).
// Used for every brand filter and count (homepage, search, category page).
function brandInCategory(b, catId) {
  return b.cat === catId || CATEGORIES.some(c => c.id === b.cat && c.parent === catId);
}
window.PLURGASM_DATA.brandInCategory = brandInCategory;

/* ════════════════════════════════════════════════
   FESTIVAL FILTER TAXONOMY — single source of truth
   Both the homepage festival section and the calendar page build their
   vibe (genre) and region filter pills from these helpers, so the two
   stay in sync automatically as festivals are added/changed rather than
   diverging through hand-maintained pill lists.
════════════════════════════════════════════════ */
// Preferred display order for the vibe pills. Any genre present in the
// festival data but missing from this list is appended (alphabetically),
// so a brand-new genre always shows up without a code change.
const FEST_GENRE_ORDER = [
  'EDM','House','Techno','Bass','Trance','Dubstep','Psychedelic','Hip-Hop','Jam',
  'DnB','Riddim','Hardstyle','Hard Dance','Progressive','Psy-Trance','Industrial','Experimental','Indie','Rock'
];
// A few genres read better with a friendlier label than the raw data value.
const FEST_GENRE_LABELS = { 'Jam': 'Jam / Folk' };
// Region id -> label + display order (US regions first, International last).
const FEST_REGION_META = [
  { id:'northeast',    label:'Northeast US' },
  { id:'southeast',    label:'Southeast US' },
  { id:'midwest',      label:'Midwest US' },
  { id:'west',         label:'West Coast US' },
  { id:'southwest',    label:'Southwest US' },
  { id:'canada',       label:'🍁 Canada' },
  { id:'international', label:'🌐 International' },
];

// Returns [{ value, label }] for every genre that appears in the festival data.
function getFestivalGenres() {
  const present = new Set();
  FESTIVALS.forEach(f => (f.genres || []).forEach(g => present.add(g)));
  const ordered = FEST_GENRE_ORDER.filter(g => present.has(g));
  [...present].filter(g => !FEST_GENRE_ORDER.includes(g)).sort()
    .forEach(g => ordered.push(g));
  return ordered.map(g => ({ value: g, label: FEST_GENRE_LABELS[g] || g }));
}

// Returns [{ id, label }] for every region that appears in the festival data.
function getFestivalRegions() {
  const present = new Set();
  FESTIVALS.forEach(f => { if (f.region) present.add(f.region); });
  const ordered = FEST_REGION_META.filter(r => present.has(r.id));
  [...present].filter(id => !FEST_REGION_META.some(r => r.id === id)).sort()
    .forEach(id => ordered.push({ id, label: id.charAt(0).toUpperCase() + id.slice(1) }));
  return ordered;
}

// Returns every distinct organizer/promoter present in the festival data,
// sorted alphabetically. Festivals with organizer:null are skipped — they
// only appear under "All organizers", never as an option of their own.
function getFestivalOrganizers() {
  const present = new Set();
  FESTIVALS.forEach(f => { if (f.organizer) present.add(f.organizer); });
  return [...present].sort((a, b) => a.localeCompare(b));
}

window.PLURGASM_DATA.getFestivalGenres     = getFestivalGenres;
window.PLURGASM_DATA.getFestivalRegions    = getFestivalRegions;
window.PLURGASM_DATA.getFestivalOrganizers = getFestivalOrganizers;

PLURGASM_DATA.itemFilters = [
  {
    group: 'Flow & LED',
    items: [
      { label: 'Flowstar',     tag: 'flowstar' },
      { label: 'LED Gloves',   tag: 'led-gloves' },
      { label: 'Pixel Whip',   tag: 'pixel-whip' },
      { label: 'Orbital',      tag: 'orbital' },
      { label: 'Poi',          tag: 'poi' },
      { label: 'Flow Toys',    tag: 'flow-toys' },
    ]
  },
  {
    group: 'Kandi',
    items: [
      { label: 'Kandi Bracelets', tag: 'kandi' },
      { label: 'Perler Beads',    tag: 'perlers' },
      { label: 'Kandi Supplies',  tag: 'kandi-supplies' },
      { label: 'Premade Kandi',   tag: 'premade-kandi' },
      { label: 'EDM Artist Kandi',tag: 'edm-artist-kandi' },
    ]
  },
  {
    group: 'Shoes',
    items: [
      { label: 'Platform Boots',   tag: 'platform-boots' },
      { label: 'Combat Boots',     tag: 'boots' },
      { label: 'Chunky Sneakers',  tag: 'sneakers' },
      { label: 'Heels',            tag: 'heels' },
      { label: 'Jelly Shoes',      tag: 'jelly' },
    ]
  },
  {
    group: 'Accessories',
    items: [
      { label: 'Pasties',       tag: 'pasties' },
      { label: 'Body Jewels',   tag: 'body-jewels' },
      { label: 'Pashminas',     tag: 'pashminas' },
      { label: 'Hair Clips',    tag: 'hair' },
      { label: 'Body Chains',   tag: 'body-accessories' },
      { label: 'Fans',          tag: 'fans' },
      { label: 'Glow Stickers', tag: 'glow-stickers' },
    ]
  },
  {
    group: 'Clothing',
    items: [
      { label: 'Bodysuits',      tag: 'bodysuits' },
      { label: 'Two-Piece Sets', tag: 'sets' },
      { label: 'Bell Sleeves',   tag: 'bell-sleeve' },
      { label: 'Festival Shorts',tag: 'shorts' },
      { label: 'Rompers',        tag: 'rompers' },
      { label: 'Sequin',         tag: 'sequin' },
      { label: 'Fae / Babydoll', tag: 'fae' },
      { label: 'Techwear',       tag: 'techwear' },
    ]
  },
  {
    group: 'Merch & Other',
    items: [
      { label: 'Artist Merch',  tag: 'artist-merch' },
      { label: 'EDM Jerseys',   tag: 'jerseys' },
      { label: 'Braids',        tag: 'braids' },
      { label: 'Earplugs',      tag: 'earplugs' },
    ]
  }
];

/* ════════════════════════════════════════════════
   BRAND PARTNERS — renders /brand-partners
   Real, active partnerships only: brands we have a referral link
   and/or discount code with. To add one, copy an entry and fill it in.
   brandId is used as the card's anchor (/brand-partners#iedm). articleId
   (optional) must match a published blog post id. Leave code/linkDeal null
   for a referral-only partner, and logo null to show a text wordmark.
════════════════════════════════════════════════ */
const BRAND_PARTNERS = [
  {
    brandId: 'trippysquid',
    name: 'Trippy Squid',
    logo: '/images/brands/trippysquid.webp',
    tagline: 'Handmade UV-reactive flowstars & ravewear',
    blurb: 'A founder-run rave brand out of Seattle making handmade, UV-reactive flowstars at some of the best prices in the scene, plus ravewear and accessories. Free shipping on US orders.',
    code: 'PLURGASM',
    codeDeal: '10% off',
    codeHow: 'Enter it at checkout.',
    linkDeal: '5% off',
    linkHow: 'when you shop through our link.',
    shopUrl: 'https://trippysquid.com/?ref=Plurgasm',
    ig: '@trippysquidraver',
    articleId: 'trippysquid-flowstars',
    articleLabel: 'Read our Trippy Squid flowstar guide',
  },
  {
    brandId: 'iedm',
    name: 'iEDM',
    logo: null,               // no logo file yet: page shows a text wordmark
    tagline: 'Rave apparel, LED gear & accessories',
    blurb: 'One of the largest online rave and festival clothing shops, with all-over-print outfits, LED gear and accessories for guys and girls. Made in the USA, with free US shipping on orders over $125.',
    code: null,
    codeDeal: null,
    linkDeal: null,           // no discount: the card shows a plain "shop through our link" box
    linkNote: 'No code needed. Every order through our link helps support PLURGASM.',
    shopUrl: 'https://iedm.com/?rfsn=9251280.404170',
    ig: '@iedm',
    articleId: null,
    articleLabel: null,
  },
];
window.PLURGASM_DATA.brandPartners = BRAND_PARTNERS;

/* ════════════════════════════════════════════════
   COMMUNITY PARTNERS — renders the "Community Partners" section on /brand-partners
   Rave community groups we cross-promote. NOT paid, no codes, no referral links.
   Use only facts from the group's own site. logo: local /images/brands/ path
   (or null for a text badge). ig is optional and includes the leading @.
════════════════════════════════════════════════ */
const COMMUNITY_PARTNERS = [
  {
    id: 'plurderapolis',
    name: 'PLURderapolis',
    logo: '/images/brands/plurderapolis.webp',
    tagline: 'Harm reduction for Minnesota ravers',
    blurb: "A Minnesota harm reduction crew, run by ravers for ravers, offering harm reduction resources, education, and support for Minnesota's electronic music community.",
    url: 'https://plurderapolis.org',
    ig: '@plurderapolis',
    igUrl: 'https://www.instagram.com/plurderapolis',
  },
];
window.PLURGASM_DATA.communityPartners = COMMUNITY_PARTNERS;

/* ════════════════════════════════════════════════
   CREATOR OF THE MONTH: one compact card on the homepage (#creator).
   Sold as the $10/month Creator Spotlight on /partners. Swap this object
   each month. image: local file in /images (or null).
════════════════════════════════════════════════ */
window.PLURGASM_DATA.creatorOfMonth = {
  handle: '@impeakingpod',
  name: "I'M PEAKING",
  image: 'images/impeakingpod.webp',
  platform: 'Instagram',
  profileUrl: 'https://www.instagram.com/impeakingpod/',
  blurb: "The rave scene's favorite podcast: EDM, festivals, and culture by ravers, for ravers, with new episodes every other Wednesday. Known for candid artist interviews and championing harm reduction alongside End Overdose. A voice that actually lives the culture.",
  sponsored: false,   // true when the creator PAID for the spot: shows a "Sponsored" label
  active: true         // false hides the whole homepage section
};

PLURGASM_DATA.brandOfWeek = {
  name: 'iEDM',
  badge: 'IE',
  tagline: 'Rave Apparel · Accessories · USA',
  image: 'images/brands/iedm-botw.webp',
  desc: 'One of the largest online rave and festival clothing retailers, iEDM is packed with vibrant all-over-print apparel, LED gear, and accessories for guys and girls. Everything is handcrafted in the USA with eco-friendly materials, backed by free US shipping over $125 and a 110% price-match guarantee.',
  ig: '@iedm',
  url: 'https://iedm.com/?rfsn=9251280.404170',
  cat: 'Rave Apparel · Accessories'
};


/* ════════════════════════════════════════════════
   HISTORY OF RAVE TIMELINE — powers /history
   Rendered by renderTimeline() in js/main.js.

   ADDING AN EVENT = ADDING ONE OBJECT TO THIS ARRAY. Nothing else to touch.
   Only four fields are required — date, title, tier, description — so a quick
   entry is two lines and a rich one can carry an image, a link and several
   paragraphs.

   FIELDS
     id           url-safe slug, unique. Used for the DOM id + open/close state.
                  Omit it and one is derived from the date + title.
     date         'YYYY-MM-DD' ISO string — this is what the sort uses. If only
                  the year is known use 'YYYY-01-01'. Compared as a STRING, so
                  there is no UTC off-by-one to worry about.
     dateLabel    what humans actually see ('1988', 'Aug 2019', 'Summer 1989').
                  Defaults to the year pulled off `date`.
     title        the headline.
     tier         'minor' | 'notable' | 'major' | 'historic' — drives marker SIZE:
                    minor 14px · notable 22px · major 32px · historic 46px
     sizeOverride optional number (px) that beats the tier size. null = use tier.
     category     'artist-milestone' | 'festival-moment' | 'cultural-moment'
                  | 'tragedy' | 'tech' | 'other' — drives the marker COLOR:
                    artist-milestone → cyan    festival-moment → pink
                    cultural-moment  → purple  tragedy         → amber
                    tech             → green   other           → off-white
                  An unknown/omitted value falls back to 'other'.
     location     optional string.
     image        optional local image path (e.g. 'images/history/foo.webp').
     linkUrl      optional source / external link.  linkLabel: its link text.
     description  HTML string shown when the event is expanded. Same rules as a
                  blog `body`: it's a template literal, so escape any backtick or
                  `${` you actually want to display.

   Every entry below has been checked against a source (its linkUrl). Keep it that way: verify new events before adding them.
════════════════════════════════════════════════ */
const TIMELINE = [
  {
    id: 'warehouse-chicago-house',
    date: '1977-01-01',
    dateLabel: '1977',
    title: 'Frankie Knuckles and The Warehouse Give House Music Its Name',
    tier: 'historic',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'Chicago, IL',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Frankie_Knuckles',
    linkLabel: 'Frankie Knuckles (Wikipedia)',
    description: `<p>In 1977 a DJ named Frankie Knuckles moved from New York to Chicago to become the resident at a new after-hours club called The Warehouse. Its crowd was mostly Black and gay, and Knuckles kept them dancing until morning by re-editing disco records, stretching the breaks and layering drum machines underneath.</p>
      <p>Locals started calling the music they heard there &ldquo;Warehouse music,&rdquo; which got shortened to &ldquo;house.&rdquo; At first the word meant a vibe more than a sound. Within a few years it was a full genre, built on the exact template Knuckles used: four-on-the-floor kick, long mixes, and a room that runs on community.</p>
      <p>Knuckles left in November 1982 to open his own club, The Power Plant. Chicago named August 25, 2004 Frankie Knuckles Day and renamed part of Jefferson Street after him. He died on March 31, 2014, but every rave on this timeline traces back to that room.</p>`
  },
  {
    id: 'belleville-three-detroit-techno',
    date: '1985-01-01',
    dateLabel: 'Mid 1980s',
    title: 'The Belleville Three Invent Detroit Techno',
    tier: 'major',
    sizeOverride: null,
    category: 'artist-milestone',
    location: 'Detroit, MI',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/The_Belleville_Three',
    linkLabel: 'The Belleville Three (Wikipedia)',
    description: `<p>Three friends from Belleville, a small town outside Detroit, built a new sound out of drum machines, synths and sci-fi ideas: Juan Atkins, Derrick May and Kevin Saunderson. Atkins had already made electro records as one half of Cybotron, and in 1985 he started recording as Model 500 on his own label, Metroplex.</p>
      <p>May released the classic &ldquo;Strings of Life&rdquo; as Rhythim Is Rhythim, and Saunderson took the sound to the charts with Inner City and singer Paris Grey. In 1988 a UK label boss named Neil Rushton licensed their records for Britain, and the trio picked a word for what they were doing: techno.</p>
      <p>Chicago gave the world house. Detroit gave it techno. Both were invented by young Black artists in the American Midwest, a fact that still gets lost when people tell rave history as a European story.</p>`
  },
  {
    id: 'shoom-acid-house-london',
    date: '1987-11-01',
    dateLabel: 'Nov 1987',
    title: 'Shoom Opens and Acid House Hits London',
    tier: 'major',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'Southwark, London, UK',
    image: null,
    linkUrl: 'https://shoom.london/shoom-an-oral-history-of-the-london-club-that-kicked-off-rave-culture/',
    linkLabel: 'Shoom: an oral history',
    description: `<p>A group of London DJs came back from a 1987 trip to Ibiza wanting to recreate what they had felt there: open-air dancing, Balearic sets and a crowd that was all love. Danny Rampling and his wife Jenni did it in the most unlikely spot, a basement gym on Southwark Street in South London. They called it Shoom.</p>
      <p>Paul Oakenfold launched his own nights, Future and Spectrum, around the same time. These rooms are where Chicago acid house, with its squelchy Roland TB-303 basslines, first caught fire in the UK.</p>
      <p>By early 1988 Shoom was printing yellow smiley faces on its flyers. The smiley became the logo of the entire acid house movement and it is still the unofficial rave emoji today. Shoom itself closed in early 1990 as the scene moved to bigger and faster parties.</p>`
  },
  {
    id: 'second-summer-of-love',
    date: '1988-06-01',
    dateLabel: '1988 – 1989',
    title: 'The Second Summer of Love',
    tier: 'historic',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'United Kingdom',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Second_Summer_of_Love',
    linkLabel: 'Second Summer of Love (Wikipedia)',
    description: `<p>Acid house broke out of the clubs in the summer of 1988, and by 1989 it had exploded. Promoters like Sunrise, Energy, Biology and Genesis threw huge unlicensed parties in warehouses and fields around London&rsquo;s M25 ring road. The location went out by phone line at the last minute, and convoys of cars chased the directions through the countryside. These became known as orbital raves.</p>
      <p>The press flipped fast. In October 1988 The Sun was calling acid house cool. A week later it was running scare headlines about ecstasy, and by June 1989 it was attacking Sunrise parties on the front page.</p>
      <p>Most histories treat this as the true start of rave culture: an all-night crowd, a DJ instead of a band, and a scene built outside the licensed venue system. The name is a nod to 1967&rsquo;s original Summer of Love.</p>`
  },
  {
    id: 'love-parade-berlin',
    date: '1989-07-01',
    dateLabel: 'July 1989',
    title: 'The First Love Parade Hits the Streets of Berlin',
    tier: 'major',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'West Berlin, Germany',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Love_Parade',
    linkLabel: 'Love Parade (Wikipedia)',
    description: `<p>In July 1989, a few months before the Wall came down, Matthias Roeingh (better known as Dr. Motte) and Danielle de Picciotto led about 150 people through West Berlin behind a truck playing house music. It was registered as a political demonstration, and its motto was Friede, Freude, Eierkuchen: Peace, Joy, Pancakes.</p>
      <p>That tiny street party grew into one of the biggest dance events on Earth. The official count peaked at about 1.6 million people in Dortmund in 2008, though organisers&rsquo; numbers were never exact.</p>
      <p>It ended in tragedy. On July 24, 2010, a crowd crush at the entrance to the Duisburg edition killed 21 people and injured hundreds more. The organiser announced the Love Parade would never take place again. Its story is one of the reasons crowd safety is taken so seriously at festivals today.</p>`
  },
  {
    id: 'berlin-techno-after-the-wall',
    date: '1991-03-01',
    dateLabel: 'March 1991',
    title: 'Tresor Opens in a Bank Vault and Berlin Becomes Techno City',
    tier: 'major',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'Berlin, Germany',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Tresor_(club)',
    linkLabel: 'Tresor (Wikipedia)',
    description: `<p>The Berlin Wall fell on November 9, 1989, and East Berlin was suddenly full of empty buildings nobody was watching. Ravers moved in. In March 1991 label owner Dimitri Hegemann opened Tresor (German for &ldquo;safe&rdquo; or &ldquo;vault&rdquo;) in the old underground vaults of the Wertheim department store, near Potsdamer Platz.</p>
      <p>Tresor became one of the clubs that defined the hard, stripped-back Berlin sound. Its record label put out music by Detroit artists like Juan Atkins and Robert Hood, building a direct bridge between the two techno cities.</p>
      <p>The original site closed on April 16, 2005 so the land could be turned into offices. Tresor reopened on May 24, 2007 inside a decommissioned power station on K&ouml;penicker Stra&szlig;e, where it still runs today.</p>`
  },
  {
    id: 'castlemorton-common-1992',
    date: '1992-05-22',
    dateLabel: 'May 1992',
    title: 'Castlemorton: The Free Party That Changed the Law',
    tier: 'major',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'Malvern Hills, Worcestershire, UK',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Castlemorton_Common_Festival',
    linkLabel: 'Castlemorton Common Festival (Wikipedia)',
    description: `<p>Over the week of May 22 to 29, 1992, somewhere between 20,000 and 40,000 people turned up on Castlemorton Common in the English countryside for a free party nobody had permission to throw. Sound systems including Spiral Tribe, Bedlam, Circus Warp and DiY played for days straight.</p>
      <p>Police could not stop it, and the national press went wild. For the UK free-party movement it was the peak. For the government, it was the final straw.</p>
      <p>The backlash from Castlemorton led directly to new anti-rave legislation two years later (see 1994). It also pushed many of the free-party sound systems to take their parties across Europe.</p>`
  },
  {
    id: 'criminal-justice-act-1994',
    date: '1994-11-03',
    dateLabel: 'Nov 1994',
    title: 'The UK Outlaws “Repetitive Beats”',
    tier: 'major',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'United Kingdom',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Criminal_Justice_and_Public_Order_Act_1994',
    linkLabel: 'Criminal Justice and Public Order Act 1994 (Wikipedia)',
    description: `<p>The Criminal Justice and Public Order Act became law on November 3, 1994. It gave police the power to shut down outdoor gatherings of 20 or more people playing music. In one of the strangest lines ever written into law, it defined that music as sound mostly made up of a succession of &ldquo;repetitive beats.&rdquo;</p>
      <p>The scene fought back. Tens of thousands marched against the bill in London three separate times in 1994, and the October march ended in a riot in Hyde Park. The duo Autechre released the Anti EP in protest, with a track built on 65 different drum patterns so that, legally, none of its beats repeated.</p>
      <p>The law drove much of the UK scene off the fields and into licensed clubs, which helped give rise to the superclub era of the late &rsquo;90s.</p>`
  },
  {
    id: 'insomniac-edc-1997',
    date: '1997-01-01',
    dateLabel: '1997',
    title: 'Insomniac Throws Its First Electric Daisy Carnival',
    tier: 'notable',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'Los Angeles, CA',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Electric_Daisy_Carnival',
    linkLabel: 'Electric Daisy Carnival (Wikipedia)',
    description: `<p>The Electric Daisy Carnival name goes back to 1991, when promoter Stephen Hauptfuhr threw a party in Chino, California for about 3,500 people. In 1995 the rights to the name went to Pasquale Rotella, who ran a rave company called Insomniac.</p>
      <p>In 1997 Insomniac threw its own EDC at the Shrine Expo Hall in Los Angeles. It was an indoor SoCal rave, nowhere near the size it is today. But it is the direct ancestor of the festival that now fills the Las Vegas Motor Speedway every May.</p>`
  },
  {
    id: 'electronica-breaks-us-mainstream',
    date: '1997-07-19',
    dateLabel: 'July 1997',
    title: 'The Prodigy Top the US Charts During the “Electronica” Push',
    tier: 'notable',
    sizeOverride: null,
    category: 'artist-milestone',
    location: 'United States',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/The_Fat_of_the_Land',
    linkLabel: 'The Fat of the Land (Wikipedia)',
    description: `<p>In the mid-&rsquo;90s American labels and radio decided electronic music was the next big thing and marketed it under the label &ldquo;electronica.&rdquo; The high point came when The Prodigy&rsquo;s album The Fat of the Land debuted at number one on the Billboard 200 on July 19, 1997. It went on to sell 2.6 million copies in the US.</p>
      <p>A British rave act at the top of the American album chart was huge. The hype faded within a few years, but the sound stuck with a generation of US kids. Many of them became the crowds, promoters and DJs who built the festival boom a decade later.</p>`
  },
  {
    id: 'dancesafe-founded',
    date: '1998-01-01',
    dateLabel: '1998',
    title: 'DanceSafe Brings Harm Reduction to US Raves',
    tier: 'notable',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'United States',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/DanceSafe',
    linkLabel: 'DanceSafe (Wikipedia)',
    description: `<p>Emanuel Sferios founded DanceSafe in 1998 with a simple idea: people at raves are going to make their own choices, so give them real information. Volunteers set up tables at events with drug facts, water, earplugs and peer support. In 1999 it started selling drug-checking kits directly to the public.</p>
      <p>The work has never been easy in the US. After the RAVE Act passed in 2003 (see below), promoters worried that allowing a harm reduction booth could be read as admitting drugs were present. DanceSafe kept going anyway and now has chapters across the US and Canada. It is one of the reasons harm reduction is part of festival culture today.</p>`
  },
  {
    id: 'ultra-miami-1999',
    date: '1999-03-13',
    dateLabel: 'March 1999',
    title: 'Ultra Debuts on Miami Beach',
    tier: 'notable',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'Miami Beach, FL',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Ultra_Music_Festival',
    linkLabel: 'Ultra Music Festival (Wikipedia)',
    description: `<p>On March 13, 1999, Russell Faibisch and Alex Omes threw a one-day party at Collins Park in South Beach called the Ultra Beach Music Festival. About 10,000 people came, timed to Miami&rsquo;s Winter Music Conference.</p>
      <p>Two years later it outgrew the beach and moved to Bayfront Park in downtown Miami, where it has been held most years since. By 2010 it sold out with more than 100,000 fans, and in 2011 it grew to three days. Ultra was also one of the first American festivals to take its brand worldwide, starting with Ultra Brasil in 2008.</p>`
  },
  {
    id: 'demf-detroit-2000',
    date: '2000-05-01',
    dateLabel: '2000',
    title: 'Detroit Finally Gets Its Own Techno Festival',
    tier: 'notable',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'Detroit, MI',
    image: null,
    linkUrl: 'https://detroithistorical.org/learn/encyclopedia-of-detroit/detroit-electronic-music-festival-movement',
    linkLabel: 'Detroit Historical Society: DEMF / Movement',
    description: `<p>For years Detroit techno was more famous in Berlin and London than in Detroit. That changed in 2000, when Carl Craig and Carol Marvin of Pop Culture Media launched the three-day Detroit Electronic Music Festival.</p>
      <p>The early editions were free. In 2003 Derrick May took over production and renamed it Movement, and from 2005 it started charging admission. Local promoter Paxahau took over after that and still runs it today at Hart Plaza over Memorial Day weekend. It remains the festival where techno comes home.</p>`
  },
  {
    id: 'dubstep-emerges-south-london',
    date: '2001-01-01',
    dateLabel: '2001 – 2006',
    title: 'Dubstep Is Born in South London',
    tier: 'major',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'South London, UK',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Dubstep',
    linkLabel: 'Dubstep (Wikipedia)',
    description: `<p>Out of the UK garage scene came something slower, darker and heavier: half-time drums, lots of empty space, and sub-bass you feel in your chest more than hear. Big Apple Records in Croydon became a hangout for the young producers making it. In 2001 a club night called FWD&gt;&gt; started giving the sound a home, first in Soho and then at Plastic People in Shoreditch.</p>
      <p>The name &ldquo;dubstep&rdquo; was being used by 2002. Pirate and online radio like Rinse FM spread it further. Then in January 2006 BBC Radio 1&rsquo;s Mary Anne Hobbs aired her &ldquo;Dubstep Warz&rdquo; special, putting artists like Mala, Skream and Kode9 in front of a global audience.</p>
      <p>That show is often called the moment dubstep went worldwide. Within five years it would land in America and change festival music completely (see 2012).</p>`
  },
  {
    id: 'rave-act-2003',
    date: '2003-04-30',
    dateLabel: 'April 2003',
    title: 'The RAVE Act Becomes US Law',
    tier: 'major',
    sizeOverride: null,
    category: 'other',
    location: 'Washington, D.C.',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Illicit_Drug_Anti-Proliferation_Act',
    linkLabel: 'Illicit Drug Anti-Proliferation Act (Wikipedia)',
    description: `<p>The first version, the Reducing Americans&rsquo; Vulnerability to Ecstasy (RAVE) Act, stalled in Congress in 2002 after pushback from the scene. Then-Senator Joe Biden reintroduced it in 2003 as the Illicit Drug Anti-Proliferation Act. It was attached to a separate, popular child-protection bill, the PROTECT Act, and President George W. Bush signed both into law on April 30, 2003.</p>
      <p>The law expanded the federal &ldquo;crack house&rdquo; statute to cover temporary events, with civil fines of up to $250,000. In plain terms: a promoter could be held responsible for drug use at their party.</p>
      <p>The side effect is still felt today. Because handing out drug-safety info can look like admitting drugs are present, many US events grew nervous about harm reduction services. Advocates have spent the two decades since pushing back on that.</p>`
  },
  {
    id: 'daft-punk-coachella-2006',
    date: '2006-04-29',
    dateLabel: 'April 2006',
    title: 'Daft Punk’s Pyramid Lands at Coachella',
    tier: 'major',
    sizeOverride: null,
    category: 'artist-milestone',
    location: 'Indio, CA',
    image: null,
    linkUrl: 'https://library.rockhall.com/greatest_festival_moments/coachella_2006',
    linkLabel: 'Rock & Roll Hall of Fame: Coachella 2006',
    description: `<p>For their first Coachella, Daft Punk played from inside a giant LED pyramid, with the light show perfectly synced to the music. Nobody had seen anything like it. The Rock and Roll Hall of Fame now lists it among the greatest festival moments ever.</p>
      <p>The set kicked off what people in the industry called an arms race in stage production. Ever since, electronic acts have been judged on the show as much as the tracklist. Many US producers and fans who drove the EDM explosion a few years later point to this night as the moment they got hooked.</p>`
  },
  {
    id: 'streaming-livestream-sets',
    date: '2010-03-01',
    dateLabel: 'March 2010',
    title: 'Boiler Room Starts Livestreaming DJ Sets',
    tier: 'notable',
    sizeOverride: null,
    category: 'tech',
    location: 'London, UK',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Boiler_Room_(music_broadcaster)',
    linkLabel: 'Boiler Room (Wikipedia)',
    description: `<p>In March 2010 Blaise Bellville and Thristian Richards pointed a webcam at a DJ in a London room and streamed it live. It turned into a weekly show on a basic Ustream channel. That was the start of Boiler Room.</p>
      <p>It grew to Berlin, Los Angeles, S&atilde;o Paulo and eventually hundreds of cities, with thousands of sets archived online. Together with SoundCloud, YouTube channels and official festival livestreams, it changed how fans find music. A set played to a small room could be watched around the world that same night, and an unsigned producer could find an audience with no label or radio.</p>`
  },
  {
    id: 'edc-la-2010-tragedy',
    date: '2010-06-26',
    dateLabel: 'June 2010',
    title: 'A Death at EDC Los Angeles Pushes the Festival to Vegas',
    tier: 'major',
    sizeOverride: null,
    category: 'tragedy',
    location: 'Los Angeles Memorial Coliseum, CA',
    image: null,
    linkUrl: 'https://www.cbsnews.com/losangeles/news/electric-daisy-carnival-leaving-la-for-las-vegas/',
    linkLabel: 'CBS Los Angeles: EDC leaving LA for Las Vegas',
    description: `<p>EDC 2010 at the LA Memorial Coliseum drew about 185,000 people. Fifteen-year-old Sasha Rodriguez took ecstasy at the event and died. Her death set off a firestorm. The Coliseum put a temporary ban on raves, and her age raised hard questions about who should be allowed in.</p>
      <p>On February 24, 2011, Insomniac announced that EDC was leaving Los Angeles. It reopened that June at the Las Vegas Motor Speedway, where it has stayed ever since.</p>
      <p>The tragedy changed how US festivals handle safety. EDC is now strictly 18+, and tighter ID checks and bigger on-site medical teams became the norm across the industry. Sasha Rodriguez&rsquo;s story is still told in harm reduction work today.</p>`
  },
  {
    id: 'us-edm-boom-mainstage-era',
    date: '2011-06-24',
    dateLabel: '2010 – 2011',
    title: 'The US EDM Boom and the Mainstage Era',
    tier: 'historic',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'United States',
    image: null,
    linkUrl: 'https://en.wikipedia.org/wiki/Electric_Daisy_Carnival',
    linkLabel: 'Electric Daisy Carnival (Wikipedia)',
    description: `<p>Around 2010 American dance music went from scene to industry almost overnight. Ultra sold out for the first time in 2010 with more than 100,000 fans and grew to three days in 2011. EDC&rsquo;s first Las Vegas edition, June 24 to 26, 2011, drew a reported 230,000 people.</p>
      <p>Giant mainstages, pyro, LED walls and three-day passes became the default picture of dance music. &ldquo;EDM&rdquo; became the catch-all name for all of it. The growth never really stopped: EDC Las Vegas hit a record 525,000 attendees in 2023.</p>
      <p>This era built most of the festival brands, touring circuits and ticket economics the scene still runs on. It is also when rave fashion, kandi and PLUR culture went fully mainstream.</p>`
  },
  {
    id: 'bass-music-crosses-over-us',
    date: '2012-02-12',
    dateLabel: 'Feb 2012',
    title: 'Skrillex Wins Three Grammys and Bass Goes Mainstream',
    tier: 'major',
    sizeOverride: null,
    category: 'artist-milestone',
    location: 'Los Angeles, CA',
    image: null,
    linkUrl: 'https://factmag.com/2012/02/13/call-911-skrillex-wins-three-grammys',
    linkLabel: 'FACT: Skrillex wins three Grammys',
    description: `<p>A louder, more aggressive American take on dubstep, which critics nicknamed &ldquo;brostep,&rdquo; took over the US in 2011. Its biggest name was Skrillex, whose EP Scary Monsters and Nice Sprites climbed to number three on Billboard&rsquo;s dance chart.</p>
      <p>At the Grammys in February 2012 he won three awards: Best Dance Recording, Best Dance/Electronica Album (beating Deadmau5 and David Guetta), and Best Remixed Recording for his remix of Benny Benassi&rsquo;s &ldquo;Cinema.&rdquo;</p>
      <p>The drop became the central idea of popular dance music. UK purists argued about what got lost in translation, but this wave brought a whole generation into bass music and built the riddim, tearout and bass festival world that exists today.</p>`
  },
  {
    id: 'electric-zoo-2013',
    date: '2013-09-01',
    dateLabel: 'Sept 2013',
    title: 'Electric Zoo Cancels Its Final Day After Two Deaths',
    tier: 'notable',
    sizeOverride: null,
    category: 'tragedy',
    location: 'Randall’s Island, New York, NY',
    image: null,
    linkUrl: 'https://www.fuse.tv/2013/09/electronic-zoo-festival-shut-down-after-2-deaths',
    linkLabel: 'Fuse: Electric Zoo shut down after 2 deaths',
    description: `<p>Over Labor Day weekend 2013, two young attendees at New York&rsquo;s Electric Zoo festival died: Jeffrey Russ, 23, and Olivia Rotondo, 20. Four more people were critically ill. The city said both deaths appeared to involve MDMA, often sold as &ldquo;molly.&rdquo;</p>
      <p>At the city&rsquo;s request, organisers cancelled the third and final day. It was one of the first times a major US festival was shut down mid-weekend over drug deaths.</p>
      <p>The deaths came at the height of the molly craze, when pills and powders were often cut with other substances. It added urgency to the push for drug checking, on-site medical care and honest drug education at US events.</p>`
  },
  {
    id: 'pandemic-shutdown-virtual-raves',
    date: '2020-03-06',
    dateLabel: 'March 2020',
    title: 'The Pandemic Shuts Down the Dancefloor',
    tier: 'major',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'Worldwide',
    image: null,
    linkUrl: 'https://djmag.com/news/ultra-announces-official-cancellation-festival-2020',
    linkLabel: 'DJ Mag: Ultra cancels 2020',
    description: `<p>On March 6, 2020, the City of Miami cancelled Ultra, set for March 20 to 22, because of the spread of COVID-19. It was one of the first major US festivals to fall. Within weeks nearly the entire festival season was gone. EDC Las Vegas was pushed from May to October 2020 and then cancelled outright.</p>
      <p>The scene moved online. Livestreamed DJ sets, virtual festivals and in-game shows stood in for the dancefloor for the better part of two years. Many small independent venues did not survive.</p>
      <p>EDC Las Vegas finally returned October 22 to 24, 2021. The reopening reshaped touring and ticket prices for years after.</p>`
  },
  {
    id: 'harm-reduction-goes-mainstream',
    date: '2023-03-29',
    dateLabel: 'March 2023',
    title: 'Narcan Goes Over the Counter and Harm Reduction Goes Mainstream',
    tier: 'major',
    sizeOverride: null,
    category: 'cultural-moment',
    location: 'United States',
    image: null,
    linkUrl: 'https://www.opb.org/article/2023/03/29/narcan-naloxone-over-the-counter-fda-approval/',
    linkLabel: 'OPB / NPR: FDA approves over-the-counter Narcan',
    description: `<p>On March 29, 2023, the FDA approved Narcan, a naloxone nasal spray that can reverse an opioid overdose, for sale without a prescription. It could now be sold in drug stores, gas stations and online.</p>
      <p>For the festival world, it capped a big shift. With fentanyl showing up in drugs that were never supposed to contain opioids, harm reduction moved from volunteers quietly working at the edge of a festival to something many events now advertise. Naloxone on site, test strips, free water and dedicated care teams have become things fans expect.</p>
      <p>The rules still vary a lot by state and by event, so what is actually offered differs from festival to festival. Check our harm reduction guide before you go.</p>`
  },
  {
    id: 'coachella-2023-skrillex-four-tet-fred-again',
    date: '2023-04-23',
    dateLabel: 'April 2023',
    title: 'Skrillex, Four Tet and Fred again.. Close Coachella',
    tier: 'notable',
    sizeOverride: null,
    category: 'artist-milestone',
    location: 'Indio, CA',
    image: null,
    linkUrl: 'https://djmag.com/news/skrillex-fred-again-and-four-tet-close-coachellas-second-weekend-place-frank-ocean',
    linkLabel: 'DJ Mag: Skrillex, Fred again.. and Four Tet close Coachella',
    description: `<p>When Frank Ocean pulled out of Coachella&rsquo;s second weekend with a leg injury, the festival filled the empty Sunday headline slot on April 23, 2023 with a surprise trio: Skrillex, Four Tet and Fred again.. playing back to back on the main stage. The schedule had just read &ldquo;TBA&rdquo; until the announcement.</p>
      <p>The three had been playing marathon B2B shows together in London and New York, including a five-hour set at Madison Square Garden. Their Coachella close, with Four Tet dropping the viral &ldquo;Country Riddim,&rdquo; turned into one of the most talked-about sets of the year.</p>
      <p>It was a sign of the times: three DJs, no big stage show, closing the most famous festival in America.</p>`
  },
  {
    id: 'burning-man-mud-2023',
    date: '2023-09-01',
    dateLabel: 'Sept 2023',
    title: 'The Year the Rain Won at Burning Man',
    tier: 'minor',
    sizeOverride: null,
    category: 'festival-moment',
    location: 'Black Rock Desert, NV',
    image: null,
    linkUrl: 'https://sfstandard.com/2023/09/02/burning-man-2023-rain-shuts-down-black-rock-city-burners-shelter-in-place/',
    linkLabel: 'SF Standard: Rain shuts down Black Rock City',
    description: `<p>On Friday, September 1, 2023, rain hit the Nevada desert during Burning Man. The dry lakebed turned to thick, sticky mud. Officials closed the roads, stopped all driving on the playa and told about 80,000 people to shelter in place.</p>
      <p>The art cars and big dance camps that make Burning Man a bucket-list stop for so many ravers sat stuck in the mud. People were told to save food and water, and many kept the party going on foot until the ground dried out.</p>
      <p>It is the ultimate example of why every festival packing list needs a plan for bad weather, even in the desert.</p>`
  },
];

window.PLURGASM_DATA.timeline = TIMELINE;
