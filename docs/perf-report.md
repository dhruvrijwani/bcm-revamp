# Performance report

Measured 19 December 2026 on the production build (`npm run build`, `vite preview`) on a Windows laptop. Lighthouse 12.8.2, mobile preset (simulated slow 4G, 4x CPU). These are lab numbers; re-measure on the real host.

## Lighthouse mobile
| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS | Transfer |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 98 | 100 | 100 | 100 | 1.6 s | 2.3 s | 20 ms | 0 | 205 KiB |
| `/services/performance-marketing/` | 100 | 100 | 100 | 100 | 1.3 s | 1.5 s | 20 ms | 0 | 137 KiB |

## Budgets
| Budget | Target | Result |
|---|---|---|
| LCP | under 2.5 s | 2.3 s home, 1.5 s service: pass |
| CLS | under 0.1 | 0: pass |
| INP | under 200 ms | taps measured at 40 to 184 ms on a 4x throttled phone viewport: pass, lab proxy only |

INP is a field metric. The nearest lab check was event timing for real taps: menu open, filter, FAQ and marquee pause. The first menu open (168 to 184 ms) has the least headroom.

## First run, and what fixed it
| Page | Before: perf, LCP, TBT | Main causes |
|---|---|---|
| `/` | 81, 2.2 s, 670 ms | layout of the whole page at load; forced reflow |
| service | 81, 2.6 s, 640 ms | canvas animating during load; all headlines split at once |

Fixes are listed in `decisions.md` under "Performance and accessibility".

## Weight (gzip)
| File | Size | When |
|---|---|---|
| main script | about 3 KB | every page |
| GSAP core and plugins | about 41 KB | idle, for headline and scroll effects |
| Three.js core and renderer | about 130 KB | capable desktops only, home hero |

## Other checks
- 84 pages at desktop and mobile: no console errors or warnings, no failed requests, no horizontal overflow.
- Static check: 84 pages, 5,336 internal references, 0 problems (one H1, heading order, alt text, image dimensions, unique ids, title, description, canonical, links and anchors, `noopener`).
- JavaScript off: content readable, menu wraps, inactive controls hidden.
- Reduced motion: no movement, all content present.
- Keyboard: skip link, visible focus, mega-menu open and close with focus return, FAQ, mobile menu with the page behind made inert.

## Not measured
- Real phones, Safari and Firefox. Test these before launch.
- The WebGL hero's frame rate on low-end desktop graphics.
- Field data (CrUX), which only exists after launch.

## Run it again
```
npm run build
npm run preview        # in a second terminal
npm run check
npm run qa
npx lighthouse http://localhost:4180/ --view
```
