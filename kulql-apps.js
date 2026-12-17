/*
 * KULQL 共通部品：「KULQL のアプリ」の帯（兄弟アプリの案内）  v3  2026-12-18（一覧は小さな吹き出し。押すと開き、外を押すと閉じる）
 *
 * 使い方（各サイトで1行だけ）：<body> のすぐ後に
 *   <script src="kulql-apps.js" data-current="mycirql"></script>
 *   （data-current＝今いるサイトのアプリの id。APPS の id と同じ）
 *
 * - ページの <html lang="…"> を見て、その言語の文を出す。ない言語は英語。
 * - アプリを足す・説明を変えるときは、このファイルの APPS と TEXT だけ直す。
 *   正本を1つ決め、各サイトには同じファイルを写す（中身を各サイトで変えない）。
 * - show:false のアプリは出さない。新しいアプリは App Store で公開されてから足す。
 * - クリックの記録は、ページに gtag があるときだけ（Cookie の同意前は何もしない作り）。
 * - 外部のファイルは読まない。アイコン画像だけ各アプリのサイトから読み、読めなければ頭文字を出す。
 */
(function () {
  'use strict';

  // ── 文（13言語）────────────────────────────────
  var TEXT = {
    'ja':      { label: 'KULQL のアプリ',   more: 'ほかのアプリ',   close: '閉じる',      here: 'このサイト',  view: '見る' },
    'en':      { label: 'Apps by KULQL',    more: 'More apps',      close: 'Close',       here: 'This site',   view: 'View' },
    'ko':      { label: 'KULQL의 앱',       more: '다른 앱',        close: '닫기',        here: '이 사이트',   view: '보기' },
    'zh-Hans': { label: 'KULQL 的应用',     more: '更多应用',       close: '关闭',        here: '本站',        view: '查看' },
    'zh-Hant': { label: 'KULQL 的 App',     more: '更多 App',       close: '關閉',        here: '本站',        view: '查看' },
    'id':      { label: 'Aplikasi KULQL',   more: 'Aplikasi lain',  close: 'Tutup',       here: 'Situs ini',   view: 'Lihat' },
    'hi':      { label: 'KULQL के ऐप',      more: 'और ऐप',          close: 'बंद करें',    here: 'यह साइट',     view: 'देखें' },
    'de':      { label: 'Apps von KULQL',   more: 'Weitere Apps',   close: 'Schließen',   here: 'Diese Seite', view: 'Ansehen' },
    'fr':      { label: 'Applis KULQL',     more: 'Autres applis',  close: 'Fermer',      here: 'Ce site',     view: 'Voir' },
    'es':      { label: 'Apps de KULQL',    more: 'Más apps',       close: 'Cerrar',      here: 'Este sitio',  view: 'Ver' },
    'it':      { label: 'App di KULQL',     more: 'Altre app',      close: 'Chiudi',      here: 'Questo sito', view: 'Vedi' },
    'pt-PT':   { label: 'Apps da KULQL',    more: 'Mais apps',      close: 'Fechar',      here: 'Este site',   view: 'Ver' },
    'pt-BR':   { label: 'Apps da KULQL',    more: 'Mais apps',      close: 'Fechar',      here: 'Este site',   view: 'Ver' }
  };

  // ── アプリの一覧 ────────────────────────────────
  // url：言語ごとのページ。ない言語は url.en、それもなければ url.ja。
  var APPS = [
    {
      id: 'mycirql', name: 'MyCIRQL', show: true, color: '#c0414a',
      nameJa: 'MyCIRQL（マイサークル）',
      icon: 'https://mycirql.kulql.com/img/icon.png',
      url: {
        'ja': 'https://mycirql.kulql.com/', 'en': 'https://mycirql.kulql.com/index-en.html',
        'ko': 'https://mycirql.kulql.com/index-ko.html', 'zh-Hans': 'https://mycirql.kulql.com/index-zh-Hans.html',
        'zh-Hant': 'https://mycirql.kulql.com/index-zh-Hant.html', 'id': 'https://mycirql.kulql.com/index-id.html',
        'hi': 'https://mycirql.kulql.com/index-hi.html', 'de': 'https://mycirql.kulql.com/index-de.html',
        'fr': 'https://mycirql.kulql.com/index-fr.html', 'es': 'https://mycirql.kulql.com/index-es.html',
        'it': 'https://mycirql.kulql.com/index-it.html', 'pt-PT': 'https://mycirql.kulql.com/index-pt-PT.html',
        'pt-BR': 'https://mycirql.kulql.com/index-pt-BR.html'
      },
      desc: {
        'ja': '親戚や人のつながりを、家系図と相関図で整理',
        'en': 'Organize relatives and connections with family trees',
        'ko': '친척과 인맥을 가계도와 관계도로 정리',
        'zh-Hans': '用家谱和关系图整理亲戚与人脉',
        'zh-Hant': '用家譜和關係圖整理親戚與人脈',
        'id': 'Atur kerabat dan relasi dengan pohon keluarga',
        'hi': 'रिश्तेदारों और संपर्कों को वंश वृक्ष में व्यवस्थित करें',
        'de': 'Verwandte und Kontakte im Stammbaum ordnen',
        'fr': 'Organisez proches et relations en arbre généalogique',
        'es': 'Organiza familiares y contactos en un árbol genealógico',
        'it': 'Organizza parenti e contatti in un albero genealogico',
        'pt-PT': 'Organize familiares e contactos numa árvore genealógica',
        'pt-BR': 'Organize parentes e contatos em uma árvore genealógica'
      }
    },
    {
      id: 'voiql', name: 'VOIQL', show: true, color: '#3d6fa8',
      nameJa: 'VOIQL（ボイクル）',
      icon: 'https://voiql.kulql.com/img/icon-180.png',
      url: {
        'ja': 'https://voiql.kulql.com/', 'en': 'https://voiql.kulql.com/en/',
        'de': 'https://voiql.kulql.com/de/', 'fr': 'https://voiql.kulql.com/fr/',
        'ko': 'https://voiql.kulql.com/ko/', 'zh-Hant': 'https://voiql.kulql.com/zh-hant/'
      },
      // 説明は仮（VOIQL の紹介サイトの説明文をもとに作成）。VOIQL 担当に確かめてもらう。
      desc: {
        'ja': '少人数の会話を、話す人ごとに文字起こし',
        'en': 'Transcribe small-group conversations by speaker',
        'ko': '소규모 대화를 화자별로 받아쓰기',
        'zh-Hans': '按说话人转写小组对话',
        'zh-Hant': '依說話者轉寫小組對話',
        'id': 'Transkripsi percakapan kelompok kecil per pembicara',
        'hi': 'छोटे समूह की बातचीत को बोलने वाले के अनुसार लिखें',
        'de': 'Gespräche in kleiner Runde nach Sprecher transkribieren',
        'fr': 'Transcrire les conversations en petit groupe par intervenant',
        'es': 'Transcribe conversaciones de grupos pequeños por hablante',
        'it': 'Trascrivi le conversazioni di piccoli gruppi per persona',
        'pt-PT': 'Transcreva conversas de pequenos grupos por orador',
        'pt-BR': 'Transcreva conversas de pequenos grupos por falante'
      }
    },
    {
      id: 'capql', name: 'CAPQL', show: true, color: '#8f5c42',
      nameJa: 'CAPQL（キャプクル）',
      icon: 'https://capql.kulql.com/img/icon-180.png',
      // サイトは7言語。ほかの6言語（zh-Hans・id・hi・it・pt-PT・pt-BR）は、英語のページへ行く（説明文は各言語で出る）。
      url: {
        'ja': 'https://capql.kulql.com/',
        'en': 'https://capql.kulql.com/en/',
        'ko': 'https://capql.kulql.com/ko/',
        'zh-Hant': 'https://capql.kulql.com/zh-hant/',
        'de': 'https://capql.kulql.com/de/',
        'fr': 'https://capql.kulql.com/fr/',
        'es': 'https://capql.kulql.com/es/'
      },
      desc: {
        'ja': '紙の書類をまとめて取り込み、検索できる PDF に',
        'en': 'Turn stacks of paper documents into searchable PDFs',
        'ko': '종이 서류를 한꺼번에 스캔해 검색 가능한 PDF로',
        'zh-Hans': '批量扫描纸质文件，转成可搜索的 PDF',
        'zh-Hant': '一次掃描大量紙本文件，轉成可搜尋的 PDF',
        'id': 'Ubah tumpukan dokumen kertas menjadi PDF yang dapat dicari',
        'hi': 'काग़ज़ी दस्तावेज़ों को एक साथ स्कैन कर खोजने योग्य PDF बनाएं',
        'de': 'Papierstapel in durchsuchbare PDFs umwandeln',
        'fr': 'Numérisez vos piles de papiers en PDF avec recherche',
        'es': 'Convierte montones de papeles en PDF con búsqueda',
        'it': 'Trasforma pile di documenti in PDF ricercabili',
        'pt-PT': 'Transforme pilhas de documentos em PDF pesquisáveis',
        'pt-BR': 'Transforme pilhas de documentos em PDFs pesquisáveis'
      }
    }
  ];

  // ── ここから下は、ふだん直さない ─────────────────
  var script = document.currentScript;
  var current = (script && script.getAttribute('data-current')) || '';

  function pickLang() {
    var raw = (document.documentElement.getAttribute('lang') || 'en').trim();
    var keys = Object.keys(TEXT);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === raw.toLowerCase()) return keys[i];
    }
    var low = raw.toLowerCase();
    if (low.indexOf('zh') === 0) return (low.indexOf('hant') > -1 || /-(tw|hk|mo)$/.test(low)) ? 'zh-Hant' : 'zh-Hans';
    if (low.indexOf('pt') === 0) return (low.indexOf('br') > -1) ? 'pt-BR' : 'pt-PT';
    var base = low.split('-')[0];
    return TEXT[base] ? base : 'en';
  }
  function pick(map, lang) {
    if (!map) return '';
    return map[lang] || map.en || map.ja || '';
  }
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var lang = pickLang();
  var t = TEXT[lang];
  var apps = APPS.filter(function (a) { return a.show; });
  if (apps.length < 2) return; // 兄弟アプリが無ければ出さない

  var css = [
    '.kq-bar{background:#2b2622;color:#f2ede3;font-family:inherit;font-size:16px;line-height:1.4;position:relative;z-index:30}',
    '.kq-in{max-width:1040px;margin:0 auto;padding:0 22px;min-height:44px;display:flex;align-items:center;gap:16px}',
    '.kq-label{color:#d9d1c3;white-space:nowrap}',
    '.kq-names{display:flex;gap:16px;flex-wrap:nowrap;overflow:hidden}',
    '.kq-names a,.kq-names span{color:#f2ede3;text-decoration:none;white-space:nowrap;padding:10px 0}',
    '.kq-names a:hover{text-decoration:underline}',
    '.kq-names .kq-cur{font-weight:700;box-shadow:inset 0 -2px 0 #d4ae5e;padding-bottom:8px}',
    '.kq-btn{margin-left:auto;font:inherit;font-size:16px;color:#f2ede3;background:transparent;border:1px solid #8a8073;border-radius:999px;padding:6px 14px;min-height:36px;cursor:pointer;white-space:nowrap}',
    '.kq-btn:hover{background:rgba(255,255,255,.08)}',
    '.kq-btn:focus-visible,.kq-row:focus-visible,.kq-names a:focus-visible{outline:3px solid #d4ae5e;outline-offset:2px}',
    '.kq-panel{background:#fffdf9;color:#2b2b2b;border:1px solid #e4ddcf;border-radius:16px;box-shadow:0 14px 34px rgba(0,0,0,.18);font-family:inherit;line-height:1.4;position:absolute;top:48px;right:max(8px,calc((100vw - 1040px) / 2 + 22px));width:400px;max-width:calc(100vw - 16px);z-index:31}',
    '.kq-panel[hidden]{display:none}',
    '.kq-list{margin:0;padding:6px 14px;list-style:none}',
    '.kq-list li{border-top:1px solid #e4ddcf}',
    '.kq-list li:first-child{border-top:none}',
    '.kq-row{display:flex;gap:12px;align-items:center;padding:10px 2px;min-height:60px;color:inherit;text-decoration:none;border-radius:10px}',
    'a.kq-row:hover{background:rgba(0,0,0,.04)}',
    '.kq-ic{width:44px;height:44px;border-radius:12px;flex:none;object-fit:cover;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:20px}',
    '.kq-tx{flex:1;min-width:0}',
    '.kq-name{font-size:17px;font-weight:700}',
    '.kq-desc{display:block;font-size:15px;color:#6b6b6b;margin-top:2px}',
    '.kq-here{display:inline-block;font-size:13px;font-weight:400;background:#efe6d3;color:#6f5420;border-radius:999px;padding:2px 9px;margin-left:8px;vertical-align:2px}',
    '.kq-go{color:#c0414a;font-size:24px;line-height:1;white-space:nowrap}',
    '@media (prefers-color-scheme: dark){html:not([data-theme="light"]) .kq-panel{background:#26231f;color:#f2ede3;border-color:#3a352e}html:not([data-theme="light"]) .kq-list li{border-top-color:#3a352e}html:not([data-theme="light"]) .kq-desc{color:#a89f92}html:not([data-theme="light"]) .kq-go{color:#e0737b}html:not([data-theme="light"]) a.kq-row:hover{background:rgba(255,255,255,.06)}html:not([data-theme="light"]) .kq-here{background:#3a352e;color:#e8d3a3}}',
    'html[data-theme="dark"] .kq-panel{background:#26231f;color:#f2ede3;border-color:#3a352e}html[data-theme="dark"] .kq-list li{border-top-color:#3a352e}html[data-theme="dark"] .kq-desc{color:#a89f92}html[data-theme="dark"] .kq-go{color:#e0737b}html[data-theme="dark"] .kq-here{background:#3a352e;color:#e8d3a3}',
    '@media (max-width:700px){.kq-names{display:none}.kq-in{padding:0 14px;gap:10px;font-size:15px}.kq-btn{font-size:15px;padding:6px 12px}.kq-panel{left:8px;right:8px;width:auto;max-width:none}}',
    '@media (prefers-reduced-motion: reduce){.kq-btn,.kq-row{transition:none}}'
  ].join('\n');

  var style = el('style');
  style.textContent = css;
  document.head.appendChild(style);

  // 帯
  var bar = el('div', 'kq-bar');
  bar.setAttribute('role', 'navigation');
  bar.setAttribute('aria-label', t.label);
  var inner = el('div', 'kq-in');
  inner.appendChild(el('span', 'kq-label', t.label));
  var names = el('div', 'kq-names');
  apps.forEach(function (a) {
    var display = a.name;
    if (a.id === current) {
      var s = el('span', 'kq-cur', display);
      s.setAttribute('aria-current', 'page');
      names.appendChild(s);
    } else {
      var l = el('a', null, display);
      l.href = pick(a.url, lang);
      l.addEventListener('click', function () { track('kulql_apps_click', { app: a.id, from: current, place: 'bar' }); });
      names.appendChild(l);
    }
  });
  inner.appendChild(names);
  var btn = el('button', 'kq-btn', t.more + ' ▾');
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'kq-panel');
  inner.appendChild(btn);
  bar.appendChild(inner);

  // 開く一覧
  var panel = el('div', 'kq-panel');
  panel.id = 'kq-panel';
  panel.hidden = true;
  var list = el('ul', 'kq-list');
  apps.forEach(function (a) {
    var li = el('li');
    var isHere = a.id === current;
    var row = el(isHere ? 'div' : 'a', 'kq-row');
    if (!isHere) {
      row.href = pick(a.url, lang);
      row.addEventListener('click', function () { track('kulql_apps_click', { app: a.id, from: current, place: 'panel' }); });
    }
    var ic;
    if (a.icon) {
      ic = el('img', 'kq-ic');
      ic.src = a.icon; ic.alt = ''; ic.width = 48; ic.height = 48; ic.loading = 'lazy';
      ic.addEventListener('error', function () {
        var f = el('span', 'kq-ic', a.name.charAt(0));
        f.style.background = a.color; f.setAttribute('aria-hidden', 'true');
        if (ic.parentNode) ic.parentNode.replaceChild(f, ic);
      });
    } else {
      ic = el('span', 'kq-ic', a.name.charAt(0));
      ic.style.background = a.color; ic.setAttribute('aria-hidden', 'true');
    }
    row.appendChild(ic);
    var tx = el('span', 'kq-tx');
    var nm = el('span', 'kq-name', a.name);
    if (isHere) nm.appendChild(el('span', 'kq-here', t.here));
    tx.appendChild(nm);
    tx.appendChild(el('span', 'kq-desc', pick(a.desc, lang)));
    row.appendChild(tx);
    if (!isHere) { var go = el('span', 'kq-go', '›'); go.setAttribute('aria-hidden', 'true'); row.appendChild(go); row.setAttribute('aria-label', a.name + ' – ' + pick(a.desc, lang) + '（' + t.view + '）'); }
    li.appendChild(row);
    list.appendChild(li);
  });
  panel.appendChild(list);

  function setOpen(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? (t.close + ' ▴') : (t.more + ' ▾');
  }
  btn.addEventListener('click', function () {
    var open = panel.hidden;
    setOpen(open);
    if (open) track('kulql_apps_open', { from: current });
  });
  // 開いた窓の外を押したら閉じる
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && !panel.hidden) { setOpen(false); btn.focus(); }
  });

  var body = document.body;
  body.insertBefore(panel, body.firstChild);
  body.insertBefore(bar, panel);
})();
