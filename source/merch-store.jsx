// Open Fields: merchandising store shared by the back office and the buyer portal.
// Tags, sale prices and collections live here (saved in this browser for the prototype).
// On load it applies active sales and tags to the buyer-side product data, so every page agrees.

const MERCH_KEY = 'of-merch-v1';
const DAY = 864e5;
const isoDay = t => new Date(t).toISOString().slice(0, 10);
const todayISO = () => isoDay(Date.now());

/* ---------- One catalogue across both product lists ---------- */
function ofCatalogBuild() {
  const out = [];
  (window.FLOWER_SEED || []).forEach(f => out.push({
    id: f.id, sku: f.sku, name: f.name, brand: f.producer, cat: 'Flower', strain: f.type, thc: f.thc,
    sizes: f.variants.map(v => ({ size: v.size, reg: Number(v.reg), perCase: v.cs, stock: v.stock })), baseTags: (f.tags || []).slice(),
  }));
  (window.PRODUCTS || []).forEach((p, i) => {
    if (out.some(x => x.name === p.name)) return;
    const m = /(\d+)\s*cs/.exec(p.stock || '');
    out.push({ id: 'lp-' + String(p.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), sku: 'OF-' + (1001 + i), name: p.name, brand: p.brand, cat: p.cat, strain: p.strain, thc: p.thc,
      sizes: [{ size: p.size, reg: Number(p.unit), perCase: parseInt(p.caseSize, 10) || 0, stock: m ? Number(m[1]) : 60 }], baseTags: p.tag && p.tag !== 'Low' ? [p.tag] : [] });
  });
  return out;
}
const OF_CATALOG = ofCatalogBuild();

/* ---------- Seed data (first visit, or after a reset) ---------- */
function merchSeed() {
  const now = Date.now();
  const productTags = {};
  OF_CATALOG.forEach(p => { productTags[p.id] = p.baseTags.slice(); });
  const add = (name, tag) => { const p = OF_CATALOG.find(x => x.name === name); if (p && !productTags[p.id].includes(tag)) productTags[p.id].push(tag); };
  ['Prairie Haze', 'Coulee Cookies', 'Live Rosin — Golden Wheat', 'Badlands Diamonds'].forEach(n => add(n, 'Exclusive'));
  ['Northern Lights', 'Saskatoon Berry Gummies', 'Riverbend Kush Pre-Rolls'].forEach(n => add(n, 'Restock'));
  const id = n => (OF_CATALOG.find(x => x.name === n) || {}).id;
  const sales = {};
  const sale = (n, pct, from, to, funded) => { const k = id(n); if (k) sales[k] = { pct, start: isoDay(now + from * DAY), end: isoDay(now + to * DAY), funded }; };
  sale('Prairie Haze', 15, -2, 3, 'Supplier');
  sale('Riverbend Kush Pre-Rolls', 10, -1, 6, 'Open Fields');
  sale('Lemon Coulee Live Pod', 20, -3, 2, 'Supplier');
  sale('Wheat King', 12, -1, 9, 'Supplier');
  sale('Saskatoon Berry Gummies', 15, 4, 11, 'Supplier');
  sale('Grasslands Gelato', 10, -20, -6, 'Open Fields');
  return {
    tags: ['New', 'Restock', 'Exclusive', 'Local', 'Craft', 'Limited', 'Value', 'CBD'],
    productTags, sales,
    collections: [
      { id: 'c-new', title: 'New this week', eyebrow: 'Just landed', type: 'smart', match: 'all', rules: [{ field: 'tag', value: 'New' }], ids: [], sort: 'az', home: true, tile: true, status: 'active', start: '', end: '' },
      { id: 'c-sale', title: 'On sale', eyebrow: 'Limited time', type: 'smart', match: 'all', rules: [{ field: 'sale', value: 'yes' }], ids: [], sort: 'discount', home: true, tile: true, status: 'active', start: '', end: '' },
      { id: 'c-exclusive', title: 'Exclusive to Open Fields', eyebrow: 'Only in Saskatchewan here', type: 'smart', match: 'all', rules: [{ field: 'tag', value: 'Exclusive' }], ids: [], sort: 'az', home: true, tile: true, status: 'active', start: '', end: '' },
      { id: 'c-restock', title: 'Back in stock', eyebrow: 'Restocked', type: 'smart', match: 'all', rules: [{ field: 'tag', value: 'Restock' }], ids: [], sort: 'az', home: false, tile: false, status: 'active', start: '', end: '' },
      { id: 'c-holiday', title: 'Holiday gift packs', eyebrow: 'Seasonal', type: 'manual', match: 'all', rules: [], ids: [id('Saskatoon Berry Gummies'), id('Calm CBN Softgels 20:1'), id('Prairie Sparkling — Grapefruit')].filter(Boolean), sort: 'manual', home: true, tile: true, status: 'active', start: isoDay(now + 5 * DAY), end: isoDay(now + 30 * DAY) },
    ],
  };
}

/* ---------- Load and save ---------- */
let merchMem = null;
function merchGet() {
  if (merchMem) return merchMem;
  try { const v = JSON.parse(localStorage.getItem(MERCH_KEY) || 'null'); if (v && v.collections && v.tags) merchMem = v; } catch (e) {}
  if (!merchMem) merchMem = merchSeed();
  return merchMem;
}
function merchSet(next) {
  merchMem = next;
  try { localStorage.setItem(MERCH_KEY, JSON.stringify(next)); } catch (e) {}
  window.dispatchEvent(new CustomEvent('of-merch-change'));
}
function merchReset() { try { localStorage.removeItem(MERCH_KEY); } catch (e) {} merchMem = null; merchSet(merchGet()); }
function useMerch() {
  const [m, setM] = React.useState(merchGet);
  React.useEffect(() => {
    const h = () => setM(merchGet());
    const s = e => { if (e.key === MERCH_KEY) { merchMem = null; h(); } };
    window.addEventListener('of-merch-change', h); window.addEventListener('storage', s);
    return () => { window.removeEventListener('of-merch-change', h); window.removeEventListener('storage', s); };
  }, []);
  const update = React.useCallback(fn => merchSet(fn(JSON.parse(JSON.stringify(merchGet())))), []);
  return [m, update];
}

/* ---------- Questions the UI asks ---------- */
function saleStatus(s, today) {
  if (!s || !s.pct) return 'none';
  const t = today || todayISO();
  if (s.start && t < s.start) return 'scheduled';
  if (s.end && t > s.end) return 'ended';
  return 'live';
}
function activeSale(id, m) { const s = (m || merchGet()).sales[id]; return saleStatus(s) === 'live' ? s : null; }
function tagsOf(id, m) { return ((m || merchGet()).productTags[id]) || []; }
function salePrice(reg, pct) { return Math.round(reg * (1 - pct / 100) * 100) / 100; }
function collectionLive(c, today) {
  if (c.status !== 'active') return false;
  const t = today || todayISO();
  if (c.start && t < c.start) return false;
  if (c.end && t > c.end) return false;
  return true;
}
function collectionState(c) {
  if (c.status !== 'active') return 'Draft';
  const t = todayISO();
  if (c.start && t < c.start) return 'Scheduled';
  if (c.end && t > c.end) return 'Ended';
  return 'Active';
}
const RULE_FIELDS = [['tag', 'Tag'], ['category', 'Category'], ['producer', 'Producer'], ['sale', 'On sale']];
function ruleMatch(p, r, m) {
  if (r.field === 'tag') return tagsOf(p.id, m).includes(r.value);
  if (r.field === 'category') return p.cat === r.value;
  if (r.field === 'producer') return p.brand === r.value;
  if (r.field === 'sale') return !!activeSale(p.id, m) === (r.value !== 'no');
  return false;
}
function collectionProducts(c, m) {
  m = m || merchGet();
  let list;
  if (c.type === 'manual') list = (c.ids || []).map(id => OF_CATALOG.find(p => p.id === id)).filter(Boolean);
  else {
    const rules = c.rules || [];
    list = rules.length ? OF_CATALOG.filter(p => { const r = rules.map(x => ruleMatch(p, x, m)); return c.match === 'any' ? r.some(Boolean) : r.every(Boolean); }) : [];
  }
  const low = p => Math.min(...p.sizes.map(s => s.reg));
  if (c.sort === 'az') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  if (c.sort === 'price-asc') list = list.slice().sort((a, b) => low(a) - low(b));
  if (c.sort === 'price-desc') list = list.slice().sort((a, b) => low(b) - low(a));
  if (c.sort === 'discount') list = list.slice().sort((a, b) => ((m.sales[b.id] || {}).pct || 0) - ((m.sales[a.id] || {}).pct || 0));
  return list;
}
function homeCollections(m) { m = m || merchGet(); return m.collections.filter(c => c.home && collectionLive(c)); }

/* ---------- Apply tags and live sales to the buyer-side data ---------- */
function merchApply() {
  const m = merchGet();
  if (window.FL_TAGS) { FL_TAGS.length = 0; m.tags.forEach(t => FL_TAGS.push(t)); }
  if (window.TAG_TONE) m.tags.forEach(t => { if (!TAG_TONE[t]) TAG_TONE[t] = t === 'Exclusive' ? 'ochre' : t === 'Restock' ? 'dusty' : 'neutral'; });
  (window.FLOWER_SEED || []).forEach(f => {
    f.tags = tagsOf(f.id, m).slice();
    const s = activeSale(f.id, m);
    f.variants.forEach(v => {
      if (v.baseYour === undefined) v.baseYour = v.your;
      v.your = v.baseYour; v.sale = 0; v.saleEnd = '';
      if (s) { const sp = salePrice(Number(v.reg), s.pct); const yours = v.baseYour !== '' && !isNaN(Number(v.baseYour)) ? Number(v.baseYour) : Infinity; v.your = Math.min(sp, yours); v.sale = s.pct; v.saleEnd = s.end; }
    });
  });
  (window.PRODUCTS || []).forEach(p => {
    const c = OF_CATALOG.find(x => x.name === p.name); if (!c) return;
    if (p.baseUnit === undefined) { p.baseUnit = p.unit; p.baseCase = p.casePrice; }
    const s = activeSale(c.id, m), tags = tagsOf(c.id, m);
    p.reg = p.baseUnit; p.unit = s ? salePrice(p.baseUnit, s.pct) : p.baseUnit;
    p.casePrice = s ? Math.round(p.unit * (parseInt(p.caseSize, 10) || 1) * 100) / 100 : p.baseCase;
    p.sale = s ? s.pct : 0; p.saleEnd = s ? s.end : '';
    p.tag = s ? 'Sale' : (tags.find(t => t !== 'Exclusive') || tags[0] || null);
  });
}
merchApply();
window.addEventListener('of-merch-change', merchApply);

// A card-shaped product (what the home page rails render) for any catalogue entry.
function cardProductFor(c) {
  const lp = (window.PRODUCTS || []).find(p => p.name === c.name);
  if (lp) return lp;
  const f = (window.FLOWER_SEED || []).find(x => x.id === c.id);
  const v = f ? f.variants[0] : null, s = c.sizes[0];
  const tags = tagsOf(c.id), sale = activeSale(c.id);
  return { brand: c.brand, name: c.name, cat: c.cat, strain: c.strain, thc: c.thc, size: s.size, caseSize: s.perCase + ' / case',
    casePrice: v ? Math.round((v.your !== '' && !isNaN(Number(v.your)) ? Number(v.your) : s.reg) * s.perCase * 100) / 100 : s.reg * s.perCase,
    unit: s.reg, tag: sale ? 'Sale' : (tags.find(t => t !== 'Exclusive') || tags[0] || null), stock: s.stock <= 8 ? 'Low · ' + s.stock + ' cs' : 'In stock' };
}
const shortDay = iso => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) : '';

Object.assign(window, { OF_CATALOG, merchGet, merchSet, merchReset, useMerch, saleStatus, activeSale, tagsOf, salePrice, collectionLive, collectionState, collectionProducts, homeCollections, RULE_FIELDS, cardProductFor, shortDay, todayISO, isoDay });
