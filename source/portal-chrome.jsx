// Open Fields — Wholesale Portal · shared chrome (top bar, header, mega-menu, cart drawer, footer)
// Used by Wholesale Landing v2 and category pages. Requires landing-components.jsx (Lu, Stepper, ProductImage, money, CAT_META).
const CATEGORIES = [
  { key: 'flower',      label: 'Flower',      cat: 'Flower',      sub: ['Indica', 'Sativa', 'Hybrid', 'Whole flower', 'Smalls'] },
  { key: 'vape',        label: 'Vape',        cat: 'Vape',        sub: ['Disposables', 'Pods', '510 cartridges', 'All-in-one'] },
  { key: 'preroll',     label: 'Pre-Roll',    cat: 'Pre-Roll',    sub: ['Singles', 'Multi-packs', 'Infused', 'Blunts'] },
  { key: 'edibles',     label: 'Edibles',     cat: 'Edibles',     sub: ['Gummies', 'Chocolate', 'Baked', 'Mints'] },
  { key: 'beverages',   label: 'Beverages',   cat: 'Beverages',   sub: ['Sparkling', 'Ready-to-drink', 'Concentrates', 'Zero-cal'] },
  { key: 'concentrate', label: 'Concentrate', cat: 'Concentrate', sub: ['Live rosin', 'Live resin', 'Diamonds', 'Hash'] },
  { key: 'wellness',    label: 'Wellness',    cat: 'Wellness',    sub: ['Oils', 'Softgels', 'Topicals', 'CBD / CBN'] },
];

/* ============ Utility + header + mega-menu ============ */
// Link into the Flower page with filters set, e.g. ofFlower({ tag: 'Craft' }).
function ofFlower(params) { const q = new URLSearchParams(params || {}).toString(); return 'Flower Category.html' + (q ? '?' + q : ''); }
const OF_QUICK_HREF = { Sale: { sale: '1' }, Craft: { tag: 'Craft' }, 'Locally produced': { tag: 'Local' }, 'New arrivals': { tag: 'New' } };
const OF_FLOWER_SUB = { Indica: { type: 'Indica' }, Sativa: { type: 'Sativa' }, Hybrid: { type: 'Hybrid' }, 'Whole flower': {}, Smalls: { q: 'Smalls' } };
const OF_STORES = [
  { id:'s1', name:'Broadway', city:'Saskatoon' },
  { id:'s2', name:'Stonebridge', city:'Saskatoon' },
  { id:'s3', name:'Cathedral', city:'Regina' },
];
// Which stores the buyer is ordering for: any mix of their stores (all by default).
function ofGetStores() {
  const all = OF_STORES.map(s => s.id);
  try {
    const v = JSON.parse(localStorage.getItem('of-stores') || 'null');
    if (Array.isArray(v)) { const ok = all.filter(id => v.includes(id)); if (ok.length) return ok; }
    const one = localStorage.getItem('of-store'); if (one && all.includes(one)) return [one];
  } catch (e) {}
  return all;
}
function ofSetStores(ids) {
  const all = OF_STORES.map(s => s.id);
  const next = all.filter(id => (ids || []).includes(id));
  if (!next.length) return;
  const one = next.length === 1 ? next[0] : null;
  try { localStorage.setItem('of-stores', JSON.stringify(next)); one ? localStorage.setItem('of-store', one) : localStorage.removeItem('of-store'); } catch (e) {}
  window.dispatchEvent(new CustomEvent('of-store-change', { detail: one }));
}
// Single-store view (null when more than one store is ticked), kept for pages that show one store or a rollup.
function ofGetStore() { const v = ofGetStores(); return v.length === 1 ? v[0] : null; }
function ofSetStore(id) { ofSetStores(id ? [id] : OF_STORES.map(s => s.id)); }
function useOfStores() {
  const [ids, setIds] = React.useState(ofGetStores);
  React.useEffect(() => {
    const h = () => setIds(ofGetStores());
    window.addEventListener('of-store-change', h);
    return () => window.removeEventListener('of-store-change', h);
  }, []);
  return [ids, ofSetStores];
}
function useOfStore() {
  const [ids] = useOfStores();
  return [ids.length === 1 ? ids[0] : null, ofSetStore];
}
function ofStoresLabel(ids) {
  if (ids.length === OF_STORES.length) return 'All stores (' + OF_STORES.length + ')';
  const picked = OF_STORES.filter(s => ids.includes(s.id));
  if (picked.length === 1) return picked[0].name + ' \u00b7 ' + picked[0].city + ', SK';
  return picked.map(s => s.name).join(' + ');
}
/* ============ Favourites (one list across every page, saved in this browser) ============ */
const OF_FAVS_KEY = 'of-favs-v1';
const OF_FAVS_START = ['f13', 'f2', 'f4', 'f9', 'f12'];
function ofFavsGet() {
  try { const v = JSON.parse(localStorage.getItem(OF_FAVS_KEY)); return Array.isArray(v) ? v : OF_FAVS_START; } catch (e) { return OF_FAVS_START; }
}
function ofFavsSet(next) {
  try { localStorage.setItem(OF_FAVS_KEY, JSON.stringify(next)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('of-favs-change'));
}
function useOfFavs() {
  const [favs, setF] = React.useState(ofFavsGet);
  React.useEffect(() => {
    const h = () => setF(ofFavsGet());
    const s = e => { if (e.key === OF_FAVS_KEY) h(); };
    window.addEventListener('of-favs-change', h); window.addEventListener('storage', s);
    return () => { window.removeEventListener('of-favs-change', h); window.removeEventListener('storage', s); };
  }, []);
  const set = React.useCallback(u => ofFavsSet(typeof u === 'function' ? u(ofFavsGet()) : u), []);
  return [favs, set];
}
// A favourite is a flower id ('f2') or, for other categories, 'lp-' + the product's slug.
const ofSlug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
function ofFavItem(id) {
  const f = (window.FLOWER_SEED || []).find(x => x.id === id);
  if (f) return { flower: f };
  const p = (window.PRODUCTS || []).find(x => 'lp-' + ofSlug(x.name) === id);
  return p ? { other: p } : null;
}
// Heart toggle. Saved products show up on the home page and under Account > Planner > Favourites.
function FavHeart({ id, name, size = 34, style }) {
  const [favs, setFavs] = useOfFavs();
  const on = favs.includes(id);
  const label = on ? 'Remove ' + name + ' from favourites' : 'Save ' + name + ' to favourites';
  const ic = Math.round(size * 0.5);
  return React.createElement('button', { type: 'button', 'aria-pressed': on, 'aria-label': label, title: on ? 'Saved to favourites' : 'Save to favourites',
    onClick: e => { e.preventDefault(); e.stopPropagation(); setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]); },
    style: { width: size, height: size, flex: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: 0, cursor: 'pointer',
      borderRadius: '50%', border: '1.5px solid ' + (on ? 'var(--ochre-600)' : 'var(--ivory-300)'), background: on ? 'var(--ochre-100)' : 'var(--white, #fff)',
      color: on ? 'var(--ochre-600)' : 'var(--forest)', transition: 'background 140ms, border-color 140ms', ...style } },
    React.createElement('svg', { width: ic, height: ic, viewBox: '0 0 24 24', fill: on ? 'currentColor' : 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
      React.createElement('path', { d: 'M2 9.5a5.5 5.5 0 0 1 9.59-3.68.56.56 0 0 0 .82 0A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.49 5.32a2 2 0 0 1-3 .02L5 15c-1.5-1.5-3-3.2-3-5.5' })));
}
/* ============ Shared cart (one cart across every page, saved in this browser) ============ */
const OF_CART_KEY = 'of-cart-v1';
let ofCartMem = null;
function ofCartGet() {
  if (ofCartMem === null) { try { const v = JSON.parse(localStorage.getItem(OF_CART_KEY) || '[]'); ofCartMem = Array.isArray(v) ? v : []; } catch (e) { ofCartMem = []; } }
  return ofCartMem;
}
function ofCartSet(next) {
  ofCartMem = next.filter(l => l && l.p && l.qty > 0);
  try { localStorage.setItem(OF_CART_KEY, JSON.stringify(ofCartMem)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('of-cart-change'));
}
function useSharedLines() {
  const [lines, setL] = React.useState(ofCartGet);
  React.useEffect(() => {
    const h = () => setL(ofCartGet());
    const s = e => { if (e.key === OF_CART_KEY) { ofCartMem = null; h(); } };
    window.addEventListener('of-cart-change', h); window.addEventListener('storage', s);
    return () => { window.removeEventListener('of-cart-change', h); window.removeEventListener('storage', s); };
  }, []);
  const set = React.useCallback(u => ofCartSet(typeof u === 'function' ? u(ofCartGet()) : u), []);
  return [lines, set];
}
// Set one cart line to an exact quantity (0 removes it). Used by live-entry cells.
function ofCartSetQty(line, qty) {
  const cur = ofCartGet(), i = cur.findIndex(l => l.p.key === line.p.key);
  const next = [...cur];
  if (i >= 0) next[i] = { ...next[i], qty }; else next.push({ ...line, qty });
  ofCartSet(next);
}
function ofCartQty(key) { const l = ofCartGet().find(x => x.p.key === key); return l ? l.qty : 0; }
const OF_ORDERS_KEY = 'of-orders-v1';
function ofSubmitOrders(lines) {
  const groups = OF_STORES.map(st => ({ st, lines: lines.filter(l => l.p.store === st.id) })).filter(g => g.lines.length);
  const loose = lines.filter(l => !OF_STORES.some(st => st.id === l.p.store));
  if (loose.length) groups.push({ st: OF_STORES[0], lines: loose });
  let prev = []; try { prev = JSON.parse(localStorage.getItem(OF_ORDERS_KEY) || '[]'); } catch (e) {}
  let seq = 58300 + prev.length;
  const now = Date.now();
  const orders = groups.map(g => ({ id: 'OF-' + (++seq), store: g.st.id, storeName: g.st.name, city: g.st.city, at: now, viaSheet: g.lines.some(l => l.p.via === 'sheet'),
    lines: g.lines.map(l => ({ name: l.p.name, brand: l.p.brand, sku: l.p.sku || '', qty: l.qty, casePrice: l.p.casePrice })),
    total: g.lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0) }));
  try { localStorage.setItem(OF_ORDERS_KEY, JSON.stringify([...orders, ...prev].slice(0, 30))); } catch (e) {}
  ofCartSet([]);
  return orders;
}

// Green "In cart" badge: shows on any product the buyer already has in the cart, with cases per store on hover.
// A small green check on anything already in the cart. Hover (or a screen reader) gives the per-store split.
function InCartPill({ id, style }) {
  const [lines] = useSharedLines();
  const mine = lines.filter(l => l.p.key.indexOf(id + '|') === 0 && l.qty > 0);
  if (!mine.length) return null;
  const cs = mine.reduce((t, l) => t + l.qty, 0);
  const per = OF_STORES.map(st => [st.name, mine.filter(l => l.p.store === st.id).reduce((t, l) => t + l.qty, 0)]).filter(x => x[1] > 0);
  const tip = 'In your cart: ' + per.map(x => x[0] + ' ' + x[1] + ' cs').join(', ');
  const { fontSize, ...pos } = style || {};
  if (pos.height && !pos.width) delete pos.height;
  return React.createElement('span', { role: 'img', title: tip, 'aria-label': tip,
    style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, flex: 'none', borderRadius: '50%', background: 'var(--status-positive, #2F7A4D)', color: '#fff', boxShadow: '0 0 0 2px #fff', ...pos } },
    React.createElement(Lu, { name: 'check', size: 12, stroke: 3 }));
}

function TopBar() {
  const [ids, setIds] = useOfStores();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);
  const label = ofStoresLabel(ids);
  const allOn = ids.length === OF_STORES.length;
  const toggle = id => setIds(ids.includes(id) ? ids.filter(x => x !== id) : ids.concat(id));
  const box = on => React.createElement('span', { 'aria-hidden': true, style: { width: 18, height: 18, flex: 'none', borderRadius: 4, border: '1.5px solid ' + (on ? 'var(--forest)' : 'var(--ivory-300)'), background: on ? 'var(--forest)' : 'var(--white)', color: 'var(--ivory)', display: 'flex', alignItems: 'center', justifyContent: 'center' } }, on ? React.createElement(Lu, { name: 'check', size: 12, stroke: 3 }) : null);
  const opt = (id, title, sub) => { const on = id ? ids.includes(id) : allOn; const last = id && on && ids.length === 1;
    return React.createElement('button', {
      key: title, type: 'button', role: 'menuitemcheckbox', 'aria-checked': on, disabled: !!last, title: last ? 'Keep at least one store ticked' : undefined,
      onClick: () => id ? toggle(id) : setIds(OF_STORES.map(x => x.id)),
      style: { display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '9px 12px', border: 'none', borderRadius: 6, background: on ? 'var(--ivory)' : 'transparent', cursor: last ? 'default' : 'pointer', textAlign: 'left', font: 'inherit', fontSize: 13.5, color: 'var(--text-body)' } },
      box(on),
      React.createElement('span', null,
        React.createElement('span', { style: { display: 'block', fontWeight: 600, color: 'var(--forest)' } }, title),
        React.createElement('span', { style: { display: 'block', fontSize: 12, color: 'var(--text-muted)' } }, sub))); };
  return React.createElement('div', { style: { borderBottom: '1px solid var(--ivory-200)', background: 'var(--white)', position: 'relative', zIndex: 50 } },
    React.createElement('div', { className: 'of-top', style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px', minHeight: 38, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontSize: 12.5, color: 'var(--text-muted)' } },
      React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 7 } },
        React.createElement(Lu, { name: 'pin', size: 14, style: { color: 'var(--ochre-600)' } }),
        React.createElement('span', { className: 'of-top-org' }, 'Prairie Rose Cannabis · '), React.createElement('strong', { style: { fontWeight: 600, color: 'var(--text-body)' } }, label)),
      React.createElement('div', { style: { display: 'flex', gap: 22, alignItems: 'center' } },
        React.createElement('span', { ref, style: { position: 'relative' } },
          React.createElement('a', { href: '#', onClick: e => { e.preventDefault(); setOpen(o => !o); }, 'aria-haspopup': 'menu', 'aria-expanded': open }, 'Choose stores ▾'),
          open ? React.createElement('div', { role: 'menu', style: { position: 'absolute', right: 0, top: 'calc(100% + 10px)', width: 250, padding: 6, background: 'var(--white)', border: '1px solid var(--ivory-200)', borderRadius: 10, boxShadow: 'var(--shadow-md, 0 8px 24px rgba(0,0,0,.12))' } },
            React.createElement('div', { style: { padding: '6px 12px 8px', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Ordering for'),
            opt(null, 'All stores', 'One box per store on every product'),
            OF_STORES.map(x => opt(x.id, x.name, x.city + ', SK')),
            React.createElement('a', { href: 'Account.html#overview', style: { display: 'block', padding: '9px 12px 6px', marginTop: 4, borderTop: '1px solid var(--ivory-200)', fontSize: 13 } }, 'Manage stores & balances →')) : null),
        React.createElement('a', { href: '#', className: 'of-top-extra', onClick: e => { e.preventDefault(); window.dispatchEvent(new CustomEvent('of-contact-open')); } }, 'Message your rep'),
      ),
    ),
  );
}

function CartButton({ onCart, cartCount, children }) {
  const [bump, setBump] = React.useState(false);
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) { first.current = false; return; }
    setBump(true); const t = setTimeout(() => setBump(false), 450); return () => clearTimeout(t);
  }, [cartCount]);
  return React.createElement('button', {
    onClick: onCart, className: 'of-hdr-cart', 'aria-label': 'Open cart, ' + cartCount + ' cases',
    style: { display: 'inline-flex', alignItems: 'center', gap: 10, height: 44, padding: '0 18px', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', background: bump ? 'var(--sage-600, #4F6B5A)' : 'var(--forest)', color: 'var(--ivory)', fontFamily: 'var(--font-sans)', fontSize: 14, transform: bump ? 'scale(1.06)' : 'scale(1)', transition: 'transform 200ms cubic-bezier(0.22,0.61,0.36,1), background 200ms' },
  }, children);
}

function Header({ shopOpen, setShopOpen, cartCount, cartTotal, onCart }) {
  return React.createElement('header', { style: { position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid var(--ivory-300)' } },
    React.createElement('div', { className: 'of-hdr', style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px', height: 76, display: 'flex', alignItems: 'center', gap: 28 } },
      React.createElement('a', { href: 'Wholesale Landing v2.html', 'aria-label': 'Open Fields home', className: 'of-hdr-logo', style: { flex: 'none', display: 'inline-flex' } }, React.createElement(window.OpenFieldsDesignSystem_f61653.Logo, { variant: 'primary', height: 26 })),
      React.createElement('button', {
        className: 'of-hdr-shop', 'aria-expanded': shopOpen,
        onClick: () => setShopOpen(v => !v),
        style: {
          display: 'inline-flex', alignItems: 'center', gap: 9, height: 44, padding: '0 20px',
          border: '1.5px solid var(--forest)', borderRadius: 'var(--radius-md)', cursor: 'pointer',
          background: shopOpen ? 'var(--forest)' : 'transparent', color: shopOpen ? 'var(--ivory)' : 'var(--forest)',
          fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 15, transition: 'background 180ms, color 180ms',
        },
      }, React.createElement(Lu, { name: 'menu', size: 17 }), 'Shop',
        React.createElement(Lu, { name: 'chevDown', size: 15, style: { transform: shopOpen ? 'rotate(180deg)' : 'none', transition: 'transform 180ms' } })),
      React.createElement('div', { className: 'of-hdr-search', style: { flex: 1, display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: '0 16px', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)', background: 'var(--white)' } },
        React.createElement(Lu, { name: 'search', size: 18, style: { color: 'var(--text-muted)' } }),
        React.createElement('input', { type: 'search', 'aria-label': 'Search products', placeholder: 'Search producers, products, SKUs…', defaultValue: new URLSearchParams(location.search).get('q') || '', onKeyDown: e => { if (e.key === 'Enter') { const v = e.target.value.trim(); location.href = ofFlower(v ? { q: v } : {}); } }, style: { flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--forest)' } }),
        React.createElement('kbd', { style: { fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--text-caption)', border: '1px solid var(--ivory-300)', borderRadius: 5, padding: '2px 7px' } }, '⌘K'),
      ),
      React.createElement('button', { type: 'button', className: 'of-hdr-icon', 'aria-label': 'Order from a spreadsheet', title: 'Order from a spreadsheet', onClick: () => window.dispatchEvent(new CustomEvent(OF_SHEET_EVENT)), style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--forest)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'var(--font-sans)' } },
        React.createElement(Lu, { name: 'grid', size: 18 }), React.createElement('span', { className: 'hdr-label' }, 'Spreadsheet')),
      React.createElement(SheetOrder, { onCart }),
      React.createElement('a', { href: 'Wholesale Landing v2.html#reorder', className: 'of-hdr-icon', 'aria-label': 'Reorder', style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--forest)' } },
        React.createElement(Lu, { name: 'reorder', size: 18 }), React.createElement('span', { className: 'hdr-label' }, 'Reorder')),
      React.createElement('a', { href: 'Account.html', className: 'of-hdr-icon', 'aria-label': 'Account', style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--forest)' } },
        React.createElement(Lu, { name: 'user', size: 18 }), React.createElement('span', { className: 'hdr-label' }, 'Account')),
      React.createElement(CartButton, { onCart, cartCount },
        React.createElement(Lu, { name: 'bag', size: 18 }),
        React.createElement('span', { style: { fontWeight: 600 } }, cartCount),
        React.createElement('span', { className: 'of-cart-total', style: { opacity: 0.5 } }, '·'),
        React.createElement('span', { className: 'of-cart-total', style: { fontWeight: 600, fontVariantNumeric: 'tabular-nums' } }, money(cartTotal)),
      ),
    ),
  );
}

function MegaMenu({ open, onClose, accent }) {
  return React.createElement(React.Fragment, null,
    React.createElement('div', {
      onClick: onClose,
      style: { position: 'fixed', inset: 0, top: 114, zIndex: 30, background: 'rgba(13,33,27,0.28)', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity 220ms' },
    }),
    React.createElement('div', {
      className: open ? 'of-mega of-mega-open' : 'of-mega',
      style: {
        position: 'sticky', top: 114, zIndex: 35, overflow: 'hidden',
        maxHeight: open ? 540 : 0, transition: 'max-height 260ms cubic-bezier(0.22,0.61,0.36,1)',
      },
    },
      React.createElement('div', { style: { background: 'var(--white)', borderBottom: '1px solid var(--ivory-300)', boxShadow: '0 18px 40px rgba(13,33,27,0.10)' } },
        React.createElement('div', { className: 'of-mega-quick', style: { maxWidth: 1240, margin: '0 auto', padding: '20px 32px', borderBottom: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'center', gap: 12 } },
          React.createElement('span', { className: 'of-eyebrow', style: { fontSize: 11, marginRight: 4 } }, 'Quick shop'),
          [
            { label: 'Sale', icon: 'flame', tone: 'ochre' },
            { label: 'Craft', icon: 'sprout', tone: 'sage' },
            { label: 'Locally produced', icon: 'pin', tone: 'sage' },
            { label: 'New arrivals', icon: 'sparkle', tone: 'dusty' },
          ].map(q => React.createElement('a', {
            key: q.label, href: ofFlower(OF_QUICK_HREF[q.label]),
            onMouseEnter: (e) => { e.currentTarget.style.borderColor = 'var(--forest)'; e.currentTarget.style.background = 'var(--ivory-200)'; },
            onMouseLeave: (e) => { e.currentTarget.style.borderColor = 'var(--ivory-300)'; e.currentTarget.style.background = 'var(--white)'; },
            style: { display: 'inline-flex', alignItems: 'center', gap: 8, height: 38, padding: '0 16px', border: '1px solid var(--ivory-300)', borderRadius: '999px', background: 'var(--white)', color: 'var(--forest)', fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 14, transition: 'border-color 160ms, background 160ms' },
          }, React.createElement(Lu, { name: q.icon, size: 16, stroke: 1.6, style: { color: q.label === 'Sale' ? 'var(--ochre-600)' : 'var(--forest)' } }), q.label)),
        ),
        React.createElement('div', { className: 'of-mega-grid', style: { maxWidth: 1240, margin: '0 auto', padding: '28px 32px 36px', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr) 280px', gap: 22 } },
          CATEGORIES.map(c => React.createElement('div', { key: c.key },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--ivory-200)' } },
              React.createElement('span', { style: { color: 'var(--forest)' } }, React.createElement(Lu, { name: (CAT_META[c.cat] || {}).glyph, size: 18, stroke: 1.5 })),
              React.createElement('a', { href: c.key === 'flower' ? 'Flower Category.html' : '#', 'data-demo': c.key === 'flower' ? undefined : 'category', style: { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, color: 'var(--forest)' } }, c.label),
            ),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 9 } },
              c.sub.map(s => React.createElement('a', { key: s, href: c.key === 'flower' ? ofFlower(OF_FLOWER_SUB[s]) : '#', 'data-demo': c.key === 'flower' ? undefined : 'category', style: { fontSize: 13.5, color: 'var(--text-body)' } }, s)),
              React.createElement('a', { href: c.key === 'flower' ? 'Flower Category.html' : '#', 'data-demo': c.key === 'flower' ? undefined : 'category', style: { fontSize: 12.5, color: 'var(--ochre-600)', fontWeight: 500, marginTop: 2, display: 'inline-flex', alignItems: 'center', gap: 4 } }, 'Shop all', React.createElement(Lu, { name: 'arrowR', size: 13 })),
            ),
          )),
          // featured producer promo
          React.createElement('div', { style: { background: 'var(--forest)', borderRadius: 'var(--radius-lg)', padding: 22, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', overflow: 'hidden' } },
            React.createElement('span', { 'aria-hidden': true, style: { position: 'absolute', top: 16, left: 16, width: 14, height: 14, borderTop: '2px solid ' + accent, borderLeft: '2px solid ' + accent } }),
            React.createElement('div', { style: { fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ivory-70)', fontWeight: 600, marginTop: 8 } }, 'Featured producer'),
            React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 24, lineHeight: 1.1, color: 'var(--ivory)', letterSpacing: '-0.02em' } }, 'Wheatland Extracts'),
            React.createElement('div', { style: { fontSize: 13, color: 'var(--ivory-70)', lineHeight: 1.5 } }, 'Four new solventless SKUs landing this month. Cases from $520.'),
            React.createElement('a', { href: '#', 'data-demo': 'category', style: { marginTop: 'auto', color: accent, fontSize: 13.5, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 5 } }, 'Shop the drop', React.createElement(Lu, { name: 'arrowR', size: 14 })),
          ),
        ),
      ),
    ),
  );
}

/* ============ Cart drawer ============ */
function CartDrawer({ open, onClose, lines, setLines }) {
  const [done, setDone] = React.useState(null);
  React.useEffect(() => { if (!open) setDone(null); }, [open]);
  const subtotal = lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0);
  const cases = lines.reduce((s, l) => s + l.qty, 0);
  const groups = OF_STORES.map(st => ({ st, lines: lines.filter(l => l.p.store === st.id) })).filter(g => g.lines.length);
  const loose = lines.filter(l => !OF_STORES.some(st => st.id === l.p.store));
  if (loose.length) groups.push({ st: { id: 'x', name: 'No store picked', city: '' }, lines: loose });
  const setQty = (key, q) => setLines(ls => ls.map(x => x.p.key === key ? { ...x, qty: q } : x));
  const B = window.OpenFieldsDesignSystem_f61653;
  const submit = () => setDone(ofSubmitOrders(lines));
  return React.createElement(React.Fragment, null,
    React.createElement('div', { onClick: onClose, style: { position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(13,33,27,0.42)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity 240ms' } }),
    React.createElement('div', { style: { position: 'fixed', inset: 0, zIndex: 51, overflow: 'hidden', pointerEvents: 'none' } },
    React.createElement('aside', {
      'aria-label': 'Your order', 'aria-hidden': !open,
      style: {
        position: 'absolute', top: 0, right: 0, height: '100%', width: 440, maxWidth: '100vw', zIndex: 51, background: 'var(--white)', pointerEvents: open ? 'auto' : 'none',
        boxShadow: open ? '-18px 0 48px rgba(13,33,27,0.16)' : 'none', visibility: open ? 'visible' : 'hidden', display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform 300ms cubic-bezier(0.22,0.61,0.36,1)',
      },
    },
      React.createElement('div', { style: { padding: '24px 24px 18px', borderBottom: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' } },
        React.createElement('div', null,
          React.createElement('div', { className: 'of-eyebrow' }, done ? 'Orders submitted' : 'Your order'),
          React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 26, letterSpacing: '-0.02em', color: 'var(--forest)', marginTop: 6 } },
            done ? done.length + (done.length === 1 ? ' order' : ' orders') + ' sent' : cases + ' cases · ' + money(subtotal)),
          !done && groups.length > 0 && React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 } },
            groups.length + (groups.length === 1 ? ' store' : ' stores') + ' · one order per store on submit'),
        ),
        React.createElement('button', { onClick: onClose, 'aria-label': 'Close cart', style: { border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--forest)', padding: 4 } }, React.createElement(Lu, { name: 'x', size: 22 })),
      ),
      done
        ? React.createElement('div', { style: { flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 12 } },
            React.createElement('p', { style: { margin: '0 0 4px', fontSize: 14, color: 'var(--text-body)', lineHeight: 1.55 } }, 'Each store gets its own order, delivery and invoice. They\u2019re already in our system as sales orders, so nothing needs re-keying.'),
            done.map(o => React.createElement('div', { key: o.id, style: { border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-md)', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 } },
              React.createElement('div', null,
                React.createElement('div', { style: { fontWeight: 600, color: 'var(--forest)', fontSize: 15 } }, o.storeName),
                React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)' } }, o.id + ' · ' + o.lines.reduce((s, l) => s + l.qty, 0) + ' cases')),
              React.createElement('div', { style: { fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(o.total)))),
            React.createElement('a', { href: 'Order Queue.html', style: { fontSize: 13.5, fontWeight: 600, marginTop: 6 } }, 'See how the back office tracks them →'),
          )
        : React.createElement('div', { style: { flex: 1, overflowY: 'auto', padding: '8px 20px 20px', display: 'flex', flexDirection: 'column', gap: 6 } },
            groups.map(g => React.createElement('section', { key: g.st.id, 'aria-label': g.st.name },
              React.createElement('div', { style: { position: 'sticky', top: 0, background: 'var(--white)', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 4px 8px', borderBottom: '1px solid var(--ivory-200)' } },
                React.createElement('div', null,
                  React.createElement('span', { style: { fontWeight: 600, fontSize: 15, color: 'var(--forest)' } }, g.st.name),
                  g.st.city && React.createElement('span', { style: { fontSize: 12.5, color: 'var(--text-muted)', marginLeft: 6 } }, g.st.city + ', SK')),
                React.createElement('span', { style: { fontSize: 13, fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, g.lines.reduce((s, l) => s + l.qty, 0) + ' cs · ' + money(g.lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0)))),
              g.lines.map(l => React.createElement('div', { key: l.p.key, style: { display: 'grid', gridTemplateColumns: '44px 1fr auto', gap: 12, alignItems: 'center', padding: '10px 4px', borderBottom: '1px solid var(--ivory-100, #F6F3EC)' } },
                React.createElement('div', { style: { borderRadius: 'var(--radius-sm, 6px)', overflow: 'hidden', width: 44, height: 44 } }, React.createElement(ProductImage, { cat: l.p.cat, ratio: '1 / 1' })),
                React.createElement('div', { style: { minWidth: 0 } },
                  React.createElement('div', { className: 'of-eyebrow', style: { fontSize: 10, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, l.p.brand),
                  React.createElement('div', { style: { fontWeight: 500, fontSize: 14, color: 'var(--forest)', lineHeight: 1.3 } }, l.p.name),
                  React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' } }, money(l.p.casePrice) + ' / case')),
                React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 } },
                  React.createElement(Stepper, { value: l.qty, onChange: q => setQty(l.p.key, q), size: 'sm' }),
                  React.createElement('span', { style: { fontSize: 13, fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(l.p.casePrice * l.qty))),
              )),
            )),
            lines.length === 0 && React.createElement('div', { style: { textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, padding: '48px 12px', lineHeight: 1.6 } }, 'Your order is empty. Type a case count on any product and it lands here, grouped by store.'),
          ),
      React.createElement('div', { style: { padding: 24, borderTop: '1px solid var(--ivory-200)', background: 'var(--ivory-200)' } },
        done
          ? React.createElement(B.Button, { variant: 'primary', size: 'lg', fullWidth: true, onClick: onClose }, 'Keep shopping')
          : React.createElement(React.Fragment, null,
              React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 } },
                React.createElement('span', { style: { color: 'var(--text-muted)' } }, 'Subtotal, before tax and excise'),
                React.createElement('span', { style: { fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(subtotal))),
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 16 } },
                React.createElement(Lu, { name: 'clock', size: 14 }), 'No order minimum · Net 30 · ships on each store’s next route'),
              React.createElement(B.Button, { variant: 'primary', size: 'lg', fullWidth: true, disabled: !lines.length, onClick: submit, iconRight: React.createElement(Lu, { name: 'arrowR', size: 19 }) },
                groups.length > 1 ? 'Submit ' + groups.length + ' orders' : 'Submit order')),
      ),
    ),
    ),
  );
}

/* ============ Footer ============ */
function Footer() {
  return React.createElement('footer', { style: { background: 'var(--white)', borderTop: '1px solid var(--ivory-300)' } },
    React.createElement('div', { style: { maxWidth: 1240, margin: '0 auto', padding: '48px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 } },
      React.createElement('a', { href: 'Wholesale Landing v2.html', 'aria-label': 'Open Fields home', style: { display: 'inline-flex' } }, React.createElement(window.OpenFieldsDesignSystem_f61653.Logo, { variant: 'primary', height: 24 })),
      React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-caption)' } }, '© 2026 Open Fields Distribution · Wholesale portal for licensed retailers only'),
      React.createElement('div', { style: { display: 'flex', gap: 22, fontSize: 13.5 } },
        React.createElement('a', { href: 'Start.html' }, 'How this portal works'),
        React.createElement('a', { href: 'Account.html#planner' }, 'Delivery routes'),
        React.createElement('a', { href: '#', onClick: e => { e.preventDefault(); window.dispatchEvent(new CustomEvent('of-contact-open')); } }, 'Support'),
      ),
    ),
  );
}

Object.assign(window, { ofFlower, CATEGORIES, InCartPill, FavHeart, useOfFavs, ofFavsGet, ofFavItem, OF_STORES, ofGetStore, ofSetStore, useOfStore, ofGetStores, ofSetStores, useOfStores, ofStoresLabel, useSharedLines, ofCartSetQty, ofCartQty, ofCartGet, ofSubmitOrders, TopBar, Header, MegaMenu, CartDrawer, Footer });

/* ============ Contact: message your rep, or call, text or email ============ */
const OF_CHAT_KEY = 'of-chat-v1';
const OF_REP = { name: 'Jordan Reyes', role: 'Your sales rep', initials: 'JR', phone: '+13065550142', phoneLabel: '306-555-0142', email: 'jordan.reyes@example.com' };
const OF_TOPICS = [
  ['order', 'Where is my order?', 'I’m checking on that now. I’ll reply here with where it is and when it lands.'],
  ['product', 'Question about a product', 'Good question. I’ll check with the producer and get back to you here.'],
  ['deal', 'Pricing or a deal', 'Happy to help. Tell me the product and how many stores and I’ll see what I can do.'],
  ['change', 'Change an order', 'Got it. If it hasn’t been picked yet I can change it. Which order and what needs to change?'],
  ['billing', 'Account or billing', 'I’ll loop in our accounts team and reply here.'],
];
function ofWorkHours() {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Regina', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
    const wd = (parts.find(x => x.type === 'weekday') || {}).value, hr = Number((parts.find(x => x.type === 'hour') || {}).value);
    return !['Sat', 'Sun'].includes(wd) && hr >= 8 && hr < 17;
  } catch (e) { return true; }
}
function ofPageContext() {
  const p = location.pathname.replace(/\.html$/, '').toLowerCase();
  if (/product/.test(p)) {
    const id = new URLSearchParams(location.search).get('id') || 'f13';
    const f = (window.FLOWER_SEED || []).find(x => x.id === id);
    return 'Product · ' + (f ? f.name : 'detail page');
  }
  if (/flower/.test(p)) return 'Flower category';
  if (/account/.test(p)) return 'Account';
  return 'Home';
}
function ContactWidget() {
  const [open, setOpen] = React.useState(false);
  const [msgs, setMsgs] = React.useState(() => { try { const v = JSON.parse(localStorage.getItem(OF_CHAT_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } });
  const [text, setText] = React.useState('');
  const [typing, setTyping] = React.useState(false);
  const inRef = React.useRef(null), endRef = React.useRef(null);
  const online = ofWorkHours();
  React.useEffect(() => { const h = () => setOpen(true); window.addEventListener('of-contact-open', h); return () => window.removeEventListener('of-contact-open', h); }, []);
  React.useEffect(() => { try { localStorage.setItem(OF_CHAT_KEY, JSON.stringify(msgs.slice(-40))); } catch (e) {} }, [msgs]);
  React.useEffect(() => { document.body.classList.toggle('of-chat-open', open); if (open) { setTimeout(() => inRef.current && inRef.current.focus(), 60); } }, [open]);
  React.useEffect(() => { endRef.current && endRef.current.scrollIntoView({ block: 'end' }); }, [msgs, typing, open]);
  React.useEffect(() => { if (!open) return; const k = e => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);
  const time = () => new Date().toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' });
  function send(body, topic) {
    body = (body || '').trim(); if (!body) return;
    const first = !msgs.some(m => m.from === 'me');
    setMsgs(m => m.concat({ from: 'me', body, at: time(), ctx: first ? ofPageContext() : null }));
    setText(''); setTyping(true);
    const t = OF_TOPICS.find(x => x[0] === topic);
    const reply = !online ? 'Thanks for the message. We’re offline right now, so I’ll reply here first thing tomorrow from 8 am.'
      : (t ? t[2] : 'Thanks, got it. I’ll get back to you here shortly.');
    setTimeout(() => { setTyping(false); setMsgs(m => m.concat({ from: 'rep', body: reply, at: time() })); }, 1300);
  }
  const ink = 'var(--forest)', line = 'var(--ivory-300)';
  const contactBtn = (href, icon, label) => <a href={href} style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, height: 36, border: '1px solid ' + line, borderRadius: 8, fontSize: 13, fontWeight: 600, color: ink, background: 'var(--white)' }}><Lu name={icon} size={15} />{label}</a>;
  return <React.Fragment>
    {!open && <button type="button" className="of-chat-fab" onClick={() => setOpen(true)} aria-label="Message your rep"
      style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 45, display: 'inline-flex', alignItems: 'center', gap: 9, height: 48, padding: '0 18px 0 14px', border: 'none', borderRadius: 999, background: ink, color: 'var(--ivory)', font: 'inherit', fontSize: 14.5, fontWeight: 600, cursor: 'pointer', boxShadow: '0 10px 28px rgba(13,33,27,.28)' }}>
      <span style={{ position: 'relative', display: 'inline-flex' }}><Lu name="chat" size={20} /><span style={{ position: 'absolute', right: -2, top: -2, width: 9, height: 9, borderRadius: '50%', background: online ? '#4CC27A' : '#9AA39E', border: '2px solid var(--forest)' }}></span></span>
      <span className="of-chat-fab-l">Message your rep</span>
    </button>}
    {open && <div role="dialog" aria-label="Message your rep" className="of-chat"
      style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 45, width: 380, height: 'min(600px, calc(100vh - 120px))', display: 'flex', flexDirection: 'column', background: 'var(--white)', border: '1px solid ' + line, borderRadius: 16, boxShadow: '0 24px 60px rgba(13,33,27,.24)', overflow: 'hidden', fontFamily: 'var(--font-sans)' }}>
      <div style={{ background: ink, color: 'var(--ivory)', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--sage-200)', color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flex: 'none' }}>{OF_REP.initials}</span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontSize: 15, fontWeight: 600 }}>{OF_REP.name}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--ivory-70)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: online ? '#4CC27A' : '#9AA39E' }}></span>{online ? 'Online · usually replies in 15 min' : 'Offline · back Mon–Fri, 8 am'}</span>
        </span>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" style={{ border: 'none', background: 'transparent', color: 'var(--ivory)', cursor: 'pointer', padding: 4 }}><Lu name="x" size={20} /></button>
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '12px 14px', borderBottom: '1px solid var(--ivory-200)', background: 'var(--ivory)' }}>
        {contactBtn('tel:' + OF_REP.phone, 'phone', 'Call')}{contactBtn('sms:' + OF_REP.phone, 'chat', 'Text')}{contactBtn('mailto:' + OF_REP.email, 'mail', 'Email')}
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }} aria-live="polite">
        <div style={{ alignSelf: 'flex-start', maxWidth: '86%', background: 'var(--ivory-200)', color: 'var(--text-body)', borderRadius: '14px 14px 14px 4px', padding: '10px 13px', fontSize: 14, lineHeight: 1.45 }}>Hi, it’s Jordan. What can I help with? Pick a topic or type a message.</div>
        {!msgs.length && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {OF_TOPICS.map(t => <button key={t[0]} type="button" onClick={() => send(t[1], t[0])} style={{ height: 32, padding: '0 12px', borderRadius: 999, border: '1px solid ' + line, background: 'var(--white)', color: ink, font: 'inherit', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>{t[1]}</button>)}
        </div>}
        {msgs.map((m, i) => { const me = m.from === 'me';
          return <div key={i} style={{ alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '86%', display: 'flex', flexDirection: 'column', alignItems: me ? 'flex-end' : 'flex-start', gap: 3 }}>
            <div style={{ background: me ? ink : 'var(--ivory-200)', color: me ? 'var(--ivory)' : 'var(--text-body)', borderRadius: me ? '14px 14px 4px 14px' : '14px 14px 14px 4px', padding: '10px 13px', fontSize: 14, lineHeight: 1.45 }}>{m.body}</div>
            <span style={{ fontSize: 11.5, color: 'var(--text-caption)' }}>{m.at}{m.ctx ? ' · sent from ' + m.ctx : ''}</span>
          </div>; })}
        {typing && <div style={{ alignSelf: 'flex-start', background: 'var(--ivory-200)', borderRadius: 14, padding: '10px 13px', fontSize: 13, color: 'var(--text-muted)' }}>Jordan is typing…</div>}
        <div ref={endRef}></div>
      </div>
      <form onSubmit={e => { e.preventDefault(); send(text); }} style={{ display: 'flex', gap: 8, padding: 12, borderTop: '1px solid var(--ivory-200)' }}>
        <input ref={inRef} value={text} onChange={e => setText(e.target.value)} placeholder="Type a message" aria-label="Message"
          style={{ flex: 1, minWidth: 0, height: 42, padding: '0 14px', border: '1px solid ' + line, borderRadius: 999, font: 'inherit', fontSize: 14.5, color: ink, outline: 'none' }} />
        <button type="submit" aria-label="Send" disabled={!text.trim()} style={{ width: 42, height: 42, flex: 'none', border: 'none', borderRadius: '50%', background: ink, color: 'var(--ivory)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: text.trim() ? 'pointer' : 'default', opacity: text.trim() ? 1 : 0.45 }}><Lu name="send" size={17} /></button>
      </form>
      {msgs.length > 0 && <button type="button" onClick={() => setMsgs([])} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', font: 'inherit', fontSize: 12, padding: '0 0 10px', cursor: 'pointer' }}>Start a new conversation</button>}
    </div>}
  </React.Fragment>;
}
(function () {
  if (document.getElementById('of-contact-root')) return;
  const el = document.createElement('div'); el.id = 'of-contact-root'; document.body.appendChild(el);
  ReactDOM.createRoot(el).render(React.createElement(ContactWidget));
})();
// ⌘K / Ctrl+K jumps to product search, as the hint in the search box says.
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { const el = document.querySelector('.of-hdr-search input'); if (el) { e.preventDefault(); el.focus(); el.select(); } }
});

/* ============ Order from a spreadsheet: download a priced sheet, fill it in Excel, upload it back ============ */
// For chain buyers who already plan orders in Excel. The upload is checked against live stock and prices,
// then lands in the same shared cart as the grid, so it still becomes one order per store on submit.
const OF_SHEET_EVENT = 'of-sheet-open';
const ofSheetEff = v => (v.your !== '' && !isNaN(Number(v.your))) ? Number(v.your) : Number(v.reg);
const ofSheetCase = v => Math.round(ofSheetEff(v) * v.cs * 100) / 100;
const ofSheetFixed = ['SKU', 'Product', 'Producer', 'Size', 'Units per case', 'Case price', 'Cases in stock'];
function ofCsvCell(x) { const s = String(x == null ? '' : x); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function ofCsvParse(text) {
  const rows = []; let row = [], cell = '', q = false;
  text = String(text || '').replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; continue; }
    if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => String(x).trim() !== ''));
}
function ofSheetBuild(storeIds, fill) {
  const stores = OF_STORES.filter(s => storeIds.includes(s.id));
  const out = [ofSheetFixed.concat(stores.map(s => s.name)).map(ofCsvCell).join(',')];
  (window.FLOWER_SEED || []).forEach(p => p.variants.forEach(v => {
    const f = fill && fill[p.sku + '|' + v.size];
    const price = f && f.price != null ? f.price : ofSheetCase(v);
    const qty = stores.map(s => (f && f.qty && f.qty[s.id]) || '');
    out.push([p.sku, p.name, p.producer, v.size, v.cs, price.toFixed(2), v.stock].concat(qty).map(ofCsvCell).join(','));
  }));
  if (fill && fill.extra) fill.extra.forEach(r => out.push(r.map(ofCsvCell).join(',')));
  return out.join('\r\n');
}
// A filled-in example for the demo: a normal order with one line short on stock, one price that changed, and one code we don't carry.
function ofSheetSample() {
  const fill = {
    'OF-FL-1042|3.5 g': { qty: { s1: 4, s2: 3, s3: 2 } },
    'OF-FL-1180|7 g': { qty: { s1: 2, s2: 2, s3: 1 } },
    'OF-FL-1211|3.5 g': { qty: { s1: 2, s3: 2 } },
    'OF-FL-1430|7 g': { qty: { s1: 2, s2: 1, s3: 1 } },
    'OF-FL-1305|3.5 g': { qty: { s1: 4, s2: 3, s3: 2 } },
    'OF-FL-1322|28 g': { qty: { s1: 1, s2: 1, s3: 1 }, price: 608 },
    extra: [['OF-FL-1999', 'Midnight Coulee', 'Coulee Craft', '3.5 g', 24, '312.00', '', 2, 2, '']],
  };
  return ofSheetBuild(OF_STORES.map(s => s.id), fill);
}
function ofSheetCheck(text) {
  const rows = ofCsvParse(text);
  if (!rows.length) return { error: 'That file looks empty.' };
  const head = rows[0].map(h => String(h).trim().toLowerCase());
  const col = n => head.indexOf(n.toLowerCase());
  const iSku = col('SKU'), iSize = col('Size'), iPrice = col('Case price');
  if (iSku < 0 || iSize < 0) return { error: 'We couldn’t find the SKU and Size columns. Start from the order sheet you downloaded.' };
  const storeCols = OF_STORES.map(st => ({ st, i: col(st.name) })).filter(x => x.i >= 0);
  if (!storeCols.length) return { error: 'We couldn’t find a column for any of your stores.' };
  const ready = [], issues = [];
  rows.slice(1).forEach(r => {
    const sku = String(r[iSku] || '').trim(), size = String(r[iSize] || '').trim();
    const asks = storeCols.map(({ st, i }) => ({ st, qty: Math.floor(Number(String(r[i] || '').trim()) || 0) })).filter(a => a.qty > 0);
    if (!sku || !asks.length) return;
    const p = (window.FLOWER_SEED || []).find(x => x.sku === sku);
    const v = p && p.variants.find(x => x.size === size);
    const cases = asks.reduce((t, a) => t + a.qty, 0);
    if (!p || !v) { issues.push({ id: 'nf-' + sku + size, kind: 'missing', title: (r[1] || sku) + (size ? ' · ' + size : ''), sku, cases, choice: 'remove' }); return; }
    const line = { p, v, asks, price: ofSheetCase(v) };
    const sheetPrice = iPrice >= 0 ? Number(String(r[iPrice] || '').replace(/[$,\s]/g, '')) : NaN;
    if (!isNaN(sheetPrice) && sheetPrice > 0 && Math.abs(sheetPrice - line.price) > 0.005) issues.push({ id: 'pr-' + sku + size, kind: 'price', title: p.name + ' · ' + size, line, was: sheetPrice, now: line.price, choice: 'keep' });
    if (cases > v.stock) issues.push({ id: 'st-' + sku + size, kind: 'stock', title: p.name + ' · ' + size, line, asked: cases, stock: v.stock, choice: 'fill' });
    ready.push(line);
  });
  return { ready, issues };
}
// Apply the buyer's choices and turn the sheet into cart lines (one per product, size and store).
function ofSheetLines(res) {
  const out = [];
  res.ready.forEach(line => {
    const mine = res.issues.filter(x => x.line === line);
    if (mine.some(x => x.choice === 'remove')) return;
    const short = mine.find(x => x.kind === 'stock');
    let left = short ? line.v.stock : Infinity;
    line.asks.forEach(a => {
      const qty = Math.min(a.qty, left); left -= qty;
      if (qty > 0) out.push({ p: { key: line.p.id + '|' + line.v.size + '|' + a.st.id, store: a.st.id, sku: line.p.sku, brand: line.p.producer, name: line.p.name + ' · ' + line.v.size, cat: 'Flower', casePrice: line.price, via: 'sheet' }, qty });
    });
  });
  return out;
}
function ofSheetDownload(name, text) {
  const blob = new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

function SheetOrder({ onCart }) {
  const [open, setOpen] = React.useState(false);
  const [res, setRes] = React.useState(null);
  const [err, setErr] = React.useState('');
  const [added, setAdded] = React.useState(null);
  const [fileName, setFileName] = React.useState('');
  const [stores] = useOfStores();
  const fileRef = React.useRef(null), boxRef = React.useRef(null);
  const reset = () => { setRes(null); setErr(''); setAdded(null); setFileName(''); };
  React.useEffect(() => { const h = () => { reset(); setOpen(true); }; window.addEventListener(OF_SHEET_EVENT, h); const hc = () => { if (location.hash === '#sheet') h(); }; window.addEventListener('hashchange', hc); if (location.hash === '#sheet') setTimeout(h, 300); return () => { window.removeEventListener(OF_SHEET_EVENT, h); window.removeEventListener('hashchange', hc); }; }, []);
  React.useEffect(() => {
    if (!open) return;
    const k = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    setTimeout(() => { const b = boxRef.current && boxRef.current.querySelector('button, a[href], input'); b && b.focus(); }, 40);
    return () => window.removeEventListener('keydown', k);
  }, [open, res, added]);
  if (!open) return null;
  const run = (text, name) => { const r = ofSheetCheck(text); setFileName(name); if (r.error) { setErr(r.error); setRes(null); } else { setErr(''); setRes(r); } };
  const onFile = e => { const f = e.target.files && e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => run(rd.result, f.name); rd.readAsText(f); e.target.value = ''; };
  const choose = (id, choice) => setRes(r => ({ ...r, issues: r.issues.map(x => x.id === id ? { ...x, choice } : x) }));
  const lines = res ? ofSheetLines(res) : [];
  const cases = lines.reduce((t, l) => t + l.qty, 0), total = lines.reduce((t, l) => t + l.qty * l.p.casePrice, 0);
  const storeCount = new Set(lines.map(l => l.p.store)).size;
  const addToCart = () => {
    const cur = ofCartGet().slice();
    lines.forEach(l => { const i = cur.findIndex(x => x.p.key === l.p.key); if (i >= 0) cur[i] = { ...cur[i], qty: cur[i].qty + l.qty, p: { ...cur[i].p, via: 'sheet' } }; else cur.push(l); });
    ofCartSet(cur); setAdded({ cases, total, stores: storeCount });
  };
  const ink = 'var(--forest)', muted = 'var(--text-muted)', line = 'var(--ivory-300)';
  const btn = (primary, extra) => ({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: 44, padding: '0 18px', borderRadius: 'var(--radius-md, 10px)', border: primary ? 'none' : '1px solid ' + line, background: primary ? ink : 'var(--white)', color: primary ? 'var(--ivory)' : ink, font: 'inherit', fontSize: 14.5, fontWeight: 600, cursor: 'pointer', ...extra });
  const pill = (on) => ({ border: '1px solid ' + (on ? ink : line), background: on ? ink : 'var(--white)', color: on ? 'var(--ivory)' : ink, borderRadius: 999, padding: '5px 12px', font: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' });
  const step = (n, title, body, action) => <div style={{ display: 'grid', gridTemplateColumns: '32px 1fr', gap: 14, padding: '18px 0', borderTop: '1px solid var(--ivory-200)' }}>
    <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--ivory-200)', color: ink, fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n}</span>
    <div><div style={{ fontWeight: 600, fontSize: 15.5, color: ink }}>{title}</div><div style={{ fontSize: 14, color: muted, lineHeight: 1.55, margin: '4px 0 12px' }}>{body}</div>{action}</div></div>;
  const issueText = x => x.kind === 'stock' ? 'You asked for ' + x.asked + ' cases; ' + x.stock + ' are in stock.'
    : x.kind === 'price' ? 'Your sheet says ' + money(x.was) + ' a case; today it’s ' + money(x.now) + (x.now < x.was ? ' (now on sale).' : '.')
    : 'We don’t carry product code ' + x.sku + '. Check with your rep for a match.';
  const issueChoices = x => x.kind === 'stock' ? [['fill', 'Order the ' + x.stock + ' in stock'], ['remove', 'Remove']]
    : x.kind === 'price' ? [['keep', 'Use today’s price'], ['remove', 'Remove']] : [['remove', 'Leave it off']];
  const tone = { stock: ['#FCEFD9', '#8A5A12', 'Short on stock'], price: ['#E7EEF5', '#24476B', 'Price changed'], missing: ['#F8E3E1', '#8E2A22', 'Not found'] };
  const body = added
    ? <div style={{ padding: '8px 0 4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--status-positive, #2F7A4D)', fontWeight: 600 }}><Lu name="check" size={20} stroke={2.4} />Added to your cart</div>
        <p style={{ fontSize: 14.5, color: 'var(--text-body)', lineHeight: 1.6, margin: '10px 0 18px' }}>{added.cases} cases across {added.stores} {added.stores === 1 ? 'store' : 'stores'}, {money(added.total)} before tax and excise. They sit in the same cart as anything you ordered on the site, and still go in as one order per store when you submit.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" style={btn(true)} onClick={() => { setOpen(false); onCart && onCart(); }}>Review cart <Lu name="arrowR" size={17} /></button>
          <button type="button" style={btn(false)} onClick={() => setOpen(false)}>Keep shopping</button></div></div>
    : res
    ? <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', margin: '2px 0 14px', fontSize: 13.5, color: muted }}>
          <span>Checked <b style={{ color: ink }}>{fileName}</b> against live stock and prices.</span>
          <button type="button" onClick={reset} style={{ border: 'none', background: 'none', padding: 0, font: 'inherit', fontSize: 13.5, fontWeight: 600, color: ink, textDecoration: 'underline', cursor: 'pointer' }}>Upload a different file</button></div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
          <span style={{ background: '#E6F2EA', color: '#1F6B3A', borderRadius: 8, padding: '8px 12px', fontSize: 13.5, fontWeight: 600 }}>{lines.length} lines ready · {cases} cases · {money(total)}</span>
          {res.issues.length > 0 && <span style={{ background: '#FCEFD9', color: '#8A5A12', borderRadius: 8, padding: '8px 12px', fontSize: 13.5, fontWeight: 600 }}>{res.issues.length} {res.issues.length === 1 ? 'thing needs' : 'things need'} a look</span>}</div>
        {res.issues.map(x => <div key={x.id} style={{ border: '1px solid var(--ivory-200)', borderRadius: 10, padding: '12px 14px', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ background: tone[x.kind][0], color: tone[x.kind][1], borderRadius: 999, padding: '2px 9px', fontSize: 11.5, fontWeight: 700 }}>{tone[x.kind][2]}</span>
            <span style={{ fontWeight: 600, fontSize: 14, color: ink }}>{x.title}</span></div>
          <div style={{ fontSize: 13.5, color: 'var(--text-body)', margin: '6px 0 8px' }}>{issueText(x)}</div>
          <div role="radiogroup" aria-label={'Choose for ' + x.title} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {issueChoices(x).map(([c, label]) => <button key={c} type="button" role="radio" aria-checked={x.choice === c} onClick={() => choose(x.id, c)} style={pill(x.choice === c)}>{label}</button>)}</div></div>)}
        <details style={{ margin: '10px 0 4px' }}>
          <summary style={{ cursor: 'pointer', fontSize: 13.5, fontWeight: 600, color: ink }}>See the {lines.length} lines going to your cart</summary>
          <div style={{ marginTop: 8, border: '1px solid var(--ivory-200)', borderRadius: 10, overflow: 'hidden' }}>
            {lines.map(l => <div key={l.p.key} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 12, padding: '8px 12px', borderTop: '1px solid var(--ivory-100, #F6F3EC)', fontSize: 13 }}>
              <span style={{ color: ink }}>{l.p.name} <span style={{ color: muted }}>· {(OF_STORES.find(s => s.id === l.p.store) || {}).name}</span></span>
              <span style={{ color: muted }}>{l.qty} cs</span><span style={{ fontWeight: 600, color: ink, fontVariantNumeric: 'tabular-nums' }}>{money(l.qty * l.p.casePrice)}</span></div>)}</div></details>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
          <button type="button" style={btn(true)} disabled={!lines.length} onClick={addToCart}>Add {lines.length} lines to cart <Lu name="arrowR" size={17} /></button></div></div>
    : <div>
        {step(1, 'Download your order sheet', 'A spreadsheet of what we carry, with today’s case prices and stock, and an empty column for each store you’re ordering for (' + OF_STORES.filter(s => stores.includes(s.id)).map(s => s.name).join(', ') + ').',
          <button type="button" style={btn(false)} onClick={() => ofSheetDownload('open-fields-order-sheet.csv', ofSheetBuild(stores))}><Lu name="arrowDown" size={17} />Download order sheet (CSV)</button>)}
        {step(2, 'Fill it in, in Excel', 'Type case counts under each store. Leave the rest of the sheet as it is.', null)}
        {step(3, 'Upload it back', 'We check every line against live stock and prices, flag anything that changed, and add the rest to your cart.',
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" style={btn(true)} onClick={() => fileRef.current && fileRef.current.click()}><Lu name="arrowUp" size={17} />Upload filled sheet</button>
            <input ref={fileRef} type="file" accept=".csv,text/csv" onChange={onFile} style={{ display: 'none' }} aria-hidden="true" tabIndex={-1} />
            <button type="button" onClick={() => run(ofSheetSample(), 'sample-order-sheet.csv')} style={{ border: 'none', background: 'none', padding: 0, font: 'inherit', fontSize: 14, fontWeight: 600, color: ink, textDecoration: 'underline', cursor: 'pointer' }}>Or try a filled-in example</button></div>)}
        {err && <div role="alert" style={{ marginTop: 8, background: '#F8E3E1', color: '#8E2A22', borderRadius: 8, padding: '10px 12px', fontSize: 13.5 }}>{err}</div>}</div>;
  return ReactDOM.createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 10000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '6vh 16px', background: 'rgba(13,33,27,0.45)', overflowY: 'auto' }} onMouseDown={e => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div ref={boxRef} role="dialog" aria-modal="true" aria-labelledby="of-sheet-title" style={{ width: 620, maxWidth: '100%', background: 'var(--white)', borderRadius: 16, boxShadow: '0 24px 60px rgba(13,33,27,0.25)', padding: '26px 28px 28px', fontFamily: 'var(--font-sans)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 6 }}>
          <div><div className="of-eyebrow">For buyers who plan in Excel</div>
            <h2 id="of-sheet-title" style={{ margin: '6px 0 0', fontWeight: 300, fontSize: 26, letterSpacing: '-0.02em', color: ink }}>{added ? 'Your sheet is in' : res ? 'Check your sheet' : 'Order from a spreadsheet'}</h2></div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: ink, padding: 4 }}><Lu name="x" size={22} /></button></div>
        {body}
      </div></div>, document.body);
}
Object.assign(window, { SheetOrder, ofSheetCheck, ofSheetSample, OF_SHEET_EVENT });
