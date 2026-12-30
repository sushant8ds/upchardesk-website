# Tenvura website

Static company website (`index.html`) and video tour (`tour/`).
Phone number, brand, team, demo link and company details are in the `CONFIG` block near the end of each page.
Hosted as a Render static site: publish directory `.`, no build command.

## Generated pages

- `python3 tools/build_pages.py .` builds the hospital, clinic, dental and nursing-home pages, the blog
  (articles are in `tools/posts.json`) and `sitemap.xml`.
- `python3 tools/site_parts.py .` writes the shared pieces (phone bar, footer contact, homepage numbers,
  feature cards) into every page. Run it after changing `assets/site.js`.
- What changed for search engines, and why: `SEO-CHANGELOG.md`.

One short, honest article a month (no made-up statistics or reviews) helps Google send visitors over time.

## Website inbox (forms and feedback)

The feedback, call-back and "get the demo link" forms save into a private Google Sheet, which also
emails the owner. Feedback appears on the home and About pages only when the visitor ticked
"may show" **and** the owner ticked "Show on website" in the sheet. Mobile numbers never reach the site.

- Set-up and the sheet's code: `tools/inbox/Code.gs` (instructions at the top of the file).
- The website reads the web app address from `CONFIG.inbox` in `assets/site.js`. Left empty, the forms
  only open WhatsApp, as before.
- Note for build order: run `tools/build_pages.py` first, then `tools/site_parts.py`.
