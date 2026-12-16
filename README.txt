LMD Greece - offline clone of https://projects.lmdgreece.com/  (v2: client changes)
Open index.html (or serve the folder: python3 -m http.server). Nothing is deployed.

FILES
  index.html            the page
  v2-additions.css      v2 styles: The Reeds section, project cards row, logo tagline (loaded before responsive-fixes.css)
  responsive-fixes.css  all responsive overrides from v1 (loaded last) - unchanged
  lmd-inquiry.js        contact form submit to the LMD inquiry API (project ids live in LMD_INQUIRY)

v2 CHANGES
  1. New project "The Reeds" (#the-reeds) cloned from the Karaiskaki template: wordmark, heading, details, brochure + viewing buttons, carousel.
     Added to the contact form project dropdown (and to the local CF7 validation schema) and to the card row. Sourced facts: lmd.com.eg/en/residential/the-reeds
  2. The living-room image above Karaiskaki is replaced by a row of project cards (Karaiskaki 15, Archimidous 5, The Reeds), each linking to its anchor.
     "Our Projects" in the nav now points at the card row (#projects). Anchors: #karaiskaki, #archimidous, #the-reeds.
  3. Tagline "Stay ahead with LMD Greece" under the header and footer logos.

PLACEHOLDERS (search the HTML for "PLACEHOLDER" / "[placeholder]")
  - The Reeds wordmark: text stand-in, no official logo file available
  - Brochure button: no The Reeds brochure PDF; button goes to the contact form
  - Unit sizes / detailed specification; delivery date: "[placeholder] ... to be confirmed"
  - Gallery: the three slides are crops of the one supplied render

NOTES
  - Removed from the original: Google Analytics, Google Tag Manager, Meta Pixel, emoji loader, speculation-rules prefetch.
  - Mailchimp newsletter form still posts to the original lmdgreece.us4.list-manage.com URL.
  - Contact form: same fields as before. Submit posts to https://api.lmd.com.eg/api/inquiry (see lmd-inquiry.js). Golden Visa destination id and country_id still need client confirmation.

The Karaiskaki and Archimidous brochure PDFs are in wp-content/uploads/2026/04/ and the buttons link to those files. The Reeds brochure button still goes to the contact form. The largest renders are recompressed.
