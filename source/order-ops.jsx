// Open Fields — Back office · Order Queue (staff-facing ops tool)
// Hi-fi Open Fields system: Forest/Ivory/Ochre, Hanken Grotesk, DS components.
// Two connected views: Order Queue (list) + Order Detail (drawer / full page).
// Clarity, density, speed. Retailers submit orders → staff key them into D365 → mark done.

const { useState, useMemo, useCallback } = React;
const OF = window.OpenFieldsDesignSystem_f61653;
const { Button, Badge, Icon, Input } = OF;

/* ----------------------------- Lucide UI icons ----------------------------- */
const ICONS = {
  search:  '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x:       '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  download:'<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  copy:    '<rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check:   '<path d="M20 6 9 17l-5-5"/>',
  arrowR:  '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowL:  '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  chevR:   '<path d="m9 18 6-6-6-6"/>',
  refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  funnel:  '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  clock:   '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  box:     '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  building:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/>',
  external:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  user:    '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  bell:    '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  hash:    '<path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="M16 3l-2 18"/>',
};
function Ic({ name, size = 18, stroke = 1.75, style }) {
  const d = ICONS[name];
  if (!d) return null;
  return React.createElement('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round',
    style: { display: 'block', flex: 'none', ...style },
    dangerouslySetInnerHTML: { __html: d },
  });
}

/* ----------------------------- Status pipeline ----------------------------- */
const FLOW = ['Submitted', 'Claimed', 'Entered', 'Confirmed'];
const STATUS = {
  Submitted: { tone: 'ochre',    note: 'Needs a rep to claim' },
  Claimed:   { tone: 'dusty',    note: 'A rep is on it' },
  Entered:   { tone: 'sage',     note: 'Keyed into D365' },
  Confirmed: { tone: 'positive', note: 'Complete' },
};
const NEXT_LABEL = { Submitted: 'Claim order', Claimed: 'Mark as entered', Entered: 'Confirm order' };

function StatusBadge({ status, style }) {
  return React.createElement(Badge, { tone: STATUS[status].tone, variant: 'soft', dot: true, style }, status);
}

/* ----------------------------- Helpers & data ----------------------------- */
function money(n, dec = 2) {
  return '$' + Number(n).toLocaleString('en-CA', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }

// Line-item catalog — independent prairie producers.
const POOL = [
  { sku: 'OF-FL-1042', name: 'North 40 Farms — Prairie Haze 3.5g',        cs: '24 / case', price: 16.00 },
  { sku: 'OF-PR-2210', name: 'Coulee Craft — Riverbend Kush PR 5×0.5g',    cs: '30 / case', price: 15.00 },
  { sku: 'OF-CN-3355', name: 'Wheatland Extracts — Live Rosin 1g',         cs: '20 / case', price: 26.00 },
  { sku: 'OF-WL-4180', name: 'Borealis — Calm CBN Softgels 20:1',          cs: '12 / case', price: 27.00 },
  { sku: 'OF-ED-5090', name: 'Great Plains — Saskatoon Berry Gummies',     cs: '40 / case', price: 16.00 },
  { sku: 'OF-FL-1180', name: 'Riverbend Farms — Northern Lights 7g',       cs: '20 / case', price: 15.00 },
  { sku: 'OF-VP-6120', name: 'Sunfield Vapor — Lemon Coulee Live Pod 1g',    cs: '20 / case', price: 28.00 },
  { sku: 'OF-CN-3390', name: 'Wheatland Extracts — Badlands Diamonds 1g',  cs: '16 / case', price: 37.00 },
  { sku: 'OF-BV-7240', name: 'Coulee Craft — Prairie Sparkling 355ml',     cs: '24 / case', price: 12.00 },
  { sku: 'OF-ED-5120', name: 'Great Plains — Wild Mint Chews 10ct',        cs: '40 / case', price: 14.00 },
];
function buildLines(pairs) {
  return pairs.map(([i, qty]) => {
    const p = POOL[i];
    return { sku: p.sku, name: p.name, cs: p.cs, qty, price: p.price, total: +(qty * p.price).toFixed(2) };
  });
}

// Orders — newest first. lines = [poolIndex, qtyEaches].
const RAW = [
  { id: 'OF-24831', store: 'Prairie Rose Cannabis', city: 'Saskatoon, SK',       banner: 'Prairie Rose Group',      crsa: 'CRSA-SK-22041', ts: 'Jun 12, 2026 · 2:41 PM', date: '2026-06-12', status: 'Submitted', d365: '', lines: [[0,48],[2,20],[4,40],[6,20]] },
  { id: 'OF-24830', store: 'Riverside Cannabis Co.', city: 'Winnipeg, MB',        banner: 'Northern Cannabis Co.',   crsa: 'CRSA-MB-30188', ts: 'Jun 12, 2026 · 1:58 PM', date: '2026-06-12', status: 'Submitted', d365: '', lines: [[1,60],[5,40],[8,24]] },
  { id: 'OF-24829', store: 'High Plains Dispensary', city: 'Regina, SK',          banner: null,                      crsa: 'CRSA-SK-22103', ts: 'Jun 12, 2026 · 12:20 PM', date: '2026-06-12', status: 'Submitted', d365: '', lines: [[3,24],[9,40],[4,80]] },
  { id: 'OF-24828', store: 'Wheat City Cannabis', city: 'Brandon, MB',           banner: 'Great White North Retail',crsa: 'CRSA-MB-30044', ts: 'Jun 12, 2026 · 11:05 AM', date: '2026-06-12', status: 'Submitted', d365: '', lines: [[7,16],[2,40]] },
  { id: 'OF-24827', store: 'Coulee Cannabis', city: 'Swift Current, SK',         banner: null,                      crsa: 'CRSA-SK-22077', ts: 'Jun 12, 2026 · 10:42 AM', date: '2026-06-12', status: 'Submitted', d365: '', lines: [[0,24],[5,20],[6,20],[8,48],[4,40]] },
  { id: 'OF-24826', store: 'Northern Lights Retail', city: 'Prince Albert, SK',  banner: 'Prairie Rose Group',      crsa: 'CRSA-SK-22165', ts: 'Jun 12, 2026 · 9:30 AM',  date: '2026-06-12', status: 'Submitted', d365: '', lines: [[6,40],[2,40],[7,32]] },
  { id: 'OF-24825', store: 'Steinbach Cannabis', city: 'Steinbach, MB',          banner: null,                      crsa: 'CRSA-MB-30211', ts: 'Jun 12, 2026 · 8:55 AM',  date: '2026-06-12', status: 'Submitted', d365: '', lines: [[9,80],[4,40]] },
  { id: 'OF-24824', store: 'Yorkton Green Room', city: 'Yorkton, SK',            banner: 'Northern Cannabis Co.',   crsa: 'CRSA-SK-22139', ts: 'Jun 11, 2026 · 6:12 PM',  date: '2026-06-11', status: 'Submitted', d365: '', lines: [[0,24],[1,30],[3,24]] },
  { id: 'OF-24823', store: 'Moose Jaw Cannabis Co.', city: 'Moose Jaw, SK',      banner: null,                      crsa: 'CRSA-SK-22090', ts: 'Jun 11, 2026 · 4:47 PM',  date: '2026-06-11', status: 'Claimed', d365: '', lines: [[2,60],[7,32],[6,40]] },
  { id: 'OF-24822', store: 'Portage Cannabis', city: 'Portage la Prairie, MB',   banner: 'Great White North Retail',crsa: 'CRSA-MB-30099', ts: 'Jun 11, 2026 · 3:20 PM',  date: '2026-06-11', status: 'Claimed', d365: '', lines: [[4,120],[9,40],[0,24]] },
  { id: 'OF-24821', store: 'Battleford Buds', city: 'North Battleford, SK',      banner: null,                      crsa: 'CRSA-SK-22058', ts: 'Jun 11, 2026 · 1:05 PM',  date: '2026-06-11', status: 'Claimed', d365: '', lines: [[5,40],[8,48]] },
  { id: 'OF-24820', store: 'Estevan Cannabis', city: 'Estevan, SK',              banner: 'Prairie Rose Group',      crsa: 'CRSA-SK-22201', ts: 'Jun 11, 2026 · 11:40 AM', date: '2026-06-11', status: 'Entered', d365: 'SO-118442', lines: [[0,48],[6,40],[2,20]] },
  { id: 'OF-24819', store: 'Weyburn Wellness', city: 'Weyburn, SK',              banner: null,                      crsa: 'CRSA-SK-22112', ts: 'Jun 11, 2026 · 10:15 AM', date: '2026-06-11', status: 'Entered', d365: 'SO-118439', lines: [[3,36],[4,40],[9,40]] },
  { id: 'OF-24818', store: 'Melfort Cannabis', city: 'Melfort, SK',              banner: 'Northern Cannabis Co.',   crsa: 'CRSA-SK-22174', ts: 'Jun 10, 2026 · 5:02 PM',  date: '2026-06-10', status: 'Confirmed', d365: 'SO-118401', lines: [[1,30],[7,16]] },
  { id: 'OF-24817', store: 'Selkirk Cannabis', city: 'Selkirk, MB',              banner: null,                      crsa: 'CRSA-MB-30150', ts: 'Jun 10, 2026 · 2:38 PM',  date: '2026-06-10', status: 'Confirmed', d365: 'SO-118388', lines: [[2,40],[8,24],[5,20]] },
  { id: 'OF-24816', store: 'Prairie Rose Cannabis', city: 'Regina South, SK',    banner: 'Prairie Rose Group',      crsa: 'CRSA-SK-22042', ts: 'Jun 10, 2026 · 9:11 AM',  date: '2026-06-10', status: 'Confirmed', d365: 'SO-118360', lines: [[0,24],[4,40],[6,20],[9,40]] },
];
// Orders a buyer submitted from the retailer side of this prototype (saved in this browser).
const LIVE = (() => {
  let list = []; try { list = JSON.parse(localStorage.getItem('of-orders-v1') || '[]'); } catch (e) {}
  return list.map(o => {
    const d = new Date(o.at);
    const ts = d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' }) + ' \u00b7 ' + d.toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' });
    const lineItems = o.lines.map(l => ({ sku: l.sku || '', name: l.brand + ' \u2014 ' + l.name, cs: 'per case', qty: l.qty, price: l.casePrice, total: +(l.qty * l.casePrice).toFixed(2) }));
    return { id: o.id, store: 'Prairie Rose Cannabis \u00b7 ' + o.storeName, city: o.city + ', SK', banner: 'Prairie Rose Group', crsa: 'CRSA-SK-22041', ts, date: d.toISOString().slice(0, 10), status: 'Submitted', d365: '', lineItems, nLines: lineItems.length, total: +lineItems.reduce((s, l) => s + l.total, 0).toFixed(2), live: true };
  });
})();
const SEED = [...LIVE, ...RAW.map(o => {
  const lines = buildLines(o.lines);
  return { ...o, lineItems: lines, nLines: lines.length, total: +lines.reduce((s, l) => s + l.total, 0).toFixed(2) };
})];

/* ----------------------------- CSV download ----------------------------- */
function downloadCSV(order) {
  const rows = [['SKU', 'Product name', 'Case size', 'Quantity (eaches)', 'Price per each', 'Line total']];
  order.lineItems.forEach(l => rows.push([l.sku, l.name, l.cs, String(l.qty), l.price.toFixed(2), l.total.toFixed(2)]));
  rows.push([]);
  rows.push(['', '', '', '', 'Order total', order.total.toFixed(2)]);
  const csv = rows.map(r => r.map(c => /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c).join(',')).join('\n');
  const name = `order_${order.id}_${slug(order.store)}_${order.date}.csv`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

/* ================================ Header ================================ */
function TopBar() {
  return React.createElement('div', { style: { background: 'var(--forest)', color: 'var(--ivory-70)' } },
    React.createElement('div', { className: 'bo-top', style: { maxWidth: 1320, margin: '0 auto', padding: '0 32px', height: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 } },
      React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 8, letterSpacing: '0.02em', whiteSpace: 'nowrap' } },
        React.createElement('span', { style: { width: 6, height: 6, borderRadius: '50%', background: 'var(--status-positive)' } }),
        'Back office · Order intake desk'),
      React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap' } },
        React.createElement('span', null, 'ERP: Microsoft D365 · connected'),
        React.createElement('span', { style: { color: 'var(--border-on-dark)' } }, '|'),
        React.createElement('span', null, 'Western Canada · SK / MB')),
    ),
  );
}

function Header() {
  return React.createElement('header', { style: { position: 'sticky', top: 0, zIndex: 30, background: 'rgba(255,255,255,0.86)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid var(--ivory-300)' } },
    React.createElement('div', { className: 'bo-hdr', style: { maxWidth: 1320, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', gap: 20 } },
      React.createElement('a', { href: 'Order Queue.html', 'aria-label': 'Back office home', style: { display: 'inline-flex' } }, React.createElement(OF.Logo, { variant: 'primary', height: 24 })),
      React.createElement('span', { style: { width: 1, height: 26, background: 'var(--ivory-300)' } }),
      React.createElement('nav', { 'aria-label': 'Back office', style: { display: 'flex', gap: 4 } },
        [['Order Queue.html', 'Orders', true], ['Product Catalog.html', 'Catalogue', false]].map(([href, label, on]) => React.createElement('a', { key: label, href, 'aria-current': on ? 'page' : undefined, style: { height: 36, padding: '0 14px', display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--radius-md)', fontSize: 14.5, fontWeight: on ? 600 : 500, color: 'var(--forest)', background: on ? 'var(--ivory-200)' : 'transparent' } }, label)),
        [['Merchandising.html#collections', 'Collections'], ['Merchandising.html#tags', 'Tags'], ['Merchandising.html#sales', 'Sale prices']].map(([href, label]) => React.createElement('a', { key: label, href, style: { height: 36, padding: '0 13px', display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--radius-md)', fontSize: 14.5, fontWeight: 500, color: 'var(--forest)', whiteSpace: 'nowrap' } }, label)),
        React.createElement('span', { title: 'Not built in this prototype', style: { height: 36, padding: '0 12px', display: 'inline-flex', alignItems: 'center', fontSize: 14, color: 'var(--text-caption)', cursor: 'default', whiteSpace: 'nowrap' } }, 'Retail accounts')),
      React.createElement('span', { style: { flex: 1 } }),
      React.createElement('a', { href: 'Wholesale Landing v2.html', style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 600, color: 'var(--forest)', whiteSpace: 'nowrap' } }, 'View as buyer \u2192'),
      React.createElement('button', { title: 'Notifications', style: iconBtn }, React.createElement(Ic, { name: 'bell', size: 18 })),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 9, paddingLeft: 6 } },
        React.createElement('div', { style: { width: 32, height: 32, borderRadius: '50%', background: 'var(--sage-200)', color: 'var(--forest)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 13 } }, 'PN'),
        React.createElement('div', { style: { lineHeight: 1.2 } },
          React.createElement('div', { style: { fontSize: 13, fontWeight: 600, color: 'var(--forest)' } }, 'Priya N.'),
          React.createElement('div', { style: { fontSize: 11, color: 'var(--text-caption)' } }, 'Order desk')),
      ),
    ),
  );
}
const iconBtn = { width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)', background: 'var(--white)', color: 'var(--forest)', cursor: 'pointer' };

/* ============================== Stat strip ============================== */
function StatStrip({ counts, filter, setFilter }) {
  const toneVar = { Submitted: 'var(--ochre)', Claimed: 'var(--dusty-blue)', Entered: 'var(--sage)', Confirmed: 'var(--status-positive)' };
  return React.createElement('div', { className: 'bo-stats', style: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 } },
    FLOW.map(st => {
      const active = filter === st;
      return React.createElement('button', {
        key: st, onClick: () => setFilter(st),
        style: {
          textAlign: 'left', cursor: 'pointer', padding: '18px 20px', borderRadius: 'var(--radius-lg)',
          background: 'var(--white)', position: 'relative', overflow: 'hidden',
          border: active ? '1.5px solid var(--forest)' : '1px solid var(--ivory-300)',
          boxShadow: active ? 'var(--shadow-sm)' : 'none', transition: 'border-color 160ms, box-shadow 160ms',
        },
      },
        React.createElement('span', { style: { position: 'absolute', top: 0, left: 0, bottom: 0, width: 4, background: toneVar[st] } }),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 } },
          React.createElement('span', { style: { width: 8, height: 8, borderRadius: '50%', background: toneVar[st] } }),
          React.createElement('span', { style: { fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, st)),
        React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: 8 } },
          React.createElement('span', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 40, lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, counts[st] || 0),
          React.createElement('span', { style: { fontSize: 13, color: 'var(--text-caption)' } }, counts[st] === 1 ? 'order' : 'orders')),
        React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', marginTop: 6 } }, STATUS[st].note),
      );
    }),
  );
}

/* =============================== Toolbar =============================== */
function SegTabs({ filter, setFilter, counts, total }) {
  const items = [{ k: 'All', n: total }].concat(FLOW.map(s => ({ k: s, n: counts[s] || 0 })));
  return React.createElement('div', { className: 'bo-seg', style: { display: 'inline-flex', background: 'var(--ivory-200)', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)', padding: 3, gap: 2 } },
    items.map(it => {
      const active = filter === it.k;
      return React.createElement('button', {
        key: it.k, onClick: () => setFilter(it.k),
        style: {
          display: 'inline-flex', alignItems: 'center', gap: 7, height: 34, padding: '0 14px',
          border: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
          fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 13.5,
          background: active ? 'var(--white)' : 'transparent',
          color: active ? 'var(--forest)' : 'var(--text-muted)',
          boxShadow: active ? 'var(--shadow-sm)' : 'none', transition: 'background 140ms, color 140ms',
        },
      }, it.k,
        React.createElement('span', { style: { fontSize: 11.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: active ? 'var(--text-muted)' : 'var(--text-caption)' } }, it.n));
    }),
  );
}

/* ============================== Queue table ============================== */
const COLS = '116px 1.5fr 1.15fr 66px 116px 176px 132px 44px';
function HeadCell({ children, right }) {
  return React.createElement('div', { style: { fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-caption)', textAlign: right ? 'right' : 'left' } }, children);
}

function QueueTable({ orders, onOpen, dense }) {
  const pad = dense ? '11px 20px' : '17px 20px';
  return React.createElement('div', { className: 'bo-table', style: { background: 'var(--white)', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' } },
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: COLS, gap: 16, padding: '13px 20px', borderBottom: '1px solid var(--ivory-300)', background: 'var(--ivory-200)' } },
      React.createElement(HeadCell, null, 'Order #'),
      React.createElement(HeadCell, null, 'Store'),
      React.createElement(HeadCell, null, 'Banner'),
      React.createElement(HeadCell, { right: true }, 'Lines'),
      React.createElement(HeadCell, { right: true }, 'Total'),
      React.createElement(HeadCell, null, 'Submitted'),
      React.createElement(HeadCell, null, 'Status'),
      React.createElement(HeadCell, null, ''),
    ),
    orders.length === 0 && React.createElement('div', { style: { padding: '56px 20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 } }, 'No orders match this filter.'),
    orders.map((o, i) => React.createElement(Row, { key: o.id, o, onOpen, pad, last: i === orders.length - 1 })),
  );
}

function Row({ o, onOpen, pad, last }) {
  const [hover, setHover] = useState(false);
  return React.createElement('div', {
    onClick: () => onOpen(o.id),
    onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: {
      display: 'grid', gridTemplateColumns: COLS, gap: 16, padding: pad, alignItems: 'center',
      borderBottom: last ? 'none' : '1px solid var(--ivory-200)', cursor: 'pointer',
      background: hover ? 'var(--ivory-200)' : 'var(--white)', transition: 'background 120ms',
    },
  },
    React.createElement('span', { style: { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 13.5, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, o.id),
    React.createElement('div', { style: { minWidth: 0 } },
      React.createElement('div', { style: { fontSize: 14, fontWeight: 500, color: 'var(--forest)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, o.store),
      React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, o.city)),
    React.createElement('span', { style: { fontSize: 13, color: o.banner ? 'var(--text-body)' : 'var(--text-caption)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, o.banner || 'Independent'),
    React.createElement('span', { style: { textAlign: 'right', fontSize: 14, color: 'var(--text-body)', fontVariantNumeric: 'tabular-nums' } }, o.nLines),
    React.createElement('span', { style: { textAlign: 'right', fontSize: 14, fontWeight: 500, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(o.total)),
    React.createElement('span', { style: { fontSize: 12.5, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' } }, o.ts),
    React.createElement(StatusBadge, { status: o.status }),
    React.createElement('button', {
      title: 'Download CSV', onClick: (e) => { e.stopPropagation(); downloadCSV(o); },
      style: { width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)', background: 'var(--white)', color: 'var(--forest)', cursor: 'pointer' },
      onMouseEnter: (e) => { e.currentTarget.style.background = 'var(--forest)'; e.currentTarget.style.color = 'var(--ivory)'; },
      onMouseLeave: (e) => { e.currentTarget.style.background = 'var(--white)'; e.currentTarget.style.color = 'var(--forest)'; },
    }, React.createElement(Ic, { name: 'download', size: 16 })),
  );
}

/* ============================ Status stepper ============================ */
function Stepper({ status }) {
  const cur = FLOW.indexOf(status);
  const toneVar = { Submitted: 'var(--ochre)', Claimed: 'var(--dusty-blue)', Entered: 'var(--sage)', Confirmed: 'var(--status-positive)' };
  return React.createElement('div', { style: { display: 'flex', alignItems: 'flex-start' } },
    FLOW.map((st, i) => {
      const done = i < cur, active = i === cur;
      const color = done ? 'var(--status-positive)' : active ? toneVar[st] : 'var(--ivory-300)';
      return React.createElement('div', { key: st, style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' } },
        i < FLOW.length - 1 && React.createElement('span', { style: { position: 'absolute', top: 13, left: 'calc(50% + 16px)', right: 'calc(-50% + 16px)', height: 2, background: i < cur ? 'var(--status-positive)' : 'var(--ivory-300)' } }),
        React.createElement('div', { style: { width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, background: done || active ? color : 'var(--white)', border: done || active ? 'none' : '2px solid var(--ivory-300)', color: done ? 'var(--ivory)' : active ? (st === 'Submitted' || st === 'Entered' ? 'var(--forest)' : 'var(--ivory)') : 'var(--text-caption)' } },
          done ? React.createElement(Ic, { name: 'check', size: 15, stroke: 2.4 }) : React.createElement('span', { style: { fontSize: 12, fontWeight: 700, fontVariantNumeric: 'tabular-nums' } }, i + 1)),
        React.createElement('span', { style: { marginTop: 8, fontSize: 12, fontWeight: active ? 600 : 500, color: active ? 'var(--forest)' : done ? 'var(--text-body)' : 'var(--text-caption)' } }, st),
      );
    }),
  );
}

/* ============================= Detail content ============================= */
function DetailBody({ order, onAdvance, onSetD365 }) {
  const cur = FLOW.indexOf(order.status);
  const isDone = order.status === 'Confirmed';
  const nextLabel = NEXT_LABEL[order.status];

  const idRow = (label, value, mono) => React.createElement('div', null,
    React.createElement('div', { style: { fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-caption)', marginBottom: 4 } }, label),
    React.createElement('div', { style: { fontSize: 14, color: 'var(--forest)', fontWeight: 500, fontVariantNumeric: mono ? 'tabular-nums' : 'normal' } }, value));

  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 22 } },
    // identity grid
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px', padding: '18px 20px', background: 'var(--ivory-200)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--ivory-300)' } },
      idRow('Store', order.store),
      idRow('City', order.city),
      idRow('CRSA licence', order.crsa, true),
      idRow('Banner', order.banner || 'Independent'),
      idRow('Submitted', order.ts),
      idRow('Order value', money(order.total), true),
    ),

    // primary action
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', background: 'var(--forest)', borderRadius: 'var(--radius-lg)', color: 'var(--ivory)' } },
      React.createElement('div', { style: { flex: 1 } },
        React.createElement('div', { style: { fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ivory-70)', marginBottom: 3 } }, 'Key into D365'),
        React.createElement('div', { style: { fontSize: 14, color: 'var(--ivory)', lineHeight: 1.4 } }, 'Download the order file and enter it into Microsoft D365.'),
        React.createElement('div', { style: { fontSize: 12, color: 'var(--ivory-50)', marginTop: 4, fontFamily: 'var(--font-sans)' } }, 'order_' + order.id + '_' + slug(order.store) + '_' + order.date + '.csv')),
      React.createElement(Button, { variant: 'accent', size: 'md', iconLeft: React.createElement(Ic, { name: 'download', size: 18 }), onClick: () => downloadCSV(order) }, 'Download CSV'),
    ),

    // stepper + advance
    React.createElement('div', { style: { padding: '22px 20px 20px', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-lg)', background: 'var(--white)' } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 } },
        React.createElement('div', { style: { fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-caption)' } }, 'Lifecycle'),
        React.createElement(StatusBadge, { status: order.status })),
      React.createElement(Stepper, { status: order.status }),
      React.createElement('div', { style: { marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 } },
        React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)' } },
          isDone
            ? React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 7, color: 'var(--status-positive)', fontWeight: 500 } }, React.createElement(Ic, { name: 'check', size: 16, stroke: 2.2 }), 'Order confirmed — nothing left to do.')
            : React.createElement('span', null, 'Currently ', React.createElement('strong', { style: { color: 'var(--forest)', fontWeight: 600 } }, order.status), '. Next: ', React.createElement('strong', { style: { color: 'var(--forest)', fontWeight: 600 } }, FLOW[cur + 1]), '.')),
        !isDone && React.createElement(Button, { variant: 'primary', size: 'md', iconRight: React.createElement(Ic, { name: 'arrowR', size: 17 }), onClick: () => onAdvance(order.id) }, nextLabel),
      ),
    ),

    // D365 number field
    React.createElement('div', { style: { padding: '18px 20px', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-lg)', background: 'var(--white)', display: 'flex', alignItems: 'flex-end', gap: 16 } },
      React.createElement('div', { style: { flex: 1 } },
        React.createElement(Input, { label: 'D365 order number', placeholder: 'e.g. SO-118442', value: order.d365, onChange: (e) => onSetD365(order.id, e.target.value), iconLeft: React.createElement(Ic, { name: 'hash', size: 16 }) })),
      order.d365
        ? React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 6, height: 44, fontSize: 13, color: 'var(--status-positive)', fontWeight: 500 } }, React.createElement(Ic, { name: 'check', size: 16, stroke: 2.2 }), 'Recorded')
        : React.createElement('span', { style: { height: 44, display: 'inline-flex', alignItems: 'center', fontSize: 12.5, color: 'var(--text-caption)' } }, 'Add once entered in D365'),
    ),

    // line items
    React.createElement('div', null,
      React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 } },
        React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 22, letterSpacing: '-0.02em', color: 'var(--forest)' } }, 'Line items'),
        React.createElement('span', { style: { fontSize: 12.5, color: 'var(--text-caption)' } }, order.nLines + ' lines · quantities in eaches')),
      React.createElement(LineTable, { order }),
    ),
  );
}

const LCOLS = '120px 1fr 92px 78px 92px 104px';
function LineTable({ order }) {
  const hc = (t, r) => React.createElement('div', { style: { fontSize: 10.5, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-caption)', textAlign: r ? 'right' : 'left' } }, t);
  return React.createElement('div', { style: { border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' } },
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: LCOLS, gap: 12, padding: '11px 16px', background: 'var(--ivory-200)', borderBottom: '1px solid var(--ivory-300)' } },
      hc('SKU'), hc('Product'), hc('Case size'), hc('Qty (ea)', true), hc('Price/ea', true), hc('Line total', true)),
    order.lineItems.map((l, i) => React.createElement('div', { key: i, style: { display: 'grid', gridTemplateColumns: LCOLS, gap: 12, padding: '12px 16px', alignItems: 'center', borderBottom: '1px solid var(--ivory-200)', background: 'var(--white)' } },
      React.createElement('span', { style: { fontSize: 12.5, fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, l.sku),
      React.createElement('span', { style: { fontSize: 13, color: 'var(--text-body)' } }, l.name),
      React.createElement('span', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, l.cs),
      React.createElement('span', { style: { textAlign: 'right', fontSize: 13, color: 'var(--forest)', fontWeight: 500, fontVariantNumeric: 'tabular-nums' } }, l.qty),
      React.createElement('span', { style: { textAlign: 'right', fontSize: 13, color: 'var(--text-body)', fontVariantNumeric: 'tabular-nums' } }, money(l.price)),
      React.createElement('span', { style: { textAlign: 'right', fontSize: 13, fontWeight: 500, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(l.total)),
    )),
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: LCOLS, gap: 12, padding: '14px 16px', alignItems: 'center', background: 'var(--ivory-200)' } },
      React.createElement('span', null), React.createElement('span', null), React.createElement('span', null), React.createElement('span', null),
      React.createElement('span', { style: { textAlign: 'right', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Order total'),
      React.createElement('span', { style: { textAlign: 'right', fontSize: 16, fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(order.total)),
    ),
  );
}

/* ============================ Detail shells ============================ */
function DrawerDetail({ order, onClose, onAdvance, onSetD365 }) {
  return React.createElement(React.Fragment, null,
    React.createElement('div', { onClick: onClose, style: { position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(13,33,27,0.42)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)' } }),
    React.createElement('aside', { style: { position: 'fixed', top: 0, right: 0, height: '100%', width: 620, maxWidth: '94vw', zIndex: 51, background: 'var(--white)', boxShadow: '-18px 0 48px rgba(13,33,27,0.18)', display: 'flex', flexDirection: 'column' } },
      React.createElement('div', { style: { padding: '20px 26px', background: 'var(--white)', borderBottom: '1px solid var(--ivory-300)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 } },
        React.createElement('div', null,
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
            React.createElement('span', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 30, letterSpacing: '-0.02em', color: 'var(--forest)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } }, order.id),
            React.createElement(StatusBadge, { status: order.status })),
          React.createElement('div', { style: { fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 } }, order.store + ' · ' + order.city)),
        React.createElement('button', { onClick: onClose, style: { ...iconBtn, border: 'none' } }, React.createElement(Ic, { name: 'x', size: 20 }))),
      React.createElement('div', { style: { flex: 1, overflowY: 'auto', padding: 26 } },
        React.createElement(DetailBody, { order, onAdvance, onSetD365 })),
    ),
  );
}

function FullDetail({ order, onClose, onAdvance, onSetD365 }) {
  return React.createElement('div', { style: { position: 'fixed', inset: 0, zIndex: 50, background: 'var(--white)', overflowY: 'auto' } },
    React.createElement('div', { style: { position: 'sticky', top: 0, zIndex: 5, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid var(--ivory-300)' } },
      React.createElement('div', { style: { maxWidth: 960, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', gap: 16 } },
        React.createElement(Button, { variant: 'ghost', size: 'sm', iconLeft: React.createElement(Ic, { name: 'arrowL', size: 17 }), onClick: onClose }, 'Back to queue'),
        React.createElement('span', { style: { flex: 1 } }),
        React.createElement('span', { style: { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, order.id),
        React.createElement(StatusBadge, { status: order.status }))),
    React.createElement('div', { style: { maxWidth: 960, margin: '0 auto', padding: '32px' } },
      React.createElement('div', { style: { marginBottom: 24 } },
        React.createElement('div', { className: 'of-eyebrow' }, 'Order detail'),
        React.createElement('h1', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 40, letterSpacing: '-0.02em', color: 'var(--forest)', margin: '8px 0 0' } }, order.store)),
      React.createElement(DetailBody, { order, onAdvance, onSetD365 })),
  );
}

/* ================================= App ================================= */
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const dense = t.density === 'compact';
  const [orders, setOrders] = useState(SEED);
  const [filter, setFilter] = useState('Submitted');
  const [query, setQuery] = useState('');
  const [selId, setSelId] = useState(null);

  const counts = useMemo(() => {
    const c = {}; orders.forEach(o => { c[o.status] = (c[o.status] || 0) + 1; }); return c;
  }, [orders]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter(o =>
      (filter === 'All' || o.status === filter) &&
      (!q || o.store.toLowerCase().includes(q) || o.id.toLowerCase().includes(q) || (o.banner || '').toLowerCase().includes(q)));
  }, [orders, filter, query]);

  const advance = useCallback((id) => setOrders(os => os.map(o => {
    if (o.id !== id) return o;
    const i = FLOW.indexOf(o.status);
    return i < FLOW.length - 1 ? { ...o, status: FLOW[i + 1] } : o;
  })), []);
  const setD365 = useCallback((id, v) => setOrders(os => os.map(o => o.id === id ? { ...o, d365: v } : o)), []);

  const sel = orders.find(o => o.id === selId) || null;

  return React.createElement(React.Fragment, null,
    React.createElement(TopBar, null),
    React.createElement(Header, null),
    React.createElement('main', { style: { maxWidth: 1320, margin: '0 auto', padding: '32px' } },
      // page title
      React.createElement('div', { style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, marginBottom: 24 } },
        React.createElement('div', null,
          React.createElement('div', { className: 'of-eyebrow' }, 'Incoming from retailers'),
          React.createElement('h1', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 42, letterSpacing: '-0.02em', lineHeight: 1.04, color: 'var(--forest)', margin: '8px 0 0' } }, 'Order Queue'),
          React.createElement('p', { style: { fontSize: 14.5, color: 'var(--text-muted)', margin: '8px 0 0' } }, 'Orders submitted by retailers, newest first. Claim one, key it into D365, then confirm.')),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 14 } },
          React.createElement('span', { style: { fontSize: 12.5, color: 'var(--text-caption)', display: 'inline-flex', alignItems: 'center', gap: 6 } }, React.createElement(Ic, { name: 'clock', size: 14 }), 'Synced 2:45 PM'),
          React.createElement(Button, { variant: 'secondary', size: 'md', iconLeft: React.createElement(Ic, { name: 'refresh', size: 17 }) }, 'Refresh')),
      ),

      React.createElement('div', { style: { marginBottom: 24 } }, React.createElement(StatStrip, { counts, filter, setFilter })),

      // toolbar
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 16, flexWrap: 'wrap' } },
        React.createElement(SegTabs, { filter, setFilter, counts, total: orders.length }),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          React.createElement('div', { style: { width: 300 } },
            React.createElement(Input, { placeholder: 'Search store or order #…', value: query, onChange: (e) => setQuery(e.target.value), iconLeft: React.createElement(Ic, { name: 'search', size: 17 }) })),
        ),
      ),
      React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-caption)', marginBottom: 12 } }, 'Showing ' + visible.length + ' of ' + orders.length + ' orders' + (filter !== 'All' ? ' · ' + filter : '')),

      React.createElement(QueueTable, { orders: visible, onOpen: setSelId, dense }),
    ),

    // detail view
    sel && (t.detail === 'page'
      ? React.createElement(FullDetail, { order: sel, onClose: () => setSelId(null), onAdvance: advance, onSetD365: setD365 })
      : React.createElement(DrawerDetail, { order: sel, onClose: () => setSelId(null), onAdvance: advance, onSetD365: setD365 })),

    // tweaks
    React.createElement(TweaksPanel, null,
      React.createElement(TweakSection, { label: 'Table' }),
      React.createElement(TweakRadio, { label: 'Row density', value: t.density, options: [{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }], onChange: (v) => setTweak('density', v) }),
      React.createElement(TweakSection, { label: 'Order detail' }),
      React.createElement(TweakRadio, { label: 'Opens as', value: t.detail, options: [{ value: 'drawer', label: 'Drawer' }, { value: 'page', label: 'Full page' }], onChange: (v) => setTweak('detail', v) }),
    ),
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "comfortable",
  "detail": "drawer"
}/*EDITMODE-END*/;

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
