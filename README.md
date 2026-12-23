# lmd-landing-page

Static landing page: a responsive copy of [projects.lmdgreece.com](https://projects.lmdgreece.com/) with the client changes for this version. Those changes are a new project, The Reeds, and a row of project cards. `index.html` is at the repository root, with `wp-content/`, `wp-includes/`, `fonts/`, and `vendor/` beside it, plus `v2-additions.css`, `responsive-fixes.css`, and `lmd-inquiry.js`.

The Karaiskaki, Archimidous, and The Reeds brochure buttons link to PDFs in this repo (`wp-content/uploads/2026/04/`), so they download from the same domain as the page. The newsletter heading reads “Stay Ahead with” followed by the LMD Greece logo. That phrase is not repeated under the header or footer logos.

## Preview

Open `index.html` in a browser, or serve the repository root:

```bash
python3 -m http.server
```

Then open `http://127.0.0.1:8000/`.

## Placeholders

- The Reeds wordmark in the project section is text. There is no official project logo file.
- Unit sizes and the delivery date say they are to be confirmed.
- The gallery uses crops of one render.
- Golden Visa uses destination id 7 (LMD’s greece-residential) until the client confirms the real id.
- `country_id` is 3 (Greece) until the client confirms it.
- The inquiry API has not been approved for live test submissions.

## Forms

The contact form keeps its current fields and posts to `https://api.lmd.com.eg/api/inquiry` as multipart form data (`lmd-inquiry.js`). Project ids and `country_id` live in the `LMD_INQUIRY` config in that file. `index.html` loads that script and the first-party stylesheets with cache-busting queries, and nginx serves those files with `Cache-Control: no-cache` so a later edit is not held by the 7-day asset cache. The Mailchimp signup form is unchanged and still posts to the original list-manage URL.
