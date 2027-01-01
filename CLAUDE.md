# PLURGASM — Project Context for Claude Code

## What this is
A rave culture directory website — festivals, brands, categories, events, blog.
Live at **plurgasm.com**, hosted on GitHub Pages. Repo: `github.com/beastmodebass7/plurgasm`.

## Tech stack
Pure HTML/CSS/vanilla JS. **No frameworks, no build step.** Edit files → commit → push → live in ~30s.
Supabase (auth + a few tables) via CDN. Google Fonts: Bebas Neue (display), Chakra Petch (body), DM Mono (mono/labels).
Admin panel removed Dec 2026. All content is edited in js/data.js.

## Design system
Dark bg `#06060c` · cyan `#00e5ff` (primary) · pink `#ff2d78` (secondary) · purple `#b64dff` ·
green `#3dff85` · amber `#ffb800` · off-white text `#f0eeff`. Use CSS vars (`var(--cyan)` etc.).

## File map
- `index.html` — homepage (see section flow below). All styling is in `css/style.css`; the page only has small inline `<style>`/`<script>` blocks for the splash, search-cycle typer, and the rave-calendar CTA.
- `calendar.html` — full festival calendar + map view (`/calendar`). Ranks #1 on Bing for "rave schedule 2027".
  Below the JS calendar is a **generated** static "2027 Rave Schedule" (`#rave-schedule-2027`) + Event JSON-LD
  in `<head>`, both filled by `build-schedule.js` between `GEN:SCHEDULE` / `GEN:SCHEDULE-SCHEMA` markers. Never hand-edit those.
- `raves-near-me.html` (`/raves-near-me`): the standalone rave map. Targets "raves near me", "raves near me 2027" and
  "events near me". Shows only upcoming events in `NEAR_ME_YEAR` (js/events-data.js), from `FESTIVALS` **and** `EVENTS`.
  Logic in `js/raves-near-me.js`; the map itself is the shared `js/festival-map.js`, same as `/calendar?view=map`
  (keep both). The by-state list (`GEN:NEAR-ME`) is **generated** by `build-schedule.js`; never hand-edit it.
  Location comes from the browser (asked on button press, never on page load) or the city dropdown, and is never
  stored, put in the URL or sent to analytics. An event needs `lat`/`lng` to get a pin and a distance.
  New year: change `NEAR_ME_YEAR`, then the year in the page's title, description, H1 and copy.
- `events.html` (`/events`): compact list of every festival **plus** the smaller `EVENTS` entries. Logic in
  `js/events.js`; `js/events-data.js` maps both arrays to one shape (also used by the build). Load order:
  `data.js` → `event-schema.js` → `events-data.js` → `events.js`. Its Event JSON-LD
  (`GEN:EVENTS-SCHEMA`, upcoming events with real dates only) is **generated**; never hand-edit it.
  **URL params** (shareable, kept in sync with `history.replaceState`; canonical is always `/events`):
  `view` (`past`|`all`; upcoming is the default), `sort` (`name`|`city`|`state`; date is the default),
  `state` (`FL,GA`), `tag` (`bass,club-show,drum-and-bass`), `org` (`insomniac`), `from`/`to`
  (`YYYY-MM-DD`), `q` (name, artist, venue, city). Choices are OR within a row (Type, Genre, State,
  Organizer) and AND across rows. TBA events sit after upcoming ones and are hidden while a date range is set.
- **Visitors see "News", never "Blog"** (renamed Dec 2026). URLs, file names, ids and classes still say `blog`
  on purpose; don't rename them (no redirects on GitHub Pages).
- `blog.html` (`/blog`) all posts · `blog-post.html` = the post **template** + fallback renderer for old `/blog-post?id=…` links
- `posts/<id>/index.html` (`/posts/<id>/`) — **generated** static page per published post (see Blog URLs below). Never hand-edit.
- `es/posts/<id>/index.html` (`/es/posts/<id>/`) — **generated** Spanish version of a post that has an `es` field (see Spanish posts below). Never hand-edit.
- `category.html` (`/category?cat=…`): single brand-category page, with a "Brands > <category>" breadcrumb back to `/brands`
- `brands.html` (`/brands`): all-brands rollup: H1 "Rave Brands", a card per category that has at least one brand
  (links to `/category?cat=…`), then every brand with a filter rail (collapses to a "Filters" button on mobile).
  Everything comes from `BRANDS`/`CATEGORIES`. Sort: `featured` first, then `sortOrder`, then name.
  **URL params** (shareable, kept in sync with `history.replaceState`; other params are left alone):
  - `cat`: category id(s), comma-separated, OR (`?cat=shoes`, `?cat=shoes,kandi`). A parent includes its child's brands.
  - `price`: tier(s) `$`, `$$`, `$$$`, `$$$$`, comma-separated, OR (`?price=$`). A range like `$–$$` matches both; `Varies` matches none.
  - `q`: text search over name, category, style, location, description, IG and tags (`?q=led`).
  - Params combine with AND. Unknown or empty-category values are ignored. Canonical is always `/brands`.
- `css/brand-directory.css` + `js/brand-ui.js`: **shared by `category.html` and `brands.html`** (layout, filter rail,
  brand card `renderBrandCard`, price parsing, brand modal). Change them there, not per page.
  The homepage has its own card/modal in `main.js`.
- `social.html` (`/social`): **redirect stub only.** The creators directory, homepage Social Spotlight, Influencer of the
  Week and creator upvoting were removed in Dec 2026 (no traffic). Keep the stub so old links don't 404; don't re-add
  the feature unless asked.
- `profile.html` (`/profile`) signed-in user's saved "rave calendar"
- `brand-partners.html` (`/brand-partners`) — Brand partners + discount codes. Rendered from BRAND_PARTNERS in data.js. Only list brands with a real active deal or referral link.
- `about.html` (`/about`) — About page: what the site is, who runs it (brand-level, @BeastModeBass), editorial standards, how it's funded, contact. Has AboutPage + Organization JSON-LD (the site's main Organization schema, `@id` https://plurgasm.com/#organization). Linked from every footer (`footer-legal`).
- `partners.html`, `submit.html`, `submit-article.html`, `safety.html`, `privacy.html`, `terms.html`
- `festivals/` — hand-built festival detail pages (only some festivals have one; see `detailPage`)
- **JS** (all in `js/`):
  - `data.js` — **all site data** (festivals, brands, categories, blog, item filters, etc.)
  - `main.js` — homepage rendering + interactions (the big one)
  - `nav.js` — header + bottom nav, single source of truth (see below)
  - `search.js` — homepage hero search (indexes data entries, not pages)
  - `brand-ui.js`: brand card + modal for the category and brands pages (load after `data.js`)
  - `auth.js` — Supabase Google login; exposes `window.sb`
  - `saves.js` — save/unsave festivals (`window.PlurSaves`)
  - `views.js` — blog post view counts (live Supabase, merged with the backup below)
  - `view-snapshot.js` — **auto-generated** backup of view counts; load it before `views.js`
  - `generate-sitemap.js` (repo root) — regenerates `sitemap.xml`, the crawl-link blocks, **and the `/posts/` pages**
  - `build-posts.js` (repo root) — called by generate-sitemap.js; builds `/posts/<id>/index.html` from `blog-post.html`
  - `build-schedule.js` (repo root) — called by generate-sitemap.js; builds the 2027 schedule on `calendar.html` from festival data.
    Status comes from `dates`: "TBA"/"TBD" → Dates TBA, "(est)" → Expected, otherwise Confirmed. Only Confirmed festivals get
    Event schema (never mark unannounced dates as scheduled events). Don't invent or estimate dates: write
    `2027 dates TBA`. "Last updated" = last commit that touched js/data.js.
    Link to it with keyword anchor text: `/calendar#rave-schedule-2027` ("2027 rave schedule").
  - `event-schema.js`: `buildEventSchema(festival, organizers)`, the **only** place Event JSON-LD is built.
    `build-schedule.js` uses it for the `/calendar` graph and for every detail page (`GEN:EVENT-SCHEMA`
    markers before `</head>`, added automatically; empty while dates are TBA). Never hand-write or
    hand-edit Event JSON-LD. It reads these data.js fields:
    - `PLURGASM_DATA.organizers`: organizer name to official URL. Add only URLs you have opened and
      confirmed; a missing name falls back to the festival's `url`.
    - `tickets: { url, status, onSale, price }` (all optional): `status` is `onsale`, `presale`, `soldout`
      or `notyet` (the last outputs no availability). Use official sources only, never guess, and update it
      when sales change. `price` is a USD number, only if verified.
    - `headliners` (first 15 become `performer`; none means the festival itself), `address: { venue,
      street, locality, region, country }` (only when `location` isn't "Venue, City, ST"), and
      `eventStatus: 'postponed' | 'cancelled'`.
  - `update-view-snapshot.js` (repo root) — copies `post_views` into `js/view-snapshot.js`
  - `ping-indexnow.js` (repo root) — tells IndexNow (Bing, Yandex, …) which public pages changed. Run by the
    sitemap Action after every push; only sitemap URLs are sent; post pages count as changed only if the
    title/description/article changed (not just the "more posts" box). `--all` sends every sitemap URL,
    `--dry-run` prints without sending. **Never delete or rename `bf5e0d39385e4420857116e88f9a9424.txt`**
    in the repo root: it's the IndexNow key, and pings fail without it.
- `llms.txt` — summary for AI crawlers. Its Blog Posts list is **generated** (`GEN:LLMS-POSTS`); edit the rest by hand.

## Images
**Every new post or festival needs its own local image.** No hotlinks (`http…`) in `coverImage` or a
festival/event `image`, no image shared by two items, and never `og-default.webp` as a post cover.

Rules for photos:
- Free sources only: Unsplash, Pexels, Pixabay, or Wikimedia Commons (public domain or CC0 only). Open each
  photo's page and confirm its license. Skip Unsplash+ and any other paid photos.
- Never use Google Images, Instagram, news sites, festival websites, official posters, logos, or artist press photos.
- No close-ups of recognizable people. Crowds, lights, stages and gear are fine.
- Never use a photo that suggests it shows a specific event if it doesn't. Read the photo page's caption:
  many "generic" shots name a festival or artist.
- Don't use the same photo twice.
- Log every photo in `images/CREDITS.md`: file, photographer, page link, license, date downloaded.
- If you can't confirm a license or download a photo, make a graphic. News about a specific event
  (cancellations, bans, lineups, guides to one festival) gets a graphic, not a stock photo.

Blog covers: `images/blog/<post-id>.webp`, 1200x630, under 150 KB; set `coverImage: '/images/blog/<post-id>.webp'`.

Festival and event art: `node make-festival-art.js` makes whatever is missing
(`node make-festival-art.js <id> --force` redraws one). It uses sharp, opentype.js and
`assets/fonts/BebasNeue-Regular.ttf`.
- `images/festivals/<id>.webp` (1200x750, no text, dark bottom third): set as the festival's `image`.
- `images/og/<id>.webp` (1200x630, name, location, dates): share image for festivals with a detail page.
  Point the page's `og:image` and `twitter:image` to `https://plurgasm.com/images/og/<id>.webp`
  (event-schema.js already does this for JSON-LD).
- `images/events/<id>.webp` (square): set as the event's `image`.
- After a date change, redraw that festival with `--force` so the share image shows the new dates.
- Add the new venue to `SETTING` in the script if the guessed scene is wrong.
- Never copy a festival's logo, lettering, mascot or stage design.

## Script load order (important)
On the homepage `data.js` → `main.js` → `search.js` are loaded **in that order with `defer`** at the
end of `<body>`. `main.js` reads the globals `FESTIVALS`/`BRANDS`/`CATEGORIES` defined in `data.js`,
so data.js must stay first. `nav.js`, `auth.js`, `views.js`, `saves.js` are deferred in `<head>`.

## Homepage section flow (index.html)
Hero → Countdown strip → then sections:
1. **FESTIVALS** `#festivals` (grid/calendar toggle, vibe/region/month dropdowns, Near Me)
2. **SHOP RAVE BRANDS**, one merged section (Nov 2026): wrapper `#categories` with `<section id="brands">` inside
   (both old anchors land here). Order: Brand of the Month (`#botw`) → category icon tiles (`#cat-grid`) →
   "What are you looking for?" item filters → `#brand-filter-status` → `#brand-grid`. The **tiles are the
   category filter**: clicking one calls `pickCategory(cat)` → `filterBrands(cat)` (click again = all); the tile
   `href="/category?cat=…"` stays for crawlers and new-tab clicks. A "See all brands" link sits under the tiles, and
   "Browse All Brands" (`#brands-all-link`) under the grid goes to `/brands`, carrying the active category/item filter
   as `?cat=`/`?q=`. The homepage grid is a 6-card preview. There are no text category buttons anymore
   (`#brand-filters` was removed). Brand of the Month: visible label only; internal ids/classes/functions still
   use `botw` on purpose. Don't rename them.
3. **"From the Community" — RAVE NEWS & CULTURE** `#blog` (newspaper layout)
4. **CREATOR OF THE MONTH** `#creator`: one card (`#creator-card`) from `PLURGASM_DATA.creatorOfMonth`. This is the
   $10/month Creator Spotlight sold on `/partners#creator-spotlight`. Paid creators must have `sponsored: true`
   (adds the Sponsored label and `rel="sponsored"`). `active: false` hides the section. Keep it to one card.
> The numbered "Chapter NN" eyebrows and the scrolling marquee were removed in July 2026 —
> don't reintroduce them. The `.eyebrow` class itself is still used for non-numbered labels
> (e.g. "From the Community").

## Mobile homepage (768px and below)
Everything is scoped to `<body class="home">`; CSS is the last block in style.css, JS is `initHomeMobile()`,
`isHomeMobile()` and `applyMobileFestLimit()` in main.js. Desktop and other pages must not change.
- **Order** (CSS `order` inside `.home-flow`): Festivals, Blog, Shop Rave Brands, Creator of the Month, then footer. DOM order is
  still the desktop order. A new homepage section needs an `order` there.
- **Filters**: one set of controls for both layouts. `#fest-filter-toggle` shows/hides every `.fp-item` in
  `#festivals` (class `.filters-open`). On phones, picking a Type keeps Region/Month (desktop resets them), and
  "Clear all" is `clearFestFilters()`. A new filter needs: `.fp-item`, an `order`, a line in
  `updateFestFilterCount()` and in `clearFestFilters()`, and a `_festMobileExpanded = false` in its handler.
- **Cards**: 2 next upcoming (dated before TBA), `#fests-expand` toggles View All Festivals / Show Less.
- **Guides**: 4 shown, soonest first; the rest get `.guide-extra` (hidden by CSS only, links stay in the HTML).
- **More Recent Posts**: first 3 of the generated list, with thumbnail and date added by `decorateRecentPosts()`.
  One "All Posts" button under it (the header and sidebar links are hidden).
- **Shop Rave Brands**: compact by CSS only (short Brand of the Month, category tiles as rows, brand cards without
  description or IG button; the brand modal has both). `.botw > *` is what lifts text above the card's animated
  border, so anything inside the `display: contents` wrapper needs its own `z-index: 1`.
- **Phone-only elements** use class `.home-m`.
- 769 to 900px keeps the older `applyMobile*Limit()` behavior (3 festivals).

## Element-ID table (verified against current HTML)
Renders are wired by ID — a typo'd/missing container makes that render silently no-op.

**index.html**
| ID | Used by |
|----|---------|
| `splash`, `scroll-progress` | inline splash / progress bar |
| `site-nav`, `site-bottom-nav` | nav.js placeholders |
| `brand-modal`, `brand-modal-inner`, `brand-modal-content` | brand detail modal |
| `search-wrap`, `search-input`, `search-results`, `search-cycle-text` | hero search |
| `countdown`, `countdown-fest-name`, `countdown-fest-loc`, `countdown-fest-date`, `countdown-fest-link` | `initCountdown()` |
| `fest-grid`, `cal-view`, `fests-expand` | `renderFestivals()` / `renderCalendar()` |
| `fest-heading`, `fest-filter-toggle`, `fest-filter-actions`, `fest-type-filters`, `fest-filter-row` | mobile filter panel |
| `fest-guides`, `guides-more-btn` | `applyMobileGuideLimit()` |
| `fest-vibe-select`, `fest-region-select`, `fest-month-select` | festival filter dropdowns (Vibe/Region populated by `renderFestFilterPills()`; Month is static) |
| `near-me-btn`, `near-me-controls`, `near-me-status` | `toggleNearMe()` |
| `rave-cal-cta`, `rave-cal-cta-text`, `rave-cal-cta-link` | inline rave-calendar CTA (uses `window.sb`) |
| `cat-grid` | `renderCategories()` |
| `creator`, `creator-card` | `renderCreatorOfMonth()` |
| `blog-newspaper` | `renderBlog()` |
| `botw`, `botw-name`, `botw-cat`, `botw-desc`, `botw-ig`, `botw-url` | `renderBotw()` |
| `item-filters`, `item-clear-btn` | `renderItemFilters()` |
| `brand-grid`, `brand-filter-status` | `renderBrands()` / `filterBrands()` / `updateCategoryUI()` |
| `brands-all-link` | `updateBrandsAllLink()` |
| `btn-grid`, `btn-cal` | view toggle |

Other pages: `calendar.html` → `cal-output`, `fest-map`, `cal-vibe-select`, `cal-region-select`,
`cal-month-select`, `cal-organizer-select`,
`cal-near-me-btn/-controls/-status`, `artist-input/-results/-clear`, `fest-search-input/-results/-wrap/-cycle-text`.
`category.html` → `cat-page`, `cat-search`, `cat-result-count`, `cat-brand-grid` (+ shared brand-modal IDs).
`brands.html` → `brands-cat-grid`, `brands-grid`, `brands-result-count`, `brands-search`, `brands-filter-groups`,
`brands-rail`, `brands-filter-toggle`, `brands-ft-count`, `brands-clear` (+ shared brand-modal IDs).
`events.html` → `ev-list`, `ev-count`, `ev-more`, `ev-clear`, `ev-note`, `ev-search`, `ev-views`, `ev-sort`,
`ev-from`, `ev-to`, `ev-groups`, `ev-panel`, `ev-filter-toggle`, `ev-filter-count`.
`raves-near-me.html` → `nm-locate`, `nm-city`, `nm-status`, `nm-miles`, `nm-month`, `nm-genre`, `nm-map`, `nm-count`, `nm-list`, `nm-more`, `nm-states`.
`blog-post.html` → `post-main`, `post-body`, `more-section`, `more-posts-grid`.
`profile.html` → `profile-root`, `pf-signin-btn`, `pf-content`, `pf-cal-root`, `pf-cal-title`, `pf-cal-grid`, `pf-cal-daypanel`.
Nav (built by nav.js): `mobile-menu`, `hamburger`, `bottom-nav`, `auth-slot`.

## Data shapes (in js/data.js — don't rename fields, main.js depends on them)
Everything attaches to **`window.PLURGASM_DATA`**. Arrays are built as `const FESTIVALS/BRANDS/CATEGORIES/SOCIALS`
then assigned (`PLURGASM_DATA.festivals = FESTIVALS`, etc.).

- **Festivals** (`PLURGASM_DATA.festivals`): `id, name, tagline, location, dates, sortDate, endDate,
  days, age, type, typeLabel, genres[], desc, headliners[], url, featured, detailPage, region,
  organizer` (promoter string, e.g. `'Insomniac'` — or `null` when unknown; null never matches a
  specific organizer selection in the calendar filter, only "All organizers").
  Optional: `lat, lng` (needed for map + Near Me), `cardTheme{bg,border,glow,accent,label}`, `image`, `warning`
  (year off, hiatus or shelved: /events shows it as a note and hides the Tickets button),
  `address{venue,locality,region,country}` (when `location` doesn't parse as "Venue, City, ST").
  Every festival also needs `tags[]` for /events (see Event tags below).
  `sortDate`/`endDate` are **`YYYY-MM-DD` strings**. When `dates` says TBA they are only sort placeholders
  (last edition + 1 year); check `PLURGASM_DATA.isDateTBA(f)` before showing days, countdowns or calendar links.
- **Events** (`PLURGASM_DATA.events`, array `EVENTS`): smaller events for /events only (club shows, NYE
  parties, boat parties, tour stops). **Never copy a festival into it**; /events adds every festival itself.
  Fields: `id` (unique, kebab-case), `name`, `startDate`, `endDate` (optional), `venue`, `city`,
  `state` (2-letter US state or Canadian province), `artists[]` (optional), `ticketUrl`, `infoUrl`,
  `image` (optional, square), `lat`/`lng` (venue; needed for the pin and distance on /raves-near-me), `tags[]`, `organizer` (string or `null`). Dates are `YYYY-MM-DD`; leave
  `startDate` out if unannounced ("Dates TBA", no schema). **Only real, announced events.** There is a
  commented example above the array. Tag an entry `Festival` to give it Festival schema instead of MusicEvent.
- **Event tags** (`tags[]` on both `FESTIVALS` and `EVENTS`; exact spelling):
  Type: `Festival`, `Club Show`, `NYE`, `Camping`, `Boat Party`, `Tour`.
  Genre: `Bass`, `Dubstep`, `Riddim`, `House`, `Techno`, `Trance`, `Drum & Bass` (not `DnB`, which is the
  separate `genres` field). Scene: `Boston` (Greater Boston shows), `East Coast` (Maine to Florida). Any other tag appears in a "More" filter row. Don't guess: if a festival's genre
  or camping isn't clear from its lineup, brand or official info, leave it at `Festival`.
  Filter chips only appear for tags, states and organizers that exist in the data.
- **Brands** (`PLURGASM_DATA.brands`): `id, name, badge, cat, badgeCls, priceCls, price, ship, loc,
  style, tags[], desc, ig, url, featured, sortOrder`. Optional: `logo` (img URL; falls back to `badge`
  on error), `logoBlend` (CSS `mix-blend-mode` for that logo only, e.g. `'screen'` for art on a black
  background; homepage card and modal), `note`, `warning`, `amazonAffiliate` (set `true` when `url` is an Amazon Associates link: both
  brand modals, in main.js and brand-ui.js, then show the disclosure and mark the link `rel="sponsored"`).
  ⚠️ **`id` is required** — brand cards call `openBrandModal('${b.id}')`
  and the modal does `BRANDS.find(x => x.id === id)`; a brand with no `id` won't open. (Some legacy
  entries still omit it.)
- **Categories** (`PLURGASM_DATA.categories`): `id, label, icon` (+ optional `comingSoon:true`, and
  `parent` = another category's id when its brands should also be listed and counted under that one,
  e.g. `light-up-shoes` has `parent:'shoes'`). Filter and count brands with `brandInCategory(b, catId)`
  (data.js), never a bare `b.cat === catId`. A new category also needs entries in category.html
  (`CAT_DESCRIPTIONS`, `CAT_GLOWS`, `CAT_TITLE_CLS`) and the hardcoded dropdown in
  submit.html. (No more `count` field.)
- **Blog** (`PLURGASM_DATA.blogPosts`): `id, title, slug, author, authorHandle, date, category,
  coverImage, excerpt, body, published, featured`. `body` is an HTML template literal.
  Optional `shareImage`: `/images/og/<post-id>.webp`, 1200x630, title drawn on it. Used for og:image and
  twitter:image only (X, Discord, Facebook); without it `coverImage` is used. Never an SVG: X won't show one.
  Optional `seoTitle`: short version (≤ 60 chars, keep the keywords) used only for the `<title>` tag.
  Bing flags titles over 70 chars and Google cuts ~60. " — PLURGASM" is appended only if the total stays
  ≤ 65. The H1 and social share title keep the full `title`. **Add a `seoTitle` whenever `title` is over
  ~55 chars**; `generate-sitemap.js` prints a ⚠ warning for any post whose search title is still over 70.
  Categories: `festival-news, culture, fashion, safety, gear`.
- **Item filters** (`PLURGASM_DATA.itemFilters`): `[{ group, items:[{label, tag}] }]`. `filterByItem(tag)`
  sets `searchQuery` to the tag and re-renders brands (tags must match brand `tags[]`).
- Singletons: `PLURGASM_DATA.creatorOfMonth{name, handle, image, platform, profileUrl, blurb, sponsored, active}`, `PLURGASM_DATA.brandOfWeek{...}`.
- Helpers: `getFestivalGenres()` / `getFestivalRegions()` derive the homepage **and** calendar filter
  pills from the data (driven by `FEST_GENRE_ORDER`, `FEST_GENRE_LABELS`, `FEST_REGION_META`) so the
  two pages stay in sync. A new genre/region in the data shows up automatically.
  `getFestivalOrganizers()` does the same for the calendar's Organizer dropdown (unique non-null
  `organizer` values, alphabetical).

- Long guides can open with a table of contents: `<div class="post-toc" role="navigation" aria-label="In this guide">` with a `.post-toc-title` and a `<ul>` of `#anchor` links. Give each linked `<h2>` an id. Never use `<nav>` inside post bodies.

### Blog post id / URL convention
A blog post's `id` **is** its public URL: **`/posts/<id>/`** (canonical, in the sitemap).

- **Pre-built pages.** `generate-sitemap.js` → `build-posts.js` writes `/posts/<id>/index.html` for every
  published post, with the H1, real `<title>`, meta description, canonical, og tags, BlogPosting
  JSON-LD and the full article in the raw HTML (crawlers read raw HTML first). Template = `blog-post.html`;
  its JS still runs on top (`window.PLURGASM_POST_ID` set → skips re-render, keeps search/maps/views/etc.).
- **You still only edit `js/data.js`.** The `sitemap.yml` Action runs on **every push to main** (except the
  daily view-count backup): it rebuilds `/posts/`, the 2027 schedule, `llms.txt` and the sitemap, commits
  them with `[skip ci]`, then pings IndexNow. Manual run (Actions tab) pings every sitemap URL. Still run
  `node generate-sitemap.js` before pushing a new post so its page exists the moment it goes live.
  **Never hand-edit `/posts/*`** — changes are overwritten. Unpublished/deleted posts' pages are removed.
- **Old links keep working.** `/blog-post?id=X` forwards to `/posts/X/` (keeps `#section`) when X is in
  `PLURGASM_STATIC_POSTS` (the `GEN:STATIC-POSTS` block in blog-post.html). If a post has no page yet,
  blog-post.html renders it the old way.
- **Internal links:** link posts as `/posts/<id>/` (with `#anchor` after the slash). `build-posts.js`
  also rewrites any `/blog-post?id=` link inside post bodies on output.
- `blog-post.html` uses root-absolute asset paths (`/css/…`, `/js/…`) because it's also the template for
  pages one folder deep. Relative `coverImage` values are made absolute automatically.

- **Spanish posts (pilot).** Add an optional `es: { title, seoTitle, excerpt, body }` field to a post (same HTML
  structure as the English body, translated). `build-posts.js` then also writes `/es/posts/<id>/` with
  `lang="es"`, Spanish UI labels, `og:locale es_US`, and `hreflang` en/es/x-default links on **both** versions,
  plus a "Leer en español →" / "Read in English →" link. Spanish URLs go in the sitemap and IndexNow automatically.
  Rules: only add `es` for a real, reviewed translation (Google treats unreviewed machine translation as
  low-quality); when you edit an English post that has `es`, update the Spanish body too or it goes stale;
  keep the `<h2 id>` anchors identical so `#section` links work in both; no em dashes. Nav/footer stay
  English (nav.js). Translated so far: post-003 (PLUR 101), post-007 (packing list), post-009 (bass subgenres).

- **New posts: descriptive, keyword-rich slug ids.** For every NEW blog post, set `id` to a
  descriptive slug (e.g. `'cercle-cancels-mexico-festival'`), **not** a sequential number like
  `'post-012'`. Since the id is the public URL, a descriptive id gives better SEO and click-through
  than a numbered one.
- **`id === slug`.** Make the `id` match the post's `slug` field so there's no ambiguity.
- **Keep ids URL-safe:** lowercase, words separated by hyphens, no spaces, no special characters,
  no `.html`.

#### NEVER RENAME EXISTING IDS (critical)
- **Do NOT change the id of any already-published post.** Older posts use numbered ids
  (`post-001` … `post-011`); those URLs are already in `sitemap.xml` and likely indexed by Google.
- GitHub Pages is static with **no server-side redirects**, so a renamed id breaks the old URL with
  no way to 301 it — losing ranking equity and breaking any external links. The minor inconsistency
  between old numbered ids and new descriptive ids is **acceptable and must be left as-is**.
- If a task ever asks to "clean up" or "standardize" old post ids, **flag this rule and stop** rather
  than renaming. This applies to `/posts/<id>/` too: the id is the folder name.

## main.js — function inventory (renderers + handlers)
Renderers: `renderFestivals`, `renderCalendar`, `renderFestFilterPills`, `renderCategories`,
`renderItemFilters`, `renderBrands`, `renderBlog`,
`renderBotw`, `renderCreatorOfMonth`.
Festival logic: `getFilteredFests`, `getDaysBadge`, `festDetailHref`, `festPlaceholderClass`,
`googleCalUrl`, `haversineDistance`, `getNextFestival`.
Filters/handlers: `filterFests`, `filterGenre`, `filterRegion`, `filterMonth`, `filterBrands`, `pickCategory`, `updateCategoryUI`,
`filterByItem`, `setView`, `refreshFestView`, `expandFests`, `updateBrandsAllLink`, `toggleNearMe`,
`setDistance`, `toggleItemGroup`, `priceChipClass`.
Brand modal: `openBrandModal`, `closeBrandModal`, `shareBrand`.
Init (in `DOMContentLoaded`): runs
`renderFestFilterPills → renderFestivals → renderCategories → renderBrands → … → initCountdown,
initCountUp, initScrollAnimations, initBottomNav`. Mobile-only `applyMobile*Limit()`
helpers cap visible cards (see "Mobile homepage").

## Nav — single source of truth
Header, mobile menu, and bottom nav are defined **only in `js/nav.js`** (`NAV_LINKS`, `MOBILE_LINKS`,
`BOTTOM_ITEMS`). Pages just include `<div id="site-nav"></div>` and `<div id="site-bottom-nav"></div>`;
nav.js fills them on `DOMContentLoaded`. **Never edit nav markup in individual HTML pages.**

## Supabase (auth.js + saves.js + views.js + main.js)
- `auth.js` creates the client and sets `window.sb` (Google OAuth). Other scripts reuse `window.sb`;
  they poll briefly for it because `auth.js` may init after them.
- Tables/RPCs in use: `saved_festivals` (profile rave-calendar),
  `post_views` + RPC `increment_post_view`.
  Unused since Dec 2026: table `votes` and RPC `get_vote_counts` (old creator upvotes).
- **View count backup.** `.github/workflows/view-snapshot.yml` runs `update-view-snapshot.js` daily
  (and on demand from the Actions tab) and commits `js/view-snapshot.js`. Every count shown is
  `max(live, snapshot)`, so numbers never drop, and if Supabase is down the snapshot is shown instead.
  The script never lowers a backed-up number. Don't hand-edit the snapshot. Pages that show counts
  (`blog.html`, `blog-post.html`, `partners.html`) load `view-snapshot.js` then `views.js`.
  The partners page "Article Views" stat (`#p-stat-views`) stays hidden until a real total exists.
- **Partners page stats must come from real data.** Never estimate or round up. "Monthly Search Impressions"
  (16K+) is Google Search Console + Bing Webmaster Tools, last updated December 17, 2026. Impressions are
  search result appearances: never call them visitors, visits, views, users or reach. Update the date range
  under the stats along with the number. Brand and festival counts are hardcoded round-downs of unique ids
  in `PLURGASM_DATA.brands` / `.festivals` (44 and 64 on December 17, 2026), since the page doesn't load data.js.

---

## Gotchas / recurring errors (read this before debugging)
- **ID mismatch silently kills a render.** Every `render*()` does `getElementById(...); if(!el) return;`.
  A renamed/missing container = blank section, no error. Check the ID table above first.
- **Data must attach to `window.PLURGASM_DATA`.** Adding a `const FOO = [...]` in data.js does nothing
  until you also assign `PLURGASM_DATA.foo = FOO` (or push into an existing array). main.js reads the
  globals/`PLURGASM_DATA`, never the file.
- **`calendar.html` reads `window.PLURGASM_DATA.festivals`, not a bare `FESTIVALS`.** The bare `const
  FESTIVALS` is scoped to data.js. On the calendar page use `(window.PLURGASM_DATA && PLURGASM_DATA.festivals) || []`.
- **Header is full.** The desktop nav links (seven since the Rave Map link, Dec 2026) only fit because of the 901 to 1439px rules under `.nav-cta`
  in style.css. Check those widths before adding or renaming a link.
- **UTC date off-by-one.** `new Date('2026-05-30')` parses as **UTC midnight**, so in US timezones it
  renders as the day *before*. Existing code dodges this by either appending `T00:00:00Z` and reading
  UTC parts, or by string-splitting (`f.sortDate.split('-')` → `[YYYY,MM,DD]`). When you display a
  `YYYY-MM-DD`, split the string or parse it as **local** — don't trust a bare `new Date(str)`.
- **Apostrophes in data.js strings.** Many names/descs contain `'` (e.g. `Alpe d'Huez`, `Cook's
  Valley`, `Barry Can't Swim`). In single-quoted JS strings escape it (`d\'Huez`) or switch that
  string to double quotes. An unescaped apostrophe breaks the whole `data.js` parse → **every** render
  dies (blank homepage).
- **No em dashes in copy** on the brands pages; brand text fields in `BRANDS` are em-dash free, keep them that way.
- **Template-literal escaping.** Card/modal HTML is built with backtick templates. Don't put a raw
  backtick or unescaped `${` in user-facing strings, and remember onclick attributes embed values via
  `'${...}'` — an apostrophe in that value will break the attribute.
- **`stopPropagation` on inner buttons.** Cards are clickable (`onclick="openBrandModal(...)"` /
  `window.open(...)`). Any button/link *inside* a card (IG link, save heart, etc.) must call
  `event.stopPropagation()` (and `preventDefault()` where it's a link) or the card's click fires too.
- **Brand without `id` won't open.** See Brands shape above — card onclick passes `b.id`; no id → `openBrandModal('undefined')` → no match → nothing happens. Give every brand a unique `id`.
- **Supabase RLS needs matching policies per operation.** A working `SELECT` doesn't imply `INSERT`/
  `DELETE` work. Saves (`saved_festivals`) do insert **and** delete; if a policy
  is missing the call fails silently (caught + logged). When saves "don't stick," check RLS
  policies cover the exact operation for the authed user, not just read.
- **Cache / hard-refresh before assuming a fix failed.** GitHub Pages + the browser cache JS/CSS
  aggressively. After pushing, hard-refresh (Ctrl/Cmd+Shift+R) and give Pages ~30s before concluding
  a change didn't work.

## Conventions
- **Genre strings** (exact, used in `festivals[].genres` and the vibe pills): `EDM`, `House`, `Techno`,
  `Bass`, `Trance`, `Dubstep`, `Psychedelic`, `Hip-Hop`, `Jam` (displays as "Jam / Folk"), `DnB`,
  `Riddim`, `Industrial`, `Experimental`, `Indie`, `Rock`. Match casing/hyphenation exactly (`Hip-Hop`,
  `DnB` — not `Drum & Bass`).
- **Region values**: `northeast`, `southeast`, `midwest`, `west`, `southwest`, `canada`,
  `international` (labels live in `FEST_REGION_META`).
- **Festival `type`** (drives the homepage All/Mega/Regional/International filter and the card badge): only
  `mega` (biggest flagship festivals), `regional` (smaller/local) or `international` (outside the US and Canada).
  The card badge comes from `type` via `TYPE_LABELS` in main.js ("Mega Festival" / "Regional" / "International"),
  so it always matches the filter. Keep `typeLabel` set to that same text. "Underground", "World", "East Coast",
  "Bass Festival" etc. were retired in Nov 2026 to keep it simple; use genre tags for that kind of detail.
- **Brand `cat`**: `fem-clothing`, `male-clothing`, `shoes`, `light-up-shoes`, `accessories`, `kandi`, `jerseys`,
  `events` (coming-soon categories: `supplements`, `gear`, `lights`, `wellness`).
- **`badgeCls`**: `b-cyan`, `b-pink`, `b-purple`, `b-green`, `b-amber`.
  **`priceCls`**: `price-budget`, `price-mid`, `price-high`, `price-luxury`, `price-varies`.
- **Naming/casing**: brand `name` in ALL CAPS; festival `name` ALL CAPS; `id`/`slug`/`tag`/`cat` in
  kebab-case; CSS colors via `var(--name)`. IG handles include the leading `@`.
- **Git workflow**: work happens **directly on `main`** — no feature branches / PRs. Sync first
  (`git fetch origin main && git checkout main && git pull origin main`), make the change, then
  run the **Session End Template**:
  `node generate-sitemap.js && git add -A && git commit -m "..." && git push origin main`.
  Pages auto-deploys in ~30s.
- **After adding or editing a published blog post**, run `node generate-sitemap.js` **before
  committing** so `sitemap.xml` and the `/posts/<id>/` pages stay in sync.
- After adding/removing festival detail pages or static routes, regenerate `sitemap.xml` with
  `node generate-sitemap.js`.
