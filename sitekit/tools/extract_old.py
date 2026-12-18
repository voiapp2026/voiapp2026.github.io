#!/usr/bin/env python3
"""旧サイト（手書き HTML）から、プライバシー・サポート・ガイドの文章を取り出して JSON にする（移行用・1回きり）。
使い方: python3 extract_old.py <旧サイトのフォルダー> <出力 JSON>"""
import json, os, re, sys, html as H, posixpath

OLD, OUT = sys.argv[1], sys.argv[2]
LANGS = {"ja": "", "en": "en/", "de": "de/", "fr": "fr/", "ko": "ko/", "zh-Hant": "zh-hant/"}
JA_SLUG = {"confidential-meeting-on-device": "transcribe-confidential-meetings-on-device",
           "mac-online-meeting-recording": "record-online-meetings-on-mac",
           "small-meeting-speaker-tips": "transcribe-small-meetings-by-speaker"}
ORDER = ["transcribe-confidential-meetings-on-device", "transcribe-small-meetings-by-speaker", "record-online-meetings-on-mac"]

def norm_path(href, page_rel):
    """旧サイトの住所 → 新サイトの住所（.html なし・ルートからの絶対パス）。外部・mailto・# はそのまま。"""
    if href.startswith(("mailto:", "#")) : return href
    if href.startswith("https://voiql.kulql.com"): href = href[len("https://voiql.kulql.com"):] or "/"
    if href.startswith(("http://", "https://")): return href
    frag = ""
    if "#" in href: href, frag = href.split("#", 1); frag = "#" + frag
    if not href.startswith("/"):
        href = "/" + posixpath.normpath(posixpath.join(posixpath.dirname(page_rel), href))
    if href.endswith("/index.html"): href = href[:-10]
    if href == "/index.html": href = "/"
    if href.endswith(".html"): href = href[:-5]
    m = re.fullmatch(r"/guide/([a-z0-9-]+)", href)
    if m and m.group(1) in JA_SLUG: href = "/guide/" + JA_SLUG[m.group(1)]
    return href + frag

def fix_links(s, page_rel, code):
    def rep(m):
        before, href, after = m.group(1), m.group(2), m.group(3)
        new = norm_path(href, page_rel)
        tag = f'<a{before}href="{new}"{after}>'
        if "apps.apple.com" in new and "data-store" not in tag:
            tag = tag[:-1] + ' data-store="guide">'
        return tag
    return re.sub(r'<a([^>]*?)href="([^"]*)"([^>]*)>', rep, s)

def body_of(raw):
    return raw[raw.index("<body"):]

def meta(raw, name):
    m = re.search(r'<meta name="%s" content="([^"]*)"' % name, raw); return H.unescape(m.group(1)) if m else ""
def title(raw):
    return H.unescape(re.search(r"<title>(.*?)</title>", raw, re.S).group(1).strip())

def split_h2(s):
    """<h2 ...>見出し</h2> で区切る → [(見出し, 本文 HTML, id or None)]"""
    parts = re.split(r'(<h2[^>]*>.*?</h2>)', s, flags=re.S)
    out = []
    for i in range(1, len(parts), 2):
        h = parts[i]; idm = re.search(r'id="([^"]+)"', h)
        text = H.unescape(re.sub(r"<[^>]+>", "", h).strip())
        out.append([text, parts[i + 1].strip(), idm.group(1) if idm else None])
    return out

def tidy(s):
    s = re.sub(r"\n\s+", "\n", s.strip())
    return s

data = {}
for code, d in LANGS.items():
    D = {}
    # privacy
    rel = d + "privacy.html"; raw = open(os.path.join(OLD, rel), encoding="utf-8").read(); b = body_of(raw)
    h1i = b.index("</h1>"); first_h2 = b.index("<h2")
    pre = b[h1i:first_h2]
    intro_ps = re.findall(r"<p(?! class=\"updated\")[^>]*>(.*?)</p>", pre, re.S)
    intro = " ".join(re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", "", p))).strip() for p in intro_ps)
    secs = split_h2(b[first_h2:b.rindex("</div>")])
    D["privacy"] = {"title": title(raw), "desc": meta(raw, "description"),
                    "h1": H.unescape(re.search(r"<h1>(.*?)</h1>", b, re.S).group(1)), "intro": intro,
                    "sections": [[h, tidy(fix_links(body, rel, code)), i] for h, body, i in secs]}
    # support（日本語は旧サイトに無い）
    if code != "ja":
        rel = d + "support.html"; raw = open(os.path.join(OLD, rel), encoding="utf-8").read(); b = body_of(raw)
        first_h2 = b.index("<h2")
        secs = split_h2(b[first_h2:b.rindex("</div>")])
        D["support"] = {"title": title(raw), "desc": meta(raw, "description"),
                        "h1": H.unescape(re.search(r"<h1>(.*?)</h1>", b, re.S).group(1)),
                        "sections": [[h, tidy(fix_links(body, rel, code)), i] for h, body, i in secs]}
    # guide index
    rel = d + "guide/index.html"; raw = open(os.path.join(OLD, rel), encoding="utf-8").read(); b = body_of(raw)
    G = {"title": title(raw), "desc": meta(raw, "description"), "h1": H.unescape(re.search(r"<h1>(.*?)</h1>", b, re.S).group(1)),
         "lead": H.unescape(re.sub(r"<[^>]+>", "", re.search(r'<p class="lead">(.*?)</p>', b, re.S).group(1))).strip(), "articles": []}
    files = re.findall(r'<li><a href="/[^"]*guide/([a-z0-9-]+)\.html">', b)
    arts = {}
    for slug in files:
        rel = d + "guide/" + slug + ".html"; raw = open(os.path.join(OLD, rel), encoding="utf-8").read(); b2 = body_of(raw)
        newslug = JA_SLUG.get(slug, slug) if code == "ja" else slug
        h1 = H.unescape(re.sub(r"<[^>]+>", "", re.search(r"<h1>(.*?)</h1>", b2, re.S).group(1))).strip()
        start = b2.index('<p class="lead">'); end = b2.index('<div class="cta">')
        body = b2[start:end]
        cta = b2[end:b2.index("</div>", b2.index('<a class="btn"')) + 6]
        dp = re.search(r'"datePublished": *"([^"]+)"', raw).group(1); dm = re.search(r'"dateModified": *"([^"]+)"', raw).group(1)
        arts[newslug] = {"slug": newslug, "old_slug": slug, "title": h1, "desc": meta(raw, "description"), "date": dp, "updated": dm,
                         "body": tidy(fix_links(body, rel, code)), "cta": tidy(fix_links(cta, rel, code))}
    G["articles"] = [arts[s] for s in ORDER if s in arts]
    D["guide"] = G
    data[code] = D
json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", {c: (len(v["privacy"]["sections"]), len(v.get("support", {}).get("sections", [])), len(v["guide"]["articles"])) for c, v in data.items()})
