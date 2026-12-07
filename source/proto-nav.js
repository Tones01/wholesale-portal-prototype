// Prototype helpers on every screen: the "Prototype screens" menu, Reset demo, the guided tour bar,
// and a friendly note for anything that isn't built in this demo (so no click ever does nothing).
(function () {
  var groups = [
    ['Start', [
      ['Start.html', 'Start here: how it works']]],
    ['Buyer side', [
      ['Portal Login.html', 'Sign in'],
      ['Wholesale Landing v2.html', 'Home'],
      ['Flower Category.html', 'Shop: Flower'],
      ['Product Detail.html', 'Product detail'],
      ['Wholesale Landing v2.html#sheet', 'Order from a spreadsheet'],
      ['Account.html', 'Account & stores']]],
    ['Team side (back office)', [
      ['Order Queue.html', 'Orders (from D365)'],
      ['Product Catalog.html', 'Catalogue (read only)'],
      ['Merchandising.html#collections', 'Collections'],
      ['Merchandising.html#tags', 'Tags'],
      ['Merchandising.html#sales', 'Sale prices'],
      ['Retail Accounts.html', 'Retail accounts']]]
  ];

  // ---------- Guided tours: buyer side, team side, or the whole loop ----------
  var S = {
    login: ['Portal Login.html', 'Sign in', 'A retail store\u2019s buyer signs in here. Any email and password works. Brand-new retailers use <b>Apply for a buyer account</b>.'],
    home: ['Wholesale Landing v2.html', 'Home', 'Untick a store under <b>Ordering for</b>, then type a case count on any product card. It goes straight into one shared cart. Your regulars and favourites sit just below.'],
    flower: ['Flower Category.html', 'Flower', 'Open a product row to order every size for every store in one grid. Tap the <b>heart</b> to save a favourite; it shows on the home page and in your account.'],
    sheet: ['Wholesale Landing v2.html', 'Spreadsheet', 'Chain buyers plan in Excel, so they can order that way too. Click <b>Spreadsheet</b> at the top (the grid icon on a phone), then <b>Or try a filled-in example</b>. The portal checks stock and prices, then adds the lines to the same cart.'],
    product: ['Product Detail.html?id=f1', 'Product', 'Prairie Haze is on a supplier-funded sale. Add a few cases, then open the <b>cart</b> (top right) and submit. You get one order per store.'],
    account: ['Account.html', 'Account', 'Balances, invoices and deliveries for each store, or all stores rolled up. Questions? <b>Message your rep</b> sits bottom right on every buyer page.'],
    orders: ['Order Queue.html', 'Orders', 'Every portal order lands as a D365 sales order, one per store. Clear the three items under <b>Needs attention</b>.'],
    catalogue: ['Product Catalog.html', 'Catalogue', 'Products come from the master catalogue and go live when received. Open <b>Cypress Hills OG</b> to see an incoming one.'],
    collections: ['Merchandising.html#collections', 'Collections', 'Reorder the home page collections with the arrows, or open one to change its rules. Then click <b>View as buyer</b>.'],
    sales: ['Merchandising.html#sales', 'Sale prices', 'Change a sale\u2019s percent or dates. The sale badge and price update everywhere buyers look.'],
    apply: ['Portal Login.html', 'Sign in', 'A new retailer starts here. Click <b>Apply for a buyer account</b> and send a request.'],
    approve: ['Retail Accounts.html#requests', 'Retail accounts', 'Retailer requests wait here. <b>Approve</b> one with pricing, terms and credit, then invite a buyer.']
  };
  var TOURS = {
    buyer: { name: 'Buyer tour', steps: [S.login, S.home, S.flower, S.product, S.sheet, S.account] },
    team: { name: 'Team tour', steps: [S.orders, S.catalogue, S.collections, S.sales, S.approve] },
    full: { name: 'Full tour', steps: [S.home, S.flower, S.product, S.sheet, S.orders, S.sales, S.catalogue, S.apply, S.approve] }
  };
  // Same page with only a different #hash doesn't reload on its own, so force it (the tour bar needs a fresh page).
  function go(url) {
    var u = new URL(url, location.href);
    if (u.pathname === location.pathname && u.search === location.search) { location.href = u.href; location.reload(); }
    else location.href = u.href;
  }
  var TKEY = 'of-tour';
  function tourState() { try { var v = (sessionStorage.getItem(TKEY) || '').split(':'); return TOURS[v[0]] ? { id: v[0], i: Number(v[1]) || 0 } : null; } catch (e) { return null; } }
  function setTour(id, i) { try { id ? sessionStorage.setItem(TKEY, id + ':' + i) : sessionStorage.removeItem(TKEY); } catch (e) {} }
  window.ofStartTour = function (id) { id = TOURS[id] ? id : 'full'; setTour(id, 0); go(TOURS[id].steps[0][0]); };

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
  html += '<div class="pn-foot"><button type="button" class="pn-act" data-act="tour-buyer">Buyer tour</button><button type="button" class="pn-act" data-act="tour-team">Team tour</button><button type="button" class="pn-act warn" data-act="reset">Reset demo data</button>' +
    '<p>Interactive prototype · sample data saved in this browser only</p></div></div><button type="button" aria-expanded="false"><span class="pn-dot"></span>Prototype screens</button>';
  wrap.innerHTML = html;
  document.body.appendChild(wrap);
  var btn = wrap.querySelector(':scope > button');
  btn.addEventListener('click', function () { var o = wrap.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  document.addEventListener('mousedown', function (e) { if (!wrap.contains(e.target)) wrap.classList.remove('open'); });
  wrap.querySelector('[data-act="tour-buyer"]').addEventListener('click', function () { window.ofStartTour('buyer'); });
  wrap.querySelector('[data-act="tour-team"]').addEventListener('click', function () { window.ofStartTour('team'); });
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
  var ts = tourState();
  if (ts && ts.i >= 0 && ts.i < TOURS[ts.id].steps.length) {
    var T = TOURS[ts.id], i = ts.i, s = T.steps[i], n = T.steps.length, last = i === n - 1;
    var bar = document.createElement('div'); bar.id = 'of-tour'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', T.name);
    bar.innerHTML = '<div class="tt-top"><span class="tt-eb">' + T.name + ' \u00b7 ' + (i + 1) + ' of ' + n + ' \u00b7 ' + s[1] + '<span class="tt-open">Show \u25b4</span></span><span><button type="button" class="tt-min" data-t="min">Hide</button><button type="button" class="tt-x" data-t="end">End tour \u00d7</button></span></div>' +
      '<div class="tt-body">' + s[2] + '</div>' +
      '<div class="tt-row">' + (isHere(s[0].split('?')[0]) ? '' : '<button type="button" class="tt-b" data-t="here">Take me to ' + s[1] + '</button>') +
      (i > 0 ? '<button type="button" class="tt-b" data-t="back">Back</button>' : '') +
      '<button type="button" class="tt-b pri" data-t="next">' + (last ? 'Finish' : 'Next: ' + T.steps[i + 1][1] + ' \u2192') + '</button></div>' +
      '<div class="tt-bar"><span style="width:' + Math.round((i + 1) / n * 100) + '%"></span></div>';
    var MKEY = 'of-tour-min';
    try { if (sessionStorage.getItem(MKEY) === '1') bar.classList.add('mini'); } catch (e) {}
    document.body.appendChild(bar);
    bar.addEventListener('click', function (e) {
      if (bar.classList.contains('mini')) { bar.classList.remove('mini'); try { sessionStorage.removeItem(MKEY); } catch (x) {} return; }
      var t = e.target.getAttribute('data-t'); if (!t) return;
      if (t === 'min') { bar.classList.add('mini'); try { sessionStorage.setItem(MKEY, '1'); } catch (x) {} return; }
      if (t === 'end') { setTour(null); bar.remove(); return; }
      if (t === 'here') { go(s[0]); return; }
      if (t === 'back') { setTour(ts.id, i - 1); go(T.steps[i - 1][0]); return; }
      if (t === 'next') { if (last) { setTour(null); go('Start.html#done-' + ts.id); } else { setTour(ts.id, i + 1); go(T.steps[i + 1][0]); } }
    });
  }
})();
