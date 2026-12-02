# matex.pro

The Matex website: plain HTML, CSS and JavaScript, no build step.

| File | What |
|---|---|
| `index.html` | The whole site on one page. The menu and footer link to its sections, never to a `.html` page: `#features`, `#plan`, `#how`, `#questions`, `#story` (Our Story), `#legal` (with `#privacy` and `#risk`). The terms are the app's own: change both together |
| `views.html`, `changelog.html`, `legal.html` | Old addresses only: each forwards to its section (`#plan`, `#story`, `#legal`, keeping a `#clause`), so old links and search results still work |
| `404.html` | Page not found, with the same links (as `/#…`, so they work from any address) |
| `assets/site.css`, `assets/site.js` | Style and motion |
| `assets/fonts/` | Hedvig Letters Serif and BDO Grotesk (SIL Open Font License) |
| `assets/img/` | Logo, phone frame and app screens (demo data, paper account) |
| `favicon*`, `apple-touch-icon.png` | Icons |

To look at it locally: `python3 -m http.server 8690` in this folder, then http://127.0.0.1:8690.
