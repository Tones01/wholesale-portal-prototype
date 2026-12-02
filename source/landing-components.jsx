// Open Fields — Wholesale Portal · shared hi-fi components (Direction C)
// Airy, white, editorial B2B. UI chrome uses inline Lucide paths at 1.75 stroke;
// the 9 brand glyphs come from the DS Icon. Palette + type from Open Fields tokens.

const { useState, useMemo } = React;
const OF = window.OpenFieldsDesignSystem_f61653;

/* ---------- Lucide UI icons (round caps, 1.75) ---------- */
const LUCIDE = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  chevDown: '<path d="m6 9 6 6 6-6"/>',
  chevRight: '<path d="m9 18 6-6-6-6"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  reorder: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowUpR: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  sparkle: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0Z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  percent: '<line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  arrowDown: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',

  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
  wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  cookie: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  cup: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2"/><path d="M10 2v2"/><path d="M14 2v2"/>',
};

function Lu({ name, size = 20, stroke = 1.75, style }) {
  const d = LUCIDE[name];
  if (!d) return null;
  return React.createElement('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round',
    style: { display: 'block', flex: 'none', ...style },
    dangerouslySetInnerHTML: { __html: d },
  });
}

/* ---------- Product catalog (independent prairie producers) ---------- */
const CAT_META = {
  Flower:      { glyph: 'sprout',  tint: 'var(--sage-200)',  ink: 'var(--forest)', label: 'Dried Flower' },
  Vape:        { glyph: 'wind',    tint: 'var(--dusty-200)', ink: 'var(--forest)', label: 'Vape' },
  'Pre-Roll':  { glyph: 'flame',   tint: 'var(--ochre-100)', ink: 'var(--ochre-600)', label: 'Pre-Roll' },
  Edibles:     { glyph: 'cookie',  tint: 'var(--ivory-200)', ink: 'var(--forest)', label: 'Edibles' },
  Concentrate: { glyph: 'droplet', tint: 'var(--dusty-200)', ink: 'var(--forest)', label: 'Concentrate' },
  Wellness:    { glyph: 'heart',   tint: 'var(--sage-200)',  ink: 'var(--forest)', label: 'Wellness' },
  Beverages:   { glyph: 'cup',     tint: 'var(--dusty-200)', ink: 'var(--forest)', label: 'Beverage' },
};

const PRODUCTS = [
  { brand: 'North 40 Farms',       name: 'Prairie Haze', cat: 'Flower',      strain: 'Sativa', thc: '22.4%', size: '3.5g', caseSize: '24 / case', casePrice: 384, unit: 16, tag: 'New',    stock: 'In stock' },
  { brand: 'Coulee Craft',         name: 'Riverbend Kush Pre-Rolls',    cat: 'Pre-Roll',    strain: 'Indica', thc: '25.1%', size: '5×0.5g', caseSize: '30 / case', casePrice: 450, unit: 15, tag: null,     stock: 'In stock' },
  { brand: 'Wheatland Extracts',   name: 'Live Rosin — Golden Wheat',   cat: 'Concentrate', strain: 'Hybrid', thc: '74.8%', size: '1g', caseSize: '20 / case', casePrice: 520, unit: 26, tag: 'Low',    stock: 'Low · 6 cs' },
  { brand: 'Borealis Botanicals',  name: 'Calm CBN Softgels 20:1',      cat: 'Wellness',    strain: 'Hybrid', thc: '2%',    size: '30 ct', caseSize: '12 / case', casePrice: 324, unit: 27, tag: null,     stock: 'In stock' },
  { brand: 'Great Plains Co.',     name: 'Saskatoon Berry Gummies',     cat: 'Edibles',     strain: 'Hybrid', thc: '10mg', size: '10 ct', caseSize: '40 / case', casePrice: 640, unit: 16, tag: 'Restock', stock: 'In stock' },
  { brand: 'Riverbend Farms',      name: 'Northern Lights',    cat: 'Flower',      strain: 'Indica', thc: '20.9%', size: '7g', caseSize: '20 / case', casePrice: 300, unit: 15, tag: 'Sale',   stock: 'In stock' },
  { brand: 'Sunfield Vapor Co.',     name: 'Lemon Coulee Live Pod',       cat: 'Vape',        strain: 'Sativa', thc: '84.2%', size: '1g', caseSize: '20 / case', casePrice: 560, unit: 28, tag: 'New',    stock: 'In stock' },
  { brand: 'Wheatland Extracts',   name: 'Badlands Diamonds',           cat: 'Concentrate', strain: 'Indica', thc: '89.1%', size: '1g', caseSize: '16 / case', casePrice: 592, unit: 37, tag: null,     stock: 'Low · 4 cs' },
  { brand: 'Coulee Craft',         name: 'Prairie Sparkling — Grapefruit', cat: 'Beverages', strain: 'Sativa', thc: '5mg', size: '355ml', caseSize: '24 / case', casePrice: 288, unit: 12, tag: 'New', stock: 'In stock' },
];

function money(n) { const whole = Math.abs(n - Math.round(n)) < 0.005; return '$' + n.toLocaleString('en-CA', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: whole ? 0 : 2 }); }

/* ---------- Branded product image (circle-crop device, no photo needed) ---------- */
function ProductImage({ cat, height = 'auto', ratio = '4 / 3' }) {
  const m = CAT_META[cat] || CAT_META.Flower;
  return React.createElement('div', {
    style: {
      aspectRatio: height === 'auto' ? ratio : undefined, height,
      width: '100%', background: m.tint, position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
  },
    // circle crop
    React.createElement('div', {
      style: {
        width: '52%', aspectRatio: '1 / 1', borderRadius: '50%', background: 'var(--white)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: m.ink,
        boxShadow: '0 1px 0 rgba(13,33,27,0.04)',
      },
    }, React.createElement(Lu, { name: m.glyph, size: 40, stroke: 1.4 })),
    // ochre corner bracket accent
    React.createElement('span', {
      'aria-hidden': true,
      style: { position: 'absolute', top: 12, left: 12, width: 12, height: 12, borderTop: '2px solid var(--ochre)', borderLeft: '2px solid var(--ochre)' },
    }),
  );
}

/* ---------- Quantity stepper ---------- */
function Stepper({ value, onChange, size = 'md' }) {
  const h = size === 'sm' ? 30 : 34;
  const btn = {
    width: h, height: h, border: 'none', background: 'transparent', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--forest)',
  };
  return React.createElement('div', {
    style: {
      display: 'inline-flex', alignItems: 'stretch', height: h,
      border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-md)',
      background: 'var(--white)',
    },
  },
    React.createElement('button', { style: { ...btn, opacity: value === 0 ? 0.35 : 1 }, onClick: () => onChange(Math.max(0, value - 1)) }, React.createElement(Lu, { name: 'minus', size: 15 })),
    React.createElement('div', { style: { minWidth: h, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 15, color: 'var(--forest)', fontVariantNumeric: 'tabular-nums', borderLeft: '1px solid var(--ivory-300)', borderRight: '1px solid var(--ivory-300)' } }, value),
    React.createElement('button', { style: btn, onClick: () => onChange(value + 1) }, React.createElement(Lu, { name: 'plus', size: 15 })),
  );
}

/* ---------- Product card ---------- */
function ProductCard({ p, onAdd }) {
  const [qty, setQty] = useState(0);
  const [hover, setHover] = useState(false);
  const tagTone = { New: 'sage', Restock: 'dusty', Sale: 'ochre', Low: 'neutral' };
  return React.createElement('div', {
    onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false),
    style: {
      background: 'var(--white)', border: '1px solid var(--ivory-300)', borderRadius: 'var(--radius-lg)',
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      transition: 'box-shadow 200ms cubic-bezier(0.22,0.61,0.36,1), transform 200ms',
      boxShadow: hover ? 'var(--shadow-md)' : 'none', transform: hover ? 'translateY(-2px)' : 'none',
    },
  },
    React.createElement('div', { style: { position: 'relative' } },
      React.createElement(ProductImage, { cat: p.cat, ratio: '1 / 1' }),
      p.tag && React.createElement('div', { style: { position: 'absolute', top: 12, right: 12 } },
        React.createElement(OF.Badge, { tone: tagTone[p.tag] || 'forest', variant: 'solid', style: { fontSize: 11 } }, p.tag)),
    ),
    React.createElement('div', { style: { padding: 18, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 } },
      React.createElement('div', { className: 'of-eyebrow', style: { fontSize: 11 } }, p.brand),
      React.createElement('div', null,
        React.createElement('div', { style: { fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 17, lineHeight: 1.2, color: 'var(--forest)', letterSpacing: '-0.01em' } }, p.name),
        React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', marginTop: 2 } }, (CAT_META[p.cat] || {}).label || p.cat),
      ),
      React.createElement('div', { style: { fontSize: 13, color: 'var(--text-muted)', display: 'flex', gap: 10, flexWrap: 'wrap' } },
        React.createElement('span', null, p.strain),
        React.createElement('span', { style: { color: 'var(--ivory-300)' } }, '·'),
        React.createElement('span', null, 'THC ' + p.thc),
        React.createElement('span', { style: { color: 'var(--ivory-300)' } }, '·'),
        React.createElement('span', null, p.size),
      ),
      React.createElement('div', { style: { marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' } },
        React.createElement('div', null,
          React.createElement('div', { style: { fontSize: 22, fontWeight: 300, color: 'var(--forest)', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' } }, money(p.casePrice)),
          React.createElement('div', { style: { fontSize: 12, color: 'var(--text-caption)', fontVariantNumeric: 'tabular-nums' } }, money(p.unit) + '/unit · ' + p.caseSize),
        ),
        React.createElement('span', { style: { fontSize: 11, color: p.stock.startsWith('Low') ? 'var(--ochre-600)' : 'var(--status-positive)', fontWeight: 500 } }, p.stock),
      ),
      React.createElement('div', { style: { marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 } },
        React.createElement(Stepper, { value: qty, onChange: setQty, size: 'sm' }),
        React.createElement(OF.Button, { variant: 'primary', size: 'sm', style: { flex: 1, justifyContent: 'center' }, onClick: () => onAdd(p, Math.max(1, qty)) }, 'Add to order'),
      ),
    ),
  );
}

/* ---------- Section rail header ---------- */
function RailHead({ eyebrow, title }) {
  return React.createElement('div', { style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 22 } },
    React.createElement('div', null,
      eyebrow && React.createElement('div', { className: 'of-eyebrow', style: { marginBottom: 8 } }, eyebrow),
      React.createElement('h2', { style: { fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 30, letterSpacing: '-0.02em', lineHeight: 1.05, color: 'var(--forest)', margin: 0 } }, title),
    ),
    React.createElement('a', { href: '#', style: { display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 500, color: 'var(--forest)', whiteSpace: 'nowrap' } },
      'View all', React.createElement(Lu, { name: 'arrowR', size: 15 })),
  );
}

Object.assign(window, {
  Lu, ProductImage, ProductCard, Stepper, RailHead,
  CAT_META, PRODUCTS, money, LUCIDE,
});
