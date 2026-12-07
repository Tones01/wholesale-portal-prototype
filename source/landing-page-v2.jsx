// Open Fields — Wholesale Portal · Landing v2 (commercial · search-first, catalogue-forward)
const { useState, useRef, useEffect } = React;
const OFds = window.OpenFieldsDesignSystem_f61653;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#D8A94A",
  "cols": 4,
  "density": "standard",
  "heroScene": "prairie-hero.avif"
}/*EDITMODE-END*/;


/* ============ Wide promo banner ============ */
function PromoBanner({ accent }) {
  const [hover, setHover] = useState(false);
  return React.createElement('section', { style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px 64px' } },
    React.createElement('a', {
      href: '#reorder', onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false), className: 'of-promo',
      style: {
        display: 'grid', gridTemplateColumns: '1.4fr 1fr', alignItems: 'center', overflow: 'hidden',
        borderRadius: 'var(--radius-lg)', border: '1px solid var(--ivory-300)', background: 'var(--white)',
        transition: 'box-shadow 200ms', boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      },
    },
      React.createElement('div', { style: { padding: '40px 44px' } },
        React.createElement('div', { style: { height: 2, width: 40, background: accent, marginBottom: 18 } }),
        React.createElement('div', { className: 'of-eyebrow', style: { marginBottom: 12 } }, 'Restock reminder \u00b7 Wheatland Extracts'),
        React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 30, letterSpacing: '-0.02em', color: 'var(--forest)', lineHeight: 1.08, maxWidth: '20ch' } }, 'Your top-selling rosin is back \u2014 and shipping cold-pack this week.'),
        React.createElement('div', { style: { marginTop: 22, display: 'inline-flex' } },
          React.createElement(OFds.Button, { variant: 'accent', size: 'md', iconRight: React.createElement(Lu, { name: 'arrowR', size: 18 }) }, 'Reorder in one tap')),
      ),
      React.createElement('div', { style: { position: 'relative', height: '100%', minHeight: 220 } },
        React.createElement(ProductImage, { cat: 'Concentrate', height: '100%' }),
      ),
    ),
  );
}

/* ============ Shared v2 bits ============ */
const CAT_COUNTS = { flower: 312, vape: 186, preroll: 204, edibles: 158, beverages: 74, concentrate: 141, wellness: 92 };
const TOTAL_SKUS = Object.values(CAT_COUNTS).reduce((a, b) => a + b, 0);
const slotId = (p) => 'prod-' + p.brand.replace(/[^a-z0-9]/gi, '').toLowerCase() + '-' + PRODUCTS.indexOf(p);
const skuOf = (p) => 'OF-' + p.brand.split(' ').map(w => w[0]).join('').toUpperCase().replace(/[^A-Z]/g, '') + '-' + (1001 + PRODUCTS.indexOf(p));
function useCols(max, minW) {
  const [n, setN] = useState(max);
  useEffect(() => {
    const calc = () => setN(window.innerWidth < 760 ? max : Math.max(2, Math.min(max, Math.floor((Math.min(window.innerWidth, 1240) - 64 + 16) / (minW + 16)))));
    calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc);
  }, [max, minW]);
  return n;
}
const card = { background: 'var(--white)', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)' };

function Chip({ icon, children, active, onClick }) {
  const [h, setH] = useState(false);
  return React.createElement('button', {
    onClick, onMouseEnter: () => setH(true), onMouseLeave: () => setH(false),
    style: { display: 'inline-flex', alignItems: 'center', gap: 7, height: 34, padding: '0 13px', cursor: 'pointer', borderRadius: 999, border: '1px solid ' + (active || h ? 'var(--forest)' : 'var(--ivory-300)'), background: active ? 'var(--forest)' : 'var(--white)', color: active ? 'var(--ivory)' : 'var(--forest)', fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 13, whiteSpace: 'nowrap', transition: 'border-color 160ms, background 160ms' },
  }, icon && React.createElement(Lu, { name: icon, size: 14, stroke: 1.75 }), children);
}

function Thumb({ cat }) {
  const m = CAT_META[cat] || CAT_META.Flower;
  return React.createElement('div', { style: { aspectRatio: '1 / 1', background: m.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' } },
    React.createElement('div', { style: { width: '46%', aspectRatio: '1 / 1', borderRadius: '50%', background: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: m.ink } },
      React.createElement(Lu, { name: m.glyph, size: 20, stroke: 1.5 })));
}

function RailHeadV2({ eyebrow, title, count, cta, href }) {
  return React.createElement('div', { style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20, paddingBottom: 14, borderBottom: '1px solid var(--ivory-300)' } },
    React.createElement('div', null,
      eyebrow && React.createElement('div', { className: 'of-eyebrow', style: { marginBottom: 6 } }, eyebrow),
      React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: 12 } },
        React.createElement('h2', { style: { fontFamily: 'var(--font-sans)', fontWeight: 400, fontSize: 24, letterSpacing: '-0.015em', lineHeight: 1.1, color: 'var(--forest)', margin: 0 } }, title),
        count && React.createElement('span', { style: { fontSize: 13, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' } }, count)),
    ),
    href && React.createElement('a', { href, style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 500, color: 'var(--forest)', whiteSpace: 'nowrap' } }, cta || 'View all', React.createElement(Lu, { name: 'arrowR', size: 15 })),
  );
}

/* ============ Finder hero ============ */
const QUICK_HREF = { 'In stock now': {}, 'New this week': { tag: 'New' }, 'On sale': { sale: '1' }, 'Under $300 / case': { sort: 'price' }, 'Exclusive to Open Fields': { tag: 'Exclusive' }, 'Ships Thursday': {} };
const QUICK = [['In stock now', 'check'], ['New this week', 'sparkle'], ['On sale', 'flame'], ['Under $300 / case', 'bag'], ['Exclusive to Open Fields', 'pin'], ['Ships Thursday', 'truck']];

function FinderHero({ accent, scene, onCart }) {
  return React.createElement('section', { style: { maxWidth: 1240, margin: '0 auto', padding: '28px 32px 8px' } },
    React.createElement('div', { className: 'of-hero', style: { position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', minHeight: 420, display: 'flex', alignItems: 'flex-end', background: 'var(--forest)' } },
      React.createElement('img', { src: 'assets/' + scene, alt: '', style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' } }),
      React.createElement('div', { 'aria-hidden': true, style: { position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(13,33,27,0.82) 0%, rgba(13,33,27,0.55) 48%, rgba(13,33,27,0.15) 100%)' } }),
      React.createElement('span', { 'aria-hidden': true, style: { position: 'absolute', top: 22, left: 22, width: 20, height: 20, borderTop: '2px solid ' + accent, borderLeft: '2px solid ' + accent } }),
      React.createElement('div', { className: 'of-hero-in', style: { position: 'relative', padding: '48px 44px 44px', maxWidth: 620, color: 'var(--ivory)', display: 'flex', flexDirection: 'column', gap: 18 } },
        React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 10 } },
          React.createElement(OFds.Badge, { tone: 'ochre', variant: 'solid' }, 'Ends Friday'),
          React.createElement('span', { style: { fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ivory-70)', fontWeight: 600 } }, 'Featured deal \u00b7 North 40 Farms')),
        React.createElement('h1', { className: 'of-hero-h', style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 46, lineHeight: 1.04, letterSpacing: '-0.03em', margin: 0, color: 'var(--ivory)', textWrap: 'balance' } }, 'Buy 5 cases, get 1 free.'),
        React.createElement('p', { style: { fontSize: 16, lineHeight: 1.5, color: 'var(--ivory-70)', margin: 0, maxWidth: '44ch' } }, '18 SKUs \u2014 whole flower, smalls and pre-rolls. Cases from $300, on Thursday\u2019s route.'),
        React.createElement('div', { style: { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginTop: 6 } },
          React.createElement(OFds.Button, { variant: 'accent', size: 'lg', iconRight: React.createElement(Lu, { name: 'arrowR', size: 19 }), onClick: () => { location.href = ofFlower({ producer: 'North 40 Farms' }); } }, 'Shop the deal'),
          React.createElement('a', { href: ofFlower({ producer: 'North 40 Farms' }), style: { color: 'var(--ivory)', fontSize: 15, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 6 } }, 'View all North 40 SKUs', React.createElement(Lu, { name: 'arrowR', size: 16 }))),
      ),
    ),
    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 16 } },
      React.createElement('span', { className: 'of-eyebrow', style: { fontSize: 11, marginRight: 4 } }, 'Quick filters'),
      QUICK.map(([l, ic]) => React.createElement(Chip, { key: l, icon: ic, onClick: () => { location.href = ofFlower(QUICK_HREF[l]); } }, l)),
      React.createElement('a', { href: ofFlower(), style: { marginLeft: 'auto', fontSize: 13.5, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' } }, 'All producers A\u2013Z', React.createElement(Lu, { name: 'arrowR', size: 14 }))),
  );
}

/* ============ Category tiles ============ */
function CategoryStrip({ onOpen }) {
  return React.createElement('section', { style: { maxWidth: 1240, margin: '0 auto', padding: '40px 32px 48px' } },
    React.createElement('div', { className: 'of-cat-strip', style: { display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 12 } },
      CATEGORIES.map(c => {
        const m = CAT_META[c.cat];
        return React.createElement('a', {
          key: c.key, href: c.key === 'flower' ? 'Flower Category.html' : '#', onClick: (e) => { if (c.key === 'flower') return; e.preventDefault(); onOpen(); },
          style: { ...card, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', color: 'var(--forest)', transition: 'border-color 160ms, box-shadow 200ms' }, className: 'cat-tile',
          onMouseEnter: (e) => { e.currentTarget.style.borderColor = 'var(--forest)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; },
          onMouseLeave: (e) => { e.currentTarget.style.borderColor = 'var(--ivory-300)'; e.currentTarget.style.boxShadow = 'none'; },
        },
          React.createElement('div', { style: { width: 40, height: 40, flex: 'none', borderRadius: '50%', background: m.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', color: m.ink } }, React.createElement(Lu, { name: m.glyph, size: 20, stroke: 1.5 })),
          React.createElement('div', { style: { minWidth: 0 } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 14, lineHeight: 1.2 } }, c.label),
            React.createElement('div', { style: { fontSize: 12, color: 'var(--text-muted)', marginTop: 2, fontVariantNumeric: 'tabular-nums' } }, CAT_COUNTS[c.key] + ' SKUs')),
        );
      }),
    ),
  );
}

/* ============ Featured collections (catalogue-style) ============ */
const COLLECTIONS = [
  { title: 'Solventless drop', by: 'Wheatland Extracts', count: 11, range: '$520\u2013$592 / case', items: [2, 7, 6, 0], tag: 'Landed Jun 8' },
  { title: 'Value cases under $300', by: 'Multiple producers', count: 24, range: '$240\u2013$300 / case', items: [5, 8, 1, 3], tag: null },
  { title: 'Exclusive to Open Fields', by: '6 producers', count: 9, range: '$288\u2013$640 / case', items: [4, 8, 6, 0], tag: 'Exclusive' },
  { title: 'Your top sellers', by: 'Prairie Rose \u00b7 last 90 days', count: 12, range: '$300\u2013$560 / case', items: [0, 2, 4, 1], tag: 'Reorder' },
];

function CollectionCard({ c }) {
  const [hover, setHover] = useState(false);
  return React.createElement('a', {
    href: '#' + c.id, onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { ...card, overflow: 'hidden', display: 'flex', flexDirection: 'column', color: 'var(--forest)', transition: 'box-shadow 200ms, transform 200ms', boxShadow: hover ? 'var(--shadow-md)' : 'none', transform: hover ? 'translateY(-2px)' : 'none' },
  },
    React.createElement('div', { style: { position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, background: 'var(--white)', borderBottom: '1px solid var(--ivory-300)' } },
      [0, 1, 2, 3].map(i => React.createElement(Thumb, { key: i, cat: (c.items[i % c.items.length] || {}).cat || 'Flower' })),
      c.tag && React.createElement('div', { style: { position: 'absolute', top: 10, left: 10 } }, React.createElement(OFds.Badge, { tone: c.tag === 'Exclusive' ? 'ochre' : 'forest', variant: 'solid', style: { fontSize: 11 } }, c.tag))),
    React.createElement('div', { style: { padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 4, flex: 1 } },
      React.createElement('div', { className: 'of-eyebrow', style: { fontSize: 11 } }, c.by),
      React.createElement('div', { style: { fontWeight: 500, fontSize: 17, lineHeight: 1.2, letterSpacing: '-0.01em' } }, c.title),
      React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 4, fontVariantNumeric: 'tabular-nums' } }, c.count + ' SKUs \u00b7 ' + c.range),
      React.createElement('span', { style: { marginTop: 'auto', paddingTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 500 } }, 'Browse ' + c.count + ' SKUs', React.createElement(Lu, { name: 'arrowR', size: 15 }))),
  );
}

function CollectionsBand() {
  const n = useCols(4, 210);
  const [merch] = useMerch();
  const tiles = homeCollections(merch).filter(c => c.tile).map(c => {
    const items = collectionProducts(c, merch).map(cardProductFor);
    const cases = items.map(p => p.casePrice);
    return { id: c.id, title: c.title, by: c.eyebrow, count: items.length, items, tag: (c.rules || []).some(r => r.field === 'sale') ? 'Sale' : null,
      range: items.length ? money(Math.min(...cases)) + '–' + money(Math.max(...cases)) + ' / case' : 'No products yet' };
  }).filter(t => t.count);
  if (!tiles.length) return null;
  const shown = tiles.slice(0, n === 3 ? 3 : 4);
  return React.createElement('section', { style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px 56px' } },
    React.createElement(RailHeadV2, { eyebrow: 'Curated for your shelf', title: 'Featured collections', count: shown.length + ' collections · ' + shown.reduce((t, c) => t + c.count, 0) + ' SKUs', cta: 'All collections' }),
    React.createElement('div', { className: 'of-scroll-row', style: { display: 'grid', gridTemplateColumns: 'repeat(' + n + ', 1fr)', gap: 16 } },
      shown.map(c => React.createElement(CollectionCard, { key: c.id, c })),
    ),
  );
}
const PRODUCERS = [
  ['North 40 Farms', 'Rosthern, SK', 18, 'Flower \u00b7 Pre-Roll'],
  ['Wheatland Extracts', 'Regina, SK', 14, 'Concentrate \u00b7 Vape'],
  ['Coulee Craft', 'Swift Current, SK', 22, 'Pre-Roll \u00b7 Beverages'],
  ['Great Plains Co.', 'Winnipeg, MB', 16, 'Edibles'],
  ['Borealis Botanicals', 'Brandon, MB', 9, 'Wellness'],
  ['Riverbend Farms', 'Yorkton, SK', 12, 'Flower'],
  ['Sunfield Vapor Co.', 'Steinbach, MB', 11, 'Vape'],
  ['Red River Cultivars', 'Winnipeg, MB', 8, 'Flower \u00b7 Smalls'],
];

const PRODUCER_FLOWER = { 'North 40 Farms': 'North 40 Farms', 'Coulee Craft': 'Coulee Craft', 'Great Plains Co.': 'Great Plains', 'Borealis Botanicals': 'Borealis', 'Riverbend Farms': 'Riverbend Farms' };
function ProducerGrid() {
  const n = useCols(4, 220);
  return React.createElement('section', { style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px 64px' } },
    React.createElement(RailHeadV2, { eyebrow: 'Shop by producer', title: 'Producers', count: '62 licensed producers', cta: 'All producers A\u2013Z', href: ofFlower() }),
    React.createElement('div', { className: 'of-prod-grid', style: { display: 'grid', gridTemplateColumns: 'repeat(' + n + ', minmax(0, 1fr))', gap: 12 } },
      PRODUCERS.slice(0, n * 2).map(([name, loc, skus, cats]) => React.createElement('a', {
        key: name, href: PRODUCER_FLOWER[name] ? ofFlower({ producer: PRODUCER_FLOWER[name] }) : '#', 'data-demo': PRODUCER_FLOWER[name] ? undefined : 'producer',
        style: { ...card, padding: '14px 16px', display: 'grid', gridTemplateColumns: '1fr auto', gap: 4, color: 'var(--forest)', transition: 'border-color 160ms' },
        onMouseEnter: (e) => { e.currentTarget.style.borderColor = 'var(--forest)'; },
        onMouseLeave: (e) => { e.currentTarget.style.borderColor = 'var(--ivory-300)'; },
      },
        React.createElement('div', { style: { fontWeight: 600, fontSize: 14.5 } }, name),
        React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } }, skus + ' SKUs'),
        React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', gridColumn: '1 / -1', display: 'flex', gap: 6, whiteSpace: 'nowrap', overflow: 'hidden' } },
          React.createElement('span', null, loc), React.createElement('span', { style: { color: 'var(--ivory-300)' } }, '\u00b7'), React.createElement('span', null, cats)),
      )),
    ),
  );
}

/* ============ Product card + rail ============ */
/* ============ Store-grid ordering (one control everywhere: sizes x stores) ============ */
const LAST_SIZE = { 'Prairie Haze': '3.5 g', 'Northern Lights': '7 g' };
const slugify = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
function cardModel(p) {
  const f = (window.FLOWER_SEED || []).find(x => x.name === p.name);
  if (f) return { id: f.id, sku: f.sku, producer: f.producer, sale: f.variants[0].sale || 0, saleEnd: f.variants[0].saleEnd || '', vs: f.variants.map(v => {
    const eff = (v.your !== '' && !isNaN(Number(v.your))) ? Number(v.your) : Number(v.reg);
    return { size: v.size, unit: eff, reg: Number(v.reg), perCase: v.cs, casePrice: Math.round(eff * v.cs * 100) / 100, stock: v.stock };
  }) };
  const m = /(\d+)\s*cs/.exec(p.stock || '');
  return { id: 'lp-' + slugify(p.name), sku: skuOf(p), producer: p.brand, sale: p.sale || 0, saleEnd: p.saleEnd || '', vs: [{ size: p.size, unit: p.unit, reg: p.reg || p.unit, perCase: parseInt(p.caseSize, 10) || 0, casePrice: p.casePrice, stock: m ? Number(m[1]) : 60 }] };
}
const cellKey = (m, v, st) => m.id + '|' + v.size + '|' + st.id;

function QtyCell({ id, label, value, onSet, inCart }) {
  const set = n => onSet(Math.max(0, Math.round(Number(n) || 0)));
  return React.createElement('div', { className: 'oc-cell' + (inCart ? ' oc-in' : '') },
    React.createElement('label', { htmlFor: id, className: 'oc-lbl' },
      inCart && React.createElement(Lu, { name: 'check', size: 11 }), React.createElement('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis' } }, label)),
    React.createElement('div', { className: 'oc-box' },
      React.createElement('button', { type: 'button', className: 'oc-btn', tabIndex: -1, 'aria-label': 'One fewer case for ' + label, onClick: () => set(value - 1) }, '−'),
      React.createElement('input', { id, className: 'oc-in-put', type: 'text', inputMode: 'numeric', autoComplete: 'off', placeholder: '0', value: value ? String(value) : '',
        onChange: e => set(e.target.value.replace(/\D/g, '')), onFocus: e => e.target.select(),
        onKeyDown: e => { if (e.key === 'ArrowUp' || e.key === '+') { e.preventDefault(); set(value + 1); } if (e.key === 'ArrowDown' || e.key === '-') { e.preventDefault(); set(value - 1); } } }),
      React.createElement('button', { type: 'button', className: 'oc-btn', tabIndex: -1, 'aria-label': 'One more case for ' + label, onClick: () => set(value + 1) }, '+')));
}

function ProductCardV2({ p, density }) {
  const m = React.useMemo(() => cardModel(p), [p]);
  const [lines] = useSharedLines();
  const [picked] = useOfStores();
  const startIdx = Math.max(0, m.vs.findIndex(v => v.size === LAST_SIZE[p.name]));
  const [vi, setVi] = useState(startIdx);
  const [hover, setHover] = useState(false);
  const [note, setNote] = useState('');
  const [said, setSaid] = useState('');
  const v = m.vs[vi] || m.vs[0];
  const stores = OF_STORES.filter(st => picked.includes(st.id));
  const q = (vv, st) => { const l = lines.find(x => x.p.key === cellKey(m, vv, st)); return l ? l.qty : 0; };
  const sizeTotal = vv => OF_STORES.reduce((t, st) => t + q(vv, st), 0);
  const tagTone = { New: 'sage', Restock: 'dusty', Sale: 'ochre', Low: 'neutral' };
  const low = v.stock <= 8;
  const compact = density === 'compact';
  const tRef = React.useRef(null);
  const flash = t => { setNote(t); clearTimeout(tRef.current); tRef.current = setTimeout(() => setNote(''), 2600); };
  const lineFor = st => ({ p: { key: cellKey(m, v, st), store: st.id, sku: m.sku, brand: m.producer, name: p.name + ' · ' + v.size, cat: p.cat, casePrice: v.casePrice } });
  function setCell(st, n) {
    const others = OF_STORES.reduce((t, s) => t + (s.id === st.id ? 0 : q(v, s)), 0);
    const val = Math.min(n, Math.max(0, v.stock - others));
    if (val < n) flash('Only ' + v.stock + ' cases left across your stores');
    ofCartSetQty(lineFor(st), val);
    setSaid(val ? val + (val === 1 ? ' case' : ' cases') + ' of ' + p.name + ' ' + v.size + ' for ' + st.name + ' in your cart' : p.name + ' ' + v.size + ' removed for ' + st.name);
  }
  const firstFilled = stores.find(st => q(v, st) > 0);
  const canCopy = stores.length > 1 && firstFilled && stores.some(st => q(v, st) !== q(v, firstFilled));
  const allPicked = stores.length === OF_STORES.length;
  function copyAll() {
    const elsewhere = OF_STORES.reduce((t, st) => t + (stores.includes(st) ? 0 : q(v, st)), 0);
    const want = q(v, firstFilled), per = Math.min(want, Math.floor(Math.max(0, v.stock - elsewhere) / stores.length));
    if (per < want) flash('Only ' + v.stock + ' cases left, so each store gets ' + per);
    stores.forEach(st => ofCartSetQty(lineFor(st), per));
    setSaid(per + ' cases of ' + p.name + ' ' + v.size + ' for ' + (allPicked ? 'every store' : stores.map(st => st.name).join(' and ')));
  }
  const fid = 'oc-' + m.id + '-' + slugify(v.size);
  return React.createElement('div', {
    onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: { ...card, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: compact ? 'row' : 'column', transition: 'box-shadow 200ms, transform 200ms', boxShadow: hover ? 'var(--shadow-md)' : 'none', transform: hover ? 'translateY(-2px)' : 'none' },
  },
    React.createElement('div', { style: { position: 'relative', width: compact ? 120 : 'auto', flex: 'none', borderRight: compact ? '1px solid var(--ivory-200)' : 'none' } },
      React.createElement('div', { style: { position: 'relative', aspectRatio: compact ? undefined : '4 / 3', height: compact ? '100%' : 'auto', minHeight: compact ? 170 : undefined } },
        React.createElement(ProductImage, { cat: p.cat, ratio: '4 / 3', height: '100%' })),
      React.createElement(InCartPill, { id: m.id, style: { position: 'absolute', top: 10, left: 10 } }),
      p.tag && React.createElement('div', { style: { position: 'absolute', top: 10, right: 10 } }, React.createElement(OFds.Badge, { tone: tagTone[p.tag] || 'forest', variant: 'solid', style: { fontSize: 11 } }, p.tag))),
    React.createElement('div', { style: { padding: compact ? 14 : 16, display: 'flex', flexDirection: 'column', gap: 5, flex: 1, minWidth: 0 } },
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', gap: 8 } },
        React.createElement('div', { className: 'of-eyebrow', style: { fontSize: 11 } }, p.brand),
        React.createElement('span', { style: { fontSize: 11, color: 'var(--text-caption)', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } }, m.sku)),
      React.createElement('div', { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 } },
        React.createElement('div', { style: { fontWeight: 500, fontSize: 16, lineHeight: 1.2, color: 'var(--forest)', letterSpacing: '-0.01em' } }, p.name),
        m.id.indexOf('lp-') !== 0 && React.createElement(FavHeart, { id: m.id, name: p.name, size: 30, style: { marginTop: -4 } })),
      React.createElement('div', { style: { fontSize: 12.5, color: 'var(--text-muted)', display: 'flex', gap: '2px 8px', flexWrap: 'wrap', lineHeight: 1.5, whiteSpace: 'nowrap' } },
        [(CAT_META[p.cat] || {}).label || p.cat, p.strain, 'THC ' + p.thc].concat(m.vs.length > 1 ? [] : [v.size]).map((t, i) => React.createElement(React.Fragment, { key: i }, i > 0 && React.createElement('span', { style: { color: 'var(--ivory-300)' } }, '·'), React.createElement('span', null, t)))),
      m.vs.length > 1 && React.createElement('div', { role: 'group', 'aria-label': 'Size', style: { display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 } },
        m.vs.map((vv, i) => { const on = i === vi, n = sizeTotal(vv);
          return React.createElement('button', { key: vv.size, type: 'button', 'aria-pressed': on, onClick: () => setVi(i), className: 'oc-chip' + (on ? ' on' : '') },
            vv.size, n > 0 && React.createElement('span', { className: 'oc-badge', 'aria-label': n + ' cases in cart' }, n)); })),
      m.vs.length > 1 && LAST_SIZE[p.name] && React.createElement('div', { style: { fontSize: 11.5, color: 'var(--text-muted)' } }, 'Opened on ' + LAST_SIZE[p.name] + ', your last order'),
      React.createElement('div', { style: { marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--ivory-200)', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'end', gap: 8 } },
        React.createElement('div', null,
          React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' } },
            React.createElement('span', { style: { fontSize: 21, fontWeight: 400, color: 'var(--forest)', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' } }, money(v.casePrice)),
            React.createElement('span', { style: { fontSize: 12, color: 'var(--text-muted)' } }, '/ case'),
            v.unit < v.reg && React.createElement('span', { style: { fontSize: 11, fontWeight: 600, color: 'var(--ochre-600)' } }, m.sale ? 'Sale \u2212' + m.sale + '%' : 'Your price')),
          React.createElement('div', { style: { fontSize: 12, color: 'var(--text-caption)', fontVariantNumeric: 'tabular-nums' } },
            v.unit < v.reg && React.createElement('s', { style: { marginRight: 6 } }, money(v.reg)),
            money(v.unit) + ' / unit · ' + v.perCase + ' / case'),
          m.sale > 0 && m.saleEnd && React.createElement('div', { style: { fontSize: 11.5, fontWeight: 600, color: 'var(--ochre-600)', marginTop: 2 } }, 'Sale ends ' + shortDay(m.saleEnd))),
        React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 500, color: low ? 'var(--ochre-600)' : 'var(--status-positive)', whiteSpace: 'nowrap' } },
          React.createElement('span', { style: { width: 6, height: 6, borderRadius: '50%', background: 'currentColor' } }), low ? 'Low · ' + v.stock + ' cs' : v.stock + ' cs in stock')),
      React.createElement('div', { className: 'oc-grid', style: { gridTemplateColumns: 'repeat(' + stores.length + ', minmax(0, 1fr))' } },
        stores.map(st => React.createElement(QtyCell, { key: st.id, id: fid + '-' + st.id, label: stores.length === 1 ? 'Cases for ' + st.name : st.name, value: q(v, st), inCart: q(v, st) > 0, onSet: n => setCell(st, n) }))),
      (note || canCopy) && React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, minHeight: 22 } },
        note ? React.createElement('span', { role: 'status', style: { fontSize: 12, color: 'var(--ochre-600)', fontWeight: 500 } }, note) : React.createElement('span'),
        canCopy && React.createElement('button', { type: 'button', className: 'oc-copy', onClick: copyAll }, 'Copy ' + firstFilled.name + ' to ' + (allPicked ? 'all stores' : stores.length === 2 ? stores.find(st => st !== firstFilled).name : 'the others'))),
      React.createElement('span', { className: 'oc-sr', 'aria-live': 'polite' }, said),
    ),
  );
}

function OrderingFor() {
  const [ids, setIds] = useOfStores();
  const all = ids.length === OF_STORES.length;
  const chip = (on, label, onClick, extra) => React.createElement('button', { key: label, type: 'button', 'aria-pressed': on, onClick, ...extra,
    style: { display: 'inline-flex', alignItems: 'center', gap: 7, height: 34, padding: '0 13px', borderRadius: 999, cursor: extra && extra.disabled ? 'default' : 'pointer', font: 'inherit', fontSize: 13.5, fontWeight: 600, border: '1.5px solid ' + (on ? 'var(--forest)' : 'var(--ivory-300)'), background: on ? 'var(--forest)' : 'var(--white)', color: on ? 'var(--ivory)' : 'var(--forest)', whiteSpace: 'nowrap' } },
    on && React.createElement(Lu, { name: 'check', size: 14, stroke: 2.6 }), label);
  return React.createElement('section', { style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px 28px' } },
    React.createElement('div', { className: 'of-ofor', style: { display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', padding: '14px 18px', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)', background: 'var(--ivory)' } },
      React.createElement('span', { style: { fontSize: 13.5, fontWeight: 600, color: 'var(--forest)' } }, 'Ordering for'),
      React.createElement('div', { role: 'group', 'aria-label': 'Stores you are ordering for', className: 'of-ofor-seg', style: { display: 'inline-flex', gap: 6, flexWrap: 'wrap' } },
        OF_STORES.map(st => { const on = ids.includes(st.id), last = on && ids.length === 1;
          return chip(on, st.name, () => setIds(on ? ids.filter(x => x !== st.id) : ids.concat(st.id)), { disabled: last, title: last ? 'Keep at least one store ticked' : st.city + ', SK' }); }),
        !all && React.createElement('button', { type: 'button', className: 'oc-copy', onClick: () => setIds(OF_STORES.map(st => st.id)), style: { marginLeft: 4 } }, 'Select all')),
      React.createElement('span', { style: { fontSize: 13, color: 'var(--text-muted)', flex: '1 1 260px' } },
        ids.length === 1 ? 'Every product shows one box for this store.' : 'Every product shows a box for each ticked store.', ' Type a case count and it goes straight to your cart.')));
}

// Products the buyer saved with the heart. Same cards as every other rail, so ordering works the same way.
function favCard(f) {
  const lp = (window.PRODUCTS || []).find(p => p.name === f.name);
  if (lp) return lp;
  const v = f.variants[0], eff = (v.your !== '' && !isNaN(Number(v.your))) ? Number(v.your) : Number(v.reg);
  return { brand: f.producer, name: f.name, cat: 'Flower', strain: f.type, thc: f.thc, size: v.size, caseSize: v.cs + ' / case', casePrice: Math.round(eff * v.cs * 100) / 100, unit: eff, tag: null, stock: v.stock <= 8 ? 'Low \u00b7 ' + v.stock + ' cs' : 'In stock' };
}
function FavouritesRail({ cols, density }) {
  const [favs] = useOfFavs();
  const items = favs.map(id => (window.FLOWER_SEED || []).find(f => f.id === id)).filter(Boolean).map(favCard);
  if (!items.length) return React.createElement('section', { id: 'favourites', style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px 64px', scrollMarginTop: 96 } },
    React.createElement(RailHeadV2, { eyebrow: 'Saved with the heart', title: 'Your favourites' }),
    React.createElement('p', { style: { fontSize: 14, color: 'var(--text-muted)', margin: 0 } }, 'Tap the heart on any product and it shows up here, ready to order.'));
  return React.createElement(Rail, { id: 'favourites', eyebrow: 'Saved with the heart', title: 'Your favourites', count: items.length + ' SKUs', href: 'Account.html#planner', items, cols, density });
}
function Rail({ id, eyebrow, title, count, items, cols, density, href }) {
  const fit = useCols(cols, density === 'compact' ? 340 : 240);
  const n = density === 'compact' ? Math.max(2, Math.min(fit, cols - 1)) : fit;
  return React.createElement('section', { id, style: { maxWidth: 1240, margin: '0 auto', padding: '0 32px 64px', scrollMarginTop: 96 } },
    React.createElement(RailHeadV2, { eyebrow, title, count, cta: 'View all', href }),
    React.createElement('div', { className: 'of-scroll-row', style: { display: 'grid', gridTemplateColumns: 'repeat(' + n + ', 1fr)', gap: 16 } },
      items.slice(0, n).map((p, i) => React.createElement(ProductCardV2, { key: i, p, density })),
    ),
  );
}

/* ============ App ============ */
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const { accent, cols, density, heroScene } = t;
  const [shopOpen, setShopOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lines, setLines] = useSharedLines();
  const [merch] = useMerch();
  const railHref = c => { if (c.type !== 'smart' || (c.rules || []).length !== 1) return null; const r = c.rules[0]; return r.field === 'tag' ? ofFlower({ tag: r.value }) : r.field === 'sale' ? ofFlower({ sale: '1' }) : r.field === 'producer' ? ofFlower({ producer: r.value }) : null; };
  const homeRails = homeCollections(merch).map(c => ({ ...c, href: railHref(c), items: collectionProducts(c, merch).map(cardProductFor) })).filter(c => c.items.length);
  useEffect(() => { if (location.hash.length > 1) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60); } }, []);
  const cartCount = lines.reduce((s, l) => s + l.qty, 0);
  const cartTotal = lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0);



  return React.createElement(React.Fragment, null,
    React.createElement(TopBar, null),
    React.createElement(Header, { shopOpen, setShopOpen, cartCount, cartTotal, onCart: () => setCartOpen(true) }),
    React.createElement(MegaMenu, { open: shopOpen, onClose: () => setShopOpen(false), accent }),
    React.createElement('main', null,
      React.createElement(FinderHero, { accent, scene: heroScene, onCart: () => setCartOpen(true) }),
      React.createElement(CategoryStrip, { onOpen: () => setShopOpen(true) }),
      React.createElement(CollectionsBand, null),
      React.createElement(OrderingFor, null),
      React.createElement(Rail, { id: 'reorder', eyebrow: 'Based on your last six orders', title: 'Reorder your regulars', count: '48 SKUs', items: PRODUCTS.slice(0, 4), cols, density }),
      React.createElement(FavouritesRail, { cols, density }),
      homeRails[0] && React.createElement(Rail, { key: homeRails[0].id, id: homeRails[0].id, eyebrow: homeRails[0].eyebrow, title: homeRails[0].title, count: homeRails[0].items.length + ' SKUs', href: homeRails[0].href, items: homeRails[0].items, cols, density }),
      React.createElement(ProducerGrid, null),
      React.createElement(PromoBanner, { accent }),
      homeRails.slice(1).map(c => React.createElement(Rail, { key: c.id, id: c.id, eyebrow: c.eyebrow, title: c.title, count: c.items.length + ' SKUs', href: c.href, items: c.items, cols, density })),
    ),
    React.createElement(Footer, null),
    React.createElement(CartDrawer, { open: cartOpen, onClose: () => setCartOpen(false), lines, setLines }),
    React.createElement(TweaksPanel, null,
      React.createElement(TweakSection, { label: 'Accent' }),
      React.createElement(TweakColor, { label: 'Accent line', value: accent, options: ['#D8A94A', '#B8C7B2', '#A9BBC2', '#0D211B'], onChange: (v) => setTweak('accent', v) }),
      React.createElement(TweakSection, { label: 'Hero photo' }),
      React.createElement(TweakSelect, { label: 'Scene', value: heroScene, options: [
        { value: 'prairie-hero.avif', label: 'Prairie fields' },
      ], onChange: (v) => setTweak('heroScene', v) }),
      React.createElement(TweakSection, { label: 'Product grid' }),
      React.createElement(TweakRadio, { label: 'Cards per row', value: cols, options: [3, 4], onChange: (v) => setTweak('cols', v) }),
      React.createElement(TweakRadio, { label: 'Card layout', value: density, options: ['standard', 'compact'], onChange: (v) => setTweak('density', v) }),
    ),
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
