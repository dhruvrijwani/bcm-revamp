# Redirect map

**No existing URL has changed, so no redirects are required.** Every published page and post on the live site and in the 1 August export is built at the same address.

## Kept as they are
`/`, `/about-us/`, `/our-team/`, `/services/`, `/contact/`, `/blogs/`, `/careers/`, `/brew-with-us/`, `/privacy-policy/`, `/terms-and-conditions/`, all 59 posts at their root slugs, the four `/category/…/` archives, both `/author/…/` archives, and `/wp-content/uploads/2025/09/Festive_Report-2.pdf`.

## New URLs (nothing to redirect)
| New URL | Reason |
|---|---|
| `/services/performance-marketing/` | dedicated service page |
| `/services/social-media-management/` | dedicated service page |
| `/services/seo-aeo-geo/` | dedicated service page |
| `/services/website-development-maintenance/` | dedicated service page |
| `/services/content-creative/` | dedicated service page (AI creatives sit inside it) |
| `/services/retention-lifecycle/` | dedicated service page |
| `/services/affiliate-marketing/` | dedicated service page |
| `/styleguide/` | internal reference, `noindex`, not for production |

## Links corrected inside post and legal text
| Old link | New link | Reason |
|---|---|---|
| `/about`, `/about/` | `/about-us/` | old address does not exist |
| `/blog/` | `/blogs/` | old address does not exist |

## To check before launch
| URL | Issue | Suggested action |
|---|---|---|
| `/sitemap/` | 404 on the live site | 301 to `/sitemap.xml` if anything links to it |
| `/about`, `/blog/` | may be linked from outside | 301 to `/about-us/`, `/blogs/` |
| `/feed/` and category feeds | not part of a static prototype | WordPress serves them as before |
| Old PHP-site addresses | not available in the reference files | export the 404 and "not indexed" reports from Search Console and map each to the closest page |

The last row matters most for the lost leads: it needs Search Console access, which this prototype did not have.

## Prototype addresses dropped (never live, nothing to redirect)
| Address | Why |
|---|---|
| `/work/` | The live "Our Work" link goes to `/blogs/`; case studies live in the blog under Success Stories. |
| `/services/ai-creatives/` | AI creatives are part of Content & Creative, not a service of their own. |
