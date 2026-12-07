// Open Fields — Retailer portal · Account hub (Overview · Invoices · Planner · Notices)
const { useState, useMemo } = React;
const OFA = window.OpenFieldsDesignSystem_f61653;
const AICONS = {
  download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  bell:'<path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/>',
  bellOn:'<path d="M10.27 21a2 2 0 0 0 3.46 0"/><path d="M3.26 15.33A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.67C19.41 13.96 18 12.5 18 8A6 6 0 0 0 6 8c0 4.5-1.41 5.96-2.74 7.33"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/><path d="M22 8c0-2.3-.8-4.3-2-6"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.59-3.68.56.56 0 0 0 .82 0A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.49 5.32a2 2 0 0 1-3 .02L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
  calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
};
function AIc({ name, size = 18, stroke = 1.75, style }) {
  if (!AICONS[name]) return <Lu name={name} size={size} stroke={stroke} style={style} />;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ display:'block', flex:'none', ...style }} dangerouslySetInnerHTML={{ __html:AICONS[name] }}></svg>;
}
const stName = id => (PM_STORES.find(s => s.id === id) || {}).name || id;
const dueText = d => { const n = acDays(d); return n < 0 ? `${-n} ${n === -1 ? 'day' : 'days'} overdue` : n === 0 ? 'Due today' : `Due in ${n} ${n === 1 ? 'day' : 'days'}`; };
const acSec = { fontFamily:'var(--font-sans)', fontWeight:400, fontSize:22, letterSpacing:'-0.01em', color:'var(--forest)', margin:0 };
const acLinkBtn = { border:'none', background:'none', padding:0, fontFamily:'var(--font-sans)', fontSize:13.5, fontWeight:500, color:'var(--forest)', cursor:'pointer', display:'inline-flex', alignItems:'center', gap:6 };

function SecHead({ title, action, count }) {
  return <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', gap:12, paddingBottom:12, marginBottom:4, borderBottom:'1px solid var(--ivory-300)' }}>
    <h2 style={acSec}>{title}{count != null && <span style={{ fontSize:14, color:'var(--text-caption)', marginLeft:8, fontVariantNumeric:'tabular-nums' }}>{count}</span>}</h2>
    {action}
  </div>;
}
function Stat({ label, value, sub, tone }) {
  return <div style={{ display:'flex', flexDirection:'column', gap:6, minWidth:0, padding:'4px 0' }}>
    <span className="of-eyebrow" style={{ fontSize:11, color:tone === 'warn' ? 'var(--ochre-600)' : undefined }}>{label}</span>
    <span style={{ fontSize:'clamp(26px,2.6vw,34px)', fontWeight:300, letterSpacing:'-0.02em', color:'var(--forest)', fontVariantNumeric:'tabular-nums', lineHeight:1.05 }}>{value}</span>
    <span style={{ fontSize:13, color:tone === 'warn' ? 'var(--ochre-600)' : 'var(--text-muted)', fontWeight:tone === 'warn' ? 600 : 400 }}>{sub}</span>
  </div>;
}
function CreditBar({ used, limit }) {
  const pct = Math.min(100, (used / limit) * 100);
  return <div style={{ height:6, borderRadius:3, background:'var(--ivory-200)', overflow:'hidden' }}><div style={{ width:pct + '%', height:'100%', background:pct > 85 ? 'var(--ochre)' : 'var(--forest)', borderRadius:3 }}></div></div>;
}

/* ------------------------------ Overview ------------------------------ */
function balances(store) {
  const inv = AC_INVOICES.filter(i => !store || i.store === store);
  const open = inv.filter(i => i.bal > 0);
  const over = open.filter(i => i.status === 'Overdue');
  const soon = open.filter(i => i.status !== 'Overdue' && acDays(i.due) <= 14);
  const limit = store ? AC_LIMIT[store] : Object.values(AC_LIMIT).reduce((a, b) => a + b, 0);
  const out = open.reduce((s, i) => s + i.bal, 0);
  return { open, over, soon, out, overAmt:over.reduce((s, i) => s + i.bal, 0), soonAmt:soon.reduce((s, i) => s + i.bal, 0), next:soon.sort((a, b) => a.due - b.due)[0], limit, avail:limit - out };
}
function Overview({ store, go, notices, setNotices }) {
  const b = balances(store);
  const dels = AC_DELIVERIES.filter(d => !store || d.store === store).slice(0, 3);
  const unread = notices.filter(n => n.unread && (!store || !n.stores || n.stores.includes(store)));
  return <div style={{ display:'flex', flexDirection:'column', gap:48 }}>
    <div className="ac-stats">
      <Stat label="Outstanding" value={flMoney(b.out)} sub={`${b.open.length} open ${b.open.length === 1 ? 'invoice' : 'invoices'} · Net ${AC_TERMS}`} />
      <Stat label="Due in 14 days" value={flMoney(b.soonAmt)} sub={b.next ? `Next: ${acFmt(b.next.due)} · ${b.next.id}` : 'Nothing due soon'} />
      <Stat label="Overdue" value={flMoney(b.overAmt)} sub={b.over.length ? `${b.over.length} ${b.over.length === 1 ? 'invoice' : 'invoices'} past due` : 'All current'} tone={b.over.length ? 'warn' : null} />
      <Stat label="Available credit" value={flMoney(b.avail)} sub={`of ${flMoney(b.limit)} limit`} />
    </div>

    {b.over.length > 0 && <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap', padding:'14px 18px', borderRadius:'var(--radius-md)', background:'var(--ochre-100)', border:'1px solid var(--ochre)', color:'var(--forest)' }}>
      <AIc name="alert" size={18} />
      <span style={{ flex:1, minWidth:220, fontSize:14.5 }}><strong style={{ fontWeight:600 }}>{flMoney(b.overAmt)} is past due</strong> on {b.over.map(i => `${i.id} (${stName(i.store)})`).join(', ')}. Pay by EFT or cheque and reference the invoice number.</span>
      <button onClick={() => go('invoices', 'Overdue')} style={acLinkBtn}>View overdue<Lu name="arrowR" size={14} /></button>
    </div>}

    <div className="ac-two">
      <div style={{ display:'flex', flexDirection:'column', gap:40, minWidth:0 }}>
        {!store && <section>
          <SecHead title="By store" />
          {PM_STORES.map(st => { const s = balances(st.id);
            return <div key={st.id} className="ac-store-row">
              <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
                <span style={{ fontSize:15, fontWeight:600, color:'var(--forest)' }}>{st.name}</span>
                <span style={{ fontSize:12.5, color:'var(--text-caption)' }}>{st.city}</span>
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:6, minWidth:0 }}>
                <div style={{ display:'flex', justifyContent:'space-between', gap:8, fontSize:12.5, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums' }}><span>{flMoney(s.out)} used</span><span>{flMoney(s.limit)}</span></div>
                <CreditBar used={s.out} limit={s.limit} />
              </div>
              <div style={{ textAlign:'right', fontVariantNumeric:'tabular-nums' }}>
                <div style={{ fontSize:15, fontWeight:600, color:'var(--forest)' }}>{flMoney(s.out)}</div>
                <div style={{ fontSize:12.5, color:s.over.length ? 'var(--ochre-600)' : 'var(--text-caption)', fontWeight:s.over.length ? 600 : 400 }}>{s.over.length ? `${flMoney(s.overAmt)} overdue` : s.next ? `Next due ${acFmt(s.next.due)}` : 'Nothing due'}</div>
              </div>
            </div>; })}
        </section>}
        <section>
          <SecHead title="Open invoices" count={b.open.length} action={<button onClick={() => go('invoices')} style={acLinkBtn}>All invoices<Lu name="arrowR" size={14} /></button>} />
          <InvoiceTable rows={b.open.sort((a, c) => a.due - c.due)} showStore={!store} compact />
        </section>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:40, minWidth:0 }}>
        <section>
          <SecHead title="Next deliveries" action={<button onClick={() => go('planner')} style={acLinkBtn}>Planner<Lu name="arrowR" size={14} /></button>} />
          {dels.map(d => <DeliveryRow key={d.id} d={d} compact />)}
        </section>
        <section>
          <SecHead title="Notices" count={unread.length || null} action={<button onClick={() => go('notices')} style={acLinkBtn}>All notices<Lu name="arrowR" size={14} /></button>} />
          {unread.length === 0 && <p style={{ fontSize:14, color:'var(--text-muted)', margin:'14px 0' }}>You're all caught up.</p>}
          {unread.slice(0, 3).map(n => <NoticeRow key={n.id} n={n} compact onRead={() => setNotices(ns => ns.map(x => x.id === n.id ? { ...x, unread:false } : x))} />)}
        </section>
        <section style={{ padding:'20px 22px', borderRadius:'var(--radius-md)', background:'var(--ivory)', display:'flex', flexDirection:'column', gap:8 }}>
          <span className="of-eyebrow" style={{ fontSize:11 }}>How to pay</span>
          <p style={{ margin:0, fontSize:14, lineHeight:1.55, color:'var(--text-body)' }}>Terms are Net {AC_TERMS} from invoice date. Pay by EFT or cheque. Remittance details are on every invoice PDF. Reference the invoice number so we can apply it to the right store.</p>
        </section>
      </div>
    </div>
  </div>;
}

/* ------------------------------ Invoices ------------------------------ */
function InvoiceTable({ rows, showStore, compact }) {
  if (!rows.length) return <p style={{ fontSize:14, color:'var(--text-muted)', margin:'18px 0' }}>No invoices match.</p>;
  return <div>
    {!compact && <div className={'ac-inv ac-inv-head' + (showStore ? '' : ' ac-inv-nostore')}>
      <span>Invoice</span>{showStore && <span>Store</span>}<span>Issued</span><span>Due</span><span style={{ textAlign:'right' }}>Amount</span><span style={{ textAlign:'right' }}>Balance</span><span>Status</span><span></span>
    </div>}
    {rows.map(i => compact
      ? <div key={i.id} style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) auto auto', gap:16, alignItems:'center', padding:'13px 0', borderBottom:'1px solid var(--ivory-200)' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
            <span style={{ fontSize:14.5, fontWeight:500, color:'var(--forest)', fontVariantNumeric:'tabular-nums' }}>{i.id}{showStore && <span style={{ fontWeight:400, color:'var(--text-muted)' }}> · {stName(i.store)}</span>}</span>
            <span style={{ fontSize:12.5, color:i.status === 'Overdue' ? 'var(--ochre-600)' : 'var(--text-caption)', fontWeight:i.status === 'Overdue' ? 600 : 400 }}>{acFmt(i.due)} · {dueText(i.due)}</span>
          </div>
          <span style={{ fontSize:15, fontWeight:600, color:'var(--forest)', fontVariantNumeric:'tabular-nums' }}>{flMoney(i.bal)}</span>
          <a href="#" data-demo="pdf" title="Download PDF" style={{ color:'var(--text-muted)' }}><AIc name="download" size={17} /></a>
        </div>
      : <div key={i.id} className={'ac-inv' + (showStore ? '' : ' ac-inv-nostore')}>
          <span style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}><span style={{ fontWeight:500, color:'var(--forest)' }}>{i.id}</span><span style={{ fontSize:12, color:'var(--text-caption)' }}>Order {i.order}</span></span>
          {showStore && <span>{stName(i.store)}</span>}
          <span>{acFmt(i.issued)}</span>
          <span style={{ display:'flex', flexDirection:'column', gap:2 }}><span>{acFmt(i.due)}</span>{i.bal > 0 && <span style={{ fontSize:12, color:i.status === 'Overdue' ? 'var(--ochre-600)' : 'var(--text-caption)', fontWeight:i.status === 'Overdue' ? 600 : 400 }}>{dueText(i.due)}</span>}</span>
          <span style={{ textAlign:'right' }}>{flMoney(i.amount)}</span>
          <span style={{ textAlign:'right', fontWeight:i.bal ? 600 : 400, color:i.bal ? 'var(--forest)' : 'var(--text-caption)' }}>{i.bal ? flMoney(i.bal) : '—'}</span>
          <span><OFA.Badge tone={AC_STATUS_TONE[i.status]} variant={i.status === 'Overdue' ? 'solid' : 'soft'} style={{ fontSize:11.5, padding:'4px 9px' }}>{i.status}</OFA.Badge></span>
          <a href="#" data-demo="pdf" title="Download PDF" aria-label={`Download ${i.id} PDF`} style={{ display:'inline-flex', justifySelf:'end', color:'var(--text-muted)' }}><AIc name="download" size={17} /></a>
        </div>)}
  </div>;
}
function Invoices({ store, status, setStatus }) {
  const [q, setQ] = useState('');
  const base = AC_INVOICES.filter(i => !store || i.store === store);
  const rows = base.filter(i => (status === 'All' || (status === 'Open' ? i.bal > 0 : i.status === status)) && (!q || (i.id + i.order).toLowerCase().includes(q.toLowerCase())));
  const cnt = s => base.filter(i => s === 'All' || (s === 'Open' ? i.bal > 0 : i.status === s)).length;
  return <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
    <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
      {['All', 'Open', 'Overdue', 'Paid'].map(s => { const on = status === s;
        return <button key={s} onClick={() => setStatus(s)} style={{ display:'inline-flex', alignItems:'center', gap:6, height:34, padding:'0 14px', borderRadius:999, border:`1px solid ${on ? 'var(--forest)' : 'var(--ivory-300)'}`, background:on ? 'var(--forest)' : 'var(--white)', color:on ? 'var(--ivory)' : 'var(--forest)', fontFamily:'var(--font-sans)', fontSize:13.5, fontWeight:500, cursor:'pointer' }}>{s}<span style={{ opacity:0.7, fontVariantNumeric:'tabular-nums' }}>{cnt(s)}</span></button>; })}
      <span style={{ flex:1 }}></span>
      <label style={{ display:'flex', alignItems:'center', gap:8, height:38, padding:'0 12px', width:240, maxWidth:'100%', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', background:'var(--white)', color:'var(--text-muted)' }}>
        <Lu name="search" size={16} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Invoice or order #" style={{ flex:1, minWidth:0, border:'none', outline:'none', background:'transparent', fontFamily:'var(--font-sans)', fontSize:14, color:'var(--forest)' }} />
      </label>
    </div>
    <div style={{ border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-lg)', overflowX:'auto' }}>
      <div style={{ minWidth:store ? 680 : 780 }}><InvoiceTable rows={rows} showStore={!store} /></div>
    </div>
    <div style={{ display:'flex', justifyContent:'flex-end', gap:28, fontSize:14, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums', flexWrap:'wrap' }}>
      <span>Invoiced <strong style={{ color:'var(--forest)', fontWeight:600 }}>{flMoney(rows.reduce((s, i) => s + i.amount, 0))}</strong></span>
      <span>Balance <strong style={{ color:'var(--forest)', fontWeight:600 }}>{flMoney(rows.reduce((s, i) => s + i.bal, 0))}</strong></span>
    </div>
  </div>;
}

/* ------------------------------ Notices ------------------------------ */
function NoticeRow({ n, compact, onRead }) {
  const recall = n.type === 'Recall';
  return <div style={{ display:'grid', gridTemplateColumns:'10px minmax(0,1fr)', gap:12, padding:compact ? '14px 0' : '20px 0', borderBottom:'1px solid var(--ivory-200)' }}>
    <span style={{ width:8, height:8, borderRadius:4, marginTop:7, background:n.unread ? (recall ? 'var(--ochre)' : 'var(--forest)') : 'transparent' }}></span>
    <div style={{ display:'flex', flexDirection:'column', gap:6, minWidth:0 }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
        <OFA.Badge tone={AC_NOTICE_TONE[n.type]} variant={recall ? 'solid' : 'soft'} style={{ fontSize:11, padding:'3px 9px' }}>{n.type}</OFA.Badge>
        <span style={{ fontSize:12.5, color:'var(--text-caption)' }}>{acFmtY(n.date)}{n.stores ? ` · ${n.stores.map(stName).join(', ')}` : ' · All stores'}</span>
      </div>
      <span style={{ fontSize:compact ? 15 : 16.5, fontWeight:n.unread ? 600 : 500, color:'var(--forest)', textWrap:'pretty' }}>{n.title}</span>
      {!compact && <p style={{ margin:0, fontSize:14.5, lineHeight:1.55, color:'var(--text-body)', maxWidth:'64ch', textWrap:'pretty' }}>{n.body}</p>}
      {n.unread && <button onClick={onRead} style={{ ...acLinkBtn, fontSize:13, color:'var(--text-muted)', textDecoration:'underline', textUnderlineOffset:3, alignSelf:'flex-start' }}>{recall ? 'Acknowledge' : 'Mark as read'}</button>}
    </div>
  </div>;
}
function Notices({ store, notices, setNotices }) {
  const [type, setType] = useState('All');
  const list = notices.filter(n => (!store || !n.stores || n.stores.includes(store)) && (type === 'All' || n.type === type)).sort((a, b) => (b.type === 'Recall' && b.unread) - (a.type === 'Recall' && a.unread) || b.unread - a.unread || b.date - a.date);
  return <div style={{ maxWidth:820 }}>
    <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap', marginBottom:8 }}>
      {['All', 'Recall', 'Schedule', 'Regulatory', 'Account'].map(t => { const on = type === t;
        return <button key={t} onClick={() => setType(t)} style={{ height:34, padding:'0 14px', borderRadius:999, border:`1px solid ${on ? 'var(--forest)' : 'var(--ivory-300)'}`, background:on ? 'var(--forest)' : 'var(--white)', color:on ? 'var(--ivory)' : 'var(--forest)', fontFamily:'var(--font-sans)', fontSize:13.5, fontWeight:500, cursor:'pointer' }}>{t === 'Schedule' ? 'Cut-off & holidays' : t}</button>; })}
      <span style={{ flex:1 }}></span>
      {list.some(n => n.unread) && <button onClick={() => setNotices(ns => ns.map(n => list.includes(n) ? { ...n, unread:false } : n))} style={{ ...acLinkBtn, color:'var(--text-muted)' }}>Mark all read</button>}
    </div>
    {list.length === 0 && <p style={{ fontSize:14, color:'var(--text-muted)' }}>No notices.</p>}
    {list.map(n => <NoticeRow key={n.id} n={n} onRead={() => setNotices(ns => ns.map(x => x.id === n.id ? { ...x, unread:false } : x))} />)}
  </div>;
}

/* ------------------------------ Planner ------------------------------ */
function DeliveryRow({ d, compact }) {
  const n = acDays(d.date);
  return <div style={{ display:'grid', gridTemplateColumns:compact ? '52px minmax(0,1fr) auto' : '64px minmax(0,1fr) minmax(220px,1.2fr) auto', gap:16, alignItems:'center', padding:'14px 0', borderBottom:'1px solid var(--ivory-200)' }}>
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:compact ? 52 : 60, borderRadius:'var(--radius-md)', background:'var(--ivory)', color:'var(--forest)' }}>
      <span style={{ fontSize:10.5, fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase' }}>{d.date.toLocaleDateString('en-CA', { month:'short' })}</span>
      <span style={{ fontSize:compact ? 20 : 24, fontWeight:300, lineHeight:1 }}>{d.date.getDate()}</span>
    </div>
    <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
      <span style={{ fontSize:15, fontWeight:600, color:'var(--forest)' }}>{stName(d.store)}</span>
      <span style={{ fontSize:12.5, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums' }}>{acDay(d.date)} · {n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : `in ${n} days`}{compact ? ` · ${AC_STEPS[d.step]}` : ''}</span>
    </div>
    {!compact && <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
      <div style={{ display:'grid', gridTemplateColumns:`repeat(${AC_STEPS.length},minmax(0,1fr))`, gap:4 }}>{AC_STEPS.map((s, i) => <span key={s} style={{ height:4, borderRadius:2, background:i <= d.step ? 'var(--forest)' : 'var(--ivory-300)' }}></span>)}</div>
      <span style={{ fontSize:12.5, color:'var(--text-muted)' }}><strong style={{ fontWeight:600, color:'var(--forest)' }}>{AC_STEPS[d.step]}</strong> · next: {AC_STEPS[d.step + 1]}</span>
    </div>}
    <div style={{ textAlign:'right', fontVariantNumeric:'tabular-nums' }}>
      <div style={{ fontSize:14.5, fontWeight:600, color:'var(--forest)' }}>{d.cases} cs</div>
      <div style={{ fontSize:12.5, color:'var(--text-caption)' }}>{compact ? d.id : `${d.id} · ${flMoney(d.total)}`}</div>
    </div>
  </div>;
}
function FavRow({ p, open, onToggle, qtys, setQty, onUnfav }) {
  const from = Math.min(...p.variants.map(pmEff)), stock = p.variants.reduce((s, v) => s + v.stock, 0), low = p.variants.some(v => v.stock <= 8);
  const sub = pmSummary(qtys, [p]);
  return <div style={{ borderBottom:'1px solid var(--ivory-200)' }}>
    <div onClick={onToggle} style={{ display:'grid', gridTemplateColumns:'44px minmax(0,1fr) auto auto', gap:14, alignItems:'center', padding:'12px 0', cursor:'pointer' }}>
      <div style={{ width:44, height:44, borderRadius:'var(--radius-md)', overflow:'hidden' }}><ProductImage cat="Flower" ratio="1 / 1" /></div>
      <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
        <a href={'Product Detail.html?id=' + p.id} onClick={e => e.stopPropagation()} style={{ fontSize:15, fontWeight:500, color:'var(--forest)' }}>{p.name}</a>
        <span style={{ fontSize:12.5, color:low ? 'var(--ochre-600)' : 'var(--text-muted)', fontWeight:low ? 600 : 400 }}>{p.producer} · {p.variants.map(v => v.size).join(', ')} · {low ? 'Low stock' : `${stock} cs in stock`}</span>
      </div>
      <span style={{ textAlign:'right', fontVariantNumeric:'tabular-nums' }}>
        <span style={{ display:'inline-flex', alignItems:'center', gap:10 }}><InCartPill id={p.id} style={{ height:22, fontSize:11.5 }} /><span style={{ fontSize:14, color:'var(--forest)', fontWeight:600 }}>{flMoney(from)}<span style={{ fontSize:12, fontWeight:400, color:'var(--text-caption)' }}> /ea</span></span></span>
      </span>
      <span style={{ display:'flex', alignItems:'center', gap:6 }}>
        <span style={{ display:'inline-flex', alignItems:'center', gap:6, height:32, padding:'0 12px', borderRadius:'var(--radius-md)', border:`1.5px solid ${open ? 'var(--forest)' : 'var(--ivory-300)'}`, background:open ? 'var(--forest)' : 'var(--white)', color:open ? 'var(--ivory)' : 'var(--forest)', fontSize:13, fontWeight:500 }}>{open ? 'Done' : 'Order'}<Lu name="chevDown" size={13} style={{ transform:open ? 'rotate(180deg)' : 'none' }} /></span>
        <FavHeart id={p.id} name={p.name} size={32} />
      </span>
    </div>
    {open && <div style={{ margin:'0 0 14px 58px', padding:'10px 14px 6px', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', overflowX:'auto' }}>
      <div style={{ minWidth:480 }}>
        <div style={{ paddingBottom:8, borderBottom:'1px solid var(--ivory-200)' }}><PmHead /></div>
        <PurchaseMatrix p={p} qtys={qtys} setQty={setQty} footer />
      </div>
    </div>}
  </div>;
}
// A saved product from another category. Those are ordered from the home page card in this demo.
function OtherFavRow({ id, p }) {
  return <div style={{ display:'grid', gridTemplateColumns:'44px minmax(0,1fr) auto auto', gap:14, alignItems:'center', padding:'12px 0', borderBottom:'1px solid var(--ivory-200)' }}>
    <div style={{ width:44, height:44, borderRadius:'var(--radius-md)', overflow:'hidden' }}><ProductImage cat={p.cat} ratio="1 / 1" /></div>
    <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
      <span style={{ fontSize:15, fontWeight:500, color:'var(--forest)' }}>{p.name}</span>
      <span style={{ fontSize:12.5, color:'var(--text-muted)' }}>{p.brand} · {(CAT_META[p.cat] || {}).label || p.cat} · {p.size} · {p.stock}</span>
    </div>
    <span style={{ display:'inline-flex', alignItems:'center', gap:10 }}><InCartPill id={id} style={{ height:22, fontSize:11.5 }} /><span style={{ fontSize:14, color:'var(--forest)', fontWeight:600, fontVariantNumeric:'tabular-nums' }}>{flMoney(p.casePrice)}<span style={{ fontSize:12, fontWeight:400, color:'var(--text-caption)' }}> /case</span></span></span>
    <span style={{ display:'flex', alignItems:'center', gap:6 }}>
      <a href="Wholesale Landing v2.html#favourites" style={{ display:'inline-flex', alignItems:'center', gap:6, height:32, padding:'0 12px', borderRadius:'var(--radius-md)', border:'1.5px solid var(--ivory-300)', background:'var(--white)', color:'var(--forest)', fontSize:13.5, fontWeight:500, whiteSpace:'nowrap' }}>Order</a>
      <FavHeart id={id} name={p.name} size={32} />
    </span>
  </div>;
}
function Planner({ store, favs, setFavs, qtys, setQty, sum, onView, notify, setNotify }) {
  const [open, setOpen] = useState({});
  const dels = AC_DELIVERIES.filter(d => !store || d.store === store);
  const newest = [...favs].reverse();
  const favP = newest.map(id => FLOWER_SEED.find(p => p.id === id)).filter(Boolean);
  const favO = newest.map(id => [id, ofFavItem(id)]).filter(x => x[1] && x[1].other).map(x => [x[0], x[1].other]);
  const nt = id => setNotify(s => ({ ...s, [id]:!s[id] }));
  const bell = (id, on) => <button onClick={() => nt(id)} style={{ display:'inline-flex', alignItems:'center', gap:6, height:32, padding:'0 12px', borderRadius:'var(--radius-md)', border:`1.5px solid ${on ? 'var(--forest)' : 'var(--ivory-300)'}`, background:on ? 'var(--forest)' : 'var(--white)', color:on ? 'var(--ivory)' : 'var(--forest)', fontFamily:'var(--font-sans)', fontSize:13, fontWeight:500, cursor:'pointer', whiteSpace:'nowrap' }}><AIc name={on ? 'bellOn' : 'bell'} size={14} />{on ? 'Notifying' : 'Notify me'}</button>;
  return <div className="ac-two">
    <div style={{ display:'flex', flexDirection:'column', gap:44, minWidth:0 }}>
      <section>
        <SecHead title="Upcoming deliveries" count={dels.length} />
        {dels.length === 0 && <p style={{ fontSize:14, color:'var(--text-muted)' }}>No deliveries scheduled.</p>}
        {dels.map(d => <DeliveryRow key={d.id} d={d} />)}
      </section>
      <section>
        <SecHead title="Favourites" count={favP.length + favO.length} action={<a href="Flower Category.html" style={{ ...acLinkBtn }}>Browse flower<Lu name="arrowR" size={14} /></a>} />
        {newest.map(id => { const it = ofFavItem(id); if (!it) return null; const p = it.flower;
          return p ? <FavRow key={id} p={p} open={!!open[id]} onToggle={() => setOpen(o => ({ ...o, [id]:!o[id] }))} qtys={qtys} setQty={setQty} /> : <OtherFavRow key={id} id={id} p={it.other} />; })}
        {!favP.length && !favO.length && <p style={{ fontSize:14, color:'var(--text-muted)' }}>Tap the heart on any product to save it here.</p>}
      </section>
    </div>
    <div style={{ display:'flex', flexDirection:'column', gap:44, minWidth:0 }}>
      <section>
        <SecHead title="Back in stock" />
        {AC_RESTOCKS.map(r => { const p = FLOWER_SEED.find(x => x.id === r.id), on = !!notify[r.id + r.size];
          return <div key={r.id + r.size} style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) auto', gap:12, alignItems:'center', padding:'14px 0', borderBottom:'1px solid var(--ivory-200)' }}>
            <div style={{ display:'flex', flexDirection:'column', gap:3, minWidth:0 }}>
              <a href={'Product Detail.html?id=' + p.id} style={{ fontSize:14.5, fontWeight:500, color:'var(--forest)' }}>{p.name} · {r.size}</a>
              <span style={{ fontSize:12.5, color:'var(--text-muted)', display:'inline-flex', alignItems:'center', gap:6 }}><AIc name="calendar" size={13} />Restocking {acDay(r.date)}</span>
            </div>
            {bell(r.id + r.size, on)}
          </div>; })}
      </section>
      <section>
        <SecHead title="Launching soon" />
        {AC_LAUNCHES.map(l => { const on = !!notify[l.id];
          return <div key={l.id} style={{ display:'grid', gridTemplateColumns:'minmax(0,1fr) auto', gap:12, alignItems:'center', padding:'14px 0', borderBottom:'1px solid var(--ivory-200)' }}>
            <div style={{ display:'flex', flexDirection:'column', gap:3, minWidth:0 }}>
              <span className="of-eyebrow" style={{ fontSize:10.5 }}>{l.producer}</span>
              <span style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}><span style={{ fontSize:14.5, fontWeight:500, color:'var(--forest)' }}>{l.name}</span><OFA.Badge tone={TYPE_TONE[l.type]} variant="soft" style={{ fontSize:11, padding:'3px 8px' }}>{l.type}</OFA.Badge></span>
              <span style={{ fontSize:12.5, color:'var(--text-muted)', display:'inline-flex', alignItems:'center', gap:6 }}><AIc name="calendar" size={13} />{acDay(l.date)} · {l.sizes}</span>
            </div>
            {bell(l.id, on)}
          </div>; })}
      </section>
    </div>
  </div>;
}

/* ------------------------------ App ------------------------------ */
const AC_TABS = [['overview', 'Overview'], ['invoices', 'Invoices'], ['planner', 'Planner'], ['notices', 'Notices']];
function AccountPage() {
  const [tab, setTabS] = useState(() => (AC_TABS.find(t => t[0] === location.hash.slice(1)) || AC_TABS[0])[0]);
  const setTab = t => { setTabS(t); history.replaceState(null, '', '#' + t); };
  const [store, setStore] = useOfStore();
  const [invStatus, setInvStatus] = useState('All');
  const [notices, setNotices] = useState(AC_NOTICES);
  const [favs, setFavs] = useOfFavs();
  const [notify, setNotify] = useState({});
  const [qtys, setQty] = usePmCart();
  const [shopOpen, setShopOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lines, setLines] = useSharedLines();
  const cartCount = lines.reduce((s, l) => s + l.qty, 0), cartTotal = lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0);
  const sum = pmSummary(qtys, FLOWER_SEED);
  const go = (t, st) => { if (st) setInvStatus(st); setTab(t); window.scrollTo({ top:0, behavior:'smooth' }); };
  const unread = notices.filter(n => n.unread).length;
  const overdue = AC_INVOICES.some(i => i.status === 'Overdue');

  return <React.Fragment>
    <TopBar />
    <Header shopOpen={shopOpen} setShopOpen={setShopOpen} cartCount={cartCount} cartTotal={cartTotal} onCart={() => setCartOpen(true)} />
    <MegaMenu open={shopOpen} onClose={() => setShopOpen(false)} accent="#D8A94A" />
    <main className="ac-wrap" style={{ paddingTop:28, paddingBottom:80 }}>
      <nav style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:'var(--text-muted)', marginBottom:20 }}>
        <a href="Wholesale Landing v2.html">Home</a><Lu name="chevRight" size={13} /><span style={{ color:'var(--forest)', fontWeight:500 }}>Account</span>
      </nav>
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:24, flexWrap:'wrap', marginBottom:24 }}>
        <div>
          <div className="of-eyebrow" style={{ display:'flex', alignItems:'center', gap:10 }}><span style={{ width:24, height:2, background:'var(--ochre)' }}></span>Account</div>
          <h1 style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:'clamp(32px,4vw,44px)', lineHeight:1.05, letterSpacing:'-0.02em', color:'var(--forest)', margin:'12px 0 8px' }}>Prairie Rose Cannabis</h1>
          <p style={{ margin:0, fontSize:14.5, color:'var(--text-muted)' }}>Net {AC_TERMS} terms · {PM_STORES.length} stores · CRSA #22-041</p>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <span className="of-eyebrow" style={{ fontSize:10.5 }}>Showing</span>
          <div style={{ display:'flex', padding:3, borderRadius:'var(--radius-md)', background:'var(--ivory)', border:'1px solid var(--ivory-300)', flexWrap:'wrap' }}>
            {[[null, 'All stores'], ...PM_STORES.map(s => [s.id, s.name])].map(([id, name]) => { const on = store === id;
              return <button key={name} onClick={() => setStore(id)} style={{ height:32, padding:'0 14px', border:'none', borderRadius:6, background:on ? 'var(--white)' : 'transparent', boxShadow:on ? 'var(--shadow-sm)' : 'none', color:'var(--forest)', fontFamily:'var(--font-sans)', fontSize:13.5, fontWeight:on ? 600 : 500, cursor:'pointer', whiteSpace:'nowrap' }}>{name}</button>; })}
          </div>
        </div>
      </div>
      <div role="tablist" style={{ display:'flex', gap:28, borderBottom:'1px solid var(--ivory-300)', marginBottom:32, overflowX:'auto' }}>
        {AC_TABS.map(([id, label]) => { const on = tab === id, badge = id === 'notices' ? unread : id === 'invoices' && overdue ? '!' : null;
          return <button key={id} role="tab" aria-selected={on} onClick={() => setTab(id)} style={{ position:'relative', display:'inline-flex', alignItems:'center', gap:8, padding:'12px 0 14px', border:'none', background:'none', fontFamily:'var(--font-sans)', fontSize:15, fontWeight:on ? 600 : 500, color:on ? 'var(--forest)' : 'var(--text-muted)', cursor:'pointer', whiteSpace:'nowrap', boxShadow:on ? 'inset 0 -2px 0 var(--forest)' : 'none' }}>
            {label}{badge ? <span style={{ minWidth:18, height:18, padding:'0 5px', borderRadius:9, background:badge === '!' ? 'var(--ochre)' : 'var(--forest)', color:badge === '!' ? 'var(--forest)' : 'var(--ivory)', fontSize:10.5, fontWeight:700, display:'inline-flex', alignItems:'center', justifyContent:'center' }}>{badge}</span> : null}
          </button>; })}
      </div>
      {tab === 'overview' && <Overview store={store} go={go} notices={notices} setNotices={setNotices} />}
      {tab === 'invoices' && <Invoices store={store} status={invStatus} setStatus={setInvStatus} />}
      {tab === 'planner' && <Planner store={store} favs={favs} setFavs={setFavs} qtys={qtys} setQty={setQty} sum={sum} onView={() => setCartOpen(true)} notify={notify} setNotify={setNotify} />}
      {tab === 'notices' && <Notices store={store} notices={notices} setNotices={setNotices} />}
    </main>
    <Footer />
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} setLines={setLines} />
  </React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<AccountPage />);
