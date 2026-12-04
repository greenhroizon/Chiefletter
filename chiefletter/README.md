# Chiefletter

Chiefletter is a responsive, static technology publication. The homepage includes all 54 article cards in its HTML, with search and category filters as progressive enhancements. `node build.js` creates 53 article pages as files under `articles/<slug>/index.html`; the separately maintained pull request guide is the 54th page. The build also refreshes the author page, 44 tool pages, article index, and sitemap using `site.config.json`.

Each article page has its own URL, table of contents, FAQ content, and a worksheet built from that article's section headings. Technical guides link to primary references where available. Article and tool pages include a direct correction and feedback link. Tool pages include instructions, use cases, limits, FAQs, and browser-based examples. Tool input stays on the reader's device.

## Publishing notes

- The site uses `https://chiefletter.com` as its canonical host. `_redirects` and `.htaccess` redirect the www host to the apex host on supported static hosts and Apache servers. Confirm your deployment platform honors one of these files.
- The contact page opens email to `contact@chiefletter.com`.
- The QR generator works in the browser and supports short text or URLs up to 106 UTF-8 bytes.
- The code editor saves drafts to local storage only when a reader selects Save draft. Image compression and resizing run in the browser.
- Images load from Unsplash. Check and retain the applicable license/source information for each image.
- Google Fonts, Unsplash, YouTube, and the hosting provider process requests according to their own terms and privacy practices. The privacy and cookie pages describe the current site configuration.
- The Google tag loader uses ID `G-KL069686WS`. AdSense account verification uses the publisher meta tag, and `ads.txt` declares the publisher. The site does not currently load the AdSense ad-serving script or show ad units. Review current publisher policies and applicable privacy/consent requirements before enabling ads. AdSense approval is determined by Google.
- The keyword map records target queries and reader intent; it does not claim measured search volumes.
- Legal pages are general site terms and policies. Adapt them to the publisher's legal identity, jurisdiction, and actual operations.

## Preview

Open `index.html` in a browser or serve the folder with a static web server. Article content lives in `articles.js`, `new-articles.js`, `today-articles.js`, and the article detail files, including `article-reference-links.js`. Tool copy lives in `tool-content.js` and `extra-tool-content.js`. Re-run `node build.js` after editing article or tool source files.
