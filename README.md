# FleetMarks Official Site

Official GitHub Pages website and multilingual (English / 中文 / 日本語) Help Guide for **FleetMarks** — a cross-browser visual bookmark manager and local-first bookmark graph extension for Chrome, Firefox, Firefox for Android, Microsoft Edge, Brave, and other Chromium-based browsers.

- **Website:** `https://janegwaww.github.io/fleetmarks-official/`
- **Help Guide:** `https://janegwaww.github.io/fleetmarks-official/help/`
- **Chrome Web Store (Chrome, Brave & Chromium browsers):** https://chromewebstore.google.com/detail/fleetmarks/fjbndejcdmoakifmbilbjnnooiamophd
- **Firefox Add-ons (Desktop):** https://addons.mozilla.org/firefox/addon/fleetmarks/
- **Firefox for Android:** https://addons.mozilla.org/android/addon/fleetmarks/
- **Microsoft Edge Add-ons:** https://microsoftedge.microsoft.com/addons/detail/hbealnegklbodjifblkgmhfgcnnlpcfl

## Project Structure

```text
.
├── .nojekyll                # Disable Jekyll processing on GitHub Pages
├── robots.txt               # Search engine crawl rules
├── sitemap.xml              # GitHub Pages sitemap
├── index.html               # Official FleetMarks landing page (/)
├── 404.html                 # GitHub Pages fallback page
├── help/
│   └── index.html           # Illustrated 4-step Help & User Guide (/help/)
├── styles/
│   └── main.css             # Shared responsive stylesheet
├── scripts/
│   ├── i18n/
│   │   ├── en.js            # English copy dictionary
│   │   ├── zh.js            # Simplified Chinese copy dictionary
│   │   └── ja.js            # Japanese copy dictionary
│   └── app.js               # Language switcher, workflow tabs, mobile nav, lightbox
└── assets/
    ├── favicon.svg          # FleetMarks SVG brand icon & favicon
    └── help/                # Product & help illustrations
```

## GitHub Pages Deployment

This repository is configured as a zero-build static site at the repository root:

1. Push the `master` branch to GitHub.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`master`** and folder **`/ (root)`**, then click **Save**.

## Local Preview

Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` (or `http://localhost:8080/help/`) in your browser. Append `?lang=zh`, `?lang=ja`, or `?lang=en` to force a specific language.

## License

[MIT](LICENSE)
