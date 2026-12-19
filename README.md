# Blackcoffee Media website prototype

```
npm install
npm run dev        # live editing, http://localhost:5173
npm run build      # static site in dist/
npm run preview    # serve dist/ at http://localhost:4180
```

| Command | Does |
|---|---|
| `npm run check` | structure, SEO and link checks on `dist/` |
| `npm run qa` | screenshots and console check of every page (needs `preview` running) |
| `npm run placeholders` | rewrites `docs/placeholders.md` |
| `npm run import` | refreshes posts, team, clients and legal text from the live site |
| `npm run images` | rebuilds `public/media/` (needs `reference/`) |
| `npm run posters` | re-renders the hero poster and share image (needs `preview` running) |

`npm run import` overwrites those data files, so keep hand edits elsewhere. `qa` and `posters` use the installed Google Chrome.

Edit words in `data/`, layout in `src/partials/` and `src/pages/`. Notes are in `docs/`.
