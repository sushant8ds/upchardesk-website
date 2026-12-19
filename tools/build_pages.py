"""
Builds the generated pages of tenvura.in from the About page's header and footer:
  - the main pages for each kind of facility (hospital, clinic, dental clinic, nursing home)
  - the blog and its articles
  - sitemap.xml (every page, with the date its file last changed in git)

    python3 tools/build_pages.py .

Rules for anything written here: only features that really work in that edition, no made-up
numbers, reviews or certificates, and official sources for anything about laws or schemes.
New article: add it to POSTS (newest last) and run the command again.
"""
import datetime
import html
import json
import pathlib
import re
import subprocess
import sys

SITE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
BASE = "https://tenvura.in"
TODAY = datetime.date.today().isoformat()

about = (SITE / "about" / "index.html").read_text(encoding="utf-8")
TOP = about[about.index("<style>html,body{margin:0}</style>"):about.index('<main id="top">')]
TOP = TOP.replace('<a href="/about/" class="active" aria-current="page">About us</a>', '<a href="/about/">About us</a>')
FOOT = about[about.index("</main>") + len("</main>"):]

FONT = "https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&display=swap"
ORG_ID = BASE + "/#organization"
# Hidden for now (kept so it can be shown again):
# AUTHOR = {"@type": "Person", "name": "Sushant Tiwari", "jobTitle": "Founder, Tenvura", "url": BASE + "/about/#team"}
AUTHOR = {"@type": "Organization", "name": "Tenvura team", "url": BASE + "/about/#team"}
AREAS = ("Lucknow, and the districts around Kushinagar in eastern Uttar Pradesh and western Bihar, "
         "such as Kushinagar, Gorakhpur, Deoria, Maharajganj, Gopalganj, Siwan and West Champaran")


def esc(text):
    return html.escape(text, quote=True)


def alternates(en_url, hi_url):
    return (f'<!-- parts:hreflang --><link rel="alternate" hreflang="en-IN" href="{en_url}">'
            f'<link rel="alternate" hreflang="hi-IN" href="{hi_url}">'
            f'<link rel="alternate" hreflang="x-default" href="{en_url}"><!-- /parts:hreflang -->')


def head(title, desc, url, graph, og_type="website", lang="en", alt=""):
    t, d = esc(title), esc(desc)
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("<", "\\u003c")
    return f"""<!doctype html>
<html lang="{lang}"{' data-page-lang="hi"' if lang == "hi" else ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t}</title>
<meta name="description" content="{d}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="{FONT}">
<link rel="stylesheet" href="{FONT}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="{FONT}"></noscript>
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:type" content="{og_type}">
<meta property="og:locale" content="{"hi_IN" if lang == "hi" else "en_IN"}">
<meta name="theme-color" content="#222c7d">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}/img/share-card.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{url}">
{alt}
<script type="application/ld+json">{ld}</script>
"""


def crumbs(items):
    """items: [(name, url)], the last one is this page"""
    visible = " › ".join(f'<a href="{u.replace(BASE, "")}">{esc(n)}</a>' if i < len(items) - 1 else f'<span aria-current="page">{esc(n)}</span>'
                         for i, (n, u) in enumerate(items))
    data = {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(items)]}
    return f'<nav class="crumbs" aria-label="Breadcrumb">{visible}</nav>', data


def software(name, desc, url, price):
    return {"@type": "SoftwareApplication", "name": name, "description": desc, "url": url,
            "applicationCategory": "BusinessApplication", "applicationSubCategory": "Healthcare management software",
            "operatingSystem": "Web browser", "publisher": {"@id": ORG_ID},
            "offers": {"@type": "Offer", "price": str(price), "priceCurrency": "INR", "url": BASE + "/pricing/",
                       "priceSpecification": {"@type": "UnitPriceSpecification", "price": str(price), "priceCurrency": "INR",
                                              "unitText": "MONTH", "referenceQuantity": {"@type": "QuantitativeValue", "value": 1, "unitCode": "MON"}}}}


ORG = {"@type": "Organization", "@id": ORG_ID, "name": "Tenvura", "url": BASE + "/", "logo": BASE + "/img/apple-touch-icon.png",
       "address": {"@type": "PostalAddress", "addressLocality": "Lucknow", "addressRegion": "Uttar Pradesh", "addressCountry": "IN"},
       "areaServed": "IN",
       "contactPoint": {"@type": "ContactPoint", "telephone": "+91-9362414164", "contactType": "sales", "availableLanguage": ["en", "hi"]}}


def shot(src, alt, w, h):
    return f'<figure class="shot"><img src="{src}" alt="{esc(alt)}" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{esc(alt)}</figcaption></figure>'


def faqs(items):
    return '<div class="faq">' + "".join(f"<details><summary>{esc(q)}</summary><p>{a}</p></details>" for q, a in items) + "</div>"


def cta(text):
    return f'''<div class="cta"><b>{esc(text)}</b><p style="margin:6px 0 12px">Try the live demo with made-up patients, or message us on WhatsApp for a free demo at your clinic or hospital.</p>
<a class="btn btn-sky" href="/demo/">Open the live demo</a> <a class="btn btn-line" href="/contact/">Book a free demo</a> <a class="btn btn-line" href="/pricing/#calculator">Work out your price</a></div>'''


def related(links):
    return '<div class="related"><h2>Related</h2><ul>' + "".join(f'<li><a href="{u}">{esc(n)}</a></li>' for n, u in links) + "</ul></div>"


# ---------------------------------------------------------------------------------------------
# Main pages (one per kind of facility)
# ---------------------------------------------------------------------------------------------
PAGES = [
    {
        "slug": "hospital-management-software",
        "title": "Hospital Management Software for Small & Mid-size Hospitals · Tenvura",
        "h1": "Hospital management software for OPD, billing, beds and discharge",
        "desc": "Tenvura hospital management software: OPD registration, billing, beds and IPD, discharge bills, lab reports, insurance desk and reports. From ₹1,200 a month, setup included.",
        "crumb": "Hospital management software",
        "price": 1200,
        "body": f"""
<p class="lead-in"><b>Tenvura is hospital management software for private hospitals and nursing homes in India.</b> It runs your OPD desk, billing, beds and admissions, discharge bills, lab reports and daily accounts in the browser, in Hindi or English. The base plan is ₹1,200 a month, and beds &amp; IPD is an ₹800 add-on. You can <a href="/demo/">try the live demo</a> right now.</p>

<h2>The problems it solves</h2>
<ul>
<li><b>Queues at the counter:</b> a returning patient is found by mobile number, and choosing the doctor fills in the department and fee.</li>
<li><b>Bills that don't match:</b> every charge comes from your own price list, and corrections and refunds need a reason that stays on record.</li>
<li><b>Discharge delays:</b> bed days, doctor visits, tests and advances are already on the bill, so the final bill is ready when the patient is.</li>
<li><b>Not knowing the day's cash:</b> the daily collection report shows cash, UPI and card separately, ready to match with the drawer.</li>
<li><b>Lost registers:</b> every record is in one place, backed up every night, and searchable in seconds.</li>
</ul>

<h2>A patient's day in the software</h2>
<ol>
<li><b>Registration:</b> new, follow-up or emergency visit. The OPD slip prints with your logo and a private QR code.</li>
<li><b>Consultation and tests:</b> tests and procedures are added from your price list with one click.</li>
<li><b>Admission (IPD add-on):</b> choose a bed on the live bed board, take an advance, and schedule an operation if needed.</li>
<li><b>Discharge:</b> the final bill is worked out automatically, minus advances, and the discharge summary prints.</li>
<li><b>Reports:</b> the owner sees the day's collection and month-by-month growth charts.</li>
</ol>
{shot("/img/03-opd-new.webp", "OPD registration screen: choosing the doctor fills in the department and fee", 1600, 1054)}
{shot("/img/08-ipd.webp", "Bed board: occupancy by ward, with admissions and advances", 1600, 1054)}

<h2>What's included</h2>
<h3>In the base plan (₹1,200 a month)</h3>
<ul>
<li>OPD registration, follow-ups and emergency visits, with printed or WhatsApp slips</li>
<li>Billing with your own price list: cash, UPI, card, or split between them</li>
<li>Tests, procedures and services on the patient's bill</li>
<li>Daily collection reports and the owner's growth charts</li>
<li>Doctors, employees and monthly salary records</li>
<li>A personal login for every staff member; reception never sees revenue</li>
<li>ABHA numbers and patient consent recorded; your HFR ID and doctors' HPR IDs printed on slips and bills</li>
<li>Nightly encrypted backups, and a full download of your data any time</li>
</ul>
<h3>Add-ons, switched on only if you need them</h3>
<ul>
<li><b>Beds, admissions &amp; discharge (IPD), ₹800:</b> bed board by ward, advances, operation schedule, discharge summary and final bill</li>
<li><b>Insurance &amp; TPA desk, ₹500:</b> cashless and reimbursement claims, PM-JAY included, tracked step by step</li>
<li><b>Lab reports, ₹400:</b> results with reference ranges, high and low marked, printed on your letterhead</li>
<li><b>WhatsApp:</b> messages from the desk (₹300) or automatic reminders (₹500)</li>
<li><b>Online booking link</b> (₹300), <b>token display screen</b> (₹300) and <b>Hindi screens</b> (₹200)</li>
</ul>
<p>See every feature on the <a href="/features/">features page</a>.</p>

<h2>What it costs</h2>
<p>A typical small hospital takes the base plan with beds &amp; IPD, the insurance desk and lab reports: ₹1,200 + ₹800 + ₹500 + ₹400 = <b>₹2,900 a month</b>. Pay for a year in advance and you pay for 10 months. There is no setup fee and no GST is added. <a href="/pricing/#calculator">Work out your own price</a>.</p>

<h2>How we set it up</h2>
<p>About three weeks from the first call to the software running in your hospital. We enter your doctors, price list and beds, train the front desk and the owner, and stay on WhatsApp and phone afterwards, in Hindi or English. On-site demos and setup: {AREAS}. Anywhere else in India we demo and set up online.</p>

<h2>Your data stays yours</h2>
<p>Each hospital has its own separate database. Backups are encrypted (AES-256) every night and kept for 30 days, staff logins lock after 5 wrong passwords, and the owner can download a complete copy at any time. <a href="/features/#security">More on security</a>.</p>

<h2>Questions hospitals ask</h2>
{faqs([
("Do we need a server or any installation?", "No. It opens in the browser on any computer, tablet or phone. We run the servers, backups and updates."),
("What if the internet goes down?", "The software needs internet, but very little: a mobile hotspot is enough. Everything already saved is safe on the server."),
("Can our staff use it in Hindi?", "Yes, with the Hindi screens add-on. Each person can switch between Hindi and English in one click."),
("Can we bring in our old records?", "You don't have to type in years of registers. Most hospitals start with new patients from day one and add old patients when they return."),
("Does it handle PM-JAY (Ayushman card) patients?", "The insurance &amp; TPA desk add-on tracks cashless and reimbursement claims, including PM-JAY, step by step. Claims are still submitted on the scheme's own portal."),
("Is it ABDM certified?", "Not yet. Today it records ABHA numbers and consent and prints HFR and HPR IDs. ABDM integration is being built for NHA certification, and we will say so here when it is certified."),
])}
{cta("See it with your own hospital's workflow")}
{related([("Nursing home software", "/nursing-home-management-software/"), ("Clinic software", "/clinic-management-software/"), ("Pricing", "/pricing/"), ("Checklist: hospital software for small hospitals in UP", "/blog/hospital-software-small-hospitals-uttar-pradesh/")])}
""",
    },
    {
        "slug": "clinic-management-software",
        "title": "Clinic Management Software for Doctors · ₹1,200/month · Tenvura",
        "h1": "Clinic management software for doctors' OPD clinics",
        "desc": "Clinic software for doctors: patient registration, OPD slips with QR, billing, follow-ups, daily collection, online booking and token screen. ₹1,200 a month, setup included.",
        "crumb": "Clinic management software",
        "price": 1200,
        "body": f"""
<p class="lead-in"><b>Tenvura clinic management software runs a doctor's OPD clinic from registration to the day's collection.</b> It works in the browser on a computer or phone, in Hindi or English. Everything a clinic needs is in the base plan at ₹1,200 a month, with setup and staff training included. <a href="/demo/">Try the live demo</a>.</p>

<h2>Made for a busy OPD</h2>
<ul>
<li><b>Fast registration:</b> returning patients are found by mobile number, so the desk doesn't ask for the same details twice.</li>
<li><b>Follow-ups recognised:</b> follow-up visits are marked as such, so the right fee is charged.</li>
<li><b>Clean slips:</b> your logo, doctor's details and OPD hours, printed or sent on WhatsApp, with a private QR code the desk can scan to open the record.</li>
<li><b>Billing in seconds:</b> consultation, tests and procedures from your own price list; cash, UPI or card.</li>
<li><b>Know the day:</b> the daily collection report and growth charts for the doctor or owner.</li>
</ul>
{shot("/img/04-opd-slip.webp", "OPD slip with the clinic's logo, doctor's details and a private QR code", 1600, 1231)}

<h2>Less waiting in the waiting room</h2>
<p>Three add-ons help when the OPD gets crowded:</p>
<ul>
<li><b>Online booking link (₹300):</b> patients choose a doctor and a day from their phone and get a booking number. Share the link on WhatsApp and Google, and print the QR poster for your gate. On the day, the desk registers each booked patient in one click.</li>
<li><b>Token display screen (₹300):</b> the TV in the waiting room shows and announces the token being called. Only numbers, never names.</li>
<li><b>Automatic WhatsApp reminders (₹500):</b> follow-up reminders the day before, booking confirmations and appointment-day reminders, sent from your own WhatsApp Business number.</li>
</ul>
<p>Read more in <a href="/blog/shorter-opd-queues-tokens-booking-whatsapp-reminders/">Shorter OPD queues: tokens, online booking and WhatsApp reminders</a>.</p>

<h2>What it costs</h2>
<p>Most clinics need only the base plan: <b>₹1,200 a month</b>, with unlimited patients, bills and staff logins. A busy clinic with the booking link and token screen pays ₹1,800 a month. No setup fee, no GST added, and paying yearly costs 10 months. <a href="/pricing/#calculator">Work out your price</a>.</p>

<h2>Getting started</h2>
<p>We enter your doctors and fees, set up the slip with your logo, and train your receptionist. Most clinics start registering patients in the software the same week. On-site demos: {AREAS}; online everywhere else.</p>

<h2>Questions doctors ask</h2>
{faqs([
("Can I use it on my phone?", "Yes. It opens in the phone's browser, so you can check the day's patients and collection from anywhere."),
("Is there a limit on patients or staff?", "No. Patients, bills and staff logins are unlimited in the base plan."),
("Can my receptionist see the clinic's earnings?", "No. Reception logins never see revenue or the owner's reports."),
("What if I want to stop?", "You pay monthly with no lock-in, and you can download a complete copy of your data at any time."),
("Do you have dental features?", "Dental clinics use our <a href='/dental-clinic-management-software/'>dental edition</a>, with chairs, a tooth chart and treatment plans."),
])}
{cta("See how your clinic would run on it")}
{related([("Dental clinic software", "/dental-clinic-management-software/"), ("Hospital software", "/hospital-management-software/"), ("How to go paperless in your clinic", "/blog/how-to-go-paperless-in-your-clinic/"), ("Pricing", "/pricing/")])}
""",
    },
    {
        "slug": "dental-clinic-management-software",
        "title": "Dental Clinic Software: Tooth Chart & Treatment Plans · Tenvura",
        "h1": "Dental clinic software with tooth chart, treatment plans and instalments",
        "desc": "Dental clinic management software: appointments by chair, tooth chart, treatment plans paid in instalments, your own procedure prices and daily collection. ₹1,200 a month.",
        "crumb": "Dental clinic software",
        "price": 1200,
        "body": f"""
<p class="lead-in"><b>Tenvura's dental edition is practice management software made for dental clinics.</b> It keeps appointments by chair, a tooth chart for every patient, treatment plans paid in instalments, and the day's collection, in the browser. It is ₹1,200 a month with the dental tools included. <a href="/dental/tour/">Watch the dental tour</a>.</p>

<h2>Built around the chair, not the counter</h2>
<ul>
<li><b>Appointments by chair:</b> see the day for each chair and who is next.</li>
<li><b>Tooth chart:</b> record findings and treatments tooth by tooth, so the history is clear at every visit.</li>
<li><b>Treatment plans:</b> plan a course of treatment over several visits, with each procedure from your own price list.</li>
<li><b>Instalments:</b> patients pay for a plan in parts; the balance is always shown.</li>
<li><b>Your prices:</b> the owner edits the procedure price list at any time.</li>
<li><b>The day's collection:</b> cash, UPI and card, plus growth charts for the owner.</li>
</ul>
{shot("/img/d-chart.webp", "Tooth chart: findings and treatments recorded tooth by tooth", 1600, 1000)}
{shot("/img/d-plan.webp", "Treatment plan with procedures, payments made in instalments and the balance due", 1600, 1000)}

<h2>What it costs</h2>
<p><b>₹1,200 a month</b>, with the dental tools, unlimited patients and staff logins, setup, training, nightly backups and support included. A second clinic is an extra branch at ₹800 a month. No setup fee, no GST added, and paying yearly costs 10 months. <a href="/pricing/">See pricing</a>.</p>

<h2>Getting started</h2>
<p>We enter your chairs, procedures and prices and train your front desk. On-site demos: {AREAS}; online everywhere else. You can also <a href="/demo/">open the live demo</a> with made-up patients.</p>

<h2>Questions dentists ask</h2>
{faqs([
("Can patients pay a treatment plan in parts?", "Yes. Each payment is recorded against the plan, and the balance is shown on the patient's record."),
("Can I set my own procedure prices?", "Yes. The owner edits the price list, confirming each change with their password."),
("Is our data separate from other clinics?", "Yes. Every clinic has its own database, backed up and encrypted every night."),
("Does it work on a tablet at the chair?", "Yes. It opens in any browser on a computer, tablet or phone."),
])}
{cta("See the dental edition with your clinic's chairs")}
{related([("Clinic software", "/clinic-management-software/"), ("Dental software tour", "/dental/tour/"), ("Pricing", "/pricing/")])}
""",
    },
    {
        "slug": "nursing-home-management-software",
        "title": "Nursing Home Software: Beds, Billing & Discharge · Tenvura",
        "h1": "Nursing home software for beds, billing and discharge",
        "desc": "Software for nursing homes and small private hospitals: OPD, bed board, admissions with advances, operation schedule, final bill, discharge summary, PM-JAY claims. From ₹2,000 a month.",
        "crumb": "Nursing home software",
        "price": 2000,
        "body": f"""
<p class="lead-in"><b>In India a nursing home is a small private hospital, often with maternity and surgical beds, and Tenvura is built for exactly that.</b> It runs the OPD, the bed board, admissions and advances, the operation schedule, the final bill and the discharge summary. The base plan with beds &amp; IPD is ₹2,000 a month, setup included. <a href="/demo/">Try the live demo</a>.</p>

<h2>Where nursing homes lose time and money</h2>
<ul>
<li><b>Beds:</b> the bed board shows which beds are free in each ward at a glance, and bed charges are counted by the day automatically.</li>
<li><b>Advances:</b> every advance is recorded against the admission and taken off the final bill, so nothing is forgotten at discharge.</li>
<li><b>Operations:</b> the operation schedule shows what is planned and when.</li>
<li><b>Discharge:</b> the final bill (bed days, doctor fees, tests and procedures, minus advances and discount) and the discharge summary print together.</li>
<li><b>Insurance paperwork:</b> with the insurance &amp; TPA desk add-on, each cashless or reimbursement claim, PM-JAY included, is tracked step by step, so nothing waits unnoticed.</li>
</ul>
{shot("/img/10-ipd-bill.webp", "Final IPD bill: bed days, doctor fees and tests, minus advances, with the balance due", 1600, 1054)}

<h2>Everything else a nursing home needs</h2>
<ul>
<li>OPD registration and slips, billing with your own price list, and daily collection reports</li>
<li>Lab reports with reference ranges (add-on, ₹400)</li>
<li>Doctors, staff and monthly salary records</li>
<li>A login for each person; reception never sees revenue</li>
<li>Hindi screens for the staff (add-on, ₹200)</li>
</ul>

<h2>What it costs</h2>
<ul>
<li>Base plan + beds &amp; IPD: <b>₹2,000 a month</b></li>
<li>With the insurance &amp; TPA desk: <b>₹2,500 a month</b></li>
<li>With insurance and lab reports: <b>₹2,900 a month</b></li>
</ul>
<p>No setup fee, no GST added, and paying yearly costs 10 months. <a href="/pricing/#calculator">Work out your price</a>.</p>

<h2>Setup and support</h2>
<p>About three weeks from the first call. We enter your wards, beds, doctors and price list, train the desk and the owner, and support you on WhatsApp and phone in Hindi or English. On-site demos and setup: {AREAS}.</p>

<h2>Questions nursing homes ask</h2>
{faqs([
("Can we change bed charges and wards ourselves?", "Yes. The owner edits beds and prices at any time, confirming each change with their password."),
("Does the final bill include advances automatically?", "Yes. Every advance taken during the stay is subtracted, and the balance is shown."),
("Do you submit PM-JAY claims for us?", "No. The insurance desk tracks each claim's progress inside the software; the claim itself is still submitted on the scheme's portal."),
("What if we already use registers?", "Start with new admissions in the software from day one; old registers stay on the shelf for reference."),
])}
{cta("See it with your wards and beds")}
{related([("Hospital software", "/hospital-management-software/"), ("Checklist: hospital software for small hospitals in UP", "/blog/hospital-software-small-hospitals-uttar-pradesh/"), ("Pricing", "/pricing/")])}
""",
    },
]

# ---------------------------------------------------------------------------------------------
# Blog
# ---------------------------------------------------------------------------------------------
POSTS = json.loads((SITE / "tools" / "posts.json").read_text(encoding="utf-8"))


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


for page in PAGES:
    url = f"{BASE}/{page['slug']}/"
    trail, trail_data = crumbs([("Home", BASE + "/"), ("Solutions", BASE + "/solutions/"), (page["crumb"], url)])
    graph = [ORG, software(page["crumb"] + " by Tenvura", page["desc"], url, page["price"]), trail_data]
    body = f"""<main id="top">
  <article class="article article-wide">
    {trail}
    <h1>{esc(page['h1'])}</h1>
{page['body']}
  </article>
</main>"""
    hi_alt = alternates(url, f"{BASE}/hi/{page['slug']}/")
    write(SITE / page["slug"] / "index.html", head(page["title"], page["desc"], url, graph, alt=hi_alt) + TOP + body + FOOT)


def nice(day):
    d = datetime.date.fromisoformat(day)
    return f"{d.day} {d.strftime('%B %Y')}"


for post in POSTS:
    url = f"{BASE}/blog/{post['slug']}/"
    trail, trail_data = crumbs([("Home", BASE + "/"), ("Blog", BASE + "/blog/"), (post["short"], url)])
    graph = [ORG, trail_data, {"@type": "BlogPosting", "headline": post["title"], "description": post["desc"], "inLanguage": "en-IN",
                               "datePublished": post["date"], "dateModified": post.get("updated", post["date"]), "mainEntityOfPage": url,
                               "image": BASE + "/img/share-card.png", "author": AUTHOR, "publisher": {"@id": ORG_ID}}]
    updated = f" · Updated {nice(post['updated'])}" if post.get("updated") and post["updated"] != post["date"] else ""
    body = f"""<main id="top">
  <article class="article">
    {trail}
    <h1>{esc(post['title'])}</h1>
    <p class="meta">By <a href="/about/#team">the Tenvura team</a> · {nice(post['date'])}{updated}</p>
{post['body']}
{cta("Want to see how this works in practice?")}
{related([(n, u) for n, u in post.get("related", [])])}
  </article>
</main>"""
    write(SITE / "blog" / post["slug"] / "index.html", head(post["title"] + " · Tenvura", post["desc"], url, graph, "article") + TOP + body + FOOT)

cards = "\n".join(f'    <a class="post-card" href="/blog/{p["slug"]}/"><h2>{esc(p["title"])}</h2><p>{esc(p["desc"])}</p><small>{nice(p["date"])}</small></a>' for p in reversed(POSTS))
blog_url = BASE + "/blog/"
trail, trail_data = crumbs([("Home", BASE + "/"), ("Blog", blog_url)])
write(SITE / "blog" / "index.html",
      head("Blog: Guides for Clinics & Hospitals · Tenvura", "Practical guides for clinics, dental clinics, nursing homes and hospitals: choosing software, going paperless, OPD queues, prices and more.", blog_url, [ORG, trail_data])
      + TOP + f"""<main id="top">
  <section class="article" style="padding-bottom:16px">
    {trail}
    <h1>Blog</h1>
    <p class="meta">Practical guides for running a clinic or hospital, from Tenvura in Lucknow.</p>
  </section>
  <div class="posts">
{cards}
  </div>
</main>""" + FOOT)


# ---------------------------------------------------------------------------------------------
# Hindi pages (/hi/...), with the header and footer in Hindi
# ---------------------------------------------------------------------------------------------
sys.path.insert(0, str(SITE / "tools"))
import pages_hi  # noqa: E402

HI = json.loads(subprocess.run(["node", "-e", "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.TENVURA_HI))",
                                str((SITE / "assets" / "i18n-hi.js").resolve())], capture_output=True, text=True, check=True).stdout)


def to_hindi(fragment):
    """Header/footer text and labels in Hindi, from the site's own word list"""
    def text(m):
        raw = m.group(1)
        key = html.unescape(" ".join(raw.split()))
        return ">" + raw.replace(raw.strip(), esc(HI[key])) + "<" if key in HI and raw.strip() else m.group(0)
    out = re.sub(r">([^<>]+)<", text, fragment)
    out = re.sub(r'(aria-label|title)="([^"]+)"', lambda m: f'{m.group(1)}="{esc(HI.get(m.group(2), m.group(2)))}"', out)
    out = out.replace('<button class="lang-btn" id="langBtn" type="button" lang="hi" aria-label="हिंदी में पढ़ें">हिंदी</button>',
                      '<button class="lang-btn" id="langBtn" type="button" lang="en" aria-label="Read in English">English</button>')
    return out


TOP_HI, FOOT_HI = to_hindi(TOP), to_hindi(FOOT)


def faqs_hi(items):
    return faqs(items)


def cta_hi(text):
    return f'''<div class="cta"><b>{esc(text)}</b><p style="margin:6px 0 12px">बनावटी मरीज़ों वाला लाइव डेमो खुद चलाएँ, या अपने अस्पताल या क्लिनिक में मुफ़्त डेमो के लिए WhatsApp करें।</p>
<a class="btn btn-sky" href="/demo/">लाइव डेमो खोलें</a> <a class="btn btn-line" href="/contact/">मुफ़्त डेमो बुक करें</a> <a class="btn btn-line" href="/pricing/#calculator">अपना दाम निकालें</a></div>'''


def related_hi(links):
    return '<div class="related"><h2>ये भी देखें</h2><ul>' + "".join(f'<li><a href="{u}">{esc(n)}</a></li>' for n, u in links) + "</ul></div>"


for page in pages_hi.pages(shot, faqs_hi, cta_hi, related_hi):
    path = f"/hi/{page['slug']}/" if page["slug"] else "/hi/"
    url, en_url = BASE + path, BASE + page["en"]
    items = [("होम", BASE + "/hi/")] + ([] if not page["slug"] else [(page["crumb"], url)])
    trail, trail_data = crumbs(items) if page["slug"] else ("", None)
    graph = [ORG, software("Tenvura: " + page["crumb"], page["desc"], url, page["price"])] + ([trail_data] if trail_data else [])
    body = f"""<main id="top">
  <article class="article article-wide" lang="hi">
    {trail}
    <h1>{esc(page['h1'])}</h1>
{page['body']}
  </article>
</main>"""
    write(SITE / path.strip("/") / "index.html", head(page["title"], page["desc"], url, graph, lang="hi", alt=alternates(en_url, url)) + TOP_HI + body + FOOT_HI)

# Hand-written English pages that have a Hindi version
for rel, hi_path in (("index.html", "/hi/"), ("pricing/index.html", "/hi/pricing/")):
    f = SITE / rel
    text = f.read_text(encoding="utf-8")
    en_url = BASE + "/" + rel.replace("index.html", "")
    block = alternates(en_url, BASE + hi_path)
    if "<!-- parts:hreflang -->" in text:
        text = re.sub(r"<!-- parts:hreflang -->.*?<!-- /parts:hreflang -->", lambda _: block, text, flags=re.S)
    else:
        text = text.replace(f'<link rel="canonical" href="{en_url}">', f'<link rel="canonical" href="{en_url}">\n{block}', 1)
    f.write_text(text, encoding="utf-8")

# ---------------------------------------------------------------------------------------------
# Sitemap: every indexable page, with the date its file last changed
# ---------------------------------------------------------------------------------------------
NOT_LISTED = {"demo/open", "dental/demo", "dental"}   # redirects and the dental landing that forwards


def last_changed(path):
    out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", str(path)], cwd=SITE, capture_output=True, text=True).stdout.strip()
    return out or TODAY


urls = []
for path in sorted(SITE.rglob("index.html")):
    rel = str(path.relative_to(SITE).parent)
    if ".git" in path.parts or rel in NOT_LISTED or "noindex" in path.read_text(encoding="utf-8")[:3000]:
        continue
    loc = BASE + "/" + ("" if rel == "." else rel + "/")
    urls.append((loc, last_changed(path)))
urls.sort(key=lambda u: (u[0] != BASE + "/", u[0]))
write(SITE / "sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      + "".join(f"  <url><loc>{loc}</loc><lastmod>{mod}</lastmod></url>\n" for loc, mod in urls) + "</urlset>\n")
print(f"built {len(PAGES)} pages, {len(POSTS)} posts, sitemap with {len(urls)} addresses")
