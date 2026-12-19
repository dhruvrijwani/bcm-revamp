# Motion system

Idea: coffee. Things pour in, settle, and stir between states.

## Tokens (`src/css/tokens.css`)
| Token | Value | Use |
|---|---|---|
| `--ease-pour` | `cubic-bezier(.16, 1, .3, 1)` | entrances and hovers: fast start, long settle |
| `--ease-stir` | `cubic-bezier(.76, 0, .24, 1)` | transforms between states, line drawing, preloader |
| `--d-1` | 180 ms | colour and small feedback |
| `--d-2` | 450 ms | menus, buttons, cards |
| `--d-3` | 900 ms | reveals |
| `--stagger` | 70 ms | between words, lines and siblings |

## Rules
1. Animate transform, opacity and clip-path only.
2. Content is visible without JavaScript. Hidden starting states sit behind `.js`.
3. The first screen never waits for a script.
4. Anything continuous pauses off screen.
5. Reduced motion means no movement, same content.
6. Motion never delays a click or a page change.

## Where each pattern lives
| Pattern | Trigger | Code |
|---|---|---|
| Intro word rise | load (CSS) | `.rise` in `components.css` |
| Scroll reveal | entering view | `[data-reveal]`, `core/reveal.js` |
| Line drawing | entering view | `[data-draw]` |
| Headline line reveal | near view | `[data-split]`, `core/split.js` |
| Preloader | first page of a session, home | CSS only |
| Scroll progress | scroll (CSS scroll timeline) | `.progress` |
| Magnetic buttons, cursor | fine pointer | `core/pointer.js` |
| Smooth scroll | fine pointer | `core/smooth.js` (Lenis on the GSAP ticker) |
| Page transition | navigation | View Transitions; `core/transitions.js` fallback |
| Crema hero | capable desktop | `webgl/crema.js`, `webgl/renderer.js` |
| Service hero art | visible | `art/<slug>.draw.js` on one shared canvas loop |
| KPI counters | fully visible | `sections/counters.js` |
| Logo marquee | visible; has a Pause button | `sections/marquee.js` |
| Spend-to-revenue sequence | pinned on desktop | `sections/sequence.js` |
| Ad wall parallax | scroll | `sections/wall.js` |
| Search to AI answer | visible | `sections/query.js` |
| Reels | hover or tap | `sections/reels.js` |
| Browser scroll-through | scroll | `sections/browsers.js` |
| Before/after | drag or keys | `sections/compare.js` |
| Affiliate flow | visible (CSS) | `sections/affiliate.css` |
| Work and blog filtering | click | `sections/filter.js` |
