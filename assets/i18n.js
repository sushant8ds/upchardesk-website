/* हिंदी / English switch.
   The page is written in English. In Hindi mode every English sentence found in
   window.TENVURA_HI (assets/i18n-hi.js) is swapped for its Hindi version, including
   text that scripts add later (tour captions, form messages). The choice is kept in
   this browser only. Switching back to English reloads the page. */
(function () {
  "use strict";
  const KEY = "tenvura-lang";
  const btn = document.getElementById("langBtn");
  let lang = "en";
  try { lang = localStorage.getItem(KEY) === "hi" ? "hi" : "en"; } catch (e) { /* private mode: English */ }

  // Button style for pages that don't load site.css (the video tours)
  const css = document.createElement("style");
  css.textContent = `
    .lang-btn{font:600 14px var(--font,"Inter",system-ui,sans-serif);color:#0b1b3a;background:#fff;border:1px solid #e4e8f1;border-radius:999px;padding:6px 12px;cursor:pointer;white-space:nowrap}
    .lang-btn:hover{border-color:#2457f5;color:#1a44c9}
    @media (max-width:520px){.lang-btn{padding:6px 9px;font-size:13px}}
    html[lang="hi"]{--font:"Inter","Hind",system-ui,sans-serif}
    html[lang="hi"] body,html[lang="hi"] button,html[lang="hi"] input,html[lang="hi"] select,html[lang="hi"] textarea{font-family:"Inter","Hind",system-ui,sans-serif}
    html.hi-wait body{visibility:hidden}`;
  document.head.appendChild(css);

  const norm = s => s.replace(/\s+/g, " ").trim();
  const PATTERNS = [
    [/^Watch (\d+:\d\d)$/, m => `देखें ${m[1]}`],
    [/^Enlarge: (.+)$/, m => `बड़ा करें: ${lookup(m[1]) || m[1]}`],
    [/^Rated ([1-5]) out of 5$/, m => `5 में से ${m[1]} स्टार`],
    [/^Show all (\d+)$/, m => `सभी ${m[1]} देखें`],
    [/^We couldn't find "(.+)"\. Ask us on WhatsApp, we may already do it\.$/, m => `"${m[1]}" नहीं मिला। WhatsApp पर पूछिए, हो सकता है हम यह पहले से करते हों।`]
  ];
  // Pages with a real Hindi version (/hi/...) link to it with <link rel="alternate" hreflang="hi-IN">.
  // The button then opens that page, and a Hindi page's button opens its English page.
  const alt = code => { const l = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]'); return l ? new URL(l.href).pathname : null; };

  let DICT = null;
  function lookup(text) {
    const key = norm(text);
    if (!key || !/[A-Za-z]/.test(key)) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (const [re, fn] of PATTERNS) { const m = key.match(re); if (m) return fn(m); }
    return null;
  }
  const SKIP = "script,style,code,noscript,textarea,[translate=no]";
  function textNode(node) {
    const p = node.parentElement;
    if (!p || p.closest(SKIP)) return;
    const raw = node.nodeValue, hi = lookup(raw);
    if (hi == null) return;
    const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
    const next = lead + hi + trail;
    if (next !== raw) node.nodeValue = next;
  }
  const ATTRS = ["placeholder", "aria-label", "title", "data-title"];
  function attrs(el) {
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (!v) continue;
      const hi = lookup(v); if (hi != null && hi !== v) el.setAttribute(a, hi);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) { textNode(root); return; }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    attrs(root);
    root.querySelectorAll("[" + ATTRS.join("],[") + "]").forEach(attrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) textNode(n);
  }
  function translatePage() {
    document.documentElement.lang = "hi";
    const t = lookup(document.title); if (t) document.title = t;
    walk(document.body);
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === "characterData") textNode(m.target);
        else if (m.type === "attributes") attrs(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (btn) { btn.textContent = "English"; btn.lang = "en"; btn.setAttribute("aria-label", "Read in English"); }
  }
  function loadHindi(done) {
    if (!document.querySelector('link[href*="family=Hind"]')) {
      const f = document.createElement("link"); f.rel = "stylesheet";
      f.href = "https://fonts.googleapis.com/css2?family=Hind:wght@400;500;600;700&display=swap";
      document.head.appendChild(f);
    }
    if (window.TENVURA_HI) { DICT = window.TENVURA_HI; done(); return; }
    const s = document.createElement("script"); s.src = "/assets/i18n-hi.js?v=4";
    s.onload = () => { DICT = window.TENVURA_HI || {}; done(); };
    s.onerror = () => done(new Error("load"));
    document.head.appendChild(s);
  }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* not kept */ } }

  if (document.documentElement.getAttribute("data-page-lang") === "hi") {
    save("hi");
    if (btn) {
      btn.textContent = "English"; btn.lang = "en"; btn.setAttribute("aria-label", "Read in English");
      btn.addEventListener("click", () => { save("en"); location.href = alt("en-IN") || "/"; });
    }
    // The page is written in Hindi; this only covers bits that scripts add (company details, messages)
    loadHindi(err => { if (!err) translatePage(); });
    return;
  }
  if (lang === "hi" && alt("hi-IN")) { location.replace(alt("hi-IN")); return; }

  if (btn) btn.addEventListener("click", () => {
    if (document.documentElement.lang === "hi") { save("en"); location.reload(); return; }
    if (alt("hi-IN")) { save("hi"); location.href = alt("hi-IN"); return; }
    save("hi"); loadHindi(err => { if (!err) translatePage(); });
  });

  if (lang === "hi") {
    const root = document.documentElement;
    root.classList.add("hi-wait");
    const show = () => root.classList.remove("hi-wait");
    const failsafe = setTimeout(show, 1500);
    loadHindi(err => { if (!err) translatePage(); clearTimeout(failsafe); show(); });
  }
})();
