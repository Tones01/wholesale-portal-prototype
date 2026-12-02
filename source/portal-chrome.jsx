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
    React.createElement('div', { style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px', minHeight: 38, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, fontSize: 12.5, color: 'var(--text-muted)' } },
      React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 7 } },
        React.createElement(Lu, { name: 'pin', size: 14, style: { color: 'var(--ochre-600)' } }),
        'Prairie Rose Cannabis · ', React.createElement('strong', { style: { fontWeight: 600, color: 'var(--text-body)' } }, label)),
      React.createElement('div', { style: { display: 'flex', gap: 22, alignItems: 'center' } },
        React.createElement('span', { ref, style: { position: 'relative' } },
          React.createElement('a', { href: '#', onClick: e => { e.preventDefault(); setOpen(o => !o); }, 'aria-haspopup': 'menu', 'aria-expanded': open }, 'Switch store ▾'),
          open ? React.createElement('div', { role: 'menu', style: { position: 'absolute', right: 0, top: 'calc(100% + 10px)', width: 250, padding: 6, background: 'var(--white)', border: '1px solid var(--ivory-200)', borderRadius: 10, boxShadow: 'var(--shadow-md, 0 8px 24px rgba(0,0,0,.12))' } },
            React.createElement('div', { style: { padding: '6px 12px 8px', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' } }, 'Your stores'),
            opt(null, 'All stores', 'Combined view for the buyer account'),
            OF_STORES.map(x => opt(x.id, x.name, x.city + ', SK')),
            React.createElement('a', { href: 'Account.html#overview', style: { display: 'block', padding: '9px 12px 6px', marginTop: 4, borderTop: '1px solid var(--ivory-200)', fontSize: 13 } }, 'Manage stores & balances →')) : null),
        React.createElement('a', { href: '#' }, 'Talk to your rep'),
        React.createElement('a', { href: '#' }, 'Help'),
      ),
    ),
  );
}

function Header({ shopOpen, setShopOpen, cartCount, cartTotal, onCart }) {
  return React.createElement('header', { style: { position: 'sticky', top: 0, zIndex: 40, background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid var(--ivory-300)' } },
    React.createElement('div', { style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px', height: 76, display: 'flex', alignItems: 'center', gap: 28 } },
      React.createElement('span', { style: { flex: 'none', display: 'inline-flex' } }, React.createElement(window.OpenFieldsDesignSystem_f61653.Logo, { variant: 'primary', height: 26 })),
      React.createElement('button', {
        onClick: () => setShopOpen(v => !v),
        style: {
          display: 'inline-flex', alignItems: 'center', gap: 9, height: 44, padding: '0 20px',
          border: '1.5px solid var(--forest)', borderRadius: 'var(--radius-md)', cursor: 'pointer',
          background: shopOpen ? 'var(--forest)' : 'transparent', color: shopOpen ? 'var(--ivory)' : 'var(--forest)',
          fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 15, transition: 'background 180ms, color 180ms',
        },
      }, React.createElement(Lu, { name: 'menu', size: 17 }), 'Shop',
        React.createElement(Lu, { name: 'chevDown', size: 15, style: { transform: shopOpen ? 'rotate(180deg)' : 'none', transition: 'transform 180ms' } })),
      React.createElement('div', { style: { flex: 1, display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: '0 16px', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)', background: 'var(--white)' } },
        React.createElement(Lu, { name: 'search', size: 18, style: { color: 'var(--text-muted)' } }),
        React.createElement('input', { placeholder: 'Search producers, products, SKUs…', style: { flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--forest)' } }),
        React.createElement('kbd', { style: { fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--text-caption)', border: '1px solid var(--ivory-300)', borderRadius: 5, padding: '2px 7px' } }, '⌘K'),
      ),
      React.createElement('a', { href: '#', style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--forest)' } },
        React.createElement(Lu, { name: 'reorder', size: 18 }), React.createElement('span', { className: 'hdr-label' }, 'Reorder')),
      React.createElement('a', { href: 'Account.html', style: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, color: 'var(--forest)' } },
        React.createElement(Lu, { name: 'user', size: 18 }), React.createElement('span', { className: 'hdr-label' }, 'Account')),
      React.createElement('button', {
        onClick: onCart,
        style: { display: 'inline-flex', alignItems: 'center', gap: 10, height: 44, padding: '0 18px', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', background: 'var(--forest)', color: 'var(--ivory)', fontFamily: 'var(--font-sans)', fontSize: 14 },
      },
        React.createElement(Lu, { name: 'bag', size: 18 }),
        React.createElement('span', { style: { fontWeight: 600 } }, cartCount),
        React.createElement('span', { style: { opacity: 0.5 } }, '·'),
        React.createElement('span', { style: { fontWeight: 600, fontVariantNumeric: 'tabular-nums' } }, money(cartTotal)),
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
      style: {
        position: 'sticky', top: 114, zIndex: 35, overflow: 'hidden',
        maxHeight: open ? 540 : 0, transition: 'max-height 260ms cubic-bezier(0.22,0.61,0.36,1)',
      },
    },
      React.createElement('div', { style: { background: 'var(--white)', borderBottom: '1px solid var(--ivory-300)', boxShadow: '0 18px 40px rgba(13,33,27,0.10)' } },
        React.createElement('div', { style: { maxWidth: 1240, margin: '0 auto', padding: '20px 32px', borderBottom: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'center', gap: 12 } },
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
        React.createElement('div', { style: { maxWidth: 1240, margin: '0 auto', padding: '28px 32px 36px', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr) 280px', gap: 22 } },
          CATEGORIES.map(c => React.createElement('div', { key: c.key },
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid var(--ivory-200)' } },
              React.createElement('span', { style: { color: 'var(--forest)' } }, React.createElement(Lu, { name: (CAT_META[c.cat] || {}).glyph, size: 18, stroke: 1.5 })),
              React.createElement('span', { style: { fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 15, color: 'var(--forest)' } }, c.label),
            ),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 9 } },
              c.sub.map(s => React.createElement('a', { key: s, href: '#', style: { fontSize: 13.5, color: 'var(--text-body)' } }, s)),
              React.createElement('a', { href: '#', style: { fontSize: 12.5, color: 'var(--ochre-600)', fontWeight: 500, marginTop: 2, display: 'inline-flex', alignItems: 'center', gap: 4 } }, 'Shop all', React.createElement(Lu, { name: 'arrowR', size: 13 })),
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
  const subtotal = lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0);
  const MIN = 750;
  const pct = Math.min(100, Math.round((subtotal / MIN) * 100));
  return React.createElement(React.Fragment, null,
    React.createElement('div', { onClick: onClose, style: { position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(13,33,27,0.42)', backdropFilter: 'blur(2px)', WebkitBackdropFilter: 'blur(2px)', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity 260ms' } }),
    React.createElement('aside', {
      style: {
        position: 'fixed', top: 0, right: 0, height: '100%', width: 420, zIndex: 51, background: 'var(--white)',
        boxShadow: open ? '-18px 0 48px rgba(13,33,27,0.16)' : 'none', visibility: open ? 'visible' : 'hidden', display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)', transition: 'transform 300ms cubic-bezier(0.22,0.61,0.36,1)',
      },
    },
      React.createElement('div', { style: { padding: '24px 24px 18px', borderBottom: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' } },
        React.createElement('div', null,
          React.createElement('div', { className: 'of-eyebrow' }, 'Your order'),
          React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 26, letterSpacing: '-0.02em', color: 'var(--forest)', marginTop: 6 } }, lines.reduce((s, l) => s + l.qty, 0) + ' cases · ' + money(subtotal)),
        ),
        React.createElement('button', { onClick: onClose, style: { border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--forest)', padding: 4 } }, React.createElement(Lu, { name: 'x', size: 22 })),
      ),
      // min progress
      React.createElement('div', { style: { padding: '16px 24px', borderBottom: '1px solid var(--ivory-200)' } },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 8 } },
          React.createElement('span', null, money(MIN) + ' order minimum'),
          React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 5, color: pct >= 100 ? 'var(--status-positive)' : 'var(--ochre-600)', fontWeight: 500 } }, pct >= 100 ? React.createElement(Lu, { name: 'check', size: 14 }) : null, pct >= 100 ? 'Minimum met' : money(MIN - subtotal) + ' to go'),
        ),
        React.createElement('div', { style: { height: 5, borderRadius: 3, background: 'var(--ivory-200)', overflow: 'hidden' } },
          React.createElement('div', { style: { width: pct + '%', height: '100%', background: pct >= 100 ? 'var(--status-positive)' : 'var(--ochre)', transition: 'width 300ms' } })),
      ),
      React.createElement('div', { style: { flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 18 } },
        lines.map((l, i) => React.createElement('div', { key: i, style: { display: 'grid', gridTemplateColumns: '64px 1fr', gap: 14 } },
          React.createElement('div', { style: { borderRadius: 'var(--radius-md)', overflow: 'hidden' } }, React.createElement(ProductImage, { cat: l.p.cat, ratio: '1 / 1' })),
          React.createElement('div', null,
            React.createElement('div', { className: 'of-eyebrow', style: { fontSize: 10.5 } }, l.p.brand),
            React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 14.5, color: 'var(--forest)', margin: '2px 0 8px' } }, l.p.name),
            React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
              React.createElement(Stepper, { value: l.qty, onChange: (q) => setLines(ls => ls.map((x, j) => j === i ? { ...x, qty: q } : x).filter(x => x.qty > 0)), size: 'sm' }),
              React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 18, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(l.p.casePrice * l.qty)),
            ),
          ),
        )),
        lines.length === 0 && React.createElement('div', { style: { textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, padding: '40px 0' } }, 'Your order is empty.'),
      ),
      React.createElement('div', { style: { padding: 24, borderTop: '1px solid var(--ivory-200)', background: 'var(--ivory-200)' } },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 } },
          React.createElement('span', { style: { color: 'var(--text-muted)' } }, 'Subtotal'),
          React.createElement('span', { style: { fontWeight: 600, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums' } }, money(subtotal))),
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 16 } },
          React.createElement(Lu, { name: 'clock', size: 14 }), 'Estimated delivery Thursday, Jun 11'),
        React.createElement(window.OpenFieldsDesignSystem_f61653.Button, { variant: 'primary', size: 'lg', fullWidth: true, disabled: subtotal < MIN, iconRight: React.createElement(Lu, { name: 'arrowR', size: 19 }) }, 'Review & check out'),
      ),
    ),
  );
}

/* ============ Footer ============ */
function Footer() {
  return React.createElement('footer', { style: { background: 'var(--white)', borderTop: '1px solid var(--ivory-300)' } },
    React.createElement('div', { style: { maxWidth: 1240, margin: '0 auto', padding: '48px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 } },
      React.createElement(window.OpenFieldsDesignSystem_f61653.Logo, { variant: 'primary', height: 24 }),
      React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-caption)' } }, '© 2026 Open Fields Distribution · Wholesale portal for licensed retailers only'),
      React.createElement('div', { style: { display: 'flex', gap: 22, fontSize: 13.5 } },
        React.createElement('a', { href: '#' }, 'Order guide'),
        React.createElement('a', { href: '#' }, 'Delivery routes'),
        React.createElement('a', { href: '#' }, 'Support'),
      ),
    ),
  );
}

Object.assign(window, { CATEGORIES, OF_STORES, ofGetStore, ofSetStore, useOfStore, TopBar, Header, MegaMenu, CartDrawer, Footer });
