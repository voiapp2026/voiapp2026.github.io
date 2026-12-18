#!/usr/bin/env python3
"""移行用（1回きり）：top_src.py と、旧サイトから取り出した JSON（extract_old.py）から content_<言語>.py を書く。
使い方: python3 make_content.py <old.json> <出力フォルダー（sitekit）>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from top_src import TOP, SUPPORT_EXTRA, JA_SUPPORT

OLD = json.load(open(sys.argv[1], encoding="utf-8")); OUT = sys.argv[2]
LABEL = {"ja": "日本語", "en": "English", "de": "Deutsch", "fr": "Français", "ko": "한국어", "zh-Hant": "繁體中文"}
H3 = '<h3 style="font-size:19px;margin-top:20px">'  # h2 は content で margin-top:30px を付けた（2026-12-18）

def faq_html(pairs):
    return '<div class="faq">\n' + "\n".join(f'<details><summary>{q}</summary><div class="ans">{a}</div></details>' for q, a in pairs) + "\n</div>"

def r(x): return repr(x)

def write(code, C):
    L = []
    L.append(f'"""VOIQL サイトの文章（{LABEL[code]}）。site-kit v1.0 形式。2026-12-18 に旧サイト（main 94f703c）から移した。\n特長カードは 6・8・9枚（7枚は不可）。金額・他社名は書かない。"""')
    L.append("C = {")
    L.append(f' "code": {r(code)}, "label": {r(LABEL[code])},')
    L.append(' "top": {')
    for k, v in C["top"].items():
        if k == "features":
            L.append('  "features": [')
            for h, p in v: L.append(f"   ({r(h)},\n    {r(p)}),")
            L.append("  ],")
        else:
            L.append(f"  {r(k)}: {r(v)},")
    L.append(" },")
    for page in ("privacy", "support"):
        D = C[page]
        L.append(f' "{page}": {{')
        for k in ("title", "desc", "h1", "intro"):
            if k in D: L.append(f"  {r(k)}: {r(D[k])},")
        L.append('  "sections": [')
        for s in D["sections"]:
            L.append(f"   ({r(s[0])},\n    {r(s[1])}" + (f",\n    {r(s[2])}" if len(s) > 2 and s[2] else "") + "),")
        L.append("  ],")
        L.append(" },")
    G = C["guide"]
    L.append(' "guide": {')
    for k in ("title", "desc", "h1", "lead"): L.append(f"  {r(k)}: {r(G[k])},")
    L.append('  "articles": [')
    for a in G["articles"]:
        L.append("   {" + f'"slug": {r(a["slug"])}, "date": {r(a["date"])}, "updated": {r(a["updated"])},')
        L.append(f'    "title": {r(a["title"])},')
        L.append(f'    "desc": {r(a["desc"])},')
        L.append(f'    "body": {r(a["body"])}}},')
    L.append("  ],")
    L.append(" },")
    L.append("}")
    p = os.path.join(OUT, "content_" + code.replace("-", "_").lower() + ".py")
    open(p, "w", encoding="utf-8").write("\n".join(L) + "\n")
    print("wrote", p)

for code in ["ja", "en", "de", "fr", "ko", "zh-Hant"]:
    O = OLD[code]
    C = {"top": TOP[code], "privacy": O["privacy"]}
    C["privacy"]["sections"] = [s if s[2] else s[:2] for s in C["privacy"]["sections"]]
    if code == "ja":
        S = JA_SUPPORT
        C["support"] = {"title": S["title"], "desc": S["desc"], "h1": S["h1"],
                        "sections": [("お問い合わせ", S["contact"]), ("よくある質問", faq_html(S["faq"])), ("その他", S["more"])]}
    else:
        S = O["support"]; secs = []
        for h, body, i in S["sections"]:
            if '<div class="faq">' in body:
                pairs = [(re.sub(r"\s+", " ", q).strip(), re.sub(r"\s+", " ", a).strip()) for q, a in re.findall(r"<h3>(.*?)</h3>\s*<p>(.*?)</p>", body, re.S)]
                body = faq_html(pairs + SUPPORT_EXTRA[code])
            secs.append((h, body))
        C["support"] = {"title": S["title"], "desc": S["desc"], "h1": S["h1"], "sections": secs}
    G = dict(O["guide"]); arts = []
    for a in G["articles"]:
        body = a["body"].replace("<h3>", H3) + "\n" + a["cta"]
        arts.append({"slug": a["slug"], "date": a["date"], "updated": a["updated"], "title": a["title"], "desc": a["desc"], "body": body})
    G["articles"] = arts
    C["guide"] = G
    write(code, C)
