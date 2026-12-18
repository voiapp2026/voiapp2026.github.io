"""VOIQL 紹介サイトの設定（site-kit v1.0 形式）。2026-12-18 に、手書き HTML の旧サイト（main 94f703c）から移した。
正本の決まり: ~/Documents/KULQL_company/shared/サイト標準テンプレート_案_2026-12-18.md（確定 v1.0）・shared/site-kit/README.md
生成:  python3 ~/Documents/KULQL_company/shared/site-kit/build_site_kit.py <このフォルダー>
点検:  python3 ~/Documents/KULQL_company/shared/site-kit/check_site_common.py <このフォルダー> --strict
ここに鍵・個人情報は書かない。"""
DOMAIN = "https://voiql.kulql.com"
APP_NAME = "VOIQL"
APP_KANA = "ボイクル"                          # 日本語ページだけ、ロゴの下に小さく出る
BAND_ID = "voiql"
LANGS = ["ja", "en", "de", "fr", "ko", "zh-Hant"]   # アプリ本体・App Store と同じ6言語（2026-12-18 棚卸しで確認）
PRELAUNCH = False                             # 公開済み（3.0 配信中）
APP_STORE_URL = "https://apps.apple.com/app/id6809317507"   # 日本語ページだけ /jp/ が自動で付く
GA_ID = "G-6FFC0DYP79"                        # VOIQL 固有（2026-12-10 から、同意制で使用。AGY #92）
STORAGE_KEY = "kq_cookie_consent"             # 全社共通の鍵名（旧サイトは vq_cookie_consent）
CONTACT = "admin@kulql.com"
UPDATED = "2026-12-18"
# 強調色：VOIQL の青（帯の色と同じ #3d6fa8）。ダークは、暗い背景で読める明るい青
ACCENT, ACCENT_INK = "#3d6fa8", "#ffffff"
ACCENT_DK, ACCENT_DK_INK = "#8db7e8", "#1d1816"
THEME_COLOR = "#faf6f2"
OPERATING_SYSTEM = "iOS, iPadOS, macOS"
APP_CATEGORY = "ProductivityApplication"
GALLERY_TYPE = 2                              # マルチ端末：上段 iPhone 4枚／下段 iPad・Mac の代表 2枚
BLOCKS = ["guides", "notes"]                  # ガイド一覧・ご利用にあたって（よくある質問は各言語のサポートページ）
NAV_ITEMS = ["features", "support", "privacy"]
FONT_SIZE = 18
GUIDE = True                                  # ガイド一覧＋記事3本（6言語・同じスラッグ）
BANNED = ["Android", "Google Play", "Zoom", "Teams", "Google Meet", "ChatGPT"]   # 載せない語。プライバシーの開示のための Google・Hugging Face は除く
# 旧日本語ガイド記事の住所 → 新しい住所（他言語と同じスラッグに統一）。.html あり／なしの両方
REDIRECTS = [
    ("/guide/confidential-meeting-on-device.html", "/guide/transcribe-confidential-meetings-on-device", 301),
    ("/guide/confidential-meeting-on-device", "/guide/transcribe-confidential-meetings-on-device", 301),
    ("/guide/small-meeting-speaker-tips.html", "/guide/transcribe-small-meetings-by-speaker", 301),
    ("/guide/small-meeting-speaker-tips", "/guide/transcribe-small-meetings-by-speaker", 301),
    ("/guide/mac-online-meeting-recording.html", "/guide/record-online-meetings-on-mac", 301),
    ("/guide/mac-online-meeting-recording", "/guide/record-online-meetings-on-mac", 301),
]
CONSENT_NOTE = {
    "ja": "アプリの録音・文字起こし・議事録は、この確認とは関係なく、送られません。",
    "en": "Your recordings, transcripts, and minutes in the app are never sent, whatever you choose here.",
    "de": "Ihre Aufnahmen, Transkripte und Protokolle in der App werden nie gesendet – unabhängig von dieser Auswahl.",
    "fr": "Vos enregistrements, transcriptions et comptes rendus dans l’app ne sont jamais envoyés, quel que soit votre choix.",
    "ko": "앱의 녹음, 녹취록, 회의록은 이 선택과 관계없이 전송되지 않습니다.",
    "zh-Hant": "無論你在這裡如何選擇，App 中的錄音、逐字稿和會議記錄都不會被傳送。",
}
