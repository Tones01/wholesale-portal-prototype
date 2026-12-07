const OT_POOL = [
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

const OT_RAW = [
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

// Open Fields back office: Orders. Portal orders go straight into D365 as sales orders;
// this view follows each one through picking, shipping and invoicing and flags the few that need a person.
const OT_FLOW = [['received', 'Received in D365'], ['picking', 'Picking'], ['shipped', 'Shipped'], ['invoiced', 'Invoiced']];
const OT_TONE = { received: 'scheduled', picking: 'neutral', shipped: 'accent', invoiced: 'live' };
const OT_EX_KEY = 'of-orders-ex-v1';
const otFmt = t => new Date(t).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) + ' · ' + new Date(t).toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit' });
const otDay = t => new Date(t).toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });
const otNextRoute = t => { const d = new Date(t); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 1); while (d.getDay() !== 4) d.setDate(d.getDate() + 1); return d.getTime(); };
const OT_EXCEPTIONS = {
  'OF-24829': { kind: 'short', title: 'Short on stock', text: 'Badlands Diamonds 1g: 2 of 4 cases available. The rest of the order is fine.', actions: ['Ship what’s available', 'Contact buyer'] },
  'OF-24830': { kind: 'sync', title: 'Didn’t reach D365', text: 'The price on line 3 doesn’t match the D365 price list, so the sales order was rejected. Tried twice.', actions: ['Retry sync', 'Open price list'] },
  'OF-24826': { kind: 'credit', title: 'Credit hold', text: 'This account is $1,240 over its credit limit. D365 is holding the order until it’s released.', actions: ['Release hold', 'Contact buyer'] },
};

function otBuild() {
  const now = Date.now();
  const stages = ['received', 'received', 'received', 'received', 'picking', 'picking', 'picking', 'picking', 'shipped', 'shipped', 'shipped', 'shipped', 'invoiced', 'invoiced', 'invoiced', 'invoiced'];
  const seed = OT_RAW.map((o, i) => {
    const at = now - (i * 2.6 + 0.4) * 3600e3 - (i > 7 ? 86400e3 : 0) - (i > 11 ? 86400e3 : 0);
    const lines = o.lines.map(([pi, qty]) => { const p = OT_POOL[pi]; return { sku: p.sku, name: p.name, qty, unit: 'ea', price: p.price, total: +(qty * p.price).toFixed(2) }; });
    return { id: o.id, store: o.store, city: o.city, banner: o.banner, crsa: o.crsa, at, so: 'SO-' + (118470 - i), status: o.id === 'OF-24830' ? 'received' : stages[i], lines, total: +lines.reduce((t, l) => t + l.total, 0).toFixed(2), inv: stages[i] === 'invoiced' ? 'INV-26-' + (1380 - i) : '' };
  });
  let live = []; try { live = JSON.parse(localStorage.getItem('of-orders-v1') || '[]'); } catch (e) {}
  const mine = live.map((o, i) => { const lines = o.lines.map(l => ({ sku: l.sku || '', name: l.brand + ' — ' + l.name, qty: l.qty, unit: 'cs', price: l.casePrice, total: +(l.qty * l.casePrice).toFixed(2) }));
    return { id: o.id, store: 'Prairie Rose Cannabis · ' + o.storeName, city: o.city + ', SK', banner: 'Prairie Rose Group', crsa: 'CRSA-SK-22041', at: o.at, so: 'SO-' + (118480 + live.length - i), status: 'received', lines, total: +lines.reduce((t, l) => t + l.total, 0).toFixed(2), inv: '', fromYou: true, viaSheet: !!o.viaSheet }; });
  return [...mine, ...seed].sort((a, b) => b.at - a.at);
}

function OtTimeline({ o }) {
  const idx = OT_FLOW.findIndex(f => f[0] === o.status);
  const steps = [
    [o.viaSheet ? 'Uploaded from a spreadsheet, checked on the portal' : 'Submitted on the portal', otFmt(o.at)],
    ['Sales order created in D365', o.unsynced ? 'Not yet: see the issue above' : o.so + ' · ' + otFmt(o.at + 60e3)],
    ['Picking in the warehouse', idx >= 1 ? 'Started ' + otFmt(o.at + 5 * 3600e3) : 'Next'],
    ['Shipped', idx >= 2 ? 'On the ' + otDay(otNextRoute(o.at)) + ' route' : 'Planned for ' + otDay(otNextRoute(o.at))],
    ['Invoiced', idx >= 3 ? o.inv + ' · Net 30' : 'After delivery'],
  ];
  const doneTo = o.unsynced ? 0 : idx + 1;
  return <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
    {steps.map(([t, sub], i) => { const done = i <= doneTo, cur = i === doneTo + 1;
      return <li key={t} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: 12, paddingBottom: i < steps.length - 1 ? 14 : 0, position: 'relative' }}>
        {i < steps.length - 1 && <span style={{ position: 'absolute', left: 11, top: 22, bottom: 0, width: 2, background: done && i < doneTo ? 'var(--status-positive)' : mLine }} />}
        <span style={{ width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: done ? 'var(--status-positive)' : 'var(--white)', border: done ? 'none' : '2px solid ' + (cur ? mInk : mLine), color: '#fff', position: 'relative' }}>{done && <Lu name="check" size={13} stroke={3} />}</span>
        <span><span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: done || cur ? mInk : mMuted }}>{t}</span><span style={{ fontSize: 12.5, color: mMuted }}>{sub}</span></span>
      </li>; })}
  </ol>;
}

function OtDrawer({ o, ex, onClose, onResolve }) {
  React.useEffect(() => { const k = e => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const fact = (l, v) => <div><div className="of-eyebrow" style={{ fontSize: 10.5 }}>{l}</div><div style={{ fontSize: 14, color: mInk, marginTop: 3 }}>{v}</div></div>;
  return <React.Fragment>
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(13,33,27,.42)', zIndex: 50 }} />
    <aside role="dialog" aria-modal="true" aria-label={'Order ' + o.id} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 560, maxWidth: '100vw', background: 'var(--white)', zIndex: 51, display: 'flex', flexDirection: 'column', boxShadow: '-18px 0 48px rgba(13,33,27,.16)' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid ' + mSoft, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontSize: 24, fontWeight: 300, color: mInk }}>{o.id}</span>{ex ? <MPill tone="sale">Needs attention</MPill> : <MPill tone={OT_TONE[o.status]}>{OT_FLOW.find(f => f[0] === o.status)[1]}</MPill>}</div>
          <div style={{ fontSize: 13.5, color: mMuted, marginTop: 4 }}>{o.store} · {o.city}</div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: mInk }}><Lu name="x" size={22} /></button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {ex && <div style={{ border: '1px solid #EBC98E', background: '#FCF4E4', borderRadius: 'var(--radius-md)', padding: 16 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: '#7A5314' }}>{ex.title}</div>
          <p style={{ margin: '4px 0 12px', fontSize: 14, color: '#5C3F0F', lineHeight: 1.5 }}>{ex.text}</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{ex.actions.map((a, i) => <MBtn key={a} kind={i ? 'secondary' : 'primary'} style={{ height: 34 }} onClick={() => onResolve(o.id, a)}>{a}</MBtn>)}</div>
        </div>}
        <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px', background: 'var(--ivory)', borderRadius: 'var(--radius-md)', padding: 16 }}>
          {fact('D365 sales order', o.unsynced ? 'Not created yet' : o.so)}{fact('Order value', money(o.total))}
          {fact('Banner', o.banner || 'Independent')}{fact('Licence', o.crsa)}
          {fact('Submitted', otFmt(o.at))}{fact('Delivery', otDay(otNextRoute(o.at)) + ' route')}
        </div>
        <section><div style={{ fontSize: 15, fontWeight: 600, color: mInk, marginBottom: 12 }}>Where it is</div><OtTimeline o={o} /></section>
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}><span style={{ fontSize: 15, fontWeight: 600, color: mInk }}>Lines</span><span style={{ fontSize: 12.5, color: mMuted }}>{o.lines.length} lines · quantities in {o.lines[0] && o.lines[0].unit === 'cs' ? 'cases' : 'eaches'}</span></div>
          <div style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            {o.lines.map((l, i) => <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 60px 90px', gap: 10, padding: '10px 14px', borderTop: i ? '1px solid ' + mSoft : 'none', alignItems: 'center' }}>
              <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 13.5, fontWeight: 500, color: mInk }}>{l.name}</span><span style={{ fontSize: 12, color: mMuted }}>{l.sku}{l.sku ? ' · ' : ''}{money(l.price)}/{l.unit}</span></span>
              <span style={{ fontSize: 13.5, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: mInk }}>{l.qty}</span>
              <span style={{ fontSize: 13.5, fontWeight: 600, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: mInk }}>{money(l.total)}</span>
            </div>)}
          </div>
        </section>
      </div>
      <div style={{ padding: '14px 24px', borderTop: '1px solid ' + mSoft, display: 'flex', gap: 10, alignItems: 'center', background: 'var(--ivory-200)' }}>
        <span style={{ fontSize: 12.5, color: mMuted, flex: 1 }}>Changes to the order itself happen in D365.</span>
        <MBtn disabled title="Not connected in this prototype">Open in D365</MBtn>
      </div>
    </aside>
  </React.Fragment>;
}

function OrdersApp() {
  const orders = React.useMemo(otBuild, []);
  const [resolved, setResolved] = React.useState(() => { try { return JSON.parse(localStorage.getItem(OT_EX_KEY) || '{}'); } catch (e) { return {}; } });
  const [filter, setFilter] = React.useState('all');
  const [q, setQ] = React.useState('');
  const [open, setOpen] = React.useState(null);
  const [toast, toastEl] = useToast();
  const exOf = o => OT_EXCEPTIONS[o.id] && !resolved[o.id] ? OT_EXCEPTIONS[o.id] : null;
  orders.forEach(o => { o.unsynced = o.id === 'OF-24830' && !resolved[o.id]; });
  const resolve = (id, action) => { const next = { ...resolved, [id]: action }; setResolved(next); try { localStorage.setItem(OT_EX_KEY, JSON.stringify(next)); } catch (e) {} toast(action + ': done'); };
  const day0 = new Date(); day0.setHours(0, 0, 0, 0);
  const count = k => orders.filter(o => !exOf(o) && o.status === k).length;
  const attention = orders.filter(exOf);
  const rows = orders.filter(o => (filter === 'all' || (filter === 'attention' ? exOf(o) : !exOf(o) && o.status === filter)) && (!q || (o.id + ' ' + o.so + ' ' + o.store + ' ' + o.city).toLowerCase().includes(q.toLowerCase())));
  const stat = (k, n, l, sub) => <button type="button" onClick={() => setFilter(k)} style={{ all: 'unset', cursor: 'pointer', ...mCard, padding: '16px 18px', boxShadow: filter === k ? 'inset 0 0 0 2px var(--forest)' : 'none' }}>
    <div className="of-eyebrow" style={{ fontSize: 11, color: k === 'attention' && n ? '#7A5314' : undefined }}>{l}</div>
    <div style={{ fontSize: 30, fontWeight: 300, color: k === 'attention' && n ? '#7A5314' : mInk, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
    <div style={{ fontSize: 12.5, color: mMuted }}>{sub}</div>
  </button>;
  const COLS = 'minmax(0,1fr) minmax(0,1.6fr) minmax(0,1.1fr) 120px 60px 110px 120px 150px 20px';
  return <React.Fragment>
    <MTopBar label="Orders" note="Microsoft D365 · connected · synced 2 min ago" />
    <MHeader active="Orders" />
    <main style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 32px 64px' }}>
      <MHead eyebrow="Back office" title="Orders" sub="Every portal order goes straight into D365 as a sales order, one per store. This page follows each one through picking, shipping and invoicing, and pulls out the few that need someone." actions={null} />
      <div className="bo-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
        {stat('attention', attention.length, 'Needs attention', attention.length ? 'Stock, sync or credit issues' : 'Nothing waiting on you')}
        {stat('received', count('received'), 'Received in D365', 'Waiting for picking')}
        {stat('picking', count('picking'), 'Picking', 'In the warehouse now')}
        {stat('shipped', count('shipped'), 'Shipped', 'On a delivery route')}
      </div>
      {attention.length > 0 && filter === 'all' && <section style={{ ...mCard, borderColor: '#EBC98E', marginBottom: 20 }}>
        <div style={{ padding: '14px 18px', fontSize: 15.5, fontWeight: 600, color: '#7A5314', background: '#FCF4E4', borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0' }}>Needs attention ({attention.length})</div>
        {attention.map(o => { const ex = exOf(o); return <div key={o.id} style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', padding: '14px 18px', borderTop: '1px solid #F2E2C4' }}>
          <span style={{ minWidth: 150 }}><span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: mInk }}>{o.id} · {ex.title}</span><span style={{ fontSize: 12.5, color: mMuted }}>{o.store}</span></span>
          <span style={{ flex: '1 1 280px', fontSize: 13.5, color: 'var(--text-body)' }}>{ex.text}</span>
          <span style={{ display: 'flex', gap: 8 }}><MBtn kind="primary" style={{ height: 34 }} onClick={() => resolve(o.id, ex.actions[0])}>{ex.actions[0]}</MBtn><MBtn style={{ height: 34 }} onClick={() => setOpen(o)}>Details</MBtn></span>
        </div>; })}
      </section>}
      <section style={mCard}>
        <div style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', borderBottom: '1px solid ' + mSoft }}>
          <MSeg label="Show" value={filter} onChange={setFilter} options={[['all', 'All'], ['attention', 'Needs attention'], ['received', 'Received'], ['picking', 'Picking'], ['shipped', 'Shipped'], ['invoiced', 'Invoiced']]} />
          <input style={{ ...mInput, flex: '1 1 220px' }} placeholder="Search order, sales order, store" value={q} onChange={e => setQ(e.target.value)} aria-label="Search orders" />
        </div>
        <div className="bo-scroll">
          <div className="ot-row" style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '10px 18px', ...mHeadRow }}>
            <span>Order</span><span>Store</span><span>Banner</span><span>Submitted</span><span style={{ textAlign: 'right' }}>Lines</span><span style={{ textAlign: 'right' }}>Total</span><span>Delivery</span><span>Status</span><span></span>
          </div>
          {rows.map(o => { const ex = exOf(o);
            return <button type="button" key={o.id} className="ot-row" onClick={() => setOpen(o)} style={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '13px 18px', alignItems: 'center', borderTop: '1px solid ' + mSoft, background: o.fromYou ? '#F4F8F2' : 'var(--white)' }}>
              <span><span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: mInk }}>{o.id}</span><span style={{ fontSize: 12, color: mMuted }}>{o.unsynced ? 'No sales order yet' : o.so}</span></span>
              <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 14, fontWeight: 500, color: mInk, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o.store}</span><span style={{ fontSize: 12, color: mMuted }}>{o.city}{o.fromYou && <span style={{ marginLeft: 6, fontSize: 11, fontWeight: 700, color: 'var(--status-positive)' }}>{o.viaSheet ? '· uploaded from a spreadsheet' : '· from your cart'}</span>}</span></span>
              <span style={{ fontSize: 13.5, color: o.banner ? 'var(--text-body)' : 'var(--text-caption)' }}>{o.banner || 'Independent'}</span>
              <span style={{ fontSize: 13, color: 'var(--text-body)' }}>{otFmt(o.at)}</span>
              <span style={{ fontSize: 13.5, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{o.lines.length}</span>
              <span style={{ fontSize: 14, fontWeight: 600, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: mInk }}>{money(o.total)}</span>
              <span style={{ fontSize: 13, color: 'var(--text-body)' }}>{otDay(otNextRoute(o.at))}</span>
              <span>{ex ? <MPill tone="sale">Needs attention</MPill> : <MPill tone={OT_TONE[o.status]}>{OT_FLOW.find(f => f[0] === o.status)[1]}</MPill>}</span>
              <span style={{ color: mMuted }}><Lu name="chevRight" size={16} /></span>
            </button>; })}
          {!rows.length && <div style={{ padding: 22, fontSize: 14, color: mMuted }}>No orders in this view.</div>}
        </div>
      </section>
    </main>
    {open && <OtDrawer o={open} ex={exOf(open)} onClose={() => setOpen(null)} onResolve={(id, a) => { resolve(id, a); }} />}
    {toastEl}
  </React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<OrdersApp />);
