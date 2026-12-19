# Audit of the current site (December 2026)

Sources: `reference/live/` (saved pages and REST data), `reference/export/` (WordPress export, 1 August 2026), `reference/blenco-theme/`, `reference/media/`.

## Platform
- WordPress with the Blenco theme, child theme and Elementor. Launched July 2026.
- Traffic concern: the old PHP site brought about 40 to 50 leads a month, the current one fewer than 50 in five months.

## Brand tokens found on the live home page
| Token | Value | Used in the prototype as |
|---|---|---|
| Near-black | `#111111`, `#0b0b0b` | `--c-bg #0e0c0b` and two raised surfaces |
| Gold ("coffee" in the wordmark) | `#c4a370` | `--c-accent`, the only accent |
| Sans | Hanken Grotesk (Roboto also loads) | `--f-sans`, self-hosted |
| Serif | Cormorant Garamond | italic accent only |

The live page also requests Roboto, Roboto Slab and Archivo. The prototype drops them.

## Logos
- Wordmark: `2026/07/Main-Logo-2-BCM-Dark-BG.png`. Rebuilt as live text in the two brand colours.
- Favicon source: `2026/08/cropped-ChatGPT-Image-Aug-8-2026-01_40_50-PM-270x270.png`.
- Client logos: 46 (`data/clients.json`), redrawn in one light tone. Three have no name (see placeholders).

## Copy by page
| URL | Saved text | Notes |
|---|---|---|
| / | `reference/live/home.txt` | hero, stats, services, testimonials, client logos |
| /about-us/ | `about-us.txt` | story, principles, why clients stay |
| /our-team/ | `our-team.txt` | 26 people |
| /services/ | `services.txt` | summary only, no per-service pages |
| /contact/ | `contact.txt` | form and two offices |
| /careers/ | `careers.txt` | culture copy |
| /brew-with-us/ | `brew-with-us.txt` | one open role |
| /blogs/ | `posts.json`, `categories.json` | 59 posts, 7 Oct 2020 to 11 Aug 2026 |
| /privacy-policy/, /terms-and-conditions/ | matching `.txt` | carried over in full |

## Media inventory (`reference/media/uploads/`, images and video only)
| Type | Files |
|---|---|
| PNG | 1,396 |
| JPG/JPEG | 545 |
| WebP | 411 |
| SVG | 62 |
| AVIF | 11 |
| GIF | 8 |
| MP4 | 6 |

Most of these are WordPress size variants. The build takes 156 sources (logos, portraits, post covers, in-article images, artwork crops) and writes AVIF/WebP to `public/media/`, recorded in `data/images.json`.

## Problems carried into the rebuild
- One page lists every service, so no service can rank on its own.
- Old in-article links point to `/about` and `/blog/`.
- `/sitemap/` returns 404 on the live site.
- Two published case-study figures are unclear (Krā, Chalo). See `placeholders.md`.

## Not copied, on purpose
`wp-config.php`, environment files, database dumps, backups, keys, plugin archives and uploaded CVs or documents.
