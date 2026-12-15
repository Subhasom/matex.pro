# matex.pro

The Matex website: plain HTML, CSS and JavaScript, no build step.

| File | What |
|---|---|
| `index.html` | The home page (`/`) |
| `plan/index.html`, `story/index.html`, `legal/index.html` | Plan (`/plan`), Our Story (`/story`), and the privacy policy and terms (`/legal`, with `#privacy` and `#risk`): a folder with an `index.html` each, so addresses have no `.html`. GitHub Pages adds the closing slash (`/plan/`). The terms are the app's own: change both together |
| `404.html` | Page not found |
| `assets/site.css`, `assets/site.js` | Style and motion |
| `assets/fonts/` | Hedvig Letters Serif and BDO Grotesk (SIL Open Font License) |
| `assets/img/` | Logo, phone frame and app screens (demo data, paper account; how they're made is below) |
| `favicon*`, `apple-touch-icon.png` | Icons |

Every page has the same header, phone menu and footer, with links from the site root (`/plan/`, `/#features`, `/legal/#privacy`) and assets from `/assets/`, so they work from any folder. A new page: copy a folder, change its title, description and `<main>`, and add it to the header, phone menu and footer of every page.

*Sign In* links to the app, https://app.matex.pro (header, phone menu and footer of every page). *Get Started* opens the early-access pop-up (`#early`, on every page; `site.js`). The Plan page shows the weekly prices: Minimal ₹599, Standard ₹999, Pro ₹1,999. The alert cards on the home page name Priya, Autul, Rajesh and Dipankar, who work with us and use Matex.

The app screens (15 Dec 2026) come from a local copy of the app on throwaway data: a sample user (Sam, so the profile icon shows S) with a Paper account, shown as during market hours, captured in a headless Chrome at 393 × 800 at 2x under the iPhone status bar strip (104 px) of the first screens, so each is 786 × 1704. The sample profits are 1.5 times those of the first screens. The lock screen is a mock-up drawn on the first one's background. The footer says the screens show demo data from a paper account: keep that line.

To look at it locally: `python3 -m http.server 8690` in this folder, then http://127.0.0.1:8690.
