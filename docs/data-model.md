# Data model

Every word on the site comes from `data/*.json`. The last column is where it lives in WordPress (field groups in ACF terms).

| File | Holds | WordPress home |
|---|---|---|
| `services.json` | 6 services | CPT `bcm_service` + group **Service** |
| `faqs.json` | questions per service | repeater `faqs` on `bcm_service` |
| `work.json` | 13 case studies | CPT `bcm_case` + group **Case study** |
| `clients.json` | 46 logos | CPT `bcm_client` + group **Client** |
| `team.json` | 26 people | CPT `bcm_person` + group **Person** |
| `testimonials.json` | 6 quotes | CPT `bcm_testimonial` + group **Testimonial** |
| `jobs.json` | open roles | CPT `bcm_job` + group **Job** |
| `posts.json`, `categories.json` | 59 posts, 4 categories | core posts and categories (Gutenberg) |
| `legal.json` | privacy, terms | core pages (Gutenberg) |
| `pages.json` | copy for showpiece pages | group per page template |
| `site.json` | contacts, offices, social, link-outs | options page **Site** |
| `nav.json` | menus and mega-menu labels | nav menus + options page |
| `images.json` | generated: sizes and formats | not needed; the media library does this |

## Field groups

### Service (`services.json`)
| Field | Type | Notes |
|---|---|---|
| `slug`, `name` | text | post slug and title |
| `short` | text | one line for the mega-menu and cards |
| `flagship` | boolean | marks Performance Marketing |
| `draft` | list | parts still needing approval (prototype only) |
| `seo.title`, `seo.description` | text | |
| `hero.eyebrow`, `hero.h1`, `hero.answer` | text | `answer` is the 40 to 60 word direct answer |
| `capabilities[]` | repeater: `title`, `text`, `items[]` | |
| `process.title`, `process.steps[]` | repeater: `title`, `text` | |
| `results.title`, `results.items[]` | repeater: `value`, `prefix`, `suffix`, `label`, `case` | a `[[PLACEHOLDER]]` string in `value` renders as a chip |
| `showcase` | group, by `type` | `performance`, `social`, `seo`, `website`, `ai`, `affiliate`; each has its own fields |
| `cases[]` | relationship → `bcm_case` | by slug |
| `related[]` | relationship → `bcm_service` | |
| `cta.title`, `cta.text` | text | |

### Case study (`work.json`)
`slug` (the matching blog post slug), `client`, `headline`, `services[]` (relationship), `sector`, `value`, `label`. Cover image comes from the related post.

### Client (`clients.json`)
`name` (title), `logo` (image).

### Person (`team.json`)
`name`, `role`, `photo`, `alt`, `leadership` (boolean), `linkedin`, `bio`.

### Testimonial (`testimonials.json`)
`name`, `role`, `company`, `quote`.

### Job (`jobs.json`)
`slug`, `title`, `type`, `location`, `level`, `requirements[]`, `ctc`, `active` (boolean).

### Post (`posts.json`)
`slug`, `url`, `title`, `date`, `modified`, `categories[]`, `image`, `imageAlt`, `readingMinutes`, `seo.{title,description,canonical}`, `excerpt`, `body` (HTML). In WordPress these already exist; no import is needed.

### Site options (`site.json`)
`name`, `legalName`, `origin`, `tagline`, `description`, `logo`, `icon`, `showreel`, `email`, `phone`, `phoneHref`, `foundingYear`, `newsletter.{title,label,button}`, `social[]`, `offices[]` (`city`, `label`, `street`, `region`, `postalCode`, `gst`), `linkOuts[]` (`id`, `name`, `url`, `short`, `text`, `cta`).

UGC (`https://ugc.blackcoffee.media`) and Pulse (`https://pulse.blackcoffee.media`) live only in `linkOuts`. Change the address there and every card and menu follows.

### Page copy (`pages.json`)
One object per template: `home`, `services`, `work`, `about`, `team`, `blog`, `contact`, `careers`, `jobs`, `notFound`, `common` (shared labels).

## Images
Data refers to an upload path such as `2026/07/Container-4.png`, or `{ "media": "...", "crop": "x,y,w,h" }`. `npm run images` turns those into `public/media/` files.
