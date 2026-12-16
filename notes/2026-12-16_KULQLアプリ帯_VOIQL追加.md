# KULQL のアプリ帯を VOIQL 紹介サイトに追加（2026-12-16）

## 状態
- ブランチ claude/kulql-apps-band（手元のみ。push・公開は未）
- 追加：kulql-apps.js（MyCIRQL 側の正本をそのまま写した。cmp で同一確認）
- 変更：36ページ（google 確認用ファイルは対象外）。body 直後に
  `<script src="/kulql-apps.js" data-current="voiql"></script>`
- lang：全36ページに既にあり（ja / en / de / fr / ko / zh-Hant）。繁体中文も zh-Hant。直しなし。

## 確認【確】
- Chrome で PC(1280)・iPhone(375)×明暗×閉/開（日本語）、繁体中文・ドイツ語ガイドの開いたとき。表示は崩れなし。
- 見本：非公開プレビュー（本人のみ）。

## 未確認【未】
- 実機 iPhone / Safari、本物のアイコン画像（公開後に確認）、GA4 の kulql_apps_* 記録。
- 帯と VOIQL サイト自身のヘッダーの、スクロール時の重なり。

## VOIQL 説明文（13言語）
- 日本語・英語・独・仏・韓・繁体中文は、サイトの説明と合致。他言語は仮の訳のまま（直したい文なし）。
- アイコン置き場 https://voiql.kulql.com/img/icon-180.png は変更なし。
