# Tenvura website

Static company website (`index.html`) and video tour (`tour/`).
Phone number, brand, team, demo link and company details are in the `CONFIG` block near the end of each page.
Hosted as a Render static site: publish directory `.`, no build command.

## Blog

Articles live in `tools/build_blog.py` (the `POSTS` list). After adding or editing one, run
`python3 tools/build_blog.py .` and add its address to `sitemap.xml`. One short, honest article a
month (no made-up statistics or reviews) helps Google send visitors over time.
