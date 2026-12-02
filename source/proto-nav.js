(function () {
  var groups = [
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
  var path = decodeURIComponent(location.pathname);
  var isHere = function (h) {
    if (h === '/' || h === 'Wholesale Landing v2.html') return path === '/' || /\/(index|Wholesale Landing v2)(\.html)?$/.test(path);
    var n = h.replace(/^\//, '').split('#')[0];
    if (h.indexOf('#') > -1 && h.split('#')[1] !== (location.hash.slice(1) || 'collections')) return false;
    return path === '/' + n || path === '/' + n + '.html' || path.slice(-n.length - 1) === '/' + n;
  };
  var css = '#pnav{position:fixed;left:16px;bottom:16px;z-index:9999;font:500 13px/1.3 "Hanken Grotesk",system-ui,sans-serif}' +
    '#pnav button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:#1F3A2E;color:#fff;box-shadow:0 6px 20px rgba(0,0,0,.18)}' +
    '#pnav .pn-dot{width:7px;height:7px;border-radius:50%;background:#D8A94A}' +
    '#pnav .pn-panel{position:absolute;left:0;bottom:calc(100% + 10px);width:230px;padding:10px;background:#fff;border:1px solid #E7E2D6;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.16);display:none}' +
    '#pnav.open .pn-panel{display:block}' +
    '#pnav h6{margin:8px 8px 4px;font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#7A7F7B}' +
    '#pnav a{display:block;padding:7px 8px;border-radius:6px;color:#1F3A2E;text-decoration:none}' +
    '#pnav a:hover{background:#F6F3EC;opacity:1}#pnav a.on{background:#F6F3EC;font-weight:600}' +
    '#pnav p{margin:8px 8px 2px;font-size:11.5px;color:#7A7F7B;line-height:1.4}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var wrap = document.createElement('div'); wrap.id = 'pnav';
  var html = '<div class="pn-panel" role="menu">';
  groups.forEach(function (g) {
    html += '<h6>' + g[0] + '</h6>';
    g[1].forEach(function (l) {
      html += '<a href="' + encodeURI(l[0]) + '"' + (isHere(l[0]) ? ' class="on"' : '') + '>' + l[1] + '</a>';
    });
  });
  html += '<p>Interactive prototype · sample data</p></div><button type="button" aria-expanded="false"><span class="pn-dot"></span>Prototype screens</button>';
  wrap.innerHTML = html;
  document.body.appendChild(wrap);
  var btn = wrap.querySelector('button');
  btn.addEventListener('click', function () { var o = wrap.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  document.addEventListener('mousedown', function (e) { if (!wrap.contains(e.target)) wrap.classList.remove('open'); });
})();
