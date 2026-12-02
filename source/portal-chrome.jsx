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
const OF_STORES = [
  { id:'s1', name:'Broadway', city:'Saskatoon' },
  { id:'s2', name:'Stonebridge', city:'Saskatoon' },
  { id:'s3', name:'Cathedral', city:'Regina' },
];
function ofGetStore() { try { return localStorage.getItem('of-store') || null; } catch (e) { return null; } }
function ofSetStore(id) {
  try { id ? localStorage.setItem('of-store', id) : localStorage.removeItem('of-store'); } catch (e) {}
  window.dispatchEvent(new CustomEvent('of-store-change', { detail: id }));
}
function useOfStore() {
  const [store, setS] = React.useState(ofGetStore);
  React.useEffect(() => {
    const h = e => setS(e.detail || null);
    window.addEventListener('of-store-change', h);
    return () => window.removeEventListener('of-store-change', h);
  }, []);
  return [store, ofSetStore];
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
  const orders = groups.map(g => ({ id: 'OF-' + (++seq), store: g.st.id, storeName: g.st.name, city: g.st.city, at: now,
    lines: g.lines.map(l => ({ name: l.p.name, brand: l.p.brand, sku: l.p.sku || '', qty: l.qty, casePrice: l.p.casePrice })),
    total: g.lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0) }));
  try { localStorage.setItem(OF_ORDERS_KEY, JSON.stringify([...orders, ...prev].slice(0, 30))); } catch (e) {}
  ofCartSet([]);
  return orders;
}

// Green "In cart" badge: shows on any product the buyer already has in the cart, with cases per store on hover.
function InCartPill({ id, detail, style }) {
  const [lines] = useSharedLines();
  const mine = lines.filter(l => l.p.key.indexOf(id + '|') === 0 && l.qty > 0);
  if (!mine.length) return null;
  const cs = mine.reduce((t, l) => t + l.qty, 0);
  const per = OF_STORES.map(st => [st.name, mine.filter(l => l.p.store === st.id).reduce((t, l) => t + l.qty, 0)]).filter(x => x[1] > 0);
  const tip = per.map(x => x[0] + ' ' + x[1]).join(' \u00b7 ');
  const words = 'In cart \u00b7 ' + cs + ' cs' + (detail && per.length > 1 ? ' across ' + per.length + ' stores' : detail && per.length === 1 ? ' for ' + per[0][0] : '');
  return React.createElement('span', { title: tip, 'aria-label': 'In your cart: ' + cs + ' cases. ' + tip,
    style: { display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 10px 0 7px', borderRadius: 999, background: 'var(--status-positive, #2F7A4D)', color: '#fff', fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', lineHeight: 1, boxShadow: '0 1px 2px rgba(13,33,27,0.18)', ...style } },
    React.createElement('span', { 'aria-hidden': true, style: { width: 16, height: 16, borderRadius: '50%', background: 'rgba(255,255,255,0.22)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } }, React.createElement(Lu, { name: 'check', size: 11, stroke: 3 })),
    words);
}

function TopBar() {
  const [store, setStore] = useOfStore();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);
  const cur = OF_STORES.find(x => x.id === store);
  const label = cur ? cur.name + ' · ' + cur.city + ', SK' : 'All stores (' + OF_STORES.length + ')';
  const opt = (id, title, sub) => React.createElement('button', {
      key: title, type: 'button', onClick: () => { setStore(id); setOpen(false); },
      style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, width: '100%', padding: '9px 12px', border: 'none', borderRadius: 6, background: store === id ? 'var(--ivory)' : 'transparent', cursor: 'pointer', textAlign: 'left', font: 'inherit', fontSize: 13.5, color: 'var(--text-body)' } },
    React.createElement('span', null,
      React.createElement('span', { style: { display: 'block', fontWeight: 600, color: 'var(--forest)' } }, title),
      React.createElement('span', { style: { display: 'block', fontSize: 12, color: 'var(--text-muted)' } }, sub)),
    store === id ? React.createElement(Lu, { name: 'check', size: 15, style: { color: 'var(--forest)' } }) : null);
  return React.createElement('div', { style: { borderBottom: '1px solid var(--ivory-200)', background: 'var(--white)', position: 'relative', zIndex: 50 } },
    React.createElement('div', { className: 'of-top', style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px', minHeight: 38, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontSize: 12.5, color: 'var(--text-muted)' } },
      React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 7 } },
        React.createElement(Lu, { name: 'pin', size: 14, style: { color: 'var(--ochre-600)' } }),
        React.createElement('span', { className: 'of-top-org' }, 'Prairie Rose Cannabis · '), React.createElement('strong', { style: { fontWeight: 600, color: 'var(--text-body)' } }, label)),
      React.createElement('div', { style: { display: 'flex', gap: 22, alignItems: 'center' } },
        React.createElement('span', { ref, style: { position: 'relative' } },
          React.createElement('a', { href: '#', onClick: e => { e.preventDefault(); setOpen(o => !o); }, 'aria-haspopup': 'menu', 'aria-expanded': open }, 'Switch store ▾'),
          open ? React.createElement('div', { role: 'menu', style: { position: 'absolute', right: 0, top: 'calc(100% + 10px)', width: 250, padding: 6, background: 'var(--white)', border: '1px solid var(--ivory-200)', borderRadius: 10, boxShadow: 'var(--shadow-md, 0 8px 24px rgba(0,0,0,.12))' } },
            React.createElement('div', { style: { padding: '6px 12px 8px', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Your stores'),
            opt(null, 'All stores', 'Combined view for the buyer account'),
            OF_STORES.map(x => opt(x.id, x.name, x.city + ', SK')),
            React.createElement('a', { href: 'Account.html#overview', style: { display: 'block', padding: '9px 12px 6px', marginTop: 4, borderTop: '1px solid var(--ivory-200)', fontSize: 13 } }, 'Manage stores & balances →')) : null),
        React.createElement('a', { href: '#', className: 'of-top-extra' }, 'Talk to your rep'),
        React.createElement('a', { href: '#', className: 'of-top-extra' }, 'Help'),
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
        React.createElement('input', { placeholder: 'Search producers, products, SKUs…', style: { flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--forest)' } }),
        React.createElement('kbd', { style: { fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--text-caption)', border: '1px solid var(--ivory-300)', borderRadius: 5, padding: '2px 7px' } }, '⌘K'),
      ),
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
            key: q.label, href: '#',
            onMouseEnter: (e) => { e.currentTarget.style.borderColor = 'var(--forest)'; e.currentTarget.style.background = 'var(--ivory-200)'; },
            onMouseLeave: (e) => { e.currentTarget.style.borderColor = 'var(--ivory-300)'; e.currentTarget.style.background = 'var(--white)'; },
            style: { display: 'inline-flex', alignItems: 'center', gap: 8, height: 38, padding: '0 16px', border: '1px solid var(--ivory-300)', borderRadius: '999px', background: 'var(--white)', color: 'var(--forest)', fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 14, transition: 'border-color 160ms, background 160ms' },
          }, React.createElement(Lu, { name: q.icon, size: 16, stroke: 1.6, style: { color: q.label === 'Sale' ? 'var(--ochre-600)' : 'var(--forest)' } }), q.label)),
        ),
        React.createElement('div', { className: 'of-mega-grid', style: { maxWidth: 1240, margin: '0 auto', padding: '28px 32px 36px', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr) 280px', gap: 22 } },
          CATEGORIES.map(c => React.createElement('div', { key: c.key },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--ivory-200)' } },
              React.createElement('span', { style: { color: 'var(--forest)' } }, React.createElement(Lu, { name: (CAT_META[c.cat] || {}).glyph, size: 18, stroke: 1.5 })),
              React.createElement(c.key === 'flower' ? 'a' : 'span', { href: c.key === 'flower' ? 'Flower Category.html' : undefined, style: { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, color: 'var(--forest)' } }, c.label),
            ),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 9 } },
              c.sub.map(s => React.createElement('a', { key: s, href: c.key === 'flower' ? 'Flower Category.html' : '#', style: { fontSize: 13.5, color: 'var(--text-body)' } }, s)),
              React.createElement('a', { href: c.key === 'flower' ? 'Flower Category.html' : '#', style: { fontSize: 12.5, color: 'var(--ochre-600)', fontWeight: 500, marginTop: 2, display: 'inline-flex', alignItems: 'center', gap: 4 } }, 'Shop all', React.createElement(Lu, { name: 'arrowR', size: 13 })),
            ),
          )),
          // featured producer promo
          React.createElement('div', { style: { background: 'var(--forest)', borderRadius: 'var(--radius-lg)', padding: 22, display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', overflow: 'hidden' } },
            React.createElement('span', { 'aria-hidden': true, style: { position: 'absolute', top: 16, left: 16, width: 14, height: 14, borderTop: '2px solid ' + accent, borderLeft: '2px solid ' + accent } }),
            React.createElement('div', { style: { fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ivory-70)', fontWeight: 600, marginTop: 8 } }, 'Featured producer'),
            React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 24, lineHeight: 1.1, color: 'var(--ivory)', letterSpacing: '-0.02em' } }, 'Wheatland Extracts'),
            React.createElement('div', { style: { fontSize: 13, color: 'var(--ivory-70)', lineHeight: 1.5 } }, 'Four new solventless SKUs landing this month. Cases from $520.'),
            React.createElement('a', { href: '#', style: { marginTop: 'auto', color: accent, fontSize: 13.5, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 5 } }, 'Shop the drop', React.createElement(Lu, { name: 'arrowR', size: 14 })),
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
        React.createElement('a', { href: '#' }, 'Order guide'),
        React.createElement('a', { href: '#' }, 'Delivery routes'),
        React.createElement('a', { href: '#' }, 'Support'),
      ),
    ),
  );
}

Object.assign(window, { CATEGORIES, InCartPill, OF_STORES, ofGetStore, ofSetStore, useOfStore, useSharedLines, ofCartSetQty, ofCartQty, ofCartGet, ofSubmitOrders, TopBar, Header, MegaMenu, CartDrawer, Footer });
