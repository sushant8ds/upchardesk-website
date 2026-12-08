"""Builds tenvura.in/blog/ pages from the About page's header and footer.

New article: add an entry to POSTS (newest last), run `python3 tools/build_blog.py .` from the
website folder, and add the new address to sitemap.xml. No made-up numbers or reviews.
"""
import html, json, re, sys
from pathlib import Path

SITE = Path(sys.argv[1])
about = (SITE / "about" / "index.html").read_text(encoding="utf-8")
HEAD_END = about.index("<style>html,body{margin:0}</style>")
TOP = about[about.index("<style>html,body{margin:0}</style>"):about.index('<main id="top">')]
TOP = TOP.replace('<a href="/about/" class="active" aria-current="page">About us</a>', '<a href="/about/">About us</a>')
FOOT = about[about.index("</main>") + len("</main>"):]

POSTS = [
    {
        "slug": "hospital-software-small-hospitals-uttar-pradesh",
        "date": "2026-12-08",
        "title": "Hospital software for small hospitals in Uttar Pradesh: a practical checklist",
        "desc": "What a small hospital or nursing home in UP should look for in hospital software: OPD, billing, IPD, Hindi screens, internet problems, backups and fair pricing.",
        "body": """
<p>Most hospitals and nursing homes in Uttar Pradesh still run on registers, receipt books and a computer used only for typing bills. Software can save a lot of time at the front desk, but only if it fits how a hospital in a district town actually works. Here is a checklist to use when you compare options, including ours.</p>

<h2>1. It must make the OPD desk faster, not slower</h2>
<p>The OPD counter is where software is won or lost. If registering a patient takes longer than writing in the register, the staff will stop using it within a week. Check that:</p>
<ul>
<li>A returning patient can be found by mobile number or name in a few seconds.</li>
<li>The OPD slip, fee receipt and token number print in one step.</li>
<li>Follow-up visits within the free period are recognised automatically.</li>
<li>The doctor's fee, payment mode (cash, UPI, card) and daily collection are recorded without extra typing.</li>
</ul>
<p>Ask for a live demo and register a patient yourself. Better still, ask your receptionist to try it.</p>

<h2>2. Billing that matches your price list</h2>
<p>Every hospital has its own rates for consultation, tests, procedures, rooms and nursing. The software should let you keep your own price list and change it yourself, and the bill should show each item clearly so there are no arguments at the counter. Look for discounts with a reason recorded, refunds, and a day-end report that matches the cash in the drawer.</p>

<h2>3. Beds and admissions, if you admit patients</h2>
<p>A nursing home needs more than OPD: a bed board by ward, admission with advance payment, daily charges, an operation schedule, a final bill and a discharge summary. If you run only an OPD clinic, you should not have to pay for these. Ask whether IPD is a separate add-on.</p>

<h2>4. Hindi on the screen</h2>
<p>Many front-desk staff are more comfortable reading Hindi. Software with Hindi screens, and printed slips in the language your patients read, reduces mistakes and training time. Check that staff can switch between Hindi and English themselves.</p>

<h2>5. It keeps working when the internet is weak</h2>
<p>Internet in many towns drops for a few minutes at a time. Ask what happens then. Cloud software that opens in a browser is easier to look after than software installed on one computer, because there is nothing to repair when that computer fails, but it should load quickly on a normal mobile connection. Keep a phone hotspot as a backup connection at the desk.</p>

<h2>6. Your data stays yours</h2>
<ul>
<li>Each hospital should have its own separate database, not share one with other customers.</li>
<li>Backups should be automatic, every day, and kept encrypted.</li>
<li>You should be able to get a full copy of your data whenever you ask, and when you leave.</li>
<li>Every login should be personal, with the owner able to see who did what.</li>
</ul>
<p>India's Digital Personal Data Protection Act, 2023 makes hospitals responsible for how patient data is kept. Ask the vendor in writing how they handle it.</p>

<h2>7. ABHA and ABDM readiness</h2>
<p>The Ayushman Bharat Digital Mission (ABDM) links patient records to an ABHA number. Even if you do not use it today, choose software that can record ABHA numbers and is working towards ABDM integration, so you are not forced to change software later.</p>

<h2>8. Clear monthly pricing, no large upfront cost</h2>
<p>Be careful with large one-time licence fees and yearly "maintenance" charges. A clear monthly price, with add-ons you can switch on only when needed, keeps the cost proportional to what you use. Ask what is included: setup, staff training, updates and support should not be extra.</p>

<h2>9. Support you can actually reach</h2>
<p>When something goes wrong at 11 in the morning with a queue at the desk, you need an answer on WhatsApp or the phone, in Hindi, quickly. Ask who will answer and how.</p>

<div class="note"><b>Quick test:</b> during a demo, register a new patient, take the fee, print the slip, find the same patient again by mobile number, and print the day's collection report. If all of that feels easy, the software is a good fit for your desk.</div>
""",
    },
    {
        "slug": "how-to-go-paperless-in-your-clinic",
        "date": "2026-12-08",
        "title": "How to go paperless in your clinic: a step-by-step plan",
        "desc": "A practical, step-by-step plan to move a clinic or small hospital from registers and receipt books to software, without disturbing the OPD.",
        "body": """
<p>Going paperless does not mean throwing away every register on day one. The clinics that succeed move one step at a time, starting where paper causes the most trouble: finding old patients, adding up the day's cash, and lost reports. Here is a plan that works without disturbing your OPD.</p>

<h2>Step 1: Decide what problem you are solving first</h2>
<p>Write down the three things that waste the most time today. Common answers are searching for an old patient's record, tallying cash at the end of the day, and patients asking "is my report ready?". Start with these. Everything else can come later.</p>

<h2>Step 2: Get the basic equipment</h2>
<ul>
<li>One computer or laptop at the reception desk (a basic model is enough for browser-based software).</li>
<li>A printer for OPD slips and bills. A thermal receipt printer is fast and cheap to run; a normal printer works too.</li>
<li>A reliable internet connection, plus a mobile hotspot as a backup.</li>
<li>Optional: a tablet or phone for the doctor, and a TV in the waiting room for token numbers.</li>
</ul>

<h2>Step 3: Start with new OPD registrations only</h2>
<p>From a chosen date, register every new OPD patient in the software and print the slip from it. Keep the old register on the shelf for reference. Do not try to type in years of old records; enter an old patient only when they come back. Within a few months most regular patients will be in the system.</p>

<h2>Step 4: Move billing and the daily cash report</h2>
<p>Once registration is smooth, take all payments through the software: consultation, tests and procedures, with the payment mode recorded. At closing time, print the day's collection report and match it with the cash and UPI received. This single habit usually pays for the software.</p>

<h2>Step 5: Lab reports and messages to patients</h2>
<p>If you have a lab, enter results in the software and print them with reference ranges. Patients can be told on WhatsApp when the report is ready, so fewer people wait at the counter or call to ask.</p>

<h2>Step 6: Give every staff member their own login</h2>
<p>Shared passwords make it impossible to know who changed what. Give each person their own login with only the access they need. The owner should be able to see the reports and the record of changes.</p>

<h2>Step 7: Make sure backups are automatic</h2>
<p>Paper can burn or get wet; a single computer can fail. Use software that backs up your data automatically every day, keeps copies safely outside the hospital, and can give you a full copy on request.</p>

<h2>Step 8: Train the staff, then keep listening</h2>
<p>Most resistance comes from staff who are worried they will be slower. Train them during a quiet hour, let them practise on a demo, and sit with them for the first few busy mornings. Ask them every week what is still difficult, and ask your software provider to fix it.</p>

<h2>A realistic timeline</h2>
<ol>
<li><b>Week 1:</b> setup, price list, logins and training.</li>
<li><b>Weeks 2 to 4:</b> all new OPD registrations and billing in the software.</li>
<li><b>Month 2:</b> lab reports, daily reports, WhatsApp messages.</li>
<li><b>Month 3 onwards:</b> admissions, discharge and anything else you need.</li>
</ol>

<div class="note"><b>Remember:</b> keep the old registers safely for as long as the rules for medical records in your state require. Paperless means new work happens in the software; it does not mean destroying old records.</div>
""",
    },
    {
        "slug": "shorter-opd-queues-tokens-booking-whatsapp-reminders",
        "date": "2026-12-08",
        "title": "Shorter OPD queues: tokens, online booking and WhatsApp reminders",
        "desc": "Simple ways a clinic or hospital can reduce crowding and confusion in the OPD: token numbers on a waiting-room screen, online booking, and WhatsApp reminders.",
        "body": """
<p>A crowded waiting room is stressful for patients and staff alike. Much of the crowd is not caused by the doctor being slow, but by uncertainty: patients don't know their turn, come too early, or forget their follow-up date and arrive all on the same day. Three simple tools fix most of this.</p>

<h2>1. Token numbers on a waiting-room screen</h2>
<p>When every patient gets a token number at registration and the current number is shown on a TV in the waiting room, people stop crowding the doctor's door and asking the receptionist "how long?". A good token screen:</p>
<ul>
<li>Shows the number being called for each doctor, large enough to read from across the room.</li>
<li>Plays a sound and announces the number, so patients who are not watching still hear it.</li>
<li>Shows only numbers, never patients' names, to protect their privacy.</li>
<li>Works on any smart TV or an old laptop connected to a TV, with just a browser.</li>
</ul>

<h2>2. An online booking link</h2>
<p>Many patients would happily book a day in advance from their phone instead of standing in line at 9 AM. A booking link that you share on WhatsApp, Google Maps and a QR poster at the entrance lets them choose a doctor and a day and receive a booking number. On the day, the desk sees the list of bookings and registers each patient with one click when they arrive.</p>
<p>Keep it simple: a limit on bookings per doctor per day, closed days for Sundays and holidays, and a clear message that emergencies should come directly.</p>

<h2>3. WhatsApp reminders</h2>
<p>Patients forget follow-up dates. A short WhatsApp message the day before, in Hindi or English, brings them back on the right day and spreads visits more evenly. The same idea works for:</p>
<ul>
<li>Confirming an online booking with the booking number.</li>
<li>Reminding patients on the morning of their appointment.</li>
<li>Telling patients their lab report is ready, so they don't come back too early.</li>
</ul>
<p>Messages should be sent from the hospital's own WhatsApp Business number, only at reasonable hours, and only to patients who have agreed to be contacted.</p>

<h2>Start small</h2>
<p>You don't need all three at once. Token numbers alone make a visible difference in the first week. Add WhatsApp reminders when you want fewer missed follow-ups, and online booking when patients start asking for it.</p>

<div class="note">All three are available as optional add-ons in the Tenvura software, switched on only for hospitals that want them. <a href="/pricing/#addons">See add-on prices</a>.</div>
""",
    },
]

CTA = """<div class="cta"><b>Want to see how this works in practice?</b><p style="margin:6px 0 12px">Try the live demo or ask us on WhatsApp. We set everything up and train your staff.</p>
<a class="btn btn-sky" href="/demo/">Open the live demo</a> <a class="btn btn-line" href="/contact/">Contact us</a></div>"""


def head(title, desc, url, extra=""):
    t, d = html.escape(title), html.escape(desc)
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t}</title>
<meta name="description" content="{d}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700;6..12,800&display=swap">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:type" content="{'article' if extra else 'website'}">
<meta name="theme-color" content="#222c7d">
<meta property="og:url" content="{url}">
<meta property="og:image" content="https://tenvura.in/img/share-card.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{url}">
{extra}"""


def nice(d):
    y, m, day = d.split("-")
    return f"{int(day)} {['January','February','March','April','May','June','July','August','September','October','November','December'][int(m)-1]} {y}"


out = SITE / "blog"
for p in POSTS:
    url = f"https://tenvura.in/blog/{p['slug']}/"
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": p["title"], "description": p["desc"],
          "datePublished": p["date"], "dateModified": p["date"], "mainEntityOfPage": url,
          "image": "https://tenvura.in/img/share-card.png",
          "author": {"@type": "Organization", "name": "Tenvura", "url": "https://tenvura.in/"},
          "publisher": {"@type": "Organization", "name": "Tenvura", "logo": {"@type": "ImageObject", "url": "https://tenvura.in/img/apple-touch-icon.png"}}}
    extra = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace("<", "\\u003c") + "</script>\n"
    page = head(p["title"] + " · Tenvura", p["desc"], url, extra) + TOP + f"""<main id="top">
  <article class="article">
    <p class="kicker"><a href="/blog/">Blog</a></p>
    <h1>{html.escape(p['title'])}</h1>
    <p class="meta">Tenvura · {nice(p['date'])}</p>
{p['body']}
{CTA}
  </article>
</main>""" + FOOT
    (out / p["slug"]).mkdir(parents=True, exist_ok=True)
    (out / p["slug"] / "index.html").write_text(page, encoding="utf-8")

cards = "\n".join(f"""    <a class="post-card" href="/blog/{p['slug']}/"><h2>{html.escape(p['title'])}</h2><p>{html.escape(p['desc'])}</p></a>""" for p in POSTS)
index = head("Blog · Tenvura hospital & clinic software", "Practical guides for clinics, dental clinics, nursing homes and hospitals in Uttar Pradesh: software, going paperless, OPD queues and more.", "https://tenvura.in/blog/") + TOP + f"""<main id="top">
  <section class="article" style="padding-bottom:16px">
    <h1>Blog</h1>
    <p class="meta">Practical guides for running a clinic or hospital, from the Tenvura team in Lucknow.</p>
  </section>
  <div class="posts">
{cards}
  </div>
</main>""" + FOOT
out.mkdir(exist_ok=True)
(out / "index.html").write_text(index, encoding="utf-8")
print("built", len(POSTS), "posts")
