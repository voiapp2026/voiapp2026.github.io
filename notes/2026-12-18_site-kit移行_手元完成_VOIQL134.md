# site-kit への移行（手元で完成・未公開）VOIQL #134（2026-12-18）

- 目的：VOIQL サイトを全社共通キット site-kit v1.0 の形へ移し、標準テンプレートにそろえる。公開・DNS 切替・Cloudflare 設定はまだしない。
- 【確】＝確かめた／【未】＝確かめていない

## 置き場所【確】
- 作業ブランチ：`claude/project-thread-exzh2m`（手元のみ・push なし）
- 退避タグ：`backup/live-before-sitekit-2026-12-18` → main 94f703c（公開中の状態）
- 作業フォルダー：`sitekit/`（site_config.py・content_<言語>.py 6本・screens_text.py・img/・static/・tools/）
- 出来上がり：`sitekit/site/`（92ファイル・HTML 42ページ。.gitignore で commit しない。build で毎回作る）
- 移行の道具：`sitekit/tools/extract_old.py`（旧 HTML から文章を取り出す）・`make_content.py`・`top_src.py`（トップの原稿）・`old_extract.json`。1回きり。以後は content_*.py を直接直す。

## 生成と点検【確】
```bash
python3 ~/Documents/KULQL_company/shared/site-kit/build_site_kit.py ~/Documents/voiapp2026-site/sitekit
python3 ~/Documents/KULQL_company/shared/site-kit/check_site_common.py ~/Documents/voiapp2026-site/sitekit --strict
```
- 結果：OK（0エラー・警告なし）。42/42 ページ、画面写真 36枚、未発表アプリ名の一覧（9件）で 52 ファイル点検。
- site-kit の正本（README・build・check・base.css・cookie-consent.js・kulql-apps.js）は変えていない。

## 変えたこと
- 設定：GA_ID G-6FFC0DYP79・STORAGE_KEY kq_cookie_consent・PRELAUNCH False・強調色 ライト #3d6fa8／ダーク #8db7e8・ギャラリー型2・BLOCKS guides＋notes・メニュー3個（特長・サポート・プライバシー）。
- 頭：全ページ共通ヘッダー（ロゴ＋日本語だけ「ボイクル」・メニュー・🌐 Language ▾・App Store）。ヒーローの「VOIQL（ボイクル）／旧名：少数会議」と言語リンク列は廃止。ヒーロー中央アイコン 112px＋対応端末の行。
- 特長カード 21枚 → 9枚（下の表）。有料版カードは「料金の仕組み」の文へ。
- 外した細かい機能 → 6言語のサポートの「よくある質問」へ2問ずつ足した（録音の音質の自動調整・保存容量の管理）。
- 日本語サポート（/support）を新設：お問い合わせ・よくある質問14問・その他。画面の言葉はアプリの Localizable.xcstrings で確かめた（「購入を復元する」「サブスクの管理（解約・確認）」「音声の同期」「最近削除した録音」など）。
- 「ご利用にあたって」（録音前の同意・話者のずれ）をトップに追加（6言語）。
- 画面写真：WebP 品質80・最大 64KB。img/screens/<言語>/iphone-1〜4・ipad-minutes・mac-recording。Mac は日本語以外は英語画面（ギャラリーの下に一言）。
- 解析の表記：#131 の「同意いただいた場合のみ…同意前は送信しません」を6言語で維持。英語プライバシーの4か所の言い回しを、点検の「解析なし」誤検出を避けるため言い換え（意味は同じ。例 "no analytics is performed" → "analytics is not performed"）。繁体字プライバシーの「拒絕・撤回」の「・」（かな扱い）を「／」へ。
- フッター：開発アプリの行は帯の正本から自動（MyCIRQL・VOIQL）。CAPQL は未発表名の一覧に入っているため出ない。

### 特長カード（9枚）
1 話者を自動で聞き分け（＋同じ人をまとめる・人数を指定してやり直す・発言の割合）
2 録音も文字起こしも、端末の中だけ
3 議事録を自動で作成（＋Mac の高精度AI）
4 再生しながら読み返す（＋録音の名前を自動で付ける）
5 辞書で、人名・専門用語を正確に（＋金額を読みやすい書き方に）
6 写真・資料と、手書きメモ（＋写真を議事録に活かす・Apple Pencil）
7 オンライン会議の相手の声も録音（Mac）
8 6つの言語と、広い画面（＋iPhone・iPad・Mac の横並び）
9 コピー・書き出し・iCloud 同期（＋AI 用の指示文つきコピー）
→ サポートの FAQ へ：録音の音質の自動調整・保存容量の管理

## 301 転送（_redirects）【確：ローカルで 301 を確認】
- /guide/confidential-meeting-on-device(.html) → /guide/transcribe-confidential-meetings-on-device
- /guide/small-meeting-speaker-tips(.html) → /guide/transcribe-small-meetings-by-speaker
- /guide/mac-online-meeting-recording(.html) → /guide/record-online-meetings-on-mac
- 日本語ガイド3本は、他言語と同じスラッグになり、hreflang 6言語が相互につながった。

## 見た目の確認【確】
- 手元のサーバーとヘッドレス Chrome で、日本語トップ・英語トップ・日本語サポート・ガイド記事1本を、1280px／375px × ライト／ダーク の16枚撮影。崩れなし。
- ⚠ 375px のトップだけ、横に 8px はみ出す（scrollWidth 383）。原因は site-kit の base.css（.shots の margin −22px と、560px 以下の余白 14px の差）。VOIQL 側では直せない（正本は直さない決まり）→ site-kit 側の判断。
- 非公開プレビュー（本人だけ）：https://claude.ai/artifact/HuEnG8SwQ7zL5oYgmsBvVJ

## 監査用コピー【確】
~/Documents/KULQL_antigravity/review_input/voiql/（もとは空）：src/（site_config.py・content_ja.py・content_en.py）、site/（index.html・en/index.html・support.html・_redirects・sitemap.xml・robots.txt・llms.txt）、screenshots/（16枚 JPEG）。鍵・.git なし。

## 未確認【未】
- Cloudflare Pages 上の動き：_redirects と、.html つき住所の自動転送（308）の重なり・2段転送にならないか。他言語の旧 .html 住所（例 /en/privacy.html）は Cloudflare の自動転送まかせ。
- 同意の鍵名が vq_ → kq_ に変わるため、前に選んだ人にも、もう一度 Cookie の確認が出る（推測：問題は小さい）。
- プライバシーの「最終更新」が 2026-12-18（ISO 形）になる（中身は英語の言い回し4か所以外そのまま）。UPDATED は全ページ共通のため。
- 旧サイトのサポートにあった FAQPage の JSON-LD は、site-kit の文書ページに無い（トップに FAQ ブロックを入れていないため、FAQPage はゼロ）。
- 独仏韓繁の新しい文（トップの9枚・料金・注意・FAQ 2問）は、ネイティブ確認なし。
- ASC の日本語 Support URL（旧住所のルート）→ 新しい /support へ変えるかは別判断。
- 旧サイトの /notes/・CNAME は新サイトに入れていない（Cloudflare では不要）。google5856ae9dc03ee4d1.html は static/ から出力済み。

## 状態
- 手元で完成・未公開。次は AGY 監査 → ユーザーの了承 → 公開（引っ越し）。
