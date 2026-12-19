# Decisions (decision: why)

## Architecture
- Custom hybrid WordPress theme: hand-built PHP for showpiece pages, Gutenberg for blog posts, custom post types for everything the team edits.
- Prototype rendered by a small Node script from JS template functions into static HTML: each partial maps one-to-one to a `template-parts/` file and pages read without JavaScript.
- Vite multi-page build, one HTML file per URL: every existing address keeps working and nothing depends on a router.
- All words in `data/*.json`: the same fields become custom fields, and nothing lives only in code.
- Per-page CSS inlined at build: no render-blocking request.
- JavaScript split per section and loaded only when the section nears the screen: most pages ship a few kilobytes.
- Image sizes recorded in `data/images.json`: the site builds without the raw uploads, and every image has dimensions.

## Content and information architecture
- Six service pages; CRO folded into Website, retention and lifecycle into Performance Marketing.
- "Website Development and Maintenance" shown as "Website Development & CRO": clearer for search, URL unchanged from the brief.
- UGC and Pulse are link-out cards only, opening in a new tab with `rel="noopener"`.
- New `/work/` page built from `data/work.json`: published case-study numbers in one filterable place, linking to the original posts.
- Missing figures stay as visible placeholders: no invented results.
- Service copy drafted where the live site had none, flagged in `services.json` for approval.
- Blog posts keep their root-level slugs, dates, titles and canonicals: search equity is the priority.
- Old `/about` and `/blog/` links inside posts rewritten to the real URLs: avoids 404s.
- `/brew-with-us/` keeps its job-listing and application role: it is already indexed.
- Blenco demo content ignored: only BCM's own words and media are used.

## Design
- Near-black and one gold accent, with one cream band per long page for rhythm.
- Hanken Grotesk for everything, Cormorant italic for the accent phrase: both already belong to the brand.
- DM Sans dropped: it was never used.
- Wordmark set as text: sharp at any size and no image request.
- Client logos flattened to one light tone: forty different colours fought the page.
- One WebGL moment (coffee crema on the home hero); service heroes use lightweight 2D canvas.
- WebGL only on capable desktops with a fine pointer; everyone else gets a poster rendered from the same shader.
- Three.js used directly with one renderer and one loop: smaller and easier to port than a wrapper.

## Motion
- CSS drives the intro, so headlines never wait for a script.
- Preloader once per session and under 1.2 s: it must never become a toll gate.
- Lenis on fine pointers only: touch scrolling stays native.
- Pinned spend-to-revenue sequence on desktop only; a plain list on phones.
- Custom cursor and magnetic buttons on fine pointers only.
- Cross-document View Transitions, with a small fallback that never blocks a click.
- Reduced motion removes movement and keeps every word and number.

## Performance and accessibility
- Below-fold sections use `content-visibility` on phones only: cut load blocking from about 650 ms to near zero; desktop is left alone so pinned sections measure correctly.
- Headlines are split for animation only as they approach: avoids measuring all of them at load.
- Hero lead text is never faded from invisible and headline words start partly visible: it counts as painted at once.
- Italic hero font preloaded on home: stops a layout shift when it arrives.
- Video poster fetched when the reel is near; favicon reduced to 6 KB.
- Canvas art starts after load and draws at half rate on touch devices.
- Phones filter the work grid without the Flip animation: tap response went from 296 ms to 56 ms.
- Native `<details>` for FAQs: keyboard and screen reader support for free.
- Without JavaScript the header becomes a plain wrapping menu and dead controls are hidden.

## Kept out on purpose
- Forms show a "not sending yet" notice instead of pretending to submit.
- No analytics, pixels or third-party scripts in the prototype: add them in WordPress with consent.
