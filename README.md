# matex.pro

The Matex website: plain HTML, CSS and JavaScript, no build step.

| File | What |
|---|---|
| `index.html` | The home page (`/`) |
| `plan/index.html`, `story/index.html`, `legal/index.html` | Plan (`/plan`), Our Story (`/story`), and the privacy policy and terms (`/legal`, with `#privacy` and `#risk`): a folder with an `index.html` each, so addresses have no `.html`. GitHub Pages adds the closing slash (`/plan/`). The terms are the app's own: change both together |
| `404.html` | Page not found |
| `assets/site.css`, `assets/site.js` | Style and motion |
| `assets/fonts/` | Hedvig Letters Serif and BDO Grotesk (SIL Open Font License) |
| `assets/img/` | Logo, phone frame and app screens (demo data, paper account) |
| `favicon*`, `apple-touch-icon.png` | Icons |

Every page has the same header, phone menu and footer, with links from the site root (`/plan/`, `/#features`, `/legal/#privacy`) and assets from `/assets/`, so they work from any folder. A new page: copy a folder, change its title, description and `<main>`, and add it to the header, phone menu and footer of every page.

*Get Started* and *Sign up* open the early-access pop-up (`#early`, on every page; `site.js`): the website doesn't link to the app. The alert cards on the home page name Priya, Autul, Rajesh and Dipankar, who work with us and use Matex.

To look at it locally: `python3 -m http.server 8690` in this folder, then http://127.0.0.1:8690.
