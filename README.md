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
