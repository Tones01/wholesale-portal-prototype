// Prototype helpers on every screen: the "Prototype screens" menu, Reset demo, the guided tour bar,
// and a friendly note for anything that isn't built in this demo (so no click ever does nothing).
(function () {
  var groups = [
    ['Start', [
      ['Start.html', 'Start here: how it works']]],
    ['Retailer portal', [
      ['Portal Login.html', 'Sign in'],
      ['Wholesale Landing v2.html', 'Home'],
      ['Flower Category.html', 'Shop: Flower'],
      ['Product Detail.html', 'Product detail'],
      ['Account.html', 'Account & stores']]],
    ['Back office', [
      ['Order Queue.html', 'Orders (from D365)'],
      ['Product Catalog.html', 'Catalogue (read only)'],
      ['Merchandising.html#collections', 'Collections'],
      ['Merchandising.html#tags', 'Tags'],
      ['Merchandising.html#sales', 'Sale prices'],
      ['Retail Accounts.html', 'Retail accounts']]]
  ];

  // ---------- Guided tour ----------
  var TOUR = [
    ['Wholesale Landing v2.html', 'Home', 'Untick a store under <b>Ordering for</b>, then type a case count on any product card. It goes straight into one shared cart.'],
    ['Flower Category.html', 'Flower', 'Open a product row to order every size for every store in one grid. Try a filter on the left.'],
    ['Product Detail.html?id=f1', 'Product', 'Prairie Haze is on a supplier-funded sale. Add a few cases, then open the <b>cart</b> (top right) and submit. You get one order per store.'],
    ['Order Queue.html', 'Orders', 'Your orders landed as D365 sales orders, marked <b>from your cart</b>. Clear the three items under <b>Needs attention</b>.'],
    ['Merchandising.html#sales', 'Sale prices', 'Change a sale, or switch to <b>Collections</b> and reorder the home page. Then click <b>View as buyer</b> to see it live.'],
    ['Product Catalog.html', 'Catalogue', 'Products come from the master catalogue and go live when received. Open <b>Cypress Hills OG</b> to see an incoming one.'],
    ['Portal Login.html', 'Sign in', 'A new retailer starts here. Click <b>Apply for a buyer account</b> and send a request.'],
    ['Retail Accounts.html#requests', 'Retail accounts', 'Your request is waiting. <b>Approve</b> it with pricing, terms and credit, then invite a buyer. That closes the loop.']
  ];
  var TKEY = 'of-tour';
  function tourStep() { try { var v = sessionStorage.getItem(TKEY); return v === null ? -1 : Number(v); } catch (e) { return -1; } }
  function setTour(i) { try { i < 0 ? sessionStorage.removeItem(TKEY) : sessionStorage.setItem(TKEY, String(i)); } catch (e) {} }
  window.ofStartTour = function () { setTour(0); location.href = TOUR[0][0]; };

  var path = decodeURIComponent(location.pathname);
  var isHere = function (h) {
    if (h === '/' || h === 'Wholesale Landing v2.html') return path === '/' || /\/(index|Wholesale Landing v2)(\.html)?$/.test(path);
    var n = h.replace(/^\//, '').split('#')[0];
    if (h.indexOf('#') > -1 && h.split('#')[1] !== (location.hash.slice(1) || 'collections')) return false;
    return path === '/' + n || path === '/' + n + '.html' || path.slice(-n.length - 1) === '/' + n;
  };
  var css = '#pnav{position:fixed;left:16px;bottom:16px;z-index:9999;font:500 13px/1.3 "Hanken Grotesk",system-ui,sans-serif}' +
    '#pnav>button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:#1F3A2E;color:#fff;box-shadow:0 6px 20px rgba(0,0,0,.18)}' +
    '#pnav .pn-dot{width:7px;height:7px;border-radius:50%;background:#D8A94A}' +
    '#pnav .pn-panel{position:absolute;left:0;bottom:calc(100% + 10px);width:240px;max-height:calc(100vh - 120px);overflow:auto;padding:10px;background:#fff;border:1px solid #E7E2D6;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.16);display:none}' +
    '#pnav.open .pn-panel{display:block}' +
    '#pnav h6{margin:8px 8px 4px;font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#7A7F7B}' +
    '#pnav a,#pnav .pn-act{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:7px 8px;border-radius:6px;color:#1F3A2E;text-decoration:none}' +
    '#pnav a:hover,#pnav .pn-act:hover{background:#F6F3EC;opacity:1}#pnav a.on{background:#F6F3EC;font-weight:600}' +
    '#pnav .pn-foot{margin-top:8px;padding-top:6px;border-top:1px solid #EFEBE2}' +
    '#pnav .pn-act.warn{color:#A3322A}' +
    '#pnav p{margin:6px 8px 2px;font-size:11.5px;color:#7A7F7B;line-height:1.4}' +
    '#of-note{position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:10000;max-width:calc(100vw - 24px);display:flex;align-items:center;gap:12px;padding:11px 14px 11px 16px;border-radius:12px;background:#0D211B;color:#F6F3EC;font:500 13.5px/1.4 "Hanken Grotesk",system-ui,sans-serif;box-shadow:0 12px 32px rgba(13,33,27,.3)}' +
    '#of-note a{color:#E8C27A;font-weight:600;text-decoration:none;white-space:nowrap}#of-note button{all:unset;cursor:pointer;opacity:.7;padding:0 2px;font-size:18px;line-height:1}' +
    '#of-tour{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:46;width:min(640px,calc(100vw - 420px));min-width:340px;background:#0D211B;color:#F6F3EC;border-radius:14px;padding:14px 16px;box-shadow:0 16px 40px rgba(13,33,27,.32);font:400 14px/1.45 "Hanken Grotesk",system-ui,sans-serif}' +
    '#of-tour .tt-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}' +
    '#of-tour .tt-eb{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#E8C27A}' +
    '#of-tour .tt-x{all:unset;cursor:pointer;font-size:12.5px;color:rgba(246,243,236,.7)}' +
    '#of-tour b{font-weight:600;color:#fff}' +
    '#of-tour .tt-row{display:flex;gap:8px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap}' +
    '#of-tour .tt-b{all:unset;cursor:pointer;padding:7px 13px;border-radius:8px;font-size:13.5px;font-weight:600;border:1px solid rgba(246,243,236,.3);color:#F6F3EC}' +
    '#of-tour .tt-b.pri{background:#E8C27A;border-color:#E8C27A;color:#0D211B}' +
    '#of-tour .tt-bar{height:3px;border-radius:3px;background:rgba(246,243,236,.15);margin-top:10px;overflow:hidden}#of-tour .tt-bar span{display:block;height:100%;background:#E8C27A}' +
    '#of-tour .tt-min{all:unset;cursor:pointer;font-size:12.5px;color:rgba(246,243,236,.7);margin-right:14px}' +
    '#of-tour.mini{width:auto;min-width:0;padding:9px 14px;cursor:pointer}#of-tour.mini .tt-body,#of-tour.mini .tt-row,#of-tour.mini .tt-bar,#of-tour.mini .tt-x,#of-tour.mini .tt-min{display:none}#of-tour.mini .tt-top{margin:0}' +
    '#of-tour .tt-open{display:none}#of-tour.mini .tt-open{display:inline;margin-left:8px;color:#F6F3EC;font-size:12.5px}' +
    '@media (max-width:1100px){#of-tour{width:auto;min-width:0;left:12px;right:12px;transform:none;bottom:78px}#of-tour.mini{left:50%;right:auto;transform:translateX(-50%)}}' +
    '@media (max-width:760px){#of-tour{font-size:13px;padding:11px 13px}#of-tour .tt-b{padding:6px 11px;font-size:13px}}' +
    'body.of-chat-open #of-tour{display:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- Menu ----------
  var wrap = document.createElement('div'); wrap.id = 'pnav';
  var html = '<div class="pn-panel" role="menu">';
  groups.forEach(function (g) {
    html += '<h6>' + g[0] + '</h6>';
    g[1].forEach(function (l) { html += '<a href="' + encodeURI(l[0]) + '"' + (isHere(l[0]) ? ' class="on"' : '') + '>' + l[1] + '</a>'; });
  });
  html += '<div class="pn-foot"><button type="button" class="pn-act" data-act="tour">Take the guided tour</button><button type="button" class="pn-act warn" data-act="reset">Reset demo data</button>' +
    '<p>Interactive prototype · sample data saved in this browser only</p></div></div><button type="button" aria-expanded="false"><span class="pn-dot"></span>Prototype screens</button>';
  wrap.innerHTML = html;
  document.body.appendChild(wrap);
  var btn = wrap.querySelector(':scope > button');
  btn.addEventListener('click', function () { var o = wrap.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  document.addEventListener('mousedown', function (e) { if (!wrap.contains(e.target)) wrap.classList.remove('open'); });
  wrap.querySelector('[data-act="tour"]').addEventListener('click', function () { window.ofStartTour(); });
  var resetBtn = wrap.querySelector('[data-act="reset"]'), armed = null;
  resetBtn.addEventListener('click', function () {
    if (!armed) { resetBtn.textContent = 'Tap again to reset everything'; armed = setTimeout(function () { armed = null; resetBtn.textContent = 'Reset demo data'; }, 3500); return; }
    try {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf('of-') === 0 && k !== 'of-age-19') localStorage.removeItem(k); });
      sessionStorage.removeItem(TKEY); sessionStorage.removeItem('of-tour-min');
    } catch (e) {}
    location.reload();
  });

  // ---------- "Not in this demo" note ----------
  var NOTES = {
    category: ['Only the Flower category is stocked in this demo.', ['Flower Category.html', 'Browse Flower']],
    producer: ['This producer has no Flower products in the demo.', ['Flower Category.html', 'See Flower producers']],
    pdf: ['PDF downloads aren’t part of this demo.', null],
    password: ['Any email and password signs you in to this demo.', null],
    other: ['That part isn’t built in this demo.', ['Start.html', 'What is built']]
  };
  var noteT = null;
  function note(kind) {
    var n = NOTES[kind] || NOTES.other, el = document.getElementById('of-note');
    if (!el) { el = document.createElement('div'); el.id = 'of-note'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = '<span>' + n[0] + '</span>' + (n[1] ? '<a href="' + encodeURI(n[1][0]) + '">' + n[1][1] + ' →</a>' : '') + '<button type="button" aria-label="Dismiss">×</button>';
    el.querySelector('button').onclick = function () { el.remove(); };
    clearTimeout(noteT); noteT = setTimeout(function () { el && el.remove(); }, 4200);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var kind = a.getAttribute('data-demo'), h = a.getAttribute('href');
    if (!kind && h !== '#') return;
    if (e.defaultPrevented && !kind) return; // the page handled it (menus, chat, forms)
    e.preventDefault(); note(kind || 'other');
  });

  // ---------- Tour bar ----------
  var i = tourStep();
  if (i >= 0 && i < TOUR.length) {
    var s = TOUR[i], last = i === TOUR.length - 1;
    var bar = document.createElement('div'); bar.id = 'of-tour'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Guided tour');
    bar.innerHTML = '<div class="tt-top"><span class="tt-eb">Tour · ' + (i + 1) + ' of ' + TOUR.length + ' · ' + s[1] + '<span class="tt-open">Show ▴</span></span><span><button type="button" class="tt-min" data-t="min">Hide</button><button type="button" class="tt-x" data-t="end">End tour ×</button></span></div>' +
      '<div class="tt-body">' + s[2] + '</div>' +
      '<div class="tt-row">' + (isHere(s[0].split('?')[0]) ? '' : '<button type="button" class="tt-b" data-t="here">Take me to ' + s[1] + '</button>') +
      (i > 0 ? '<button type="button" class="tt-b" data-t="back">Back</button>' : '') +
      '<button type="button" class="tt-b pri" data-t="next">' + (last ? 'Finish' : 'Next: ' + TOUR[i + 1][1] + ' →') + '</button></div>' +
      '<div class="tt-bar"><span style="width:' + Math.round((i + 1) / TOUR.length * 100) + '%"></span></div>';
    var MKEY = 'of-tour-min';
    try { if (sessionStorage.getItem(MKEY) === '1') bar.classList.add('mini'); } catch (e) {}
    document.body.appendChild(bar);
    bar.addEventListener('click', function (e) {
      if (bar.classList.contains('mini')) { bar.classList.remove('mini'); try { sessionStorage.removeItem(MKEY); } catch (x) {} return; }
      var t = e.target.getAttribute('data-t'); if (!t) return;
      if (t === 'min') { bar.classList.add('mini'); try { sessionStorage.setItem(MKEY, '1'); } catch (x) {} return; }
      if (t === 'end') { setTour(-1); bar.remove(); return; }
      if (t === 'here') { location.href = s[0]; return; }
      if (t === 'back') { setTour(i - 1); location.href = TOUR[i - 1][0]; return; }
      if (t === 'next') { if (last) { setTour(-1); location.href = 'Start.html#done'; } else { setTour(i + 1); location.href = TOUR[i + 1][0]; } }
    });
  }
})();
