(function () {
  'use strict';
  const C = window.SK_CONFIG, SB = window.SB;
  // empty (null / false) pieces must never print the word "null": drop them before they reach the page
  ['replaceChildren', 'append', 'prepend'].forEach((fn) => {
    const orig = Element.prototype[fn];
    Element.prototype[fn] = function (...kids) { return orig.apply(this, kids.filter((k) => k != null && k !== false)); };
  });
  // styles for the attendance screens (kept here so only app.js and sb.js change)
  const extraCss = document.createElement('style');
  extraCss.textContent = `.sdata th,.sdata td{padding:4px 6px;font-size:12px;white-space:normal;word-break:break-word;vertical-align:top}.sdata td:nth-child(1),.sdata td:nth-child(2),.sdata td:nth-child(4),.sdata td:nth-child(5),.sdata td:nth-child(8),.sdata td:nth-child(9),.sdata td:nth-child(11),.sdata td:nth-child(12),.sdata td:nth-child(14),.sdata td:nth-child(15),.sdata th{white-space:nowrap;word-break:normal}@media print{#printArea .sdata{width:100%;table-layout:auto;border-collapse:collapse}#printArea .sdata th,#printArea .sdata td{font-size:7pt;padding:2px 3px;border:1px solid #999}#printArea .scroll{overflow:visible}}input[type=checkbox]{width:auto;flex:none;margin:0}label:has(>input[type=checkbox]){display:flex;gap:8px;align-items:center;text-align:left}.att-row{display:flex;align-items:center;gap:10px;padding:9px 2px;border-bottom:1px solid var(--line)}.att-row:last-child{border-bottom:0}
.att-roll{width:46px;font-weight:700;color:var(--navy)}.att-name{flex:1;min-width:0;overflow-wrap:anywhere}
.seg{display:flex;gap:6px}.seg button{width:44px;height:38px;border:1px solid var(--line);background:#fff;border-radius:8px;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}
.seg .seg-p.on{background:var(--ok);border-color:var(--ok);color:#fff}.seg .seg-a.on{background:var(--bad);border-color:var(--bad);color:#fff}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px}.cal-c{text-align:center;padding:8px 0;border-radius:8px;font-size:14px}
.cal-c.head{color:var(--muted);font-size:12px;padding:2px 0}.cal-c.day{background:#f4f5f9}.cal-c.p{background:var(--ok);color:#fff}.cal-c.a{background:var(--bad);color:#fff}.cal-c.hol{background:#c9ccd8;color:#333}
.dot{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px}.dot.p{background:var(--ok)}.dot.a{background:var(--bad)}.dot.hol{background:#c9ccd8}

.pick{display:block;width:100%;text-align:left;background:#fff;border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-top:6px;font:inherit;cursor:pointer}
.rc-wrap{display:flex;justify-content:center;overflow-x:auto}
.rcpt{width:794px;min-height:1000px;background:#fff;color:#14231a;font-family:Georgia,'Times New Roman',serif;border:1px solid #cfe5d6;position:relative;padding-bottom:70px;flex:none;box-sizing:border-box}
.rc-top{background:#166534;color:#fff;font-style:italic;text-align:right;padding:10px 28px;font-size:14px;letter-spacing:.5px}
.rc-head{text-align:center;padding:16px 24px 6px}.rc-head img{width:84px;height:84px;object-fit:contain}
.rc-name{font-weight:700;font-size:30px;letter-spacing:1.5px;color:#166534;margin-top:4px}.rc-name2{font-weight:700;font-size:17px;letter-spacing:6px;color:#166534}
.rc-small{font-family:Arial,sans-serif;font-size:12px;color:#556;margin-top:3px}
.rc-pill{margin:14px auto;width:fit-content;background:#166534;color:#fff;font-family:Arial,sans-serif;font-weight:700;letter-spacing:2px;padding:8px 34px;border-radius:999px;font-size:15px}
.rc-box{margin:10px 40px;border:1px solid #86c79a;background:#ecfdf3;border-radius:8px;padding:12px 16px;font-family:Arial,sans-serif;font-size:14px}
.rc-box div{display:flex;padding:4px 0}.rc-box span{width:130px;color:#166534}.rc-box b{font-weight:600}
.rc-tbl{margin:14px 40px;width:calc(100% - 80px);border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px}
.rc-tbl th{background:#166534;color:#fff;padding:9px 10px;text-align:left}.rc-tbl td{padding:9px 10px;border-bottom:1px solid #cfe5d6}.rc-tbl tr.bal td{background:#dcfce7;font-weight:700}
.rc-pay{display:flex;gap:20px;margin:14px 40px;font-family:Arial,sans-serif;font-size:14px;align-items:stretch}.rc-pay>div{flex:1}.rc-pay p{margin:6px 0}
.rc-chip{display:inline-block;background:#dcfce7;border:1px solid #86c79a;color:#166534;padding:3px 12px;border-radius:999px;font-size:12px;font-weight:700}.rc-mode{font-weight:700}
.rc-tot{background:#ecfdf3;border:1px solid #86c79a;border-radius:8px;text-align:center;padding:14px 10px}.rc-amt{font-size:26px;font-weight:700;color:#166534;margin:6px 0}.rc-tot small{color:#445}
.rc-sig{display:flex;justify-content:space-between;align-items:flex-end;margin:26px 50px 0}
.rc-stampbox{text-align:center}.rc-stampbox img{width:120px;height:auto;opacity:.95}.rc-paid{font-family:Arial,sans-serif;font-weight:700;color:#166534;letter-spacing:2px;margin-top:4px;font-size:13px}
.rc-signbox{text-align:center;font-family:Arial,sans-serif;font-size:13px;min-width:190px}.rc-signbox img{width:150px;height:auto}.rc-line{border-top:1px solid #333;margin:2px 0 4px}
.af-doc{display:flex;flex-direction:column;gap:14px;flex:none}
.af{width:794px;height:1120px;box-sizing:border-box;padding:20px;background:#fff;color:#111;font-family:Georgia,'Times New Roman',serif;flex:none;border:1px solid #ccc}
.af-frame{border:5px solid #1a1a1a;height:100%;box-sizing:border-box;position:relative;overflow:hidden}
.af-head{display:flex;align-items:center;gap:18px;padding:18px 26px 6px}.af-head img{width:100px;height:auto}
.af-title{flex:1;text-align:center}.af-title b{display:block;font-size:44px;letter-spacing:1px;line-height:1.05}.af-title span{font-size:20px}
.af-rule{height:9px;background:#b9b9b9;margin:8px 26px;border-radius:2px}
.af-addr{white-space:pre;display:flex;align-items:center;justify-content:center;gap:10px;font-family:Arial,sans-serif;font-weight:700;font-size:19px;padding-bottom:10px}
.af-pin{width:26px;height:26px;border-radius:50%;background:#111;position:relative;flex:none}.af-pin:after{content:"";position:absolute;left:9px;top:8px;width:8px;height:8px;border-radius:50%;background:#fff}
.af-bar{white-space:pre;background:#111;color:#fff;font-family:Arial,sans-serif;font-weight:700;font-size:19px;padding:7px 14px;text-align:center}
.af-pill{display:inline-block;border:2px solid #111;border-radius:12px;padding:3px 22px;font-family:Arial,sans-serif;font-weight:700;font-size:21px}
.af-date{font-family:Arial,sans-serif;font-weight:700;font-size:15px;margin-left:34px}
.af-sec{text-align:center;font-weight:700;font-size:21px;margin:18px 0 10px;letter-spacing:.3px}
.af-row{display:flex;align-items:flex-end;gap:8px;margin:0 36px 15px;font-size:18px}
.af-row:before{content:"";width:4px;height:17px;background:#111;flex:none;margin-bottom:3px}
.af-row .l{white-space:nowrap}.af-row .v{flex:1;border-bottom:1.5px dotted #333;min-height:22px;font-family:Arial,sans-serif;font-size:16px;font-weight:700;padding:0 4px 1px;min-width:0;overflow-wrap:anywhere}
.af-rules{border:3px solid #111;margin:22px 46px;padding:12px 28px 14px}.af-rules h4{text-align:center;font-size:28px;margin:0 0 12px}.af-rules p{margin:0 0 11px;font-size:15px;line-height:1.25}
.af-div{height:9px;background:#111;margin-top:30px}
.af-decl{padding:12px 54px}.af-decl b{font-family:Arial,sans-serif;font-size:15px}.af-decl p{font-size:17px;line-height:2.25;text-align:justify;margin:12px 0}
.af-decl .nm{display:inline-block;min-width:330px;border-bottom:1.5px dotted #333;font-family:Arial,sans-serif;font-weight:700;font-size:16px;text-align:center}
.af-sig{font-size:22px;margin:38px 0 0}.af-thanks{position:absolute;right:34px;bottom:26px;font-family:'Brush Script MT','Segoe Script','Lucida Handwriting',cursive;font-size:44px;font-weight:700;line-height:.95;transform:rotate(-8deg);text-align:center}
.ts-head{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--navy);color:#fff;padding:10px 14px;border-radius:10px;margin-bottom:10px}.ts-head span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ts-head b{font-size:20px;font-variant-numeric:tabular-nums}.ts-head b.low{color:#ffb4a8}
.ts-q{font-size:17px;line-height:1.5;margin:4px 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}
.ts-opt{display:block;width:100%;text-align:left;background:#fff;border:2px solid var(--line);border-radius:10px;padding:12px 14px;margin-bottom:8px;font:inherit;font-size:16px;cursor:pointer;color:var(--ink)}.ts-opt.on{border-color:var(--navy);background:var(--soft);font-weight:700}
.ts-pal{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.ts-n{width:38px;height:38px;border-radius:8px;border:1px solid var(--line);background:#fff;font:inherit;font-weight:700;cursor:pointer;color:var(--ink)}.ts-n.done{background:var(--ok);border-color:var(--ok);color:#fff}.ts-n.cur{outline:3px solid var(--gold)}
.ts-c{text-align:center}.ts-k{font-size:12px;letter-spacing:1.5px;color:var(--muted);font-weight:700}.ts-big{font-size:54px;font-weight:800;color:var(--navy);line-height:1.1}.ts-big2{font-size:26px;font-weight:800;color:var(--navy)}
.ts-two{display:flex;gap:24px;flex-wrap:wrap}
.ts-line{display:flex;align-items:center;gap:10px;padding:7px 4px;border-top:1px solid var(--line);text-align:left}.ts-line span:nth-child(2){flex:1}
.ts-dot{width:14px;height:14px;border-radius:50%;flex:none}.ts-dot.q{background:#8e6bd8}.ts-dot.g{background:var(--ok)}.ts-dot.r{background:var(--bad)}.ts-dot.n{background:#9aa0ad}
.ts-bar{margin:0 0 10px}.ts-bl{display:flex;justify-content:space-between;gap:10px;margin-bottom:3px;font-size:14px}.ts-track{height:10px;background:#e7eaf3;border-radius:6px;overflow:hidden}.ts-track i{display:block;height:100%;background:var(--navy);border-radius:6px}
.ts-stack{display:flex;height:12px;background:#e7eaf3;border-radius:6px;overflow:hidden}.ts-stack i{display:block;height:100%}.ts-stack .g{background:var(--ok)}.ts-stack .r{background:var(--bad)}.ts-stack .n{background:#9aa0ad}
.ts-lb{display:flex;align-items:center;gap:10px;padding:7px 0;border-top:1px solid var(--line);flex-wrap:wrap}.ts-medal{width:28px;height:28px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;color:#fff;background:#999}.ts-medal.m1{background:#d4a017}.ts-medal.m2{background:#8a8f99}.ts-medal.m3{background:#b9722e}
.ts-rv{border-top:1px solid var(--line);padding:10px 0}.ts-ro{padding:7px 10px;border-radius:8px;border:1px solid var(--line);margin:4px 0;overflow-wrap:anywhere}.ts-ro.right{background:#e4f5ec;border-color:var(--ok);font-weight:700}.ts-ro.wrong{background:#fdeceb;border-color:var(--bad)}
.rc-foot{position:absolute;left:0;right:0;bottom:0;background:#166534;color:#fff;text-align:center;padding:12px;font-style:italic;font-size:15px}
#printArea{display:none}
@media print{
  body>*:not(#printArea){display:none!important}
  :root{padding:0!important}
  body{background:#fff!important;padding:0!important}
  #printArea{display:block}
  #printArea .af-doc{zoom:1!important;display:block}
  #printArea .af{width:210mm;height:296mm;border:0;margin:0;overflow:hidden;break-after:page;page-break-after:always}
  #printArea .af:last-child{break-after:auto;page-break-after:auto}
  #printArea .rcpt{zoom:1!important;border:0;width:210mm;height:296mm;min-height:0;margin:0;overflow:hidden}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  #printArea .tbl th{position:static}
}

.top-badge{background:var(--gold);color:#231a05;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:700;margin-left:6px;white-space:nowrap}

.crumbs{margin:0 0 10px;color:var(--muted)}.crumbs a{color:var(--navy);font-weight:600}
.folder{font-size:16px}
.picker{max-height:260px;overflow:auto;border:1px solid var(--line);border-radius:10px;background:#fff;padding:4px}.pk-row{display:flex;gap:10px;align-items:center;padding:6px;margin:0;color:var(--ink);border-bottom:1px solid var(--line)}.pk-row:last-child{border-bottom:0}.pk-row input{width:auto}
body.viewing{overflow:hidden}
.viewer{position:fixed;inset:0;z-index:50;background:#3b3f4a;display:flex;flex-direction:column;-webkit-user-select:none;user-select:none}
.viewer-top{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--navy);color:#fff}.viewer-top b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:45%}
.viewer-body{flex:1;overflow:auto;padding:8px;-webkit-overflow-scrolling:touch}
.viewer .pg{margin:0 auto 10px;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.4)}.viewer .pg canvas{display:block}
.viewer-msg{color:#fff;text-align:center;padding:40px 16px}.viewer-img{display:block;max-width:100%;margin:0 auto}
`;
  document.head.append(extraCss);
  const STDS = ['5', '6', '7', '8', '9', '10', 'MSCIT'];
  const staffStds = (list) => { const t = state.teacher; return state.profile && state.profile.role === 'teacher' && t && t.standards && t.standards.length ? list.filter((s) => t.standards.includes(s)) : list; };
  const EXAM_STDS = STDS.filter((s) => s !== 'MSCIT'); // MS-CIT: attendance and fees only, no exams or paper checking
  const stdLabel = (s) => (s === 'MSCIT' ? 'MS-CIT' : s === 'EXT' ? 'External students' : 'Std ' + s);
  const MEDIUMS = ['Marathi medium', 'Semi-English medium', 'English medium'];
  const RULES = ['Students must maintain discipline within the coaching premises.', 'Regular attendance is mandatory; leave must be informed in advance.', 'Any damage to institute property will be chargeable.', 'Students must complete assignments and tests as per schedule.', 'Use of mobile phones is strictly prohibited during class hours.', 'The coaching institute reserves the right to expel any student for misconduct.', 'Late payment of fees may result in additional charges'];
  const DECL = "I hereby declare that the information provided above is true and correct to the best of my knowledge. I agree to abide by the rules and regulations of the coaching institute, I hereby grant permission for my child's photograph to be used in class promotional materials, including posters, banners, and social media. I also agree to receive messages about my child's attendance, fees, results and class notices on WhatsApp on the mobile number given in this form.";
  const BATCH = (std) => (std === 'MSCIT' ? 'Morning 7:00 AM to 7:00 PM' : 'Evening 4:00 PM to 7:00 PM');

  // ---- tiny DOM helper (text is always set as text, never as HTML) ----
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v === false || v == null) continue;
      if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'value') el.value = v; else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  }
  const root = document.getElementById('app');
  const digits = (el, n) => el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(0, n); });
  const errText = (e) => (e && e.message ? e.message : 'Something went wrong. Please try again.');
  function field(label, input) { return h('div', {}, h('label', {}, label), input); }
  // a "Show password" tick box that reveals or hides the password boxes it is given
  function showToggle(...inputs) {
    const box = h('input', { type: 'checkbox', style: 'width:auto;margin-right:8px' });
    box.addEventListener('change', () => inputs.forEach((i) => { i.type = box.checked ? 'text' : 'password'; }));
    return h('label', { class: 'check', style: 'margin-top:8px;display:flex;align-items:center;color:var(--ink)' }, box, 'Show password');
  }

  const state = { profile: null, teacher: null, tab: 'home', loginTab: 'student' };

  // ---- shell ----
  const MENU_ICON = { admission: '📝', results: '🏆', material: '📰', pyq: '📕', books: '📄', pcheck: '✅', omr: '🟢', report: '📊', homework: '📚', timetable: '🗓️', lowatt: '⚠️', backup: '💾', wa: '💬', progress: '📈', pscore: '💯', videos: '🎬', tests: '📝', mission: '🎯', shop: '🛍️', notices: '📢', web: '🌐', teachers: '👩‍🏫', sdata: '📊', profile: '👤' };
  const MENU_BG = ['#2c3c8a,#1f2a5c', '#0f6a7a,#0b4b57', '#d9a74e,#b27d22', '#8a3b52,#5f2538', '#3a4fa3,#27357a', '#1b7a5a,#115c3a', '#a0561f,#7a3d12', '#5b3a8c,#40276b'];
  function menuGo(id) { state.tab = id; render(); window.scrollTo(0, 0); }
  function openDrawer() {
    const close = () => { ov.remove(); };
    const items = [['home', 'Home']].concat(state.more || []);
    const ov = h('div', { class: 'drawer-ov', onclick: (e) => { if (e.target === ov) close(); } },
      h('aside', { class: 'drawer' },
        h('div', { class: 'drawer-head' }, h('img', { src: 'logo.png', alt: '' }), h('div', {}, h('b', {}, 'SANSKRUTI CLASSES'), h('small', {}, state.profile ? state.profile.full_name : '')), h('button', { class: 'drawer-x', 'aria-label': 'Close menu', onclick: close }, '✕')),
        items.map(([id, l]) => h('button', { class: 'drawer-item' + (state.tab === id ? ' on' : ''), onclick: () => { close(); menuGo(id); } }, h('span', {}, id === 'home' ? '🏠' : (MENU_ICON[id] || '📄')), l)),
        h('button', { class: 'drawer-item', onclick: () => { close(); SB.signOut(); state.profile = null; state.tab = 'home'; loginScreen(); } }, h('span', {}, '🚪'), 'Log out')));
    document.body.appendChild(ov);
  }
  (function () {
    const st = document.createElement('style');
    st.textContent = '.menu-btn{background:none;border:0;color:#fff;font-size:26px;line-height:1;padding:4px 8px 4px 0;cursor:pointer}'
      + '.drawer-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:50}.drawer{position:absolute;left:0;top:0;bottom:0;width:80%;max-width:320px;background:#fff;overflow-y:auto;box-shadow:2px 0 14px rgba(0,0,0,.3)}'
      + '.drawer-head{display:flex;align-items:center;gap:10px;background:var(--navy);color:#fff;padding:14px}.drawer-head img{width:40px;height:40px;border-radius:50%;background:#fff;object-fit:cover}.drawer-head div{flex:1;min-width:0}.drawer-head small{display:block;color:#d8c08a;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
      + '.drawer-x{background:none;border:0;color:#fff;font-size:20px;cursor:pointer}'
      + '.drawer-item{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:#fff;border:0;border-bottom:1px solid var(--line);padding:15px 18px;font:inherit;font-size:16px;color:var(--ink);cursor:pointer}.drawer-item.on{background:var(--soft);font-weight:700;color:var(--navy)}.drawer-item span{width:26px;text-align:center;font-size:20px}'
      + '.tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 18px}.tile{position:relative;min-height:112px;border:0;border-radius:18px;color:#fff;text-align:left;padding:14px;font:inherit;font-size:17px;font-weight:700;cursor:pointer;overflow:hidden}.tile i{position:absolute;right:12px;bottom:8px;font-style:normal;font-size:38px}.tile span{display:block;max-width:62%}';
    document.head.appendChild(st);
  })();

  // ---- look of the app: royal navy and gold, soft cards, rounded header (Option B) ----
  (function () {
    const lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Lora:wght@500;600;700&family=Tiro+Devanagari+Marathi&display=swap'; document.head.appendChild(lk);
    const st = document.createElement('style');
    st.textContent = `:root{--bg:#eef0f7;--soft:#eef0f7;--line:#e3e6f0;--shadow:0 8px 22px rgba(31,42,92,.09)}
html,body{font-family:'DM Sans',system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif}
h2,h3,h4,.big{font-family:Lora,'Tiro Devanagari Marathi',Georgia,serif}
header.top{background:linear-gradient(160deg,#27357a,#1f2a5c);border-radius:0 0 22px 22px;padding:14px 16px;box-shadow:0 6px 18px rgba(31,42,92,.22)}
header.top small{color:#e6cf9b}
.card{border:1px solid rgba(31,42,92,.05);border-radius:16px;box-shadow:var(--shadow)}
.welcome{border-radius:20px;padding:16px;box-shadow:0 12px 30px rgba(31,42,92,.18)}.welcome small{color:var(--gold);font-weight:700;letter-spacing:.04em}
.btn{border-radius:12px}.btn.gold{box-shadow:0 4px 12px rgba(200,150,62,.35)}
.pick{border:1px solid rgba(31,42,92,.06);border-radius:14px;box-shadow:0 4px 14px rgba(31,42,92,.06);padding:12px 14px}
.tabs button{border-radius:12px;border-color:var(--line)}
input,select,textarea{border-radius:10px;border-color:#d5d9e8}
.msg{border-radius:12px}.scroll{border-radius:14px}
.tile{border-radius:20px!important;box-shadow:0 10px 22px rgba(31,42,92,.2)}
.drawer-head,.viewer-top{background:linear-gradient(160deg,#27357a,#1f2a5c)}
@media(max-width:899px){
 nav.bar{border:0;border-radius:22px 22px 0 0;box-shadow:0 -6px 20px rgba(31,42,92,.1)}
 nav.bar button.on{border-top:0;margin-top:0;position:relative}
 nav.bar button.on:after{content:'';display:block;width:20px;height:3px;background:var(--gold);border-radius:3px;margin:4px auto 0}
 body.home-tab header.top{position:relative;z-index:0;padding-bottom:62px}
 body.home-tab main{padding-top:0}
 body.home-tab main .welcome{position:relative;z-index:1;margin-top:-48px}
}`;
    document.head.appendChild(st);
  })();
  function shell(content, navItems) {
    document.body.classList.toggle('home-tab', state.tab === 'home' && !!navItems);
    root.replaceChildren(...[
      h('header', { class: 'top' }, navItems ? h('button', { class: 'menu-btn', 'aria-label': 'Menu', onclick: openDrawer }, '☰') : null, h('img', { src: 'logo.png', alt: '' }), h('div', {}, h('b', {}, 'SANSKRUTI CLASSES'), h('small', {}, 'Somthane  |  Moto to Give Best Education'))),
      navItems ? h('nav', { class: 'bar' }, navItems.map(([id, label, on]) => h('button', { class: (on === undefined ? state.tab === id : on) ? 'on' : '', onclick: () => { state.tab = id; render(); } }, label))) : null,
      h('main', {}, content)
    ].filter(Boolean));
  }

  // ---- login ----
  function loginScreen(note) {
    const msg = h('div', {});
    if (note) msg.append(h('div', { class: 'msg info' }, note));
    const std = h('select', { id: 'l_std' }, STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const roll = h('input', { id: 'l_roll', placeholder: 'e.g. B01, G01, M01', autocapitalize: 'characters', autocomplete: 'off' });
    const mobile = h('input', { id: 'l_mobile', inputmode: 'numeric', placeholder: '10 digit mobile number', autocomplete: 'tel' });
    const pass = h('input', { id: 'l_pass', type: 'password', autocomplete: 'current-password' });
    digits(mobile, 10);
    const go = h('button', { class: 'btn', style: 'width:100%;margin-top:14px' }, 'Login');
    const isStudent = state.loginTab === 'student';
    go.addEventListener('click', async () => {
      msg.replaceChildren();
      if (!/^[0-9]{10}$/.test(mobile.value)) return msg.append(h('div', { class: 'msg err' }, 'Mobile number must be exactly 10 digits.'));
      if (!pass.value) return msg.append(h('div', { class: 'msg err' }, 'Please enter your password.'));
      if (isStudent && !roll.value.trim()) return msg.append(h('div', { class: 'msg err' }, 'Please enter your roll number.'));
      go.disabled = true; go.textContent = 'Please wait...';
      try {
        const email = isStudent ? await SB.rpc('resolve_login', { p_mobile: mobile.value, p_std: std.value, p_roll: roll.value.trim() }) : await SB.rpc('resolve_staff_login', { p_mobile: mobile.value });
        if (!email) throw new Error('No account found for these details. Please check them.');
        await SB.signIn(email, pass.value);
        await boot();
      } catch (e) {
        go.disabled = false; go.textContent = 'Login';
        msg.append(h('div', { class: 'msg err' }, /invalid login|credentials/i.test(errText(e)) ? 'Wrong password. If you forgot it, ask Sanskruti Classes to reset it.' : errText(e)));
      }
    });
    shell(h('div', { class: 'login' },
      h('div', { class: 'brand' }, h('img', { src: 'logo.png', alt: '' }), h('h1', {}, 'SANSKRUTI CLASSES'), h('p', {}, 'Moto to Give Best Education')),
      h('div', { class: 'card' },
        h('div', { class: 'tabs' }, h('button', { class: isStudent ? 'on' : '', onclick: () => { state.loginTab = 'student'; loginScreen(); } }, 'Student / Parent'), h('button', { class: isStudent ? '' : 'on', onclick: () => { state.loginTab = 'staff'; loginScreen(); } }, 'Teacher / Director')),
        isStudent ? [field('Class', std), field('Roll number', roll)] : null,
        field('Mobile number', mobile), field('Password', pass), showToggle(pass), msg, go,
        isStudent ? h('p', { style: 'font-size:12px;color:var(--muted);margin:12px 0 0' }, 'First time? Your password is your first name (small letters) followed by your date of birth as ddmmyyyy, for example rohan15052012. You will be asked to change it. Forgot it? Ask Sanskruti Classes to reset it.') : null)));
  }

  // ---- first login: set a new password ----
  function changePasswordScreen(forced) {
    const a = h('input', { id: 'np1', type: 'password', autocomplete: 'new-password' }), b = h('input', { id: 'np2', type: 'password', autocomplete: 'new-password' });
    const msg = h('div', {}), btn = h('button', { class: 'btn' }, 'Save new password');
    btn.addEventListener('click', async () => {
      msg.replaceChildren();
      if (a.value.length < 8) return msg.append(h('div', { class: 'msg err' }, 'The password needs at least 8 characters.'));
      if (a.value !== b.value) return msg.append(h('div', { class: 'msg err' }, 'The two passwords do not match.'));
      btn.disabled = true;
      try { await SB.changePassword(a.value); await SB.rpc('mark_password_changed'); if (state.profile) state.profile.must_change_password = false; msg.append(h('div', { class: 'msg ok' }, 'Password changed.')); if (forced) await boot(); }
      catch (e) { btn.disabled = false; msg.append(h('div', { class: 'msg err' }, errText(e))); }
    });
    return h('div', { class: 'card', style: 'max-width:430px;margin:0 auto' }, h('h2', {}, forced ? 'Set your own password' : 'Change password'),
      forced ? h('div', { class: 'msg info' }, 'For safety, please choose a new password before you continue.') : null,
      field('New password (8 or more characters)', a), field('Type it again', b), showToggle(a, b), msg, h('div', { style: 'margin-top:12px' }, btn));
  }

  // ---- admission form (Director) ----
  function admissionScreen() {
    const today = new Date().toISOString().slice(0, 10);
    const f = {
      full_name: h('input', { id: 'a_name', autocomplete: 'off' }), dob: h('input', { id: 'a_dob', type: 'date', max: today }),
      gender: h('select', { id: 'a_gender' }, h('option', { value: '' }, 'Select'), h('option', { value: 'M' }, 'Boy'), h('option', { value: 'F' }, 'Girl')),
      standard: h('select', { id: 'a_std' }, h('option', { value: '' }, 'Select'), STDS.map((s) => h('option', { value: s }, stdLabel(s)))),
      medium: h('select', { id: 'a_medium' }, h('option', { value: '' }, 'Select'), MEDIUMS.map((m) => h('option', { value: m }, m))),
      school: h('input', { id: 'a_school' }), prev_percentage: h('input', { id: 'a_prev', placeholder: 'e.g. 82% or A grade' }),
      subjects: h('input', { id: 'a_subjects', placeholder: 'e.g. Science, Maths, English' }),
      batch_timing: h('input', { id: 'a_batch', placeholder: 'Evening 4:00 PM to 7:00 PM' }),
      mobile: h('input', { id: 'a_mobile', inputmode: 'numeric', placeholder: '10 digits' }), email: h('input', { id: 'a_email', type: 'email' }),
      address: h('textarea', { id: 'a_address', rows: '2' }),
      parent_name: h('input', { id: 'a_pname' }), parent_relation: h('input', { id: 'a_prel', placeholder: 'Father, Mother, Guardian' }),
      parent_mobile: h('input', { id: 'a_pmobile', inputmode: 'numeric', placeholder: '10 digits' }), parent_alt_mobile: h('input', { id: 'a_palt', inputmode: 'numeric', placeholder: '10 digits (optional)' }),
      admission_date: h('input', { id: 'a_date', type: 'date', value: today }),
      aadhaar: C.AADHAAR_ENABLED ? h('input', { id: 'a_aadhaar', inputmode: 'numeric', placeholder: '12 digits (optional)' }) : null
    };
    ['mobile', 'parent_mobile', 'parent_alt_mobile'].forEach((k) => digits(f[k], 10)); if (f.aadhaar) digits(f.aadhaar, 12);
    f.standard.addEventListener('change', () => { f.batch_timing.value = f.standard.value ? BATCH(f.standard.value) : ''; });
    const consent = h('input', { id: 'a_consent', type: 'checkbox' }), msg = h('div', {}), out = h('div', {});
    const save = h('button', { class: 'btn gold', style: 'margin-top:6px' }, 'Save admission');
    save.addEventListener('click', async () => {
      msg.replaceChildren();
      const need = [['full_name', "student's name"], ['dob', 'date of birth'], ['gender', 'gender'], ['standard', 'class'], ['mobile', 'mobile number']].find(([k]) => !f[k].value.trim());
      if (need) return msg.append(h('div', { class: 'msg err' }, 'Please fill the ' + need[1] + '.'));
      if (f.standard.value !== 'MSCIT' && !f.medium.value) return msg.append(h('div', { class: 'msg err' }, 'Please choose the medium (Marathi, Semi-English or English).'));
      if (!/^[0-9]{10}$/.test(f.mobile.value)) return msg.append(h('div', { class: 'msg err' }, 'The mobile number must be exactly 10 digits.'));
      for (const k of ['parent_mobile', 'parent_alt_mobile']) if (f[k].value && !/^[0-9]{10}$/.test(f[k].value)) return msg.append(h('div', { class: 'msg err' }, 'The parent mobile number must be exactly 10 digits.'));
      if (f.aadhaar && f.aadhaar.value && f.aadhaar.value.length !== 12) return msg.append(h('div', { class: 'msg err' }, 'Aadhaar must be 12 digits, or leave it empty.'));
      if (!consent.checked) return msg.append(h('div', { class: 'msg err' }, 'The parent / guardian must agree to the declaration.'));
      const s = { academic_year: await currentYear(), consent: true };
      for (const k in f) if (f[k] && f[k].value !== '' && f[k].value != null) s[k] = typeof f[k].value === 'string' ? f[k].value.trim() : f[k].value;
      const snap = { date: f.admission_date.value ? fmtDay(f.admission_date.value) : '', name: f.full_name.value.trim(), dob: fmtDay(f.dob.value), gender: f.gender.value === 'F' ? 'Female' : 'Male', address: f.address.value.trim(), mobile: f.mobile.value, email: f.email.value.trim(),
        school: f.school.value.trim(), prev: f.prev_percentage.value.trim(), pname: f.parent_name.value.trim(), pmobile: f.parent_mobile.value, prel: f.parent_relation.value.trim(), palt: f.parent_alt_mobile.value,
        std: stdLabel(f.standard.value), medium: f.standard.value === 'MSCIT' ? '' : f.medium.value, subjects: f.standard.value === 'MSCIT' ? 'MS-CIT' : f.subjects.value.trim(), batch: f.batch_timing.value.trim() };
      save.disabled = true; save.textContent = 'Saving...';
      try {
        const r = await SB.action({ action: 'admit', student: s });
        out.replaceChildren(h('div', { class: 'card', style: 'border:2px solid var(--ok)' }, h('h3', {}, 'Admission saved'),
          h('p', { class: 'big' }, r.student.roll_no), h('p', {}, r.student.full_name + ', ' + stdLabel(r.student.standard)),
          h('div', { class: 'msg info' }, 'Login: Class + Roll number + mobile number. First password: first name (small letters) + date of birth as ddmmyyyy.'),
          h('button', { class: 'btn', style: 'margin-top:8px', onclick: () => openAdmissionForm(Object.assign({}, snap, { roll: r.student.roll_no })) }, 'Download admission form (PDF)')));
        msg.replaceChildren(); save.textContent = 'Save admission'; save.disabled = false; window.scrollTo(0, 0);
        for (const k in f) if (f[k] && !['admission_date'].includes(k)) f[k].value = ''; consent.checked = false;
      } catch (e) { save.disabled = false; save.textContent = 'Save admission'; msg.append(h('div', { class: 'msg err' }, errText(e))); }
    });
    return h('div', {}, h('h2', {}, 'New admission'), out,
      h('div', { class: 'card' }, h('h3', {}, 'Student'), h('div', { class: 'grid' },
        field("Student's full name", f.full_name), field('Date of birth', f.dob), field('Gender', f.gender), field('Class', f.standard), field('Medium', f.medium),
        field('School name', f.school), field('Previous class percentage / grade', f.prev_percentage), field('Subjects enrolling for', f.subjects), field('Preferred batch timing', f.batch_timing),
        field('Student contact number', f.mobile), field('Email (optional)', f.email), field('Admission date', f.admission_date)),
        field('Address', f.address), f.aadhaar ? field('Aadhaar number (optional)', f.aadhaar) : null),
      h('div', { class: 'card' }, h('h3', {}, 'Parent / guardian'), h('div', { class: 'grid' },
        field('Name', f.parent_name), field('Relationship', f.parent_relation), field('Contact number', f.parent_mobile), field('Alternate contact number', f.parent_alt_mobile))),
      h('div', { class: 'card rules' }, h('h3', { style: 'text-align:center' }, 'Rules and Regulations'), h('ol', {}, RULES.map((r) => h('li', {}, r)))),
      h('div', { class: 'card' }, h('h3', {}, 'Declaration'), h('p', {}, DECL), h('label', { class: 'check' }, consent, 'The parent / guardian agrees to the declaration above.'), msg, save));
  }

  // ---- admission form PDF (same layout as the paper form, without the photo box) ----
  function admissionFormNode(d) {
    const row = (l, v) => h('div', { class: 'af-row' }, h('span', { class: 'l' }, l + ' :'), h('span', { class: 'v' }, v || ''));
    const head = () => [
      h('div', { class: 'af-head' }, h('img', { src: 'logo.png', alt: '' }), h('div', { class: 'af-title' }, h('b', {}, 'SANSKRUTI CLASSES'), h('span', {}, 'Moto to Give Best Education...'))),
      h('div', { class: 'af-rule' }),
      h('div', { class: 'af-addr' }, h('span', { class: 'af-pin' }), 'At.Post Somthane,  Tal. Sinnar, Dist. Nashik - 422103'),
      h('div', { class: 'af-bar' }, 'Contact : Mr. Rushi Kadam Sir   9623215466 / 9579401530')];
    const p1 = h('div', { class: 'af' }, h('div', { class: 'af-frame' }, ...head(),
      h('div', { style: 'text-align:center;margin-top:12px' }, h('span', { class: 'af-pill' }, 'ADMISSION FORM'), h('span', { class: 'af-date' }, 'Date : ' + (d.date || ''))),
      h('div', { class: 'af-sec' }, 'STUDENT INFORMATION'),
      row('Full Name', d.name), row('Date of Birth', d.dob), row('Gender', d.gender), row('Address', d.address), row('Contact Number', d.mobile), row('Email ID', d.email), row('School Name', d.school), row('Previous Class Percentage/Grades', d.prev),
      h('div', { class: 'af-sec' }, 'PARENT / GUARDIAN INFORMATION'),
      row('Name', d.pname), row('Contact Number', d.pmobile), row('Relationship with Student', d.prel), row('Alternate Contact Number', d.palt)));
    const p2 = h('div', { class: 'af' }, h('div', { class: 'af-frame' },
      h('div', { class: 'af-sec', style: 'margin-top:30px' }, 'COURSE DETAILS'),
      row('Standard', d.std), row('Medium', d.medium), row('Subjects Enrolling For', d.subjects), row('Preferred Batch Timing', d.batch), row('Roll Number', d.roll),
      h('div', { class: 'af-rules' }, h('h4', {}, 'Rules and Regulations'), RULES.map((r, i) => h('p', {}, (i + 1) + '. ' + r))),
      h('div', { class: 'af-div' }),
      h('div', { class: 'af-decl' }, h('b', {}, 'Declaration:'),
        h('p', {}, 'I ', h('span', { class: 'nm' }, d.pname || ''), ' hereby declare that the information provided above is true and correct to the best of my knowledge. I agree to abide by the rules and regulations of the coaching institute, I hereby grant permission for my child\'s photograph to be used in class promotional materials, including posters, banners, and social media. I also agree to receive messages about my child\'s attendance, fees, results and class notices on WhatsApp on the mobile number given in this form.'),
        h('div', { class: 'af-sig' }, 'Signature of Student : ………………………………'),
        h('div', { class: 'af-sig' }, 'Signature of Parent/Guardian: …………………………..')),
      h('div', { class: 'af-thanks' }, 'Thank', h('br'), 'you!')));
    return h('div', { class: 'af-doc' }, p1, p2);
  }
  function admissionFormData(s, k) {
    k = k || {};
    return { date: s.admission_date ? fmtDay(s.admission_date) : '', name: s.full_name, dob: s.dob ? fmtDay(s.dob) : '', gender: s.gender === 'F' ? 'Female' : s.gender === 'M' ? 'Male' : '', address: k.address,
      mobile: k.mobile, email: k.email, school: s.school, prev: s.prev_percentage, pname: k.parent_name, pmobile: k.parent_mobile, prel: k.parent_relation, palt: k.parent_alt_mobile,
      std: stdLabel(s.standard), medium: s.standard === 'MSCIT' ? '' : s.medium, subjects: s.standard === 'MSCIT' ? 'MS-CIT' : s.subjects, batch: s.batch_timing, roll: s.roll_no };
  }
  function openAdmissionForm(d) {
    const main = document.querySelector('main'); if (!main) return;
    const node = admissionFormNode(d), wrap = h('div', { class: 'rc-wrap' }, node);
    const fit = () => { const w = Math.min(window.innerWidth, 1100) - 24; node.style.zoom = String(Math.min(1, w / 794)); };
    main.replaceChildren(h('div', { class: 'row', style: 'margin-bottom:10px' },
      h('button', { class: 'btn line', onclick: () => { window.removeEventListener('resize', fit); render(); } }, 'Back'),
      h('button', { class: 'btn', onclick: () => printNode(node, false) }, 'Download / Print admission form')),
      h('p', { style: 'color:var(--muted);margin:0 0 8px' }, 'In the print window, choose "Save as PDF" as the printer to download it. The form has 2 pages and no photo.'), wrap);
    fit(); window.addEventListener('resize', fit); window.scrollTo(0, 0);
  }

  // ---- students list (Director) ----
  function studentsScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading students...'));
    const q = h('input', { id: 's_q', placeholder: 'Search by name, roll number or mobile' });
    const std = h('select', { id: 's_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    let rows = [], confirming = null, resetting = null, notice = null;
    function draw() {
      const t = q.value.trim().toLowerCase(), cs = std.value;
      const list = rows.filter((r) => (!cs || r.standard === cs) && (!t || [r.full_name, r.roll_no, (r.student_contacts || {}).mobile || ''].join(' ').toLowerCase().includes(t)));
      box.replaceChildren(...(notice ? [h('div', { class: 'msg ' + (notice.ok ? 'ok' : 'err') }, notice.text)] : []), h('p', { style: 'color:var(--muted);margin:6px 0' }, list.length + ' students'),
        h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Roll', 'Name', 'Class', 'Mobile', 'Status', 'Form', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, list.map((r) => h('tr', {}, h('td', {}, r.roll_no), h('td', {}, r.full_name), h('td', {}, stdLabel(r.standard)), h('td', {}, (r.student_contacts || {}).mobile || ''),
            h('td', {}, h('span', { class: 'pill' + (r.status === 'active' ? '' : ' bad') }, r.status)),
            h('td', {}, h('button', { class: 'btn line', onclick: async () => { try { const x = await SB.select('students?select=*,student_contacts(*)&id=eq.' + r.id); const st = x && x[0]; if (!st) throw new Error('Student not found.'); openAdmissionForm(admissionFormData(st, st.student_contacts)); } catch (e) { notice = { ok: false, text: errText(e) }; draw(); } } }, 'Form')),
            h('td', {}, r.status === 'active' ? (confirming === r.id
              ? h('span', { class: 'row' }, h('button', { class: 'btn red', onclick: async () => { try { await SB.rpc('cancel_admission', { p_student: r.id }); r.status = 'cancelled'; confirming = null; draw(); } catch (e) { alert(errText(e)); } } }, 'Yes, cancel'), h('button', { class: 'btn line', onclick: () => { confirming = null; draw(); } }, 'No'))
              : resetting === r.id
              ? h('span', { class: 'row' }, h('button', { class: 'btn gold', onclick: async () => { try { await SB.action({ action: 'reset_password', student_id: r.id }); resetting = null; notice = { ok: true, text: 'Password reset for ' + r.full_name + ' (' + r.roll_no + '). New password: first name in small letters + date of birth as ddmmyyyy. He or she must set a new password at the next login.' }; draw(); } catch (e) { resetting = null; notice = { ok: false, text: errText(e) }; draw(); } } }, 'Yes, reset'), h('button', { class: 'btn line', onclick: () => { resetting = null; draw(); } }, 'No'))
              : h('span', { class: 'row' }, h('button', { class: 'btn line', onclick: () => { resetting = r.id; confirming = null; notice = null; draw(); } }, 'Reset password'), h('button', { class: 'btn line', onclick: () => { confirming = r.id; resetting = null; notice = null; draw(); } }, 'Cancel admission'))) : null)))))));
    }
    q.addEventListener('input', draw); std.addEventListener('change', draw);
    SB.select('students?select=id,roll_no,full_name,standard,status,student_contacts(mobile)&order=standard.asc,roll_no.asc').then((d) => { rows = d || []; draw(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'Students'), h('div', { class: 'row', style: 'margin-bottom:8px' }, h('div', { style: 'flex:2;min-width:200px' }, q), h('div', { style: 'flex:1;min-width:140px' }, std)), box);
  }


  // ---- attendance ----
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const todayIso = () => iso(new Date());
  const fmtDay = (s) => { const [y, m, d] = s.split('-'); return d + '-' + m + '-' + y; };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Director and teachers: mark Present / Absent for one class on one day
  function attendanceScreen() {
    const p = state.profile, isDir = p.role === 'director';
    const allowed = isDir || !state.teacher || !state.teacher.standards || !state.teacher.standards.length ? STDS : STDS.filter((s) => state.teacher.standards.includes(s));
    const std = h('select', { id: 'at_std' }, h('option', { value: '' }, 'Select class'), allowed.map((s) => h('option', { value: s }, stdLabel(s))));
    const day = h('input', { id: 'at_day', type: 'date', value: todayIso(), max: todayIso() });
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Select a class to mark attendance.'));
    let students = [], marks = {}, holiday = null, hadSaved = false, busy = false, saved = {};
    const absBox = h('div', {}), instBox = h('div', {});
    const WEEKDAYS = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
    const dayName = (iso) => WEEKDAYS[new Date(iso + 'T00:00:00').getDay()];
    const clsMr = (s) => (s === 'MSCIT' ? 'MS-CIT' : 'इयत्ता ' + s);

    function note(kind, text) { return h('div', { class: 'msg ' + kind, style: 'margin-top:10px' }, text); }
    function count() { let pr = 0, ab = 0; students.forEach((s) => (marks[s.id] === 'A' ? ab++ : pr++)); return [pr, ab]; }

    function draw(msgEl) {
      if (!std.value) return box.replaceChildren(h('div', { class: 'msg info' }, 'Select a class to mark attendance.'));
      const parts = [];
      if (holiday) {
        parts.push(h('div', { class: 'msg info' }, 'Holiday on ' + fmtDay(day.value) + (holiday.note ? ': ' + holiday.note : '') + '. Attendance is not taken on a holiday.'));
        if (isDir) parts.push(h('button', { class: 'btn line', onclick: removeHoliday }, 'Remove holiday'));
        return box.replaceChildren(...parts, ...(msgEl ? [msgEl] : []));
      }
      if (!students.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No students in ' + stdLabel(std.value) + ' yet.'));
      const [pr, ab] = count();
      parts.push(h('div', { class: 'row', style: 'justify-content:space-between;align-items:center;margin:6px 0' },
        h('div', {}, h('b', {}, students.length + ' students'), '  ', h('span', { class: 'pill' }, 'Present ' + pr), ' ', h('span', { class: 'pill bad' }, 'Absent ' + ab)),
        h('button', { class: 'btn line', onclick: () => { students.forEach((s) => { marks[s.id] = 'P'; }); draw(); } }, 'All present')));
      if (!hadSaved) parts.push(h('div', { class: 'msg info', style: 'margin:6px 0' }, 'Not saved yet for this day. Everyone starts as Present. Tap Absent for those who did not come, then Save.'));
      parts.push(h('div', { class: 'card', style: 'padding:4px 10px' }, students.map((s) => h('div', { class: 'att-row' },
        h('span', { class: 'att-roll' }, s.roll_no), h('span', { class: 'att-name' }, s.full_name),
        h('span', { class: 'seg' },
          h('button', { class: 'seg-p' + (marks[s.id] !== 'A' ? ' on' : ''), onclick: () => { marks[s.id] = 'P'; draw(); } }, 'P'),
          h('button', { class: 'seg-a' + (marks[s.id] === 'A' ? ' on' : ''), onclick: () => { marks[s.id] = 'A'; draw(); } }, 'A'))))));
      parts.push(h('button', { class: 'btn gold', id: 'at_save', disabled: busy, onclick: save }, 'Save attendance'));
      parts.push(absBox);
      if (isDir) parts.push(h('div', { style: 'margin-top:14px' }, h('button', { class: 'btn line', onclick: askHoliday }, 'Mark this day as a holiday')));
      box.replaceChildren(...parts, ...(msgEl ? [msgEl] : []));
    }

    async function load() {
      if (!std.value) return draw();
      if (!day.value) return box.replaceChildren(note('err', 'Please choose a date.'));
      if (day.value > todayIso()) return box.replaceChildren(note('err', 'You cannot mark attendance for a future date.'));
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const [st, at, ho] = await Promise.all([
          SB.select('students?select=id,roll_no,full_name,gender&status=eq.active&standard=eq.' + encodeURIComponent(std.value) + '&order=roll_no.asc'),
          SB.select('attendance?select=student_id,status&day=eq.' + day.value),
          SB.select('holidays?select=day,note&day=eq.' + day.value)]);
        students = st || []; marks = {}; hadSaved = false; holiday = (ho && ho[0]) || null;
        const ids = new Set(students.map((s) => s.id));
        (at || []).forEach((r) => { if (ids.has(r.student_id)) { marks[r.student_id] = r.status; hadSaved = true; } });
        students.forEach((s) => { if (!marks[s.id]) marks[s.id] = 'P'; });
        saved = Object.assign({}, marks); draw(); loadAbsent();
      } catch (e) { box.replaceChildren(note('err', errText(e))); }
    }
    async function save() {
      busy = true; draw();
      try {
        await SB.upsert('attendance', students.map((s) => ({ student_id: s.id, day: day.value, status: marks[s.id] === 'A' ? 'A' : 'P', marked_by: SB.userId })), 'student_id,day');
        hadSaved = true; busy = false; const [pr, ab] = count();
        saved = Object.assign({}, marks); draw(note('ok', 'Saved for ' + fmtDay(day.value) + ': ' + pr + ' present, ' + ab + ' absent.')); loadAbsent();
      } catch (e) { busy = false; draw(note('err', errText(e))); }
    }
    function askHoliday() {
      const why = h('input', { id: 'at_why', placeholder: 'Reason (optional), e.g. Diwali' });
      box.append(h('div', { class: 'card', style: 'margin-top:12px' }, h('h3', {}, 'Mark ' + fmtDay(day.value) + ' as a holiday'),
        h('p', { style: 'color:var(--muted);margin:0 0 8px' }, 'Attendance already saved for this day, for all classes, will be deleted.'), why,
        h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn red', onclick: async () => {
          try { await SB.remove('attendance?day=eq.' + day.value); await SB.upsert('holidays', [{ day: day.value, note: why.value.trim() || null }], 'day'); load(); } catch (e) { alert(errText(e)); } } }, 'Yes, mark holiday'),
          h('button', { class: 'btn line', onclick: () => draw() }, 'Cancel'))));
    }
    // the absent students of the saved day, each with a ready Marathi WhatsApp message for the parent
    async function loadAbsent() {
      absBox.replaceChildren();
      const ab = students.filter((s) => saved[s.id] === 'A');
      if (!hadSaved || holiday || !ab.length) return;
      absBox.replaceChildren(h('div', { class: 'msg info', style: 'margin-top:12px' }, 'Loading parents...'));
      let cs = []; try { cs = (await SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name&student_id=in.(' + ab.map((s) => s.id).join(',') + ')')) || []; } catch (e) { cs = []; }
      const cm = {}; cs.forEach((c) => { cm[c.student_id] = c; });
      const mine = std.value, sendBox = h('div', {});
      const absMsgs = () => ab.map((s) => { const c = cm[s.id], n = c && (c.parent_mobile || c.mobile); return n ? { student_id: s.id, kind: 'absent', template: 'absent_alert', to: n, label: s.full_name, vars: [s.full_name, fmtDay(day.value)], ref: 'absent:' + s.id + ':' + day.value } : null; }).filter(Boolean);
      const link = (s) => {
        const c = cm[s.id]; const n = c && (c.parent_mobile || c.mobile); if (!n) return null;
        const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', आपला पाल्य ' + s.full_name + ' (' + clsMr(mine) + ') दिनांक ' + fmtDay(day.value) + ' (' + dayName(day.value) + ') रोजी क्लासला ' + (s.gender === 'F' ? 'उपस्थित नव्हती' : 'उपस्थित नव्हता') + '. कृपया कारण कळवावे. - संस्कृती क्लासेस, सोमठाणे';
        return h('a', { class: 'btn line', href: 'https://wa.me/91' + n + '?text=' + encodeURIComponent(t), target: '_blank', rel: 'noopener', style: 'text-decoration:none;padding:6px 10px' }, 'Send to parent');
      };
      absBox.replaceChildren(h('div', { class: 'card', style: 'margin-top:12px' }, h('h3', {}, 'Absent on ' + fmtDay(day.value) + ': ' + ab.length),
        h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, cs.length ? 'Each button opens WhatsApp with a ready Marathi message for the parent. You only press Send.' : 'The parent numbers are not available to you.'),
        isDir && cs.length ? h('div', { class: 'row', style: 'margin:0 0 8px;flex-wrap:wrap' }, h('button', { class: 'btn gold', id: 'at_waall', onclick: () => { const ms = absMsgs(); waBlast({ box: sendBox, msgs: ms, noMobile: ab.length - ms.length, what: 'Absent alert' }); } }, 'Send to all absent parents on WhatsApp (' + ab.length + ')'), h('small', { style: 'color:var(--muted)' }, 'Each parent gets it once for this date.')) : null, sendBox,
        ab.map((s) => h('div', { class: 'att-row' }, h('span', { class: 'att-roll' }, s.roll_no), h('span', { class: 'att-name' }, s.full_name), link(s)))));
    }
    // Director: one message with every absent student of the whole institute for the chosen date
    function resetInst() {
      instBox.replaceChildren(h('div', { style: 'margin-top:14px' }, h('button', { class: 'btn line', id: 'at_inst', onclick: instList }, 'Class-wise attendance of the whole institute for this date')));
    }
    async function instList() {
      if (!day.value) return instBox.replaceChildren(note('err', 'Please choose a date.'));
      instBox.replaceChildren(h('div', { class: 'msg info', style: 'margin-top:14px' }, 'Loading...'));
      try {
        const [rows, ho, st] = await Promise.all([SB.select('attendance?select=student_id,status,students(roll_no,full_name,standard)&day=eq.' + day.value), SB.select('holidays?select=note&day=eq.' + day.value), SB.select('settings?select=value&key=eq.director_mobile')]);
        const num = String((st && st[0] && st[0].value) || '9623215466').replace(/\D/g, '').slice(-10);
        const head = 'संस्कृती क्लासेस, सोमठाणे\nवर्गवार हजेरी\nदिनांक: ' + fmtDay(day.value) + ' (' + dayName(day.value) + ')\n';
        let text;
        if (ho && ho[0]) text = head + '\nया दिवशी सुट्टी होती' + (ho[0].note ? ': ' + ho[0].note : '') + '.';
        else if (!rows || !rows.length) text = null;
        else {
          const abs = rows.filter((r) => r.status === 'A' && r.students), by = {}, tot = {};
          rows.forEach((r) => { if (r.students) { const k = r.students.standard; tot[k] = tot[k] || { P: 0, A: 0 }; tot[k][r.status === 'A' ? 'A' : 'P']++; } });
          abs.forEach((r) => { (by[r.students.standard] = by[r.students.standard] || []).push(r.students); });
          const lines = STDS.filter((s) => tot[s]).map((s) => clsMr(s) + ': उपस्थित ' + tot[s].P + ', गैरहजर ' + tot[s].A + ' (एकूण ' + (tot[s].P + tot[s].A) + ')' + (by[s] ? '\n' + by[s].sort((x, y) => String(x.roll_no).localeCompare(String(y.roll_no), undefined, { numeric: true })).map((x) => '  ' + x.roll_no + ' ' + x.full_name).join('\n') : ''));
          const notTaken = STDS.filter((s) => !tot[s]).map((s) => clsMr(s));
          const P = Object.values(tot).reduce((a, x) => a + x.P, 0);
          text = head + '\n' + lines.join('\n\n') + '\n\nएकूण उपस्थित: ' + P + '\nएकूण गैरहजर: ' + abs.length + (notTaken.length ? '\nहजेरी घेतली नाही: ' + notTaken.join(', ') : '');
        }
        if (!text) return instBox.replaceChildren(h('div', { class: 'msg info', style: 'margin-top:14px' }, 'No attendance has been saved for ' + fmtDay(day.value) + ' yet.'));
        const copied = h('span', { style: 'color:var(--muted);margin-left:8px' }), sendBox = h('div', {});
        const absAll = (!(ho && ho[0]) && rows) ? rows.filter((r) => r.status === 'A' && r.students) : [];
        let allBtn = null;
        if (isDir && absAll.length) {
          let cm = null;
          allBtn = h('button', { class: 'btn gold', id: 'at_waall_inst', onclick: async () => {
            try {
              if (!cm) { cm = {}; ((await SB.select('student_contacts?select=student_id,mobile,parent_mobile')) || []).forEach((c) => { cm[c.student_id] = c; }); }
              const ms = absAll.map((r) => { const c = cm[r.student_id], n = c && (c.parent_mobile || c.mobile); return n ? { student_id: r.student_id, kind: 'absent', template: 'absent_alert', to: n, label: r.students.full_name, vars: [r.students.full_name, fmtDay(day.value)], ref: 'absent:' + r.student_id + ':' + day.value } : null; }).filter(Boolean);
              waBlast({ box: sendBox, msgs: ms, noMobile: absAll.length - ms.length, what: 'Absent alert' });
            } catch (e) { sendBox.replaceChildren(note('err', errText(e))); }
          } }, 'Send to all absent parents on WhatsApp (' + absAll.length + ')');
        }
        instBox.replaceChildren(h('div', { class: 'card', style: 'margin-top:14px' }, h('h3', {}, 'Whole institute, ' + fmtDay(day.value)),
          h('pre', { style: 'white-space:pre-wrap;font-family:inherit;margin:0 0 10px;background:var(--bg);padding:10px;border-radius:8px' }, text),
          allBtn ? h('div', { class: 'row', style: 'margin-bottom:8px' }, allBtn) : null, sendBox,
          h('div', { class: 'row' }, h('a', { class: 'btn gold', href: 'https://wa.me/91' + num + '?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Send to my WhatsApp'),
            h('button', { class: 'btn line', onclick: async () => { try { await navigator.clipboard.writeText(text); copied.textContent = 'Copied.'; } catch (e) { copied.textContent = 'Please select the text and copy it.'; } } }, 'Copy text'), copied)));
      } catch (e) { instBox.replaceChildren(note('err', errText(e))); }
    }
    async function removeHoliday() { try { await SB.remove('holidays?day=eq.' + day.value); load(); } catch (e) { alert(errText(e)); } }

    std.addEventListener('change', load); day.addEventListener('change', () => { load(); resetInst(); }); if (isDir) resetInst();
    return h('div', {}, h('h2', {}, 'Attendance'), h('div', { class: 'row', style: 'margin-bottom:8px' }, h('div', { style: 'flex:1;min-width:150px' }, std), h('div', { style: 'flex:1;min-width:150px' }, day)), box, instBox);
  }

  // Student: own attendance, month by month
  function myAttendanceScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    let att = {}, hol = {}, view = new Date(); view.setDate(1);
    function draw() {
      const y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
      let P = 0, A = 0, allP = 0, allA = 0;
      Object.keys(att).forEach((d) => { if (att[d] === 'P') allP++; else allA++; });
      for (let d = 1; d <= days; d++) { const k = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); if (att[k] === 'P') P++; else if (att[k] === 'A') A++; }
      const cells = []; for (let i = 0; i < first.getDay(); i++) cells.push(h('div', { class: 'cal-c' }));
      for (let d = 1; d <= days; d++) {
        const k = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
        const cls = hol[k] != null ? 'hol' : att[k] === 'P' ? 'p' : att[k] === 'A' ? 'a' : '';
        cells.push(h('div', { class: 'cal-c day ' + cls, title: hol[k] ? hol[k] : '' }, String(d)));
      }
      const pct = (a, b) => (a + b ? Math.round((a * 100) / (a + b)) + '%' : '-');
      box.replaceChildren(
        h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;align-items:center' },
          h('button', { class: 'btn line', 'aria-label': 'Previous month', onclick: () => { view = new Date(y, m - 1, 1); draw(); } }, '<'),
          h('b', {}, MONTHS[m] + ' ' + y),
          h('button', { class: 'btn line', 'aria-label': 'Next month', onclick: () => { view = new Date(y, m + 1, 1); draw(); } }, '>')),
          h('div', { class: 'cal' }, ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x) => h('div', { class: 'cal-c head' }, x)), cells),
          h('div', { class: 'row', style: 'margin-top:10px;gap:14px' }, h('span', {}, h('i', { class: 'dot p' }), 'Present'), h('span', {}, h('i', { class: 'dot a' }), 'Absent'), h('span', {}, h('i', { class: 'dot hol' }), 'Holiday'))),
        h('div', { class: 'card' }, h('h3', {}, MONTHS[m] + ': ' + pct(P, A)), h('p', { style: 'margin:0' }, 'Present ' + P + ' days, absent ' + A + ' days'),
          h('p', { style: 'margin:8px 0 0;color:var(--muted)' }, 'Overall: ' + pct(allP, allA) + ' (' + allP + ' present, ' + allA + ' absent)')));
    }
    Promise.all([SB.select('attendance?select=day,status&order=day.desc&limit=1000'), SB.select('holidays?select=day,note')]).then(([a, hs]) => {
      att = {}; (a || []).forEach((r) => { att[r.day] = r.status; }); hol = {}; (hs || []).forEach((r) => { hol[r.day] = r.note || ''; }); draw();
    }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'My attendance'), box);
  }


  // ---- fees and receipts ----
  const VIA = ['PhonePe', 'Google Pay', 'Paytm', 'Net banking', 'Other'];
  const money = (n) => Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const rs = (n) => 'Rs. ' + money(n);
  const W1 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const W2 = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const w99 = (n) => (n < 20 ? W1[n] : W2[Math.floor(n / 10)] + (n % 10 ? ' ' + W1[n % 10] : ''));
  function words(n) {
    n = Math.floor(Number(n) || 0); if (!n) return 'Zero'; const o = [];
    for (const [v, l] of [[10000000, 'Crore'], [100000, 'Lakh'], [1000, 'Thousand'], [100, 'Hundred']]) { if (n >= v) { const q = Math.floor(n / v); o.push((q >= 100 ? words(q) : w99(q)) + ' ' + l); n %= v; } }
    if (n) o.push(w99(n)); return o.join(' ');
  }

  // Download a table as a file that opens in Excel (CSV with a byte-order mark so Marathi and other text stays correct)
  function downloadCsv(name, header, rows) {
    const q = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const text = '﻿' + [header, ...rows].map((r) => r.map(q).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    const a = h('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  // Print a piece of the page (the browser's print window also saves it as PDF)
  function printNode(node, landscape) {
    let area = document.getElementById('printArea'); if (area) area.remove();
    area = h('div', { id: 'printArea' }); area.append(node.cloneNode(true)); document.body.append(area);
    let st = document.getElementById('printPage'); if (st) st.remove();
    st = h('style', { id: 'printPage' }); st.textContent = '@page{size:A4 ' + (landscape ? 'landscape' : 'portrait') + ';margin:' + (landscape ? '10mm' : '0') + '}'; document.head.append(st);
    const clean = () => { const x = document.getElementById('printArea'); if (x) x.remove(); window.removeEventListener('afterprint', clean); };
    window.addEventListener('afterprint', clean); window.print();
  }

  // The receipt page (A4, green and white)
  function receiptNode(info) {
    const { s, p, total, upto } = info, bal = Math.max(total - upto, 0), clear = total > 0 && total - upto <= 0, title = clear ? 'FEE CLEARANCE RECEIPT' : 'FEE RECEIPT';
    const mode = p.mode + (p.online_via ? ' (' + p.online_via + ')' : '');
    const kv = [['Receipt No.', p.receipt_no], ['Date', fmtDay(p.paid_on)], ['Student Name', s.full_name], ['Class / Roll', stdLabel(s.standard) + ' / ' + s.roll_no]];
    const dis = Number(p.discount || 0), lines = [['Tuition Fee (this payment)', p.amount]].concat(dis > 0 ? [['Discount (this payment)', dis]] : [], [['Total Fee', total], [dis > 0 || info.hasDisc ? 'Paid + Discount So Far' : 'Paid So Far', upto], ['Balance', bal]]);
    return h('div', { class: 'rcpt' },
      h('div', { class: 'rc-top' }, 'Learn | Practice | Excel'),
      h('div', { class: 'rc-head' }, h('img', { src: 'logo.png', alt: '' }), h('div', { class: 'rc-name' }, 'SANSKRUTI CLASSES'), h('div', { class: 'rc-name2' }, 'SOMTHANE'),
        h('div', { class: 'rc-small' }, 'At Post Somthane, Tal. Sinnar, Dist. Nashik - 422103'), h('div', { class: 'rc-small' }, 'Director Rushi Kadam: 9623215466 / 9579401530')),
      h('div', { class: 'rc-pill' }, title),
      h('div', { class: 'rc-box' }, kv.map(([a, b]) => h('div', {}, h('span', {}, a), h('b', {}, ': ' + b)))),
      h('table', { class: 'rc-tbl' }, h('thead', {}, h('tr', {}, h('th', { style: 'width:14%' }, 'Sr. No.'), h('th', {}, 'Particulars'), h('th', { style: 'width:26%;text-align:right' }, 'Amount (Rs.)'))),
        h('tbody', {}, lines.map(([a, b], i) => h('tr', { class: i === lines.length - 1 ? 'bal' : '' }, h('td', { style: 'text-align:center' }, String(i + 1)), h('td', {}, a), h('td', { style: 'text-align:right' }, money(b)))))),
      h('div', { class: 'rc-pay' },
        h('div', {}, h('span', { class: 'rc-chip' }, 'Payment Mode'), h('p', { class: 'rc-mode' }, mode), h('p', {}, 'Amount Paid   : ' + rs(p.amount)), h('p', {}, 'Payment Date : ' + fmtDay(p.paid_on)), p.note ? h('p', {}, 'Note : ' + p.note) : null),
        h('div', { class: 'rc-tot' }, h('b', {}, 'Total Paid'), h('div', { class: 'rc-amt' }, rs(p.amount)), h('small', {}, '(' + words(p.amount) + ' Only)'))),
      h('div', { class: 'rc-sig' },
        h('div', { class: 'rc-stampbox' }, h('img', { src: 'stamp.png', alt: '' }), h('div', { class: 'rc-paid' }, clear ? 'PAID IN FULL' : 'PAID')),
        h('div', { class: 'rc-signbox' }, h('img', { src: 'sign.png', alt: '' }), h('div', { class: 'rc-line' }), h('b', {}, 'Director'), h('div', {}, 'Rushi Kadam'))),
      h('div', { class: 'rc-foot' }, 'Your Success... Our Mission...'));
  }
  // Show one receipt in place of the page; staff can also send it to the parent on WhatsApp
  async function openReceipt(info, staff) {
    const main = document.querySelector('main'); if (!main) return;
    const node = receiptNode(info), wrap = h('div', { class: 'rc-wrap' }, node);
    const fit = () => { const w = Math.min(window.innerWidth, 1100) - 24; node.style.zoom = String(Math.min(1, w / 794)); };
    let wa = null;
    if (staff) {
      try {
        const c = await SB.select('student_contacts?select=mobile,parent_mobile,parent_name&student_id=eq.' + info.s.id);
        const k = c && c[0]; if (k) {
          const bal = Math.max(info.total - info.upto, 0);
          const text = 'नमस्कार ' + (k.parent_name || 'पालक') + ', ' + info.s.full_name + ' (' + stdLabel(info.s.standard) + ') ची फी ' + rs(info.p.amount) + ' मिळाली. पावती क्र. ' + info.p.receipt_no + ', दिनांक ' + fmtDay(info.p.paid_on) + '. एकूण फी: ' + rs(info.total) + ', भरलेली: ' + rs(info.upto) + ', बाकी: ' + rs(bal) + '. धन्यवाद. - संस्कृती क्लासेस, सोमठाणे';
          wa = 'https://wa.me/91' + (k.parent_mobile || k.mobile) + '?text=' + encodeURIComponent(text);
        }
      } catch (e) { wa = null; }
    }
    main.replaceChildren(h('div', { class: 'row', style: 'margin-bottom:10px' },
      h('button', { class: 'btn line', onclick: () => { window.removeEventListener('resize', fit); render(); } }, 'Back'),
      h('button', { class: 'btn', onclick: () => printNode(node, false) }, 'Download / Print receipt'),
      wa ? h('a', { class: 'btn gold', href: wa, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Send to parent on WhatsApp') : null),
      h('p', { style: 'color:var(--muted);margin:0 0 8px' }, 'In the print window, choose "Save as PDF" as the printer to download it.'), wrap);
    fit(); window.addEventListener('resize', fit); window.scrollTo(0, 0);
  }
  function receiptInfo(s, pays, p, total) {
    const upto = pays.filter((x) => x.created_at <= p.created_at).reduce((a, x) => a + Number(x.amount) + Number(x.discount || 0), 0);
    return { s, p, total: Number(total || 0), upto, hasDisc: pays.some((x) => Number(x.discount || 0) > 0) };
  }

  // Director: collect fees, pending report, payments report
  function feesScreen() {
    const isDir = state.profile.role === 'director';
    const bar = h('div', { class: 'row', style: 'margin-bottom:10px' }), body = h('div', {});
    const tabs = isDir ? [['collect', 'Collect fee'], ['approve', 'Approvals'], ['pending', 'Pending fees'], ['remind', 'Reminders'], ['plan', 'Instalments'], ['paid', 'Payments']] : [['collect', 'Collect fee'], ['mine', 'My entries']];
    let waiting = null;
    const show = (t) => {
      state.feeTab = tabs.some(([id]) => id === t) ? t : 'collect'; t = state.feeTab;
      bar.replaceChildren(...tabs.map(([id, l]) => h('button', { class: 'btn ' + (t === id ? '' : 'line'), onclick: () => show(id) }, l + (id === 'approve' && waiting ? ' (' + waiting + ')' : ''))));
      body.replaceChildren(({ collect: () => collectFee(!isDir), approve: () => approvalsFees(() => { waiting = null; loadCount(); }), pending: pendingFees, remind: dueRemindersFees, plan: instalmentsFees, paid: paymentsReport, mine: myEntriesFees }[t])());
    };
    function loadCount() { if (!isDir) return show(state.feeTab || 'collect'); SB.select('payments?select=id&status=eq.pending').then((r) => { waiting = (r || []).length; bar.replaceChildren(...tabs.map(([id, l]) => h('button', { class: 'btn ' + ((state.feeTab || 'collect') === id ? '' : 'line'), onclick: () => show(id) }, l + (id === 'approve' && waiting ? ' (' + waiting + ')' : '')))); }, () => {}); }
    setTimeout(() => { show(state.feeTab || 'collect'); loadCount(); }, 0);
    return h('div', {}, h('h2', {}, 'Fees'), bar, body);
  }

  // Director: the money collected by teachers waits here. Approving makes the receipt number.
  function approvalsFees(done) {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    async function load() {
      try {
        const rows = (await SB.select('payments?select=id,amount,paid_on,mode,online_via,note,created_by,created_at,students(full_name,roll_no,standard)&status=eq.pending&order=created_at.asc')) || [];
        const ids = Array.from(new Set(rows.map((r) => r.created_by).filter(Boolean)));
        const names = {}; if (ids.length) ((await SB.select('profiles?select=id,full_name&id=in.(' + ids.join(',') + ')')) || []).forEach((x) => { names[x.id] = x.full_name; });
        draw(rows, names);
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function draw(rows, names, note) {
      const total = rows.reduce((a, r) => a + Number(r.amount), 0), msg = h('div', {}, note ? h('div', { class: 'msg ok' }, note) : '');
      const fail = (e) => msg.replaceChildren(h('div', { class: 'msg err' }, errText(e)));
      const one = async (r) => { try { const row = await SB.rpc('approve_payment', { p_id: r.id }); const p = Array.isArray(row) ? row[0] : row; await load0('Approved. Receipt ' + p.receipt_no + ' made for ' + r.students.full_name + '.'); } catch (e) { fail(e); } };
      const no = async (r) => { if (!confirm('Cancel this entry? The money was not received or it was entered wrongly.')) return; try { await SB.rpc('cancel_pending_payment', { p_id: r.id }); await load0('Entry cancelled.'); } catch (e) { fail(e); } };
      const all = h('button', { class: 'btn gold', id: 'ap_all', onclick: async () => { if (!confirm('Approve all ' + rows.length + ' payments (' + rs(total) + ') and make their receipts?')) return; all.disabled = true; try { const n = await SB.rpc('approve_all_payments', {}); await load0(n + ' payments approved and receipts made.'); } catch (e) { all.disabled = false; fail(e); } } }, 'Approve all (' + rows.length + ')');
      box.replaceChildren(h('div', { class: 'card' }, h('h3', {}, 'Waiting for your approval'),
        rows.length ? h('p', { style: 'margin:0 0 8px' }, rows.length + ' payments, total ', h('b', {}, rs(total)), '. Approve them after the teacher has handed the money to you.') : h('p', { style: 'margin:0;color:var(--muted)' }, 'Nothing is waiting for approval.'),
        msg, rows.length ? h('div', { style: 'margin:10px 0' }, all) : '',
        rows.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Date', 'Collected by', 'Roll', 'Name', 'Class', 'Amount', 'Mode', '', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, fmtDay(r.paid_on)), h('td', {}, names[r.created_by] || ''), h('td', {}, r.students ? r.students.roll_no : ''), h('td', {}, r.students ? r.students.full_name : ''), h('td', {}, r.students ? stdLabel(r.students.standard) : ''), h('td', {}, money(r.amount)), h('td', {}, r.mode + (r.online_via ? ' (' + r.online_via + ')' : '')),
            h('td', {}, h('button', { class: 'btn', onclick: () => one(r) }, 'Approve')), h('td', {}, h('button', { class: 'btn red', onclick: () => no(r) }, 'Cancel'))))))) : ''));
      if (done) done();
    }
    async function load0(note) { try { const rows = (await SB.select('payments?select=id,amount,paid_on,mode,online_via,note,created_by,created_at,students(full_name,roll_no,standard)&status=eq.pending&order=created_at.asc')) || []; const ids = Array.from(new Set(rows.map((r) => r.created_by).filter(Boolean))); const names = {}; if (ids.length) ((await SB.select('profiles?select=id,full_name&id=in.(' + ids.join(',') + ')')) || []).forEach((x) => { names[x.id] = x.full_name; }); draw(rows, names, note); } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } }
    load();
    return box;
  }

  // Teacher: the fees he collected and whether the Director has approved them
  function myEntriesFees() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    async function load() {
      try {
        const rows = (await SB.select('payments?select=id,amount,paid_on,mode,online_via,status,receipt_no,students(full_name,roll_no,standard)&created_by=eq.' + SB.userId + '&order=created_at.desc&limit=100')) || [];
        const wait = rows.filter((r) => r.status === 'pending').reduce((a, r) => a + Number(r.amount), 0), msg = h('div', {});
        box.replaceChildren(h('div', { class: 'card' }, h('h3', {}, 'My collected fees'), h('p', { style: 'margin:0 0 8px' }, 'Waiting for the Director\'s approval: ', h('b', {}, rs(wait)), '. Give this money to the Director. The receipt is made when he approves.'), msg,
          rows.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Date', 'Roll', 'Name', 'Amount', 'Mode', 'Status', ''].map((x) => h('th', {}, x)))),
            h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, fmtDay(r.paid_on)), h('td', {}, r.students ? r.students.roll_no : ''), h('td', {}, r.students ? r.students.full_name : ''), h('td', {}, money(r.amount)), h('td', {}, r.mode + (r.online_via ? ' (' + r.online_via + ')' : '')),
              h('td', {}, r.status === 'pending' ? h('b', { style: 'color:var(--gold)' }, 'Waiting') : h('span', { style: 'color:var(--ok)' }, 'Approved ' + (r.receipt_no || ''))),
              h('td', {}, r.status === 'pending' ? h('button', { class: 'btn line', onclick: async () => { if (!confirm('Cancel this entry?')) return; try { await SB.rpc('cancel_pending_payment', { p_id: r.id }); load(); } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } } }, 'Cancel') : '')))))) : h('p', { style: 'margin:0;color:var(--muted)' }, 'No fee collected yet.')));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    load();
    return box;
  }

  function collectFee(teacherMode) {
    const cls = h('select', { id: 'f_cls' }, h('option', { value: '' }, 'Select class'), staffStds(STDS).map((x) => h('option', { value: x }, stdLabel(x))));
    const q = h('input', { id: 'f_q', placeholder: 'Search by name, roll number (B01, G05) or mobile', style: 'margin-top:8px' });
    const list = h('div', { style: 'max-height:320px;overflow:auto' }), detail = h('div', {});
    let all = [], showAll = false;
    function drawList() {
      if (!cls.value) return list.replaceChildren(h('div', { class: 'msg info' }, 'First select the class. Roll numbers repeat in every class.'));
      const t = q.value.trim().toLowerCase();
      if (!t && !showAll) return list.replaceChildren();
      const hit = all.filter((r) => r.standard === cls.value && (!t || [r.full_name, r.roll_no, r.mobile || ''].join(' ').toLowerCase().includes(t)));
      list.replaceChildren(...(hit.length ? hit.map((r) => h('button', { class: 'pick', onclick: () => { q.value = ''; showAll = false; list.replaceChildren(); open(r); } }, h('b', {}, r.roll_no), '  ', r.full_name, '  ', h('span', { style: 'color:var(--muted)' }, stdLabel(r.standard) + (r.mobile ? '  |  ' + r.mobile : '')))) : [h('div', { class: 'msg info' }, 'No student found in ' + stdLabel(cls.value) + '.')]));
    }
    cls.addEventListener('change', () => { showAll = true; q.value = ''; detail.replaceChildren(); drawList(); });
    q.addEventListener('focus', () => { if (cls.value && !q.value.trim()) { showAll = true; drawList(); } });
    async function open(r) {
      detail.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const [fs, pays] = await Promise.all([SB.select('fee_totals?select=total_fee&student_id=eq.' + r.student_id), SB.select('payments?select=*&student_id=eq.' + r.student_id + '&order=created_at.asc')]);
        draw(r, fs && fs[0] ? Number(fs[0].total_fee) : 0, pays || []);
      } catch (e) { detail.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function draw(r, total, pays) {
      const paid = pays.filter((x) => x.status !== 'pending').reduce((a, x) => a + Number(x.amount) + Number(x.discount || 0), 0), discTot = pays.filter((x) => x.status !== 'pending').reduce((a, x) => a + Number(x.discount || 0), 0), waitAmt = pays.filter((x) => x.status === 'pending').reduce((a, x) => a + Number(x.amount), 0), pend = Math.max(total - paid - waitAmt, 0), msg = h('div', {});
      const tot = h('input', { id: 'f_total', inputmode: 'decimal', value: total || '', placeholder: 'Total fee in Rs.' });
      tot.addEventListener('input', () => { tot.value = tot.value.replace(/[^0-9.]/g, ''); });
      const saveTot = h('button', { class: 'btn line', onclick: async () => {
        const v = Number(tot.value); msg.replaceChildren();
        if (!(v >= 0) || tot.value === '') return msg.append(h('div', { class: 'msg err' }, 'Please enter the total fee.'));
        try { await SB.upsert('fee_totals', [{ student_id: r.student_id, total_fee: v, updated_at: new Date().toISOString() }], 'student_id'); draw(r, v, pays); } catch (e) { msg.append(h('div', { class: 'msg err' }, errText(e))); }
      } }, 'Save total fee');
      const amt = h('input', { id: 'f_amt', inputmode: 'decimal', placeholder: 'Amount in Rs.' });
      const dsc = h('input', { id: 'f_disc', inputmode: 'decimal', placeholder: '0' });
      dsc.addEventListener('input', () => { dsc.value = dsc.value.replace(/[^0-9.]/g, ''); });
      amt.addEventListener('input', () => { amt.value = amt.value.replace(/[^0-9.]/g, ''); });
      const dt = h('input', { id: 'f_date', type: 'date', value: todayIso(), max: todayIso() });
      const mode = h('select', { id: 'f_mode' }, h('option', { value: 'Cash' }, 'Cash'), h('option', { value: 'Online' }, 'Online'));
      const via = h('select', { id: 'f_via' }, h('option', { value: '' }, 'Select app or bank'), VIA.map((v) => h('option', { value: v }, v)));
      const viaBox = h('div', { hidden: true }, field('Paid through', via));
      mode.addEventListener('change', () => { viaBox.hidden = mode.value !== 'Online'; });
      const note = h('input', { id: 'f_note', placeholder: 'Optional note' });
      const rec = h('button', { class: 'btn gold', id: 'f_save', onclick: async () => {
        msg.replaceChildren(); const a = Number(amt.value || 0), d = teacherMode ? 0 : Number(dsc.value || 0);
        if (!(total > 0)) return msg.append(h('div', { class: 'msg err' }, teacherMode ? 'The Director has not set the total fee for this student yet.' : 'Please save the total fee first.'));
        if (!(a > 0) && !(d > 0)) return msg.append(h('div', { class: 'msg err' }, 'Please enter the amount.'));
        if (a + d > pend) return msg.append(h('div', { class: 'msg err' }, 'The amount and discount together are more than the pending fee (' + rs(pend) + ').'));
        if (!dt.value || dt.value > todayIso()) return msg.append(h('div', { class: 'msg err' }, 'Please choose a valid date, not in the future.'));
        if (mode.value === 'Online' && !via.value) return msg.append(h('div', { class: 'msg err' }, 'Please select how it was paid (PhonePe, Google Pay, Paytm, Net banking or Other).'));
        rec.disabled = true;
        try {
          const row = await SB.rpc(teacherMode ? 'collect_payment' : 'record_payment', Object.assign({ p_student: r.student_id, p_amount: a, p_paid_on: dt.value, p_mode: mode.value, p_via: mode.value === 'Online' ? via.value : null, p_note: note.value.trim() || null }, teacherMode ? {} : { p_discount: d }));
          const p = Array.isArray(row) ? row[0] : row; const np = pays.concat([p]);
          r.paid = Number(r.paid || 0) + a; r.discount = Number(r.discount || 0) + d; r.pending = Math.max(total - r.paid - r.discount, 0);
          draw(r, total, np);
          if (teacherMode) detail.prepend(h('div', { class: 'msg ok' }, 'Saved. Give the money to the Director. The receipt will be made after he approves it.'));
          else { detail.prepend(h('div', { class: 'msg ok' }, 'Payment saved. Receipt ' + p.receipt_no + '.')); openReceipt(receiptInfo({ id: r.student_id, full_name: r.full_name, standard: r.standard, roll_no: r.roll_no }, np, p, total), true); }
        } catch (e) { rec.disabled = false; msg.append(h('div', { class: 'msg err' }, errText(e))); }
      } }, teacherMode ? 'Save payment (receipt after approval)' : 'Save payment and make receipt');
      detail.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, r.roll_no + '  ' + r.full_name), h('p', { style: 'margin:0;color:var(--muted)' }, stdLabel(r.standard)),
          h('div', { class: 'row', style: 'margin:10px 0;gap:18px' }, h('div', {}, h('small', {}, 'Total fee'), h('div', {}, h('b', {}, rs(total)))), h('div', {}, h('small', {}, 'Paid'), h('div', {}, h('b', {}, rs(paid - discTot)))), discTot > 0 ? h('div', {}, h('small', {}, 'Discount'), h('div', {}, h('b', {}, rs(discTot)))) : '', h('div', {}, h('small', {}, discTot > 0 ? 'Cleared (paid + discount)' : ''), h('div', {}, h('b', {}, discTot > 0 ? rs(paid) : ''))), waitAmt > 0 ? h('div', {}, h('small', {}, 'Waiting for approval'), h('div', {}, h('b', { style: 'color:var(--gold)' }, rs(waitAmt)))) : '', h('div', {}, h('small', {}, 'Pending'), h('div', {}, h('b', { style: 'color:' + (pend > 0 ? 'var(--bad)' : 'var(--ok)') }, rs(pend))))),
          teacherMode ? '' : field('Total fee for this student (Rs.)', tot), teacherMode ? '' : h('div', { style: 'margin-top:8px' }, saveTot)),
        h('div', { class: 'card' }, h('h3', {}, 'New payment'), h('div', { class: 'grid' }, field('Amount received (Rs.)', amt), teacherMode ? '' : field('Discount for this instalment (Rs.), optional', dsc), field('Date', dt), field('Mode', mode), viaBox, field('Note', note)), msg, h('div', { style: 'margin-top:10px' }, rec)),
        h('div', { class: 'card' }, h('h3', {}, 'Payments so far'), pays.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Receipt', 'Date', 'Amount', 'Mode', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, pays.map((p) => h('tr', {}, h('td', {}, p.status === 'pending' ? h('b', { style: 'color:var(--gold)' }, 'Waiting') : p.receipt_no), h('td', {}, fmtDay(p.paid_on)), h('td', {}, money(p.amount) + (Number(p.discount || 0) > 0 ? ' + discount ' + money(p.discount) : '')), h('td', {}, p.mode + (p.online_via ? ' (' + p.online_via + ')' : '')),
            h('td', {}, p.status === 'pending' ? '' : h('button', { class: 'btn line', onclick: () => openReceipt(receiptInfo({ id: r.student_id, full_name: r.full_name, standard: r.standard, roll_no: r.roll_no }, pays.filter((x) => x.status !== 'pending'), p, total), true) }, 'Receipt'))))))) : h('p', { style: 'margin:0;color:var(--muted)' }, 'No payment yet.')));
    }
    q.addEventListener('input', drawList); drawList();
    Promise.all([SB.select('fee_summary?select=*&status=eq.active&order=standard.asc,roll_no.asc'), SB.select('student_contacts?select=student_id,mobile')]).then(([fs, cs]) => {
      const m = {}; (cs || []).forEach((c) => { m[c.student_id] = c.mobile; }); all = (fs || []).map((r) => Object.assign({ mobile: m[r.student_id] }, r));
    }, (e) => detail.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, field('Class', cls), q, list, h('div', { style: 'margin-top:10px' }, detail));
  }

  function pendingFees() {
    const std = h('select', { id: 'p_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    let rows = [], contacts = {};
    const sel = () => rows.filter((r) => !std.value || r.standard === std.value);
    function draw() {
      const list = sel(), pend = list.filter((r) => Number(r.pending) > 0).sort((a, b) => Number(b.pending) - Number(a.pending));
      const sum = (a, k) => a.reduce((x, r) => x + Number(r[k] || 0), 0);
      const by = STDS.map((s) => { const g = rows.filter((r) => r.standard === s); return { s, n: g.length, np: g.filter((r) => Number(r.pending) > 0).length, t: sum(g, 'total_fee'), p: sum(g, 'paid'), d: sum(g, 'pending') }; }).filter((g) => g.n);
      const report = h('div', { id: 'pend_report' },
        h('h3', {}, 'Pending fees' + (std.value ? ': ' + stdLabel(std.value) : ': all classes')),
        h('p', { style: 'margin:0 0 8px' }, pend.length + ' students have pending fee. Total pending ', h('b', {}, rs(sum(pend, 'pending'))), '.'),
        h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Class', 'Roll', 'Name', 'Total', 'Paid', 'Pending', 'Parent mobile'].map((x) => h('th', {}, x)))),
          h('tbody', {}, pend.map((r) => h('tr', {}, h('td', {}, stdLabel(r.standard)), h('td', {}, r.roll_no), h('td', {}, r.full_name), h('td', {}, money(r.total_fee)), h('td', {}, money(r.paid)), h('td', {}, h('b', {}, money(r.pending))), h('td', {}, (contacts[r.student_id] || {}).parent_mobile || (contacts[r.student_id] || {}).mobile || ''))))), pend.length ? null : h('p', {}, 'No pending fee.')));
      const reminder = (r) => { const c = contacts[r.student_id] || {}; const n = c.parent_mobile || c.mobile; if (!n) return null; const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + r.full_name + ' (' + stdLabel(r.standard) + ') ची फी ' + rs(r.pending) + ' बाकी आहे. कृपया फी जमा करावी. - संस्कृती क्लासेस, सोमठाणे'; return h('a', { class: 'btn line', href: 'https://wa.me/91' + n + '?text=' + encodeURIComponent(t), target: '_blank', rel: 'noopener', style: 'text-decoration:none;padding:6px 10px' }, 'Remind'); };
      box.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, 'Whole institute'), h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Class', 'Students', 'With pending', 'Total fee', 'Collected', 'Pending'].map((x) => h('th', {}, x)))),
          h('tbody', {}, by.map((g) => h('tr', {}, h('td', {}, stdLabel(g.s)), h('td', {}, String(g.n)), h('td', {}, String(g.np)), h('td', {}, money(g.t)), h('td', {}, money(g.p)), h('td', {}, h('b', {}, money(g.d))))),
            h('tr', {}, h('td', {}, h('b', {}, 'All')), h('td', {}, h('b', {}, String(rows.length))), h('td', {}, h('b', {}, String(rows.filter((r) => Number(r.pending) > 0).length))), h('td', {}, h('b', {}, money(sum(rows, 'total_fee')))), h('td', {}, h('b', {}, money(sum(rows, 'paid')))), h('td', {}, h('b', {}, money(sum(rows, 'pending')))))))),
        ),
        h('div', { class: 'card' }, report,
          h('div', { class: 'row', style: 'margin-top:10px' },
            h('button', { class: 'btn', onclick: () => downloadCsv('pending-fees' + (std.value ? '-std-' + std.value : '') + '.csv', ['Class', 'Roll', 'Name', 'Total fee', 'Paid', 'Pending', 'Parent mobile'], pend.map((r) => [stdLabel(r.standard), r.roll_no, r.full_name, r.total_fee, r.paid, r.pending, (contacts[r.student_id] || {}).parent_mobile || (contacts[r.student_id] || {}).mobile || ''])) }, 'Download Excel (CSV)'),
            h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF')),
          pend.length ? h('div', { style: 'margin-top:12px' }, h('h3', {}, 'Remind parents on WhatsApp'), h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, pend.map((r) => h('tr', {}, h('td', {}, r.roll_no + '  ' + r.full_name), h('td', {}, money(r.pending)), h('td', {}, reminder(r))))))), h('p', { style: 'color:var(--muted);margin:6px 0 0' }, 'Each button opens WhatsApp with a ready Marathi message. You press Send yourself.')) : null));
    }
    std.addEventListener('change', draw);
    Promise.all([SB.select('fee_summary?select=*&status=eq.active&order=standard.asc,roll_no.asc'), SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name')]).then(([fs, cs]) => { rows = fs || []; (cs || []).forEach((c) => { contacts[c.student_id] = c; }); draw(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('div', { style: 'max-width:260px;margin-bottom:10px' }, std), box);
  }

  function paymentsReport() {
    const std = h('select', { id: 'r_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const d = new Date(), first = iso(new Date(d.getFullYear(), d.getMonth(), 1));
    const from = h('input', { id: 'r_from', type: 'date', value: first }), to = h('input', { id: 'r_to', type: 'date', value: todayIso() });
    const box = h('div', {});
    async function load() {
      if (!from.value || !to.value || from.value > to.value) return box.replaceChildren(h('div', { class: 'msg err' }, 'Please choose a valid date range.'));
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        let rows = await SB.select('payments?select=receipt_no,amount,paid_on,mode,online_via,note,students(full_name,roll_no,standard)&status=eq.approved&paid_on=gte.' + from.value + '&paid_on=lte.' + to.value + '&order=paid_on.asc,created_at.asc');
        rows = (rows || []).filter((r) => r.students && (!std.value || r.students.standard === std.value));
        const total = rows.reduce((a, r) => a + Number(r.amount), 0), cash = rows.filter((r) => r.mode === 'Cash').reduce((a, r) => a + Number(r.amount), 0);
        const report = h('div', { id: 'pay_report' }, h('h3', {}, 'Payments ' + fmtDay(from.value) + ' to ' + fmtDay(to.value) + (std.value ? ', ' + stdLabel(std.value) : '')),
          h('p', { style: 'margin:0 0 8px' }, rows.length + ' payments. Total ', h('b', {}, rs(total)), '. Cash ' + rs(cash) + ', online ' + rs(total - cash) + '.'),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Date', 'Receipt', 'Roll', 'Name', 'Class', 'Amount', 'Mode'].map((x) => h('th', {}, x)))),
            h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, fmtDay(r.paid_on)), h('td', {}, r.receipt_no), h('td', {}, r.students.roll_no), h('td', {}, r.students.full_name), h('td', {}, stdLabel(r.students.standard)), h('td', {}, money(r.amount)), h('td', {}, r.mode + (r.online_via ? ' (' + r.online_via + ')' : ''))))))));
        box.replaceChildren(h('div', { class: 'card' }, report, h('div', { class: 'row', style: 'margin-top:10px' },
          h('button', { class: 'btn', onclick: () => downloadCsv('payments-' + from.value + '-to-' + to.value + '.csv', ['Date', 'Receipt', 'Roll', 'Name', 'Class', 'Amount', 'Mode', 'Paid through', 'Note'], rows.map((r) => [fmtDay(r.paid_on), r.receipt_no, r.students.roll_no, r.students.full_name, stdLabel(r.students.standard), r.amount, r.mode, r.online_via || '', r.note || ''])) }, 'Download Excel (CSV)'),
          h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF'))));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    [std, from, to].forEach((x) => x.addEventListener('change', load)); setTimeout(load, 0);
    return h('div', {}, h('div', { class: 'grid' }, field('From', from), field('To', to), field('Class', std)), box);
  }

  // Student: own fee and receipts
  function myFeesScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    Promise.all([SB.select('students?select=id,full_name,standard,roll_no'), SB.select('fee_totals?select=total_fee'), SB.select('payments?select=*&order=created_at.asc'), SB.select('fee_installments?select=due_date,amount&order=due_date.asc').catch(() => [])]).then(([ss, fs, ps, inst]) => {
      const s = ss && ss[0], total = fs && fs[0] ? Number(fs[0].total_fee) : 0, pays = ps || [];
      if (!s) return box.replaceChildren(h('div', { class: 'msg info' }, 'No fee details yet.'));
      const paid = pays.reduce((a, x) => a + Number(x.amount) + Number(x.discount || 0), 0), pend = Math.max(total - paid, 0);
      const detail = h('div', { hidden: true });
      box.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, 'Fee summary'), h('div', { class: 'row', style: 'gap:18px' }, h('div', {}, h('small', {}, 'Total fee'), h('div', {}, h('b', {}, rs(total)))), h('div', {}, h('small', {}, 'Paid'), h('div', {}, h('b', {}, rs(paid))))),
          h('button', { class: 'btn line', style: 'margin-top:12px', onclick: () => { detail.hidden = !detail.hidden; } }, 'Fee details')),
        h('div', { class: 'card' }, h('h3', {}, 'Receipts'), pays.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Receipt', 'Date', 'Amount', 'Mode', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, pays.map((p) => h('tr', {}, h('td', {}, p.receipt_no), h('td', {}, fmtDay(p.paid_on)), h('td', {}, money(p.amount) + (Number(p.discount || 0) > 0 ? ' + discount ' + money(p.discount) : '')), h('td', {}, p.mode + (p.online_via ? ' (' + p.online_via + ')' : '')),
            h('td', {}, h('button', { class: 'btn line', onclick: () => openReceipt(receiptInfo(s, pays, p, total), false) }, 'Download'))))))) : h('p', { style: 'margin:0;color:var(--muted)' }, 'No payment yet.')));
      detail.append(h('div', { class: 'card' }, h('p', { style: 'margin:0' }, 'Pending fee: ', h('b', { style: 'color:' + (pend > 0 ? 'var(--bad)' : 'var(--ok)') }, rs(pend)))));
      box.children[0].append(detail);
      if ((inst || []).length) { let run = 0; const today = todayIso(); box.append(h('div', { class: 'card' }, h('h3', {}, 'Fee instalments'), h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Last date', 'Amount', 'Status'].map((x) => h('th', {}, x)))),
        h('tbody', {}, inst.map((i) => { run += Number(i.amount); const done = run <= paid + 0.5, late = !done && i.due_date < today; return h('tr', {}, h('td', {}, fmtDay(i.due_date)), h('td', {}, money(i.amount)), h('td', { style: 'font-weight:700;color:' + (done ? 'var(--ok)' : late ? 'var(--bad)' : 'var(--muted)') }, done ? 'Paid' : late ? 'Late' : 'Coming')); })))))); }
    }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'My fees'), box);
  }


  // ---- results and ranks ----
  const EXAM_TYPES = ['Chapter test', 'Unit test', 'Semester exam', 'Prelim'];
  const nz = (n) => String(Math.round(Number(n) * 100) / 100);
  const normRoll = (x) => String(x == null ? '' : x).replace(/\s+/g, '').toUpperCase();

  // Reading a marks file: CSV, or an Excel .xlsx (an .xlsx is a zip of XML files, read here without any library)
  function parseCsv(text) {
    text = text.replace(/^﻿/, '');
    const first = text.split(/\r?\n/, 1)[0] || '';
    const d = [',', ';', '\t'].map((c) => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === d) { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (c !== '\r') cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows.map((r) => r.map((x) => x.trim())).filter((r) => r.some((x) => x !== ''));
  }
  async function inflateRaw(bytes) {
    const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function unzip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let e = u8.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('This file is not a valid Excel (.xlsx) file.');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = {};
    for (let i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      files[new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl))] = { method: dv.getUint16(p + 10, true), csize: dv.getUint32(p + 20, true), off: dv.getUint32(p + 42, true) };
      p += 46 + nl + xl + cl;
    }
    return { async get(name) {
      const f = files[name]; if (!f) return null;
      const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), data = u8.subarray(start, start + f.csize);
      return new TextDecoder().decode(f.method === 0 ? data : await inflateRaw(data));
    } };
  }
  const colIdx = (ref) => { let n = 0; for (const ch of String(ref).replace(/[0-9]/g, '')) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  async function readXlsx(buf) {
    const z = await unzip(buf), dp = new DOMParser(), ss = [];
    const sx = await z.get('xl/sharedStrings.xml');
    if (sx) dp.parseFromString(sx, 'application/xml').querySelectorAll('si').forEach((si) => ss.push(Array.from(si.querySelectorAll('t')).map((t) => t.textContent).join('')));
    let path = 'xl/worksheets/sheet1.xml';
    const wb = await z.get('xl/workbook.xml'), rel = await z.get('xl/_rels/workbook.xml.rels');
    if (wb && rel) {
      const sh = dp.parseFromString(wb, 'application/xml').querySelector('sheet');
      const rid = sh && (sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'));
      if (rid) dp.parseFromString(rel, 'application/xml').querySelectorAll('Relationship').forEach((r) => { if (r.getAttribute('Id') === rid) { const t = r.getAttribute('Target'); path = t.startsWith('/') ? t.slice(1) : 'xl/' + t; } });
    }
    const sheet = await z.get(path); if (!sheet) throw new Error('Could not read the first sheet of this Excel file.');
    const rows = [];
    dp.parseFromString(sheet, 'application/xml').querySelectorAll('sheetData > row').forEach((rw) => {
      const row = [];
      rw.querySelectorAll(':scope > c').forEach((c) => {
        const t = c.getAttribute('t'), v = c.querySelector('v'); let val = '';
        if (t === 's') val = v ? (ss[Number(v.textContent)] || '') : '';
        else if (t === 'inlineStr') val = Array.from(c.querySelectorAll('t')).map((x) => x.textContent).join('');
        else val = v ? v.textContent : '';
        row[colIdx(c.getAttribute('r') || 'A1')] = String(val).trim();
      });
      for (let k = 0; k < row.length; k++) if (row[k] == null) row[k] = '';
      rows.push(row);
    });
    return rows.filter((r) => r.some((x) => x !== ''));
  }
  async function readTable(file) {
    const name = file.name.toLowerCase();
    if (/\.(csv|txt)$/.test(name)) return parseCsv(await file.text());
    if (/\.xlsx$/.test(name)) return readXlsx(await file.arrayBuffer());
    if (/\.xls$/.test(name)) throw new Error('This is an old .xls file. In Excel choose Save As, then ".xlsx" or "CSV", and upload that.');
    throw new Error('Please upload an Excel (.xlsx) or CSV file. PDF and Word files are not supported yet.');
  }

  // Turn the rows of the file into subjects and per-student marks, matched by roll number
  function analyzeSheet(rows, studs) {
    const head = rows[0].map((x) => String(x == null ? '' : x).trim());
    let rc = head.findIndex((x) => /roll/i.test(x)); if (rc < 0) rc = 0;
    const nc = head.findIndex((x, i) => i !== rc && /name/i.test(x));
    const skip = /^(sr\.?\s*no\.?|sr\.?|s\.?\s*no\.?|no\.?|total|percent(age)?|%|rank|grade|result|remarks?|mobile|class|std|division|div)$/i;
    const subs = [];
    head.forEach((x, i) => {
      if (i === rc || i === nc || !x || skip.test(x)) return;
      const m = x.match(/^(.*?)\s*\((\d+(?:\.\d+)?)\)\s*$/);
      subs.push({ col: i, name: (m ? m[1] : x).trim(), out: m ? m[2] : '' });
    });
    const byRoll = {}; studs.forEach((s) => { byRoll[normRoll(s.roll_no)] = s; });
    const seen = {}, out = [];
    rows.slice(1).forEach((r, k) => {
      const line = k + 2, rollRaw = String(r[rc] == null ? '' : r[rc]).trim(); if (!rollRaw) return;
      const key = normRoll(rollRaw), st = byRoll[key], cells = []; let err = null;
      if (!st) err = 'Roll ' + rollRaw + ' is not in this class (line ' + line + ')';
      else if (seen[key]) err = 'Roll ' + rollRaw + ' appears twice (line ' + line + ')';
      seen[key] = true;
      subs.forEach((sb) => {
        const raw = String(r[sb.col] == null ? '' : r[sb.col]).trim();
        if (raw === '') return cells.push({ v: null, ab: false });
        if (/^(ab|a|abs|absent)$/i.test(raw)) return cells.push({ v: null, ab: true });
        const n = Number(raw.replace(',', '.'));
        if (!isFinite(n) || n < 0) { if (!err) err = 'Marks "' + raw + '" for ' + (st ? st.roll_no : rollRaw) + ' in ' + sb.name + ' (line ' + line + ') are not valid'; return cells.push({ v: null, ab: false }); }
        cells.push({ v: Math.round(n * 100) / 100, ab: false });
      });
      out.push({ line, roll: rollRaw, st: err ? null : st, cells, err });
    });
    return { subs, rows: out };
  }

  // Totals, percent and rank for one exam (same rule as the database: equal totals share a rank)
  function rankRows(studs, subs, marks) {
    const per = {}; marks.forEach((m) => { (per[m.student_id] = per[m.student_id] || {})[m.subject] = m; });
    const outOf = subs.reduce((a, s) => a + Number(s.out_of), 0);
    const rows = studs.filter((s) => per[s.id]).map((s) => {
      let tot = 0; subs.forEach((sb) => { const m = per[s.id][sb.subject]; if (m && !m.absent) tot += Number(m.marks || 0); });
      return { s, per: per[s.id], tot: Math.round(tot * 100) / 100, pct: outOf ? Math.round(10000 * tot / outOf) / 100 : 0 };
    });
    rows.forEach((r) => { r.rank = 1 + rows.filter((x) => x.tot > r.tot).length; });
    rows.sort((a, b) => a.rank - b.rank || String(a.s.roll_no).localeCompare(String(b.s.roll_no), undefined, { numeric: true }));
    return { rows, outOf };
  }
  const cellText = (m, sb) => (!m ? '-' : m.absent ? 'AB' : nz(m.marks));

  function resultsScreen() {
    const p = state.profile, isDir = p.role === 'director';
    const allowed = isDir || !state.teacher || !state.teacher.standards || !state.teacher.standards.length ? EXAM_STDS : EXAM_STDS.filter((s) => state.teacher.standards.includes(s));
    const box = h('div', {}), bar = h('div', { class: 'row', style: 'margin-bottom:10px' });
    function show(t, arg) {
      state.resTab = t === 'exam' ? 'list' : t;
      const act = t === 'upload' ? 'upload' : 'list';
      bar.replaceChildren(...[['upload', 'Upload marks'], ['list', 'Class results']].map(([id, l]) => h('button', { class: 'btn ' + (act === id ? '' : 'line'), onclick: () => show(id) }, l)));
      box.replaceChildren(t === 'upload' ? uploadView() : t === 'exam' ? examView(arg) : listView());
      window.scrollTo(0, 0);
    }
    const stdSelect = (id) => h('select', { id }, h('option', { value: '' }, 'Select class'), allowed.map((s) => h('option', { value: s }, stdLabel(s))));
    const loadStudents = (std) => SB.select('students?select=id,roll_no,full_name,standard&status=eq.active&standard=eq.' + std + '&order=roll_no.asc');

    function uploadView() {
      const std = stdSelect('rs_std');
      const type = h('select', { id: 'rs_type' }, EXAM_TYPES.map((t) => h('option', { value: t }, t)));
      const title = h('input', { id: 'rs_title', placeholder: 'e.g. Unit Test 1' });
      const chapter = h('input', { id: 'rs_chapter', placeholder: 'Chapter name (for chapter tests)' }), chapBox = h('div', {}, field('Chapter', chapter));
      const date = h('input', { id: 'rs_date', type: 'date', value: todayIso(), max: todayIso() });
      const file = h('input', { id: 'rs_file', type: 'file', accept: '.xlsx,.csv,.txt' });
      const msg = h('div', {}), prev = h('div', {});
      let studs = [], raw = null, parsed = null, outInputs = [], skipBox = null;
      const syncChap = () => { chapBox.hidden = type.value !== 'Chapter test'; }; syncChap(); type.addEventListener('change', syncChap);
      const say = (kind, text) => msg.replaceChildren(text ? h('div', { class: 'msg ' + kind }, text) : '');

      function draw() {
        prev.replaceChildren(); if (!raw) return;
        if (!std.value) return prev.append(h('div', { class: 'msg info' }, 'Select the class to check the roll numbers.'));
        parsed = analyzeSheet(raw, studs); outInputs = [];
        const good = parsed.rows.filter((r) => !r.err), bad = parsed.rows.filter((r) => r.err);
        const sub = h('div', { class: 'grid' }, parsed.subs.map((sb, i) => {
          const inp = h('input', { id: 'rs_out_' + i, inputmode: 'decimal', value: sb.out, placeholder: 'Out of' });
          inp.addEventListener('input', () => { inp.value = inp.value.replace(/[^0-9.]/g, ''); }); outInputs.push(inp);
          return field(sb.name + ': out of how many marks?', inp);
        }));
        skipBox = h('input', { type: 'checkbox', id: 'rs_skip' });
        const save = h('button', { class: 'btn gold', id: 'rs_save', onclick: () => doSave(save) }, 'Save marks and make ranks');
        prev.append(
          h('div', { class: 'msg info' }, good.length + ' students matched. ' + parsed.subs.length + ' subjects found: ' + parsed.subs.map((x) => x.name).join(', ') + '.'),
          parsed.subs.length ? sub : h('div', { class: 'msg err' }, 'No subject columns found. The first row must have the subject names.'),
          bad.length ? h('div', { class: 'msg err' }, h('b', {}, bad.length + ' rows have a problem:'), h('ul', { style: 'margin:6px 0 0 18px;padding:0' }, bad.slice(0, 8).map((r) => h('li', {}, r.err)), bad.length > 8 ? h('li', {}, 'and ' + (bad.length - 8) + ' more') : null)) : null,
          bad.length ? h('label', { style: 'display:flex;gap:8px;align-items:center;color:var(--ink)' }, skipBox, 'Skip the rows with problems and save the rest') : null,
          h('div', { style: 'margin-top:10px' }, save));
      }
      async function onFile() {
        say('', ''); raw = null; prev.replaceChildren();
        const f = file.files[0]; if (!f) return;
        try { raw = await readTable(f); if (raw.length < 2) { raw = null; return say('err', 'The file has no marks. The first row should have the subject names and the next rows the students.'); } draw(); }
        catch (e) { raw = null; say('err', errText(e)); }
      }
      file.addEventListener('change', onFile);
      std.addEventListener('change', async () => {
        studs = []; say('', '');
        if (std.value) { try { studs = await loadStudents(std.value); } catch (e) { say('err', errText(e)); } }
        draw();
      });

      async function doSave(btn) {
        say('', '');
        const fail = (t) => say('err', t);
        if (!std.value) return fail('Please select the class.');
        if (!title.value.trim()) return fail('Please enter the exam name, for example Unit Test 1.');
        if (!date.value || date.value > todayIso()) return fail('Please choose a valid exam date, not in the future.');
        if (!parsed) return fail('Please choose the marks file.');
        const bad = parsed.rows.filter((r) => r.err), good = parsed.rows.filter((r) => !r.err);
        if (bad.length && !(skipBox && skipBox.checked)) return fail('Some rows have problems (shown above). Fix the file and upload it again, or tick "Skip the rows with problems".');
        const used = good.filter((r) => r.cells.some((c) => c.v != null || c.ab));
        const subjects = parsed.subs.map((sb, i) => ({ name: sb.name, i, out: Number(outInputs[i].value) })).filter((x) => used.some((r) => r.cells[x.i].v != null || r.cells[x.i].ab));
        if (!used.length || !subjects.length) return fail('No marks were found in the file.');
        const names = subjects.map((x) => x.name.toLowerCase()); if (new Set(names).size !== names.length) return fail('Two subjects have the same name. Please rename one of them in the file.');
        for (const sj of subjects) if (!(sj.out > 0)) return fail('Please enter the "Out of" marks for ' + sj.name + '.');
        for (const r of used) for (const sj of subjects) { const c = r.cells[sj.i]; if (c.v != null && c.v > sj.out) return fail('Marks ' + nz(c.v) + ' for ' + r.st.roll_no + ' in ' + sj.name + ' are more than ' + nz(sj.out) + ' (line ' + r.line + ').'); }
        btn.disabled = true; say('info', 'Saving...');
        let examId = null;
        try {
          const same = await SB.select('exams?select=id&standard=eq.' + std.value + '&exam_date=eq.' + date.value + '&title=eq.' + encodeURIComponent(title.value.trim()));
          if (same && same.length) { btn.disabled = false; return fail('An exam with this name and date already exists for this class. Delete it first or use a different name.'); }
          const ex = await SB.insert('exams', [{ standard: std.value, exam_type: type.value, title: title.value.trim(), chapter: type.value === 'Chapter test' ? (chapter.value.trim() || null) : null, exam_date: date.value, created_by: SB.userId }]);
          examId = ex[0].id;
          await SB.insert('exam_subjects', subjects.map((sj, k) => ({ exam_id: examId, subject: sj.name, out_of: sj.out, pos: k })));
          const mrows = [];
          used.forEach((r) => subjects.forEach((sj) => { const c = r.cells[sj.i]; if (c.v == null && !c.ab) return; mrows.push({ exam_id: examId, student_id: r.st.id, subject: sj.name, marks: c.ab ? null : c.v, absent: c.ab }); }));
          for (let i = 0; i < mrows.length; i += 300) await SB.upsert('marks', mrows.slice(i, i + 300), 'exam_id,student_id,subject');
          show('exam', ex[0]);
        } catch (e) {
          if (examId) { try { await SB.remove('exams?id=eq.' + examId); } catch (x) { /* nothing more to do */ } }
          btn.disabled = false; fail('Marks were not saved. ' + errText(e));
        }
      }
      const tpl = h('button', { class: 'btn line', id: 'rs_tpl', onclick: async () => {
        if (!std.value) return say('err', 'Select the class first.');
        const list = studs.length ? studs : await loadStudents(std.value);
        downloadCsv('marks-template-' + (std.value === 'MSCIT' ? 'mscit' : 'std-' + std.value) + '.csv', ['Roll No', 'Name', 'Science 1 (25)', 'Science 2 (25)', 'Maths 1 (25)', 'Maths 2 (25)', 'English (25)'], list.map((s) => [s.roll_no, s.full_name, '', '', '', '', '']));
      } }, 'Download blank sheet for this class');
      return h('div', {},
        h('div', { class: 'card' }, h('h3', {}, 'New exam'), h('div', { class: 'grid' }, field('Class', std), field('Exam type', type), field('Exam name', title), chapBox, field('Date', date)),
          h('p', { style: 'color:var(--muted);margin:10px 0 6px' }, 'The Excel or CSV file needs a "Roll No" column (B01, G01...) and one column for each subject. Write AB for an absent student. Name and total columns are ignored. You can write the marks in the heading, like "Science 1 (25)".'),
          tpl),
        h('div', { class: 'card' }, h('h3', {}, 'Marks file'), file, msg, prev));
    }

    function listView() {
      const std = stdSelect('rl_std'), box2 = h('div', { style: 'margin-top:8px' });
      std.addEventListener('change', async () => {
        box2.replaceChildren(); if (!std.value) return;
        try {
          const ex = await SB.select('exams?select=*&standard=eq.' + std.value + '&order=exam_date.desc,created_at.desc');
          box2.replaceChildren(...(ex && ex.length ? ex.map((e) => h('button', { class: 'pick', onclick: () => show('exam', e) }, h('b', {}, e.title), '  ', h('span', { style: 'color:var(--muted)' }, e.exam_type + '  |  ' + fmtDay(e.exam_date) + (e.chapter ? '  |  ' + e.chapter : '')))) : [h('div', { class: 'msg info' }, 'No exams for this class yet.')]));
        } catch (e) { box2.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
      });
      return h('div', {}, h('div', { style: 'max-width:260px' }, std), box2);
    }

    function examView(ex) {
      const out = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
      (async () => {
        try {
          const [subs, marks, studs] = await Promise.all([SB.select('exam_subjects?select=subject,out_of&exam_id=eq.' + ex.id + '&order=pos.asc,subject.asc'), SB.select('marks?select=student_id,subject,marks,absent&exam_id=eq.' + ex.id)]).then(async ([sb0, mk0]) => [sb0, mk0, await studentsByIds([...new Set((mk0 || []).map((m) => m.student_id))])]);
          let contacts = {}; try { (await SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name') || []).forEach((c) => { contacts[c.student_id] = c; }); } catch (e) { contacts = {}; }
          draw(subs || [], marks || [], studs || [], contacts);
        } catch (e) { out.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
      })();
      function draw(subs, marks, studs, contacts) {
        const R = rankRows(studs, subs, marks), rows = R.rows, n = rows.length;
        const head = ['Rank', 'Roll', 'Name'].concat(subs.map((s) => s.subject + ' (' + nz(s.out_of) + ')'), ['Total (' + nz(R.outOf) + ')', 'Percent']);
        const report = h('div', { id: 'res_report' }, h('h3', {}, ex.title + ': ' + stdLabel(ex.standard)), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, ex.exam_type + (ex.chapter ? ', ' + ex.chapter : '') + ', ' + fmtDay(ex.exam_date) + '. ' + n + ' students.'),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, head.map((x) => h('th', {}, x)))),
            h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, h('b', {}, String(r.rank)), r.rank === 1 ? h('span', { class: 'top-badge' }, 'Topper') : null), h('td', {}, r.s.roll_no), h('td', {}, r.s.full_name), subs.map((sb) => h('td', {}, cellText(r.per[sb.subject], sb))), h('td', {}, h('b', {}, nz(r.tot))), h('td', {}, nz(r.pct) + '%')))))));
        const csv = () => downloadCsv('result-' + (ex.standard === 'MSCIT' ? 'mscit' : 'std-' + ex.standard) + '-' + ex.title.replace(/[^A-Za-z0-9]+/g, '-') + '.csv', head, rows.map((r) => [r.rank, r.s.roll_no, r.s.full_name].concat(subs.map((sb) => cellText(r.per[sb.subject], sb)), [r.tot, r.pct])));
        const msgFor = (r) => {
          const c = contacts[r.s.id]; if (!c) return null; const num = c.parent_mobile || c.mobile; if (!num) return null;
          const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + r.s.full_name + ' (' + stdLabel(ex.standard) + ') याचा "' + ex.title + '" (' + fmtDay(ex.exam_date) + ') चा निकाल:\n' + subs.map((sb) => sb.subject + ': ' + cellText(r.per[sb.subject], sb) + '/' + nz(sb.out_of)).join('\n') + '\nएकूण: ' + nz(r.tot) + '/' + nz(R.outOf) + '\nटक्केवारी: ' + nz(r.pct) + '%\nवर्गात क्रमांक: ' + r.rank + ' (एकूण ' + n + ' विद्यार्थी)\n- संस्कृती क्लासेस, सोमठाणे';
          return 'https://wa.me/91' + num + '?text=' + encodeURIComponent(t);
        };
        const sendable = rows.filter((r) => msgFor(r));
        const resBox = h('div', {});
        const resMsgs = () => rows.map((r) => { const c = contacts[r.s.id], num = c && (c.parent_mobile || c.mobile); if (!num) return null;
          return { student_id: r.s.id, kind: 'result', template: 'result_msg', to: num, label: r.s.full_name,
            vars: [r.s.full_name, ex.title + ' (' + fmtDay(ex.exam_date) + ')', subs.map((sb) => sb.subject + ': ' + cellText(r.per[sb.subject], sb) + '/' + nz(sb.out_of)).join(', '), nz(r.pct), r.rank + ' (एकूण ' + n + ' विद्यार्थी)'],
            ref: 'result:' + ex.id + ':' + r.s.id + ':' + todayIso() }; }).filter(Boolean);
        const plain = 'Sanskruti Classes: ' + ex.title + ', ' + stdLabel(ex.standard) + ', ' + fmtDay(ex.exam_date) + '\n' + rows.map((r) => r.rank + '. ' + r.s.roll_no + ' ' + r.s.full_name + ': ' + nz(r.tot) + '/' + nz(R.outOf) + ' (' + nz(r.pct) + '%)').join('\n');
        const copied = h('span', { style: 'color:var(--ok);margin-left:8px' });
        const del = h('div', { style: 'margin-top:12px' });
        const askDel = () => del.replaceChildren(h('div', { class: 'msg err' }, 'Delete this exam and all its marks?'), h('div', { class: 'row' }, h('button', { class: 'btn red', id: 'res_del_yes', onclick: async () => { try { await SB.remove('exams?id=eq.' + ex.id); show('list'); } catch (e) { del.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } } }, 'Yes, delete'), h('button', { class: 'btn line', onclick: () => del.replaceChildren(h('button', { class: 'btn line', onclick: askDel }, 'Delete this exam')) }, 'No')));
        if (isDir) del.append(h('button', { class: 'btn line', id: 'res_del', onclick: askDel }, 'Delete this exam'));
        out.replaceChildren(
          h('div', { class: 'row', style: 'margin-bottom:10px' }, h('button', { class: 'btn line', onclick: () => show('list') }, 'Back')),
          h('div', { class: 'card' }, report, h('div', { class: 'row', style: 'margin-top:10px' },
            h('button', { class: 'btn', id: 'res_csv', onclick: csv }, 'Download Excel (CSV)'), h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF'),
            h('button', { class: 'btn line', id: 'res_copy', onclick: async () => { try { await navigator.clipboard.writeText(plain); copied.textContent = 'Copied. You can paste it in WhatsApp.'; } catch (e) { copied.textContent = 'Could not copy. Please select the table instead.'; } } }, 'Copy result list'), copied)),
          sendable.length ? h('div', { class: 'card' }, h('h3', {}, 'Send result to parents'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Each button opens WhatsApp with a ready Marathi message that has the marks, percent and rank of that student. You press Send yourself.'),
            isDir ? h('div', { class: 'row', style: 'margin:0 0 8px;flex-wrap:wrap' }, h('button', { class: 'btn gold', id: 'res_waall', onclick: () => { const ms = resMsgs(); waBlast({ box: resBox, msgs: ms, noMobile: rows.length - ms.length, what: 'Result: ' + ex.title }); } }, 'Send to all parents on WhatsApp (' + sendable.length + ')'), h('small', { style: 'color:var(--muted)' }, 'Each parent gets it once a day.')) : null, resBox,
            h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, sendable.map((r) => h('tr', {}, h('td', {}, r.s.roll_no + '  ' + r.s.full_name), h('td', {}, nz(r.pct) + '%, rank ' + r.rank), h('td', {}, h('a', { class: 'btn line', href: msgFor(r), target: '_blank', rel: 'noopener', style: 'text-decoration:none;padding:6px 10px' }, 'Send')))))))) : null,
          del);
      }
      return out;
    }
    setTimeout(() => show(state.resTab === 'list' ? 'list' : 'upload'), 0);
    return h('div', {}, h('h2', {}, 'Results'), bar, box);
  }

  // Student: own results with percent and rank
  function myResultsScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    SB.rpc('my_results').then((rows) => {
      rows = rows || [];
      if (!rows.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No results yet.'));
      const order = [], by = {};
      rows.forEach((r) => { if (!by[r.exam_id]) { by[r.exam_id] = { r, items: [] }; order.push(r.exam_id); } by[r.exam_id].items.push(r); });
      box.replaceChildren(...order.map((id) => {
        const { r, items } = by[id];
        return h('div', { class: 'card' }, h('h3', {}, r.title), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, r.exam_type + (r.chapter ? ', ' + r.chapter : '') + ', ' + fmtDay(r.exam_date)),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, items.map((it) => h('tr', {}, h('td', {}, it.subject), h('td', { style: 'text-align:right' }, (it.absent ? 'AB' : nz(it.marks)) + ' / ' + nz(it.out_of))))))),
          h('div', { class: 'row', style: 'margin-top:10px;gap:18px' }, h('div', {}, h('small', {}, 'Total'), h('div', {}, h('b', {}, nz(r.total) + ' / ' + nz(r.total_out_of)))), h('div', {}, h('small', {}, 'Percent'), h('div', {}, h('b', {}, nz(r.percent) + '%'))), h('div', {}, h('small', {}, 'Rank'), h('div', {}, h('b', {}, r.rank + ' of ' + r.class_size)))));
      }));
    }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'My results'), box);
  }


  // ---- study material, PYQ papers: folders, upload, viewer ----
  const MEDIUM_LIST = ['Marathi medium', 'Semi-English medium', 'English medium'];
  const SUBJECTS_JR = ['Marathi', 'Hindi', 'English', 'Science', 'Mathematics', 'Social Science']; // Std 5 to 8
  const SUBJECTS_SR = ['Marathi', 'Hindi', 'English', 'Science 1', 'Science 2', 'Mathematics 1', 'Mathematics 2', 'History', 'Geography']; // Std 9 and 10
  const subjectsFor = (std) => (std === 'MSCIT' ? [] : ['5', '6', '7', '8'].includes(std) ? SUBJECTS_JR : SUBJECTS_SR);
  const MAX_FILE = 50 * 1024 * 1024;
  const safeName = (n) => String(n).replace(/[^A-Za-z0-9._-]+/g, '_').replace(/^_+|_+$/g, '') || 'file';
  const newId = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(16) + Math.random().toString(16).slice(2));
  const extOf = (p) => { const m = String(p).match(/\.([A-Za-z0-9]+)$/); return m ? m[1].toLowerCase() : ''; };

  async function saveBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = h('a', { href: url, download: name });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 8000);
  }
  async function downloadFile(path, name) {
    const blob = await SB.fileBlob('materials', path);
    await saveBlob(blob, safeName(name) + (extOf(path) ? '.' + extOf(path) : ''));
  }

  // A viewer that draws the PDF pages inside the app, so a view-only file shows no download button
  let pdfLib = null;
  async function loadPdfLib() {
    if (!pdfLib) { pdfLib = await import('./pdf.min.js'); pdfLib.GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.js', location.href).href; }
    return pdfLib;
  }
  function openViewer(title, path, canDownload) {
    const body = h('div', { class: 'viewer-body' }, h('div', { class: 'viewer-msg' }, 'Opening...'));
    const close = () => { ov.remove(); document.body.classList.remove('viewing'); };
    const ov = h('div', { class: 'viewer', oncontextmenu: (e) => { if (!canDownload) e.preventDefault(); } },
      h('div', { class: 'viewer-top' }, h('b', {}, title), h('span', { style: 'flex:1' }),
        canDownload ? h('button', { class: 'btn gold', onclick: () => downloadFile(path, title).catch((e) => alert(errText(e))) }, 'Download') : null,
        h('button', { class: 'btn line', id: 'viewer_close', onclick: close }, 'Close')), body);
    document.body.append(ov); document.body.classList.add('viewing');
    (async () => {
      try {
        const blob = await SB.fileBlob('materials', path), ext = extOf(path);
        if (ext === 'pdf') {
          const lib = await loadPdfLib();
          const doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
          const width = Math.max(240, Math.min(body.clientWidth - 16, 900)), dpr = Math.min(window.devicePixelRatio || 1, 2);
          const p1 = await doc.getPage(1), v1 = p1.getViewport({ scale: 1 }), h1 = Math.round(v1.height * width / v1.width);
          body.replaceChildren(); const holders = [];
          for (let i = 1; i <= doc.numPages; i++) { const w = h('div', { class: 'pg', 'data-n': String(i), style: 'width:' + width + 'px;height:' + h1 + 'px' }); holders.push(w); body.append(w); }
          const draw = async (w) => {
            if (w.dataset.done) return; w.dataset.done = '1';
            const page = await doc.getPage(Number(w.dataset.n)), vp0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: width / vp0.width });
            const cv = document.createElement('canvas'); cv.width = Math.floor(vp.width * dpr); cv.height = Math.floor(vp.height * dpr); cv.style.width = Math.floor(vp.width) + 'px'; cv.style.height = Math.floor(vp.height) + 'px';
            w.style.height = Math.floor(vp.height) + 'px'; w.replaceChildren(cv);
            await page.render({ canvasContext: cv.getContext('2d'), canvas: cv, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
          };
          if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) draw(e.target); }), { root: body, rootMargin: '900px 0px' }); holders.forEach((w) => io.observe(w)); }
          else for (const w of holders) await draw(w);
        } else if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) {
          body.replaceChildren(h('img', { src: URL.createObjectURL(blob), class: 'viewer-img', alt: title }));
        } else if (canDownload) {
          await saveBlob(blob, safeName(title) + '.' + ext); body.replaceChildren(h('div', { class: 'viewer-msg' }, 'This file type opens in another app, so it was downloaded.'));
        } else body.replaceChildren(h('div', { class: 'viewer-msg' }, 'This type of file cannot be shown inside the app.'));
      } catch (e) { body.replaceChildren(h('div', { class: 'viewer-msg' }, 'Could not open the file. ' + errText(e))); }
    })();
  }

  // A list of the class students with tick boxes (used to choose who may download)
  function studentPicker(preset) {
    const chosen = new Set(preset || []), list = h('div', { class: 'picker' }), q = h('input', { placeholder: 'Search student', style: 'margin-bottom:6px' });
    let studs = [];
    const drawList = () => {
      const t = q.value.trim().toLowerCase();
      list.replaceChildren(...(studs.length ? studs.filter((s) => !t || (s.roll_no + ' ' + s.full_name).toLowerCase().includes(t)).map((s) => {
        const cb = h('input', { type: 'checkbox' }); cb.checked = chosen.has(s.id);
        cb.addEventListener('change', () => { cb.checked ? chosen.add(s.id) : chosen.delete(s.id); count.textContent = chosen.size + ' selected'; });
        return h('label', { class: 'pk-row' }, cb, h('span', {}, s.roll_no + '  ' + s.full_name));
      }) : [h('div', { style: 'color:var(--muted);padding:6px' }, 'Select a class to see students.')]));
    };
    const count = h('span', { style: 'color:var(--muted);margin-left:10px' }, chosen.size + ' selected');
    const all = h('button', { type: 'button', class: 'btn line', style: 'padding:6px 10px', onclick: () => { studs.forEach((s) => chosen.add(s.id)); drawList(); count.textContent = chosen.size + ' selected'; } }, 'Select all');
    const none = h('button', { type: 'button', class: 'btn line', style: 'padding:6px 10px;margin-left:6px', onclick: () => { chosen.clear(); drawList(); count.textContent = '0 selected'; } }, 'Clear');
    q.addEventListener('input', drawList); drawList();
    return { node: h('div', {}, q, h('div', { style: 'margin-bottom:6px' }, all, none, count), list),
      async load(std) { studs = std ? (await SB.select('students?select=id,roll_no,full_name&status=eq.active&standard=eq.' + std + '&order=roll_no.asc')) || [] : []; drawList(); },
      ids: () => Array.from(chosen) };
  }

  const MODES = [['none', 'View only (no download)'], ['all', 'All students of the class can download'], ['selected', 'Only the students I select can download']];

  function materialScreen(cfg) {
    const p = state.profile, isDir = p.role === 'director', isStu = p.role === 'student', isStaff = isDir || p.role === 'teacher';
    const box = h('div', {}), bar = h('div', { class: 'row', style: 'margin-bottom:10px' });
    const nav = { std: null, medium: null, subject: null }; let mode = 'browse', me = null, rows = [], loaded = false;
    const catQuery = 'category=in.(' + cfg.cats.map((c) => encodeURIComponent('"' + c + '"')).join(',') + ')';

    async function loadRows() {
      rows = []; if (!nav.std) return;
      rows = (await SB.select('materials?select=*&standard=eq.' + nav.std + '&' + catQuery + '&order=created_at.desc')) || [];
    }
    const inFolder = (m) => (nav.std === 'MSCIT' || ((!nav.medium || !m.medium || m.medium === nav.medium) && (!nav.subject || m.subject === nav.subject)));
    async function go(patch) { Object.assign(nav, patch); if ('std' in patch) await loadRows(); draw(); }

    function crumbs() {
      const parts = [];
      if (isStaff && nav.std) parts.push(['Classes', () => go({ std: null, medium: null, subject: null })]);
      if (nav.std) parts.push([stdLabel(nav.std), () => go({ medium: null, subject: null })]);
      if (nav.medium) parts.push([nav.medium, () => go({ subject: null })]);
      if (nav.subject) parts.push([nav.subject, null]);
      return h('div', { class: 'crumbs' }, parts.map(([t, f], i) => h('span', {}, i ? '  /  ' : '', f ? h('a', { href: '#', onclick: (e) => { e.preventDefault(); f(); } }, t) : h('b', {}, t))));
    }
    const folder = (label, n, fn) => h('button', { class: 'pick folder', onclick: fn }, h('b', {}, label), h('span', { style: 'color:var(--muted);margin-left:8px' }, n + (n === 1 ? ' file' : ' files')));

    function draw() {
      bar.replaceChildren(...(isStaff ? [['browse', 'Browse'], ['upload', 'Upload files']].map(([id, l]) => h('button', { class: 'btn ' + (mode === id ? '' : 'line'), onclick: () => { mode = id; draw(); } }, l)) : []));
      box.replaceChildren(mode === 'upload' ? uploadForm() : browse());
    }
    function browse() {
      const out = h('div', {}, crumbs());
      if (!nav.std) {
        staffStds(STDS).forEach((s) => out.append(h('button', { class: 'pick folder', onclick: () => go({ std: s, medium: null, subject: null }) }, h('b', {}, stdLabel(s)))));
        return out;
      }
      if (nav.std !== 'MSCIT' && !nav.medium) {
        const mediums = isStu && me && me.medium ? [me.medium] : MEDIUM_LIST;
        mediums.forEach((md) => out.append(folder(md, rows.filter((m) => !m.medium || m.medium === md).length, () => go({ medium: md }))));
        return out;
      }
      if (nav.std !== 'MSCIT' && !nav.subject) {
        subjectsFor(nav.std).forEach((sj) => out.append(folder(sj, rows.filter((m) => (!m.medium || m.medium === nav.medium) && m.subject === sj).length, () => go({ subject: sj }))));
        return out;
      }
      const list = rows.filter(inFolder);
      if (!list.length) { out.append(h('div', { class: 'msg info' }, 'No files here yet.')); return out; }
      const holder = h('div', {}); out.append(holder);
      list.forEach((m) => holder.append(fileCard(m, holder)));
      return out;
    }

    function fileCard(m, holder) {
      const dl = isStaff || m.download_mode === 'all', needCheck = !isStaff && m.download_mode === 'selected';
      const btns = h('div', { class: 'row', style: 'margin-top:8px' }), extra = h('div', {});
      const card = h('div', { class: 'card' }, h('b', {}, m.title), h('div', { style: 'color:var(--muted);font-size:13px;margin-top:2px' }, [(cfg.labels && cfg.labels[m.category]) || m.category, m.chapter].filter(Boolean).join('  |  ') + (isDir ? '  |  ' + (m.download_mode === 'all' ? 'All can download' : m.download_mode === 'selected' ? 'Selected can download' : 'View only') : '')), btns, extra);
      const mk = (canDl) => {
        btns.replaceChildren(...[
          m.file_path ? h('button', { class: 'btn', onclick: () => openViewer(m.title, m.file_path, canDl) }, 'Open') : (m.link ? h('a', { class: 'btn', href: m.link, target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Open link') : null),
          m.file_path && canDl ? h('button', { class: 'btn line', onclick: async (e) => { e.target.disabled = true; try { await downloadFile(m.file_path, m.title); } catch (x) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(x))); } e.target.disabled = false; } }, 'Download') : null,
          isDir ? h('button', { class: 'btn line', onclick: () => accessPanel(m, extra) }, 'Access') : null,
          isDir ? h('button', { class: 'btn line', onclick: () => askDelete(m, extra) }, 'Delete') : null].filter(Boolean));
      };
      mk(dl);
      if (needCheck) SB.rpc('can_download_material', { p_material: m.id }).then((ok) => mk(ok === true), () => {});
      return card;
    }
    async function accessPanel(m, extra) {
      extra.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const cur = ((await SB.select('material_downloads?select=student_id&material_id=eq.' + m.id)) || []).map((x) => x.student_id);
        const picker = studentPicker(cur), sel = h('select', {}, MODES.map(([v, l]) => h('option', { value: v }, l))), pbox = h('div', { hidden: true }, picker.node), msg = h('div', {});
        sel.value = m.download_mode; const sync = () => { pbox.hidden = sel.value !== 'selected'; }; sel.addEventListener('change', sync); sync(); await picker.load(m.standard);
        extra.replaceChildren(h('div', { style: 'margin-top:10px' }, field('Who can download this file?', sel), pbox, msg, h('div', { class: 'row', style: 'margin-top:8px' },
          h('button', { class: 'btn gold', onclick: async () => {
            try {
              // the same file can sit in several medium folders: the rule is applied to all of them
              const ids = m.file_path ? ((await SB.select('materials?select=id&file_path=eq.' + encodeURIComponent(m.file_path))) || []).map((x) => x.id) : [m.id];
              if (!ids.includes(m.id)) ids.push(m.id);
              await SB.update('materials?id=in.(' + ids.join(',') + ')', { download_mode: sel.value });
              rows.forEach((x) => { if (ids.includes(x.id)) x.download_mode = sel.value; });
              await SB.remove('material_downloads?material_id=in.(' + ids.join(',') + ')');
              if (sel.value === 'selected' && picker.ids().length) await SB.insert('material_downloads', ids.flatMap((id) => picker.ids().map((sid) => ({ material_id: id, student_id: sid }))));
              draw();
            } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
          } }, 'Save'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'Cancel'))));
      } catch (e) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function askDelete(m, extra) {
      extra.replaceChildren(h('div', { class: 'msg err', style: 'margin-top:10px' }, 'Delete "' + m.title + '"?'), h('div', { class: 'row' },
        h('button', { class: 'btn red', onclick: async () => {
          try {
            await SB.remove('materials?id=eq.' + m.id);
            if (m.file_path) { const same = await SB.select('materials?select=id&file_path=eq.' + encodeURIComponent(m.file_path)); if (!same || !same.length) { try { await SB.removeFiles('materials', [m.file_path]); } catch (e) { /* the row is gone; the file can be removed later */ } } }
            rows = rows.filter((x) => x.id !== m.id); draw();
          } catch (e) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
        } }, 'Yes, delete'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'No')));
    }

    function uploadForm() {
      const std = h('select', { id: 'mu_std' }, h('option', { value: '' }, 'Select class'), staffStds(STDS).map((s) => h('option', { value: s }, stdLabel(s))));
      const subj = h('select', { id: 'mu_subj' });
      const fillSubj = () => { const keep = subj.value; subj.replaceChildren(h('option', { value: '' }, 'Select subject'), ...subjectsFor(std.value || nav.std).map((s) => h('option', { value: s }, s))); if (subjectsFor(std.value || nav.std).includes(keep)) subj.value = keep; };
      const cat = h('select', { id: 'mu_cat' }, cfg.cats.map((c) => h('option', { value: c }, (cfg.labels && cfg.labels[c]) || c)));
      const chapter = h('input', { id: 'mu_chapter', placeholder: 'Optional, e.g. Chapter 3 Real numbers' });
      const title = h('input', { id: 'mu_title', placeholder: 'Used when you add one file. Many files use their file names.' });
      const mode2 = h('select', { id: 'mu_mode' }, MODES.map(([v, l]) => h('option', { value: v }, l)));
      const file = h('input', { id: 'mu_file', type: 'file', multiple: true, accept: '.pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,.xls,.xlsx,.ppt,.pptx' });
      const mcs = MEDIUM_LIST.map((md) => { const cb = h('input', { type: 'checkbox', value: md }); return cb; });
      const medBox = h('div', {}, h('label', {}, 'Folders (medium). The file is added to every folder you tick'), h('div', { class: 'row', style: 'gap:14px' }, MEDIUM_LIST.map((md, i) => h('label', { style: 'display:flex;gap:6px;align-items:center;margin:0;color:var(--ink)' }, mcs[i], md))));
      const subjBox = h('div', {}, field('Subject folder', subj));
      const picker = studentPicker([]), pbox = h('div', { hidden: true }, picker.node), msg = h('div', {});
      std.value = nav.std || ''; if (nav.medium) mcs[MEDIUM_LIST.indexOf(nav.medium)].checked = true; else if (!nav.std || nav.std !== 'MSCIT') mcs.forEach((c) => { c.checked = true; }); fillSubj(); if (nav.subject) subj.value = nav.subject;
      const sync = () => { const ms = std.value === 'MSCIT'; medBox.hidden = ms; subjBox.hidden = ms; pbox.hidden = mode2.value !== 'selected'; };
      std.addEventListener('change', async () => { fillSubj(); sync(); try { await picker.load(std.value); } catch (e) { /* the list stays empty */ } }); mode2.addEventListener('change', sync); sync(); picker.load(std.value).catch(() => {});
      const say = (kind, t) => msg.replaceChildren(t ? h('div', { class: 'msg ' + kind }, t) : '');
      const go2 = h('button', { class: 'btn gold', id: 'mu_save', onclick: async () => {
        say('', ''); const files = Array.from(file.files), ms = std.value === 'MSCIT', mediums = ms ? [null] : mcs.filter((c) => c.checked).map((c) => c.value);
        if (!std.value) return say('err', 'Please select the class.');
        if (!ms && !mediums.length) return say('err', 'Please tick at least one medium folder.');
        if (!ms && !subj.value) return say('err', 'Please select the subject folder.');
        if (!files.length) return say('err', 'Please choose the file or files.');
        const big = files.find((f) => f.size > MAX_FILE); if (big) return say('err', big.name + ' is larger than 50 MB. Please make it smaller.');
        if (mode2.value === 'selected' && !picker.ids().length) return say('err', 'Please select at least one student who may download, or choose another download option.');
        go2.disabled = true; let done = 0;
        try {
          for (const f of files) {
            say('info', 'Uploading ' + (done + 1) + ' of ' + files.length + ': ' + f.name);
            const path = newId() + '/' + safeName(f.name); await SB.upload('materials', path, f);
            try {
              const ttl = files.length === 1 && title.value.trim() ? title.value.trim() : f.name.replace(/\.[^.]+$/, '');
              const ins = await SB.insert('materials', mediums.map((md) => ({ title: ttl, subject: ms ? null : subj.value, chapter: chapter.value.trim() || null, category: cat.value, standard: std.value, medium: md, file_path: path, download_mode: mode2.value, created_by: SB.userId })));
              if (mode2.value === 'selected') await SB.insert('material_downloads', ins.flatMap((r) => picker.ids().map((sid) => ({ material_id: r.id, student_id: sid }))));
            } catch (e) { try { await SB.removeFiles('materials', [path]); } catch (x) { /* nothing more to do */ } throw e; }
            done++;
          }
          say('ok', done + (done === 1 ? ' file' : ' files') + ' added.'); file.value = ''; title.value = '';
          nav.std = std.value; await loadRows();
        } catch (e) { say('err', done + ' of ' + files.length + ' files were added. Stopped at a file: ' + errText(e)); }
        go2.disabled = false;
      } }, 'Upload');
      return h('div', { class: 'card' }, h('h3', {}, 'Add files'), h('div', { class: 'grid' }, field('Class', std), subjBox, field('Type', cat), field('Chapter', chapter), field('Title', title), field('Downloads', mode2)), medBox, pbox, h('div', { style: 'margin-top:10px' }, field('Files (PDF, image, Word, Excel...). You can choose many at once', file)), msg, h('div', { style: 'margin-top:10px' }, go2));
    }

    (async () => {
      try {
        if (isStu) { const s = await SB.select('students?select=standard,medium'); me = s && s[0]; if (!me) { box.replaceChildren(h('div', { class: 'msg info' }, 'No class found for your login.')); return; } nav.std = me.standard; if (me.medium) nav.medium = me.medium; await loadRows(); if (me.standard === 'MSCIT') { nav.medium = null; } }
        loaded = true; draw();
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    })();
    return h('div', {}, h('h2', {}, cfg.title), bar, box);
  }

  // ---- Test Series ----
  const QTYPES = ['MCQ', 'Odd one out', 'Correlation', 'True/False'];
  const TS_ALL = ['5', '6', '7', '8', '9', '10'];
  const tsStds = () => staffStds(TS_ALL);
  const LET = ['A', 'B', 'C', 'D'];
  const gradeOf = (p) => (p >= 90 ? 'A+' : p >= 80 ? 'A' : p >= 70 ? 'B+' : p >= 60 ? 'B' : p >= 50 ? 'C' : p >= 40 ? 'D' : 'E');
  const GRADE_NOTE = { 'A+': 'Excellent work. Keep it up.', A: 'Very good. A little more practice will make it perfect.', 'B+': 'Good. Revise the weaker chapters.', B: 'Good effort. Revise the weaker chapters.', C: 'Average. Focus on your weaker areas and ask us your doubts.', D: 'Below average. Please practise more and meet your teacher.', E: 'Needs attention. Please meet your teacher and revise the chapters.' };
  const mmss = (sec) => { sec = Math.max(0, Math.round(Number(sec) || 0)); return Math.floor(sec / 60) + ' min ' + (sec % 60) + ' s'; };
  const pct1 = (n) => String(Math.round(Number(n) * 10) / 10);

  // Turn the rows of an Excel / CSV file into questions. Problem rows are listed, not guessed.
  function parseQuestionRows(rows, defaultChapter) {
    if (!rows || rows.length < 2) throw new Error('The file has no questions.');
    const head = rows[0].map((x) => String(x == null ? '' : x).trim().toLowerCase());
    const col = (...names) => head.findIndex((x) => names.includes(x));
    const c = { chapter: col('chapter'), type: col('type', 'question type', 'qtype'), q: col('question'), a: col('a', 'option a', 'option 1'), b: col('b', 'option b', 'option 2'), c: col('c', 'option c', 'option 3'), d: col('d', 'option d', 'option 4'),
      ans: col('answer', 'correct answer', 'correct', 'ans'), exp: col('explanation', 'solution'), diff: col('difficulty', 'level'), marks: col('marks', 'mark') };
    if (c.q < 0 || c.ans < 0) throw new Error('The file needs the columns "Question" and "Answer" in the first row. Download the template to see all the columns.');
    const good = [], bad = [], seen = new Set();
    rows.slice(1).forEach((r, i) => {
      const line = i + 2, get = (k) => (c[k] < 0 || r[c[k]] == null ? '' : String(r[c[k]]).trim());
      const opts = ['a', 'b', 'c', 'd'].map(get), q = get('q'), ansRaw = get('ans');
      if (!q && !ansRaw && !opts.some(Boolean)) return;
      if (!q) return bad.push({ line, why: 'The question is empty.' });
      let t = get('type').toLowerCase(), type;
      if (!t) type = !opts.some(Boolean) && /^(true|false|t|f)$/i.test(ansRaw) ? 'True/False' : 'MCQ';
      else if (t.includes('odd')) type = 'Odd one out'; else if (t.includes('correl')) type = 'Correlation';
      else if (t.includes('true') || t.includes('false') || t === 'tf' || t === 't/f') type = 'True/False'; else if (t.includes('mcq') || t.includes('multiple')) type = 'MCQ';
      else return bad.push({ line, why: 'Unknown type "' + get('type') + '". Use MCQ, Odd one out, Correlation or True/False.' });
      let options, answer;
      if (type === 'True/False') {
        options = ['True', 'False'];
        if (/^t(rue)?$/i.test(ansRaw)) answer = 'True'; else if (/^f(alse)?$/i.test(ansRaw)) answer = 'False'; else return bad.push({ line, why: 'For True/False the answer must be True or False.' });
      } else {
        if (opts.some((o) => !o)) return bad.push({ line, why: 'All four options A, B, C and D are needed.' });
        options = opts;
        if (/^[a-d]$/i.test(ansRaw)) answer = ansRaw.toUpperCase(); else if (/^[1-4]$/.test(ansRaw)) answer = LET[Number(ansRaw) - 1];
        else { const k = opts.findIndex((o) => o.toLowerCase() === ansRaw.toLowerCase()); if (k >= 0 && ansRaw) answer = LET[k]; else return bad.push({ line, why: 'The answer must be A, B, C or D.' }); }
      }
      const chapter = get('chapter') || (defaultChapter || '').trim();
      if (!chapter) return bad.push({ line, why: 'The chapter is missing. Type the chapter name in the form or add a Chapter column.' });
      const mk = get('marks') ? Number(get('marks')) : 1;
      if (!(mk > 0 && mk <= 20)) return bad.push({ line, why: 'Marks must be a number above 0.' });
      const dd = get('diff').toLowerCase(), difficulty = dd.startsWith('e') ? 'Easy' : dd.startsWith('m') ? 'Medium' : dd.startsWith('h') ? 'Hard' : null;
      const key = chapter.toLowerCase() + '|' + q.toLowerCase() + '|' + options.join('~').toLowerCase();
      if (seen.has(key)) return bad.push({ line, why: 'This question is repeated in the file.' });
      seen.add(key);
      good.push({ line, chapter, qtype: type, question: q, options, answer, explanation: get('exp') || null, difficulty, marks: mk });
    });
    return { good, bad };
  }

  function questionTemplate() {
    downloadCsv('question-template.csv', ['Chapter', 'Type', 'Question', 'A', 'B', 'C', 'D', 'Answer', 'Explanation', 'Difficulty', 'Marks'], [
      ['Real numbers', 'MCQ', 'What is the HCF of 12 and 18?', '2', '3', '6', '9', 'C', 'The largest number dividing both is 6.', 'Easy', '1'],
      ['Real numbers', 'Odd one out', 'Find the odd one out.', '2', '3', '4', '5', 'C', '4 is not a prime number.', 'Easy', '1'],
      ['Real numbers', 'Correlation', 'Prime : 7 :: Composite : ?', '9', '11', '13', '17', 'A', '9 is composite.', 'Medium', '1'],
      ['Real numbers', 'True/False', 'The square root of 2 is a rational number.', '', '', '', '', 'False', 'It is irrational.', 'Easy', '1']]);
  }

  // ---- Test Series: Director ----
  function testSeriesScreen() {
    const root = h('div', {}), body = h('div', {});
    let tab = 'tests';
    const tabs = [['tests', 'Tests'], ['create', 'Create test'], ['bank', 'Question bank'], ['import', 'Import questions']];
    function bar() {
      return h('div', { class: 'row', style: 'margin:10px 0' }, tabs.map(([id, l]) => h('button', { class: 'btn ' + (tab === id ? '' : 'line'), onclick: () => { tab = id; draw(); } }, l)));
    }
    function draw() {
      root.replaceChildren(h('h2', {}, 'Test Series'), bar(), body);
      body.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      const f = { tests: testsTab, create: createTab, bank: bankTab, import: importTab }[tab];
      f(body, (t) => { tab = t; draw(); });
    }
    draw();
    return root;
  }
  const mediumSel = (id) => h('select', { id }, MEDIUMS.map((m) => h('option', { value: m }, m)));
  const stdSel = (id) => h('select', { id }, tsStds().map((s) => h('option', { value: s }, stdLabel(s))));
  const subjSel = (id) => h('select', { id });
  function fillSubj2(sel, std) { sel.replaceChildren(...subjectsFor(std).map((s) => h('option', { value: s }, s))); }

  async function importTab(box) {
    const std = stdSel('ti_std'); std.value = std.querySelector('option[value="10"]') ? '10' : std.options[0].value; const subj = subjSel('ti_subj'), chapter = h('input', { id: 'ti_chapter', placeholder: 'e.g. Real numbers (only if the file has no Chapter column)' });
    const mcs = MEDIUMS.map((md) => h('input', { type: 'checkbox', value: md })); mcs[2].checked = true;
    const file = h('input', { id: 'ti_file', type: 'file', accept: '.xlsx,.csv,.txt' }), out = h('div', {}), msg = h('div', {});
    const say = (k, t) => msg.replaceChildren(t ? h('div', { class: 'msg ' + k }, t) : '');
    fillSubj2(subj, std.value); std.addEventListener('change', () => fillSubj2(subj, std.value));
    let parsed = null;
    const check = h('button', { class: 'btn', id: 'ti_check' }, 'Check the file');
    check.addEventListener('click', async () => {
      say('', ''); out.replaceChildren(); parsed = null;
      const f = file.files[0]; if (!f) return say('err', 'Please choose the Excel or CSV file.');
      if (!mcs.some((c) => c.checked)) return say('err', 'Please tick at least one medium.');
      try {
        parsed = parseQuestionRows(await readTable(f), chapter.value);
        const { good, bad } = parsed, byT = {}; good.forEach((g) => { byT[g.qtype] = (byT[g.qtype] || 0) + 1; });
        const chs = [...new Set(good.map((g) => g.chapter))];
        const imp = h('button', { class: 'btn gold', id: 'ti_go', disabled: good.length ? null : '' }, 'Import ' + good.length + ' questions');
        imp.addEventListener('click', () => doImport(imp));
        out.replaceChildren(h('div', { class: 'card' },
          h('div', { class: 'msg ' + (good.length ? 'ok' : 'err') }, good.length + ' questions are ready' + (bad.length ? ', ' + bad.length + ' rows have a problem and will be skipped.' : '.')),
          good.length ? h('p', {}, QTYPES.filter((t) => byT[t]).map((t) => t + ': ' + byT[t]).join('   |   ')) : null,
          good.length ? h('p', {}, 'Chapters: ' + chs.join(', ')) : null,
          bad.length ? h('div', {}, h('b', {}, 'Rows with a problem'), h('ul', {}, bad.slice(0, 15).map((b) => h('li', {}, 'Row ' + b.line + ': ' + b.why)), bad.length > 15 ? h('li', {}, '... and ' + (bad.length - 15) + ' more.') : null)) : null,
          good.length ? h('div', { style: 'margin-top:6px' }, h('b', {}, 'First question'), h('p', {}, good[0].question), h('p', { style: 'color:var(--muted)' }, good[0].options.map((o, i) => (good[0].qtype === 'True/False' ? '' : LET[i] + '. ') + o).join('   ') + '   Answer: ' + good[0].answer)) : null,
          imp));
      } catch (e) { say('err', errText(e)); }
    });
    async function doImport(btn) {
      if (!parsed) return;
      btn.disabled = true; say('info', 'Importing...');
      try {
        const mediums = mcs.filter((c) => c.checked).map((c) => c.value); let added = 0, dup = 0;
        for (const md of mediums) {
          const have = new Set();
          for (const ch of [...new Set(parsed.good.map((g) => g.chapter))]) {
            const ex = (await SB.select('qbank?select=question,options&standard=eq.' + std.value + '&medium=eq.' + encodeURIComponent(md) + '&subject=eq.' + encodeURIComponent(subj.value) + '&chapter=eq.' + encodeURIComponent(ch))) || [];
            ex.forEach((x) => have.add(ch.toLowerCase() + '|' + x.question.toLowerCase() + '|' + (x.options || []).join('~').toLowerCase()));
          }
          const fresh = parsed.good.filter((g) => !have.has(g.chapter.toLowerCase() + '|' + g.question.toLowerCase() + '|' + g.options.join('~').toLowerCase()));
          dup += parsed.good.length - fresh.length;
          const rows = fresh.map((g) => ({ standard: std.value, medium: md, subject: subj.value, chapter: g.chapter, qtype: g.qtype, question: g.question, options: g.options, answer: g.answer, explanation: g.explanation, difficulty: g.difficulty, marks: g.marks }));
          for (let i = 0; i < rows.length; i += 100) { say('info', md + ': importing ' + Math.min(i + 100, rows.length) + ' of ' + rows.length + '...'); await SB.insert('qbank', rows.slice(i, i + 100)); }
          added += rows.length;
        }
        say('ok', added + ' questions added to the question bank' + (dup ? ' (' + dup + ' were already there and were skipped)' : '') + '.'); out.replaceChildren(); file.value = ''; parsed = null;
      } catch (e) { btn.disabled = false; say('err', errText(e)); }
    }
    box.replaceChildren(h('div', { class: 'card' }, h('h3', {}, 'Import questions from Excel'),
      h('p', { style: 'color:var(--muted)' }, 'One file can hold one chapter or many (add a Chapter column). Types: MCQ, Odd one out, Correlation (four options, one correct) and True/False.'),
      h('div', { class: 'grid' }, field('Class', std), field('Subject', subj), field('Chapter (if the file has no Chapter column)', chapter)),
      h('label', {}, 'Add the questions to these mediums'), h('div', { class: 'row', style: 'gap:14px;margin-bottom:8px' }, MEDIUMS.map((md, i) => h('label', { style: 'display:flex;gap:6px;align-items:center;margin:0;color:var(--ink)' }, mcs[i], md))),
      field('Excel (.xlsx) or CSV file', file), h('div', { class: 'row', style: 'margin-top:10px' }, check, h('button', { class: 'btn line', onclick: questionTemplate }, 'Download template')), msg), out);
  }

  async function bankTab(box) {
    const std = stdSel('tb_std'), med = mediumSel('tb_med'), list = h('div', {}); std.value = std.querySelector('option[value="10"]') ? '10' : std.options[0].value; med.value = 'English medium';
    let confirming = null;
    async function load() {
      list.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const rows = (await SB.rpc('bank_summary', { p_std: std.value, p_medium: med.value })) || [];
        if (!rows.length) return list.replaceChildren(h('div', { class: 'msg info' }, 'No questions yet for this class and medium. Use "Import questions".'));
        const by = {}; rows.forEach((r) => { ((by[r.subject] = by[r.subject] || {})[r.chapter] = by[r.subject][r.chapter] || {})[r.qtype] = Number(r.n); });
        list.replaceChildren(...Object.keys(by).map((sj) => h('div', { class: 'card' }, h('h3', {}, sj + ' (' + Object.values(by[sj]).reduce((a, o) => a + Object.values(o).reduce((x, y) => x + y, 0), 0) + ' questions)'),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Chapter', 'Total', ...QTYPES, ''].map((x) => h('th', {}, x)))),
            h('tbody', {}, Object.keys(by[sj]).map((ch) => { const o = by[sj][ch], key = sj + '|' + ch;
              return h('tr', {}, h('td', {}, ch), h('td', {}, String(Object.values(o).reduce((a, b) => a + b, 0))), QTYPES.map((t) => h('td', {}, String(o[t] || 0))),
                h('td', {}, confirming === key ? h('span', { class: 'row' }, h('button', { class: 'btn red', onclick: async () => { try { await SB.remove('qbank?standard=eq.' + std.value + '&medium=eq.' + encodeURIComponent(med.value) + '&subject=eq.' + encodeURIComponent(sj) + '&chapter=eq.' + encodeURIComponent(ch)); confirming = null; load(); } catch (e) { alert(errText(e)); } } }, 'Yes, delete'), h('button', { class: 'btn line', onclick: () => { confirming = null; load(); } }, 'No'))
                  : h('button', { class: 'btn line', onclick: () => { confirming = key; load(); } }, 'Delete chapter')));
            })))))));
        if (confirming) list.prepend(h('div', { class: 'msg err' }, 'Deleting a chapter removes its questions. Tests already made from them will lose those questions.'));
      } catch (e) { list.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    std.addEventListener('change', () => { confirming = null; load(); }); med.addEventListener('change', () => { confirming = null; load(); });
    box.replaceChildren(h('div', { class: 'grid' }, field('Class', std), field('Medium', med)), list); load();
  }

  async function createTab(box, go) {
    const std = stdSel('tc_std'), med = mediumSel('tc_med'), subj = subjSel('tc_subj'), count = h('input', { id: 'tc_count', type: 'number', min: '1', value: '50' }), mins = h('input', { id: 'tc_min', type: 'number', min: '1', value: '60' }), title = h('input', { id: 'tc_title', placeholder: 'Leave empty for an automatic title' });
    std.value = std.querySelector('option[value="10"]') ? '10' : std.options[0].value; med.value = 'English medium'; fillSubj2(subj, std.value);
    const chBox = h('div', {}), msg = h('div', {}); let chs = [], allBox = null, boxes = [];
    async function loadCh() {
      chBox.replaceChildren(h('div', { class: 'msg info' }, 'Loading chapters...'));
      try {
        const rows = ((await SB.rpc('bank_summary', { p_std: std.value, p_medium: med.value })) || []).filter((r) => r.subject === subj.value);
        const m = {}; rows.forEach((r) => { m[r.chapter] = (m[r.chapter] || 0) + Number(r.n); }); chs = Object.keys(m).map((c) => [c, m[c]]);
        if (!chs.length) { boxes = []; return chBox.replaceChildren(h('div', { class: 'msg info' }, 'No questions in the bank for this class, medium and subject yet. Import them first.')); }
        allBox = h('input', { type: 'checkbox' }); allBox.checked = true;
        boxes = chs.map(([c]) => { const b = h('input', { type: 'checkbox', value: c }); b.checked = true; return b; });
        allBox.addEventListener('change', () => boxes.forEach((b) => { b.checked = allBox.checked; }));
        boxes.forEach((b) => b.addEventListener('change', () => { allBox.checked = boxes.every((x) => x.checked); }));
        chBox.replaceChildren(h('label', {}, 'Chapters in this test'), h('label', { style: 'display:flex;gap:8px;align-items:center;color:var(--ink);margin:0 0 4px' }, allBox, h('b', {}, 'All chapters (' + chs.reduce((a, c) => a + c[1], 0) + ' questions)')),
          ...chs.map(([c, n], i) => h('label', { style: 'display:flex;gap:8px;align-items:center;color:var(--ink);margin:0 0 2px 14px' }, boxes[i], c + ' (' + n + ')')));
      } catch (e) { chBox.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    std.addEventListener('change', () => { fillSubj2(subj, std.value); loadCh(); }); med.addEventListener('change', loadCh); subj.addEventListener('change', loadCh);
    const make = h('button', { class: 'btn gold', id: 'tc_make' }, 'Create test');
    make.addEventListener('click', async () => {
      msg.replaceChildren();
      const sel = boxes.filter((b) => b.checked).map((b) => b.value), n = Number(count.value), m = Number(mins.value);
      const err = (t) => msg.replaceChildren(h('div', { class: 'msg err' }, t));
      if (!boxes.length) return err('There are no questions to make a test from.');
      if (!sel.length) return err('Please tick at least one chapter.');
      if (!(n >= 1 && n <= 200) || !Number.isInteger(n)) return err('Number of questions must be a whole number from 1 to 200.');
      if (!(m >= 1 && m <= 300) || !Number.isInteger(m)) return err('Minutes must be a whole number from 1 to 300.');
      const avail = chs.filter(([c]) => sel.includes(c)).reduce((a, c) => a + c[1], 0);
      if (n > avail) return err('Only ' + avail + ' questions are available in the chapters you ticked. Lower the number or tick more chapters.');
      const all = sel.length === chs.length, name = title.value.trim() || (subj.value + ' - ' + (all ? 'All chapters' : sel.length === 1 ? sel[0] : sel.length + ' chapters') + ' (' + n + ' questions)');
      make.disabled = true;
      try { await SB.rpc('create_random_test', { p_title: name, p_standard: std.value, p_medium: med.value, p_subject: subj.value, p_chapters: all ? [] : sel, p_count: n, p_minutes: m }); msg.replaceChildren(h('div', { class: 'msg ok' }, 'Test created. Students of ' + stdLabel(std.value) + ' (' + med.value + ') can see it now.')); make.disabled = false; setTimeout(() => go('tests'), 900); }
      catch (e) { make.disabled = false; err(errText(e)); }
    });
    box.replaceChildren(h('div', { class: 'card' }, h('h3', {}, 'Create a random test'),
      h('p', { style: 'color:var(--muted)' }, 'The questions are picked at random from the chapters you tick, from all four types. Every test you create gets its own random set.'),
      h('div', { class: 'grid' }, field('Class', std), field('Medium', med), field('Subject', subj), field('Number of questions', count), field('Time (minutes)', mins), field('Title (optional)', title)), chBox, msg, make)); loadCh();
  }

  async function testsTab(box, go) {
    const stdF = h('select', { id: 'tt_std' }, h('option', { value: '' }, 'All classes'), tsStds().map((s) => h('option', { value: s }, stdLabel(s))));
    const list = h('div', {}); let rows = [], confirming = null, names = true;
    const namesBox = h('input', { type: 'checkbox', id: 'tt_names' });
    function draw() {
      const rs2 = rows.filter((t) => !stdF.value || t.standard === stdF.value);
      list.replaceChildren(h('p', { style: 'color:var(--muted)' }, rs2.length + ' tests'), ...rs2.map((t) => h('div', { class: 'card' },
        h('b', {}, t.title), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, [stdLabel(t.standard), t.medium, t.subject, t.kind, t.question_ids.length + ' questions', t.duration_min + ' min', nz(t.total_marks) + ' marks'].join('  |  ')),
        h('div', { class: 'row' }, h('span', { class: 'pill' + (t.active ? '' : ' bad') }, t.active ? 'Visible to students' : 'Hidden'),
          h('button', { class: 'btn', onclick: () => results(t) }, 'Results'),
          h('button', { class: 'btn line', onclick: async () => { try { await SB.update('tests?id=eq.' + t.id, { active: !t.active }); t.active = !t.active; draw(); } catch (e) { alert(errText(e)); } } }, t.active ? 'Hide' : 'Show'),
          confirming === t.id ? h('span', { class: 'row' }, h('button', { class: 'btn red', onclick: async () => { try { await SB.remove('tests?id=eq.' + t.id); rows = rows.filter((x) => x.id !== t.id); confirming = null; draw(); } catch (e) { alert(errText(e)); } } }, 'Yes, delete with its results'), h('button', { class: 'btn line', onclick: () => { confirming = null; draw(); } }, 'No'))
            : h('button', { class: 'btn line', onclick: () => { confirming = t.id; draw(); } }, 'Delete')))));
    }
    async function results(t) {
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading results...'));
      try {
        const rk = (await SB.rpc('test_ranks', { p_test: t.id })) || [];
        const back = h('button', { class: 'btn line', onclick: () => go('tests') }, 'Back to tests');
        if (!rk.length) return box.replaceChildren(h('div', { class: 'row' }, back), h('h3', {}, t.title), h('div', { class: 'msg info' }, 'No student has submitted this test yet.'));
        const ids = rk.map((r) => r.student_id);
        const [studs, att, qs] = await Promise.all([SB.select('students?select=id,roll_no,full_name&id=in.(' + ids.join(',') + ')'), SB.select('attempts?select=student_id,answers&test_id=eq.' + t.id),
          SB.select('qbank?select=id,chapter,qtype,question,answer&id=in.(' + t.question_ids.join(',') + ')')]);
        const sm = {}; (studs || []).forEach((s) => { sm[s.id] = s; });
        const right = {}, tried = {}; (qs || []).forEach((q) => { right[q.id] = 0; tried[q.id] = 0; });
        (att || []).forEach((a) => { (qs || []).forEach((q) => { tried[q.id]++; if ((a.answers || {})[q.id] === q.answer) right[q.id]++; }); });
        const chap = {}; (qs || []).forEach((q) => { const c = (chap[q.chapter] = chap[q.chapter] || { r: 0, t: 0 }); c.r += right[q.id]; c.t += tried[q.id]; });
        const hard = (qs || []).map((q) => ({ q, p: tried[q.id] ? (100 * right[q.id]) / tried[q.id] : 0 })).sort((a, b) => a.p - b.p).slice(0, 5);
        let again = null;
        const tbl = () => h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Rank', 'Roll', 'Name', 'Score', '%', 'Time', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, rk.map((r) => { const s = sm[r.student_id] || {}; return h('tr', {}, h('td', {}, String(r.rank)), h('td', {}, s.roll_no || ''), h('td', {}, s.full_name || ''), h('td', {}, nz(r.score) + ' / ' + nz(r.total)), h('td', {}, pct1(r.percent) + '%'), h('td', {}, mmss(r.seconds_taken)),
            h('td', {}, again === r.student_id ? h('span', { class: 'row' }, h('button', { class: 'btn red', onclick: async () => { try { await SB.remove('attempts?test_id=eq.' + t.id + '&student_id=eq.' + r.student_id); results(t); } catch (e) { alert(errText(e)); } } }, 'Yes, remove result'), h('button', { class: 'btn line', onclick: () => { again = null; paint(); } }, 'No'))
              : h('button', { class: 'btn line', onclick: () => { again = r.student_id; paint(); } }, 'Allow another attempt'))); }))));
        const wrap = h('div', {});
        const paint = () => wrap.replaceChildren(tbl());
        paint();
        box.replaceChildren(h('div', { class: 'row' }, back), h('h3', {}, t.title), h('p', { style: 'color:var(--muted)' }, rk.length + ' students have submitted. Highest ' + nz(Math.max(...rk.map((r) => Number(r.score)))) + ' of ' + nz(rk[0].total) + '.'), wrap,
          h('div', { class: 'card' }, h('h3', {}, 'Chapter-wise, whole class'), Object.keys(chap).map((c) => { const p = chap[c].t ? (100 * chap[c].r) / chap[c].t : 0; return tsBar(c, p, pct1(p) + '%'); })),
          h('div', { class: 'card' }, h('h3', {}, 'Questions most students got wrong'), hard.map((x) => h('div', { style: 'margin:0 0 8px' }, h('b', {}, pct1(x.p) + '% correct'), h('div', {}, x.q.question), h('div', { style: 'color:var(--muted);font-size:13px' }, x.q.chapter + ' | ' + x.q.qtype + ' | Answer: ' + x.q.answer)))));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    try {
      rows = (await SB.select('tests?select=*&order=created_at.desc')) || [];
      const st = await SB.select('settings?select=value&key=eq.show_leaderboard_names'); names = !(st && st[0] && st[0].value === false);
    } catch (e) { return box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    namesBox.checked = names;
    namesBox.addEventListener('change', async () => { try { await SB.upsert('settings', [{ key: 'show_leaderboard_names', value: namesBox.checked }], 'key'); } catch (e) { alert(errText(e)); namesBox.checked = !namesBox.checked; } });
    stdF.addEventListener('change', draw);
    box.replaceChildren(h('div', { class: 'grid' }, field('Show tests of', stdF)), h('label', { class: 'check', style: 'align-items:center' }, namesBox, 'Show the names of the top 3 students on the result page'),
      rows.length ? list : h('div', { class: 'msg info' }, 'No tests yet. Use "Create test" after importing questions.')); draw();
  }

  const tsBar = (label, p, text) => h('div', { class: 'ts-bar' }, h('div', { class: 'ts-bl' }, h('span', {}, label), h('b', {}, text)), h('div', { class: 'ts-track' }, h('i', { style: 'width:' + Math.max(0, Math.min(100, p)) + '%' })));

  // ---- Test Series: student ----
  function myTestsScreen() {
    const root = h('div', {}), box = h('div', {});
    root.append(h('h2', {}, 'Test Series'), box);
    const keyOf = (id) => 'sk_test_' + id;
    const store = { get(id) { try { return JSON.parse(sessionStorage.getItem(keyOf(id)) || 'null'); } catch (e) { return null; } }, set(id, v) { try { sessionStorage.setItem(keyOf(id), JSON.stringify(v)); } catch (e) { /* the test still works */ } }, del(id) { try { sessionStorage.removeItem(keyOf(id)); } catch (e) { /* nothing to remove */ } } };
    async function list() {
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading tests...'));
      try {
        const [tests, atts] = await Promise.all([SB.select('tests?select=id,title,subject,chapters,kind,duration_min,total_marks,question_ids&active=eq.true&order=created_at.desc'), SB.select('attempts?select=test_id,score,total')]);
        const done = {}; (atts || []).forEach((a) => { done[a.test_id] = a; });
        if (!(tests || []).length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No tests are available for you yet.'));
        const todo = tests.filter((t) => !done[t.id]), finished = tests.filter((t) => done[t.id]);
        const card = (t) => h('div', { class: 'card' }, h('b', {}, t.title), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, [t.subject, t.question_ids.length + ' questions', t.duration_min + ' minutes', nz(t.total_marks) + ' marks'].join('  |  ')),
          done[t.id] ? h('div', { class: 'row' }, h('b', {}, 'Score ' + nz(done[t.id].score) + ' / ' + nz(done[t.id].total)), h('button', { class: 'btn', onclick: () => result(t) }, 'View result'))
            : h('button', { class: 'btn gold', onclick: () => intro(t) }, store.get(t.id) ? 'Continue test' : 'Start test'));
        box.replaceChildren(todo.length ? h('h3', {}, 'To attempt') : null, ...todo.map(card), finished.length ? h('h3', {}, 'Done') : null, ...finished.map(card));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function intro(t) {
      if (store.get(t.id)) return run(t);
      box.replaceChildren(h('button', { class: 'btn line', onclick: list }, 'Back'), h('div', { class: 'card' }, h('h3', {}, t.title),
        h('p', {}, t.question_ids.length + ' questions, ' + nz(t.total_marks) + ' marks, ' + t.duration_min + ' minutes.'),
        h('ul', {}, h('li', {}, 'You can attempt this test only once.'), h('li', {}, 'The timer starts when you press Start and does not stop. When time ends, your answers are submitted.'), h('li', {}, 'You can go back and change answers before you submit. Unanswered questions get no marks and nothing is cut for wrong answers.')),
        h('button', { class: 'btn gold', id: 'ts_start', onclick: () => run(t) }, 'Start test')));
    }
    async function run(t) {
      box.replaceChildren(h('div', { class: 'msg info' }, 'Opening the test...'));
      let qs;
      try { qs = (await SB.rpc('open_test', { p_test: t.id })) || []; } catch (e) { if (/Already submitted/i.test(errText(e))) { store.del(t.id); return result(t); } return box.replaceChildren(h('button', { class: 'btn line', onclick: list }, 'Back'), h('div', { class: 'msg err' }, errText(e))); }
      let st = store.get(t.id); if (!st || !st.start) { st = { start: Date.now(), answers: {} }; store.set(t.id, st); }
      let i = 0, ending = false, timer = null;
      const qEl = h('div', { class: 'card' }), pal = h('div', { class: 'ts-pal' }), tEl = h('b', { id: 'ts_timer' }), head = h('div', { class: 'ts-head' }, h('span', {}, t.title), tEl), msg = h('div', {});
      const left = () => Math.round(t.duration_min * 60 - (Date.now() - st.start) / 1000);
      const tick = () => {
        if (!document.body.contains(tEl)) { clearInterval(timer); return; }
        const l = left(); tEl.textContent = Math.floor(Math.max(l, 0) / 60) + ':' + String(Math.max(l, 0) % 60).padStart(2, '0'); tEl.className = l < 300 ? 'low' : '';
        if (l <= 0 && !ending) { clearInterval(timer); submit(true); }
      };
      function paint() {
        const q = qs[i], mine = st.answers[q.id];
        const opts = q.qtype === 'True/False' ? q.options.map((o) => [o, o]) : q.options.map((o, k) => [LET[k], LET[k] + '.  ' + o]);
        qEl.replaceChildren(h('div', { style: 'color:var(--muted);margin-bottom:6px' }, 'Question ' + (i + 1) + ' of ' + qs.length + '   |   ' + q.qtype + '   |   ' + nz(q.marks) + (Number(q.marks) === 1 ? ' mark' : ' marks')),
          h('div', { class: 'ts-q' }, q.question), ...opts.map(([v, label]) => h('button', { class: 'ts-opt' + (mine === v ? ' on' : ''), onclick: () => { st.answers[q.id] = v; store.set(t.id, st); paint(); } }, label)),
          h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn line', disabled: i === 0 ? '' : null, onclick: () => { i--; paint(); } }, 'Previous'), h('button', { class: 'btn line', onclick: () => { delete st.answers[q.id]; store.set(t.id, st); paint(); } }, 'Clear answer'),
            i < qs.length - 1 ? h('button', { class: 'btn', onclick: () => { i++; paint(); } }, 'Next') : h('button', { class: 'btn gold', onclick: confirm }, 'Finish test')));
        pal.replaceChildren(...qs.map((x, k) => h('button', { class: 'ts-n' + (k === i ? ' cur' : '') + (st.answers[x.id] ? ' done' : ''), onclick: () => { i = k; paint(); } }, String(k + 1))));
      }
      function confirm() {
        const n = qs.filter((x) => st.answers[x.id]).length;
        msg.replaceChildren(h('div', { class: 'card', style: 'border:2px solid var(--gold)' }, h('b', {}, 'You have answered ' + n + ' of ' + qs.length + ' questions' + (n < qs.length ? ' (' + (qs.length - n) + ' not answered).' : '.')), h('p', {}, 'Submit the test now? You cannot change anything after this.'),
          h('div', { class: 'row' }, h('button', { class: 'btn gold', id: 'ts_yes', onclick: () => submit(false) }, 'Yes, submit'), h('button', { class: 'btn line', onclick: () => msg.replaceChildren() }, 'Go back'))));
        msg.scrollIntoView({ behavior: 'smooth' });
      }
      async function submit(auto) {
        if (ending) return; ending = true; clearInterval(timer);
        box.replaceChildren(h('div', { class: 'msg info' }, auto ? 'Time is over. Submitting your answers...' : 'Submitting...'));
        try {
          await SB.rpc('submit_test', { p_test: t.id, p_answers: st.answers, p_seconds: Math.min(Math.round((Date.now() - st.start) / 1000), t.duration_min * 60) });
          store.del(t.id); result(t);
        } catch (e) {
          if (/Already submitted/i.test(errText(e))) { store.del(t.id); return result(t); }
          ending = false; box.replaceChildren(h('div', { class: 'msg err' }, errText(e) + ' Your answers are safe on this phone. Check the internet and press Try again.'), h('button', { class: 'btn gold', onclick: () => submit(false) }, 'Try again'));
        }
      }
      box.replaceChildren(head, qEl, pal, msg); paint(); tick(); timer = setInterval(tick, 1000);
    }
    async function result(t) {
      box.replaceChildren(h('div', { class: 'msg info' }, 'Preparing your result...'));
      try {
        const [an, rv] = await Promise.all([SB.rpc('test_analysis', { p_test: t.id }), SB.rpc('test_review', { p_test: t.id })]);
        box.replaceChildren(resultNode(t, an, rv || [], list));
      } catch (e) { box.replaceChildren(h('button', { class: 'btn line', onclick: list }, 'Back'), h('div', { class: 'msg err' }, errText(e))); }
    }
    list();
    return root;
  }

  // The result page: score, accuracy, rank, grade, chapter-wise analysis and the answers.
  function resultNode(t, an, rv, back) {
    const total = rv.length, att = an.correct + an.wrong, acc = att ? (100 * an.correct) / att : 0, g = gradeOf(Number(an.percent));
    const byT = {}; rv.forEach((r) => { const o = (byT[r.qtype] = byT[r.qtype] || { c: 0, w: 0, s: 0 }); if (!r.your_answer) o.s++; else if (r.your_answer === r.right_answer) o.c++; else o.w++; });
    const byC = {}; rv.forEach((r) => { const o = (byC[r.chapter] = byC[r.chapter] || { c: 0, n: 0 }); o.n++; if (r.your_answer === r.right_answer) o.c++; });
    const byD = {}; rv.forEach((r) => { if (r.difficulty) { const o = (byD[r.difficulty] = byD[r.difficulty] || { c: 0, n: 0 }); o.n++; if (r.your_answer === r.right_answer) o.c++; } });
    const dot = (cls, label, n) => h('div', { class: 'ts-line' }, h('span', { class: 'ts-dot ' + cls }), h('span', {}, label), h('b', {}, String(n)));
    const stack = (o) => { const n = o.c + o.w + o.s || 1; return h('div', { class: 'ts-stack' }, h('i', { class: 'g', style: 'width:' + (100 * o.c) / n + '%' }), h('i', { class: 'r', style: 'width:' + (100 * o.w) / n + '%' }), h('i', { class: 'n', style: 'width:' + (100 * o.s) / n + '%' })); };
    let filt = 'all'; const revBox = h('div', {}), fb = h('div', { class: 'row', style: 'margin:6px 0' });
    const paintRev = () => {
      fb.replaceChildren(...[['all', 'All'], ['wrong', 'Wrong'], ['skipped', 'Not answered']].map(([id, l]) => h('button', { class: 'btn ' + (filt === id ? '' : 'line'), onclick: () => { filt = id; paintRev(); } }, l)));
      const rows = rv.filter((r) => filt === 'all' || (filt === 'wrong' && r.your_answer && r.your_answer !== r.right_answer) || (filt === 'skipped' && !r.your_answer));
      revBox.replaceChildren(...(rows.length ? rows.map((r) => h('div', { class: 'ts-rv' }, h('div', { style: 'color:var(--muted);font-size:13px' }, 'Q' + r.ord + '  |  ' + r.chapter + '  |  ' + r.qtype),
        h('div', { class: 'ts-q' }, r.question),
        ...r.options.map((o, k) => { const v = r.qtype === 'True/False' ? o : LET[k], isR = v === r.right_answer, isY = v === r.your_answer;
          return h('div', { class: 'ts-ro' + (isR ? ' right' : isY ? ' wrong' : '') }, (r.qtype === 'True/False' ? '' : v + '.  ') + o + (isR ? '   (correct answer)' : '') + (isY && !isR ? '   (your answer)' : '')); }),
        !r.your_answer ? h('div', { style: 'color:var(--muted)' }, 'You did not answer this question.') : null, r.explanation ? h('div', { class: 'msg info', style: 'margin-top:6px' }, r.explanation) : null)) : [h('div', { class: 'msg info' }, 'Nothing to show here.')]));
    };
    paintRev();
    return h('div', { class: 'ts-res' }, h('div', { class: 'row' }, h('button', { class: 'btn line', onclick: back }, 'Back to tests')), h('h3', {}, t.title),
      h('div', { class: 'card ts-c' }, h('div', { class: 'ts-k' }, 'SCORE'), h('div', { class: 'ts-big' }, nz(an.score)), h('div', { class: 'ts-k' }, 'OUT OF ' + nz(an.total)), h('div', { style: 'margin:6px 0' }, 'Time taken: ' + mmss(an.seconds)),
        tsBar('Score', Number(an.percent), pct1(an.percent) + '%'), h('div', { class: 'ts-k', style: 'margin-bottom:10px' }, 'Accuracy of the questions you answered: ' + pct1(acc) + '%'),
        dot('q', 'Total questions', total), dot('g', 'Correct answers', an.correct), dot('r', 'Incorrect answers', an.wrong), dot('n', 'Not answered', an.skipped)),
      h('div', { class: 'card' }, h('h3', {}, 'Summary by question type'), Object.keys(byT).map((k) => h('div', { style: 'margin-bottom:8px' }, h('div', { class: 'ts-bl' }, h('span', {}, k), h('span', { style: 'color:var(--muted)' }, byT[k].c + ' correct, ' + byT[k].w + ' wrong, ' + byT[k].s + ' not answered')), stack(byT[k])))),
      h('div', { class: 'card' }, h('h3', {}, 'Your rank'), h('div', { class: 'ts-two' }, h('div', {}, h('div', { class: 'ts-k' }, 'RANK'), h('div', { class: 'ts-big2' }, an.rank + ' / ' + an.attempted)), h('div', {}, h('div', { class: 'ts-k' }, 'PERCENTILE'), h('div', { class: 'ts-big2' }, pct1(an.percentile)))),
        (an.leaderboard || []).length ? h('div', { style: 'margin-top:8px' }, h('div', { class: 'ts-k' }, 'LEADERBOARD'), an.leaderboard.map((l) => h('div', { class: 'ts-lb' }, h('span', { class: 'ts-medal m' + Math.min(l.rank, 3) }, String(l.rank)), h('span', { style: 'flex:1' }, l.name), h('span', {}, nz(l.score) + ' marks'), h('span', { style: 'color:var(--muted)' }, mmss(l.seconds))))) : null),
      h('div', { class: 'card' }, h('div', { class: 'ts-two' }, h('div', {}, h('div', { class: 'ts-k' }, 'YOUR GRADE'), h('div', { class: 'ts-big2' }, g)), h('div', {}, h('div', { class: 'ts-k' }, 'HIGHEST MARKS'), h('div', { class: 'ts-big2' }, nz(an.highest))), h('div', {}, h('div', { class: 'ts-k' }, 'AVERAGE MARKS'), h('div', { class: 'ts-big2' }, nz(an.average)))),
        h('p', { style: 'margin:8px 0 0' }, GRADE_NOTE[g])),
      h('div', { class: 'card' }, h('h3', {}, 'Chapter-wise'), Object.keys(byC).map((c) => tsBar(c + '  (' + byC[c].c + ' of ' + byC[c].n + ')', (100 * byC[c].c) / byC[c].n, pct1((100 * byC[c].c) / byC[c].n) + '%')),
        Object.keys(byC).length > 1 ? h('p', { style: 'color:var(--muted);margin:6px 0 0' }, 'Revise first: ' + Object.keys(byC).sort((a, b) => byC[a].c / byC[a].n - byC[b].c / byC[b].n)[0]) : null),
      Object.keys(byD).length ? h('div', { class: 'card' }, h('h3', {}, 'By difficulty'), ['Easy', 'Medium', 'Hard'].filter((d) => byD[d]).map((d) => tsBar(d + '  (' + byD[d].c + ' of ' + byD[d].n + ')', (100 * byD[d].c) / byD[d].n, pct1((100 * byD[d].c) / byD[d].n) + '%'))) : null,
      h('div', { class: 'card' }, h('h3', {}, 'Your answers'), fb, revBox));
  }

  // ---- Mission Board: a daily paper that shows and hides itself at the times the Director sets ----
  const MB_STDS = ['5', '6', '7', '8', '9', '10'];
  const ARCH_MODES = [['none', 'Disappears for everyone when the time ends'], ['all', 'Stays visible to all students of the class after the time ends'], ['selected', 'Stays visible only to the students I select after the time ends']];
  const pad2 = (n) => String(n).padStart(2, '0');
  const dtLocal = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  const fmtDT = (iso) => new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });
  // a clear date + hour + minute + AM/PM picker (the browser's own time box hides AM/PM on some computers)
  function ampmPicker(d, id) {
    const date = h('input', { type: 'date', id: id + '_d', value: d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()), style: 'flex:1 1 150px;width:auto' });
    const hr = h('select', { id: id + '_h', style: 'flex:0 0 72px;width:auto' }, Array.from({ length: 12 }, (_, i) => h('option', { value: String(i + 1) }, String(i + 1))));
    const mins = []; for (let m = 0; m < 60; m += 5) mins.push(m); if (!mins.includes(d.getMinutes())) { mins.push(d.getMinutes()); mins.sort((x, y) => x - y); }
    const mn = h('select', { id: id + '_m', style: 'flex:0 0 72px;width:auto' }, mins.map((m) => h('option', { value: pad2(m) }, pad2(m))));
    const ap = h('select', { id: id + '_a', style: 'flex:0 0 76px;width:auto' }, h('option', { value: 'AM' }, 'AM'), h('option', { value: 'PM' }, 'PM'));
    hr.value = String(d.getHours() % 12 || 12); mn.value = pad2(d.getMinutes()); ap.value = d.getHours() >= 12 ? 'PM' : 'AM';
    const note = h('div', { style: 'color:var(--muted);font-size:13px;margin-top:4px' });
    const get = () => { if (!date.value) return ''; return date.value + 'T' + pad2((Number(hr.value) % 12) + (ap.value === 'PM' ? 12 : 0)) + ':' + mn.value; };
    const say = () => { const v = get(); note.textContent = v ? new Date(v).toLocaleString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }) : 'Choose the date'; };
    [date, hr, mn, ap].forEach((x) => x.addEventListener('change', say)); say();
    return { node: h('div', {}, h('div', { class: 'row', style: 'gap:6px;align-items:center;flex-wrap:wrap' }, date, hr, h('b', {}, ':'), mn, ap), note), get value() { return get(); } };
  }
  const dayLabel = (n) => 'Day ' + pad2(n);
  const mbStatus = (p) => { const t = Date.now(); return t < new Date(p.show_at) ? 'Scheduled' : t < new Date(p.hide_at) ? 'Live' : 'Ended'; };
  const mbDetail = (p) => [p.subject, p.kind, p.kind === 'Chapter-wise' && p.chapters && p.chapters.length ? 'Chapters: ' + p.chapters.join(', ') : null, p.total_marks ? nz(p.total_marks) + ' marks' : null].filter(Boolean).join('  |  ');
  const mbName = (p) => dayLabel(p.day_no) + ' - ' + p.title;

  function missionBoardScreen() {
    const root = h('div', {}), box = h('div', {}), bar = h('div', { class: 'row', style: 'margin:8px 0 12px' });
    let tab = 'list';
    const tabs = [['list', 'Papers'], ['add', 'Add paper']];
    const drawBar = () => bar.replaceChildren(...tabs.map(([k, l]) => h('button', { class: 'btn' + (tab === k ? '' : ' line'), onclick: () => { tab = k; drawBar(); draw(); } }, l)));
    const draw = () => { box.replaceChildren(); (tab === 'list' ? mbList : mbAdd)(box, () => { tab = 'list'; drawBar(); draw(); }); };
    root.append(h('h2', {}, 'Mission Board'), bar, box); drawBar(); draw();
    return root;
  }

  async function mbList(box) {
    const std = h('select', { id: 'mb_fstd' }, h('option', { value: '' }, 'All classes'), MB_STDS.map((s) => h('option', { value: s }, stdLabel(s)))), holder = h('div', {});
    box.append(field('Show papers of', std), holder);
    async function load() {
      holder.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const rows = (await SB.select('mission_papers?select=*&order=show_at.desc' + (std.value ? '&standard=eq.' + std.value : ''))) || [];
        if (!rows.length) return holder.replaceChildren(h('div', { class: 'msg info' }, 'No papers yet. Use "Add paper" to schedule the first one.'));
        holder.replaceChildren(h('div', { style: 'color:var(--muted);margin:8px 0' }, rows.length + ' papers'), ...rows.map(card));
      } catch (e) { holder.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function card(p) {
      const extra = h('div', {}), st = mbStatus(p);
      return h('div', { class: 'card' }, h('b', {}, mbName(p)),
        h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 4px' }, stdLabel(p.standard) + '  |  ' + mbDetail(p)),
        h('div', { style: 'font-size:13px;margin-bottom:8px' }, 'Shows ' + fmtDT(p.show_at) + '  |  Hides ' + fmtDT(p.hide_at)),
        h('div', { class: 'row' }, h('span', { class: 'pill' + (st === 'Ended' ? ' bad' : '') }, st),
          p.file_path ? h('button', { class: 'btn line', onclick: () => openViewer(mbName(p), p.file_path, true) }, 'Open') : null,
          h('button', { class: 'btn line', onclick: () => timesPanel(p, extra) }, 'Change time'),
          h('button', { class: 'btn line', onclick: () => accessPanel(p, extra) }, 'Access'),
          h('button', { class: 'btn line', onclick: () => extra.replaceChildren(h('div', { style: 'margin-top:10px' }, staffSheets('mission', p, mbName(p)), h('button', { class: 'btn line', style: 'margin-top:8px', onclick: () => extra.replaceChildren() }, 'Close'))) }, 'Answer key and checking'),
          h('button', { class: 'btn line', onclick: () => askDelete(p, extra) }, 'Delete')), extra);
    }
    function timesPanel(p, extra) {
      const a = ampmPicker(new Date(p.show_at), 'mt_show'), b = ampmPicker(new Date(p.hide_at), 'mt_hide'), msg = h('div', {});
      extra.replaceChildren(h('div', { style: 'margin-top:10px' }, h('div', { class: 'grid' }, field('Show from', a.node), field('Hide at', b.node)), msg, h('div', { class: 'row', style: 'margin-top:8px' },
        h('button', { class: 'btn gold', onclick: async () => {
          if (!a.value || !b.value) return msg.replaceChildren(h('div', { class: 'msg err' }, 'Please set both times.'));
          if (new Date(b.value) <= new Date(a.value)) return msg.replaceChildren(h('div', { class: 'msg err' }, 'The hide time must be after the show time.'));
          try { await SB.update('mission_papers?id=eq.' + p.id, { show_at: new Date(a.value).toISOString(), hide_at: new Date(b.value).toISOString() }); load(); } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
        } }, 'Save'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'Cancel'))));
    }
    async function accessPanel(p, extra) {
      extra.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const cur = (await SB.select('mission_access?select=student_id,kind&paper_id=eq.' + p.id)) || [];
        const pd = studentPicker(cur.filter((x) => x.kind === 'download').map((x) => x.student_id)), pa = studentPicker(cur.filter((x) => x.kind === 'archive').map((x) => x.student_id));
        const sd = h('select', {}, MODES.map(([v, l]) => h('option', { value: v }, l))), sa = h('select', {}, ARCH_MODES.map(([v, l]) => h('option', { value: v }, l)));
        const bd = h('div', { hidden: true }, pd.node), ba = h('div', { hidden: true }, pa.node), msg = h('div', {});
        sd.value = p.download_mode; sa.value = p.archive_mode;
        const sync = () => { bd.hidden = sd.value !== 'selected'; ba.hidden = sa.value !== 'selected'; }; sd.addEventListener('change', sync); sa.addEventListener('change', sync); sync();
        await pd.load(p.standard); await pa.load(p.standard);
        extra.replaceChildren(h('div', { style: 'margin-top:10px' }, field('Who can download this paper?', sd), bd, field('After the time ends', sa), ba, msg, h('div', { class: 'row', style: 'margin-top:8px' },
          h('button', { class: 'btn gold', onclick: async () => {
            try {
              await SB.update('mission_papers?id=eq.' + p.id, { download_mode: sd.value, archive_mode: sa.value });
              await SB.remove('mission_access?paper_id=eq.' + p.id);
              const rows = [].concat(sd.value === 'selected' ? pd.ids().map((sid) => ({ paper_id: p.id, student_id: sid, kind: 'download' })) : [], sa.value === 'selected' ? pa.ids().map((sid) => ({ paper_id: p.id, student_id: sid, kind: 'archive' })) : []);
              if (rows.length) await SB.insert('mission_access', rows);
              load();
            } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
          } }, 'Save'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'Cancel'))));
      } catch (e) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function askDelete(p, extra) {
      extra.replaceChildren(h('div', { class: 'msg err', style: 'margin-top:10px' }, 'Delete "' + mbName(p) + '" for ' + stdLabel(p.standard) + '?'), h('div', { class: 'row' },
        h('button', { class: 'btn red', onclick: async () => {
          try {
            await SB.remove('mission_papers?id=eq.' + p.id);
            if (p.file_path) { const same = await SB.select('mission_papers?select=id&file_path=eq.' + encodeURIComponent(p.file_path)); if (!same || !same.length) { try { await SB.removeFiles('materials', [p.file_path]); } catch (e) { /* the row is gone; the file can be removed later */ } } }
            load();
          } catch (e) { extra.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
        } }, 'Yes, delete'), h('button', { class: 'btn line', onclick: () => extra.replaceChildren() }, 'No')));
    }
    std.addEventListener('change', load); load();
  }

  function mbAdd(box, done) {
    const ticks = MB_STDS.map((s) => { const c = h('input', { type: 'checkbox', value: s }); c.checked = s === '10'; return c; });
    const day = h('input', { id: 'mb_day', type: 'number', min: '1', step: '1' }), subj = h('select', { id: 'mb_subj' }), kind = h('select', { id: 'mb_kind' }, h('option', { value: 'Full length' }, 'Full length'), h('option', { value: 'Chapter-wise' }, 'Chapter-wise'));
    const chap = h('textarea', { id: 'mb_chap', rows: '3', placeholder: 'One chapter per line, for example\nHeat\nGravitation' }), chapBox = h('div', { hidden: true }, field('Chapters in this paper', chap));
    const marks = h('input', { id: 'mb_marks', type: 'number', min: '0', step: '0.5' }), title = h('input', { id: 'mb_title', placeholder: 'Leave empty for an automatic title' });
    const t1 = new Date(); t1.setDate(t1.getDate() + 1); t1.setHours(7, 0, 0, 0); const t2 = new Date(t1); t2.setHours(11, 0, 0, 0);
    const showAt = ampmPicker(t1, 'mb_show'), hideAt = ampmPicker(t2, 'mb_hide');
    const file = h('input', { id: 'mb_file', type: 'file', accept: '.pdf,.png,.jpg,.jpeg,.webp' });
    const dmode = h('select', { id: 'mb_dm' }, MODES.map(([v, l]) => h('option', { value: v }, l))), amode = h('select', { id: 'mb_am' }, ARCH_MODES.map(([v, l]) => h('option', { value: v }, l)));
    const pd = studentPicker([]), pa = studentPicker([]), bd = h('div', { hidden: true }, h('label', {}, 'Students who may download'), pd.node), ba = h('div', { hidden: true }, h('label', {}, 'Students who may still see it afterwards'), pa.node), msg = h('div', {});
    let dayTouched = false;
    const ticked = () => ticks.filter((c) => c.checked).map((c) => c.value);
    async function refresh() {
      const sel = ticked(), keep = subj.value, all = [];
      sel.forEach((s) => subjectsFor(s).forEach((x) => { if (!all.includes(x)) all.push(x); }));
      subj.replaceChildren(h('option', { value: '' }, 'Select subject'), ...all.map((x) => h('option', { value: x }, x))); if (all.includes(keep)) subj.value = keep;
      if (!dayTouched && sel.length) {
        try { const r = await SB.select('mission_papers?select=day_no&standard=in.(' + sel.join(',') + ')&order=day_no.desc&limit=1'); day.value = String(((r && r[0] && r[0].day_no) || 0) + 1); } catch (e) { if (!day.value) day.value = '1'; }
      }
      if (sel.length === 1) { await pd.load(sel[0]); await pa.load(sel[0]); }
    }
    const sync = () => { chapBox.hidden = kind.value !== 'Chapter-wise'; bd.hidden = dmode.value !== 'selected'; ba.hidden = amode.value !== 'selected'; };
    kind.addEventListener('change', sync); dmode.addEventListener('change', sync); amode.addEventListener('change', sync);
    day.addEventListener('input', () => { dayTouched = true; });
    ticks.forEach((c) => c.addEventListener('change', refresh));
    const say = (k, t) => msg.replaceChildren(t ? h('div', { class: 'msg ' + k }, t) : '');
    const save = h('button', { class: 'btn gold', id: 'mb_save', onclick: async () => {
      say('', ''); const sel = ticked(), f = file.files[0], chapters = chap.value.split(/\r?\n|,/).map((x) => x.trim()).filter(Boolean);
      if (!sel.length) return say('err', 'Please tick at least one class.');
      if (!(Number(day.value) >= 1)) return say('err', 'Please enter the day number (1, 2, 3...).');
      if (!subj.value) return say('err', 'Please select the subject.');
      if (kind.value === 'Chapter-wise' && !chapters.length) return say('err', 'Please write the chapters this paper covers.');
      if (!showAt.value || !hideAt.value) return say('err', 'Please set the show and hide times.');
      if (new Date(hideAt.value) <= new Date(showAt.value)) return say('err', 'The hide time must be after the show time.');
      if (new Date(hideAt.value) <= new Date()) return say('err', 'The hide time is already over, so no student would ever see this paper.');
      if (!f) return say('err', 'Please choose the paper file (PDF or image).');
      if (f.size > MAX_FILE) return say('err', 'The file is larger than 50 MB. Please make it smaller.');
      if ((dmode.value === 'selected' || amode.value === 'selected') && sel.length !== 1) return say('err', 'To choose individual students, tick only one class.');
      if (dmode.value === 'selected' && !pd.ids().length) return say('err', 'Please select the students who may download, or choose another download option.');
      if (amode.value === 'selected' && !pa.ids().length) return say('err', 'Please select the students who may see it afterwards, or choose another option.');
      save.disabled = true; say('info', 'Uploading...');
      const path = newId() + '/' + safeName(f.name);
      try {
        await SB.upload('materials', path, f);
        try {
          const ttl = title.value.trim() || (subj.value + (kind.value === 'Chapter-wise' ? ' - ' + chapters.join(', ') : ' - Full paper')).slice(0, 120);
          const ins = await SB.insert('mission_papers', sel.map((s) => ({ day_no: Number(day.value), title: ttl, subject: subj.value, standard: s, kind: kind.value, chapters: kind.value === 'Chapter-wise' ? chapters : [], total_marks: marks.value ? Number(marks.value) : null, show_at: new Date(showAt.value).toISOString(), hide_at: new Date(hideAt.value).toISOString(), file_path: path, download_mode: dmode.value, archive_mode: amode.value })));
          const acc = [].concat(dmode.value === 'selected' ? ins.flatMap((r) => pd.ids().map((sid) => ({ paper_id: r.id, student_id: sid, kind: 'download' }))) : [], amode.value === 'selected' ? ins.flatMap((r) => pa.ids().map((sid) => ({ paper_id: r.id, student_id: sid, kind: 'archive' }))) : []);
          if (acc.length) await SB.insert('mission_access', acc);
        } catch (e) { try { await SB.removeFiles('materials', [path]); } catch (x) { /* nothing more to do */ } throw e; }
        say('ok', 'Paper scheduled for ' + sel.map(stdLabel).join(', ') + '. It will show from ' + fmtDT(showAt.value) + '.'); done();
      } catch (e) { say('err', errText(e)); }
      save.disabled = false;
    } }, 'Schedule paper');
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Schedule a daily paper'),
      h('label', {}, 'Classes (the same paper can go to several classes)'), h('div', { class: 'row', style: 'gap:14px;margin-bottom:8px' }, MB_STDS.map((s, i) => h('label', { class: 'check', style: 'align-items:center;margin:0' }, ticks[i], stdLabel(s)))),
      h('div', { class: 'grid' }, field('Day number', day), field('Subject', subj), field('Paper type', kind), field('Total marks (optional)', marks), field('Title', title)), chapBox,
      h('div', { class: 'grid', style: 'margin-top:8px' }, field('Show from', showAt.node), field('Hide at', hideAt.node)),
      h('div', { style: 'margin-top:8px' }, field('Paper file (PDF or image)', file)),
      h('div', { class: 'grid', style: 'margin-top:8px' }, field('Downloads', dmode), field('After the time ends', amode)), bd, ba, msg, h('div', { style: 'margin-top:10px' }, save)));
    sync(); refresh();
  }

  function myMissionScreen() {
    const root = h('div', {}), box = h('div', {}); let timer = null;
    root.append(h('h2', {}, 'Mission Board'), box);
    async function load() {
      clearTimeout(timer); if (!root.isConnected && box.childNodes.length) return;
      if (!box.childNodes.length) box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const rows = (await SB.select('mission_papers?select=*&order=show_at.desc')) || [], now = Date.now();
        const live = rows.filter((p) => now >= new Date(p.show_at) && now < new Date(p.hide_at)), past = rows.filter((p) => now >= new Date(p.hide_at));
        const dl = await Promise.all(rows.map((p) => SB.rpc('mission_can_download', { p_paper: p.id }).then((x) => x === true).catch(() => false)));
        const can = {}; rows.forEach((p, i) => { can[p.id] = dl[i]; });
        const card = (p, isLive) => h('div', { class: 'card' }, h('b', {}, mbName(p)), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 4px' }, mbDetail(p)),
          h('div', { style: 'font-size:13px;margin-bottom:8px' }, isLive ? 'Open until ' + fmtDT(p.hide_at) : 'Closed on ' + fmtDT(p.hide_at)),
          h('div', { class: 'row' }, h('button', { class: 'btn gold', onclick: () => openViewer(mbName(p), p.file_path, can[p.id]) }, 'Open paper'),
            can[p.id] ? h('button', { class: 'btn line', onclick: (e) => { e.target.disabled = true; downloadFile(p.file_path, mbName(p)).catch((x) => alert(errText(x))).then(() => { e.target.disabled = false; }); } }, 'Download') : null),
          p.key_path ? studentSheetBox('mission', p, mbName(p)) : null);
        box.replaceChildren(live.length ? h('h3', {}, 'Open now') : h('div', { class: 'msg info' }, 'No paper is open right now. The next paper appears at the time your teacher has set.'),
          ...live.map((p) => card(p, true)), past.length ? h('h3', {}, 'Earlier papers') : null, ...past.map((p) => card(p, false)));
        // when an open paper reaches its hide time, refresh the list so it disappears by itself
        const next = Math.min(...live.map((p) => new Date(p.hide_at).getTime()));
        if (live.length && isFinite(next)) timer = setTimeout(load, Math.min(Math.max(next - Date.now(), 0) + 1500, 2147000000));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    load();
    return root;
  }

  // ---- Teachers: only the Director adds teachers and decides what each one may do ----
  const T_PERMS = [['attendance', 'Take attendance'], ['marks', 'Enter marks and see results'], ['messages', 'See parent mobile numbers and send messages'], ['fees', 'Collect fees (the receipt is made only after the Director approves)'], ['material', 'Study material and Test Series, recorded videos and homework']];
  function teachersScreen() {
    const body = h('div', {});
    let tab = 'list', notice = null, editing = null, resetting = null;
    const note = () => (notice ? h('div', { class: 'msg ' + (notice.ok ? 'ok' : 'err') }, notice.text) : null);
    function tabs() {
      return h('div', { class: 'tabs' }, [['list', 'All teachers'], ['add', 'Add teacher']].map(([id, l]) => h('button', { class: 'tab' + (tab === id ? ' on' : ''), onclick: () => { tab = id; notice = null; editing = null; resetting = null; draw(); } }, l)));
    }
    function permBoxes(cur) {
      return T_PERMS.map(([k, l]) => h('label', { class: 'check' }, h('input', { type: 'checkbox', value: k, checked: cur.includes(k) ? true : null }), l));
    }
    function stdBoxes(cur) {
      return STDS.map((s) => h('label', { class: 'check' }, h('input', { type: 'checkbox', value: s, checked: cur.includes(s) ? true : null }), stdLabel(s)));
    }
    const ticked = (el) => [...el.querySelectorAll('input[type=checkbox]')].filter((c) => c.checked).map((c) => c.value);
    function draw() { body.replaceChildren(tabs(), note(), tab === 'add' ? addForm() : listView()); }

    function addForm() {
      const name = h('input', { id: 'tc_name', placeholder: 'Full name' });
      const mob = h('input', { id: 'tc_mob', inputmode: 'numeric', maxlength: '10', placeholder: '10 digit mobile number' });
      mob.addEventListener('input', () => { mob.value = mob.value.replace(/[^0-9]/g, '').slice(0, 10); });
      const subj = h('input', { id: 'tc_subj', placeholder: 'For your reference, for example Maths' });
      const perms = h('div', { class: 'checks' }, permBoxes([])), stds = h('div', { class: 'checks' }, stdBoxes([]));
      const msg = h('div', {});
      const save = h('button', { class: 'btn gold', onclick: async () => {
        msg.replaceChildren();
        const n = name.value.trim(), m = mob.value.trim();
        if (!n) return msg.append(h('div', { class: 'msg err' }, 'Please enter the name.'));
        if (!/^[0-9]{10}$/.test(m)) return msg.append(h('div', { class: 'msg err' }, 'The mobile number must be exactly 10 digits.'));
        const pr = ticked(perms);
        save.disabled = true;
        try {
          const r = await SB.action({ action: 'create_teacher', teacher: { full_name: n, mobile: m, subjects: subj.value.trim() || null, perms: ['view_students'].concat(pr), standards: ticked(stds) } });
          notice = { ok: true, text: n + ' is added. Login mobile: ' + m + '. First password: ' + (r && r.temp_password) + '. Tell the teacher to log in and set their own password.' };
          tab = 'list'; draw();
        } catch (e) { save.disabled = false; msg.append(h('div', { class: 'msg err' }, errText(e))); }
      } }, 'Add teacher');
      return h('div', {}, field('Name', name), field('Mobile number (this is the login)', mob), field('Subject', subj),
        h('h3', {}, 'What may this teacher do?'), perms, h('p', { style: 'color:var(--muted);margin:6px 0' }, 'The teacher also sees the student list of the classes below. Aadhaar is never shown to a teacher. Fees: only if you tick "Collect fees" above, and then only for his classes.'),
        h('h3', {}, 'Which classes?'), stds, h('p', { style: 'color:var(--muted);margin:6px 0' }, 'If you tick no class, the teacher gets all classes.'), msg, save);
    }

    function listView() {
      const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading teachers...'));
      SB.select('teachers?select=profile_id,mobile,subjects,perms,standards,profiles(full_name,active)&order=mobile.asc').then((rows) => {
        rows = rows || [];
        if (!rows.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No teacher is added yet. Use "Add teacher".'));
        box.replaceChildren(...rows.map((t) => teacherCard(t)));
      }).catch((e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
      return box;
    }

    function teacherCard(t) {
      const pf = t.profiles || {}, id = t.profile_id, active = pf.active !== false;
      const stdText = (t.standards || []).length ? t.standards.map(stdLabel).join(', ') : 'All classes';
      const permText = T_PERMS.filter(([k]) => (t.perms || []).includes(k)).map(([, l]) => l);
      const card = h('div', { class: 'pick', style: 'display:block;margin:8px 0' });
      function view() {
        card.replaceChildren(
          h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, pf.full_name || ''), h('span', { class: 'pill' + (active ? '' : ' bad') }, active ? 'active' : 'stopped')),
          h('div', { style: 'color:var(--muted)' }, t.mobile + (t.subjects ? ' · ' + t.subjects : '')),
          h('div', {}, 'Classes: ' + stdText), h('div', {}, 'Can: ' + (permText.length ? permText.join('; ') : 'view the student list only')),
          h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' },
            h('button', { class: 'btn line', onclick: () => { editing = id; resetting = null; edit(); } }, 'Change access'),
            resetting === id
              ? h('span', { class: 'row' }, h('button', { class: 'btn gold', onclick: async () => { try { const r = await SB.action({ action: 'reset_teacher_password', teacher_id: id }); resetting = null; notice = { ok: true, text: 'New password for ' + pf.full_name + ': ' + r.temp_password + '. The teacher sets their own at the next login.' }; draw(); } catch (e) { notice = { ok: false, text: errText(e) }; draw(); } } }, 'Yes, reset'), h('button', { class: 'btn line', onclick: () => { resetting = null; view(); } }, 'No'))
              : h('button', { class: 'btn line', onclick: () => { resetting = id; view(); } }, 'Reset password'),
            h('button', { class: 'btn ' + (active ? 'red' : 'line'), onclick: async () => { try { await SB.update('profiles?id=eq.' + id, { active: !active }); pf.active = !active; notice = { ok: true, text: pf.full_name + (active ? ' is stopped. The login no longer works.' : ' is active again.') }; draw(); } catch (e) { notice = { ok: false, text: errText(e) }; draw(); } } }, active ? 'Stop login' : 'Start login')));
      }
      function edit() {
        const perms = h('div', { class: 'checks' }, permBoxes(t.perms || [])), stds = h('div', { class: 'checks' }, stdBoxes(t.standards || []));
        const m = h('div', {});
        card.replaceChildren(h('b', {}, 'Access for ' + (pf.full_name || '')), perms, h('b', {}, 'Classes (none ticked = all classes)'), stds, m,
          h('div', { class: 'row' }, h('button', { class: 'btn gold', onclick: async () => {
            const np = ['view_students'].concat(ticked(perms)), ns = ticked(stds);
            try { await SB.update('teachers?profile_id=eq.' + id, { perms: np, standards: ns }); t.perms = np; t.standards = ns; notice = { ok: true, text: 'Access saved for ' + pf.full_name + '. It works the next time the teacher opens the app.' }; editing = null; draw(); } catch (e) { m.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
          } }, 'Save'), h('button', { class: 'btn line', onclick: () => { editing = null; view(); } }, 'Cancel')));
      }
      view();
      return card;
    }
    draw();
    return h('div', {}, h('h2', {}, 'Teachers'), body);
  }

  // ---- Student data report (Director): every personal detail, as Excel or a landscape PDF ----
  function studentDataScreen() {
    const std = h('select', { id: 'sd_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const stat = h('select', { id: 'sd_stat' }, [['active', 'Active students'], ['', 'All, including cancelled and left']].map(([v, l]) => h('option', { value: v }, l)));
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    let rows = [];
    const COLS = ['Class', 'Roll', 'Name', 'Gender', 'Date of birth', 'Medium', 'School', 'Last result', 'Student mobile', 'Parent', 'Parent mobile', 'Other mobile', 'Address', 'Admission date', 'Status'];
    const rowOf = (r) => { const k = r.student_contacts || {}; return [stdLabel(r.standard), r.roll_no, r.full_name, r.gender === 'F' ? 'Female' : 'Male', r.dob ? fmtDay(r.dob) : '', r.standard === 'MSCIT' ? '' : (r.medium || ''), r.school || '', r.prev_percentage || '', k.mobile || '', [k.parent_name, k.parent_relation ? '(' + k.parent_relation + ')' : ''].filter(Boolean).join(' '), k.parent_mobile || '', k.parent_alt_mobile || '', k.address || '', r.admission_date ? fmtDay(r.admission_date) : '', r.status]; };
    function draw() {
      const list = rows.filter((r) => (!std.value || r.standard === std.value) && (!stat.value || r.status === stat.value));
      const data = list.map(rowOf);
      const report = h('div', { id: 'sd_report' }, h('h3', {}, 'Sanskruti Classes, Somthane: student details' + (std.value ? ', ' + stdLabel(std.value) : ', all classes')),
        h('p', { style: 'margin:0 0 8px' }, list.length + ' students'),
        h('div', { class: 'scroll' }, h('table', { class: 'tbl sdata' }, h('thead', {}, h('tr', {}, COLS.map((x) => h('th', {}, x)))), h('tbody', {}, data.map((d) => h('tr', {}, d.map((x) => h('td', {}, x))))))));
      box.replaceChildren(h('div', { class: 'card' }, report, h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn', onclick: () => downloadCsv('student-details' + (std.value ? '-std-' + std.value : '') + '.csv', COLS, data) }, 'Download Excel (CSV)'),
        h('button', { class: 'btn line', onclick: () => printNode(report, true) }, 'Print or save as PDF (landscape)'))));
    }
    [std, stat].forEach((x) => x.addEventListener('change', draw));
    SB.select('students?select=*,student_contacts(*)&order=standard.asc,roll_no.asc').then((r) => { rows = r || []; draw(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'Student details'), h('div', { class: 'grid' }, field('Class', std), field('Show', stat)), box);
  }

  // ---- Notices: the Director (and teachers with the messages right) post; everyone in the class sees them on Home ----
  function noticeCard(n, extra) {
    const wa = 'https://wa.me/?text=' + encodeURIComponent('*' + n.title + '*\n' + n.body + '\n- संस्कृती क्लासेस, सोमठाणे');
    return h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, n.title), h('span', { class: 'pill' }, n.standard ? stdLabel(n.standard) : 'Everyone')),
      h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 6px' }, fmtDay(String(n.created_at).slice(0, 10))), h('div', { style: 'white-space:pre-wrap' }, n.body),
      state.profile.role === 'student' ? null : h('div', { class: 'row', style: 'margin-top:8px' }, h('a', { class: 'btn line', href: wa, target: '_blank', rel: 'noopener' }, 'Share on WhatsApp'), extra || null));
  }
  function noticesScreen() {
    const p = state.profile, isDir = p.role === 'director';
    const allowed = isDir ? STDS : staffStds(STDS);
    const title = h('input', { id: 'nt_title', maxlength: '120', placeholder: 'Heading, for example Holiday on Monday' });
    const body = h('textarea', { id: 'nt_body', rows: '4', maxlength: '1000', placeholder: 'Write the notice' });
    const std = h('select', { id: 'nt_std' }, isDir || !(state.teacher && state.teacher.standards && state.teacher.standards.length) ? h('option', { value: '' }, 'Everyone') : null, allowed.map((s) => h('option', { value: s }, stdLabel(s))));
    const msg = h('div', {}), list = h('div', {});
    async function load() {
      list.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const rows = await SB.select('notices?select=*&order=created_at.desc&limit=30');
        list.replaceChildren(...(rows && rows.length ? rows.map((n) => noticeCard(n, isDir ? h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this notice?')) return; try { await SB.remove('notices?id=eq.' + n.id); load(); } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } } }, 'Delete') : null)) : [h('div', { class: 'msg info' }, 'No notices yet.')]));
      } catch (e) { list.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    const post = h('button', { class: 'btn gold', onclick: async () => {
      msg.replaceChildren();
      if (title.value.trim().length < 3) return msg.append(h('div', { class: 'msg err' }, 'Please write a heading.'));
      if (body.value.trim().length < 3) return msg.append(h('div', { class: 'msg err' }, 'Please write the notice.'));
      post.disabled = true;
      try { await SB.insert('notices', [{ title: title.value.trim(), body: body.value.trim(), standard: std.value || null, created_by: SB.userId }]); title.value = ''; body.value = ''; msg.append(h('div', { class: 'msg ok' }, 'The notice is posted. Students of the class see it on their Home screen.')); load(); }
      catch (e) { msg.append(h('div', { class: 'msg err' }, errText(e))); }
      post.disabled = false;
    } }, 'Post notice');
    load();
    return h('div', {}, h('h2', {}, 'Notices'), h('div', { class: 'card' }, field('Heading', title), field('Notice', body), field('For', std), msg, post), h('h3', {}, 'Posted notices'), list);
  }
  // the latest notices on the Home screen (empty list when the person may not read any)
  function homeNotices() {
    const box = h('div', {});
    SB.select('notices?select=*&order=created_at.desc&limit=5').then((rows) => {
      if (rows && rows.length) box.replaceChildren(h('h3', { style: 'margin:14px 0 6px' }, 'Notices'), ...rows.map((n) => noticeCard(n)));
    }, () => {});
    return box;
  }

  // ---- Website content (Director): enquiries, topper banners, products, reviews and contact links ----
  const SITE_URL = () => C.SUPABASE_URL + '/storage/v1/object/public/site/';
  const INQ_STATUS = ['New', 'Called', 'Interested', 'Admitted', 'Not interested'];
  const LINK_KEYS = [['instagram', 'Instagram link', 'https://www.instagram.com/iam_rushi_kadam?lqvp=NjlidWVqbXQ5Y2Rt'], ['facebook', 'Facebook link', 'https://www.facebook.com/share/1CjZ5RXcCz/'], ['whatsapp_channel', 'WhatsApp channel link', 'https://whatsapp.com/channel/0029VbF49MIGufIv2U2SS01W']];
  function webAdminScreen() {
    const body = h('div', {});
    let tab = state.webTab || 'inq';
    const TABS = [['inq', 'Enquiries'], ['res', 'Results'], ['ban', 'Toppers'], ['prod', 'Products'], ['rev', 'Reviews'], ['links', 'Links']];
    const err = (el, e) => el.replaceChildren(h('div', { class: 'msg err' }, errText(e)));
    function draw() {
      state.webTab = tab;
      const bar = h('div', { class: 'row', style: 'flex-wrap:wrap;margin:10px 0' }, TABS.map(([id, l]) => h('button', { class: 'btn ' + (tab === id ? '' : 'line'), onclick: () => { tab = id; draw(); } }, l)));
      const f = { inq: inquiriesTab, res: resultCardsTab, ban: bannersTab, prod: productsTab, rev: reviewsTab, links: linksTab }[tab];
      body.replaceChildren(bar, f());
    }

    function inquiriesTab() {
      const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
      const thanks = (q) => 'नमस्कार ' + q.name + ', संस्कृती क्लासेस, सोमठाणे यांच्याशी संपर्क साधल्याबद्दल धन्यवाद! आम्ही इयत्ता 5 वी ते 10 वीसाठी (सायंकाळी 4 ते 7) आणि MS-CIT साठी (सकाळी 7 ते सायंकाळी 7) प्रवेश देतो. अधिक माहितीसाठी संपर्क: 9623215466 / 9579401530. - संचालक, ऋषिकेश कदम';
      SB.select('inquiries?select=*&order=created_at.desc&limit=200').then((rows) => {
        rows = rows || [];
        if (!rows.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No enquiry yet. Enquiries sent from the website appear here.'));
        const csv = h('button', { class: 'btn line', onclick: () => downloadCsv('enquiries.csv', ['Date', 'Name', 'Mobile', 'Class', 'Medium', 'Question', 'Status', 'Next follow-up', 'Notes'], rows.map((q) => [fmtDay(String(q.created_at).slice(0, 10)), q.name, q.mobile, q.standard || '', q.medium || '', q.question || '', q.status, q.next_date ? fmtDay(q.next_date) : '', q.notes || ''])) }, 'Download Excel (CSV)');
        box.replaceChildren(h('p', { style: 'margin:0 0 8px' }, rows.length + (rows.length === 1 ? ' enquiry (' : ' enquiries (') + rows.filter((q) => q.status === 'New').length + ' new). ', csv), ...rows.map((q) => {
          const st = h('select', {}, INQ_STATUS.map((s) => h('option', { value: s, selected: q.status === s ? true : null }, s)));
          const nd = h('input', { type: 'date', value: q.next_date || '' }), nt = h('input', { value: q.notes || '', placeholder: 'Notes' }), m = h('div', {});
          return h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, q.name), h('span', { class: 'pill' + (q.status === 'New' ? '' : ' bad') }, q.status)),
            h('div', { style: 'color:var(--muted);font-size:13px' }, fmtDay(String(q.created_at).slice(0, 10)) + '  |  ' + q.mobile + (q.standard ? '  |  ' + (stdLabel(q.standard)) : '') + (q.medium ? '  |  ' + q.medium : '')),
            q.question ? h('div', { style: 'margin:6px 0;white-space:pre-wrap' }, q.question) : null,
            h('div', { class: 'row', style: 'margin:8px 0;flex-wrap:wrap' }, h('a', { class: 'btn line', href: 'tel:' + q.mobile }, 'Call'), h('a', { class: 'btn line', target: '_blank', rel: 'noopener', href: 'https://wa.me/91' + q.mobile + '?text=' + encodeURIComponent(thanks(q)) }, 'Reply on WhatsApp')),
            h('div', { class: 'grid' }, field('Status', st), field('Follow up on', nd)), field('Notes', nt), m,
            h('button', { class: 'btn gold', onclick: async () => { try { await SB.update('inquiries?id=eq.' + q.id, { status: st.value, next_date: nd.value || null, notes: nt.value.trim() || null }); m.replaceChildren(h('div', { class: 'msg ok' }, 'Saved.')); } catch (e) { err(m, e); } } }, 'Save'));
        }));
      }, (e) => err(box, e));
      return box;
    }

    function resultCardsTab() {
      const box = h('div', {}), msg = h('div', {});
      const nm = h('input', { id: 'rc_name', placeholder: 'Student name', maxlength: '80' });
      const pc = h('input', { id: 'rc_pct', type: 'number', inputmode: 'decimal', min: '0', max: '100', step: '0.01', placeholder: 'e.g. 92.40' });
      const yr = h('input', { id: 'rc_year', inputmode: 'numeric', maxlength: '4', value: String(new Date().getFullYear()) });
      const sd = h('select', { id: 'rc_std' }, [h('option', { value: '' }, 'Not shown')].concat(['10', '9', '8', '7', '6', '5'].map((x) => h('option', { value: x, selected: x === '10' ? true : null }, 'Std ' + x))));
      const nt = h('input', { id: 'rc_note', placeholder: 'Optional, e.g. Science 98 | Maths 96', maxlength: '120' });
      const ph = h('input', { id: 'rc_photo', type: 'file', accept: 'image/jpeg,image/png,image/webp' });
      async function load() {
        box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
        try {
          const rows = await SB.select('result_cards?select=*&order=year.desc,percent.desc,created_at.asc');
          box.replaceChildren(...(rows && rows.length ? rows.map((r) => h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' },
            h('div', {}, h('b', {}, r.name), h('div', { style: 'color:var(--muted);font-size:13px' }, Number(r.percent) + '%  |  ' + (r.standard ? 'Std ' + r.standard + '  |  ' : '') + 'Passed out ' + r.year + (r.note ? '  |  ' + r.note : '') + (r.photo_path ? '  |  photo' : ''))),
            h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete the result of ' + r.name + ' from the website?')) return; try { await SB.remove('result_cards?id=eq.' + r.id); if (r.photo_path) await SB.removeFiles('site', [r.photo_path]).catch(() => {}); load(); } catch (e) { err(msg, e); } } }, 'Delete')))) : [h('div', { class: 'msg info' }, 'No result yet. Add students below. They appear on the website as cards that slide left and right.')]));
        } catch (e) { err(box, e); }
      }
      const add = h('button', { class: 'btn gold', onclick: async () => {
        msg.replaceChildren();
        const name = nm.value.trim(), p = Number(pc.value), y = yr.value.trim(), f = ph.files[0];
        if (name.length < 2) return msg.append(h('div', { class: 'msg err' }, 'Please type the student name.'));
        if (pc.value === '' || !(p >= 0 && p <= 100)) return msg.append(h('div', { class: 'msg err' }, 'Percent must be a number from 0 to 100.'));
        if (!/^\d{4}$/.test(y)) return msg.append(h('div', { class: 'msg err' }, 'Year must be 4 digits, for example 2026.'));
        if (f && f.size > 2 * 1024 * 1024) return msg.append(h('div', { class: 'msg err' }, 'The photo must be under 2 MB.'));
        add.disabled = true; let path = null;
        try {
          if (f) { path = 'results/' + newId() + '-' + safeName(f.name); await SB.upload('site', path, f); }
          try { await SB.insert('result_cards', [{ name, percent: p, year: y, standard: sd.value || null, note: nt.value.trim() || null, photo_path: path }]); } catch (e) { if (path) await SB.removeFiles('site', [path]).catch(() => {}); throw e; }
          nm.value = ''; pc.value = ''; nt.value = ''; ph.value = '';
          msg.append(h('div', { class: 'msg ok' }, 'Added. It is now on the website.')); load();
        } catch (e) { err(msg, e); }
        add.disabled = false;
      } }, 'Add result');
      load();
      return h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'Add a student result for the website'),
        h('div', { class: 'msg info' }, 'This is shown to everyone on the public website. Add a student only after the parent has agreed (a WhatsApp "yes" is enough). Add a photo only with the parent\'s permission.'),
        field('Student name', nm), h('div', { class: 'grid' }, field('Percent', pc), field('Year of passing out', yr)), h('div', { class: 'grid' }, field('Standard', sd), field('Note (optional)', nt)), field('Photo (optional)', ph), msg, add), box);
    }

    function bannersTab() {
      const box = h('div', {}), msg = h('div', {}), file = h('input', { id: 'bn_file', type: 'file', accept: 'image/jpeg,image/png,image/webp', multiple: true });
      async function load() {
        box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
        try {
          const rows = await SB.select('banners?select=*&order=sort.asc,created_at.asc');
          box.replaceChildren(...(rows && rows.length ? rows.map((b, i) => h('div', { class: 'card' }, h('img', { src: SITE_URL() + b.image_path.split('/').map(encodeURIComponent).join('/'), alt: 'Topper banner', style: 'width:100%;border-radius:8px' }),
            h('div', { class: 'row', style: 'margin-top:8px' }, h('span', { style: 'color:var(--muted)' }, 'Position ' + (i + 1)),
              i > 0 ? h('button', { class: 'btn line', onclick: async () => { try { await SB.update('banners?id=eq.' + b.id, { sort: rows[i - 1].sort }); await SB.update('banners?id=eq.' + rows[i - 1].id, { sort: b.sort }); await normalise(); load(); } catch (e) { err(msg, e); } } }, 'Move up') : null,
              h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this banner?')) return; try { await SB.remove('banners?id=eq.' + b.id); await SB.removeFiles('site', [b.image_path]).catch(() => {}); load(); } catch (e) { err(msg, e); } } }, 'Delete')))) : [h('div', { class: 'msg info' }, 'No banner yet. Add the topper banner pictures below. They slide left and right on the website and the app.')]));
        } catch (e) { err(box, e); }
      }
      async function normalise() { const rows = await SB.select('banners?select=id,sort&order=sort.asc,created_at.asc'); for (let i = 0; i < rows.length; i++) if (rows[i].sort !== i + 1) await SB.update('banners?id=eq.' + rows[i].id, { sort: i + 1 }); }
      const add = h('button', { class: 'btn gold', onclick: async () => {
        msg.replaceChildren();
        const fs = [...file.files]; if (!fs.length) return msg.append(h('div', { class: 'msg err' }, 'Please choose one or more pictures (JPG, PNG or WebP).'));
        if (fs.some((f) => f.size > 5 * 1024 * 1024)) return msg.append(h('div', { class: 'msg err' }, 'Each picture must be under 5 MB.'));
        add.disabled = true;
        try {
          const cur = await SB.select('banners?select=sort&order=sort.desc&limit=1'); let n = cur && cur[0] ? cur[0].sort : 0;
          for (const f of fs) { const path = 'banners/' + newId() + '-' + safeName(f.name); await SB.upload('site', path, f); try { await SB.insert('banners', [{ image_path: path, sort: ++n }]); } catch (e) { await SB.removeFiles('site', [path]).catch(() => {}); throw e; } }
          file.value = ''; msg.append(h('div', { class: 'msg ok' }, fs.length + ' banner(s) added.')); load();
        } catch (e) { err(msg, e); }
        add.disabled = false;
      } }, 'Add banner');
      load();
      return h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'Add topper banner pictures'), file, msg, add), box);
    }

    function productsTab() {
      const box = h('div', {}), msg = h('div', {});
      const name = h('input', { id: 'pr_name', placeholder: 'For example Std 10 Science PYQ Book' }), kind = h('select', { id: 'pr_kind' }, ['Book'].map((k) => h('option', { value: k }, k)));
      const cls = h('select', { id: 'pr_std' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
      const mrp = h('input', { id: 'pr_mrp', inputmode: 'decimal', placeholder: 'MRP' }), price = h('input', { id: 'pr_price', inputmode: 'decimal', placeholder: 'Selling price' });
      const imgIn = (id) => h('input', { id, type: 'file', accept: 'image/jpeg,image/png,image/webp' });
      const img1 = imgIn('pr_img1'), img2 = imgIn('pr_img2'), img3 = imgIn('pr_img3'), sample = h('input', { id: 'pr_sample', type: 'file', accept: 'application/pdf' });
      const num = (el) => { const v = Number(String(el.value).trim()); return el.value.trim() !== '' && isFinite(v) ? v : NaN; };
      const badFile = (imgs, pdf) => (imgs.some((f) => f && f.size > 5 * 1024 * 1024) ? 'Each picture must be under 5 MB.' : pdf && pdf.size > 20 * 1024 * 1024 ? 'The sample PDF must be under 20 MB.' : '');
      async function load() {
        box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
        try {
          const rows = await SB.select('products?select=*&order=kind.asc,name.asc');
          box.replaceChildren(...(rows && rows.length ? rows.map((p) => productCard(p)) : [h('div', { class: 'msg info' }, 'No product yet. Add books and test series above.')]));
        } catch (e) { err(box, e); }
      }
      function productCard(p) {
        const off = Number(p.mrp) > 0 ? Math.round((1 - Number(p.price) / Number(p.mrp)) * 100) : 0, imgs = p.images || [];
        const card = h('div', { class: 'card' });
        function view() {
          card.replaceChildren(h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, p.name), h('span', { class: 'pill' + (p.active ? '' : ' bad') }, p.active ? 'shown' : 'hidden')),
            imgs.length ? h('div', { class: 'row', style: 'margin:6px 0' }, imgs.map((x) => h('img', { src: SITE_URL() + x.split('/').map(encodeURIComponent).join('/'), alt: '', style: 'height:64px;border-radius:6px' }))) : null,
            h('div', { style: 'color:var(--muted)' }, p.kind + (p.standard ? '  |  ' + stdLabel(p.standard) : '') + (p.sample_path ? '  |  sample PDF added' : '')), h('div', {}, 'MRP ' + rs(p.mrp) + '  |  Price ' + rs(p.price) + (off > 0 ? '  |  ' + off + '% off, you save ' + rs(Number(p.mrp) - Number(p.price)) : '')),
            h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' }, h('button', { class: 'btn line', onclick: edit }, 'Photos and sample'),
              h('button', { class: 'btn line', onclick: async () => { try { await SB.update('products?id=eq.' + p.id, { active: !p.active }); load(); } catch (e) { err(msg, e); } } }, p.active ? 'Hide' : 'Show'),
              h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this product?')) return; try { await SB.remove('products?id=eq.' + p.id); await SB.removeFiles('site', imgs.concat(p.sample_path ? [p.sample_path] : [])).catch(() => {}); load(); } catch (e) { err(msg, e); } } }, 'Delete')));
        }
        function edit() {
          const e1 = imgIn('pe_1'), e2 = imgIn('pe_2'), e3 = imgIn('pe_3'), es = h('input', { id: 'pe_s', type: 'file', accept: 'application/pdf' }), m = h('div', {});
          card.replaceChildren(h('b', {}, p.name), h('p', { style: 'color:var(--muted);margin:4px 0' }, 'Choose only what you want to add or replace. Pictures: JPG, PNG or WebP under 5 MB.'), field('Front page picture', e1), field('Back page picture', e2), field('Third picture (inside page)', e3), field('Sample PDF (free to download)', es), m,
            h('div', { class: 'row' }, h('button', { class: 'btn gold', onclick: async () => {
              const fs = [e1.files[0], e2.files[0], e3.files[0]], pdf = es.files[0], bad = badFile(fs, pdf);
              if (bad) return m.replaceChildren(h('div', { class: 'msg err' }, bad));
              if (!fs.some(Boolean) && !pdf) return m.replaceChildren(h('div', { class: 'msg err' }, 'Please choose a picture or a PDF.'));
              try {
                const next = imgs.slice(), old = [], up = {};
                for (let i = 0; i < 3; i++) if (fs[i]) { const path = 'products/' + p.id + '/' + newId() + '-' + safeName(fs[i].name); await SB.upload('site', path, fs[i]); if (next[i]) old.push(next[i]); next[i] = path; }
                const patch = { images: next.filter(Boolean) };
                if (pdf) { const sp = 'products/' + p.id + '/sample-' + newId() + '-' + safeName(pdf.name); await SB.upload('site', sp, pdf); if (p.sample_path) old.push(p.sample_path); patch.sample_path = sp; }
                await SB.update('products?id=eq.' + p.id, patch); if (old.length) await SB.removeFiles('site', old).catch(() => {});
                load();
              } catch (e) { m.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
            } }, 'Save'), h('button', { class: 'btn line', onclick: view }, 'Cancel')));
        }
        view();
        return card;
      }
      const save = h('button', { class: 'btn gold', onclick: async () => {
        msg.replaceChildren();
        const m = num(mrp), pr = num(price), fs = [img1.files[0], img2.files[0], img3.files[0]], pdf = sample.files[0];
        if (name.value.trim().length < 3) return msg.append(h('div', { class: 'msg err' }, 'Please enter the product name.'));
        if (isNaN(m) || m < 0 || isNaN(pr) || pr < 0) return msg.append(h('div', { class: 'msg err' }, 'Please enter MRP and price as numbers.'));
        if (pr > m) return msg.append(h('div', { class: 'msg err' }, 'The selling price cannot be more than the MRP.'));
        const bad = badFile(fs, pdf); if (bad) return msg.append(h('div', { class: 'msg err' }, bad));
        save.disabled = true;
        const id = newId(), made = [];
        try {
          const images = [];
          for (const f of fs) if (f) { const path = 'products/' + id + '/' + newId() + '-' + safeName(f.name); await SB.upload('site', path, f); made.push(path); images.push(path); }
          let sp = null; if (pdf) { sp = 'products/' + id + '/sample-' + newId() + '-' + safeName(pdf.name); await SB.upload('site', sp, pdf); made.push(sp); }
          await SB.insert('products', [{ id, name: name.value.trim(), kind: kind.value, standard: cls.value || null, mrp: m, price: pr, active: true, images, sample_path: sp }]);
          [name, mrp, price, img1, img2, img3, sample].forEach((x) => { x.value = ''; }); msg.append(h('div', { class: 'msg ok' }, 'Product added.')); load();
        } catch (e) { if (made.length) await SB.removeFiles('site', made).catch(() => {}); err(msg, e); }
        save.disabled = false;
      } }, 'Add product');
      load();
      return h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'Add a product'), field('Name', name), h('div', { class: 'grid' }, field('Type', kind), field('Class', cls)), h('div', { class: 'grid' }, field('MRP (Rs.)', mrp), field('Selling price (Rs.)', price)),
        h('p', { style: 'color:var(--muted);margin:6px 0' }, 'Pictures and the sample PDF are optional. You can add them later with "Photos and sample".'), field('Front page picture', img1), field('Back page picture', img2), field('Third picture (inside page)', img3), field('Sample PDF (free to download)', sample), msg, save), box);
    }

    function reviewsTab() {
      const box = h('div', {}), msg = h('div', {});
      const nm = h('input', { id: 'rv_name', placeholder: 'Student or parent name' }), info = h('input', { id: 'rv_info', placeholder: 'For example Std 10 student, 2026' }), txt = h('textarea', { id: 'rv_body', rows: '3', maxlength: '600', placeholder: 'What they said' });
      async function load() {
        box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
        try {
          const rows = await SB.select('reviews?select=*&order=created_at.desc');
          box.replaceChildren(...(rows && rows.length ? rows.map((r) => h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, r.name + (r.info ? ', ' + r.info : '')), h('span', { class: 'pill' + (r.approved ? '' : ' bad') }, r.approved ? 'shown' : 'waiting')),
            h('div', { style: 'margin:6px 0;white-space:pre-wrap' }, r.body),
            h('div', { class: 'row' }, h('button', { class: 'btn line', onclick: async () => { try { await SB.update('reviews?id=eq.' + r.id, { approved: !r.approved }); load(); } catch (e) { err(msg, e); } } }, r.approved ? 'Hide' : 'Show on website'),
              h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this review?')) return; try { await SB.remove('reviews?id=eq.' + r.id); load(); } catch (e) { err(msg, e); } } }, 'Delete')))) : [h('div', { class: 'msg info' }, 'No review yet.')]));
        } catch (e) { err(box, e); }
      }
      const save = h('button', { class: 'btn gold', onclick: async () => {
        msg.replaceChildren();
        if (nm.value.trim().length < 2) return msg.append(h('div', { class: 'msg err' }, 'Please enter the name.'));
        if (txt.value.trim().length < 5) return msg.append(h('div', { class: 'msg err' }, 'Please write the review.'));
        save.disabled = true;
        try { await SB.insert('reviews', [{ name: nm.value.trim(), info: info.value.trim() || null, body: txt.value.trim(), approved: true, created_by: SB.userId }]); nm.value = ''; info.value = ''; txt.value = ''; msg.append(h('div', { class: 'msg ok' }, 'Review added and shown on the website.')); load(); } catch (e) { err(msg, e); }
        save.disabled = false;
      } }, 'Add review');
      load();
      return h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'Add a review'), field('Name', nm), field('About them', info), field('Review', txt), msg, save), box);
    }

    function linksTab() {
      const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...')), msg = h('div', {});
      SB.select('settings?select=key,value&key=in.(instagram,facebook,whatsapp_channel)').then((rows) => {
        const cur = {}; (rows || []).forEach((r) => { cur[r.key] = r.value; });
        const ins = LINK_KEYS.map(([k, l, d]) => h('input', { id: 'lk_' + k, value: typeof cur[k] === 'string' ? cur[k] : d, placeholder: 'https://...' }));
        const save = h('button', { class: 'btn gold', onclick: async () => {
          msg.replaceChildren();
          const vals = ins.map((i) => i.value.trim());
          if (vals.some((v) => v && !/^https:\/\//i.test(v))) return msg.append(h('div', { class: 'msg err' }, 'Each link must start with https://'));
          try { await SB.upsert('settings', LINK_KEYS.map(([k], i) => ({ key: k, value: vals[i] })), 'key'); msg.append(h('div', { class: 'msg ok' }, 'Links saved. The website and the app use them in "Connect with us".')); } catch (e) { err(msg, e); }
        } }, 'Save links');
        box.replaceChildren(...LINK_KEYS.map(([, l], i) => field(l, ins[i])), msg, save);
      }, (e) => err(box, e));
      return h('div', { class: 'card' }, h('h3', {}, 'Connect with us links'), box);
    }
    draw();
    return h('div', {}, h('h2', {}, 'Website content'), body);
  }

  // ---- Books and Test Series (everybody): pictures, free sample, price, then Order ----
  function shopScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    const KIND_ORDER = { Book: 'Order this book', 'Test Series': 'Order this test series', Course: 'Enquire about this course' };
    const LABELS = ['Front page', 'Back page', 'Inside page'];
    let rows = [];
    const url = (x) => SITE_URL() + x.split('/').map(encodeURIComponent).join('/');
    function list() {
      box.replaceChildren(...(rows.length ? rows.map((p) => {
        const off = Number(p.mrp) > 0 ? Math.round((1 - Number(p.price) / Number(p.mrp)) * 100) : 0;
        return h('button', { class: 'pick', style: 'display:flex;gap:12px;align-items:center;text-align:left', onclick: () => detail(p) },
          p.images && p.images[0] ? h('img', { src: url(p.images[0]), alt: '', style: 'width:64px;height:84px;object-fit:cover;border-radius:6px;flex:none' }) : null,
          h('span', {}, h('b', {}, p.name), h('br'), h('span', { style: 'color:var(--muted)' }, p.kind + (p.standard ? '  |  ' + stdLabel(p.standard) : '')), h('br'), h('b', {}, rs(p.price)), Number(p.mrp) > Number(p.price) ? h('s', { style: 'color:var(--muted);margin-left:8px' }, rs(p.mrp)) : null, off > 0 ? h('span', { style: 'color:#1a7f4b' }, '  ' + off + '% off') : null));
      }) : [h('div', { class: 'msg info' }, 'No book or test series is listed yet.')]));
    }
    function detail(p) {
      const off = Number(p.mrp) > 0 ? Math.round((1 - Number(p.price) / Number(p.mrp)) * 100) : 0, imgs = p.images || [];
      const order = async () => {
        let who = state.profile.full_name, extra = '';
        if (state.profile.role === 'student') { try { const s = await SB.select('students?select=standard,roll_no'); if (s && s[0]) extra = ', ' + stdLabel(s[0].standard) + ', roll no ' + s[0].roll_no; } catch (e) { /* the order message still works without it */ } }
        const t = 'नमस्कार सर, मला हे ऑर्डर करायचं आहे:\n' + p.name + ' (' + p.kind + ')\nकिंमत: ' + rs(p.price) + '\nनाव: ' + who + extra;
        window.open('https://wa.me/919623215466?text=' + encodeURIComponent(t), '_blank', 'noopener');
      };
      box.replaceChildren(h('button', { class: 'btn line', onclick: list }, 'Back'), h('h2', { style: 'margin:10px 0 6px' }, p.name), h('div', { style: 'color:var(--muted);margin-bottom:8px' }, p.kind + (p.standard ? '  |  ' + stdLabel(p.standard) : '')),
        imgs.length ? h('div', { style: 'display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:8px;border-radius:10px' }, imgs.map((x, i) => h('div', { style: 'flex:0 0 100%;min-width:0;scroll-snap-align:center;text-align:center' }, h('img', { src: url(x), alt: LABELS[i] || 'Picture', style: 'max-width:100%;max-height:420px;object-fit:contain;border-radius:8px' }), h('div', { style: 'color:var(--muted);font-size:13px' }, LABELS[i] || '')))) : null,
        imgs.length > 1 ? h('p', { style: 'color:var(--muted);font-size:13px;margin:4px 0' }, 'Swipe left or right to see all pictures.') : null,
        p.sample_path ? h('a', { class: 'btn line', style: 'display:block;text-align:center;margin:10px 0', href: url(p.sample_path), target: '_blank', rel: 'noopener', download: '' }, 'Download free sample (PDF)') : null,
        h('div', { class: 'card' }, h('div', { style: 'font-size:22px;font-weight:700' }, rs(p.price)), Number(p.mrp) > Number(p.price) ? h('div', {}, 'MRP ', h('s', {}, rs(p.mrp)), h('span', { style: 'color:#1a7f4b;font-weight:600' }, '  ' + off + '% off, you save ' + rs(Number(p.mrp) - Number(p.price)))) : h('div', { style: 'color:var(--muted)' }, 'MRP ' + rs(p.mrp))),
        h('button', { class: 'btn gold', style: 'width:100%', onclick: order }, KIND_ORDER[p.kind] || 'Order'), h('p', { style: 'color:var(--muted);font-size:13px;margin:6px 0' }, 'Your order message opens in WhatsApp. Send it to place the order.'));
      window.scrollTo(0, 0);
    }
    SB.select('products?select=*&active=eq.true&kind=eq.Book&order=name.asc').then((r) => { rows = r || []; list(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('h2', {}, 'Books'), box);
  }

  // PYQ Question Papers: two folders. Chapterwise PYQ is stored as category 'PYQ Paper', Board Question Paper as 'PYQ'.
  function pyqScreen() {
    const box = h('div', {}); const kinds = [['PYQ Paper', 'Chapterwise PYQ', '📕'], ['PYQ', 'Board Question Paper', '📜']];
    function top() {
      box.replaceChildren(h('h2', {}, 'PYQ Question Papers'), ...kinds.map(([cat, label, ic]) => h('button', { class: 'pick folder', onclick: () => open(cat, label) }, h('b', {}, ic + '  ' + label))));
    }
    function open(cat, label) {
      box.replaceChildren(h('button', { class: 'btn line', style: 'margin-bottom:8px', onclick: top }, 'Back to PYQ folders'), materialScreen({ title: label, cats: [cat], labels: { [cat]: label } }));
      window.scrollTo(0, 0);
    }
    top();
    return box;
  }

  // ---- Papers written by students and checked by the answer key (Paper Checking and Mission Board) ----
  const SHEET_SRC = { check: { table: 'paper_checks', qp: 'qp_path' }, mission: { table: 'mission_papers', qp: 'file_path' } };
  async function putPdf(file, folder, opt) {
    opt = opt || {};
    if (!file) throw new Error('Please choose a PDF file.');
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') throw new Error('Please choose a PDF file.');
    const maxMb = opt.maxMb || 20;
    if (file.size > maxMb * 1024 * 1024) throw new Error('The PDF must be smaller than ' + maxMb + ' MB.' + (maxMb > 20 ? ' Scan with a lower quality (150 dpi, black and white) to make it smaller.' : ''));
    const path = folder + '/' + (opt.prefix || '') + newId() + '.pdf';
    await SB.upload('materials', path, new File([file], 'paper.pdf', { type: 'application/pdf' }));
    return path;
  }
  function pdfButton(label, onFile, cls) {
    const inp = h('input', { type: 'file', accept: 'application/pdf,.pdf', style: 'display:none' });
    inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; inp.value = ''; if (f) onFile(f); });
    return h('button', { type: 'button', class: 'btn ' + (cls || 'line'), onclick: () => inp.click() }, label, inp);
  }
  const sheetPill = (s) => h('span', { class: 'pill' + (s.status === 'error' ? ' bad' : '') }, { uploaded: 'Not checked yet', checking: 'Checking...', done: 'Checked', error: 'Could not check' }[s.status] || s.status);
  const pct = (a, b) => (Number(b) > 0 ? Math.round(1000 * Number(a) / Number(b)) / 10 : null);
  let myStudentId = null;
  async function getMyStudentId() { if (!myStudentId) { const r = await SB.select('students?select=id'); myStudentId = r && r[0] && r[0].id; } if (!myStudentId) throw new Error('Student not found.'); return myStudentId; }
  // ask the server to check, then wait until it is finished (the check runs on the server and takes a minute or two)
  async function runSheetCheck(id, onTick) {
    await SB.action({ action: 'check_sheet', sheet_id: id });
    for (let i = 0; i < 100; i++) {
      await new Promise((r) => setTimeout(r, i < 3 ? 3000 : 5000));
      const r = await SB.select('answer_sheets?select=*&id=eq.' + id); const s = r && r[0];
      if (!s) throw new Error('The paper was removed.');
      if (onTick) onTick(s);
      if (s.status === 'done' || s.status === 'error') return s;
    }
    throw new Error('Checking is taking long. Please open this page again after a few minutes.');
  }

  // the result as a printed page: name, roll number, subject, marks and question-wise marks
  function resultPrintNode(sheet, heading) {
    const res = sheet.result || {}, who = res.student || {}, omr = res.mode === 'omr', pc = pct(sheet.marks, sheet.out_of);
    const rows = omr ? (res.omr || []).map((q) => [q.no, q.marked || '-', q.correct || '-', q.marks + '/' + q.max, q.unclear ? 'unclear' : '']) : (res.questions || []).map((q) => [q.no, q.awarded + '/' + q.max, q.feedback || '', '', '']);
    return h('div', { style: 'padding:14mm 14mm;font-family:Arial,sans-serif;color:#111' },
      h('div', { style: 'text-align:center;border-bottom:3px solid #1f7a4d;padding-bottom:8px;margin-bottom:12px' }, h('div', { style: 'font-size:22px;font-weight:700;color:#1f7a4d' }, 'SANSKRUTI CLASSES'), h('div', { style: 'font-size:12px' }, 'Somthane, Tal. Sinnar, Dist. Nashik  |  9623215466')),
      h('div', { style: 'font-size:17px;font-weight:700;margin-bottom:8px' }, (omr ? 'OMR Result: ' : 'Paper Result: ') + (heading || sheet.title || '')),
      h('table', { style: 'width:100%;border-collapse:collapse;margin-bottom:12px' },
        [['Name', who.name || '-'], ['Roll number', who.roll || '-'], ['Subject', who.subject || '-'], ['Marks', Number(sheet.marks) + ' / ' + Number(sheet.out_of) + (pc != null ? '   (' + pc + '%)' : '')]].map(([k, v]) => h('tr', {}, h('td', { style: 'border:1px solid #999;padding:5px 8px;width:30%;background:#eef6f1;font-weight:700' }, k), h('td', { style: 'border:1px solid #999;padding:5px 8px' }, v)))),
      h('table', { style: 'width:100%;border-collapse:collapse;font-size:12px' }, h('tr', {}, (omr ? ['Q', 'Marked', 'Correct', 'Marks', ''] : ['Q', 'Marks', 'Remark', '', '']).slice(0, omr ? 5 : 3).map((t) => h('th', { style: 'border:1px solid #999;padding:4px 6px;background:#1f7a4d;color:#fff;text-align:left' }, t))),
        rows.map((r) => h('tr', {}, r.slice(0, omr ? 5 : 3).map((c) => h('td', { style: 'border:1px solid #999;padding:3px 6px' }, c))))),
      h('div', { style: 'margin-top:14px;font-size:11px;color:#555' }, 'Checked by the answer key using AI.'));
  }

  // ---- keeping the server light: scanned answer papers are deleted after checking, the marks and results stay ----
  // paper PDFs of checked students: first clear the file name in the table (this fails safely), then delete the files
  async function freePaperFiles(rows) {
    for (let i = 0; i < rows.length; i += 40) {
      const part = rows.slice(i, i + 40);
      await SB.update('answer_sheets?id=in.(' + part.map((x) => x.id).join(',') + ')', { file_path: null });
      await SB.removeFiles('materials', part.map((x) => x.file_path));
    }
  }
  async function keepDays() { try { const r = await SB.select('settings?select=value&key=eq.paper_keep_days'); return Number(r && r[0] && r[0].value) || 0; } catch (e) { return 0; } }
  // the Director's app deletes the papers that are older than the chosen number of days (each time the app is opened)
  async function autoCleanup() {
    try {
      const d = await keepDays(); if (d <= 0) return;
      const cut = new Date(Date.now() - d * 86400000).toISOString();
      const rows = (await SB.select('answer_sheets?select=id,file_path&status=eq.done&file_path=not.is.null&checked_at=lt.' + encodeURIComponent(cut) + '&limit=200')) || [];
      if (rows.length) await freePaperFiles(rows);
    } catch (e) { /* tried again the next time */ }
  }
  // a PDF made of page pictures (JPEG), so that a student can keep the checked paper on his own phone
  function jpegsToPdf(pages) {
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, head, stream) => { offs[n] = len; push(n + ' 0 obj\n' + head + (stream ? '\nstream\n' : '\n')); if (stream) { push(stream); push('\nendstream\n'); } push('endobj\n'); };
    push('%PDF-1.4\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pages.map((_, i) => (3 + 3 * i) + ' 0 R').join(' ') + '] >>');
    pages.forEach((pg, i) => {
      const W = 595, H = Math.round(595 * pg.h / pg.w), c = 'q ' + W + ' 0 0 ' + H + ' 0 0 cm /Im0 Do Q';
      obj(3 + 3 * i, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + (5 + 3 * i) + ' 0 R >> >> /Contents ' + (4 + 3 * i) + ' 0 R >>');
      obj(4 + 3 * i, '<< /Length ' + c.length + ' >>', c);
      obj(5 + 3 * i, '<< /Type /XObject /Subtype /Image /Width ' + pg.w + ' /Height ' + pg.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.bytes.length + ' >>', pg.bytes);
    });
    const n = 3 + 3 * pages.length, xr = len;
    push('xref\n0 ' + n + '\n0000000000 65535 f \n' + offs.slice(1, n).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('') + 'trailer\n<< /Size ' + n + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF');
    const out = new Uint8Array(len); let o = 0; parts.forEach((b) => { out.set(b, o); o += b.length; }); return out;
  }
  // first page of the downloaded checked paper: name, marks and question-wise marks
  function summaryCanvas(sheet, heading) {
    const res = sheet.result || {}, who = res.student || {}, qs = res.questions || [], W = 1200, pad = 70, pc = pct(sheet.marks, sheet.out_of);
    const probe = document.createElement('canvas').getContext('2d'), lines = [];
    const px = (f) => parseInt(f.match(/(\d+)px/)[1], 10);
    const wrap = (text, font, x, color, gap) => { probe.font = font; let cur = ''; String(text || '').split(/\s+/).forEach((w) => { const t = cur ? cur + ' ' + w : w; if (probe.measureText(t).width > W - pad - x) { lines.push([cur, font, x, color, gap]); cur = w; } else cur = t; }); if (cur) lines.push([cur, font, x, color, gap]); };
    qs.forEach((q) => {
      lines.push(['Question ' + q.no + '    ' + q.awarded + ' / ' + q.max, 'bold 30px sans-serif', pad, q.awarded >= q.max ? '#1a7f37' : '#c0291f', 18]);
      if (q.correct_answer) wrap('Correct answer: ' + q.correct_answer, '24px sans-serif', pad + 20, '#222', 4);
      if (q.feedback) wrap(q.feedback, '22px sans-serif', pad + 20, '#555', 4);
    });
    const H = Math.max(1700, 400 + lines.reduce((a, l) => a + px(l[1]) * 1.35 + l[4], 0) + 80);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = Math.round(H); const c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, cv.height); c.fillStyle = '#1f7a4d'; c.font = 'bold 44px sans-serif'; c.fillText('SANSKRUTI CLASSES', pad, 80);
    c.fillStyle = '#444'; c.font = '24px sans-serif'; c.fillText('At Post Somthane, Tal. Sinnar, Dist. Nashik - 422103   |   Director Rushi Kadam: 9623215466 / 9579401530', pad, 118);
    c.fillStyle = '#111'; c.font = 'bold 34px sans-serif'; c.fillText('Checked paper: ' + (heading || sheet.title || ''), pad, 190);
    c.font = '28px sans-serif'; c.fillText([who.name, who.roll ? 'Roll no ' + who.roll : null, who.subject].filter(Boolean).join('   |   '), pad, 240);
    c.fillStyle = '#d11a1a'; c.font = 'bold 48px sans-serif'; c.fillText('Marks: ' + Number(sheet.marks) + ' / ' + Number(sheet.out_of) + (pc != null ? '   (' + pc + '%)' : ''), pad, 305);
    let y = 370; lines.forEach((l) => { c.font = l[1]; c.fillStyle = l[3]; c.fillText(l[0], l[2], y); y += px(l[1]) * 1.35 + l[4]; });
    return cv;
  }

  // The checked paper: the student's own pages with red pen marks, then the question-wise details
  function openSheetResult(sheet, heading) {
    const body = h('div', { class: 'viewer-body' }, h('div', { class: 'viewer-msg' }, 'Opening...'));
    const close = () => { ov.remove(); document.body.classList.remove('viewing'); };
    const ov = h('div', { class: 'viewer' }, h('div', { class: 'viewer-top' }, h('b', {}, heading || sheet.title || 'Checked paper'), h('span', { style: 'flex:1' }), ((sheet.result || {}).mode !== 'omr' && sheet.file_path) ? h('button', { class: 'btn gold', id: 'viewer_dl', onclick: (ev) => dlPdf(ev.target) }, 'Download PDF') : null, h('button', { class: 'btn ' + (((sheet.result || {}).mode !== 'omr' && sheet.file_path) ? 'line' : 'gold'), onclick: () => printNode(resultPrintNode(sheet, heading), false) }, 'Print result'), h('button', { class: 'btn line', id: 'viewer_close', onclick: close }, 'Close')), body);
    document.body.append(ov); document.body.classList.add('viewing');
    const res = sheet.result || {}, qs = res.questions || [];
    const red = '#d11a1a';
    const mark = (ctx, st, W, H, ok) => {
      const x = st.x * W, y = st.y * H, w = Math.min(st.w, 1 - st.x) * W, hh = Math.min(st.h, 1 - st.y) * H;
      ctx.strokeStyle = red; ctx.fillStyle = red; ctx.lineWidth = Math.max(2, W / 300); ctx.lineCap = 'round';
      if (!ok) { ctx.strokeRect(x, y, Math.max(w, 12), Math.max(hh, 10)); }
      ctx.font = 'bold ' + Math.round(Math.max(22, W / 16)) + 'px sans-serif'; ctx.textBaseline = 'middle';
      ctx.fillText(ok ? '✓' : '✗', Math.max(2, x - W / 11), y + Math.max(hh, 10) / 2);
    };
    // the correct answer of a wrong step, written in green under its red box (like a teacher's correction)
    const fixText = (ctx, txt, st, W, H) => {
      if (!txt) return;
      const fs = Math.round(Math.max(16, W / 40)), x = Math.max(8, st.x * W), y = Math.min(H - fs * 2.6, (st.y + st.h) * H + 4), maxW = W - x - 10;
      ctx.font = 'bold ' + fs + 'px sans-serif'; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
      const words = ('Correct: ' + txt).split(/\s+/), lines = []; let cur = '';
      words.forEach((w) => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
      if (cur) lines.push(cur);
      const shown = lines.slice(0, 3), bw = Math.min(maxW, Math.max(...shown.map((l) => ctx.measureText(l).width)) + 10);
      ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.fillRect(x - 4, y - 2, bw + 4, shown.length * fs * 1.2 + 4);
      ctx.fillStyle = '#0b7a35'; shown.forEach((l, k) => ctx.fillText(l, x, y + k * fs * 1.2));
      ctx.textBaseline = 'middle';
    };
    // the red pen marks and the question score on page i of the student's paper
    const paintPage = (ctx, i, W, H) => {
      qs.forEach((q) => { const ss = q.steps || []; let fixedQ = false;
        ss.forEach((st) => { if (st.page === i) { mark(ctx, st, W, H, st.ok); if (!st.ok) { const t = st.fix || (!fixedQ && !ss.some((z) => z.fix) ? q.correct_answer : ''); if (t) { fixText(ctx, t, st, W, H); fixedQ = true; } } } });
        const f = ss.find((st) => st.page === i); if (f) { ctx.fillStyle = red; ctx.font = 'bold ' + Math.round(Math.max(16, W / 24)) + 'px sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'right'; ctx.fillText(q.awarded + '/' + q.max, W - 8, f.y * H + 8); ctx.textAlign = 'left'; } });
    };
    const dlPdf = async (btn) => {
      const old = btn.textContent; btn.disabled = true; btn.textContent = 'Making PDF...';
      try {
        const lib = await loadPdfLib(), blob = await SB.fileBlob('materials', sheet.file_path);
        const doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise, W = 1200, pages = [];
        const jpg = async (cv) => new Uint8Array(await (await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.82))).arrayBuffer());
        const sc = summaryCanvas(sheet, heading); pages.push({ w: sc.width, h: sc.height, bytes: await jpg(sc) });
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i), vp0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: W / vp0.width });
          const cv = document.createElement('canvas'); cv.width = Math.floor(vp.width); cv.height = Math.floor(vp.height);
          const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
          await page.render({ canvasContext: ctx, canvas: cv, viewport: vp }).promise; paintPage(ctx, i, cv.width, cv.height);
          pages.push({ w: cv.width, h: cv.height, bytes: await jpg(cv) });
        }
        await saveBlob(new Blob([jpegsToPdf(pages)], { type: 'application/pdf' }), safeName('Checked_paper_' + (heading || sheet.title || '')) + '.pdf');
      } catch (e) { alert('Could not make the PDF. ' + errText(e)); }
      btn.disabled = false; btn.textContent = old;
    };
    const details = qs.map((q) => h('div', { class: 'card', style: 'background:#fff;color:var(--ink);user-select:text' },
      h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, 'Question ' + q.no), h('b', { style: 'color:' + (q.awarded >= q.max ? 'var(--ok)' : 'var(--bad)') }, q.awarded + ' / ' + q.max)),
      q.student_answer ? h('div', { style: 'margin-top:6px' }, h('b', {}, 'You wrote: '), q.student_answer) : null,
      h('div', { style: 'margin-top:4px;color:var(--ok)' }, h('b', {}, 'Correct answer: '), q.correct_answer || '-'),
      q.feedback ? h('div', { style: 'margin-top:4px;color:var(--muted)' }, q.feedback) : null,
      (q.steps || []).length ? h('div', { style: 'margin-top:6px' }, q.steps.map((st) => h('div', { style: 'color:' + (st.ok ? 'var(--ok)' : '#d11a1a') + ';margin-top:2px' }, (st.ok ? '✓ ' : '✗ ') + st.text + (st.max ? '  (' + st.marks + '/' + st.max + ')' : '') + (st.note ? ' - ' + st.note : ''))) ) : null));
    (async () => {
      try {
        const who = res.student || {};
        const head = h('div', { class: 'card', style: 'background:#fff;color:var(--ink);user-select:text' }, who.name || who.roll || who.subject ? h('div', { style: 'margin-bottom:6px;color:var(--muted)' }, [who.name, who.roll ? 'Roll no ' + who.roll : null, who.subject].filter(Boolean).join('  |  ')) : null, h('div', { style: 'font-size:26px;font-weight:700;color:var(--navy)' }, Number(sheet.marks) + ' / ' + Number(sheet.out_of), pct(sheet.marks, sheet.out_of) != null ? h('span', { style: 'font-size:15px;color:var(--muted);font-weight:400' }, '   ' + pct(sheet.marks, sheet.out_of) + '%') : null),
          res.overall ? h('div', { style: 'margin-top:4px' }, res.overall) : null, h('div', { style: 'margin-top:6px;color:var(--muted);font-size:13px' }, 'Checked by the answer key using AI. If you think a mark is wrong, show the paper to your teacher.'));
        if (res.mode === 'omr') {
          const rows = res.omr || [], right = rows.filter((q) => q.ok).length, unclear = rows.filter((q) => q.unclear).length;
          body.replaceChildren(head, h('div', { class: 'card', style: 'background:#fff;color:var(--ink);user-select:text' }, h('div', { style: 'margin-bottom:6px' }, right + ' correct out of ' + rows.length + ' questions' + (unclear ? '.  ' + unclear + ' answers were not clear: please check them by hand on the sheet.' : '')),
            h('div', { style: 'overflow-x:auto' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Q', 'Marked', 'Correct', 'Marks', ''].map((t) => h('th', {}, t)))),
              h('tbody', {}, rows.map((q) => h('tr', { style: q.ok ? '' : 'color:#d11a1a' }, h('td', {}, q.no), h('td', {}, q.marked || '-'), h('td', {}, q.correct || '-'), h('td', {}, q.marks + '/' + q.max), h('td', {}, q.unclear ? 'not clear' : (q.note || (q.ok ? '\u2713' : '\u2717'))))))))));
          return;
        }
        if (!sheet.file_path) { body.replaceChildren(head, h('div', { class: 'msg info' }, 'The scanned paper was removed to save space. The marks and answers are shown below.'), h('h3', { style: 'color:#fff;margin:14px 4px 6px' }, 'Question-wise marks'), ...details); return; }
        const blob = await SB.fileBlob('materials', sheet.file_path), lib = await loadPdfLib();
        const doc = await lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) }).promise;
        const width = Math.max(240, Math.min(body.clientWidth - 16, 900)), dpr = Math.min(window.devicePixelRatio || 1, 2);
        const kd = await keepDays();
        body.replaceChildren(head, kd > 0 ? h('div', { class: 'msg info' }, 'The scanned paper is kept on the server for ' + kd + ' days after checking. Press "Download PDF" to keep your checked paper on your phone.') : null);
        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i), vp0 = page.getViewport({ scale: 1 }), vp = page.getViewport({ scale: width / vp0.width });
          const cv = document.createElement('canvas'); cv.width = Math.floor(vp.width * dpr); cv.height = Math.floor(vp.height * dpr); cv.style.width = Math.floor(vp.width) + 'px'; cv.style.height = Math.floor(vp.height) + 'px';
          const wrap = h('div', { class: 'pg', style: 'width:' + Math.floor(vp.width) + 'px;height:' + Math.floor(vp.height) + 'px' }, cv); body.append(wrap);
          const ctx = cv.getContext('2d');
          await page.render({ canvasContext: ctx, canvas: cv, viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise;
          ctx.save(); if (dpr !== 1) ctx.scale(dpr, dpr);
          paintPage(ctx, i, vp.width, vp.height);
          ctx.restore();
        }
        body.append(h('h3', { style: 'color:#fff;margin:14px 4px 6px' }, 'Question-wise marks'), ...details);
      } catch (e) { body.replaceChildren(h('div', { class: 'viewer-msg' }, 'Could not open the checked paper. ' + errText(e)), ...details); }
    })();
  }

  // What a student sees under a paper: upload his written paper, wait for the check, open the checked paper
  function studentSheetBox(source, p, title) {
    const box = h('div', { style: 'margin-top:8px' });
    const say = (t, cls) => h('div', { class: 'msg ' + (cls || 'info') }, t);
    async function draw() {
      box.replaceChildren(say('Loading...'));
      try {
        const mine = (await SB.select('answer_sheets?select=*&source=eq.' + source + '&source_id=eq.' + p.id)) || [], s = mine[0];
        const check = async (id) => {
          box.replaceChildren(say('Your paper is being checked. This takes one or two minutes. You can wait here.'));
          try { await runSheetCheck(id); } catch (e) { box.replaceChildren(say(errText(e), 'err')); return; }
          draw();
        };
        if (s && s.status === 'done') return box.replaceChildren(h('div', { class: 'row' }, h('b', {}, 'Your score: ' + Number(s.marks) + ' / ' + Number(s.out_of)), h('button', { class: 'btn gold', onclick: () => openSheetResult(s, title) }, 'See checked paper')));
        if (s && s.status === 'checking') return check(s.id);
        if (s) return box.replaceChildren(s.status === 'error' ? say(s.error || 'Could not check this paper.', 'err') : say('Your paper is uploaded.'),
          h('div', { class: 'row' }, h('button', { class: 'btn gold', onclick: () => check(s.id) }, s.status === 'error' ? 'Check again' : 'Check my paper'),
            h('button', { class: 'btn line', onclick: async () => { if (!confirm('Remove this uploaded paper so that you can upload again?')) return; try { await SB.remove('answer_sheets?id=eq.' + s.id); SB.removeFiles('materials', [s.file_path]).catch(() => {}); draw(); } catch (e) { box.replaceChildren(say(errText(e), 'err')); } } }, 'Upload again')));
        if (p.accepting === false) return box.replaceChildren(say('Submissions are closed for this paper.'));
        if (!p.key_path) return box.replaceChildren(say('Checking is not ready for this paper yet.'));
        box.replaceChildren(h('div', { style: 'color:var(--muted);font-size:13px;margin-bottom:6px' }, 'Write the paper on sheets, scan all pages into ONE PDF (any scanner app) and upload it.'),
          pdfButton('Upload my written paper (PDF)', async (f) => {
            box.replaceChildren(say('Uploading...'));
            try {
              const sid = await getMyStudentId(), path = await putPdf(f, 'answers/' + sid);
              const r = await SB.insert('answer_sheets', [{ source, source_id: p.id, student_id: sid, title, file_path: path }]);
              check(r[0].id);
            } catch (e) { box.replaceChildren(say(errText(e), 'err')); setTimeout(draw, 4000); }
          }, 'gold'));
      } catch (e) { box.replaceChildren(say(errText(e), 'err')); }
    }
    draw();
    return box;
  }

  // What the Director or a teacher sees: question paper, answer key, who submitted, check, delete
  function staffSheets(source, p, title) {
    const T = SHEET_SRC[source], box = h('div', {}), list = h('div', {}), msg = h('div', {}); let timer = null;
    const bad = (e) => msg.replaceChildren(h('div', { class: 'msg err' }, errText(e)));
    async function setFile(field, f) {
      msg.replaceChildren(h('div', { class: 'msg info' }, 'Uploading...'));
      try { const path = await putPdf(f, 'papers/' + p.id); const old = p[field]; await SB.update(T.table + '?id=eq.' + p.id, { [field]: path }); p[field] = path; if (old) SB.removeFiles('materials', [old]).catch(() => {}); msg.replaceChildren(); drawTop(); } catch (e) { bad(e); }
    }
    const top = h('div', {});
    function drawTop() {
      const line = (label, field, canUpload) => h('div', { class: 'row', style: 'margin:6px 0;align-items:center' }, h('b', { style: 'min-width:150px' }, label),
        p[field] ? h('span', { class: 'pill' }, 'added') : h('span', { class: 'pill bad' }, 'not added'),
        p[field] ? h('button', { class: 'btn line', onclick: () => openViewer(label, p[field], true) }, 'View') : null,
        canUpload ? pdfButton(p[field] ? 'Replace PDF' : 'Upload PDF', (f) => setFile(field, f)) : null);
      top.replaceChildren(
        source === 'check' ? line('Question paper', 'qp_path', true) : null,
        line('Answer key and marking scheme', 'key_path', true),
        h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, p.mode === 'omr' ? 'In the answer key write the correct option of every question (and the marks, if not 1 each).' : 'Write the marks of every question and every step in the answer key. The checking follows it.'),
        source === 'mission' ? h('button', { class: 'btn ' + (p.accepting === false ? 'gold' : 'line'), onclick: async () => { try { const v = p.accepting === false; await SB.update(T.table + '?id=eq.' + p.id, { accepting: v }); p.accepting = v; drawTop(); } catch (e) { bad(e); } } },
          p.accepting === false ? 'Students cannot submit now. Tap to allow' : 'Students can submit. Tap to stop submissions') : addForm());
    }
    // Paper Checking: the Director or the teacher scans the whole class into ONE PDF; the app finds each student's pages by name and roll number
    function addForm() {
      const wrap = h('div', { class: 'card', style: 'background:var(--soft)' }), prog = h('div', {});
      const say = (t, cls) => prog.replaceChildren(h('div', { class: 'msg ' + (cls || 'info') }, t));
      async function classUpload(f) {
        let path = null;
        try {
          say('Uploading the class PDF...');
          path = await putPdf(f, 'papers/' + p.id, { maxMb: 50, prefix: 'class-' });
          const lib = await loadPdfLib(), total = (await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise).numPages;
          const starts = []; for (let n = 1; n <= total; n += 20) starts.push(n);
          const labels = []; let next = 0, readPages = 0, fail = null;
          const worker = async () => {
            while (next < starts.length && !fail) {
              const from = starts[next++];
              try { const r = await SB.action({ action: 'batch_labels', paper_id: p.id, path, from }); labels.push(...(r.labels || [])); readPages += (r.labels || []).length; say('Reading the pages and finding the students... ' + readPages + ' of ' + total + ' pages'); }
              catch (e) { fail = e; }
            }
          };
          say('Reading the pages and finding the students... 0 of ' + total + ' pages');
          await Promise.all([worker(), worker(), worker()]);
          if (fail) throw fail;
          say('Cutting the papers of each student...');
          const r = await SB.action({ action: 'batch_split', paper_id: p.id, path, labels });
          path = null;
          const created = r.created || [];
          prog.replaceChildren(h('div', { class: 'msg ok' }, created.length + ' students found. Checking started. Keep this page open until it finishes.'),
            (r.unmatched || []).length ? h('div', { class: 'msg err' }, 'Could not find the student for: ' + r.unmatched.map((u) => 'pages ' + u.pages + (u.read_roll || u.read_name ? ' (read: ' + [u.read_roll, u.read_name].filter(Boolean).join(', ') + ')' : '')).join('; ') + '. Add these papers one by one below.') : null,
            (r.missing || []).length ? h('div', { class: 'msg info' }, 'No paper found for: ' + r.missing.map((m) => m.roll_no + ' ' + m.name).join(', ') + '.') : null);
          loadList();
          let q = 0, doneN = 0; const status = h('div', { class: 'msg info' }, 'Checking 0 of ' + created.length); prog.append(status);
          const chk = async () => { while (q < created.length) { const c = created[q++]; try { await runSheetCheck(c.sheet_id); } catch (e) { /* the list shows the error of this paper */ } doneN++; status.textContent = 'Checked ' + doneN + ' of ' + created.length; loadList(); } };
          await Promise.all([chk(), chk(), chk()]);
          status.textContent = 'Finished. ' + doneN + ' papers checked.'; loadList();
        } catch (e) {
          say(errText(e), 'err');
          if (path) SB.removeFiles('materials', [path]).catch(() => {});
        }
      }
      const isExt = p.standard === 'EXT', omr = p.mode === 'omr';
      const sel = h('select', { id: 'as_stu' }, h('option', { value: '' }, 'Loading students...'));
      const xName = h('input', { id: 'as_xname', placeholder: 'Student name' }), xRoll = h('input', { id: 'as_xroll', placeholder: 'Roll number' }), xSubj = h('input', { id: 'as_xsubj', placeholder: 'Subject', value: p.subject || '' });
      if (!isExt) SB.select('students?select=id,roll_no,full_name&status=eq.active&standard=eq.' + p.standard + '&order=roll_no.asc').then((r) => { sel.replaceChildren(h('option', { value: '' }, 'Select student'), ...(r || []).map((x) => h('option', { value: x.id }, x.roll_no + '  ' + x.full_name))); }, bad);
      wrap.append(h('b', {}, omr ? (isExt ? 'OMR sheets of all external students' : 'OMR sheets of the whole class') : (isExt ? 'Written papers of all external students' : 'Written papers of the whole class')),
        h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, 'Scan the ' + (omr ? 'OMR sheets' : 'papers') + ' of all students one after another into ONE PDF (up to 50 MB, any number of pages). Every student must write his name and roll number ' + (omr ? 'on the sheet' : 'on the first page') + '. The app reads the name, roll number and subject from each paper, checks it by the answer key and records the marks.' + (isExt ? ' These students are not in our record, so only their name, roll number and subject are kept with the result.' : '')),
        pdfButton('Upload whole class PDF', classUpload, 'gold'), prog,
        h('div', { style: 'margin-top:14px' }, h('b', {}, 'Or add one student\'s paper')), isExt ? h('div', {}, field('Name', xName), field('Roll number', xRoll), field('Subject', xSubj)) : sel,
        h('div', { style: 'margin-top:8px' }, pdfButton('Upload this student\'s paper (PDF)', async (f) => {
          if (isExt ? xName.value.trim().length < 2 : !sel.value) return bad(new Error(isExt ? 'Please write the student name first.' : 'Please select the student first.'));
          msg.replaceChildren(h('div', { class: 'msg info' }, 'Uploading...'));
          try { const path = await putPdf(f, isExt ? 'answers/ext/' + p.id : 'answers/' + sel.value); await SB.insert('answer_sheets', [isExt ? { source, source_id: p.id, student_id: null, ext_name: xName.value.trim(), ext_roll: xRoll.value.trim() || null, ext_subject: xSubj.value.trim() || null, title, file_path: path } : { source, source_id: p.id, student_id: sel.value, title, file_path: path }]); if (isExt) { xName.value = ''; xRoll.value = ''; } msg.replaceChildren(h('div', { class: 'msg ok' }, 'Added. Now press "Check now" below.')); sel.value = ''; loadList(); }
          catch (e) { bad(/duplicate|unique/i.test(errText(e)) ? new Error('This student already has a paper here. Delete it below first to add again.') : e); }
        })));
      return wrap;
    }
    async function loadList() {
      clearTimeout(timer);
      try {
        const rows = (await SB.select('answer_sheets?select=*,students(roll_no,full_name,standard,gender)&source=eq.' + source + '&source_id=eq.' + p.id + '&order=created_at.asc')) || [];
        // parent numbers (only staff who may see them get rows back), for the manual WhatsApp "Send" button
        const dn = rows.filter((x) => x.status === 'done' && x.student_id).map((x) => x.student_id), cm = {};
        if (dn.length) { try { ((await SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name&student_id=in.(' + dn.join(',') + ')')) || []).forEach((c) => { cm[c.student_id] = c; }); } catch (e) { /* no right to see numbers */ } }
        const waBtn = (x) => {
          const c = cm[x.student_id], n = c && (c.parent_mobile || c.mobile); if (!n || !x.students) return null;
          const pc2 = pct(x.marks, x.out_of), cl = !x.students.standard ? '' : x.students.standard === 'MSCIT' ? 'MS-CIT' : 'इयत्ता ' + x.students.standard;
          const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', आपला पाल्य ' + x.students.full_name + (cl ? ' (' + cl + ')' : '') + ' यांनी "' + (title || x.title || 'पेपर') + '" या पेपरमध्ये ' + nz(x.out_of) + ' पैकी ' + nz(x.marks) + ' गुण' + (pc2 != null ? ' (' + pc2 + '%)' : '') + ' मिळवले आहेत. तपासलेला पेपर ॲपमध्ये Paper Score मध्ये पाहता येईल. - संस्कृती क्लासेस, सोमठाणे';
          return h('a', { class: 'btn line', href: 'https://wa.me/91' + n + '?text=' + encodeURIComponent(t), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Send to parent');
        };
        const pend = rows.filter((s) => s.status === 'uploaded' || s.status === 'error');
        // after the result is final: delete the students' paper PDFs (marks, results, question paper and answer key stay)
        const freeBar = (all) => {
          const held = all.filter((x) => x.status === 'done' && x.file_path);
          if (!held.length) return null;
          return h('div', { class: 'card', style: 'margin:0 0 8px' }, h('b', {}, 'Free up space'),
            h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, 'When the result is final, delete the scanned papers of the checked students (' + held.length + ' PDF' + (held.length > 1 ? 's' : '') + '). Marks, results and the checked-paper details stay. The question paper and answer key stay too. The written pages can no longer be shown.'),
            h('button', { class: 'btn red', onclick: async (ev) => {
              if (!confirm('Is the result final?\n\nThe scanned papers of ' + held.length + ' checked student' + (held.length > 1 ? 's' : '') + ' will be deleted from the server. Marks and results stay. This cannot be undone.')) return;
              ev.target.disabled = true; ev.target.textContent = 'Deleting...';
              try {
                await freePaperFiles(held);
                loadList();
              } catch (e) { ev.target.disabled = false; ev.target.textContent = 'Free up space'; bad(e); }
            } }, 'Free up space (' + held.length + ')'));
        };
        const go = async (s) => { try { await SB.action({ action: 'check_sheet', sheet_id: s.id }); } catch (e) { bad(e); } loadList(); };
        list.replaceChildren(h('h3', { style: 'margin:12px 0 6px' }, (source === 'check' ? 'Written papers added (' : 'Papers submitted by students (') + rows.length + ')'),
          freeBar(rows),
          pend.length ? h('button', { class: 'btn gold', style: 'margin-bottom:8px', onclick: async () => { for (const s of pend) await go(s); } }, 'Check all waiting papers (' + pend.length + ')') : null,
          ...(rows.length ? rows.map((s) => h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, (s.students ? s.students.roll_no + '  ' + s.students.full_name : [s.ext_roll, s.ext_name || 'External student'].filter(Boolean).join('  ')) + (s.ext_subject ? '  (' + s.ext_subject + ')' : '')), sheetPill(s)),
            s.status === 'done' ? h('div', { style: 'margin:4px 0;font-weight:700' }, Number(s.marks) + ' / ' + Number(s.out_of)) : null, s.status === 'error' && s.error ? h('div', { style: 'color:var(--bad);font-size:13px;margin:4px 0' }, s.error) : null,
            h('div', { class: 'row', style: 'margin-top:6px' },
              s.status === 'done' ? h('button', { class: 'btn line', onclick: () => openSheetResult(s, ((s.students ? s.students.full_name : s.ext_name) || '') + ' - ' + (title || '')) }, 'Checked paper') : null,
              s.status === 'done' ? waBtn(s) : null,
              s.file_path ? h('button', { class: 'btn line', onclick: () => openViewer('Written paper', s.file_path, true) }, 'Written paper') : h('small', { style: 'color:var(--muted);align-self:center' }, 'Paper PDF removed to save space'),
              s.status !== 'checking' && s.file_path ? h('button', { class: 'btn ' + (s.status === 'done' ? 'line' : 'gold'), onclick: () => go(s) }, s.status === 'done' ? 'Check again' : 'Check now') : null,
              h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this submitted paper?')) return; try { await SB.remove('answer_sheets?id=eq.' + s.id); if (s.file_path) SB.removeFiles('materials', [s.file_path]).catch(() => {}); loadList(); } catch (e) { bad(e); } } }, 'Delete')))) : [h('div', { class: 'msg info' }, source === 'check' ? 'No written paper added yet.' : 'No student has submitted yet.')]));
        if (rows.some((s) => s.status === 'checking') && box.isConnected) timer = setTimeout(loadList, 6000);
      } catch (e) { list.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    drawTop(); loadList();
    box.append(top, msg, list);
    return box;
  }

  // ---- Paper Checking (Director) and Paper Score (student) ----
  function paperCheckScreen() {
    const box = h('div', {}); let list = []; const ctx = { mode: null, cls: null };
    const bad = (e) => h('div', { class: 'msg err' }, errText(e));
    const MODE_NAME = { theory: 'Theory paper checking', omr: 'OMR checking' };
    // Director: after how many days the scanned papers of checked students are deleted by themselves
    function keepCard() {
      const sel = h('select', { id: 'pc_keep' }, [[0, 'Never (I delete them with "Free up space")'], [7, '7 days after checking'], [15, '15 days after checking'], [30, '30 days after checking'], [60, '60 days after checking']].map(([v, l]) => h('option', { value: String(v) }, l)));
      const m = h('small', { style: 'color:var(--muted)' });
      keepDays().then((d) => { sel.value = String(d); if (sel.value !== String(d)) sel.value = '0'; });
      sel.addEventListener('change', async () => { try { await SB.upsert('settings', [{ key: 'paper_keep_days', value: Number(sel.value) }], 'key'); m.textContent = 'Saved. Marks and results always stay.'; } catch (e) { m.textContent = errText(e); } });
      return h('div', { class: 'card', style: 'margin:0 0 10px' }, h('b', {}, 'Save server space'), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, 'Delete the scanned papers of checked students by themselves. Students can download their checked paper before that.'), sel, m);
    }
    function showChooser() {
      ctx.mode = null; ctx.cls = null;
      box.replaceChildren(h('div', { style: 'color:var(--muted);margin-bottom:8px' }, 'What do you want to check?'),
        h('button', { class: 'pick folder', onclick: () => showClass('theory') }, h('b', {}, '\u270D\uFE0F  Theory paper checking'), h('br'), h('span', { style: 'color:var(--muted)' }, 'Written answers: step-wise marks with red pen marks')),
        h('div', { class: 'msg info' }, 'OMR sheets are checked in More > OMR Check (free).'), state.profile.role === 'director' ? keepCard() : null);
    }
    function showClass(mode) {
      ctx.mode = mode; ctx.cls = null;
      const ext = state.profile.role === 'director' || !state.teacher || !state.teacher.standards || !state.teacher.standards.length || state.teacher.standards.includes('EXT');
      box.replaceChildren(h('button', { class: 'btn line', onclick: showChooser }, 'Back'), h('h3', { style: 'margin:10px 0 6px' }, MODE_NAME[mode] + ': choose the class'),
        ...staffStds(EXAM_STDS).map((c) => h('button', { class: 'pick folder', onclick: () => { ctx.cls = c; showList(); } }, h('b', {}, stdLabel(c)))),
        ext ? h('button', { class: 'pick folder', onclick: () => { ctx.cls = 'EXT'; showList(); } }, h('b', {}, 'External students'), h('br'), h('span', { style: 'color:var(--muted)' }, 'Students who are not in our record')) : null);
    }
    async function showList() {
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        list = (await SB.select('paper_checks?select=*&mode=eq.' + ctx.mode + '&standard=eq.' + ctx.cls + '&order=paper_date.desc,created_at.desc')) || [];
        const msg = h('div', {});
        const title = h('input', { id: 'pc_title', placeholder: ctx.mode === 'omr' ? 'e.g. Science 1 OMR Test' : 'e.g. Science 1 Test Paper' });
        const subj = h('input', { id: 'pc_subj', placeholder: 'e.g. Science 1' });
        const date = h('input', { id: 'pc_date', type: 'date', value: new Date().toISOString().slice(0, 10) });
        const outOf = h('input', { id: 'pc_out', inputmode: 'decimal', placeholder: 'e.g. 40' });
        const add = h('button', { class: 'btn gold', onclick: async () => {
          msg.replaceChildren();
          const oo = Number(outOf.value);
          if (title.value.trim().length < 2) return msg.append(h('div', { class: 'msg err' }, 'Please enter the paper name.'));
          if (!(oo > 0)) return msg.append(h('div', { class: 'msg err' }, 'Please enter the total marks (out of).'));
          add.disabled = true;
          try { const r = await SB.insert('paper_checks', [{ standard: ctx.cls, mode: ctx.mode, subject: subj.value.trim() || null, title: title.value.trim(), paper_date: date.value, out_of: oo, created_by: SB.userId }]); showMarks(r[0]); } catch (e) { msg.append(bad(e)); add.disabled = false; }
        } }, 'Create paper');
        box.replaceChildren(h('button', { class: 'btn line', onclick: () => showClass(ctx.mode) }, 'Back'), h('h3', { style: 'margin:10px 0 6px' }, MODE_NAME[ctx.mode] + ': ' + stdLabel(ctx.cls)),
          h('div', { class: 'card' }, h('h3', {}, 'New paper'), field('Paper name', title), field('Subject', subj), field('Date', date), field(ctx.mode === 'omr' ? 'Out of (total marks of the OMR test)' : 'Out of (total marks)', outOf), msg, add),
          h('h3', { style: 'margin:14px 0 6px' }, 'Papers'),
          ...(list.length ? list.map((c) => h('button', { class: 'pick', onclick: () => showMarks(c) }, h('b', {}, c.title), h('br'), h('span', { style: 'color:var(--muted)' }, (c.subject ? c.subject + '  |  ' : '') + fmtDay(c.paper_date) + '  |  out of ' + Number(c.out_of)))) : [h('div', { class: 'msg info' }, 'No paper yet. Create the first one above.')]));
      } catch (e) { box.replaceChildren(bad(e)); }
    }
    async function showMarks(c) {
      if (c.standard === 'EXT' || c.mode === 'omr') {
        const m2 = h('div', {});
        box.replaceChildren(h('button', { class: 'btn line', onclick: showList }, 'Back'), h('h2', { style: 'margin:10px 0 2px' }, c.title), h('div', { style: 'color:var(--muted);margin-bottom:8px' }, MODE_NAME[c.mode || 'theory'] + '  |  ' + stdLabel(c.standard) + (c.subject ? '  |  ' + c.subject : '') + '  |  ' + fmtDay(c.paper_date) + '  |  out of ' + Number(c.out_of)),
          h('div', { class: 'card' }, h('h3', {}, c.mode === 'omr' ? 'Check OMR sheets with the answer key' : 'Check written papers with the answer key'), staffSheets('check', c, c.title)), m2,
          h('button', { class: 'btn red', style: 'margin-top:10px', onclick: async () => { if (!confirm('Delete this paper and all its checked results?')) return; try { await SB.remove('paper_checks?id=eq.' + c.id); showList(); } catch (e) { m2.replaceChildren(bad(e)); } } }, 'Delete paper'));
        window.scrollTo(0, 0); return;
      }
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const [studs, saved] = await Promise.all([SB.select('students?select=id,roll_no,full_name&status=eq.active&standard=eq.' + c.standard + '&order=roll_no.asc'), SB.select('paper_scores?select=*&check_id=eq.' + c.id)]);
        const by = {}; (saved || []).forEach((r) => { by[r.student_id] = r; });
        const msg = h('div', {});
        const rowsUi = (studs || []).map((s) => {
          const r = by[s.id] || {};
          const m = h('input', { inputmode: 'decimal', value: r.marks == null ? '' : String(Number(r.marks)), placeholder: '-', style: 'width:80px' });
          const a = h('input', { type: 'checkbox', checked: !!r.absent }); if (r.absent) a.checked = true;
          return { s, m, a, row: h('tr', {}, h('td', {}, s.roll_no), h('td', {}, s.full_name), h('td', {}, m), h('td', {}, h('label', { class: 'check', style: 'display:flex;align-items:center;gap:4px' }, a, 'Absent'))) };
        });
        const save = h('button', { class: 'btn gold', onclick: async () => {
          msg.replaceChildren();
          const out = [];
          for (const x of rowsUi) {
            const v = x.m.value.trim();
            if (v !== '' && (isNaN(Number(v)) || Number(v) < 0 || Number(v) > Number(c.out_of))) return msg.append(h('div', { class: 'msg err' }, 'Marks of ' + x.s.full_name + ' must be between 0 and ' + Number(c.out_of) + '.'));
            if (v !== '' || x.a.checked) out.push({ check_id: c.id, student_id: x.s.id, marks: x.a.checked || v === '' ? null : Number(v), absent: x.a.checked });
          }
          if (!out.length) return msg.append(h('div', { class: 'msg err' }, 'Please enter at least one mark.'));
          save.disabled = true;
          try { await SB.upsert('paper_scores', out, 'check_id,student_id'); msg.append(h('div', { class: 'msg ok' }, 'Saved. Students can now see their score in Paper Score.')); } catch (e) { msg.append(bad(e)); }
          save.disabled = false;
        } }, 'Save marks');
        const del = h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this paper and all its marks?')) return; try { await SB.remove('paper_checks?id=eq.' + c.id); showList(); } catch (e) { msg.append(bad(e)); } } }, 'Delete paper');
        box.replaceChildren(h('button', { class: 'btn line', onclick: showList }, 'Back'), h('h2', { style: 'margin:10px 0 2px' }, c.title), h('div', { style: 'color:var(--muted);margin-bottom:8px' }, stdLabel(c.standard) + '  |  ' + fmtDay(c.paper_date) + '  |  out of ' + Number(c.out_of)),
          h('div', { class: 'card' }, h('h3', {}, 'Check written papers with the answer key'), staffSheets('check', c, c.title)),
          h('h3', { style: 'margin:14px 0 6px' }, 'Or enter marks by hand'),
          studs && studs.length ? h('div', { style: 'overflow-x:auto' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Roll', 'Name', 'Marks', ''].map((t) => h('th', {}, t)))), h('tbody', {}, rowsUi.map((x) => x.row)))) : h('div', { class: 'msg info' }, 'No active student in this class.'),
          msg, h('div', { class: 'row', style: 'margin-top:10px' }, save, del));
        window.scrollTo(0, 0);
      } catch (e) { box.replaceChildren(bad(e)); }
    }
    showChooser();
    return h('div', {}, h('h2', {}, 'Paper Checking'), box);
  }
  // ---- helpers shared by the new screens ----
  // read every row of a list (the server gives at most 1000 rows at a time)
  async function pagedSelect(url) {
    const all = []; let off = 0;
    for (;;) {
      const pg = (await SB.select(url + (url.includes('?') ? '&' : '?') + 'limit=1000&offset=' + off)) || [];
      all.push(...pg); if (pg.length < 1000) break; off += 1000;
    }
    return all;
  }
  const MR_MONTHS = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
  const DAY_NAMES = { 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday', 7: 'Sunday' };
  const clsMr2 = (s) => (s === 'MSCIT' ? 'MS-CIT' : 'इयत्ता ' + s);
  const fmtTime = (t) => { if (!t) return ''; const [hh, mm] = t.split(':').map(Number); return ((hh % 12) || 12) + ':' + String(mm).padStart(2, '0') + ' ' + (hh < 12 ? 'AM' : 'PM'); };
  const addMonths = (isoDay, k) => { const [y, m, d] = isoDay.split('-').map(Number), t = new Date(y, m - 1 + k, 1), last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate(); return iso(new Date(t.getFullYear(), t.getMonth(), Math.min(d, last))); };
  const waLink = (num, text) => 'https://wa.me/91' + num + '?text=' + encodeURIComponent(text);
  const SIGN_OFF = '\n- संस्कृती क्लासेस, सोमठाणे 9623215466';

  // ---- academic year: the current year is saved in the app (settings), the Director starts a new year here ----
  async function currentYear(fresh) {
    if (!fresh && state.year) return state.year;
    try { const r = await SB.select('settings?select=value&key=eq.academic_year'); const v = r && r[0] && String(r[0].value || ''); if (/^[0-9]{4}-[0-9]{2}$/.test(v)) return (state.year = v); } catch (e) { /* fall back to the year in config.js */ }
    return (state.year = C.ACADEMIC_YEAR);
  }
  // students by id, whatever class they are in today (old exam results must still show them)
  async function studentsByIds(ids) {
    const out = [];
    for (let i = 0; i < ids.length; i += 40) out.push(...((await SB.select('students?select=id,roll_no,full_name,standard&id=in.(' + ids.slice(i, i + 40).join(',') + ')')) || []));
    return out;
  }
  // ---- More > OMR Check (free): reads the bubble sheets on the phone / computer itself, no AI and no server cost ----
  function omrScreen() {
    const OM = window.SKOMR;
    if (!OM) { // the reader is a separate file (omr.js); load it the first time this screen opens
      const box = h('div', {}, h('h2', {}, 'OMR Check (free)'), h('div', { class: 'msg info' }, 'Loading...'));
      const sc = document.createElement('script'); sc.src = 'omr.js?v=2';
      sc.onload = () => { if (window.SKOMR) box.replaceWith(omrScreen()); };
      sc.onerror = () => box.replaceChildren(h('h2', {}, 'OMR Check (free)'), h('div', { class: 'msg err' }, 'The OMR reader file (omr.js) is missing. Upload omr.js to GitHub next to app.js.'));
      document.head.append(sc); return box;
    }
    let cfg = {}; try { cfg = JSON.parse(localStorage.getItem('omr_cfg') || '{}'); } catch (e) { cfg = {}; }
    const keys = Object.keys(OM.SHEETS);
    const sel = h('select', { id: 'omr_type' }, keys.map((k) => h('option', { value: k }, OM.SHEETS[k].name)));
    if (cfg.type && OM.SHEETS[cfg.type]) sel.value = cfg.type;
    const title = h('input', { id: 'omr_title', placeholder: 'e.g. MHT-CET Test 05', value: cfg.title || '' });
    const keyBox = h('textarea', { id: 'omr_key', rows: '4', placeholder: 'Write the correct answers: ABCDDABC... or 1-A 2-C 3-B ...\nUse * for a dropped question (everybody gets the marks).' }); keyBox.value = cfg.key || '';
    const secBox = h('div', {}), keyInfo = h('div', { style: 'font-size:13px;margin-top:4px' }), out = h('div', {}), prog = h('div', {});
    let secInputs = [], reads = null; // reads = { total, per, pages } of the last PDF
    // names of the students (roll number -> name), kept on this device
    const normRoll = (r) => String(r == null ? '' : r).replace(/\D/g, '').replace(/^0+/, '') || (String(r).includes('0') ? '0' : '');
    const namesBox = h('textarea', { id: 'omr_names', rows: '4', placeholder: 'Paste the list from Excel: roll number and name, one student per line\n0101  Rohan Patil\n0102  Asha Shinde' }); namesBox.value = cfg.names || '';
    const namesInfo = h('div', { style: 'font-size:13px;margin-top:4px;color:var(--muted)' });
    // a student list from an Excel / CSV / text file or a PDF (typed list) becomes lines "roll  name" in the box
    async function loadNames(f) {
      namesInfo.textContent = 'Reading the file...';
      try {
        const nm = f.name.toLowerCase(); let lines = [];
        if (/\.pdf$/.test(nm)) {
          const lib = await loadPdfLib(), doc = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
          for (let n = 1; n <= doc.numPages; n++) {
            const tc = await (await doc.getPage(n)).getTextContent(), rowsY = {};
            tc.items.forEach((it) => { if (!String(it.str).trim()) return; const y = Math.round(it.transform[5] / 3); (rowsY[y] = rowsY[y] || []).push([it.transform[4], String(it.str).trim()]); });
            Object.keys(rowsY).map(Number).sort((a, b) => b - a).forEach((y) => lines.push(rowsY[y].sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('  ')));
          }
        } else {
          const rows = await readTable(f);
          rows.forEach((r) => { const cells = r.map((c) => String(c == null ? '' : c).trim()).filter(Boolean), i = cells.findIndex((c) => /^\d{1,6}$/.test(c)); if (i < 0) return; const name = cells.filter((c, j) => j !== i && /[^\d\s.]/.test(c)).join(' '); if (name) lines.push(cells[i] + '\t' + name); });
        }
        const ok = lines.filter((ln) => /^\s*\d{1,6}[\s,;:.\-\t]+\S/.test(ln));
        if (!ok.length) { namesInfo.textContent = 'No roll numbers and names were found in this file. Each line needs a roll number and a name.'; return; }
        namesBox.value = ok.join('\n'); save(); showNames(); recompute();
      } catch (e) { namesInfo.textContent = errText(e); }
    }
    const nameFile = h('input', { id: 'omr_namefile', type: 'file', accept: '.xlsx,.csv,.txt,.pdf', style: 'margin-top:6px' });
    nameFile.addEventListener('change', () => { const f = nameFile.files && nameFile.files[0]; nameFile.value = ''; if (f) loadNames(f); });
    // the answer key from a typed PDF, Excel or CSV file: its text is read and written into the key box as "1-A 2-C ..." so that it can be checked
    const keyMsg = h('div', { style: 'font-size:13px;margin-top:4px' });
    async function loadKey(f) {
      keyMsg.style.color = 'var(--muted)'; keyMsg.textContent = 'Reading the file...';
      try {
        const nm = f.name.toLowerCase(); let txt = '';
        if (/\.pdf$/.test(nm)) {
          const lib = await loadPdfLib(), doc = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise, parts = [];
          for (let n = 1; n <= doc.numPages; n++) { const tc = await (await doc.getPage(n)).getTextContent(); tc.items.forEach((it) => { parts.push(String(it.str)); }); }
          txt = parts.join(' ');
        } else txt = (await readTable(f)).map((r) => r.join(' ')).join('\n');
        if (!txt.trim()) { keyMsg.style.color = '#b91c1c'; keyMsg.textContent = 'No text found. This PDF looks like a photo or a scan, which cannot be read here. Please upload a typed PDF or an Excel file, or type the key.'; return; }
        const nq = OM.nQuestions(sel.value), k = OM.parseKey(txt.replace(/[()\[\]]/g, ' '), nq);
        if (!k.found) { keyMsg.style.color = '#b91c1c'; keyMsg.textContent = 'No answers (A, B, C, D) were found in this file.'; return; }
        keyBox.value = Array.from({ length: nq }, (_, i) => i + 1).filter((q) => k.key[q]).map((q) => q + '-' + k.key[q]).join(' ');
        save(); showKeyInfo(); recompute(); keyMsg.textContent = 'Read from the file. Please check the key below, and correct it if anything is wrong.';
      } catch (e) { keyMsg.style.color = '#b91c1c'; keyMsg.textContent = errText(e); }
    }
    const keyFile = h('input', { id: 'omr_keyfile', type: 'file', accept: '.xlsx,.csv,.txt,.pdf', style: 'margin:6px 0' });
    keyFile.addEventListener('change', () => { const f = keyFile.files && keyFile.files[0]; keyFile.value = ''; if (f) loadKey(f); });
    const nameMap = () => { const m = {}; String(namesBox.value || '').split(/\r?\n/).forEach((ln) => { const x = ln.trim().match(/^(\d{1,6})[\s,;:.\-\t]+(.+)$/); if (x) m[normRoll(x[1])] = x[2].trim(); }); return m; };
    let hist = {}; try { hist = JSON.parse(localStorage.getItem('omr_hist') || '{}'); } catch (e) { hist = {}; }
    const prevSel = h('select', { id: 'omr_prev' }), prevInfo = h('div', { style: 'font-size:13px;margin-top:4px;color:var(--muted)' });
    function fillPrev() { const keep = prevSel.value; prevSel.replaceChildren(h('option', { value: '' }, 'No comparison'), ...Object.keys(hist).sort((x, y) => (hist[y].at || '').localeCompare(hist[x].at || '')).map((k) => h('option', { value: k }, k + (hist[k].at ? '  (' + hist[k].at + ')' : '')))); if (keep && hist[keep]) prevSel.value = keep; }
    fillPrev();
    const num = (v, d) => { const n = Number(String(v).replace(',', '.')); return Number.isFinite(n) ? n : d; };
    const save = () => { try { localStorage.setItem('omr_cfg', JSON.stringify(Object.assign({}, cfg, { type: sel.value, title: title.value, key: keyBox.value, names: namesBox.value }))); } catch (e) { /* not important */ } };
    function drawSections() {
      const S = OM.SHEETS[sel.value]; secInputs = [];
      const saved = (cfg.marks && cfg.marks[sel.value]) || {};
      secBox.replaceChildren(h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 6px' }, 'Marks for each right answer, and marks cut for each wrong answer (0 if there is no negative marking).'),
        ...S.sections.map(([name, from, to], i) => {
          const r = h('input', { id: 'omr_r' + i, inputmode: 'decimal', value: saved[name] ? saved[name][0] : '1', style: 'max-width:70px' }), w = h('input', { id: 'omr_w' + i, inputmode: 'decimal', value: saved[name] ? saved[name][1] : '0', style: 'max-width:70px' });
          secInputs.push({ name, from, to, r, w }); [r, w].forEach((x) => x.addEventListener('input', () => { saveMarks(); recompute(); }));
          return h('div', { class: 'row', style: 'align-items:center;margin:4px 0' }, h('b', { style: 'min-width:140px' }, name + '  (Q ' + from + '-' + to + ')'), h('span', {}, 'Right +'), r, h('span', {}, 'Wrong −'), w);
        }));
    }
    function saveMarks() { cfg.marks = cfg.marks || {}; cfg.marks[sel.value] = {}; secInputs.forEach((s) => { cfg.marks[sel.value][s.name] = [s.r.value, s.w.value]; }); try { localStorage.setItem('omr_cfg', JSON.stringify(Object.assign({}, cfg, { type: sel.value, title: title.value, key: keyBox.value, names: namesBox.value }))); } catch (e) { /* not important */ } }
    const secs = () => secInputs.map((s) => ({ name: s.name, from: s.from, to: s.to, right: num(s.r.value, 1), wrong: Math.abs(num(s.w.value, 0)) }));
    function readKey() { const nq = OM.nQuestions(sel.value), k = OM.parseKey(keyBox.value.replace(/[()\[\]]/g, ' '), nq); return { nq, k }; }
    function showKeyInfo() {
      const { nq, k } = readKey();
      if (!keyBox.value.trim()) return keyInfo.replaceChildren(h('span', { style: 'color:var(--muted)' }, 'Answers needed: ' + nq));
      keyInfo.replaceChildren(h('span', { style: 'color:' + (k.missing.length ? '#b91c1c' : '#15803d') }, k.found + ' of ' + nq + ' answers read' + (k.missing.length ? '. Missing: ' + k.missing.slice(0, 12).join(', ') + (k.missing.length > 12 ? '...' : '') : '. Key is complete.')));
    }
    // marks of every student from the stored readings
    function students() {
      if (!reads) return [];
      const { per, pages } = reads, list = [], { nq, k } = readKey(), sc = secs();
      for (let i = 0; i * per < pages.length; i += 1) {
        const pg = pages.slice(i * per, i * per + per), r = OM.scoreStudent(pg, k.key, sc, nq);
        list.push({ no: i + 1, pages: pg, roll: reads.rolls[i], r, incomplete: pg.length < per });
      }
      const sorted = list.slice().sort((a, b) => b.r.total - a.r.total); let rank = 0, last = null;
      sorted.forEach((s, i) => { if (s.r.total !== last) { rank = i + 1; last = s.r.total; } s.rank = s.pages.some((p) => !p.ok) ? null : rank; });
      return list;
    }
    function recompute() { showKeyInfo(); if (reads) drawResults(); }
    function openDetail(s) {
      const { k } = readKey(), body = h('div', { class: 'viewer-body' }), close = () => { ov.remove(); document.body.classList.remove('viewing'); };
      const ov = h('div', { class: 'viewer' }, h('div', { class: 'viewer-top' }, h('b', {}, 'Roll ' + (s.roll.text || '?') + ' - ' + s.r.total + ' / ' + s.r.max), h('span', { style: 'flex:1' }), h('button', { class: 'btn line', onclick: close }, 'Close')), body);
      document.body.append(ov); document.body.classList.add('viewing');
      body.replaceChildren(h('div', { class: 'msg info', style: 'margin:6px' }, 'Green = right, red = wrong, orange = more than one bubble, blue ring = the right answer the student missed.'));
      s.pages.forEach((p, i) => {
        if (!p.ok) return body.append(h('div', { class: 'msg err', style: 'margin:6px' }, 'Page ' + (i + 1) + ': ' + p.error));
        const cv = h('canvas', { style: 'width:100%;max-width:760px;display:block;margin:6px auto;background:#fff' }); body.append(cv); OM.overlay(cv, p.thumb, sel.value, p.pageIdx, p.res, k.key);
      });
    }
    function drawResults() {
      const { nq, k } = readKey(), list = students(), sc = secs(), names = nameMap(), prev = prevSel.value && hist[prevSel.value] ? hist[prevSel.value].rolls : null;
      if (k.missing.length === nq) return out.replaceChildren(h('div', { class: 'msg info' }, reads.pages.length + ' pages read. Write the answer key above to see the marks.'));
      const rollCount = {}; list.forEach((s) => { const t = s.roll && s.roll.text; if (t && !/\?/.test(t)) rollCount[t] = (rollCount[t] || 0) + 1; });
      const dup = Object.keys(rollCount).filter((t) => rollCount[t] > 1), haveNames = Object.keys(names).length > 0;
      let rows = list.map((s) => {
        const rt = s.roll ? s.roll.text : '?', nm = names[normRoll(rt)] || '', pc = s.r.max ? Math.round(1000 * s.r.total / s.r.max) / 10 : 0, notes = [];
        const pv = prev && prev[normRoll(rt)] ? prev[normRoll(rt)] : null, pvPc = pv && pv.max ? Math.round(1000 * pv.total / pv.max) / 10 : null;
        if (s.r.bad) notes.push('page not read'); if (s.incomplete) notes.push('page missing'); if (/\?/.test(rt)) notes.push('roll unclear'); if (s.roll && rollCount[rt] > 1) notes.push('same roll twice');
        if (haveNames && !nm && !/\?/.test(rt)) notes.push('name not in list');
        if (s.r.blank) notes.push(s.r.blank + ' blank'); if (s.r.multi) notes.push(s.r.multi + ' double'); if (s.r.faint) notes.push(s.r.faint + ' faint'); if (s.r.weak) notes.push(s.r.weak + ' light');
        return { s, rt, nm, pc, pv, pvPc, chg: pvPc == null ? null : Math.round((pc - pvPc) * 10) / 10, notes };
      });
      rows.sort((x, y) => (x.s.r.bad ? 1 : 0) - (y.s.r.bad ? 1 : 0) || y.s.r.total - x.s.r.total || String(x.rt).localeCompare(String(y.rt)));
      const bad = rows.filter((r) => r.s.r.bad);
      const head = ['Rank', 'Roll'].concat(haveNames ? ['Name'] : [], ['Marks', '%'], prev ? ['Previous %', 'Change'] : [], ['Check']);
      const cellsOf = (r) => [r.s.rank == null ? '-' : r.s.rank, r.rt].concat(haveNames ? [r.nm] : [], [r.s.r.total + ' / ' + r.s.r.max, r.pc + '%'], prev ? [r.pvPc == null ? '-' : r.pvPc + '%', r.chg == null ? '-' : (r.chg > 0 ? '+' : '') + r.chg] : [], [r.notes.join(', ')]);
      const tbl = h('table', { style: 'width:100%;border-collapse:collapse;font-size:13px;min-width:520px' },
        h('tr', {}, head.map((t) => h('th', { style: 'border:1px solid #cbd5d0;padding:5px 6px;background:#1f7a4d;color:#fff;text-align:left;white-space:nowrap' }, t))),
        rows.map((r) => h('tr', { style: 'cursor:pointer;' + (r.s.r.bad ? 'background:#fee2e2' : r.notes.length ? 'background:#fef9c3' : ''), onclick: () => openDetail(r.s) },
          cellsOf(r).map((c, i, arr) => h('td', { style: 'border:1px solid #cbd5d0;padding:4px 6px;' + (i === arr.length - 1 ? 'font-size:12px' : '') + (r.pv && head[i] === 'Change' && r.chg != null ? ';color:' + (r.chg >= 0 ? '#15803d' : '#b91c1c') : '') }, String(c))))));
      const fname = (title.value.trim() || 'OMR result').replace(/[^\w\- ]/g, '');
      const csv = () => downloadCsv(fname + '.csv', ['Rank', 'Roll', 'Name', 'Marks', 'Out of', 'Percent'].concat(prev ? ['Previous percent', 'Change'] : [], ['Blank', 'Double marked', 'Faint', 'Check']), rows.map((r) => [r.s.rank == null ? '' : r.s.rank, r.rt, r.nm, r.s.r.total, r.s.r.max, r.pc].concat(prev ? [r.pvPc == null ? '' : r.pvPc, r.chg == null ? '' : r.chg] : [], [r.s.r.blank, r.s.r.multi, r.s.r.faint, r.notes.join('; ')])));
      const printIt = () => {
        const ptbl = h('table', { style: 'width:100%;border-collapse:collapse;font-size:12px' }, h('tr', {}, head.slice(0, -1).map((t) => h('th', { style: 'border:1px solid #777;padding:4px 6px;background:#1f7a4d;color:#fff;text-align:left' }, t))), rows.map((r) => h('tr', {}, cellsOf(r).slice(0, -1).map((c) => h('td', { style: 'border:1px solid #777;padding:3px 6px' }, String(c))))));
        printNode(h('div', { style: 'padding:14mm 12mm;font-family:sans-serif' }, h('div', { style: 'font-size:11px;color:#555' }, 'SANKALP EDUCATION FOUNDATION'), h('div', { style: 'font-size:18px;font-weight:700;margin:2px 0' }, (title.value.trim() || 'OMR result') + '  (' + OM.SHEETS[sel.value].name + ')'), h('div', { style: 'font-size:12px;margin-bottom:8px;color:#444' }, new Date().toLocaleDateString('en-GB') + '  |  ' + rows.length + ' students  |  Highest first'), ptbl), false);
      };
      const saveHist = () => {
        const t = title.value.trim(); if (!t) return alert('Write the Test name at the top first. The result is saved under that name.');
        const rolls = {}; rows.forEach((r) => { if (!/\?/.test(r.rt) && !r.s.r.bad) rolls[normRoll(r.rt)] = { total: r.s.r.total, max: r.s.r.max }; });
        hist[t] = { at: new Date().toLocaleDateString('en-GB'), rolls }; try { localStorage.setItem('omr_hist', JSON.stringify(hist)); } catch (e) { return alert('Could not save on this device.'); }
        fillPrev(); histMsg.textContent = 'Saved as "' + t + '". Choose it as "Compare with" for the next test.';
      };
      const histMsg = h('small', { style: 'color:var(--muted);margin-left:6px' });
      out.replaceChildren(
        h('div', { class: 'msg ok' }, rows.length + ' students read (' + reads.pages.length + ' pages), highest marks first.' + (bad.length ? ' ' + bad.length + ' could not be read (red).' : '') + (dup.length ? ' Same roll number on more than one sheet: ' + dup.join(', ') + '.' : '')),
        k.missing.length ? h('div', { class: 'msg err' }, 'The answer key is not complete. Missing: ' + k.missing.slice(0, 15).join(', ') + (k.missing.length > 15 ? '...' : '') + '. These questions are not counted.') : null,
        h('div', { class: 'row', style: 'margin:6px 0;align-items:center' }, h('button', { class: 'btn gold', onclick: csv }, 'Download Excel'), h('button', { class: 'btn gold', onclick: printIt }, 'Download PDF'), h('button', { class: 'btn line', onclick: saveHist }, 'Save this result'), histMsg),
        h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 6px' }, 'PDF: in the window that opens choose "Save as PDF". Tap a row to see the sheet with right and wrong answers marked. Yellow rows need a quick look. Red rows could not be read.'),
        h('div', { style: 'overflow-x:auto' }, tbl));
    }
    async function onPdf(f) {
      const { nq, k } = readKey(); save();
      prog.replaceChildren(h('div', { class: 'msg info' }, 'Reading the sheets...')); out.replaceChildren(); reads = null;
      try {
        const lib = await loadPdfLib(), buf = await f.arrayBuffer(), t0 = Date.now();
        const r = await OM.readPdf(lib, buf, sel.value, (n, tot) => prog.replaceChildren(h('div', { class: 'msg info' }, 'Reading page ' + n + ' of ' + tot + '...')));
        r.rolls = []; for (let i = 0; i * r.per < r.pages.length; i++) { const p0 = r.pages[i * r.per]; r.rolls.push(p0 && p0.ok ? p0.roll : { text: '?', bad: true }); }
        reads = r;
        const nStu = Math.ceil(r.pages.length / r.per), odd = r.pages.length % r.per;
        prog.replaceChildren(h('div', { class: 'msg ' + (odd ? 'err' : 'ok') }, r.pages.length + ' pages read in ' + Math.round((Date.now() - t0) / 1000) + ' seconds. ' + (odd ? 'This sheet type has ' + r.per + ' pages per student, but the PDF has ' + r.pages.length + ' pages. Check that no page is missing.' : nStu + ' students.')));
        drawResults();
      } catch (e) { prog.replaceChildren(h('div', { class: 'msg err' }, 'Could not read this PDF: ' + errText(e))); }
    }
    sel.addEventListener('change', () => { drawSections(); save(); showKeyInfo(); reads = null; out.replaceChildren(); prog.replaceChildren(); });
    keyBox.addEventListener('input', () => { save(); recompute(); }); title.addEventListener('input', save);
    const showNames = () => { const n = Object.keys(nameMap()).length; namesInfo.textContent = n ? n + ' names read.' : ''; };
    namesBox.addEventListener('input', () => { save(); showNames(); recompute(); }); prevSel.addEventListener('change', () => { prevInfo.textContent = ''; recompute(); });
    drawSections(); showKeyInfo(); showNames();
    return h('div', {}, h('h2', {}, 'OMR Check (free)'),
      h('div', { style: 'color:var(--muted);font-size:13px;margin-bottom:8px' }, 'Reads the Sankalp OMR sheets directly, with no AI and no cost. Scan all the sheets one after another into ONE PDF (CamScanner or any scanner app) and upload it here. Nothing is uploaded to the server.'),
      h('div', { class: 'card' }, field('Sheet type', sel), field('Test name', title), secBox),
      h('div', { class: 'card' }, h('b', {}, 'Answer key'), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 4px' }, 'Upload a typed PDF, Excel or CSV file with the answers, or type / paste them below.'), keyFile, keyBox, keyInfo, keyMsg),
      h('div', { class: 'card' }, h('b', {}, 'Student names (optional)'), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 6px' }, 'Upload an Excel, CSV or PDF list with roll number and name of every student (or paste it below). The result then shows the name next to the roll number. It stays saved on this device.'), h('div', {}, nameFile), namesBox, namesInfo, h('div', { style: 'margin-top:10px' }, field('Compare with the previous test', prevSel), prevInfo)),
      h('div', { class: 'card' }, h('b', {}, 'Scanned sheets'), h('div', { style: 'color:var(--muted);font-size:13px;margin:2px 0 8px' }, 'Page order: for a 2-page sheet, first page then second page of student 1, then student 2, and so on.'), pdfButton('Upload scanned OMR sheets (PDF)', onPdf, 'gold'), prog), out);
  }

  function yearScreen() {
    const box = h('div', {}), out = h('div', {});
    const nextYearOf = (y) => { const a = Number(String(y).slice(0, 4)) + 1; return a + '-' + String(a + 1).slice(-2); };
    const NEXT = { '5': '6', '6': '7', '7': '8', '8': '9', '9': '10' };
    async function load() {
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const yr = await currentYear(true), st = await pagedSelect('students?select=standard&status=eq.active'), cnt = {};
        st.forEach((x) => { cnt[x.standard] = (cnt[x.standard] || 0) + 1; });
        const newYear = h('input', { id: 'yr_new', value: nextYearOf(yr) }), fees = {};
        ['6', '7', '8', '9', '10'].forEach((c) => { fees[c] = h('input', { id: 'yr_fee_' + c, inputmode: 'numeric', placeholder: 'Fee, optional', style: 'max-width:130px' }); fees[c].addEventListener('input', () => { fees[c].value = fees[c].value.replace(/[^0-9]/g, ''); }); });
        const rows = ['5', '6', '7', '8', '9'].map((c) => h('tr', {}, h('td', {}, stdLabel(c) + ' (' + (cnt[c] || 0) + ')'), h('td', {}, '→ ' + stdLabel(NEXT[c])), h('td', {}, fees[NEXT[c]])));
        rows.push(h('tr', {}, h('td', {}, stdLabel('10') + ' (' + (cnt['10'] || 0) + ')'), h('td', {}, '→ Passed out'), h('td', {}, h('small', { style: 'color:var(--muted)' }, 'Login stops, data stays'))));
        rows.push(h('tr', {}, h('td', {}, 'MS-CIT (' + (cnt.MSCIT || 0) + ')'), h('td', {}, 'No change'), h('td', {})));
        const conf = h('div', {});
        const askStart = () => {
          const ny = newYear.value.trim();
          if (!/^[0-9]{4}-[0-9]{2}$/.test(ny)) return conf.replaceChildren(h('div', { class: 'msg err' }, 'Write the new year like 2027-28.'));
          if (ny <= yr) return conf.replaceChildren(h('div', { class: 'msg err' }, 'The new year must be later than ' + yr + '.'));
          const typed = h('input', { id: 'yr_type', placeholder: 'Type START' });
          conf.replaceChildren(h('div', { class: 'msg err' }, 'This moves every student of Std 5 to 9 to the next class with NEW roll numbers, and finishes Std 10. It is meant to be done once a year. Download the Backup first.'),
            typed, h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn red', id: 'yr_go', onclick: async () => {
              if (typed.value.trim().toUpperCase() !== 'START') return alert('Please type START to confirm.');
              const body = {}; Object.keys(fees).forEach((c) => { if (fees[c].value) body[c] = Number(fees[c].value); });
              conf.replaceChildren(h('div', { class: 'msg info' }, 'Starting ' + ny + '...'));
              try { const r = await SB.rpc('start_new_year', { p_new_year: ny, p_fees: body }); state.year = ny; done(r); } catch (e) { conf.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
            } }, 'Yes, start ' + ny), h('button', { class: 'btn line', onclick: () => conf.replaceChildren() }, 'Cancel')));
        };
        box.replaceChildren(h('div', { class: 'card' }, h('h3', {}, 'Current academic year: ' + yr), h('p', { style: 'margin:0;color:var(--muted)' }, 'New admissions during the year are saved in this year. Roll numbers start again (B01, G01) in every new year.')),
          h('div', { class: 'card' }, h('h3', {}, 'Start a new academic year'),
            h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Students move to the next class and get new roll numbers (boys B01..., girls G01..., in the order of their old roll numbers). The fee typed here is ADDED to the old total, so an unpaid old amount is carried over. Leave it empty to add nothing.'),
            field('New year', newYear),
            h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['From', 'To', 'New-year fee'].map((x) => h('th', {}, x)))), h('tbody', {}, rows))),
            h('div', { style: 'margin-top:10px' }, h('button', { class: 'btn gold', id: 'yr_start', onclick: askStart }, 'Start new year')), conf));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function done(r) {
      const ch = r.changes || [];
      box.replaceChildren(h('div', { class: 'card', style: 'border:2px solid var(--ok)' }, h('h3', {}, 'New year ' + r.new_year + ' started'),
        h('p', { style: 'margin:0 0 6px' }, r.promoted + ' students moved to the next class. ' + r.completed + ' students passed out.'),
        h('div', { class: 'msg info' }, 'Login stays: Class + NEW roll number + mobile number. The password is not changed. Tell every student the new roll number.'),
        h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn gold', id: 'yr_csv', onclick: () => downloadCsv('new-roll-numbers-' + r.new_year + '.csv', ['Name', 'Old class', 'Old roll', 'New class', 'New roll'], ch.map((x) => [x.name, x.from_std ? stdLabel(x.from_std) : '', x.from_roll, x.to_std ? stdLabel(x.to_std) : 'Passed out', x.to_roll || ''])) }, 'Download old and new roll numbers (CSV)'))));
    }
    load();
    return h('div', {}, h('h2', {}, 'Academic year'), box, out);
  }

  // ---- WhatsApp to parents: the server function wa-send sends Meta-approved template messages (Director only) ----
  async function waSendAll(msgs, onProgress) {
    const tot = { sent: 0, skipped: 0, failed: 0, failedNames: [], errors: [] };
    for (let i = 0; i < msgs.length; i += 50) {
      const part = msgs.slice(i, i + 50);
      const r = await SB.wa({ action: 'send', messages: part.map((m) => ({ student_id: m.student_id, kind: m.kind, template: m.template, to: m.to, vars: m.vars, ref: m.ref })) });
      tot.sent += r.sent; tot.skipped += r.skipped; tot.failed += r.failed;
      (r.results || []).forEach((x) => { if (!x.ok) { tot.failedNames.push(part[x.i].label || part[x.i].to); if (x.error && !tot.errors.includes(x.error)) tot.errors.push(x.error); } });
      if (onProgress) onProgress(Math.min(i + 50, msgs.length), msgs.length);
    }
    return tot;
  }
  // how "Send to all parents" works: 'manual' (default) opens each parent chat in the Director's own WhatsApp; 'auto' uses the Meta API through wa-send
  async function waMode() { try { const r = await SB.select('settings?select=value&key=eq.wa_mode'); return (r && r[0] && r[0].value === 'auto') ? 'auto' : 'manual'; } catch (e) { return 'manual'; } }
  async function waSummaryNumber() { try { const r = await SB.select('settings?select=value&key=eq.wa_summary_number'); return (r && r[0] && /^[0-9]{10}$/.test(r[0].value || '') && r[0].value) || ''; } catch (e) { return ''; } }
  // Plain Marathi text for the manual wa.me route (same facts as the approved templates)
  function waPlainText(m) {
    const v = m.vars || [];
    if (m.template === 'absent_alert') return 'नमस्कार, ' + v[0] + ' आज (' + v[1] + ') क्लासला गैरहजर होता/होती. कृपया कारण कळवावे.' + SIGN_OFF;
    if (m.template === 'fee_reminder_v2') return 'नमस्कार, ' + v[0] + ' ची फी ₹' + v[1] + ' भरायची आहे (तारीख: ' + v[2] + '). कृपया लवकर भरावी.' + SIGN_OFF;
    if (m.template === 'result_msg') return 'नमस्कार, ' + v[0] + ' याचा "' + v[1] + '" चा निकाल: ' + v[2] + '. टक्केवारी: ' + v[3] + '%. क्रमांक: ' + v[4] + '.' + SIGN_OFF;
    if (m.template === 'low_attendance') return 'नमस्कार, ' + v[0] + ' ची ' + v[1] + ' महिन्याची हजेरी ' + v[2] + '% आहे (गैरहजर ' + v[3] + ' दिवस). कृपया नियमित पाठवावे.' + SIGN_OFF;
    return '';
  }
  // Send one by one from the Director's own WhatsApp: every parent chat opens with the message already typed, only "Send" is pressed.
  function waQueue(box, msgs, what) {
    const items = msgs.filter((m) => waPlainText(m)).map((m) => ({ m, done: false }));
    const list = h('div', {}), count = h('b', {});
    const done = () => items.filter((x) => x.done).length;
    const refresh = () => { count.textContent = done() + ' of ' + items.length + ' opened'; };
    const nextBtn = h('button', { class: 'btn gold', id: 'wq_next' }, 'Open next parent');
    const rowOf = (it) => {
      const a = h('a', { class: 'btn line', href: waLink(it.m.to, waPlainText(it.m)), target: '_blank', rel: 'noopener', style: 'text-decoration:none;padding:6px 10px' }, 'Open');
      const tick = h('span', { style: 'color:var(--ok);margin-left:6px' });
      const mark = () => { it.done = true; a.textContent = 'Opened'; a.style.opacity = '.5'; tick.textContent = '✓'; refresh(); };
      a.addEventListener('click', mark); it.mark = mark; it.href = a.href;
      return h('div', { class: 'att-row' }, h('div', { style: 'flex:1' }, h('b', {}, it.m.label || it.m.to), h('div', { style: 'color:var(--muted);font-size:12px' }, it.m.to)), a, tick);
    };
    items.forEach((it) => list.append(rowOf(it)));
    nextBtn.onclick = () => { const it = items.find((x) => !x.done); if (!it) return; it.mark(); window.open(it.href, '_blank', 'noopener'); };
    refresh();
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Send one by one: ' + what),
      h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Each button opens the parent\'s WhatsApp chat with the message already written. Press Send in WhatsApp, come back here and press "Open next parent".'),
      h('div', { class: 'row', style: 'margin-bottom:8px;flex-wrap:wrap' }, nextBtn, count), list));
  }
  // one click: confirm, send to all, then one summary message (with names) to the Director's own number
  async function waBlast(o) {
    const { box, msgs, noMobile, what } = o;
    box.replaceChildren();
    if (!msgs.length) return box.append(h('div', { class: 'msg err' }, 'No parent mobile number is saved for these students.'));
    if ((await waMode()) === 'manual') {
      if (noMobile) box.append(h('div', { class: 'msg info' }, noMobile + ' students have no mobile number and are left out.'));
      const snum = await waSummaryNumber(), names = msgs.map((m) => m.label).filter(Boolean);
      if (snum) { const t = 'संस्कृती क्लासेस, सोमठाणे\n' + what + '\nएकूण पालक: ' + msgs.length + '\n\n' + names.join(', '); box.append(h('div', { class: 'row', style: 'margin-bottom:8px' }, h('a', { class: 'btn line', href: waLink(snum, t), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Send the list of names to my own WhatsApp'))); }
      return waQueue(box, msgs, what);
    }
    if (!confirm('Send "' + what + '" on WhatsApp to ' + msgs.length + ' parents now?' + (noMobile ? '\n(' + noMobile + ' students have no mobile number and are left out.)' : ''))) return;
    const prog = h('div', { class: 'msg info' }, 'Sending... 0 of ' + msgs.length);
    box.append(prog);
    try {
      const tot = await waSendAll(msgs, (a, b) => { prog.textContent = 'Sending... ' + a + ' of ' + b; });
      const lines = [h('div', { class: 'msg ' + (tot.failed ? 'err' : 'ok') }, 'Sent: ' + tot.sent + (tot.skipped ? '.  Already sent earlier (left out): ' + tot.skipped : '') + (tot.failed ? '.  Failed: ' + tot.failed : '') + '.')];
      if (tot.failed) lines.push(h('div', { class: 'msg err' }, 'Failed for: ' + tot.failedNames.slice(0, 15).join(', ') + (tot.failedNames.length > 15 ? ' and ' + (tot.failedNames.length - 15) + ' more' : '') + '. Reason: ' + tot.errors.slice(0, 2).join(' | ')));
      const num = await waSummaryNumber();
      if (!num) lines.push(h('div', { class: 'msg info' }, 'To get a summary on your own WhatsApp, save your number in More > WhatsApp.'));
      else if (tot.sent) {
        try {
          const ok = msgs.map((m) => m.label).filter((n) => !tot.failedNames.includes(n)), names = ok.slice(0, 12).join(', ') + (ok.length > 12 ? ' +' + (ok.length - 12) + ' more' : '');
          const sr = await SB.wa({ action: 'send', messages: [{ kind: 'summary', template: 'send_summary', to: num, vars: [what, String(tot.sent), String(tot.failed), names || '-'] }] });
          lines.push(h('div', { class: sr.failed ? 'msg err' : 'msg ok' }, sr.failed ? 'The summary to your number could not be sent: ' + ((sr.results[0] || {}).error || '') : 'Summary sent to your number.'));
        } catch (e) { lines.push(h('div', { class: 'msg err' }, 'The summary could not be sent: ' + errText(e))); }
      }
      prog.replaceWith(...lines);
      if (tot.failed && !tot.sent) waQueue(box, msgs, what);
    } catch (e) { prog.replaceWith(h('div', { class: 'msg err' }, errText(e))); waQueue(box, msgs, what); }
  }


  // ---- backup of all data: one ZIP file with a CSV (Excel) file for every table ----
  function crc32(b) {
    let t = crc32.t;
    if (!t) { t = crc32.t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } }
    let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    const d = new Date(), dt = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dd = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach((f) => {
      const nm = enc.encode(f.name), data = f.bytes, crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(10, dt, true); lh.setUint16(12, dd, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nm.length, true);
      parts.push(new Uint8Array(lh.buffer), nm, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(12, dt, true); ch.setUint16(14, dd, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      cen.push(new Uint8Array(ch.buffer), nm);
      off += 30 + nm.length + data.length;
    });
    const csize = cen.reduce((a, x) => a + x.length, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, csize, true); end.setUint32(16, off, true);
    return new Blob([...parts, ...cen, new Uint8Array(end.buffer)], { type: 'application/zip' });
  }
  function csvText(rows) {
    const cols = [], seen = new Set();
    rows.forEach((r) => Object.keys(r).forEach((k) => { if (!seen.has(k)) { seen.add(k); cols.push(k); } }));
    const q = (v) => { if (v == null) return ''; if (typeof v === 'object') v = JSON.stringify(v); v = String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return '﻿' + [cols.map(q).join(',')].concat(rows.map((r) => cols.map((c) => q(r[c])).join(','))).join('\r\n');
  }
  const BACKUP_TABLES = [['students', 'students?select=*&order=academic_year,standard,roll_no'], ['student_contacts', 'student_contacts?select=*&order=student_id'], ['fee_totals', 'fee_totals?select=*&order=student_id'],
    ['payments', 'payments?select=*&order=created_at,id'], ['fee_installments', 'fee_installments?select=*&order=due_date,id'], ['attendance', 'attendance?select=*&order=day,student_id'], ['holidays', 'holidays?select=*&order=day'],
    ['exams', 'exams?select=*&order=exam_date,id'], ['exam_subjects', 'exam_subjects?select=*&order=exam_id,subject'], ['marks', 'marks?select=*&order=exam_id,student_id,subject'],
    ['paper_checks', 'paper_checks?select=*'], ['paper_scores', 'paper_scores?select=*'], ['answer_sheets', 'answer_sheets?select=*'], ['notices', 'notices?select=*&order=created_at,id'],
    ['homework', 'homework?select=*&order=created_at,id'], ['timetable', 'timetable?select=*&order=day,start_time'], ['recorded_videos', 'recorded_videos?select=*&order=created_at,id'],
    ['teachers', 'teachers?select=*'], ['staff_logins', 'profiles?select=id,full_name,role,active'], ['settings', 'settings?select=*']];
  function daysSince(isoStr) { return Math.floor((Date.now() - new Date(isoStr).getTime()) / 86400000); }
  async function lastBackup() { try { const r = await SB.select('settings?select=value&key=eq.last_backup'); return (r && r[0] && r[0].value) || null; } catch (e) { return null; } }

  function backupScreen() {
    const info = h('div', { class: 'card' }), logBox = h('div', {}), btn = h('button', { class: 'btn gold', id: 'bk_go' }, 'Download backup now');
    const showLast = async () => {
      const lb = await lastBackup(), d = lb ? daysSince(lb) : null;
      info.replaceChildren(h('h3', {}, 'Backup of all data'), h('p', { style: 'margin:0 0 8px' }, 'One ZIP file with an Excel (CSV) sheet for every table: students, contacts, fees, instalments, attendance, exams and marks, notices, homework and more.'),
        h('div', { class: 'msg ' + (d == null || d > 7 ? 'err' : 'ok'), id: 'bk_last' }, lb ? 'Last backup: ' + fmtDay(String(lb).slice(0, 10)) + (d === 0 ? ' (today)' : ' (' + d + ' days ago)') + (d > 7 ? '. A new backup is due.' : '') : 'No backup has been taken yet. Please take one now.'),
        h('p', { style: 'margin:8px 0;color:var(--muted);font-size:13px' }, 'Take a backup once every week and keep the file safe (for example in your Google Drive or an email to yourself). It contains private student details, so do not share it. Aadhaar numbers, uploaded files and videos are not in this backup.'), btn, logBox);
    };
    btn.onclick = async () => {
      btn.disabled = true; const enc = new TextEncoder(), files = [], notes = [], bad = [];
      try {
        for (const [name, url] of BACKUP_TABLES) {
          logBox.replaceChildren(h('div', { class: 'msg info' }, 'Reading ' + name + '...'));
          try { let rows = await pagedSelect(url); if (name === 'answer_sheets') rows = rows.map((r) => { const c = Object.assign({}, r); delete c.result; return c; }); files.push({ name: name + '.csv', bytes: enc.encode(csvText(rows)) }); notes.push(name + ': ' + rows.length + ' rows'); }
          catch (e) { bad.push(name + ': ' + errText(e)); }
        }
        files.unshift({ name: 'README.txt', bytes: enc.encode('Sanskruti Classes, Somthane. Backup taken on ' + fmtDay(todayIso()) + '\r\n\r\n' + notes.join('\r\n') + (bad.length ? '\r\n\r\nNOT SAVED (problem):\r\n' + bad.join('\r\n') : '') + '\r\n\r\nThis file has private student details. Keep it safe.\r\nOpen the .csv files with Excel or Google Sheets.\r\n') });
        await saveBlob(makeZip(files), 'Sanskruti_backup_' + todayIso() + '.zip');
        if (!bad.length) await SB.upsert('settings', [{ key: 'last_backup', value: new Date().toISOString() }], 'key');
        await showLast(); btn.disabled = false;
        logBox.replaceChildren(h('div', { class: 'msg ' + (bad.length ? 'err' : 'ok'), id: 'bk_done' }, bad.length ? 'The backup file was made but these tables could not be read: ' + bad.join('; ') : 'Backup file downloaded (' + (files.length - 1) + ' sheets). Please keep it safe.'));
      } catch (e) { btn.disabled = false; logBox.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    };
    showLast();
    return h('div', {}, h('h2', {}, 'Backup'), info);
  }

  // ---- fee instalments and reminders ----
  // who owes money now: the instalments that fall due up to "lead" days from today, minus what was paid or is waiting for approval
  function dueList(fs, insts, lead) {
    const lim = iso(new Date(Date.now() + (lead || 0) * 86400000)), today = todayIso(), by = {};
    (insts || []).forEach((i) => { (by[i.student_id] = by[i.student_id] || []).push(i); });
    const out = [];
    (fs || []).forEach((r) => {
      const list = (by[r.student_id] || []).sort((a, b) => a.due_date.localeCompare(b.due_date));
      if (!list.length) return;
      const dueSum = list.filter((i) => i.due_date <= lim).reduce((a, i) => a + Number(i.amount), 0), covered = Number(r.paid || 0) + Number(r.discount || 0) + Number(r.awaiting || 0), owed = Math.max(0, Math.round((dueSum - covered) * 100) / 100);
      if (owed <= 0) return;
      let run = 0, next = null; for (const i of list) { run += Number(i.amount); if (run > covered) { next = i; break; } }
      out.push({ r, owed, next, overdue: next ? next.due_date < today : false });
    });
    return out.sort((a, b) => (b.overdue - a.overdue) || (a.next ? a.next.due_date : '').localeCompare(b.next ? b.next.due_date : ''));
  }

  function instalmentsFees() {
    const cls = h('select', { id: 'in_cls' }, h('option', { value: '' }, 'Select class'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const box = h('div', {}), msg = h('div', {});
    let rows = [], insts = [], editing = null;
    const num = h('input', { id: 'in_n', type: 'number', min: '1', max: '12', value: '3' }), first = h('input', { id: 'in_first', type: 'date', value: todayIso() }), gap = h('input', { id: 'in_gap', type: 'number', min: '1', max: '12', value: '1' });
    const of = (id) => insts.filter((i) => i.student_id === id).sort((a, b) => a.due_date.localeCompare(b.due_date));
    async function load() {
      if (!cls.value) return box.replaceChildren(h('div', { class: 'msg info' }, 'Select a class to set the fee instalments.'));
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        rows = (await SB.select('fee_summary?select=student_id,roll_no,full_name,standard,total_fee,paid&status=eq.active&standard=eq.' + cls.value + '&order=roll_no.asc')) || [];
        const ids = rows.map((r) => r.student_id); insts = ids.length ? (await pagedSelect('fee_installments?select=*&student_id=in.(' + ids.join(',') + ')')) : [];
        draw();
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    async function makePlan() {
      const n = Math.max(1, Math.min(12, parseInt(num.value, 10) || 0)), g = Math.max(1, Math.min(12, parseInt(gap.value, 10) || 1));
      if (!first.value) return msg.replaceChildren(h('div', { class: 'msg err' }, 'Please choose the first due date.'));
      const todo = rows.filter((r) => Number(r.total_fee) > 0 && !of(r.student_id).length);
      if (!todo.length) return msg.replaceChildren(h('div', { class: 'msg info' }, 'Every student with a total fee already has a plan.'));
      if (!confirm('Make ' + n + ' instalments for ' + todo.length + ' students of ' + stdLabel(cls.value) + '? Students who already have a plan are not changed.')) return;
      const out = [];
      todo.forEach((r) => { const t = Math.round(Number(r.total_fee)), per = Math.floor(t / n); for (let k = 0; k < n; k++) out.push({ student_id: r.student_id, due_date: addMonths(first.value, k * g), amount: k === n - 1 ? t - per * (n - 1) : per }); });
      try { await SB.insert('fee_installments', out.filter((x) => x.amount > 0)); msg.replaceChildren(h('div', { class: 'msg ok' }, 'Plan made for ' + todo.length + ' students.')); await load(); } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    function editor(r) {
      const list = of(r.student_id), d = h('input', { id: 'ie_date', type: 'date', value: todayIso() }), a = h('input', { id: 'ie_amt', type: 'number', min: '1', step: '1', placeholder: 'Amount' }), m2 = h('div', {});
      const sum = list.reduce((x, i) => x + Number(i.amount), 0);
      return h('div', { class: 'card', id: 'ie_card' }, h('h3', {}, r.roll_no + '  ' + r.full_name), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Total fee ' + rs(r.total_fee) + '. Planned ' + rs(sum) + (Math.round(sum) !== Math.round(Number(r.total_fee)) ? ' (does not match the total fee)' : '') + '.'),
        list.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('tbody', {}, list.map((i) => h('tr', {}, h('td', {}, fmtDay(i.due_date)), h('td', {}, money(i.amount)), h('td', {}, h('button', { class: 'btn red', onclick: async () => { try { await SB.remove('fee_installments?id=eq.' + i.id); await load(); editing = r.student_id; draw(); } catch (e) { m2.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } } }, 'Delete'))))))) : h('p', { style: 'margin:0;color:var(--muted)' }, 'No instalments yet.'),
        h('div', { class: 'row', style: 'margin-top:10px' }, d, a, h('button', { class: 'btn', id: 'ie_add', onclick: async () => { const v = Number(a.value); if (!d.value || !(v > 0)) return m2.replaceChildren(h('div', { class: 'msg err' }, 'Choose the date and type the amount.')); try { await SB.insert('fee_installments', [{ student_id: r.student_id, due_date: d.value, amount: v }]); await load(); editing = r.student_id; draw(); } catch (e) { m2.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } } }, 'Add')),
        m2, h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn line', onclick: () => { editing = null; draw(); } }, 'Close')));
    }
    function draw() {
      const planned = rows.filter((r) => of(r.student_id).length).length, noTotal = rows.filter((r) => !(Number(r.total_fee) > 0)).length;
      const ed = editing && rows.find((r) => r.student_id === editing);
      box.replaceChildren(
        h('div', { class: 'card' }, h('h3', {}, 'Make a plan for the whole class'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'The total fee is split into equal instalments. ' + planned + ' of ' + rows.length + ' students have a plan' + (noTotal ? '; ' + noTotal + ' have no total fee yet' : '') + '.'),
          h('div', { class: 'grid' }, field('Number of instalments', num), field('First due date', first), field('Every (months)', gap)), h('button', { class: 'btn gold', id: 'in_make', onclick: makePlan }, 'Make plan for students without a plan')),
        msg, ed ? editor(ed) : null,
        h('div', { class: 'card' }, h('h3', {}, 'Students'), h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Roll', 'Name', 'Total fee', 'Instalments', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, rows.map((r) => { const l = of(r.student_id); return h('tr', {}, h('td', {}, r.roll_no), h('td', {}, r.full_name), h('td', {}, money(r.total_fee)), h('td', {}, l.length ? l.length + ' (' + l.map((i) => fmtDay(i.due_date).slice(0, 5) + ': ' + Number(i.amount)).join(', ') + ')' : '-'),
            h('td', {}, h('button', { class: 'btn line', onclick: () => { editing = r.student_id; draw(); window.scrollTo(0, 0); } }, 'Edit'))); }))))));
    }
    cls.addEventListener('change', () => { editing = null; msg.replaceChildren(); load(); });
    load();
    return h('div', {}, h('div', { style: 'max-width:260px;margin-bottom:10px' }, cls), box);
  }

  // Director: who has an instalment due. Each row opens WhatsApp with a ready Marathi message.
  function dueRemindersFees() {
    const cls = h('select', { id: 'dr_cls' }, h('option', { value: '' }, 'All classes'), STDS.map((s) => h('option', { value: s }, stdLabel(s))));
    const lead = h('select', { id: 'dr_lead' }, [[0, 'Due today or earlier'], [3, 'Due in the next 3 days'], [7, 'Due in the next 7 days']].map(([v, l]) => h('option', { value: String(v) }, l)));
    lead.value = '3';
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    let fs = [], insts = [], contacts = {};
    const sendBox = h('div', {});
    function draw() {
      let list = dueList(fs, insts, Number(lead.value)); if (cls.value) list = list.filter((x) => x.r.standard === cls.value);
      const total = list.reduce((a, x) => a + x.owed, 0), over = list.filter((x) => x.overdue).length;
      if (!insts.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No instalment plan is set yet. Open the "Instalments" tab and make a plan for a class first.'));
      const wa = (x) => { const c = contacts[x.r.student_id] || {}, n = c.parent_mobile || c.mobile; if (!n) return h('small', { style: 'color:var(--muted)' }, 'no mobile'); const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + x.r.full_name + ' (' + clsMr2(x.r.standard) + ') ची फी ' + rs(x.owed) + ' भरायची आहे' + (x.next ? ' (हप्त्याची तारीख: ' + fmtDay(x.next.due_date) + ')' : '') + '. कृपया लवकर भरावी.' + SIGN_OFF; return h('a', { class: 'btn line', href: waLink(n, t), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'WhatsApp'); };
      box.replaceChildren(h('div', { class: 'card' }, h('p', { style: 'margin:0' }, list.length ? h('span', {}, h('b', {}, list.length + ' students'), ' have an instalment to pay. Total ', h('b', {}, rs(total)), over ? '. ' + over + ' are late.' : '.') : 'Nobody has an instalment due. 🎉'),
        list.length ? h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn line', onclick: () => downloadCsv('fee-reminders.csv', ['Class', 'Roll', 'Name', 'Amount due', 'Next due date'], list.map((x) => [stdLabel(x.r.standard), x.r.roll_no, x.r.full_name, x.owed, x.next ? x.next.due_date : ''])) }, 'Download Excel (CSV)')) : null,
        list.length ? h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' }, h('button', { class: 'btn gold', onclick: () => {
          const ms = list.map((x) => { const c = contacts[x.r.student_id] || {}, n = c.parent_mobile || c.mobile; return n ? { student_id: x.r.student_id, kind: 'fee', template: 'fee_reminder_v2', to: n, label: x.r.full_name, vars: [x.r.full_name, String(Math.round(x.owed)), fmtDay(x.next ? x.next.due_date : todayIso())], ref: 'fee:' + x.r.student_id + ':' + todayIso() } : null; }).filter(Boolean);
          waBlast({ box: sendBox, msgs: ms, noMobile: list.length - ms.length, what: 'Fee reminder' });
        } }, 'Send to all parents on WhatsApp (' + list.length + ')'), h('small', { style: 'color:var(--muted)' }, 'Each parent gets the message once a day.')) : null, sendBox,
        list.length ? h('div', { class: 'scroll', style: 'margin-top:10px' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Class', 'Student', 'Amount due', 'Next date', ''].map((x) => h('th', {}, x)))),
          h('tbody', {}, list.map((x) => h('tr', {}, h('td', {}, stdLabel(x.r.standard)), h('td', {}, x.r.roll_no + '  ' + x.r.full_name), h('td', {}, h('b', {}, money(x.owed))), h('td', { style: x.overdue ? 'color:var(--bad);font-weight:700' : '' }, x.next ? fmtDay(x.next.due_date) + (x.overdue ? ' (late)' : '') : '-'), h('td', {}, wa(x))))))) : null));
    }
    cls.addEventListener('change', draw); lead.addEventListener('change', draw);
    Promise.all([SB.select('fee_summary?select=student_id,roll_no,full_name,standard,paid,discount,awaiting&status=eq.active'), pagedSelect('fee_installments?select=student_id,due_date,amount'), SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name').catch(() => [])])
      .then(([a, b, c]) => { fs = a || []; insts = b || []; (c || []).forEach((x) => { contacts[x.student_id] = x; }); draw(); }, (e) => box.replaceChildren(h('div', { class: 'msg err' }, errText(e))));
    return h('div', {}, h('div', { class: 'row', style: 'gap:8px;margin-bottom:10px' }, cls, lead), h('p', { style: 'margin:0 0 8px;color:var(--muted);font-size:13px' }, 'The list is made from the instalments and the money already received (including entries waiting for your approval). Each WhatsApp button opens a ready message; you press Send.'), box);
  }

  // ---- progress report: marks, rank and attendance of one student, from the first exam to the last ----
  const ratio1 = (a, b) => (Number(b) > 0 ? Math.round(1000 * Number(a) / Number(b)) / 10 : null);
  function attSummary(rows) {
    const P = rows.filter((x) => x.status === 'P').length, A = rows.filter((x) => x.status === 'A').length, by = {};
    rows.forEach((x) => { const k = String(x.day).slice(0, 7); by[k] = by[k] || { P: 0, A: 0 }; by[k][x.status === 'P' ? 'P' : 'A']++; });
    return { P, A, pct: ratio1(P, P + A), months: Object.keys(by).sort().map((k) => ({ key: k, label: MONTHS[Number(k.slice(5)) - 1] + ' ' + k.slice(0, 4), P: by[k].P, A: by[k].A, pct: ratio1(by[k].P, by[k].P + by[k].A) })) };
  }
  // d = { name, std, roll, exams: [{e:{title,exam_type,chapter,exam_date}, rows:[{subject,marks,out_of,absent}], tot, oo, pct, rk:{rank,n}}], papers: [{title,day,marks,out_of,absent}], att: attSummary() }
  function progressNode(d) {
    const th = (t) => h('th', { style: 'text-align:left;border-bottom:1px solid #bbb;padding:3px 6px' }, t), td = (t, st) => h('td', { style: 'padding:3px 6px;' + (st || '') }, t);
    const pcts = d.exams.map((x) => x.pct).filter((v) => v != null), avg = pcts.length ? Math.round(10 * pcts.reduce((a, b) => a + b, 0) / pcts.length) / 10 : null, at = d.att;
    return h('div', { style: 'padding:10px 12px;font-family:Arial,sans-serif;color:#111;background:#fff' },
      h('div', { style: 'text-align:center;border-bottom:3px solid #1f7a4d;padding-bottom:8px;margin-bottom:10px' }, h('img', { src: 'logo.png', alt: '', style: 'width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 4px' }), h('div', { style: 'font-size:20px;font-weight:700;color:#1f7a4d' }, 'SANSKRUTI CLASSES'), h('div', { style: 'font-size:12px' }, 'At Post Somthane, Tal. Sinnar, Dist. Nashik - 422103'), h('div', { style: 'font-size:12px;font-weight:700' }, 'Director Rushi Kadam: 9623215466 / 9579401530')),
      h('div', { style: 'font-size:17px;font-weight:700' }, 'Progress report: ' + d.name), h('div', { style: 'margin:2px 0 8px' }, stdLabel(d.std) + (d.roll ? '   |   Roll no ' + d.roll : '')),
      h('div', { style: 'margin-bottom:10px;display:flex;gap:8px;flex-wrap:wrap' }, [d.exams.length + ' exam' + (d.exams.length === 1 ? '' : 's'), avg != null ? 'Average ' + avg + '%' : null, at && at.pct != null ? 'Attendance ' + at.pct + '% (' + at.P + ' of ' + (at.P + at.A) + ' days)' : null, d.papers.length ? d.papers.length + ' paper test' + (d.papers.length === 1 ? '' : 's') : null].filter(Boolean).map((t) => h('span', { style: 'background:#eaf4ef;border-radius:99px;padding:3px 10px;font-size:13px;font-weight:700;color:#14302a' }, t))),
      ...(d.exams.length ? d.exams.map((x) => h('div', { style: 'margin:0 0 10px;page-break-inside:avoid' },
        h('div', { style: 'font-weight:700' }, x.e.title + '  (' + x.e.exam_type + (x.e.chapter ? ', ' + x.e.chapter : '') + ', ' + fmtDay(x.e.exam_date) + ')'),
        h('table', { style: 'width:100%;border-collapse:collapse;font-size:13px' }, h('tr', {}, th('Subject'), th('Marks')), ...x.rows.map((r) => h('tr', {}, td(r.subject), td(r.absent ? 'AB' : (r.marks == null ? '-' : nz(r.marks)) + ' / ' + nz(r.out_of))))),
        h('div', { style: 'font-weight:700;margin-top:2px' }, 'Total ' + nz(x.tot) + ' / ' + nz(x.oo) + (x.pct != null ? '   (' + x.pct + '%)' : '') + (x.rk ? '   Rank ' + x.rk.rank + ' of ' + x.rk.n : '')))) : [h('div', { style: 'color:#666;margin-bottom:10px' }, 'No exam marks yet.')]),
      d.papers.length ? h('div', { style: 'margin:4px 0 10px;page-break-inside:avoid' }, h('div', { style: 'font-weight:700' }, 'Paper tests'),
        h('table', { style: 'width:100%;border-collapse:collapse;font-size:13px' }, h('tr', {}, th('Paper'), th('Date'), th('Marks')), ...d.papers.map((r) => h('tr', {}, td(r.title), td(r.day ? fmtDay(r.day) : ''), td(r.absent ? 'AB' : nz(r.marks) + ' / ' + nz(r.out_of)))))) : null,
      at && at.months.length ? h('div', { style: 'margin:4px 0;page-break-inside:avoid' }, h('div', { style: 'font-weight:700' }, 'Attendance'),
        h('table', { style: 'width:100%;border-collapse:collapse;font-size:13px' }, h('tr', {}, th('Month'), th('Present'), th('Absent'), th('Attendance')), ...at.months.map((m) => h('tr', {}, td(m.label), td(String(m.P)), td(String(m.A)), td(m.pct != null ? m.pct + '%' : '-', m.pct != null && m.pct < 75 ? 'color:#b3261e;font-weight:700' : ''))),
          h('tr', {}, td('Total', 'font-weight:700'), td(String(at.P), 'font-weight:700'), td(String(at.A), 'font-weight:700'), td(at.pct != null ? at.pct + '%' : '-', 'font-weight:700')))) : h('div', { style: 'color:#666' }, 'No attendance marked yet.'));
  }
  // exams of one student in the order they were held
  function buildExams(mk, ex, subs, rankOf) {
    return (ex || []).slice().sort((a, b) => a.exam_date.localeCompare(b.exam_date)).map((e) => {
      const sb = (subs || []).filter((x) => x.exam_id === e.id).sort((a, b) => (a.pos || 0) - (b.pos || 0) || a.subject.localeCompare(b.subject));
      const rows = sb.map((x) => { const m = (mk || []).find((y) => y.exam_id === e.id && y.subject === x.subject); return { subject: x.subject, out_of: x.out_of, marks: m ? m.marks : null, absent: m ? m.absent : false }; });
      const tot = rows.reduce((a, r) => a + (r.absent || r.marks == null ? 0 : Number(r.marks)), 0), oo = rows.reduce((a, r) => a + Number(r.out_of), 0);
      return { e, rows, tot, oo, pct: ratio1(tot, oo), rk: rankOf[e.id] };
    });
  }
  function buildPapers(ps, sh) {
    return [].concat((ps || []).filter((x) => x.paper_checks && x.remark !== 'ai').map((x) => ({ title: x.paper_checks.title, day: x.paper_checks.paper_date, marks: x.marks, out_of: x.paper_checks.out_of, absent: x.absent })),
      (sh || []).map((x) => ({ title: x.title || 'Paper', day: (x.checked_at || x.created_at || '').slice(0, 10), marks: x.marks, out_of: x.out_of, absent: false }))).sort((a, b) => (a.day || '').localeCompare(b.day || ''));
  }

  // Student report (Director and teachers with the marks right): choose class and student
  function studentReportScreen() {
    const out = h('div', {});
    const clsSel = h('select', { id: 'rp_cls' }, h('option', { value: '' }, 'Select class'), ...staffStds(STDS).map((c) => h('option', { value: c }, stdLabel(c))));
    const stuSel = h('select', { id: 'rp_stu' }, h('option', { value: '' }, 'Select the class first'));
    clsSel.addEventListener('change', async () => {
      out.replaceChildren(); if (!clsSel.value) return stuSel.replaceChildren(h('option', { value: '' }, 'Select the class first'));
      stuSel.replaceChildren(h('option', { value: '' }, 'Loading...'));
      try {
        const r = (await SB.select('students?select=id,roll_no,full_name,standard&status=eq.active&standard=eq.' + clsSel.value + '&order=roll_no.asc')) || [];
        stuSel.replaceChildren(h('option', { value: '' }, 'Select student'), ...r.map((s) => h('option', { value: s.id }, s.roll_no + '  ' + s.full_name)));
        stuSel._rows = r;
      } catch (e) { stuSel.replaceChildren(h('option', { value: '' }, 'Could not load')); out.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    });
    stuSel.addEventListener('change', () => { const s = (stuSel._rows || []).find((x) => x.id === stuSel.value); if (s) load(s); else out.replaceChildren(); });
    async function load(s) {
      out.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const noExam = s.standard === 'MSCIT';
        const [mk, ps, sh, at] = await Promise.all([
          noExam ? [] : SB.select('marks?select=exam_id,subject,marks,absent&student_id=eq.' + s.id),
          noExam ? [] : SB.select('paper_scores?select=marks,absent,remark,paper_checks(title,paper_date,out_of)&student_id=eq.' + s.id),
          noExam ? [] : SB.select('answer_sheets?select=title,marks,out_of,checked_at,created_at&status=eq.done&student_id=eq.' + s.id),
          pagedSelect('attendance?select=day,status&student_id=eq.' + s.id + '&order=day.asc')]);
        const ids = [...new Set((mk || []).map((x) => x.exam_id))];
        let ex = [], subs = [], rks = [];
        if (ids.length) { const list = ids.join(','); [ex, subs, rks] = await Promise.all([SB.select('exams?select=id,title,exam_type,chapter,exam_date&id=in.(' + list + ')'), SB.select('exam_subjects?select=exam_id,subject,out_of,pos&exam_id=in.(' + list + ')'), Promise.all(ids.map((id) => SB.rpc('exam_ranks', { p_exam: id }).catch(() => null)))]); }
        const rankOf = {}; ids.forEach((id, i) => { const arr = rks[i] || [], me = arr.find((x) => x.student_id === s.id); if (me) rankOf[id] = { rank: me.rank, n: arr.length }; });
        const d = { name: s.full_name, std: s.standard, roll: s.roll_no, exams: buildExams(mk, ex, subs, rankOf), papers: buildPapers(ps, sh), att: attSummary(at || []) };
        const report = progressNode(d), wa = h('span', {});
        out.replaceChildren(h('div', { class: 'row', style: 'margin:10px 0' }, h('button', { class: 'btn gold', id: 'rp_print', onclick: () => printNode(report, false) }, 'Print or save as PDF'), wa), h('div', { class: 'scroll', style: 'background:#fff;border-radius:8px' }, report));
        try {
          const c = ((await SB.select('student_contacts?select=mobile,parent_mobile,parent_name&student_id=eq.' + s.id)) || [])[0], num = c && (c.parent_mobile || c.mobile);
          if (num && (d.exams.length || d.att.pct != null)) {
            const avgs = d.exams.map((x) => x.pct).filter((v) => v != null), avg = avgs.length ? Math.round(10 * avgs.reduce((a, b) => a + b, 0) / avgs.length) / 10 : null;
            const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + s.full_name + ' (' + clsMr2(s.standard) + ') यांचा प्रगती अहवाल:\n' + d.exams.map((x) => x.e.title + ' (' + fmtDay(x.e.exam_date) + '): ' + nz(x.tot) + '/' + nz(x.oo) + (x.pct != null ? ' (' + x.pct + '%)' : '') + (x.rk ? ', क्रमांक ' + x.rk.rank : '')).join('\n') + (avg != null ? '\nसरासरी: ' + avg + '%' : '') + (d.att.pct != null ? '\nहजेरी: ' + d.att.pct + '%' : '') + SIGN_OFF;
            wa.append(h('a', { class: 'btn line', id: 'rp_wa', href: waLink(num, t), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Send to parent'));
          }
        } catch (e) { /* no right to see numbers */ }
      } catch (e) { out.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    return h('div', {}, h('h2', {}, 'Student report'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Marks, rank and attendance of one student, from the first exam to the last.'), h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap;margin-bottom:6px' }, clsSel, stuSel), out);
  }

  // Student: the own progress report
  function myProgressScreen() {
    const out = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    (async () => {
      try {
        const [rows, at, me, ps, sh] = await Promise.all([SB.rpc('my_results').catch(() => []), pagedSelect('attendance?select=day,status&order=day.asc'), SB.select('students?select=full_name,standard,roll_no'),
          SB.select('paper_scores?select=marks,absent,remark,paper_checks(title,paper_date,out_of)').catch(() => []), SB.select('answer_sheets?select=title,marks,out_of,checked_at,created_at&status=eq.done').catch(() => [])]);
        const s = me && me[0]; if (!s) return out.replaceChildren(h('div', { class: 'msg info' }, 'No details yet.'));
        const by = {}, ex = [], mk = [], subs = [], rankOf = {};
        (rows || []).forEach((r) => { if (!by[r.exam_id]) { by[r.exam_id] = 1; ex.push({ id: r.exam_id, title: r.title, exam_type: r.exam_type, chapter: r.chapter, exam_date: r.exam_date }); rankOf[r.exam_id] = { rank: r.rank, n: r.class_size }; }
          mk.push({ exam_id: r.exam_id, subject: r.subject, marks: r.marks, absent: r.absent }); subs.push({ exam_id: r.exam_id, subject: r.subject, out_of: r.out_of, pos: 0 }); });
        const d = { name: s.full_name, std: s.standard, roll: s.roll_no, exams: buildExams(mk, ex, subs, rankOf), papers: s.standard === 'MSCIT' ? [] : buildPapers(ps, sh), att: attSummary(at || []) }, report = progressNode(d);
        out.replaceChildren(h('div', { class: 'row', style: 'margin:10px 0' }, h('button', { class: 'btn gold', id: 'pr_print', onclick: () => printNode(report, false) }, 'Print or save as PDF')), h('div', { class: 'scroll', style: 'background:#fff;border-radius:8px' }, report));
      } catch (e) { out.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    })();
    return h('div', {}, h('h2', {}, 'Progress report'), out);
  }

  // Low attendance: who is below the chosen percent in a month, with a ready WhatsApp message for the parent
  function lowAttendanceScreen() {
    const cls = h('select', { id: 'la_cls' }, h('option', { value: '' }, 'Select class'), ...staffStds(STDS).map((c) => h('option', { value: c }, stdLabel(c))));
    const now = new Date(), month = h('input', { id: 'la_month', type: 'month', value: now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') }), lim = h('input', { id: 'la_lim', type: 'number', min: '1', max: '100', value: '75' });
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Select a class.'));
    async function load() {
      if (!cls.value || !month.value) return box.replaceChildren(h('div', { class: 'msg info' }, 'Select a class and a month.'));
      box.replaceChildren(h('div', { class: 'msg info' }, 'Loading...'));
      try {
        const [y, m] = month.value.split('-').map(Number), from = month.value + '-01', to = month.value + '-' + String(new Date(y, m, 0).getDate()).padStart(2, '0');
        const students = (await SB.select('students?select=id,roll_no,full_name,standard&status=eq.active&standard=eq.' + cls.value + '&order=roll_no.asc')) || [];
        const att = await pagedSelect('attendance?select=student_id,status&day=gte.' + from + '&day=lte.' + to);
        let contacts = {}; try { ((await SB.select('student_contacts?select=student_id,mobile,parent_mobile,parent_name')) || []).forEach((c) => { contacts[c.student_id] = c; }); } catch (e) { contacts = {}; }
        const cnt = {}; att.forEach((a) => { const c = cnt[a.student_id] = cnt[a.student_id] || { P: 0, A: 0 }; c[a.status === 'P' ? 'P' : 'A']++; });
        const limit = Number(lim.value) || 75, rows = students.map((s) => { const c = cnt[s.id] || { P: 0, A: 0 }, tot = c.P + c.A; return { s, P: c.P, A: c.A, tot, pct: tot ? Math.round(1000 * c.P / tot) / 10 : null }; });
        const low = rows.filter((r) => r.tot > 0 && r.pct < limit).sort((a, b) => a.pct - b.pct), unmarked = rows.filter((r) => !r.tot).length;
        const mname = MR_MONTHS[m - 1], lowBox = h('div', {});
        const lowMsgs = () => low.map((r) => { const c = contacts[r.s.id] || {}, n = c.parent_mobile || c.mobile; return n ? { student_id: r.s.id, kind: 'low_attendance', template: 'low_attendance', to: n, label: r.s.full_name, vars: [r.s.full_name, mname, String(r.pct), String(r.A)], ref: 'low:' + r.s.id + ':' + month.value + ':' + todayIso() } : null; }).filter(Boolean);
        const wa = (r) => { const c = contacts[r.s.id] || {}, n = c.parent_mobile || c.mobile; if (!n) return h('small', { style: 'color:var(--muted)' }, 'no mobile'); const t = 'नमस्कार ' + (c.parent_name || 'पालक') + ', ' + r.s.full_name + ' (' + clsMr2(r.s.standard) + ') ची ' + mname + ' महिन्यातील हजेरी ' + r.pct + '% आहे (' + r.A + ' दिवस गैरहजर). कृपया विद्यार्थ्याला नियमित क्लासला पाठवावे.' + SIGN_OFF; return h('a', { class: 'btn line', href: waLink(n, t), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'WhatsApp'); };
        box.replaceChildren(h('div', { class: 'card' }, h('p', { style: 'margin:0' }, !att.length ? 'No attendance has been marked in this month.' : low.length ? h('span', {}, h('b', {}, low.length + ' of ' + students.length + ' students'), ' are below ' + limit + '%.') : 'Nobody is below ' + limit + '%. 🎉'), unmarked && att.length ? h('p', { style: 'margin:6px 0 0;color:var(--muted);font-size:13px' }, unmarked + ' students have no attendance marked in this month.') : null,
          low.length && state.profile.role === 'director' ? h('div', { class: 'row', style: 'margin-top:8px;flex-wrap:wrap' }, h('button', { class: 'btn gold', id: 'la_waall', onclick: () => { const ms = lowMsgs(); waBlast({ box: lowBox, msgs: ms, noMobile: low.length - ms.length, what: 'Low attendance' }); } }, 'Send to all parents on WhatsApp (' + low.length + ')'), h('small', { style: 'color:var(--muted)' }, 'Each parent gets it once a day.')) : null, lowBox,
          low.length ? h('div', { class: 'scroll', style: 'margin-top:10px' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Roll', 'Name', 'Present', 'Absent', '%', ''].map((x) => h('th', {}, x)))),
            h('tbody', {}, low.map((r) => h('tr', {}, h('td', {}, r.s.roll_no), h('td', {}, r.s.full_name), h('td', {}, String(r.P)), h('td', {}, String(r.A)), h('td', { style: 'color:var(--bad);font-weight:700' }, r.pct + '%'), h('td', {}, wa(r))))))) : null));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    cls.addEventListener('change', load); month.addEventListener('change', load); lim.addEventListener('change', load);
    return h('div', {}, h('h2', {}, 'Low attendance'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Students whose attendance in the chosen month is below the limit. Each WhatsApp button opens a ready Marathi message for the parent; you press Send.'),
      h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap;margin-bottom:8px;align-items:end' }, cls, field('Month', month), field('Alert below (%)', lim)), box);
  }

  // ---- homework: the Director (or a teacher with the study-material right) posts it for a class ----
  function homeworkCard(x, staff, onDelete) {
    const today = todayIso(), late = x.due_date && x.due_date < today;
    const t = '*Homework' + (x.subject ? ' (' + x.subject + ')' : '') + ': ' + x.title + '*' + (x.due_date ? '\nLast date: ' + fmtDay(x.due_date) : '') + (x.details ? '\n' + x.details : '') + '\n- संस्कृती क्लासेस, सोमठाणे';
    return h('div', { class: 'card hw-card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, x.title), h('span', { class: 'pill' }, (staff ? stdLabel(x.standard) + (x.subject ? ' | ' : '') : '') + (x.subject || ''))),
      h('div', { style: 'margin:2px 0 6px;font-size:13px;color:' + (late ? 'var(--bad)' : 'var(--muted)') }, x.due_date ? 'Last date: ' + fmtDay(x.due_date) + (late ? ' (over)' : x.due_date === today ? ' (today)' : '') : 'No last date'),
      x.details ? h('div', { style: 'white-space:pre-wrap' }, x.details) : null,
      staff ? h('div', { class: 'row', style: 'margin-top:8px' }, h('a', { class: 'btn line', href: 'https://wa.me/?text=' + encodeURIComponent(t), target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, 'Share on WhatsApp'), h('button', { class: 'btn red', onclick: onDelete }, 'Delete')) : null);
  }
  function homeworkScreen() {
    const p = state.profile, isStu = p.role === 'student', box = h('div', {}), formBox = h('div', {});
    let rows = [];
    const filter = h('select', { id: 'hw_filter' }, h('option', { value: '' }, 'All my classes'), ...staffStds(STDS).map((s) => h('option', { value: s }, stdLabel(s))));
    function draw() {
      const today = todayIso(), list = isStu ? rows : rows.filter((x) => !filter.value || x.standard === filter.value);
      const up = list.filter((x) => !x.due_date || x.due_date >= today).sort((a, b) => (a.due_date || '9999').localeCompare(b.due_date || '9999')), old = list.filter((x) => x.due_date && x.due_date < today).sort((a, b) => b.due_date.localeCompare(a.due_date)).slice(0, 15);
      const del = (x) => async () => { if (!confirm('Delete this homework?')) return; try { await SB.remove('homework?id=eq.' + x.id); await load(); } catch (e) { alert(errText(e)); } };
      box.replaceChildren(up.length ? h('div', {}, up.map((x) => homeworkCard(x, !isStu, del(x)))) : h('div', { class: 'msg info' }, isStu ? 'No homework right now.' : 'No homework posted.'),
        old.length ? h('div', {}, h('h3', { style: 'margin:14px 0 6px' }, 'Earlier'), old.map((x) => homeworkCard(x, !isStu, del(x)))) : null);
    }
    async function load() { try { rows = (await SB.select('homework?select=*&order=created_at.desc&limit=200')) || []; draw(); } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } }
    if (!isStu) {
      const std = h('select', { id: 'hw_std' }, h('option', { value: '' }, 'Select class'), ...staffStds(STDS).map((s) => h('option', { value: s }, stdLabel(s))));
      const med = h('select', { id: 'hw_med' }, h('option', { value: '' }, 'All mediums'), MEDIUMS.map((m) => h('option', { value: m }, m)));
      const subj = h('input', { id: 'hw_subj', list: 'hw_subj_list', placeholder: 'Subject (optional)' }), dl = h('datalist', { id: 'hw_subj_list' });
      const title = h('input', { id: 'hw_title', placeholder: 'For example: Exercise 3.2, all sums' }), det = h('textarea', { id: 'hw_det', rows: '3', placeholder: 'Details (optional)' }), due = h('input', { id: 'hw_due', type: 'date', min: todayIso() });
      const msg = h('div', {});
      std.addEventListener('change', () => { dl.replaceChildren(...subjectsFor(std.value).map((s) => h('option', { value: s }))); });
      formBox.append(h('div', { class: 'card' }, h('h3', {}, 'Give homework'), h('div', { class: 'grid' }, field('Class', std), field('Medium', med), field('Subject', subj), field('Last date', due)), dl, field('Homework', title), field('Details', det),
        h('button', { class: 'btn gold', id: 'hw_save', onclick: async () => {
          if (!std.value || !title.value.trim()) return msg.replaceChildren(h('div', { class: 'msg err' }, 'Please choose the class and write the homework.'));
          try { await SB.insert('homework', [{ standard: std.value, medium: med.value || null, subject: subj.value.trim() || null, title: title.value.trim(), details: det.value.trim() || null, due_date: due.value || null, created_by: SB.userId }]);
            title.value = ''; det.value = ''; due.value = ''; msg.replaceChildren(h('div', { class: 'msg ok' }, 'Homework saved. Students of this class can see it in the app.')); await load(); } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
        } }, 'Save homework'), msg));
      filter.addEventListener('change', draw);
    }
    load();
    return h('div', {}, h('h2', {}, 'Homework'), formBox, isStu ? null : h('div', { style: 'max-width:260px;margin-bottom:10px' }, filter), box);
  }
  // student Home: the homework that is not over yet
  function homeHomework() {
    const box = h('div', {});
    SB.select('homework?select=*&order=due_date.asc&limit=30').then((rows) => {
      const today = todayIso(), up = (rows || []).filter((x) => !x.due_date || x.due_date >= today).sort((a, b) => (a.due_date || '9999').localeCompare(b.due_date || '9999')).slice(0, 3);
      if (!up.length) return;
      box.replaceChildren(h('div', { class: 'card' }, h('h3', {}, 'Homework'), ...up.map((x) => h('p', { style: 'margin:0 0 6px' }, h('b', {}, (x.subject ? x.subject + ': ' : '') + x.title), h('span', { style: 'color:var(--muted)' }, x.due_date ? '  (last date ' + fmtDay(x.due_date) + ')' : ''))), h('button', { class: 'btn line', onclick: () => menuGo('homework') }, 'See all homework')));
    }, () => {});
    return box;
  }

  // ---- timetable: the Director sets it per class; students see their own class ----
  function timetableScreen() {
    const p = state.profile, isStu = p.role === 'student', isDir = p.role === 'director', box = h('div', {}), formBox = h('div', {});
    let rows = [];
    const cls = h('select', { id: 'tt_cls' }, h('option', { value: '' }, 'Select class'), ...staffStds(STDS).map((s) => h('option', { value: s }, stdLabel(s))));
    function draw() {
      const list = isStu ? rows : rows.filter((x) => x.standard === cls.value);
      if (!isStu && !cls.value) return box.replaceChildren(h('div', { class: 'msg info' }, 'Select a class.'));
      if (!list.length) return box.replaceChildren(h('div', { class: 'msg info' }, 'No timetable yet.'));
      const jsDay = new Date().getDay(), today = jsDay === 0 ? 7 : jsDay;
      box.replaceChildren(...[1, 2, 3, 4, 5, 6, 7].filter((d) => list.some((x) => x.day === d)).map((d) => h('div', { class: 'card', style: d === today ? 'border-color:var(--gold);box-shadow:0 0 0 2px rgba(200,150,62,.35)' : '' },
        h('h3', {}, DAY_NAMES[d] + (d === today ? '  (today)' : '')),
        ...list.filter((x) => x.day === d).sort((a, b) => a.start_time.localeCompare(b.start_time)).map((x) => h('div', { class: 'row', style: 'justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid var(--line)' },
          h('div', {}, h('b', {}, x.subject), x.note ? h('div', { style: 'color:var(--muted);font-size:13px' }, x.note) : null), h('div', { style: 'text-align:right' }, h('div', {}, fmtTime(x.start_time) + (x.end_time ? ' - ' + fmtTime(x.end_time) : '')),
            isDir ? h('button', { class: 'btn red', style: 'margin-top:4px;padding:5px 10px', onclick: async () => { if (!confirm('Delete this period?')) return; try { await SB.remove('timetable?id=eq.' + x.id); await load(); } catch (e) { alert(errText(e)); } } }, 'Delete') : null))))));
    }
    async function load() { try { rows = (await SB.select('timetable?select=*&order=day.asc,start_time.asc&limit=500')) || []; draw(); } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } }
    if (isDir) {
      const day = h('select', { id: 'tt_day' }, [1, 2, 3, 4, 5, 6, 7].map((d) => h('option', { value: String(d) }, DAY_NAMES[d]))), st = h('input', { id: 'tt_st', type: 'time', value: '16:00' }), en = h('input', { id: 'tt_en', type: 'time', value: '17:00' });
      const subj = h('input', { id: 'tt_subj', list: 'tt_subj_list', placeholder: 'Subject' }), dl = h('datalist', { id: 'tt_subj_list' }), note = h('input', { id: 'tt_note', placeholder: 'Note (optional)' }), msg = h('div', {});
      cls.addEventListener('change', () => { dl.replaceChildren(...subjectsFor(cls.value).map((s) => h('option', { value: s }))); draw(); });
      formBox.append(h('div', { class: 'card' }, h('h3', {}, 'Add a period'), h('p', { style: 'margin:0 0 6px;color:var(--muted);font-size:13px' }, 'Choose the class below first.'), h('div', { class: 'grid' }, field('Day', day), field('Start', st), field('End', en), field('Subject', subj)), dl, field('Note', note),
        h('button', { class: 'btn gold', id: 'tt_save', onclick: async () => {
          if (!cls.value || !subj.value.trim() || !st.value) return msg.replaceChildren(h('div', { class: 'msg err' }, 'Please choose the class, the start time and the subject.'));
          try { await SB.insert('timetable', [{ standard: cls.value, day: Number(day.value), start_time: st.value, end_time: en.value || null, subject: subj.value.trim(), note: note.value.trim() || null, created_by: SB.userId }]); subj.value = ''; note.value = ''; msg.replaceChildren(h('div', { class: 'msg ok' }, 'Period added.')); await load(); } catch (e) { msg.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
        } }, 'Add period'), msg));
    } else if (!isStu) cls.addEventListener('change', draw);
    load();
    return h('div', {}, h('h2', {}, 'Timetable'), isStu ? null : h('div', { style: 'max-width:260px;margin-bottom:10px' }, cls), formBox, box);
  }

  function paperScoreScreen() {
    const box = h('div', {}, h('div', { class: 'msg info' }, 'Loading...'));
    (async () => {
      try {
        const [scores, sheets] = await Promise.all([SB.select('paper_scores?select=marks,absent,remark,paper_checks(title,paper_date,out_of)'), SB.select('answer_sheets?select=*&order=created_at.desc')]);
        const done = (sheets || []).filter((x) => x.status === 'done');
        const manual = (scores || []).filter((x) => x.paper_checks && x.remark !== 'ai').sort((a, b2) => (b2.paper_checks.paper_date || '').localeCompare(a.paper_checks.paper_date || ''));
        const parts = [];
        if (done.length) parts.push(h('h3', { style: 'margin:14px 0 6px' }, 'My checked papers'), ...done.map((x) => h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, x.title || 'Paper'), h('span', { style: 'color:var(--muted)' }, fmtDay(String(x.checked_at || x.created_at).slice(0, 10)))),
          h('div', { style: 'margin:6px 0;font-size:22px;font-weight:700;color:var(--navy)' }, Number(x.marks) + ' / ' + Number(x.out_of), pct(x.marks, x.out_of) != null ? h('span', { style: 'font-size:14px;color:var(--muted);font-weight:400' }, '   ' + pct(x.marks, x.out_of) + '%') : null),
          h('button', { class: 'btn gold', onclick: () => openSheetResult(x, x.title) }, 'See checked paper'))));
        if (manual.length) parts.push(h('h3', { style: 'margin:14px 0 6px' }, 'Marks given by your teacher'), ...manual.map((x) => { const c = x.paper_checks, pc = x.marks != null && Number(c.out_of) ? pct(x.marks, c.out_of) : null;
          return h('div', { class: 'card' }, h('div', { class: 'row', style: 'justify-content:space-between;gap:8px' }, h('b', {}, c.title), h('span', { style: 'color:var(--muted)' }, fmtDay(c.paper_date))),
            x.absent ? h('div', { style: 'margin-top:6px;color:var(--bad);font-weight:600' }, 'Absent') : h('div', { style: 'margin-top:6px;font-size:22px;font-weight:700;color:var(--navy)' }, Number(x.marks) + ' / ' + Number(c.out_of), pc != null ? h('span', { style: 'font-size:14px;color:var(--muted);font-weight:400' }, '   ' + pc + '%') : null)); }));
        box.replaceChildren(...(parts.length ? parts : [h('div', { class: 'msg info' }, 'No checked paper yet. Your scores will appear here. Mission Board papers can be submitted in the Mission Board.')]));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    })();
    return h('div', {}, h('h2', {}, 'Paper Score'), box);
  }

  // ---- home and profile ----
  // Director home: today at a glance
  function directorSummary() {
    const inr = (n) => '\u20b9' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
    const box = h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:12px' });
    const go = (tab, feeTab) => () => { state.tab = tab; if (feeTab) state.feeTab = feeTab; render(); window.scrollTo(0, 0); };
    const card = (label, big, sub, onclick, warn) => h('button', { class: 'card', style: 'margin:0;text-align:left;cursor:pointer;font:inherit;color:inherit;border-color:' + (warn ? 'var(--gold)' : 'var(--line)') + (warn ? ';box-shadow:0 0 0 2px color-mix(in srgb,var(--gold) 35%,transparent)' : ''), onclick },
      h('small', { style: 'color:var(--muted);display:block' }, label), h('div', { style: 'font-size:1.45rem;font-weight:800;margin:2px 0;color:var(--navy)' }, big), h('small', { style: 'color:var(--muted)' }, sub || ' '));
    box.append(h('div', { class: 'msg info', style: 'grid-column:1/-1;margin:0' }, 'Loading today\'s summary...'));
    (async () => {
      try {
        const day = todayIso();
        const [att, hol, pays, wait, fs, insts, lb] = await Promise.all([
          SB.select('attendance?select=status,students(standard)&day=eq.' + day), SB.select('holidays?select=note&day=eq.' + day),
          SB.select('payments?select=amount&status=eq.approved&paid_on=eq.' + day), SB.select('payments?select=amount&status=eq.pending'),
          SB.select('fee_summary?select=student_id,standard,paid,pending,total_fee,awaiting&status=eq.active'), pagedSelect('fee_installments?select=student_id,due_date,amount').catch(() => []), lastBackup()]);
        const students = fs || [], marked = new Set((att || []).map((a) => a.students && a.students.standard).filter(Boolean));
        const absent = (att || []).filter((a) => a.status === 'A').length, present = (att || []).filter((a) => a.status === 'P').length;
        const classes = Array.from(new Set(students.map((r) => r.standard))).filter((c) => !marked.has(c)).sort((a, b) => (a === 'MSCIT') - (b === 'MSCIT') || Number(a) - Number(b));
        const isHoliday = hol && hol.length;
        const todayTotal = (pays || []).reduce((a, x) => a + Number(x.amount), 0), waitTotal = (wait || []).reduce((a, x) => a + Number(x.amount), 0);
        const due = dueList(students, insts, 3), dueTotal = due.reduce((a, x) => a + x.owed, 0), daysSince0 = lb ? daysSince(lb) : 999;
        const pendRows = students.filter((r) => Number(r.pending) > 0), pendTotal = pendRows.reduce((a, r) => a + Number(r.pending), 0);
        box.replaceChildren(
          card('Absent today', isHoliday ? 'Holiday' : String(absent), isHoliday ? (hol[0].note || '') : (att && att.length ? present + ' present' + (classes.length ? '. Not taken: ' + classes.map(stdLabel).join(', ') : '') : 'Attendance not taken yet'), go('attendance'), !isHoliday && !(att && att.length)),
          card('Fees collected today', inr(todayTotal), (pays || []).length + ' receipts', go('fees', 'paid')),
          card('Waiting for approval', String((wait || []).length), (wait || []).length ? inr(waitTotal) + ' collected by teachers' : 'Nothing waiting', go('fees', 'approve'), (wait || []).length > 0),
          card('Total pending fees', inr(pendTotal), pendRows.length + ' of ' + students.length + ' students', go('fees', 'pending')),
          card('Instalments due', String(due.length), (insts || []).length ? (due.length ? inr(dueTotal) + (due.filter((x) => x.overdue).length ? '. ' + due.filter((x) => x.overdue).length + ' late' : '') : 'Nobody is late') : 'No plan set yet', go('fees', 'remind'), due.length > 0),
          card('Backup', lb ? (daysSince(lb) === 0 ? 'Today' : daysSince(lb) + ' days ago') : 'Not yet', daysSince0 > 7 ? 'Please take a backup now' : 'Weekly backup', go('backup'), daysSince0 > 7));
      } catch (e) { box.replaceChildren(h('div', { class: 'msg err', style: 'grid-column:1/-1;margin:0' }, 'Could not load today\'s summary. ' + errText(e))); }
    })();
    return box;
  }
  function homeScreen() {
    const p = state.profile, name = p.full_name;
    if (p.role === 'director' && !state.cleaned) { state.cleaned = true; autoCleanup(); }
    const hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    return h('div', {}, h('div', { class: 'card welcome' }, h('small', {}, greet.toUpperCase()), h('h2', { style: 'margin:2px 0 4px' }, 'Welcome, ' + name), h('p', { style: 'margin:0;color:var(--muted)' }, (p.role === 'director' ? 'Director' : p.role === 'teacher' ? 'Teacher' : 'Student') + (p.role === 'student' && state.myStd ? '  |  ' + stdLabel(state.myStd) : ''))),
      p.role === 'director' ? directorSummary() : '',
      h('div', { class: 'card' }, h('h3', {}, 'Batch timings'), h('p', { style: 'margin:0' }, 'Std 5 to 10: Evening 4:00 PM to 7:00 PM'), h('p', { style: 'margin:4px 0 0' }, 'MS-CIT: Morning 7:00 AM to 7:00 PM')),
      p.role === 'student' ? homeHomework() : '',
      homeNotices(),
      h('h2', { style: 'margin:18px 0 4px' }, 'What are you looking for?'),
      h('div', { class: 'tiles' }, (state.more || []).map(([id, l], i) => h('button', { class: 'tile', style: 'background:linear-gradient(145deg,' + MENU_BG[i % MENU_BG.length] + ')', onclick: () => menuGo(id) }, h('span', {}, l), h('i', {}, MENU_ICON[id] || '📄')))));
  }
  function profileScreen() {
    const p = state.profile;
    return h('div', {}, h('div', { class: 'card' }, h('h2', { style: 'margin-top:0' }, 'Profile'), h('p', {}, p.full_name), h('p', { style: 'color:var(--muted)' }, p.role),
      h('button', { class: 'btn line', onclick: () => { SB.signOut(); state.profile = null; state.tab = 'home'; loginScreen(); } }, 'Log out')), changePasswordScreen(false));
  }


  // ---------- Recorded Videos: the Director (or a teacher with the material right) adds a video link for a class ----------
  function videoInfo(link) {
    const u = (link || '').trim(); let m;
    if ((m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([A-Za-z0-9_-]{6,})/))) return { kind: 'YouTube', embed: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?rel=0&modestbranding=1' };
    if ((m = u.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/))) return { kind: 'Google Drive', embed: 'https://drive.google.com/file/d/' + m[1] + '/preview' };
    return { kind: 'Link', embed: null };
  }
  function videosScreen() {
    const p = state.profile, isStu = p.role === 'student', box = h('div', {}), top = h('div', {});
    let rows = [], cls = '', subj = '';
    const allowed = isStu ? [] : staffStds(STDS);
    async function load() {
      rows = isStu ? ((await SB.select('recorded_videos?select=*&order=created_at.desc')) || []) : (cls ? ((await SB.select('recorded_videos?select=*&standard=eq.' + cls + '&order=created_at.desc')) || []) : []);
    }
    function play(v) {
      const info = videoInfo(v.link);
      box.replaceChildren(h('button', { class: 'btn line', onclick: draw }, '← Back to videos'), h('h3', { style: 'margin:12px 0 4px' }, v.title), h('p', { style: 'margin:0 0 10px;color:var(--muted)' }, [v.subject, v.chapter].filter(Boolean).join('  |  ')),
        info.embed ? h('div', { style: 'position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden' }, h('iframe', { src: info.embed, title: v.title, allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen', allowfullscreen: 'true', referrerpolicy: 'strict-origin-when-cross-origin', style: 'position:absolute;inset:0;width:100%;height:100%;border:0' })) : h('div', { class: 'msg info' }, 'This video opens in a new page.'),
        h('p', { style: 'margin-top:12px' }, h('a', { class: 'btn gold', href: v.link, target: '_blank', rel: 'noopener noreferrer' }, info.embed ? 'Open in ' + info.kind : 'Open video')));
    }
    function card(v) {
      return h('div', { class: 'card' }, h('h3', { style: 'margin:0 0 4px' }, v.title),
        h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, [v.subject, v.chapter, v.medium && !isStu ? v.medium : null, fmtDay(String(v.created_at).slice(0, 10))].filter(Boolean).join('  |  ')),
        h('div', { class: 'row' }, h('button', { class: 'btn gold', onclick: () => play(v) }, '▶ Watch'),
          isStu ? null : h('button', { class: 'btn red', onclick: async () => { if (!confirm('Delete this video from the app? (The video itself stays on YouTube / Drive.)')) return; try { await SB.remove('recorded_videos?id=eq.' + v.id); await load(); draw(); } catch (e) { box.prepend(h('div', { class: 'msg err' }, errText(e))); } } }, 'Delete')));
    }
    function addForm() {
      const std = h('select', { id: 'rv_std' }, h('option', { value: '' }, 'Select class'), allowed.map((s) => h('option', { value: s }, stdLabel(s))));
      const med = h('select', { id: 'rv_med' }, h('option', { value: '' }, 'All mediums'), MEDIUMS.map((m) => h('option', { value: m }, m)));
      const sub = h('select', { id: 'rv_subj' });
      const fillSub = () => { sub.replaceChildren(h('option', { value: '' }, std.value === 'MSCIT' ? 'Not needed' : 'Select subject'), ...subjectsFor(std.value).map((s) => h('option', { value: s }, s))); };
      const title = h('input', { id: 'rv_title', placeholder: 'e.g. Real numbers, lecture 1' }), chapter = h('input', { id: 'rv_chapter', placeholder: 'Optional, e.g. Chapter 1' }), link = h('input', { id: 'rv_link', placeholder: 'Paste the YouTube or Google Drive link', inputmode: 'url' });
      const msg = h('div', {}); std.value = cls || ''; fillSub();
      const sync = () => { med.parentNode.hidden = std.value === 'MSCIT'; sub.parentNode.hidden = std.value === 'MSCIT'; };
      std.addEventListener('change', () => { fillSub(); sync(); });
      const save = h('button', { class: 'btn gold', id: 'rv_save', onclick: async () => {
        msg.replaceChildren(); const ms = std.value === 'MSCIT', url = link.value.trim();
        const err = (t) => msg.replaceChildren(h('div', { class: 'msg err' }, t));
        if (!std.value) return err('Please select the class.');
        if (!ms && !sub.value) return err('Please select the subject.');
        if (!title.value.trim()) return err('Please type the video title.');
        if (!/^https?:\/\//i.test(url)) return err('Please paste the full video link (it starts with https://).');
        save.disabled = true;
        try {
          await SB.insert('recorded_videos', [{ title: title.value.trim(), standard: std.value, medium: ms ? null : (med.value || null), subject: ms ? null : sub.value, chapter: chapter.value.trim() || null, link: url, created_by: SB.userId }]);
          title.value = ''; chapter.value = ''; link.value = ''; cls = std.value; msg.replaceChildren(h('div', { class: 'msg ok' }, 'Video added for ' + stdLabel(std.value) + '.')); await load(); drawList();
        } catch (e) { err(errText(e)); }
        save.disabled = false;
      } }, 'Add video');
      const wrap = h('div', { class: 'card' }, h('h3', {}, 'Add a recorded video'), h('p', { style: 'margin:0 0 10px;color:var(--muted)' }, 'Upload the video to YouTube as Unlisted (or to Google Drive), then paste its link here. Only students of the class you choose will see it.'),
        h('div', { class: 'grid' }, field('Class', std), field('Medium', med), field('Subject', sub), field('Chapter', chapter), field('Title', title), field('Video link', link)), h('div', { style: 'margin-top:12px' }, save), msg);
      setTimeout(sync, 0); return wrap;
    }
    const listBox = h('div', {});
    function drawList() {
      const list = rows.filter((v) => !subj || v.subject === subj);
      const subs = Array.from(new Set(rows.map((v) => v.subject).filter(Boolean)));
      listBox.replaceChildren(
        subs.length > 1 ? h('div', { class: 'row', style: 'margin-bottom:10px' }, field('Subject', (() => { const sel = h('select', { id: 'rv_filter' }, h('option', { value: '' }, 'All subjects'), subs.map((x) => h('option', { value: x }, x))); sel.value = subj; sel.addEventListener('change', () => { subj = sel.value; drawList(); }); return sel; })())) : null,
        ...(list.length ? list.map(card) : [h('div', { class: 'msg info' }, isStu ? 'No recorded videos have been added for your class yet.' : (cls ? 'No videos added for ' + stdLabel(cls) + ' yet.' : 'Select a class to see its videos.'))]));
    }
    function draw() {
      const parts = [];
      if (!isStu) {
        const pick = h('select', { id: 'rv_class' }, h('option', { value: '' }, 'Select class'), allowed.map((s) => h('option', { value: s }, stdLabel(s)))); pick.value = cls;
        pick.addEventListener('change', async () => { cls = pick.value; subj = ''; try { await load(); } catch (e) { rows = []; } drawList(); });
        parts.push(addForm(), h('div', { class: 'card' }, h('h3', {}, 'Videos of a class'), field('Class', pick)));
      }
      box.replaceChildren(...parts, listBox); drawList();
    }
    (async () => { try { await load(); draw(); } catch (e) { box.replaceChildren(h('div', { class: 'msg err' }, errText(e))); } })();
    return h('div', {}, h('h2', {}, 'Recorded Videos'), top, box);
  }


  // ---- More > WhatsApp (Director): summary number, test message, template status and the log of sent messages ----
  function waScreen() {
    const num = h('input', { id: 'wa_num', inputmode: 'numeric', maxlength: '10', placeholder: '10 digit mobile', oninput: (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10); } });
    const saveMsg = h('div', {}), testMsg = h('div', {}), tplBox = h('div', {}), logBox = h('div', {});
    const test = h('input', { id: 'wa_test', inputmode: 'numeric', maxlength: '10', placeholder: 'Your own mobile', oninput: (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10); } });
    waSummaryNumber().then((v) => { num.value = v; if (!test.value) test.value = v; });
    const save = h('button', { class: 'btn gold', id: 'wa_save', onclick: async () => {
      saveMsg.replaceChildren(); if (!/^[0-9]{10}$/.test(num.value)) return saveMsg.append(h('div', { class: 'msg err' }, 'Type exactly 10 digits.'));
      try { await SB.upsert('settings', [{ key: 'wa_summary_number', value: num.value }], 'key'); saveMsg.append(h('div', { class: 'msg ok' }, 'Saved.')); } catch (e) { saveMsg.append(h('div', { class: 'msg err' }, errText(e))); }
    } }, 'Save');
    const sendTest = h('button', { class: 'btn', id: 'wa_sendtest', onclick: async () => {
      testMsg.replaceChildren(); if (!/^[6-9][0-9]{9}$/.test(test.value)) return testMsg.append(h('div', { class: 'msg err' }, 'Type a valid 10 digit mobile number.'));
      sendTest.disabled = true;
      try {
        const r = await SB.wa({ action: 'send', messages: [{ kind: 'test', template: 'fee_reminder_v2', to: test.value, vars: ['Test Student', '1000', fmtDay(todayIso())] }] });
        testMsg.append(h('div', { class: r.sent ? 'msg ok' : 'msg err' }, r.sent ? 'Sent. Check that WhatsApp message on that number.' : 'Not sent: ' + ((r.results[0] || {}).error || 'unknown reason')));
      } catch (e) { testMsg.append(h('div', { class: 'msg err' }, errText(e))); }
      sendTest.disabled = false; loadLog();
    } }, 'Send test message');
    const checkTpl = h('button', { class: 'btn line', id: 'wa_tpl', onclick: async () => {
      tplBox.replaceChildren(h('div', { class: 'msg info' }, 'Checking...'));
      try {
        const r = await SB.wa({ action: 'templates' });
        if (r.error) return tplBox.replaceChildren(h('div', { class: 'msg info' }, r.error));
        tplBox.replaceChildren(h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Template', 'Status'].map((x) => h('th', {}, x)))), h('tbody', {}, (r.templates || []).map((t) => h('tr', {}, h('td', {}, t.name), h('td', { style: t.status === 'APPROVED' ? 'color:var(--ok);font-weight:700' : '' }, t.status)))))));
      } catch (e) { tplBox.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    } }, 'Check template status');
    async function loadLog() {
      try {
        const rows = await SB.select('wa_messages?select=*&order=created_at.desc&limit=40');
        logBox.replaceChildren(rows && rows.length ? h('div', { class: 'scroll' }, h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['Time', 'To', 'Message', 'Result'].map((x) => h('th', {}, x)))), h('tbody', {}, rows.map((r) => h('tr', {}, h('td', {}, new Date(r.created_at).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })), h('td', {}, r.to_mobile), h('td', {}, r.template), h('td', { style: r.status === 'sent' ? 'color:var(--ok);font-weight:700' : 'color:var(--bad)' }, r.status === 'sent' ? 'Sent' : 'Failed: ' + (r.error || ''))))))) : h('div', { class: 'msg info' }, 'No message sent yet.'));
      } catch (e) { logBox.replaceChildren(h('div', { class: 'msg err' }, errText(e))); }
    }
    loadLog();
    const modeMsg = h('div', {}), modeSel = h('select', { id: 'wa_mode' }, h('option', { value: 'manual' }, 'Manual: opens each parent chat in my WhatsApp, I press Send'), h('option', { value: 'auto' }, 'Automatic: the app sends through Meta (needs Meta permission)'));
    waMode().then((v) => { modeSel.value = v; });
    const modeSave = h('button', { class: 'btn gold', id: 'wa_mode_save', onclick: async () => { modeMsg.replaceChildren(); try { await SB.upsert('settings', [{ key: 'wa_mode', value: modeSel.value }], 'key'); modeMsg.append(h('div', { class: 'msg ok' }, 'Saved.')); } catch (e) { modeMsg.append(h('div', { class: 'msg err' }, errText(e))); } } }, 'Save');
    return h('div', {}, h('h2', {}, 'WhatsApp'),
      h('div', { class: 'card' }, h('h3', {}, 'How "Send to all parents" works'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Manual works today. Choose Automatic only after Meta allows sending.'), field('Mode', modeSel), modeMsg, modeSave),
      h('div', { class: 'card' }, h('h3', {}, 'Your summary number'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'After "Send to all parents", one summary message with the names is sent to this number.'), field('Your own WhatsApp number', num), saveMsg, save),
      h('div', { class: 'card' }, h('h3', {}, 'Send a test message'), h('p', { style: 'margin:0 0 8px;color:var(--muted)' }, 'Sends the approved fee reminder with sample values (Test Student, 1000) to the number below.'), field('Mobile number', test), testMsg, sendTest),
      h('div', { class: 'card' }, h('h3', {}, 'Templates'), checkTpl, tplBox),
      h('div', { class: 'card' }, h('h3', {}, 'Recent messages'), logBox));
  }

  function moreScreen() {
    return h('div', {}, h('h2', {}, 'More'), (state.more || []).map(([id, l]) => h('button', { class: 'pick folder', onclick: () => { state.tab = id; render(); } }, h('b', {}, l))));
  }
  function render() {
    const p = state.profile; if (!p) return loginScreen();
    if (p.must_change_password) return shell(changePasswordScreen(true), null);
    const canAtt = p.role === 'director' || (p.role === 'teacher' && state.teacher && (state.teacher.perms || []).includes('attendance') && (state.teacher.perms || []).includes('view_students'));
    const canRes = p.role === 'teacher' && state.teacher && (state.teacher.perms || []).includes('marks') && (state.teacher.perms || []).includes('view_students');
    const canFees = p.role === 'teacher' && state.teacher && (state.teacher.perms || []).includes('fees');
    const prim = p.role === 'director' ? [['home', 'Home'], ['students', 'Students'], ['attendance', 'Attendance'], ['fees', 'Fees']]
      : p.role === 'teacher' ? [['home', 'Home'], canAtt ? ['attendance', 'Attendance'] : null, canRes ? ['results', 'Results'] : null, canFees ? ['fees', 'Fees'] : null].filter(Boolean)
      : [['home', 'Home'], ['attendance', 'Attendance'], ['fees', 'Fees'], state.myStd === 'MSCIT' ? null : ['results', 'Results']].filter(Boolean);
    const hasMat = state.teacher && (state.teacher.perms || []).includes('material');
    state.more = p.role === 'director' ? [['tests', 'Test Series'], ['videos', 'Recorded Videos'], ['material', 'Free Materials'], ['pyq', 'PYQ Question Papers'], ['books', 'Books'], ['results', 'Results'], ['report', 'Student report'], ['homework', 'Homework'], ['timetable', 'Timetable'], ['lowatt', 'Low attendance'], ['shop', 'Our Products'], ['mission', 'Mission Board'], ['pcheck', 'Paper Checking'], ['omr', 'OMR Check (free)'], ['admission', 'Admission'], ['notices', 'Notices'], ['backup', 'Backup'], ['year', 'Academic year'], ['wa', 'WhatsApp'], ['web', 'Website content'], ['teachers', 'Teachers'], ['sdata', 'Student details'], ['profile', 'Profile']]
      : p.role === 'teacher' ? [].concat(hasMat ? [['tests', 'Test Series'], ['videos', 'Recorded Videos'], ['material', 'Free Materials'], ['pyq', 'PYQ Question Papers'], ['books', 'Books']] : [], canRes ? [['report', 'Student report'], ['pcheck', 'Paper Checking'], ['omr', 'OMR Check (free)']] : [], hasMat ? [['homework', 'Homework']] : [], canAtt ? [['lowatt', 'Low attendance']] : [], (canAtt || hasMat) ? [['timetable', 'Timetable']] : [], state.teacher && (state.teacher.perms || []).includes('messages') ? [['notices', 'Notices']] : [], [['shop', 'Our Products']], [['profile', 'Profile']])
      : [['tests', 'Test Series'], ['videos', 'Recorded Videos'], ['material', 'Free Materials'], ['pyq', 'PYQ Question Papers'], ['books', 'Books'], ['results', 'Results'], ['progress', 'Progress report'], ['homework', 'Homework'], ['timetable', 'Timetable'], ['shop', 'Our Products'], ['mission', 'Mission Board'], ['pscore', 'Paper Score'], ['profile', 'Profile']].filter(([id]) => !(state.myStd === 'MSCIT' && ['results', 'mission', 'pscore'].includes(id)));
    const onMore = state.tab === 'more' || state.more.some(([id]) => id === state.tab);
    const nav = prim.map(([id, l]) => [id, l, state.tab === id]).concat([['more', 'More', onMore]]);
    const screens = { home: homeScreen, admission: admissionScreen, students: studentsScreen, attendance: p.role === 'student' ? myAttendanceScreen : attendanceScreen, fees: p.role === 'student' ? myFeesScreen : feesScreen, results: p.role === 'student' ? myResultsScreen : resultsScreen, profile: profileScreen, more: moreScreen, tests: p.role === 'student' ? myTestsScreen : testSeriesScreen, mission: p.role === 'student' ? myMissionScreen : missionBoardScreen, teachers: teachersScreen, sdata: studentDataScreen, notices: noticesScreen, web: webAdminScreen, shop: shopScreen, material: () => materialScreen({ title: 'Free Materials', cats: ['Notes', 'Free Materials', 'Test Series'] }), books: () => materialScreen({ title: 'Books', cats: ['Books'] }), pyq: pyqScreen, pcheck: paperCheckScreen, omr: omrScreen, report: studentReportScreen, homework: homeworkScreen, timetable: timetableScreen, lowatt: lowAttendanceScreen, backup: backupScreen, year: yearScreen, wa: waScreen, progress: myProgressScreen, videos: videosScreen, pscore: paperScoreScreen };
    shell((screens[state.tab] || homeScreen)(), nav);
  }

  async function boot() {
    if (!SB.signedIn) return loginScreen();
    try {
      const me = await SB.select('profiles?select=full_name,role,active,must_change_password');
      const p = me && me[0];
      if (!p) { SB.signOut(); return loginScreen('Your account was not found. Please contact Sanskruti Classes.'); }
      if (!p.active) { SB.signOut(); return loginScreen('This login is no longer active. Please contact Sanskruti Classes.'); }
      state.profile = p; state.tab = 'home';
      state.myStd = null;
      if (p.role === 'student') { try { const m = await SB.select('students?select=standard'); state.myStd = (m && m[0] && m[0].standard) || null; } catch (e) { state.myStd = null; } }
      if (p.role === 'teacher') { try { const t = await SB.select('teachers?select=perms,standards'); state.teacher = (t && t[0]) || null; } catch (e) { state.teacher = null; } }
      render();
    } catch (e) { SB.signOut(); loginScreen('Please login again.'); }
  }
  boot();
})();
