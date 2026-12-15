LMD Greece - offline clone of https://projects.lmdgreece.com/  (v2: client changes)
Open index.html (or serve the folder: python3 -m http.server). Nothing is deployed.

FILES
  index.html            the page
  v2-additions.css      v2 styles: The Reeds section, project cards row, logo tagline (loaded before responsive-fixes.css)
  responsive-fixes.css  all responsive overrides from v1 (loaded last) - unchanged
  wp-json/...           local stubs for the Contact Form 7 calls (schema + refill) so the page makes no requests to the live site
  _build/               original HTML, v1 snapshot, build/audit scripts, CHANGES-v2.txt (not needed to view the page)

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
  - Contact Form 7: the form is the original markup, but submitting needs a backend at wp-json/contact-form-7/v1/contact-forms/166/feedback (not included).

LITE VARIANT: the two large brochure PDFs are not bundled (the buttons link to the originals on projects.lmdgreece.com) and the largest renders are recompressed. Everything else is identical to the full package.
