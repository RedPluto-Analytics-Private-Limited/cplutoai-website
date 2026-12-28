# CPluto AI — Website (v2)

Static marketing site for **cplutoai.com**. No build step, no framework — deploy the folder as-is to any static host (Nginx, Netlify, Vercel, S3/CloudFront, GitHub Pages, cPanel).

## Structure

```
site/
├── index.html          # Homepage (all content is in the HTML)
├── industries/         # One page per industry, e.g. industries/stock-broking/index.html
├── 404.html            # Shown for addresses that do not exist
├── robots.txt          # Crawler rules and sitemap address
├── sitemap.xml         # Pages for search engines
├── llms.txt            # Short factual summary for AI tools (optional extra)
├── .vercelignore       # Keeps theme-preview/ and this README off the live site
├── css/styles.css      # All styling (brand tokens at the top in :root)
├── js/main.js          # Nav, modal, tabs, counters, ticker, form handling
├── assets/logo.svg     # Logo mark (also used as favicon)
├── assets/og-image.png # 1200x630 image for shared links
└── README.md
```

## What changed in v2

1. **Forms have no default values.** Both the "Send Us a Message" section and the
   Book-Demo modal start completely empty — placeholder hints only, and every
   dropdown rests on an empty `Select...` option that fails validation until the
   visitor picks something.
2. **Insurance folded into BFSI.** No standalone Insurance tab; the
   "Stock Broking & BFSI" tab covers broking, insurance, lending & NBFC, with a
   mis-selling impact metric included.
3. **Industries expanded to 7 tabs:** Stock Broking & BFSI · EV & Automotive Sales ·
   BPO & Contact Centres · HR & Recruitment · Real Estate · EdTech & Admissions ·
   Healthcare. Industry dropdowns in both forms match.
4. **Deep-linkable industry tabs.** `index.html#industries=ev` opens the EV tab
   directly — useful for ad campaigns and outreach emails per vertical
   (keys: `bfsi`, `ev`, `bpo`, `hr`, `re`, `ed`, `hc`). The Industries
   menu and footer links open the full industry pages. Tabs are keyboard-accessible (arrow keys).
5. **Capabilities aligned with current positioning:** "Compliance & SOP Checks"
   (generic, key SEBI-aligned checks — no IRDAI claims) and
   "Hidden Sales Opportunity Detection".

## Configure the lead form backend (IMPORTANT)

Both forms POST as JSON to the endpoint defined at the **top of `js/main.js`**:

```js
const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@cplutoai.com";
```

- Default is **FormSubmit** — it emails every submission to `info@cplutoai.com`
  with no server required. On the very first submission, FormSubmit sends a
  one-time activation email to that inbox; click it once and all future leads
  flow through.
- If you already have your own lead endpoint (CRM webhook, Google Apps Script,
  backend API), replace that one URL — the payload is a flat JSON object with
  keys: `first_name, last_name, email, phone, company, team_size, industry,
  interested_in, message, _subject`.

## Editing content

- **Brand colors / fonts:** top of `css/styles.css` (`:root` variables).
- **Industry tabs:** each tab is a `<button class="tab">` plus a matching
  `<div class="ind-panel" id="tab-KEY">` block in `index.html`. Copy an existing
  block to add an industry; keep the `data-tab` / `id` keys in sync.
- **Icons:** Lucide icons, stored as an inline SVG sprite at the top of `<body>`.
  Use one with `<svg class="ico" aria-hidden="true"><use href="#i-phone"/></svg>`.
  To add an icon, copy its paths from lucide.dev into a new `<symbol>`.
- **Hero dashboard mockup:** the `.dash` block in `index.html`. Figures are
  illustrative sample data; keep the "Sample data" label.
- **Hero ticker items:** `tickerItems` array in `js/main.js`.
- **Phone / email:** search `8668654995` and `info@cplutoai.com` in `index.html`.

## Search and AI visibility (SEO, AEO, GEO)

- **Official address:** `https://cplutoai.com/` (no `www`). Use it in every canonical,
  `og:url`, sitemap entry and structured data block.
- **FAQ:** each question appears twice in a page: in the visible FAQ section and in the
  `FAQPage` JSON-LD block in `<head>`. Change both together; the text must match.
- **Structured data:** include only facts that are visible on the page. Do not add ratings,
  prices or result percentages unless they are real and shown.
- **Industry pages do not load `js/main.js`**, because it expects homepage elements.
  Their menu and FAQ use native `<details>`.

To add an industry page:

1. Copy an existing folder in `industries/` and rename it.
2. Replace all text, including title, description, canonical, `og:` tags, breadcrumb and
   JSON-LD. Write content specific to that industry; do not swap only the industry name.
3. Add any new icon to the sprite at the top of `<body>` (copy the `<symbol>` from `index.html`).
4. Add the page to `sitemap.xml`, `llms.txt`, the Industries menus and footer on every page,
   and `404.html`. Link it from its homepage tab.

## Pre-launch checklist

- [ ] Activate FormSubmit (submit the form once, click the confirmation email)
      **or** swap `FORM_ENDPOINT` to your own endpoint.
- [ ] Check that `https://cplutoai.com/sitemap.xml` and the industry pages open after deploy.
- [ ] In Cloudflare, allow AI crawlers and turn off managed `robots.txt` (Security > Settings >
      Bot traffic > AI Crawler and Agent access policies).
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] Test both forms on mobile + desktop.
