# lmd-landing-page

Static landing page: a responsive copy of [projects.lmdgreece.com](https://projects.lmdgreece.com/) with the client changes for this version. Those changes are a new project, The Reeds, a row of project cards, and the tagline “Stay ahead with LMD Greece” on the logo. `index.html` is at the repository root, with `wp-content/`, `wp-includes/`, `fonts/`, `vendor/`, and `wp-json/` (local Contact Form 7 stubs) beside it, plus `v2-additions.css` and `responsive-fixes.css`. The two large brochure PDFs are not in this repo; those buttons link to the live projects.lmdgreece.com site.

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

## Forms

The Contact Form 7 endpoint is stubbed. `wp-json/` only has the local schema and refill responses, so the form does not send mail. The Mailchimp form posts to the original list-manage URL. Both forms need a real backend when this page is hosted.
