"""
Writes the shared pieces into every page's HTML, so search engines and phones without
JavaScript see them too. Run after changing assets/site.js (CONFIG or FEATURES):

    python3 tools/site_parts.py .

Each piece sits between <!-- parts:NAME --> and <!-- /parts:NAME --> and is replaced on every run.
- actionbar: WhatsApp / Call / Demo bar at the bottom of the screen on phones
- contact:   phone and WhatsApp line in the footer
- stats:     the homepage numbers (CONFIG.numbers)
- features:  the feature cards on /features/ (FEATURES)
"""
import html
import json
import pathlib
import re
import subprocess
import sys
from urllib.parse import quote

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
SITE_JS = (ROOT / "assets" / "site.js").read_text(encoding="utf-8")

# Read CONFIG and FEATURES exactly as the browser does
data_js = SITE_JS[:SITE_JS.index("const esc =")] + "\nconsole.log(JSON.stringify({CONFIG, FEATURES}));"
DATA = json.loads(subprocess.run(["node", "-e", "const window = {};\n" + data_js], capture_output=True, text=True, check=True).stdout)
CONFIG, FEATURES = DATA["CONFIG"], DATA["FEATURES"]

esc = html.escape
PHONE = CONFIG.get("phone", "")
TEL = "+" + re.sub(r"\D", "", PHONE) if PHONE else ""
WA = CONFIG.get("whatsapp", "")


def wa_link(text: str) -> str:
    return f"https://wa.me/{WA}?text={quote(text)}"


def block(name: str, body: str) -> str:
    return f"<!-- parts:{name} -->{body}<!-- /parts:{name} -->"


def put(page: str, name: str, body: str, after: str = None, inside: str = None) -> str:
    """Replace the block if present; otherwise add it after `after`, or as the content of `inside`."""
    pattern = re.compile(rf"<!-- parts:{name} -->.*?<!-- /parts:{name} -->", re.S)
    if pattern.search(page):
        return pattern.sub(lambda _: block(name, body), page)
    if inside:
        tag_pattern = re.compile(rf"({re.escape(inside)})(</div>)")
        if tag_pattern.search(page):
            return tag_pattern.sub(lambda m: m.group(1) + block(name, body) + m.group(2), page, count=1)
        return page
    if after and after in page:
        return page.replace(after, after + "\n" + block(name, body), 1)
    return page


def actionbar(page_path: str, hindi: bool = False) -> str:
    if hindi:
        message, labels = "नमस्ते Tenvura, मुझे आपके अस्पताल सॉफ़्टवेयर का डेमो चाहिए।", ("WhatsApp", "कॉल करें", "लाइव डेमो", "संपर्क करें")
    else:
        topic = {"/pricing/": "the price for my hospital", "/demo/": "a demo"}.get(page_path, "a demo of your hospital software")
        message, labels = "Hello Tenvura, I would like " + topic + ".", ("WhatsApp", "Call", "Live demo", "Contact us")
    parts = []
    if WA:
        parts.append(f'<a href="{esc(wa_link(message))}" target="_blank" rel="noopener"><svg class="icon"><use href="#i-chat"/></svg>{labels[0]}</a>')
    if TEL:
        parts.append(f'<a href="tel:{TEL}"><svg class="icon"><use href="#i-phone"/></svg>{labels[1]}</a>')
    parts.append(f'<a href="/demo/" class="ab-main"><svg class="icon"><use href="#i-play"/></svg>{labels[2]}</a>')
    return f'<nav class="actionbar" aria-label="{labels[3]}">' + "".join(parts) + "</nav>"


def contact_line(hindi: bool = False) -> str:
    bits = []
    if TEL:
        bits.append(f'{"कॉल या WhatsApp" if hindi else "Call or WhatsApp"} <a href="tel:{TEL}">{esc(PHONE)}</a>')
    if CONFIG.get("email"):
        bits.append(f'<a href="mailto:{esc(CONFIG["email"])}">{esc(CONFIG["email"])}</a>')
    bits.append("हिंदी और अंग्रेज़ी" if hindi else "Hindi and English")
    return '<p class="foot-contact">' + " · ".join(bits) + "</p>"


def stats() -> str:
    return "".join(f'<div class="stat"><b>{esc(n["value"])}</b><span>{esc(n["label"])}</span></div>' for n in CONFIG.get("numbers", []))


def features() -> str:
    return "".join(
        f'<div class="feature" data-i="{i}"><span class="ficon"><svg class="icon"><use href="#{f["icon"]}"/></svg></span>'
        f'<h3>{esc(f["title"])}{" <span class=\"badge\">Add-on</span>" if f.get("addon") else ""}</h3><p>{esc(f["text"])}</p></div>'
        for i, f in enumerate(FEATURES))


changed = 0
for path in sorted(ROOT.rglob("*.html")):
    if ".git" in path.parts:
        continue
    page = path.read_text(encoding="utf-8")
    if "foot-base" not in page or "assets/site.js" not in page:
        continue          # tours and redirect pages have their own layout
    url = "/" + str(path.relative_to(ROOT).parent).replace(".", "").strip("/") + "/"
    url = url.replace("//", "/")
    hindi = 'data-page-lang="hi"' in page[:400]
    new = put(page, "actionbar", actionbar(url, hindi), after="</footer>")
    new = put(new, "contact", contact_line(hindi), after='<div class="wrap foot-base">')
    new = put(new, "stats", stats(), inside='<div class="stats" id="stats">')
    new = put(new, "features", features(), inside='<div class="features" id="featureGrid">')
    if new != page:
        path.write_text(new, encoding="utf-8")
        changed += 1
print(f"updated {changed} pages")
