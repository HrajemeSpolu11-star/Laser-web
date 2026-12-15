#!/usr/bin/env python3
"""Dependency-free static checks; not a browser or HTML5 conformance validator."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
HOST = "https://laser-web.hernipuls.workers.dev"
SECTIONS = ("", "features/", "trace-studio/", "compatibility/", "guide/", "development/", "licences/", "tools/", "catalog/", "hardware/", "materials/", "lab/", "relief-studio/", "projects/", "academy/", "roadmap/", "community/", "account/", "legal/", "search/")
ROUTES = {"/" + lang + part for lang in ("", "en/") for part in SECTIONS}
errors = []

def require(condition, label):
    if not condition:
        errors.append(label)

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

def route_file(route):
    return PUBLIC / (route.lstrip("/") + ("index.html" if route.endswith("/") else ""))

pages = {}
for route in sorted(ROUTES | {"/404.html"}):
    path = route_file(route)
    require(path.is_file(), f"{route}: missing page")
    if path.is_file():
        pages[route] = Page(path.read_text(encoding="utf-8"))

for route, page in pages.items():
    tags = page.tags
    ids = [a["id"] for _, a in tags if "id" in a]
    require(len(ids) == len(set(ids)), f"{route}: duplicate ids")
    require(sum(t == "h1" for t, _ in tags) == 1, f"{route}: expected one h1")
    require(not any(t in {"iframe", "form", "object", "embed", "base"} or any(k == "style" or k.startswith("on") for k in a) for t, a in tags), f"{route}: prohibited markup")
    require(all(a.get("type") == "module" and a.get("src") == "/assets/shell.js?v=4" for t, a in tags if t == "script"), f"{route}: unexpected script")
    require(all("alt" in a for t, a in tags if t == "img"), f"{route}: missing image alt")
    require(sum(t == "caption" for t, _ in tags) == sum(t == "table" for t, _ in tags), f"{route}: missing table caption")
    for tag, attrs in tags:
        for key in ("href", "src"):
            if key not in attrs:
                continue
            value = attrs[key] or ""
            u = urlsplit(value)
            require(not u.netloc or (u.scheme == "https" and u.netloc == urlsplit(HOST).netloc), f"{route}: external URL {value}")
            require(not u.scheme or u.scheme == "https", f"{route}: unexpected URL scheme {value}")
            if u.netloc and u.netloc != urlsplit(HOST).netloc:
                continue
            target = unquote(u.path) if u.path else route
            require(target.startswith("/") and ".." not in target.split("/"), f"{route}: unsafe or relative target {value}")
            if not target.startswith("/") or ".." in target.split("/"):
                continue
            require(route_file(target).is_file(), f"{route}: broken link {value}")
            if u.fragment:
                dest = pages.get(target)
                require(dest is not None and any(a.get("id") == unquote(u.fragment) for _, a in dest.tags), f"{route}: broken fragment {value}")
    if route == "/404.html":
        require(any(t == "meta" and a.get("name") == "robots" and a.get("content") == "noindex" for t, a in tags), "404: missing noindex")
        continue
    require(sum(t == "nav" and a.get("id") == "site-nav" for t, a in tags) == 1, f"{route}: single sidebar")
    require(sum(t == "nav" and a.get("class") == "top-navigation" for t, a in tags) == 1, f"{route}: top navigation")
    require(any(t == "link" and a.get("href") == "/assets/brand.css?v=4" for t, a in tags), f"{route}: brand stylesheet")
    if route in {"/", "/en/"}:
        require(sum(t == "a" and a.get("class") == "entrance" for t, a in tags) == 6, f"{route}: six entry panels")
        require(sum(t == "button" and a.get("class") == "gallery-tile" for t, a in tags) == 6, f"{route}: six gallery tiles")
        require(any(t == "body" and a.get("class") == "home-page" for t, a in tags), f"{route}: homepage layout")
    require(sum(t == "button" and a.get("aria-controls") == "site-nav" for t, a in tags) == 1, f"{route}: mobile menu")
    require(not any("portal-links" in (a.get("class") or "").split() for _, a in tags), f"{route}: repeated link wall")
    english = route.startswith("/en/")
    cs = route[3:] if english else route
    en = "/en" + cs
    lang = "en" if english else "cs"
    require(any(t == "html" and a.get("lang") == lang for t, a in tags), f"{route}: lang")
    require(any(t == "main" and a.get("id") == "main" and a.get("tabindex") == "-1" for t, a in tags), f"{route}: focusable main")
    require(any(t == "a" and a.get("href") == "#main" for t, a in tags), f"{route}: skip link")
    require(any(t == "link" and a.get("rel") == "canonical" and a.get("href") == HOST + route for t, a in tags), f"{route}: canonical")
    for language, target in (("cs", cs), ("en", en), ("x-default", cs)):
        require(any(t == "link" and a.get("rel") == "alternate" and a.get("hreflang") == language and a.get("href") == HOST + target for t, a in tags), f"{route}: hreflang {language}")
    require(any(t == "a" and a.get("class") == "language" and a.get("href") == (cs if english else en) for t, a in tags), f"{route}: language switch")

ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "x": "http://www.w3.org/1999/xhtml"}
sitemap = ET.parse(PUBLIC / "sitemap.xml")
entries = sitemap.findall("s:url", ns)
require(len(entries) == len(ROUTES), "sitemap: route count")
require({e.findtext("s:loc", namespaces=ns) for e in entries} == {HOST + r for r in ROUTES}, "sitemap: route set")
for entry in entries:
    loc = entry.findtext("s:loc", namespaces=ns) or ""
    route = urlsplit(loc).path
    cs = route[3:] if route.startswith("/en/") else route
    expected = {"cs": HOST + cs, "en": HOST + "/en" + cs, "x-default": HOST + cs}
    require({a.get("hreflang"): a.get("href") for a in entry.findall("x:link", ns)} == expected, "sitemap: alternate targets")
config = json.loads((ROOT / "wrangler.jsonc").read_text(encoding="utf-8"))
require(config.get("name") == "laser-web" and config.get("assets", {}).get("directory") == "./public", "deployment scope")
require(config.get("assets", {}).get("not_found_handling") == "404-page", "404 config")
headers = (PUBLIC / "_headers").read_text(encoding="utf-8")
for value in ("default-src 'none'", "script-src 'self'", "connect-src 'none'", "frame-ancestors 'none'", "form-action 'none'", "X-Content-Type-Options: nosniff"):
    require(value in headers, f"header policy: {value}")
require("Sitemap: " + HOST + "/sitemap.xml" in (PUBLIC / "robots.txt").read_text(encoding="utf-8"), "robots sitemap")
for doc in (ROOT / "docs/cs").glob("*.md"):
    require((ROOT / "docs/en" / doc.name).is_file(), f"missing EN doc: {doc.name}")
for doc in (ROOT / "docs/en").glob("*.md"):
    require((ROOT / "docs/cs" / doc.name).is_file(), f"missing CS doc: {doc.name}")
if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"OK: {len(pages)} HTML pages, {len(entries)} sitemap routes, paired documentation and static policy checks")
