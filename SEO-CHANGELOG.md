# SEO change log

Every change made for search engines: what, why, where, and how to undo it.
Rule for every page: only features that really work, no made-up numbers, reviews or certificates.

## 2026-12-09: Foundations and main pages (branch `seo-foundations`)

| What | Why | Files | Undo |
|---|---|---|---|
| Homepage animations drawn as gradients instead of blur filters; heading shine runs 3 times, not forever; hero heading and text visible at once | Phone speed score was 54 (1.7 s frozen); now 97 in the same Lighthouse test | `assets/site.css` | revert the "Hero motion" block |
| Google Fonts loaded without blocking the first paint | about 0.9 s earlier first paint on phones | every page's `<head>` | put back the plain `<link rel="stylesheet">` |
| Homepage heading: "Hospital & clinic management software, made simple" | the heading now says what people search for | `index.html`, `assets/i18n-hi.js` | old heading "Healthcare management, made simple" |
| Phone number shown; footer contact line and WhatsApp / Call / Demo bar on phones | contact details visible on every page | `assets/site.js` (CONFIG.phone), `assets/site.css`, `tools/site_parts.py` | remove the `parts:actionbar` / `parts:contact` blocks |
| Homepage numbers and /features/ cards written into the HTML | they were added only by JavaScript | `tools/site_parts.py` | remove the `parts:stats` / `parts:features` blocks |
| "100 Google Lighthouse speed score" removed from the homepage numbers; "800+" checks updated to "900+" | the score was 54 when measured; the hospital software now has 981 checks | `assets/site.js` | — |
| Five new add-ons in the feature list | lab reports, automatic reminders, booking link, token screen, Hindi screens are live | `assets/site.js` | — |
| Pricing: "No GST added. No setup fee.", price calculator, FAQs on GST, yearly add-ons and setup fee | buyers' main questions; calculator link pre-fills WhatsApp | `pricing/index.html`, `assets/site.js`, `assets/site.css` | remove `#calculator` section |
| Removed "A dental clinic with WhatsApp reminders ₹1,500" and the dental "useful add-ons" line | the dental edition has no WhatsApp or AI add-on | `pricing/index.html`, `solutions/index.html` | — |
| New pages: /hospital-management-software/, /clinic-management-software/, /dental-clinic-management-software/, /nursing-home-management-software/ with breadcrumbs, prices, FAQs | one strong page for each kind of facility people search for | `tools/build_pages.py` | delete the folders and run the tool |
| Blog posts: author, dates, breadcrumbs, related links; BlogPosting data | trust and links to the main pages | `tools/posts.json`, `tools/build_pages.py` | — |
| One shared Organization record (@id) with SoftwareApplication and BreadcrumbList on the new pages | consistent company details for Google and AI answers | `tools/build_pages.py` | — |
| sitemap.xml generated from the pages, dates from git | always complete, real dates | `tools/build_pages.py` | — |
| Footer "For clinics" links to the four new pages; /dental/ forwards to the dental page | internal links to the main pages | all pages | — |
| Logo link named "Tenvura home" | accessibility check | all pages | — |

Also (other repositories): the hospital and dental software now send `X-Robots-Tag: noindex` on every page and serve a `robots.txt`, so logins, patient pages and the demos are never listed on Google. A real hospital's own `/book` page may be listed.

## 2026-12-09: Hindi pages and the first guide (branch `hindi-pages`)

| What | Why | Files | Undo |
|---|---|---|---|
| Hindi pages: /hi/, /hi/pricing/, and /hi/ versions of the four main pages, with Hindi header and footer | Google could not see the Hindi text (it was switched in the browser only) | `tools/pages_hi.py`, `tools/build_pages.py` | delete `hi/` and run the tool |
| hreflang en-IN / hi-IN / x-default on each English and Hindi pair | tells Google which page to show to Hindi and English searchers | `tools/build_pages.py` (`parts:hreflang`) | remove the blocks |
| हिंदी button opens the real Hindi page when there is one, and remembers the choice; other pages still translate in place | one URL per language | `assets/i18n.js` | revert the alternates part |
| Guide: "Hospital management software price in India" | the most-asked buyer question; real published prices only | `tools/posts.json` | remove the entry |
| Homepage company record has the same @id as the other pages | one consistent company for Google | `index.html` | — |
| IndexNow key file at the site root | lets Bing and other engines be told about new pages at once | `<key>.txt`, `tools/indexnow_key.txt` | delete both |

## Still to do
- A guide each month (next: cashless insurance and TPA workflow for small hospitals, with IRDAI sources)
- City pages only when they pass the "3 real local facts" test (Kushinagar first)
- Button colour contrast (#14b2e6 with white text is below the accessibility guideline); needs a design decision

## 2026-12-10: Brand name for Google (branch `site-name`)

| What | Why | Files | Undo |
|---|---|---|---|
| Homepage `WebSite` record and `og:site_name` with the name "Tenvura"; homepage title starts with "Tenvura" | Google corrects "Tenvura" to "Tensura"; these state the site's name clearly | `index.html`, `assets/i18n-hi.js` | remove the `WebSite` record and `og:site_name`; put back the old title |
