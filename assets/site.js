/* ======================================================================
   EDIT HERE: everything that changes once the company is registered.
   Leave a value empty ("") until you have the real one; the page then
   shows "registration in progress" or hides it, and never invents details.
   ====================================================================== */
const CONFIG = {
  brand: "Tenvura",            // the company / product name
  logoParts: ["Ten", "vura"],          // header logo: first part dark, second part blue
  whatsapp: "919362414164",            // WhatsApp number with country code, digits only, e.g. "919XXXXXXXXX"
  phone: "+91 93624 14164",            // e.g. "+91 9XXXX XXXXX"
  email: "",                           // e.g. "hello@yourdomain.in"
  city: "Lucknow, Uttar Pradesh",
  demoUrl: "/demo/open/",               // forwards to the live demo (its address is set in demo/open/index.html)
  tourUrl: "/tour/",
  inbox: "",                           // website inbox: the Google Apps Script web app address ending in /exec
                                       // (set-up: tools/inbox/Code.gs). Empty: the forms only open WhatsApp
  price: "₹1,200",
  company: {                           // from your registration certificate
    legalName: "Tenvura",              // e.g. "XYZ Healthtech Private Limited"
    type: "Proprietorship (Udyam registered)",
    cin: "",                           // Corporate Identification Number (Pvt Ltd only)
    udyam: "UDYAM-UP-47-0066203",      // Udyam registration number
    gstin: "",
    address: ""                        // registered office address
  },
  numbers: [                           // only numbers you can prove
    { value: "1", label: "hospital live, in daily use" },
    { value: "2", label: "editions: hospital and dental" },
    { value: "1,200+", label: "automatic checks before each hospital update" }
  ],
  team: [                              // photo: a file published with the page ("img/...") or a web address ("https://...")
    { name: "P.C. Tiwari", role: "Founder & Owner", qual: "", about: "Leads the company and its work with hospitals and clinics.", photo: "/img/team-pc.webp" },
    { name: "Shivam Tripathi", role: "Co-founder & Finance Director", qual: "", about: "Co-founded the company and looks after its finances, plans and billing.", photo: "/img/team-shivam.webp" },
    { name: "Dr. Punit Tiwari", role: "Medical Advisor", qual: "MBBS \u00b7 Orthopaedic resident", about: "Brings a doctor's view of the OPD and the wards to the software.", photo: "/img/team-punit.webp" },
  ],
  reviews: [                           // only real feedback, with the doctor's permission
    // { name: "Dr. ...", place: "... Hospital, ...", text: "...", stars: 5 }
  ]
};

// A page can show its own screens (the dental page does) by setting window.PAGE_SCREENS first
const SCREENS = window.PAGE_SCREENS || [
  { cat: "Reception", title: "Register a patient in about a minute", text: "Pick the doctor and the fee fills itself in. Returning patients are found by mobile number.", img: "/img/03-opd-new.webp" },
  { cat: "Prescription slip", title: "A clean slip, printed or on WhatsApp", text: "Your logo, the doctor's details and OPD hours, with a private QR code.", img: "/img/04-opd-slip.webp" },
  { cat: "Billing", title: "Bill tests with one click", text: "Quick buttons for common tests, your own price list, and cash, UPI or card.", img: "/img/06-billing.webp" },
  { cat: "Beds & IPD", title: "Every bed at a glance", text: "Live occupancy by ward, advances, operation schedule and bed changes.", img: "/img/08-ipd.webp" },
  { cat: "Discharge", title: "The final bill, worked out for you", text: "Bed days, doctor fees and tests, minus advances, with the balance shown.", img: "/img/10-ipd-bill.webp" },
  { cat: "Owner's analytics", title: "Watch your hospital grow", text: "Month-by-month charts of money collected, new patients, visits, admissions and the busiest hours.", img: "/img/13-analytics.webp" }
];

const FEATURES = [
  { icon: "i-id", title: "OPD registration", text: "New, follow-up and emergency visits. Choosing the doctor fills in the department and fee.", keys: "opd registration reception register patient new followup emergency visit" },
  { icon: "i-qr", title: "Slips with QR code", text: "Print or WhatsApp the slip. Scan its QR at the desk to open the patient's record.", keys: "slip prescription qr print whatsapp opd slip" },
  { icon: "i-card", title: "Billing in seconds", text: "One-click buttons for common tests, your own price list, and cash, UPI or card, even split.", keys: "billing bill payment cash upi card counter invoice" },
  { icon: "i-flask", title: "Tests & procedures", text: "Investigations, procedures and services from your price list, on the patient's bill.", keys: "tests lab investigation procedure pathology xray price list" },
  { icon: "i-bed", addon: true, title: "Beds & admissions", text: "Live occupancy by ward. Bed charges are counted by the day automatically.", keys: "beds bed management ipd admission admit ward occupancy ot operation" },
  { icon: "i-file", addon: true, title: "Discharge & final bill", text: "Advances, charges and discount in one bill, plus a printed discharge summary.", keys: "discharge final bill summary advance discount ipd bill" },
  { icon: "i-chart", title: "Reports & growth charts", text: "Daily collection by cash, UPI and card, plus bar, pie and heatmap charts of money, patients and visits, month by month.", keys: "reports collection daily revenue owner accounts income analytics charts graphs growth pie bar heatmap trend busy hours" },
  { icon: "i-users", title: "Staff & salaries", text: "Doctors with fees and registration details, employees and monthly salary tracking.", keys: "staff salaries salary employees doctors payroll" },
  { icon: "i-lock", title: "A login for each person", text: "Reception never sees revenue. Switch off a login the day someone leaves.", keys: "login logins password users roles access staff login security" },
  { icon: "i-shield", title: "ABHA support", text: "Records ABHA and patient consent, and prints your HFR and doctors' HPR IDs. ABDM integration is approved in NHA's sandbox.", keys: "abha abdm hfr hpr consent government ayushman" },
  { icon: "i-rupee", title: "Change your own prices", text: "The owner edits the price list and beds, confirmed with their password.", keys: "prices price list rates edit change fees" },
  { icon: "i-db", title: "Your data, always", text: "Nightly encrypted backup, and download a full copy of your data any time.", keys: "backup data download export copy" },
  { icon: "i-tooth", title: "Dental tools", text: "For dental clinics: chairs, tooth chart, treatment plans and instalments.", keys: "dental dentist tooth teeth chart chair treatment plan instalment" },
  { icon: "i-chat", addon: true, title: "WhatsApp messages", text: "Report-ready messages and follow-up reminders, in Hindi or English, from your own WhatsApp.", keys: "whatsapp message reminder follow-up followup report ready sms" },
  { icon: "i-shield", addon: true, title: "Insurance & TPA desk", text: "Cashless and reimbursement claims, PM-JAY included, tracked step by step.", keys: "insurance tpa cashless claim pmjay ayushman reimbursement" },
  { icon: "i-flask", addon: true, title: "Lab reports", text: "Results of billed tests with reference ranges, high and low marked, printed on your letterhead.", keys: "lab laboratory pathology report results reference range cbc test report print" },
  { icon: "i-chat", addon: true, title: "Automatic WhatsApp reminders", text: "Follow-up, booking and appointment-day reminders and report-ready messages go out by themselves.", keys: "automatic reminder whatsapp follow-up appointment booking confirmation report ready" },
  { icon: "i-qr", addon: true, title: "Online booking link", text: "Patients book a doctor and a day from their phone; the desk registers them in one click when they arrive.", keys: "online booking appointment book doctor link qr poster patient phone" },
  { icon: "i-users", addon: true, title: "Token display screen", text: "The waiting-room TV shows and announces the token being called for each doctor. Numbers only, never names.", keys: "token display screen tv queue waiting room call next number announcement" },
  { icon: "i-id", addon: true, title: "Hindi screens", text: "The whole software in Hindi for your staff, with a one-click switch to English.", keys: "hindi language screens staff hindi software english switch" },
  { icon: "i-phone", title: "Any computer or phone", text: "Opens in the browser. No server to buy and nothing to install.", keys: "phone mobile computer tablet browser install server" }
];

const esc = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waLink = text => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}` : null;
const $ = id => document.getElementById(id);

// Brand name everywhere; the header logo shows the second half in blue
for (const el of document.querySelectorAll("[data-brand]")) el.textContent = CONFIG.brand;
// Logo: CONFIG.logoParts (dark, blue); otherwise the first word dark and the rest blue, or one-word names split at the last capital
const split = CONFIG.logoParts ? [null, ...CONFIG.logoParts] : CONFIG.brand.includes(" ") ? CONFIG.brand.match(/^(\S+ )(.+)$/) : CONFIG.brand.match(/^(.+?)([A-Z][a-z]+)$/);
document.querySelector("[data-brand-split]").innerHTML = split ? `${esc(split[1])}<b>${esc(split[2])}</b>` : esc(CONFIG.brand);
if ($("year")) $("year").textContent = new Date().getFullYear();

for (const el of document.querySelectorAll("[data-whatsapp]")) {
  const link = waLink(el.dataset.whatsapp);
  if (link) { el.href = link; el.target = "_blank"; el.rel = "noopener"; }
}

// Mobile menu
if ($("menuBtn")) {
const menuBtn = $("menuBtn"), menu = $("menu");
menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", String(menu.classList.toggle("open"))));
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
}

// Features
if ($("searchForm") || $("featureGrid")) {
if ($("featureGrid")) $("featureGrid").innerHTML = FEATURES.map((f, i) => `<div class="feature" data-i="${i}"><span class="ficon"><svg class="icon"><use href="#${f.icon}"/></svg></span><h3>${esc(f.title)}${f.addon ? ' <span class="badge">Add-on</span>' : ""}</h3><p>${esc(f.text)}</p></div>`).join("");
const featureEls = [...document.querySelectorAll(".feature")];

function findFeatures(query) {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 1);
  if (!words.length) return [];
  return FEATURES.map((f, i) => ({ i, score: words.filter(w => (f.keys + " " + f.title.toLowerCase()).includes(w)).length })).filter(r => r.score).sort((a, b) => b.score - a.score);
}
let hitTimer;
function showFeatures(query) {
  const hits = findFeatures(query);
  featureEls.forEach(el => el.classList.remove("hit"));
  if (!hits.length) return false;
  const best = hits[0].score;
  hits.filter(h => h.score === best).forEach(h => featureEls[h.i].classList.add("hit"));
  featureEls[hits[0].i].scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  clearTimeout(hitTimer);
  hitTimer = setTimeout(() => featureEls.forEach(el => el.classList.remove("hit")), 4000);
  return true;
}
function search(q) {
  const msg = $("searchMsg");
  if (!q) { if (msg) msg.textContent = "Type what you need, for example billing or beds."; return; }
  if (!$("featureGrid")) {
    if (!findFeatures(q).length) { if (msg) msg.textContent = `We couldn't find "${q}". Ask us on WhatsApp, we may already do it.`; return; }
    location.href = "/features/?q=" + encodeURIComponent(q) + "#features"; return;
  }
  if (msg) msg.textContent = showFeatures(q) ? "" : `We couldn't find "${q}". Ask us on WhatsApp, we may already do it.`;
}
if ($("searchForm")) $("searchForm").addEventListener("submit", e => { e.preventDefault(); search($("q").value.trim()); });
document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => { if ($("q")) $("q").value = c.dataset.q; search(c.dataset.q); }));
const startQuery = new URLSearchParams(location.search).get("q");
if (startQuery && $("featureGrid")) setTimeout(() => showFeatures(startQuery), 300);
}

// Carousel
if ($("track")) {
const track = $("track"), prev = $("prevBtn"), next = $("nextBtn");
const step = () => { const c = track.querySelector(".card"); return c ? c.getBoundingClientRect().width + 20 : 300; };
prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
function arrows() { prev.disabled = track.scrollLeft < 8; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; }
track.addEventListener("scroll", arrows, { passive: true }); addEventListener("resize", arrows); arrows();
}

// Screens with an enlarge view
if ($("screenCards")) {
$("screenCards").innerHTML = SCREENS.map((s, i) => `<article class="shot"><button type="button" data-shot="${i}" aria-label="Enlarge: ${esc(s.title)}"><img src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy"></button><span class="cat">${esc(s.cat)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("");
const viewer = $("viewer");
$("screenCards").addEventListener("click", e => {
  const b = e.target.closest("[data-shot]"); if (!b) return;
  const s = SCREENS[b.dataset.shot];
  $("viewerTitle").textContent = s.title; $("viewerImg").src = s.img; $("viewerImg").alt = s.title;
  if (viewer.showModal) viewer.showModal(); else viewer.setAttribute("open", "");
});
$("viewerClose").addEventListener("click", () => viewer.close ? viewer.close() : viewer.removeAttribute("open"));
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
}

// Numbers and price
if ($("stats")) $("stats").innerHTML = CONFIG.numbers.map(n => `<div class="stat"><b>${esc(n.value)}</b><span>${esc(n.label)}</span></div>`).join("");
if ($("price")) $("price").firstChild.textContent = CONFIG.price + " ";

// Demo and tour links
if ($("demoLink")) $("demoLink").href = CONFIG.demoUrl;
if ($("tourLink")) { $("tourLink").href = CONFIG.tourUrl; $("tourLink").removeAttribute("target"); }

// Team
if ($("teamList")) {
$("teamList").innerHTML = CONFIG.team.map(m => `
  <article class="member">
    <div class="photo">${m.photo && /^(https:\/\/|\/img\/)/.test(m.photo) ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : `<svg class="icon" role="img" aria-label="Photo to be added"><use href="#i-person"/></svg>`}<div class="photo-cap"><h3>${esc(m.name)}</h3><div class="role">${esc(m.role)}</div></div></div>
    <div class="member-body">${m.qual ? `<div class="qual">${esc(m.qual)}</div>` : ""}<p>${esc(m.about)}</p></div>
  </article>`).join("");
}

// Website inbox: forms are saved in our own Google Sheet, which also emails us (tools/inbox/Code.gs).
// Without an inbox address the forms only open WhatsApp.
const INBOX = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(CONFIG.inbox || "") ? CONFIG.inbox : "";
function saveToInbox(data) {
  if (!INBOX) return Promise.resolve(false);
  const ctrl = window.AbortController ? new AbortController() : null;
  const timer = setTimeout(() => ctrl && ctrl.abort(), 15000);
  // Sent as plain text, so the browser sends it at once without first asking Google for permission
  return fetch(INBOX, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "text/plain;charset=utf-8" }, signal: ctrl ? ctrl.signal : undefined })
    .then(r => (r.ok ? r.json() : null)).then(j => !!(j && j.ok)).catch(() => false)
    .finally(() => clearTimeout(timer));
}

// Feedback shown on the website: only real feedback, each one allowed by its writer and approved by us.
// It comes from the inbox (rows ticked "Show on website") and from CONFIG.reviews.
const ROLE_LABELS = { "Doctor": "Doctor", "Staff": "Staff", "Hospital or clinic owner": "Hospital or clinic owner" };
function loadSays() {
  const own = (CONFIG.reviews || []).map(r => ({ name: r.name, role: r.role || "", place: r.place || "", rating: r.stars || 0, text: r.text }));
  if (!INBOX) return Promise.resolve(own);
  try {
    const kept = JSON.parse(sessionStorage.getItem("tenvura-says") || "null");
    if (kept && Date.now() - kept.t < 300000 && Array.isArray(kept.list)) return Promise.resolve(kept.list.concat(own));
  } catch (e) { /* not kept in this browser */ }
  const ctrl = window.AbortController ? new AbortController() : null;
  const timer = setTimeout(() => ctrl && ctrl.abort(), 12000);
  return fetch(INBOX, { signal: ctrl ? ctrl.signal : undefined })
    .then(r => (r.ok ? r.json() : null))
    .then(j => {
      const list = (j && j.ok && Array.isArray(j.testimonials) ? j.testimonials : []).filter(t => t && typeof t.text === "string" && t.text.trim());
      try { sessionStorage.setItem("tenvura-says", JSON.stringify({ t: Date.now(), list })); } catch (e) { /* not kept */ }
      return list.concat(own);
    })
    .catch(() => own)
    .finally(() => clearTimeout(timer));
}
function initials(name) {
  const words = String(name).replace(/^(dr|mr|mrs|ms|shri|smt)\.?\s+/i, "").trim().split(/\s+/).filter(Boolean);
  return words.slice(0, 2).map(w => Array.from(w)[0] || "").join("").toUpperCase();
}
function sayCard(t) {
  const n = Math.max(0, Math.min(5, Math.round(Number(t.rating)) || 0));
  const name = String(t.name || "").trim(), place = String(t.place || "").trim(), role = ROLE_LABELS[t.role] || "";
  const meta = [role ? `<span>${esc(role)}</span>` : "", place ? `<span translate="no">${esc(place)}</span>` : ""].filter(Boolean).join(", ");
  return `<figure class="say">
    ${n ? `<div class="say-stars" role="img" aria-label="Rated ${n} out of 5"><span>${"★".repeat(n)}</span><span class="off">${"★".repeat(5 - n)}</span></div>` : ""}
    <blockquote translate="no"><p>${esc(t.text.trim())}</p></blockquote>
    <figcaption>${name ? `<span class="say-av" aria-hidden="true" translate="no">${esc(initials(name))}</span>` : ""}<span class="say-who">${name ? `<b translate="no">${esc(name)}</b>` : ""}${meta ? `<span class="say-meta">${meta}</span>` : ""}</span></figcaption>
  </figure>`;
}
function renderSays(list) {
  // Home page: up to six cards; the section stays hidden until there is at least one
  const home = $("says"), row = $("saysList");
  if (home && row && list.length) {
    row.innerHTML = list.slice(0, 6).map(sayCard).join("");
    home.hidden = false;
    const cards = [...row.children], head = home.querySelector(".h-head");
    swipeRow(row);                                     // phones: a swipeable strip, like the other card rows
    if (!calm) {
      if (head) head.dataset.reveal = "up";
      if (!row.dataset.reveal) cards.forEach((c, i) => { c.dataset.reveal = "up"; c.style.setProperty("--d", i % 3); });
    }
    revealer.watch([head, row, ...cards].filter(el => el && el.dataset.reveal));
  }
  // About page: all of it, four at first
  const box = $("reviews");
  if (!box) return;
  box.removeAttribute("aria-busy");
  if (!list.length) {
    box.innerHTML = `<div class="empty"><b>Be the first to share feedback</b><span>We are collecting feedback from the doctors, staff and hospitals who use it. Yours could be the first one here.</span></div>`;
    return;
  }
  const FIRST = 4;
  box.innerHTML = `<div class="says">${list.map(sayCard).join("")}</div>` +
    (list.length > FIRST ? `<button type="button" class="btn btn-line says-more">Show all ${list.length}</button>` : "");
  const all = [...box.querySelectorAll(".say")];
  all.slice(FIRST).forEach(c => { c.hidden = true; });
  const more = box.querySelector(".says-more");
  if (more) more.addEventListener("click", () => {
    all.forEach(c => { c.hidden = false; });
    more.remove();
    all[FIRST].tabIndex = -1; all[FIRST].focus({ preventScroll: true });
  });
}
if ($("says") || $("reviews")) {
  if ($("reviews") && INBOX) {
    $("reviews").setAttribute("aria-busy", "true");
    $("reviews").innerHTML = `<div class="says-wait"><span class="sr-only">Loading feedback…</span><i></i><i></i><i></i><i></i></div>`;
  }
  loadSays().then(renderSays);             // runs after this whole file, so the motion helpers below are ready
}

// Contact details
if ($("contactList")) {
const contacts = [];
if (CONFIG.whatsapp) contacts.push({ icon: "i-chat", label: "WhatsApp", value: "+" + CONFIG.whatsapp, link: waLink("Hello, I would like a demo of your hospital software.") });
if (CONFIG.phone) contacts.push({ icon: "i-phone", label: "Phone", value: CONFIG.phone, copy: true });
if (CONFIG.email) contacts.push({ icon: "i-mail", label: "Email", value: CONFIG.email, copy: true });
contacts.push({ icon: "i-pin", label: "Location", value: CONFIG.city });
if (!CONFIG.whatsapp && !CONFIG.phone) contacts.unshift({ icon: "i-phone", label: "Phone & WhatsApp", value: "Being added. Use the form to leave your number and we'll call you." });
$("contactList").innerHTML = contacts.map(c => `
  <div class="citem"><span class="cicon"><svg class="icon"><use href="#${c.icon}"/></svg></span><div><b>${esc(c.label)}</b>
  ${c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.value)}</a>` : `<span>${esc(c.value)}</span>`}
  ${c.copy ? `<button type="button" class="copy" data-copy="${esc(c.value)}">Copy</button>` : ""}</div></div>`).join("");
}

// Copy buttons (contact details, demo logins)
document.addEventListener("click", async e => {
  const btn = e.target.closest("[data-copy]"); if (!btn) return;
  try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "Copied"; }
  catch { const r = document.createRange(); r.selectNodeContents(btn.previousElementSibling); getSelection().removeAllRanges(); getSelection().addRange(r); btn.textContent = "Selected"; }
  setTimeout(() => (btn.textContent = "Copy"), 1500);
});

// Company details: only real ones
if ($("companyDetails")) {
const co = CONFIG.company;
const rows = [["Name", co.legalName], ["Type", co.type], ["CIN", co.cin], ["Udyam", co.udyam], ["GSTIN", co.gstin], ["Address", co.address]].filter(r => r[1]);
$("companyDetails").innerHTML = rows.length
  ? rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")
  : `<dt>Status</dt><dd>Company registration in progress</dd><dt>Based in</dt><dd>${esc(CONFIG.city)}</dd>`;
}

// Star rating (kept outside the form code: the feedback form reads it and resets it)
let rating = 5;
const starsBox = $("stars");
function drawStars() {
  if (!starsBox) return;
  starsBox.innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="${n === rating}" aria-label="${n} star${n > 1 ? "s" : ""}" class="${n <= rating ? "on" : ""}" data-star="${n}">★</button>`).join("");
}
if (starsBox) {
  starsBox.addEventListener("click", e => { const b = e.target.closest("[data-star]"); if (b) { rating = Number(b.dataset.star); drawStars(); } });
  drawStars();
}

// Forms: saved in the website inbox when it is set up. Without it, or if saving fails, WhatsApp opens
// with the message written out.
function sendWhatsApp(text, errorEl, lead, open = true) {
  const link = waLink(text);
  errorEl.classList.remove("sent");
  if (!link) { errorEl.classList.remove("ok"); errorEl.textContent = "Our WhatsApp number is being added. Please try again soon."; return; }
  // A real link always works, even where the page may not open windows by itself
  errorEl.classList.add("ok");
  errorEl.innerHTML = `<span>${esc(lead || "Your message is ready.")}</span> <a class="btn btn-sky" target="_blank" rel="noopener" href="${esc(link)}">Open WhatsApp to send</a>`;
  if (open) { try { window.open(link, "_blank"); } catch (e) { /* the button above still works */ } }
}
function problem(el, text) { el.classList.remove("ok", "sent"); el.textContent = text; }
function thanks(el, text, note, chat) {
  el.classList.remove("ok"); el.classList.add("sent");
  el.innerHTML = `<span class="tick" aria-hidden="true">✓</span><span class="sent-text"><b>${esc(text)}</b>${note ? `<span>${esc(note)}</span>` : ""}</span>` +
    (chat ? `<a class="btn btn-line" target="_blank" rel="noopener" href="${esc(chat)}">Chat on WhatsApp now</a>` : "");
}
function busy(form, on) {
  form.setAttribute("aria-busy", on ? "true" : "false");
  const b = form.querySelector('button[type="submit"]');
  if (!b) return;
  if (on) { b.dataset.html = b.innerHTML; b.textContent = "Sending…"; }
  else if (b.dataset.html != null) { b.innerHTML = b.dataset.html; delete b.dataset.html; }
  b.disabled = on;
}
const sending = form => form.getAttribute("aria-busy") === "true";
const robot = form => (form.elements.website ? form.elements.website.value : "");     // a box only robots fill in
const mobile10 = v => {                    // "+91 98765 43210" and "098765 43210" both become 9876543210
  let d = String(v).replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2); else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
};
const FAILED = "It didn't go through. Please send it on WhatsApp:";

if ($("linkForm")) $("linkForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget, err = $("lError");
  if (sending(form)) return;
  const phone = mobile10($("lPhone").value), code = $("lCode").value;
  if (phone.length !== 10) return problem(err, "Please enter a 10-digit mobile number.");
  const wa = `Please send me the ${CONFIG.brand} demo link.\nMy mobile: ${code} ${phone}`;
  if (!INBOX) return sendWhatsApp(wa, err);
  busy(form, true); problem(err, "");
  const ok = await saveToInbox({ type: "Demo link", mobile: `${code} ${phone}`, website: robot(form) });
  busy(form, false);
  if (!ok) return sendWhatsApp(wa, err, FAILED, false);
  form.reset();
  thanks(err, "Thank you! We will send the demo link to your WhatsApp soon.");
});
if ($("feedbackForm")) $("feedbackForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget, err = $("fbError");
  if (sending(form)) return;
  const name = $("fbName").value.trim(), text = $("fbText").value.trim(), place = $("fbPlace").value.trim();
  const role = $("fbRole") ? $("fbRole").value : "", consent = !!($("fbConsent") && $("fbConsent").checked);
  const phone = $("fbPhone") ? mobile10($("fbPhone").value) : "";
  if (!name || !text) return problem(err, "Please add your name and your feedback.");
  if (phone && phone.length !== 10) return problem(err, "Please enter a 10-digit mobile number, or leave it empty.");
  const wa = `Feedback for ${CONFIG.brand}\nName: ${name}${role ? ` (${role})` : ""}\nHospital/clinic: ${place || "-"}\nRating: ${"★".repeat(rating)} (${rating}/5)\n\n${text}`;
  if (!INBOX) return sendWhatsApp(wa, err);
  busy(form, true); problem(err, "");
  const ok = await saveToInbox({ type: "Feedback", name, role, place, mobile: phone ? "+91 " + phone : "", rating, message: text, consent, website: robot(form) });
  busy(form, false);
  if (!ok) return sendWhatsApp(wa, err, FAILED, false);
  form.reset(); rating = 5; drawStars();
  thanks(err, "Thank you! Your feedback has reached us.", consent ? "We will show it on this page after we read it." : "");
});
if ($("contactForm")) $("contactForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget, err = $("cError");
  if (sending(form)) return;
  const name = $("cName").value.trim(), phone = mobile10($("cPhone").value);
  if (!name || phone.length !== 10) return problem(err, "Please add your name and a 10-digit mobile number.");
  const place = $("cPlace").value.trim(), kind = $("cType").value, msg = $("cMsg").value.trim();
  const wa = `Demo request for ${CONFIG.brand}\nName: ${name}\nMobile: ${phone}\nHospital/clinic: ${place || "-"} (${kind})\n${msg}`;
  if (!INBOX) return sendWhatsApp(wa, err);
  busy(form, true); problem(err, "");
  const ok = await saveToInbox({ type: "Call back", name, mobile: "+91 " + phone, place, placeType: kind, message: msg, website: robot(form) });
  busy(form, false);
  if (!ok) return sendWhatsApp(wa, err, FAILED, false);
  form.reset();
  thanks(err, "Thank you! We will call you back soon.", "", waLink(`Hello ${CONFIG.brand}, I just asked for a call back. My name is ${name}.`));
});

// Home hero: the screenshot tilts a little towards the mouse (skipped for reduced motion and touch screens)
if ($("heroVisual") && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  const visual = $("heroVisual"), hero = visual.closest("section");
  let frame = 0;
  hero.addEventListener("mousemove", e => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      visual.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      visual.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    });
  });
  hero.addEventListener("mouseleave", () => { visual.style.setProperty("--ry", "0deg"); visual.style.setProperty("--rx", "0deg"); });
}

// Solutions: Clinic / Dental / Hospital tabs (#clinic, #dental, #hospital open a tab directly)
if (document.querySelector(".sol-tabs")) {
  const tabs = [...document.querySelectorAll('.sol-tabs [role="tab"]')];
  const show = (id, focus) => {
    const tab = tabs.find(t => t.getAttribute("aria-controls") === id); if (!tab) return false;
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    }
    if (focus) tab.focus();
    return true;
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { show(t.getAttribute("aria-controls")); history.replaceState(null, "", "#" + t.getAttribute("aria-controls")); });
    t.addEventListener("keydown", e => {
      const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!n) return;
      e.preventDefault(); const next = tabs[(i + n + tabs.length) % tabs.length]; show(next.getAttribute("aria-controls"), true);
    });
  });
  const fromHash = () => {
    const id = location.hash.slice(1) || new URLSearchParams(location.search).get("for");
    if (id && show(id)) $("choose").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  addEventListener("hashchange", fromHash); fromHash();
  const viewer = $("viewer");
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-view]"); if (!b) return;
    $("viewerTitle").textContent = b.dataset.title; $("viewerImg").src = b.dataset.view; $("viewerImg").alt = b.dataset.title;
    if (viewer.showModal) viewer.showModal(); else viewer.setAttribute("open", "");
  });
  $("viewerClose").addEventListener("click", () => viewer.close ? viewer.close() : viewer.removeAttribute("open"));
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
}

// Pricing calculator (/pricing/#calculator): the page lists every price without JavaScript;
// this only adds up what is ticked. Yearly = 10 months of the whole plan.
if ($("calc")) {
  const form = $("calc"), rupees = n => "₹" + n.toLocaleString("en-IN");
  const boxes = [...form.querySelectorAll('input[name="addon"]')];
  const update = () => {
    const chosen = boxes.filter(b => b.checked);
    const branches = Math.max(0, Math.min(20, parseInt($("calcBranches").value, 10) || 0));
    const monthly = 1200 + chosen.reduce((sum, b) => sum + Number(b.dataset.monthly), 0) + 800 * branches;
    $("calcMonthly").textContent = rupees(monthly);
    $("calcYearly").textContent = rupees(monthly * 10);
    const names = chosen.map(b => b.closest("label").querySelector("span").textContent);
    if (branches) names.push(`${branches} extra branch${branches > 1 ? "es" : ""}`);
    const link = waLink(`Hello Tenvura, I would like a demo. My plan: base plan${names.length ? " + " + names.join(", ") : ""} (${rupees(monthly)} a month).`);
    if (link) { $("calcAsk").href = link; $("calcAsk").target = "_blank"; $("calcAsk").rel = "noopener"; }
  };
  form.addEventListener("change", update);
  form.addEventListener("input", update);
  for (const button of form.querySelectorAll("[data-preset]")) {
    button.addEventListener("click", () => {
      const keys = button.dataset.preset ? button.dataset.preset.split(",") : [];
      boxes.forEach(b => { b.checked = keys.includes(b.value); });
      form.querySelectorAll("[data-preset]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      update();
    });
  }
  update();
}


/* ---- 2026-12 redesign: motion ---- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Header gains a line and shadow once the page scrolls
{
  const top = document.querySelector(".top");
  if (top) {
    const onScroll = () => top.classList.toggle("scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }
}

// Blocks rise in as they come into view, and again every time they come back: scrolling down they
// come up from below, scrolling back up they come down from above. (The blocks are picked further down.)
const revealer = (() => {
  if (calm || !("IntersectionObserver" in window)) return { watch: els => els.forEach(el => el.classList.add("in")) };
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      const el = e.target;
      if (e.isIntersecting) el.classList.add("in");
      else { el.classList.remove("in"); el.dataset.from = e.boundingClientRect.top < 0 ? "above" : "below"; }
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
  return { watch: els => els.forEach(el => io.observe(el)) };
})();

// Home hero: the product screenshot starts tilted back and flattens as the page scrolls
if ($("heroFrame") && !calm) {
  const frame = $("heroFrame");
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = frame.getBoundingClientRect();
    const start = innerHeight * 0.95, end = innerHeight * 0.25;     // fully flat once its top is a quarter down the screen
    const t = Math.min(1, Math.max(0, (r.top - end) / (start - end)));
    frame.style.setProperty("--tilt", t.toFixed(3));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update); update();
}

// Numbers count up each time they come into view ("1,200+" keeps its comma and plus)
if ($("stats") && !calm && "IntersectionObserver" in window) {
  const nums = [...$("stats").querySelectorAll(".stat b")].map(b => {
    const m = b.textContent.trim().match(/^([^\d]*)([\d,]+)(.*)$/);
    return m ? { b, pre: m[1], n: Number(m[2].replace(/,/g, "")), post: m[3], comma: m[2].includes(",") } : null;
  }).filter(Boolean);
  const fmt = (x, comma) => comma ? Math.round(x).toLocaleString("en-IN") : String(Math.round(x));
  let run = 0;
  const count = () => {
    const t0 = performance.now(), dur = 1400, me = ++run;
    const step = now => {
      if (me !== run) return;
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      for (const x of nums) x.b.textContent = x.pre + fmt(x.n * e, x.comma) + x.post;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  let shown = false;
  new IntersectionObserver(es => {
    const e = es[es.length - 1];
    if (e.intersectionRatio >= 0.3 && !shown) { shown = true; count(); }
    else if (!e.isIntersecting && shown) { shown = false; run++; for (const x of nums) x.b.textContent = x.pre + "0" + x.post; }   // fully off screen: ready to count again
  }, { threshold: [0, 0.3] }).observe($("stats"));
}

// Home screens tour: tabs, moving on by themselves every 6 seconds while in view, until someone picks one
if ($("tour")) {
  const tour = $("tour"), tabs = [...tour.querySelectorAll('[role="tab"]')];
  let current = 0, timer = 0, visible = false, stopped = calm;
  const show = (i, focus) => {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => {
      const on = k === current, panel = $(t.getAttribute("aria-controls"));
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      panel.hidden = !on; panel.classList.toggle("show", on);
    });
    if (focus) tabs[current].focus();
    schedule();
  };
  const schedule = () => {
    clearTimeout(timer);
    tour.classList.toggle("stopped", stopped);
    tour.classList.remove("playing");
    if (stopped || !visible) return;
    void tour.offsetWidth;                       // restart the progress bar
    tour.classList.add("playing");
    timer = setTimeout(() => show(current + 1), 6000);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { stopped = true; show(i); });
    t.addEventListener("keydown", e => {
      const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!n) return;
      e.preventDefault(); stopped = true; show(current + n, true);
    });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; schedule(); }, { threshold: 0.35 }).observe(tour);
  show(0);
}

let swipeRow = () => {};                  // set up in step 3 below; the feedback cards, loaded later, use it too

/* ---- 2026-12 redesign, step 3: motion on every page ---- */
{
  document.documentElement.classList.add("js");
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Phones: some card rows become swipeable strips (layout in site.css). On a phone the strip rises in
  // as one block, and each card fades a little the further it sits from the front.
  const phone = matchMedia("(max-width: 640px)");
  swipeRow = row => {
    if (row.children.length < 2 || row.classList.contains("swipe")) return;
    row.classList.add("swipe");
    const bar = document.createElement("div"); bar.className = "swipe-bar"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i>";
    row.after(bar);
    const title = row.closest("section") && row.closest("section").querySelector("h2[id]");
    const keys = () => {               // a strip that scrolls sideways must be reachable with the keyboard
      if (phone.matches) { row.tabIndex = 0; row.setAttribute("role", "region"); if (title) row.setAttribute("aria-labelledby", title.id); }
      else { row.removeAttribute("tabindex"); row.removeAttribute("role"); row.removeAttribute("aria-labelledby"); }
    };
    let queued = false;
    const settle = () => {
      queued = false;
      if (!phone.matches) return;
      const box = row.getBoundingClientRect(), front = box.left + parseFloat(getComputedStyle(row).paddingLeft);
      for (const card of row.children) {
        const c = card.getBoundingClientRect();
        if (!calm) card.style.setProperty("--far", Math.min(1, Math.abs(c.left - front) / (c.width || 1)).toFixed(3));
      }
      const room = row.scrollWidth - row.clientWidth, w = row.clientWidth / row.scrollWidth;
      bar.style.setProperty("--w", (w * 100).toFixed(1) + "%");
      bar.style.setProperty("--x", (room > 0 ? row.scrollLeft / room * (1 - w) * 100 : 0).toFixed(1) + "%");
    };
    row.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(settle); } }, { passive: true });
    addEventListener("resize", settle);
    phone.addEventListener("change", () => { keys(); settle(); });
    keys(); settle();
    if (phone.matches) {
      row.querySelectorAll(":scope > [data-reveal]").forEach(c => c.removeAttribute("data-reveal"));
      if (!row.closest("[data-reveal]")) row.dataset.reveal = "up";
    }
  };
  document.querySelectorAll(".h-bento, .values, .screens").forEach(swipeRow);

  // Sections rise in as they scroll into view. Only blocks below the first screen are picked,
  // so nothing that is already showing blinks. The home page marks its own (data-reveal).
  if (!calm && "IntersectionObserver" in window) {
    const GROUPS = [
      [".section .head, .cta-band .wrap > *", "up"],
      [".feature, .value, .incl > div, .flow-week, .examples > div, .post-card, .try-col, .screens > *, .member, .edition, .why > div, .faq details, .contact-list > *, .seal", "up", true],
      [".article > h2, .article > p, .article > ul, .article > ol, .article > .faq, .article > .cta, .article > .related", "up"],
      ["table.addons, .flow, .calc", "zoom"],
      [".two > :first-child", "left"], [".two > :last-child", "right"]
    ];
    const below = innerHeight * 0.92;
    for (const [sel, kind, stagger] of GROUPS) {
      const count = new Map();
      document.querySelectorAll(sel).forEach(el => {
        if (el.closest(".page-hero, [data-reveal]") || el.querySelector("[data-reveal]")) return;
        if (phone.matches && el.parentElement.classList.contains("swipe")) return;
        const r = el.getBoundingClientRect();
        if (!r.height || r.top < below) return;
        el.dataset.reveal = kind;
        if (stagger) { const n = count.get(el.parentElement) || 0; count.set(el.parentElement, n + 1); el.style.setProperty("--d", Math.min(n, 5)); }
      });
    }
  }
  revealer.watch([...document.querySelectorAll("[data-reveal]")]);

  // Motion that follows the scroll, both ways (the effects themselves are in site.css, step 4).
  // Each marked block near the screen gets --in, --out and --mid, worked out once per frame.
  if (!calm && "IntersectionObserver" in window) {
    const marked = new Set();
    const mark = (sel, cls) => document.querySelectorAll(sel).forEach(el => { el.classList.add(cls); marked.add(el); });
    // Headings on dark backgrounds fill from faint white to white (read their colour before it turns see-through)
    const heads = ".h-head h2, .head h2, .h-proof h2, .h-price-copy h2, .h-cta h2, .cta-band h2, .article > h2";
    document.querySelectorAll(heads).forEach(h => {
      const m = getComputedStyle(h).color.match(/\d+(\.\d+)?/g);
      if (m && (+m[0] + +m[1] + +m[2]) / 3 > 160) h.classList.add("on-dark");
    });
    mark(heads, "fill");
    mark(".h-screens, .article .shot, .sol-shots, .gd", "grow");
    mark(".h-proof", "expand");
    mark(".h-cta, .cta-band .wrap", "zoomin");
    mark(".h-price-card", "tip");
    mark(".h-hero-copy, .page-hero .ph-copy", "drift");
    mark(".page-hero .ph-side, .page-hero .ph-shot, .page-hero .ph-brand", "rise");
    mark(".h-stage, .h-marquee", "follow");
    mark(".h-editions", "stack");

    const near = new Set();
    const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
    const put = (el, k, v) => { const t = v.toFixed(3); if (el["_" + k] !== t) { el["_" + k] = t; el.style.setProperty("--" + k, t); } };
    let queued = false;
    const frame = () => {
      queued = false;
      const vh = innerHeight;
      for (const el of near) {
        const r = el.getBoundingClientRect();
        put(el, "in", clamp((vh * 0.95 - r.top) / (vh * 0.5)));
        put(el, "out", clamp(-r.top / (r.height || 1)));
        put(el, "mid", Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2))));
        if (el.classList.contains("stack")) {        // how far each card is covered by the next one
          const cards = [...el.children];
          cards.forEach((c, i) => {
            const next = cards[i + 1];
            if (!next) return put(c, "cover", 0);
            const a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
            put(c, "cover", clamp(1 - (b.top - a.top) / (a.height || 1)));
          });
        }
      }
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? near.add(e.target) : near.delete(e.target); queue(); },
                                        { rootMargin: "25% 0px 25% 0px" });
    marked.forEach(el => io.observe(el));
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
  }

  // Page top: the card beside the text leans towards the mouse, and a soft glow follows it
  const hero = document.querySelector(".page-hero");
  if (hero && fine && !calm) {
    const lean = hero.querySelectorAll(".ph-side:not(.sol-picks) > *, .ph-brand-card, .ph-shot");
    const bg = hero.querySelector(".h-hero-bg");
    let glow = null, raf = 0, last = null;
    if (bg) { glow = document.createElement("span"); glow.className = "h-glow g3"; glow.setAttribute("aria-hidden", "true"); bg.appendChild(glow); }
    hero.addEventListener("pointermove", e => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = hero.getBoundingClientRect();
        const x = (last.clientX - r.left) / r.width - .5, y = (last.clientY - r.top) / r.height - .5;
        lean.forEach(el => { el.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`); el.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`); });
        if (glow) { glow.style.setProperty("--gx", `${(last.clientX - r.left).toFixed(0)}px`); glow.style.setProperty("--gy", `${(last.clientY - r.top).toFixed(0)}px`); }
      });
    });
    hero.addEventListener("pointerleave", () => lean.forEach(el => { el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg"); }));
  }

  // Features page top: the screens behind move at their own pace as the page scrolls
  const shot = hero && hero.querySelector(".ph-shot");
  if (shot && !calm) {
    let queued = false;
    const set = () => { queued = false; shot.style.setProperty("--py", Math.min(1, Math.max(0, scrollY / (hero.offsetHeight || 1))).toFixed(3)); };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(set); } }, { passive: true });
    set();
  }

  // Cards light up where the mouse is
  if (fine && !calm) {
    document.querySelectorAll(".feature, .value, .try-col, .post-card, .incl > div, .flow-week, .examples > div, .contact-list > *, .seal, .launch")
      .forEach(el => el.classList.add("lit"));
    document.addEventListener("pointermove", e => {
      const c = e.target.closest && e.target.closest(".lit"); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`); c.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
    }, { passive: true });
    document.addEventListener("pointerout", e => {
      const c = e.target.closest && e.target.closest(".lit");
      if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty("--mx"); c.style.removeProperty("--my"); }
    });
  }

  // The price in the pricing card counts up once ("₹1,200" keeps its sign and comma)
  const amount = document.querySelector(".page-hero .price-card .amount");
  const node = amount && [...amount.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.nodeValue));
  if (node && !calm) {
    const text = node.nodeValue, m = text.match(/^(\D*)([\d,]+)(.*)$/s);
    const goal = m ? parseInt(m[2].replace(/,/g, ""), 10) : 0;
    if (goal > 0) {
      const show = v => { node.nodeValue = m[1] + Math.round(v).toLocaleString("en-IN") + m[3]; };
      show(0);
      setTimeout(() => {
        const t0 = performance.now();
        const tick = now => { const k = Math.min(1, (now - t0) / 1100); show(goal * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); else node.nodeValue = text; };
        requestAnimationFrame(tick);
      }, 500);
    }
  }

  // A thin line at the very top shows how far down the page you are
  if (!calm) {
    const line = document.createElement("div");
    line.className = "scroll-line"; line.setAttribute("aria-hidden", "true");
    document.body.appendChild(line);
    let queued = false;
    const set = () => { queued = false; const max = document.documentElement.scrollHeight - innerHeight; line.style.setProperty("--p", max > 300 ? (scrollY / max).toFixed(4) : "0"); };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(set); } }, { passive: true });
    addEventListener("resize", set); set();
  }
}
