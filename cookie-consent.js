/* Cookie の同意確認 + Google アナリティクス（GA4）の読み込み制御（VOIQL 紹介サイト）
 *
 * 決まり:
 *  - 利用者が「同意する」を選ぶまで、Google のスクリプト（gtag.js）を読み込まない。Cookie も作らない。
 *  - 同意前・拒否中は、gtag(...) を呼んでも何もしない。
 *  - 選んだ結果は localStorage に保存。使えない環境でも壊れない（そのページの間だけ記憶）。
 *  - [data-cookie-settings] の付いたリンクを押すと、確認を再表示。「同意しない」を選ぶと GA4 の Cookie を消す。
 *  - MyCIRQL のサイト（mycirql.kulql.com）の cookie-consent.js と同じ作り。測定 ID と言語・プライバシーの場所だけ違う。
 */
(function () {
  'use strict';
  var GA_ID = 'G-6FFC0DYP79';             // GA4「少数会議」プロパティ
  var KEY = 'vq_cookie_consent';          // 'granted' | 'denied'
  var LANGS = ['ja', 'en', 'de', 'fr', 'ko', 'zh-Hant'];
  var DIRS = { ja: '', en: 'en/', de: 'de/', fr: 'fr/', ko: 'ko/', 'zh-Hant': 'zh-hant/' };
  var lang = String(document.documentElement.getAttribute('lang') || 'ja');
  if (LANGS.indexOf(lang) < 0) lang = lang.slice(0, 2) === 'ja' ? 'ja' : 'en';
  var TEXT = {
    ja: {
      title: 'Cookie（クッキー）の確認',
      body: 'このサイトでは、閲覧状況の把握のため、アクセス解析（Google アナリティクス）を使います。「同意する」を選んだ場合だけ、見たページ・訪問元・端末の種類などを Google へ送ります。アプリ本体の録音や文字は、送りません。',
      more: '詳しくはプライバシーポリシー（第9章）',
      yes: '同意する',
      no: '同意しない',
      nowOn: '現在の選択：同意している',
      nowOff: '現在の選択：同意していない'
    },
    en: {
      title: 'Cookies',
      body: 'This site uses Google Analytics to understand how it is viewed. Only if you choose “Accept,” information such as the pages you view, where you came from, and your device type is sent to Google. Recordings and transcripts in the App are never sent.',
      more: 'Details: Privacy Policy (Section 9)',
      yes: 'Accept',
      no: 'Decline',
      nowOn: 'Current choice: Accepted',
      nowOff: 'Current choice: Declined'
    },
    de: {
      title: 'Cookies',
      body: 'Diese Website verwendet Google Analytics, um zu verstehen, wie sie genutzt wird. Nur wenn Sie „Zustimmen“ wählen, werden Informationen wie die besuchten Seiten, Ihre Herkunft und Ihr Gerätetyp an Google gesendet. Aufnahmen und Transkripte der App werden nie gesendet.',
      more: 'Details: Datenschutzerklärung (Abschnitt 9)',
      yes: 'Zustimmen',
      no: 'Ablehnen',
      nowOn: 'Aktuelle Wahl: Zugestimmt',
      nowOff: 'Aktuelle Wahl: Abgelehnt'
    },
    fr: {
      title: 'Cookies',
      body: 'Ce site utilise Google Analytics pour comprendre comment il est consulté. Ce n’est que si vous choisissez « Accepter » que des informations comme les pages vues, votre provenance et le type d’appareil sont envoyées à Google. Les enregistrements et transcriptions de l’app ne sont jamais envoyés.',
      more: 'Détails : politique de confidentialité (section 9)',
      yes: 'Accepter',
      no: 'Refuser',
      nowOn: 'Choix actuel : accepté',
      nowOff: 'Choix actuel : refusé'
    },
    ko: {
      title: '쿠키 확인',
      body: '이 사이트는 이용 현황을 파악하기 위해 접속 분석(Google 애널리틱스)을 사용합니다. ‘동의’를 고른 경우에만, 본 페이지·방문 경로·기기 종류 등의 정보가 Google로 전송됩니다. 앱의 녹음과 텍스트는 전송되지 않습니다.',
      more: '자세한 내용: 개인정보 처리방침(제9장)',
      yes: '동의',
      no: '동의하지 않음',
      nowOn: '현재 선택: 동의함',
      nowOff: '현재 선택: 동의하지 않음'
    },
    'zh-Hant': {
      title: 'Cookie 確認',
      body: '本網站使用 Google Analytics（Google 分析）了解瀏覽情況。只有在你選擇「同意」時，才會把你瀏覽的頁面、來源、裝置類型等資訊傳送給 Google。App 的錄音與文字絕不會傳送。',
      more: '詳情：隱私權政策（第 9 章）',
      yes: '同意',
      no: '不同意',
      nowOn: '目前選擇：已同意',
      nowOff: '目前選擇：未同意'
    }
  }[lang];
  var POLICY = '/' + DIRS[lang] + 'privacy.html#site-analytics';

  // ---- 保存（localStorage が使えなくても壊れない）----
  var memory = null;
  function readChoice() {
    try { var v = window.localStorage.getItem(KEY); if (v === 'granted' || v === 'denied') return v; return null; }
    catch (e) { return memory; }
  }
  function writeChoice(v) {
    memory = v;
    try { window.localStorage.setItem(KEY, v); } catch (e) { /* 保存できない環境: このページの間だけ */ }
  }

  // ---- GA4 ----
  var scriptAdded = false;
  var realGtag = null;
  function noop() {}
  window.gtag = noop;   // 同意前・拒否中は何もしない

  function enableGA() {
    window['ga-disable-' + GA_ID] = false;
    if (!scriptAdded) {
      window.dataLayer = window.dataLayer || [];
      realGtag = function () { window.dataLayer.push(arguments); };
      window.gtag = realGtag;
      realGtag('js', new Date());
      realGtag('config', GA_ID);                 // page_view
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      (document.head || document.documentElement).appendChild(s);
      scriptAdded = true;
    } else {
      window.gtag = realGtag;
      realGtag('config', GA_ID);
    }
  }
  function deleteCookies() {
    var host = location.hostname;
    var parts = host.split('.');
    var domains = [host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    String(document.cookie || '').split(';').forEach(function (c) {
      var name = c.split('=')[0].replace(/^\s+/, '');
      if (name.indexOf('_ga') !== 0) return;      // _ga, _ga_<ID>
      var past = '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = name + past;
      domains.forEach(function (d) { document.cookie = name + past + '; domain=' + d; });
    });
  }
  function disableGA() {
    window['ga-disable-' + GA_ID] = true;
    window.gtag = noop;
    deleteCookies();
  }
  function apply(choice) { if (choice === 'granted') enableGA(); else disableGA(); }

  var initial = readChoice();
  if (initial === 'granted') enableGA();

  // ---- バナー（サイトの色の変数を使う。暗い表示にも合う）----
  var CSS = '' +
    '#vq-consent{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:720px;margin:0 auto;box-sizing:border-box;' +
    'background:var(--surface,#fff);color:var(--text,#1c1c1e);border:1px solid var(--border,#e6e6e9);border-radius:16px;' +
    'box-shadow:0 12px 34px rgba(0,0,0,.18);padding:18px 18px 16px;font-size:17px;line-height:1.7;text-align:left}' +
    '#vq-consent[hidden]{display:none}' +
    '#vq-consent h2{font-size:18px;margin:0 0 6px;padding:0;border:0;color:var(--text,#1c1c1e)}' +
    '#vq-consent p{margin:0 0 8px;font-size:16px;color:var(--text,#1c1c1e);overflow-wrap:anywhere}' +
    '#vq-consent .vq-now{color:var(--text-secondary,#6b6b70);font-size:15px}' +
    '#vq-consent a{color:var(--text,#1c1c1e);text-decoration:underline}' +
    '#vq-consent .vq-btns{display:flex;gap:12px;margin-top:12px}' +
    '#vq-consent button{flex:1 1 0;min-width:0;min-height:48px;padding:10px 12px;font:inherit;font-size:17px;font-weight:700;cursor:pointer;' +
    'background:transparent;color:var(--text,#1c1c1e);border:2px solid var(--text,#1c1c1e);border-radius:999px}' +
    '#vq-consent button:hover{background:rgba(127,127,127,.12)}' +
    '#vq-consent button:focus-visible{outline:3px solid var(--text,#1c1c1e);outline-offset:2px}' +
    '@media (max-width:420px){#vq-consent{left:8px;right:8px;bottom:8px;padding:14px}#vq-consent .vq-btns{gap:8px}}';

  var box = null, nowEl = null;
  function build() {
    if (box) return;
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    box = document.createElement('div');
    box.id = 'vq-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'vq-consent-title');
    box.hidden = true;
    box.innerHTML =
      '<h2 id="vq-consent-title"></h2><p class="vq-body"></p>' +
      '<p class="vq-now" hidden></p>' +
      '<p><a class="vq-more"></a></p>' +
      '<div class="vq-btns"><button type="button" data-vq="granted"></button><button type="button" data-vq="denied"></button></div>';
    box.querySelector('h2').textContent = TEXT.title;
    box.querySelector('.vq-body').textContent = TEXT.body;
    var a = box.querySelector('.vq-more');
    a.textContent = TEXT.more; a.href = POLICY;
    box.querySelector('[data-vq="granted"]').textContent = TEXT.yes;
    box.querySelector('[data-vq="denied"]').textContent = TEXT.no;
    nowEl = box.querySelector('.vq-now');
    box.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-vq]') : null;
      if (!b) return;
      var v = b.getAttribute('data-vq');
      writeChoice(v);
      apply(v);
      box.hidden = true;
    });
    document.body.appendChild(box);
  }
  function show(withStatus) {
    build();
    var cur = readChoice();
    if (withStatus && cur) { nowEl.textContent = cur === 'granted' ? TEXT.nowOn : TEXT.nowOff; nowEl.hidden = false; }
    else { nowEl.hidden = true; }
    box.hidden = false;
    var first = box.querySelector('button');
    if (withStatus && first && first.focus) first.focus();
  }
  function init() {
    if (readChoice() === null) show(false);
    var links = document.querySelectorAll('[data-cookie-settings]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) { e.preventDefault(); show(true); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
