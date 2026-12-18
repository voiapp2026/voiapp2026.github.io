"""VOIQL の画面写真の一覧と説明（alt・キャプション）。写真は img/screens/<言語>/<名前>.webp（150KB 以下）。
- iphone-1〜4 は「上段の iPhone の何枚目か」。日本語と他言語で、写っている画面が少し違う（撮った時期が違うため）:
    日本語 ……… 1 文字起こし／2 議事録／3 写真・資料／4 コピー・書き出し
    他の5言語 … 1 文字起こし／2 議事録／3 議事録の作成（形式・言語）／4 録音
- 下段は iPad（一覧・文字起こし・議事録）と Mac（オンライン会議の録音）。Mac の写真は、日本語以外は英語表示（了承済み）。
- 元の写真: 旧サイトの img/screens/（日本語は直下の v2_*・v20_*、他言語は img/screens/<言語>/）を WebP（品質 80）にした。"""
GALLERY = ["iphone-1", "iphone-2", "iphone-3", "iphone-4"]
DESK = ["ipad-minutes", "mac-recording"]
CARDS = {}
TEXT = {
 "ja": {"label": "アプリの画面",
        "iphone-1": "話者ごとに分かれた文字起こしの画面。発言の割合のグラフつき",
        "iphone-2": "議題・決定事項・宿題などに分かれた議事録の画面",
        "iphone-3": "会議の資料の写真と、写真から読み取った文字の画面",
        "iphone-4": "文字起こしのコピー・書き出しを選ぶメニューの画面",
        "ipad-minutes": "iPad で、一覧・文字起こし・議事録を横に並べて表示した画面",
        "mac-recording": "Mac の録音画面。オンライン会議の相手の声も録音する切り替えつき"},
 "en": {"label": "App screens",
        "iphone-1": "Transcript by speaker, with each person's share of the conversation",
        "iphone-2": "Meeting minutes with decisions, action items, and open items",
        "iphone-3": "Choosing the minutes language, format, and sections",
        "iphone-4": "Recording screen with the conversation language and the consent reminder",
        "ipad-minutes": "iPad showing the list, transcript, and minutes side by side",
        "mac-recording": "Mac recording screen with the option to also record people in online meetings"},
 "de": {"label": "Bildschirme der App", "note": "Der Mac-Bildschirm wird auf Englisch gezeigt.",
        "iphone-1": "Transkript nach Sprechern mit dem Gesprächsanteil jeder Person",
        "iphone-2": "Protokoll mit Beschlüssen, Aufgaben und offenen Punkten",
        "iphone-3": "Sprache, Format und Abschnitte des Protokolls wählen",
        "iphone-4": "Aufnahmebildschirm mit Gesprächssprache und Hinweis zur Zustimmung",
        "ipad-minutes": "iPad mit Liste, Transkript und Protokoll nebeneinander",
        "mac-recording": "Aufnahmebildschirm auf dem Mac mit der Option, Online-Meetings mit aufzunehmen (englische Anzeige)"},
 "fr": {"label": "Écrans de l’app", "note": "L’écran du Mac est affiché en anglais.",
        "iphone-1": "Transcription par intervenant, avec la part de parole de chacun",
        "iphone-2": "Compte rendu avec décisions, actions et points en suspens",
        "iphone-3": "Choix de la langue, du format et des sections du compte rendu",
        "iphone-4": "Écran d’enregistrement avec la langue de conversation et le rappel de consentement",
        "ipad-minutes": "iPad affichant la liste, la transcription et le compte rendu côte à côte",
        "mac-recording": "Écran d’enregistrement sur Mac avec l’option d’enregistrer aussi les réunions en ligne (affichage en anglais)"},
 "ko": {"label": "앱 화면", "note": "Mac 화면은 영어로 표시됩니다.",
        "iphone-1": "화자별 녹취록 화면과 사람별 발언 비율",
        "iphone-2": "결정 사항, 할 일, 남은 과제로 나뉜 회의록 화면",
        "iphone-3": "회의록의 언어, 형식, 항목을 고르는 화면",
        "iphone-4": "대화 언어와 동의 안내가 있는 녹음 화면",
        "ipad-minutes": "iPad에서 목록, 녹취록, 회의록을 나란히 표시한 화면",
        "mac-recording": "온라인 회의 상대의 목소리도 녹음하는 옵션이 있는 Mac 녹음 화면(영어 표시)"},
 "zh-Hant": {"label": "App 畫面", "note": "Mac 畫面以英文顯示。",
        "iphone-1": "依發言人區分的逐字稿畫面，附每個人的發言比例",
        "iphone-2": "分成決議、待辦事項和未決事項的會議記錄畫面",
        "iphone-3": "選擇會議記錄的語言、格式和項目的畫面",
        "iphone-4": "附對話語言與同意提醒的錄音畫面",
        "ipad-minutes": "在 iPad 上並排顯示列表、逐字稿和會議記錄的畫面",
        "mac-recording": "Mac 的錄音畫面，可選擇一併錄下線上會議其他參與者的聲音（英文顯示）"},
}
CAPTION = {
 "ja": {"iphone-1": "話者ごとの文字起こし", "iphone-2": "議事録", "iphone-3": "写真・資料", "iphone-4": "コピー・書き出し",
        "ipad-minutes": "iPad：一覧・文字起こし・議事録を横に並べて表示", "mac-recording": "Mac：オンライン会議の相手の声も一緒に録音"},
 "en": {"iphone-1": "Transcript by speaker", "iphone-2": "Meeting minutes", "iphone-3": "Create minutes", "iphone-4": "Recording",
        "ipad-minutes": "iPad: list, transcript, and minutes side by side", "mac-recording": "Mac: also record people in online meetings"},
 "de": {"iphone-1": "Transkript nach Sprechern", "iphone-2": "Protokoll", "iphone-3": "Protokoll erstellen", "iphone-4": "Aufnahme",
        "ipad-minutes": "iPad: Liste, Transkript und Protokoll nebeneinander", "mac-recording": "Mac: Teilnehmende von Online-Meetings mit aufnehmen"},
 "fr": {"iphone-1": "Transcription par intervenant", "iphone-2": "Compte rendu", "iphone-3": "Créer un compte rendu", "iphone-4": "Enregistrement",
        "ipad-minutes": "iPad : liste, transcription et compte rendu côte à côte", "mac-recording": "Mac : enregistrer aussi les réunions en ligne"},
 "ko": {"iphone-1": "화자별 녹취록", "iphone-2": "회의록", "iphone-3": "회의록 만들기", "iphone-4": "녹음",
        "ipad-minutes": "iPad: 목록, 녹취록, 회의록을 나란히", "mac-recording": "Mac: 온라인 회의 상대의 목소리도 함께 녹음"},
 "zh-Hant": {"iphone-1": "依發言人區分的逐字稿", "iphone-2": "會議記錄", "iphone-3": "製作會議記錄", "iphone-4": "錄音",
        "ipad-minutes": "iPad：列表、逐字稿和會議記錄並排顯示", "mac-recording": "Mac：一併錄下線上會議其他參與者的聲音"},
}
