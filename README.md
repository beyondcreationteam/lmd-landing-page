# lmd-landing-page

Static landing page: a responsive copy of [projects.lmdgreece.com](https://projects.lmdgreece.com/) with the client changes for this version. Those changes are a new project, The Reeds, a row of project cards, and the tagline “Stay ahead with LMD Greece” on the logo. `index.html` is at the repository root, with `wp-content/`, `wp-includes/`, `fonts/`, and `vendor/` beside it, plus `v2-additions.css`, `responsive-fixes.css`, and `lmd-inquiry.js`.

The Karaiskaki and Archimidous brochure buttons link to PDFs in this repo (`wp-content/uploads/2026/04/`), so they download from the same domain as the page. The Reeds brochure button still goes to the contact form.

## Preview

Open `index.html` in a browser, or serve the repository root:

```bash
python3 -m http.server
```

Then open `http://127.0.0.1:8000/`.

## Placeholders

- The Reeds wordmark is text. There is no official logo file.
- The Reeds brochure button goes to the contact form. There is no brochure PDF for that project.
- Unit sizes and the delivery date say they are to be confirmed.
- The gallery uses crops of one render.
- Golden Visa uses destination id 7 (LMD’s greece-residential) until the client confirms the real id.
- `country_id` is 3 (Greece) until the client confirms it.
- The inquiry API has not been approved for live test submissions.

## Forms

The contact form keeps its current fields and posts to `https://api.lmd.com.eg/api/inquiry` as multipart form data (`lmd-inquiry.js`). Project ids and `country_id` live in the `LMD_INQUIRY` config in that file. The Mailchimp signup form is unchanged and still posts to the original list-manage URL.
