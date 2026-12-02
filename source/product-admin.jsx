// Open Fields back office: Catalogue (read only).
// Products come in from the master catalogue. They go live on the portal when stock is received in D365
// and hide again when they sell out. Staff don't add, publish or archive here; they check what buyers see and tag.

const CT_DAY = 864e5;
const ctDay = off => new Date(Date.now() + off * CT_DAY).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
const ctMoney = n => '$' + Number(n).toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const CT_CAT = { 'Pre-Roll': 'Pre-rolls', Concentrate: 'Concentrates', Vape: 'Vapes' };
const ctCat = c => CT_CAT[c] || c;

// In the master catalogue but not on the portal yet: on an open PO, or sold through and waiting on a restock.
const CT_EXTRA = [
  { id: 'mc-cypress-hills-og', sku: 'OF-FL-1442', name: 'Cypress Hills OG', brand: 'North 40 Farms', cat: 'Flower', strain: 'Indica', thc: '23–26%', state: 'incoming', po: 'PO-10486', eta: 3,
    sizes: [{ size: '3.5 g', reg: 17, perCase: 24, stock: 0, inbound: 40 }, { size: '7 g', reg: 31, perCase: 20, stock: 0, inbound: 24 }] },
  { id: 'mc-wascana-mints', sku: 'OF-ED-5133', name: 'Wascana Mint Chews', brand: 'Great Plains Co.', cat: 'Edibles', strain: 'Hybrid', thc: '10mg', state: 'incoming', po: 'PO-10490', eta: 6,
    sizes: [{ size: '10 ct', reg: 14, perCase: 40, stock: 0, inbound: 30 }] },
  { id: 'mc-sparkling-lime', sku: 'OF-BV-7252', name: 'Prairie Sparkling — Lime', brand: 'Coulee Craft', cat: 'Beverages', strain: 'Sativa', thc: '5mg', state: 'incoming', po: 'PO-10493', eta: 10,
    sizes: [{ size: '355ml', reg: 12, perCase: 24, stock: 0, inbound: 50 }] },
  { id: 'mc-harvest-moon', sku: 'OF-FL-1099', name: 'Harvest Moon', brand: 'Riverbend Farms', cat: 'Flower', strain: 'Hybrid', thc: '20–24%', state: 'soldout', po: 'PO-10495', eta: 8, soldOn: -1,
    sizes: [{ size: '28 g', reg: 89, perCase: 8, stock: 0, inbound: 16 }] },
];

const CT_STATE = {
  live: ['Live', 'live', 'Received and in stock. Buyers can order it.'],
  incoming: ['Incoming', 'scheduled', 'In the master catalogue and on an open PO. Goes live when the warehouse receives it.'],
  soldout: ['Sold out', 'ended', 'Hidden from buyers. Comes back on its own when the next PO is received.'],
};

const CT_LOG = [
  { when: 'Today · 9:42', what: 'Received PO-10477', detail: 'Liquid Imagination 7 g and 28 g went live', tone: 'live' },
  { when: 'Today · 6:00', what: 'Master catalogue sync', detail: '3 new products added as Incoming', tone: 'scheduled' },
  { when: 'Yesterday', what: 'Sold out', detail: 'Harvest Moon 28 g hidden until PO-10495 is received', tone: 'ended' },
  { when: ctDay(-2), what: 'Price update from D365', detail: '4 SKUs, effective on the next order', tone: 'neutral' },
];

function ctBuild() {
  const live = OF_CATALOG.map(p => ({ ...p, state: 'live', sizes: p.sizes.map(s => ({ ...s, inbound: 0 })) }));
  return live.concat(CT_EXTRA);
}
const ctOnHand = p => p.sizes.reduce((a, s) => a + (s.stock || 0), 0);
const ctInbound = p => p.sizes.reduce((a, s) => a + (s.inbound || 0), 0);

/* ------------------------------ how it flows ------------------------------ */
function CtFlow() {
  const step = (n, title, text, tone) => <div style={{ flex: '1 1 220px', display: 'flex', gap: 12, alignItems: 'flex-start', padding: '14px 16px' }}>
    <span style={{ width: 26, height: 26, borderRadius: '50%', background: mSoft, color: mInk, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{n}</span>
    <span><span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: mInk }}>{title}<MPill tone={tone[1]}>{tone[0]}</MPill></span><span style={{ display: 'block', fontSize: 13, color: mMuted, marginTop: 3, lineHeight: 1.45 }}>{text}</span></span>
  </div>;
  return <section style={{ ...mCard, display: 'flex', flexWrap: 'wrap', marginBottom: 20 }} aria-label="How products reach the portal">
    {step(1, 'Added to the master catalogue', 'The data team sets it up once. It lands here as Incoming.', CT_STATE.incoming)}
    {step(2, 'Received in D365', 'The warehouse receives the PO and the product goes live for buyers.', CT_STATE.live)}
    {step(3, 'Last case ships', 'It hides itself, then comes back on the next receipt.', CT_STATE.soldout)}
  </section>;
}

/* ------------------------------ detail drawer ------------------------------ */
function CtDrawer({ p, merch, onToggleTag, onClose }) {
  React.useEffect(() => { const k = e => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const st = CT_STATE[p.state];
  const tags = (merch.productTags[p.id]) || [];
  const sale = merch.sales[p.id], saleSt = saleStatus(sale);
  const cols = p.state === 'live' ? merch.collections.filter(c => collectionProducts(c, merch).some(x => x.id === p.id)) : [];
  const fact = (l, v) => <div><div className="of-eyebrow" style={{ fontSize: 10.5 }}>{l}</div><div style={{ fontSize: 14, color: mInk, marginTop: 3 }}>{v}</div></div>;
  const head = (t, src) => <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}><span style={{ fontSize: 15, fontWeight: 600, color: mInk }}>{t}</span>{src && <span style={{ fontSize: 12, color: mMuted }}>{src}</span>}</div>;
  return <React.Fragment>
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(13,33,27,.42)', zIndex: 50 }} />
    <aside role="dialog" aria-modal="true" aria-label={p.name} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 560, maxWidth: '100vw', background: 'var(--white)', zIndex: 51, display: 'flex', flexDirection: 'column', boxShadow: '-18px 0 48px rgba(13,33,27,.16)' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid ' + mSoft, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}><span style={{ fontSize: 24, fontWeight: 300, color: mInk }}>{p.name}</span><MPill tone={st[1]}>{st[0]}</MPill></div>
          <div style={{ fontSize: 13.5, color: mMuted, marginTop: 4 }}>{p.brand} · {ctCat(p.cat)} · {p.sku}</div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: mInk }}><Lu name="x" size={22} /></button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontSize: 13.5, color: 'var(--text-body)', lineHeight: 1.5, padding: '12px 14px', borderRadius: 'var(--radius-md)', background: 'var(--ivory)' }}>
          {st[2]}{p.state !== 'live' && <span> {p.po} is due {ctDay(p.eta)}.</span>}
        </div>
        <section>
          {head('Product', 'From the master catalogue')}
          <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px', border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', padding: 16 }}>
            {fact('Producer', p.brand)}{fact('Category', ctCat(p.cat))}
            {fact('Strain type', p.strain || '—')}{fact('THC', p.thc || '—')}
          </div>
        </section>
        <section>
          {head('Sizes, price and stock', 'From D365')}
          <div className="bo-scroll" style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 70px 80px 80px 80px', gap: 10, padding: '9px 14px', minWidth: 440, ...mHeadRow }}>
              <span>Size</span><span style={{ textAlign: 'right' }}>Case</span><span style={{ textAlign: 'right' }}>Base/ea</span><span style={{ textAlign: 'right' }}>On hand</span><span style={{ textAlign: 'right' }}>On PO</span>
            </div>
            {p.sizes.map((s, i) => <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 70px 80px 80px 80px', gap: 10, padding: '10px 14px', minWidth: 440, borderTop: '1px solid ' + mSoft, fontSize: 13.5, color: mInk, fontVariantNumeric: 'tabular-nums' }}>
              <span style={{ fontWeight: 500 }}>{s.size}</span>
              <span style={{ textAlign: 'right' }}>{s.perCase}/cs</span>
              <span style={{ textAlign: 'right' }}>{ctMoney(s.reg)}</span>
              <span style={{ textAlign: 'right', color: s.stock === 0 ? mMuted : s.stock <= 8 ? '#7A5314' : mInk, fontWeight: s.stock && s.stock <= 8 ? 600 : 400 }}>{s.stock} cs</span>
              <span style={{ textAlign: 'right', color: s.inbound ? mInk : mMuted }}>{s.inbound ? s.inbound + ' cs' : '—'}</span>
            </div>)}
          </div>
          <div style={{ fontSize: 12.5, color: mMuted, marginTop: 8 }}>Retailer pricing groups and trade agreements apply on top of the base price at checkout.</div>
        </section>
        <section>
          {head('On the portal', 'Set by your team')}
          <div style={{ fontSize: 13, fontWeight: 600, color: mInk, marginBottom: 8 }}>Tags {p.state !== 'live' && <span style={{ fontWeight: 400, color: mMuted }}>· show up once it goes live</span>}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
            {merch.tags.map(t => { const on = tags.includes(t);
              return <button key={t} type="button" aria-pressed={on} onClick={() => onToggleTag(p.id, t)} style={{ height: 30, padding: '0 12px', borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, border: '1px solid ' + (on ? mInk : mLine), background: on ? mInk : 'var(--white)', color: on ? 'var(--ivory)' : mInk, display: 'inline-flex', alignItems: 'center', gap: 5 }}>{on && <Lu name="check" size={13} stroke={2.4} />}{t}</button>; })}
          </div>
          <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px' }}>
            {fact('Sale price', saleSt === 'none' ? 'None' : saleSt === 'live' ? sale.pct + '% off until ' + shortDay(sale.end) : saleSt === 'scheduled' ? sale.pct + '% off from ' + shortDay(sale.start) : 'Ended ' + shortDay(sale.end))}
            {fact('In collections', cols.length ? cols.map(c => c.title).join(', ') : 'None')}
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 14, flexWrap: 'wrap', fontSize: 13.5, fontWeight: 600 }}>
            <a href="Merchandising.html#sales">Sale prices →</a><a href="Merchandising.html#collections">Collections →</a>
          </div>
        </section>
      </div>
      <div style={{ padding: '14px 24px', borderTop: '1px solid ' + mSoft, display: 'flex', gap: 10, alignItems: 'center', background: 'var(--ivory-200)' }}>
        <span style={{ fontSize: 12.5, color: mMuted, flex: 1 }}>Product details are fixed at the source and flow through on the next sync.</span>
        {p.state === 'live' && <a href={/^f\d/.test(p.id) ? 'Product Detail.html?id=' + p.id : 'Wholesale Landing v2.html'} style={{ fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap' }}>View as buyer →</a>}
      </div>
    </aside>
  </React.Fragment>;
}

/* ------------------------------ page ------------------------------ */
function CatalogueApp() {
  const products = React.useMemo(ctBuild, []);
  const [merch, updateMerch] = useMerch();
  const [filter, setFilter] = React.useState('all');
  const [cat, setCat] = React.useState('all');
  const [q, setQ] = React.useState('');
  const [open, setOpen] = React.useState(null);
  const [toast, toastEl] = useToast();
  const toggleTag = (id, t) => updateMerch(m => { const cur = m.productTags[id] || []; m.productTags[id] = cur.includes(t) ? cur.filter(x => x !== t) : cur.concat(t); return m; });
  const cats = Array.from(new Set(products.map(p => ctCat(p.cat))));
  const count = k => products.filter(p => p.state === k).length;
  const low = products.filter(p => p.state === 'live' && p.sizes.some(s => s.stock > 0 && s.stock <= 8)).length;
  const rows = products.filter(p => (filter === 'all' || (filter === 'low' ? p.state === 'live' && p.sizes.some(s => s.stock > 0 && s.stock <= 8) : p.state === filter))
    && (cat === 'all' || ctCat(p.cat) === cat)
    && (!q || (p.name + ' ' + p.brand + ' ' + p.sku).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => ['incoming', 'soldout', 'live'].indexOf(a.state) - ['incoming', 'soldout', 'live'].indexOf(b.state) || a.name.localeCompare(b.name));
  const stat = (k, n, l, sub) => <button type="button" onClick={() => setFilter(filter === k ? 'all' : k)} style={{ all: 'unset', cursor: 'pointer', ...mCard, padding: '16px 18px', boxShadow: filter === k ? 'inset 0 0 0 2px var(--forest)' : 'none' }}>
    <div className="of-eyebrow" style={{ fontSize: 11 }}>{l}</div>
    <div style={{ fontSize: 30, fontWeight: 300, color: mInk, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
    <div style={{ fontSize: 12.5, color: mMuted }}>{sub}</div>
  </button>;
  const COLS = 'minmax(0,1.7fr) minmax(0,1.1fr) 110px 100px 110px 110px minmax(0,1.3fr) 20px';
  const live = open ? products.find(p => p.id === open) : null;
  return <React.Fragment>
    <MTopBar label="Catalogue" note="Master catalogue and D365 · synced 4 min ago" />
    <MHeader active="Catalogue" />
    <main style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 32px 64px' }}>
      <MHead eyebrow="Back office · read only" title="Catalogue" sub="Products come in from the master catalogue. They go live when the warehouse receives them in D365 and hide when they sell out, so there's nothing to add, publish or archive here. Use it to check what buyers can see and to tag products."
        actions={<MBtn onClick={() => toast('Catalogue is up to date')}><Lu name="reorder" size={16} />Sync now</MBtn>} />
      <CtFlow />
      <div className="bo-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {stat('live', count('live'), 'Live', 'Buyers can order these')}
        {stat('low', low, 'Running low', '8 cases or fewer on a size')}
        {stat('incoming', count('incoming'), 'Incoming', 'Go live when received')}
        {stat('soldout', count('soldout'), 'Sold out', 'Hidden until restocked')}
      </div>
      <div className="ct-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 300px', gap: 20, alignItems: 'start' }}>
        <section style={mCard}>
          <div style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', borderBottom: '1px solid ' + mSoft }}>
            <MSeg label="Show" value={filter} onChange={setFilter} options={[['all', 'All'], ['live', 'Live'], ['low', 'Running low'], ['incoming', 'Incoming'], ['soldout', 'Sold out']]} />
            <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category" style={{ ...mInput, paddingRight: 8 }}>
              <option value="all">All categories</option>{cats.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <input style={{ ...mInput, flex: '1 1 200px' }} placeholder="Search product, producer, SKU" value={q} onChange={e => setQ(e.target.value)} aria-label="Search catalogue" />
          </div>
          <div className="bo-scroll">
            <div className="ct-row" style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '10px 18px', ...mHeadRow }}>
              <span>Product</span><span>Producer</span><span>Category</span><span style={{ textAlign: 'right' }}>From/ea</span><span style={{ textAlign: 'right' }}>On hand</span><span>Status</span><span>On the portal</span><span></span>
            </div>
            {rows.map(p => { const st = CT_STATE[p.state], tags = merch.productTags[p.id] || [], sale = activeSale(p.id, merch);
              const isLow = p.state === 'live' && p.sizes.some(s => s.stock > 0 && s.stock <= 8);
              return <button type="button" key={p.id} className="ct-row" onClick={() => setOpen(p.id)} style={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '12px 18px', alignItems: 'center', borderTop: '1px solid ' + mSoft }}>
                <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: mInk, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</span><span style={{ fontSize: 12, color: mMuted }}>{p.sku} · {p.sizes.map(s => s.size).join(', ')}</span></span>
                <span style={{ fontSize: 13.5, color: 'var(--text-body)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.brand}</span>
                <span style={{ fontSize: 13.5, color: 'var(--text-body)' }}>{ctCat(p.cat)}</span>
                <span style={{ fontSize: 14, fontWeight: 600, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: mInk }}>{ctMoney(Math.min(...p.sizes.map(s => s.reg)))}</span>
                <span style={{ fontSize: 13.5, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: p.state === 'live' ? (isLow ? '#7A5314' : mInk) : mMuted, fontWeight: isLow ? 600 : 400 }}>{p.state === 'live' ? ctOnHand(p) + ' cs' : ctInbound(p) + ' cs on PO'}</span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'flex-start' }}><MPill tone={st[1]}>{st[0]}</MPill>{p.state !== 'live' && <span style={{ fontSize: 11.5, color: mMuted }}>Due {ctDay(p.eta)}</span>}</span>
                <span style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>{sale && <MPill tone="sale">−{sale.pct}%</MPill>}{tags.slice(0, 3).map(t => <MPill key={t} tone="neutral">{t}</MPill>)}{tags.length > 3 && <span style={{ fontSize: 12, color: mMuted, alignSelf: 'center' }}>+{tags.length - 3}</span>}{!sale && !tags.length && <span style={{ fontSize: 12.5, color: 'var(--text-caption)' }}>No tags</span>}</span>
                <span style={{ color: mMuted }}><Lu name="chevRight" size={16} /></span>
              </button>; })}
            {!rows.length && <div style={{ padding: 22, fontSize: 14, color: mMuted }}>No products in this view.</div>}
          </div>
          <div style={{ padding: '10px 18px', borderTop: '1px solid ' + mSoft, fontSize: 12.5, color: mMuted }}>Showing {rows.length} of {products.length} products</div>
        </section>
        <aside style={{ ...mCard, padding: '16px 18px' }} aria-label="Recent sync activity">
          <div style={{ fontSize: 15, fontWeight: 600, color: mInk, marginBottom: 12 }}>Recent activity</div>
          {CT_LOG.map((l, i) => <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderTop: i ? '1px solid ' + mSoft : 'none' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', marginTop: 6, flex: 'none', background: { live: '#1F6B3A', scheduled: '#2D5A7B', ended: '#9AA39E', neutral: 'var(--ochre)' }[l.tone] }}></span>
            <span><span style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: mInk }}>{l.what}</span><span style={{ display: 'block', fontSize: 13, color: 'var(--text-body)', marginTop: 2 }}>{l.detail}</span><span style={{ display: 'block', fontSize: 12, color: mMuted, marginTop: 2 }}>{l.when}</span></span>
          </div>)}
        </aside>
      </div>
    </main>
    {live && <CtDrawer p={live} merch={merch} onToggleTag={toggleTag} onClose={() => setOpen(null)} />}
    {toastEl}
  </React.Fragment>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<CatalogueApp />);
