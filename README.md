# matex.pro

The Matex website: plain HTML, CSS and JavaScript, no build step.

| File | What |
|---|---|
| `index.html` | The home page (`/`) |
| `pricing/index.html`, `story/index.html`, `legal/index.html` | Pricing (`/pricing`; it was Plan at `/plan` until 15 Dec 2026, with no forwarder), Our Story (`/story`), and the privacy policy and terms (`/legal`, with `#privacy` and `#risk`): a folder with an `index.html` each, so addresses have no `.html`. GitHub Pages adds the closing slash (`/pricing/`). The terms are the app's own: change both together |
| `strategies/index.html` | Strategies (`/strategies`, Jan 2027): the eight strategies by name in boxes of the same height, one plain line each, in order of their total profit from 1 Nov to 30 Dec 2026 (1 lot, default settings, after charges, option prices estimated as in MATEX's README under Strategy 4, *Tests*), shown short, like +₹41.8K. The note under the boxes says which ones lost money over the full year. No strategy numbers and no technical explanations there. Linked from every header, phone menu and footer. *Read more* opens `/gettrendy/` for GetTrendy and https://lcv6.pro/ for LCV6.Day. When a figure changes, change the order too |
| `gettrendy/index.html`, `gettrendy.pdf` | The owner's own GetTrendy page (`/gettrendy`) and its PDF (`/gettrendy.pdf`), both with their own look: one file each, without the shared header, footer, `site.css` or analytics. On purpose nothing leads to them but *Read more* on the Strategies page: no menu, footer or sitemap entry. The PDF's name is all lowercase; addresses here are case-sensitive |
| `robots.txt`, `sitemap.xml` | For search engines: everything may be crawled; the sitemap lists the five main pages (change its `lastmod` dates when a page changes) |
| `404.html` | Page not found |
| `assets/site.css`, `assets/site.js` | Style and motion. Every page loads `site.css?v=3`: raise the number on all six pages when `site.css` changes, or browsers can keep the old style for 10 minutes |
| `assets/fonts/` | Hedvig Letters Serif and BDO Grotesk (SIL Open Font License) |
| `assets/img/` | Logo, phone frame and app screens (demo data, paper account; how they're made is below) |
| `have-a-nice-trading.pdf` | The A4 Matex deck (https://matex.pro/have-a-nice-trading.pdf), linked from the home page's *See the Glimpse* button (next to *Get Started*) and *Matex deck (PDF)* in every footer's Navigation column; both open it in a new tab. Its source and build script are in the private MATEX repository, `_RES/Deck/` |
| `favicon*`, `apple-touch-icon.png` | Icons |

Every page except `/gettrendy` has the same header, phone menu and footer, with links from the site root (`/pricing/`, `/#features`, `/legal/#privacy`) and assets from `/assets/`, so they work from any folder. A new page: copy a folder, change its title, description and `<main>`, and add it to the header, phone menu and footer of every page.

*Sign In* links to the app, https://app.matex.pro (header, phone menu and footer of every page). *Get Started* opens the early-access pop-up (`#early`, on every page; `site.js`). The Pricing page shows the weekly prices: Minimal ₹599, Standard ₹999, Pro ₹1,999. The alert cards on the home page name Priya, Autul, Rajesh and Dipankar, who work with us and use Matex.

Google Analytics (17 Dec 2026): property `G-4VVYQ6BVYX` through the Google tag container `GTM-NTRMRBKT`, the same as the app. Google's own snippet sits in the `<head>` of every page except `/gettrendy`, right after `<meta charset>` (`gtm.js?id=GTM-NTRMRBKT` and `gtag('js', new Date())`); a new page needs it too. Its settings live in Google Analytics and Tag Manager, not in the code; *User-provided data collection* is on by the owner's choice (emails, phone numbers and addresses on a page may go to Google for advertising), and section 8 of the privacy policy says so; MATEX's README has the details. Tell the website and the app apart by the Hostname dimension. Every visit is recorded: no consent card, the owner's choice. The privacy policy's section 8 (`#analytics`) says so, and the app's copy (`config/privacy_and_terms.txt` in MATEX) matches.

The app screens (15 Dec 2026) come from a local copy of the app on throwaway data: a sample user (Sam, so the profile icon shows S) with a Paper account, shown as during market hours, captured in a headless Chrome at 393 × 800 at 2x under the iPhone status bar strip (104 px) of the first screens, so each is 786 × 1704. The sample profits are 1.5 times those of the first screens. The lock screen is a mock-up drawn on the first one's background. The footer says the screens show demo data from a paper account: keep that line.

To look at it locally: `python3 -m http.server 8690` in this folder, then http://127.0.0.1:8690.

**Search (SEO, since 15 Dec 2026).** Every page except `/gettrendy` has its own title (under 60 characters) and description (under 160), `robots` (`noindex` on Page not found), a canonical address, Open Graph and Twitter tags with `share.png` (1200 × 630), and `lang="en-IN"`. Structured data (JSON-LD, schema.org) sits at the end of `<head>`: the home page has the organisation, the website, the app (`SoftwareApplication`) with its three weekly prices and its questions (`FAQPage`); Pricing the app, its questions and a breadcrumb; Strategies, Our Story and the terms a breadcrumb. When a question or a price changes on a page, change its JSON-LD too. Pictures below the first screen load lazily. To be found faster, add the site to Google Search Console and Bing Webmaster Tools and submit `https://matex.pro/sitemap.xml` (needs the owner's sign-in).
