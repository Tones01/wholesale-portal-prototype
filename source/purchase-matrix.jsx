// Open Fields — shared B2B purchasing matrix: formats (rows) × stores (columns)
const PM_STORES = [
  { id:'s1', name:'Broadway', city:'Saskatoon' },
  { id:'s2', name:'Stonebridge', city:'Saskatoon' },
  { id:'s3', name:'Cathedral', city:'Regina' },
];
const pmEff = v => (v.your !== '' && !isNaN(Number(v.your))) ? Number(v.your) : Number(v.reg);
const pmHasYour = v => v.your !== '' && !isNaN(Number(v.your)) && Number(v.your) < Number(v.reg);
const pmKey = (p, v, st) => p.id + '|' + v.size + '|' + st.id;
const pmLine = (p, v, qty, st) => ({ p:{ key:pmKey(p, v, st), store:st.id, sku:p.sku, brand:p.producer, name:`${p.name} · ${v.size}`, cat:'Flower', casePrice:Math.round(pmEff(v) * v.cs * 100) / 100 }, qty });
const pmColsFor = n => `minmax(72px,1fr) minmax(80px,1fr) repeat(${n},minmax(68px,84px)) minmax(76px,0.9fr)`;
const PM_COLS = pmColsFor(PM_STORES.length);
// Only the stores the buyer has ticked get a column. Quantities for unticked stores still count against stock.
function usePmStores() {
  const ids = window.useOfStores ? window.useOfStores()[0] : PM_STORES.map(s => s.id);
  return PM_STORES.filter(s => ids.includes(s.id));
}

function pmSet(qtys, p, v, st, n) {
  const others = PM_STORES.reduce((t, s) => t + (s.id === st.id ? 0 : (qtys[pmKey(p, v, s)] || 0)), 0);
  const val = Math.max(0, Math.min(n, v.stock - others));
  const o = { ...qtys };
  if (val) o[pmKey(p, v, st)] = val; else delete o[pmKey(p, v, st)];
  return o;
}
function pmSummary(qtys, products) {
  const items = [];
  products.forEach(p => p.variants.forEach(v => PM_STORES.forEach(st => { const q = qtys[pmKey(p, v, st)] || 0; if (q) items.push({ p, v, st, q }); })));
  return {
    items,
    cases:items.reduce((s, x) => s + x.q, 0),
    total:items.reduce((s, x) => s + pmEff(x.v) * x.v.cs * x.q, 0),
    skus:new Set(items.map(x => x.p.id + x.v.size)).size,
    stores:new Set(items.map(x => x.st.id)).size,
  };
}
function pmMerge(lines, items) {
  const out = [...lines];
  items.forEach(({ p, v, st, q }) => { const nl = pmLine(p, v, q, st); const i = out.findIndex(l => l.p.key === nl.p.key); if (i >= 0) out[i] = { p:nl.p, qty:out[i].qty + q }; else out.push(nl); });
  return out;
}
function pmNav(e) {
  const k = e.key, el = e.target;
  if (k === '+' || k === '=' || k === '-') { e.preventDefault(); el.closest('.pm-step').querySelector(k === '-' ? '[data-dec]' : '[data-inc]').click(); return; }
  if (!['ArrowDown', 'ArrowUp', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(k)) return;
  const all = [...document.querySelectorAll('.pm-cell')];
  let t;
  if (k === 'ArrowLeft' || k === 'ArrowRight') {
    if ((k === 'ArrowRight' && el.selectionEnd < el.value.length) || (k === 'ArrowLeft' && el.selectionStart > 0)) return;
    t = all[all.indexOf(el) + (k === 'ArrowRight' ? 1 : -1)];
  } else {
    const col = all.filter(x => x.dataset.pmCol === el.dataset.pmCol);
    t = col[col.indexOf(el) + (k === 'ArrowUp' || (k === 'Enter' && e.shiftKey) ? -1 : 1)];
  }
  if (t) { e.preventDefault(); t.focus(); }
}
if (!document.getElementById('pm-style')) {
  const s = document.createElement('style'); s.id = 'pm-style';
  s.textContent = '.pm-step{display:grid;grid-template-columns:20px minmax(0,1fr) 20px;width:100%;height:36px;border:1px solid var(--border-hairline);border-radius:6px;background:var(--white);overflow:hidden;transition:border-color 120ms,background 120ms,box-shadow 120ms}.pm-step:hover{border-color:var(--sage)}.pm-step:focus-within{border-color:var(--forest);box-shadow:var(--ring)}.pm-step.on{background:var(--ivory);border-color:var(--forest)}.pm-step button{border:none;background:none;padding:0;display:flex;align-items:center;justify-content:center;color:var(--text-caption);cursor:pointer;transition:color 120ms,background 120ms}.pm-step button:hover:not(:disabled){color:var(--forest);background:var(--ivory-200)}.pm-step button:disabled{color:var(--ivory-300);cursor:default}.pm-cell{width:100%;min-width:0;height:100%;border:none;background:transparent;text-align:center;font-family:var(--font-sans);font-size:14.5px;font-weight:600;color:var(--forest);font-variant-numeric:tabular-nums;outline:none;padding:0}.pm-cell::placeholder{color:var(--ivory-300);font-weight:400}';
  document.head.appendChild(s);
}

function PmPrice({ label, value, onChange, accent }) {
  return <label style={{ display:'flex', alignItems:'center', gap:4, height:28, padding:'0 7px', border:`1.5px solid ${accent ? 'var(--ochre)' : 'var(--border-hairline)'}`, borderRadius:6, background:'var(--white)' }}>
    <span style={{ fontSize:10, fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--text-caption)', width:28 }}>{label}</span>
    <input value={value} onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))} placeholder="—" inputMode="decimal" style={{ width:'100%', minWidth:0, border:'none', outline:'none', fontFamily:'var(--font-sans)', fontSize:13, fontWeight:500, color:'var(--forest)', textAlign:'right', fontVariantNumeric:'tabular-nums', background:'transparent' }} />
  </label>;
}
const pmCap = { fontSize:11.5, color:'var(--text-caption)', fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap' };

function PmHead() {
  const vis = usePmStores(), cols = pmColsFor(vis.length);
  const h = { fontSize:11, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-caption)' };
  return <div className="pm-row pm-head" style={{ display:'grid', gridTemplateColumns:cols, gap:10, alignItems:'end' }}>
    <span style={h}>Format</span><span style={h}>Price</span>
    {vis.map(st => <span key={st.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:1, minWidth:0 }}>
      <span style={{ fontSize:12, fontWeight:600, color:'var(--forest)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:'100%' }}>{st.name}</span>
      <span style={{ fontSize:11, color:'var(--text-caption)' }}>{st.city}</span>
    </span>)}
    <span style={{ ...h, textAlign:'right' }}>Total</span>
  </div>;
}

function PurchaseMatrix({ p, variants, qtys, setQty, inCart, editing, onPrice, footer, active, onRow }) {
  const vs = variants || p.variants;
  const vis = usePmStores(), cols = pmColsFor(vis.length);
  const q = (v, st) => qtys[pmKey(p, v, st)] || 0;
  return <div style={{ display:'flex', flexDirection:'column' }}>
    {vs.map((v, i) => { const vi = p.variants.indexOf(v), u = pmEff(v), lo = v.stock <= 8, rc = PM_STORES.reduce((s, st) => s + q(v, st), 0), on = active === vi;
      return <div key={v.size} className="pm-row" onClick={() => onRow && onRow(vi)} style={{ display:'grid', gridTemplateColumns:cols, gap:10, alignItems:'center', padding:'8px 0', borderTop:i ? '1px solid var(--ivory-200)' : 'none', boxShadow:on ? 'inset 3px 0 0 var(--forest)' : 'none', paddingLeft:on ? 10 : 0, transition:'padding 160ms' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
          <span style={{ fontSize:14.5, fontWeight:600, color:'var(--forest)' }}>{v.size}</span>
          <span style={{ ...pmCap, color:lo ? 'var(--ochre-600)' : pmCap.color, fontWeight:lo ? 600 : 400 }}>{v.cs}/cs · {v.stock - rc} avail.</span>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:2, minWidth:0 }}>
              <span style={{ fontSize:14.5, fontWeight:600, color:'var(--forest)', fontVariantNumeric:'tabular-nums' }}>{flMoney(u)}<span style={{ fontSize:11.5, fontWeight:400, color:'var(--text-caption)' }}> /ea</span></span>
              <span style={pmCap}>{pmHasYour(v) ? <React.Fragment><s>{flMoney(v.reg)}</s> <span style={{ color:'var(--ochre-600)', fontWeight:600 }}>−{Math.round((1 - v.your / v.reg) * 100)}%</span></React.Fragment> : `${flMoney(u * v.cs)} /cs`}</span>
            </div>
        {vis.map((st, si) => { const n = q(v, st);
          return <div key={st.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:2 }}>
            <div className={'pm-step' + (n ? ' on' : '')} onClick={e => e.stopPropagation()}>
              <button type="button" tabIndex={-1} data-dec="" aria-label="One case less" disabled={!n} onClick={() => { setQty(p, v, st, n - 1); onRow && onRow(vi); }}><Lu name="minus" size={12} stroke={2.2} /></button>
              <input className="pm-cell" data-pm-col={si} value={n || ''} placeholder="0" inputMode="numeric" aria-label={`${p.name} ${v.size} · ${st.name} cases`}
                onFocus={e => { e.target.select(); onRow && onRow(vi); }} onKeyDown={pmNav} onChange={e => setQty(p, v, st, parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)} />
              <button type="button" tabIndex={-1} data-inc="" aria-label="One case more" disabled={rc >= v.stock} onClick={() => { setQty(p, v, st, n + 1); onRow && onRow(vi); }}><Lu name="plus" size={12} stroke={2.2} /></button>
            </div>
          </div>; })}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:2 }}>
          <span style={{ fontSize:14.5, fontWeight:rc ? 600 : 400, color:rc ? 'var(--forest)' : 'var(--text-caption)', fontVariantNumeric:'tabular-nums' }}>{rc ? flMoney(u * v.cs * rc) : '—'}</span>
          {rc > 0 && <span style={pmCap}>{rc} cs</span>}
        </div>
      </div>; })}
    {footer && vs.length > 1 && (() => { const per = vis.map(st => vs.reduce((s, v) => s + q(v, st), 0)), tot = vs.reduce((s, v) => s + vis.reduce((t, st) => t + q(v, st), 0) * pmEff(v) * v.cs, 0);
      return <div className="pm-row pm-foot" style={{ display:'grid', gridTemplateColumns:cols, gap:10, alignItems:'center', padding:'10px 0 2px', borderTop:'1px solid var(--ivory-300)' }}>
        <span style={{ fontSize:12, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-muted)' }}>Per store</span><span></span>
        {per.map((n, i) => <span key={i} style={{ textAlign:'center', fontSize:13.5, fontWeight:600, color:n ? 'var(--forest)' : 'var(--text-caption)', fontVariantNumeric:'tabular-nums' }}>{n ? `${n} cs` : '—'}</span>)}
        <span style={{ textAlign:'right', fontSize:15, fontWeight:600, color:'var(--forest)', fontVariantNumeric:'tabular-nums' }}>{tot ? flMoney(tot) : '—'}</span>
      </div>; })()}
  </div>;
}

// Every grid writes straight to the shared cart: one number per box, and it's the number in the cart.
// Nothing is final until the buyer submits from the cart, so there's no separate "add" step to forget.
function usePmCart() {
  const [lines] = useSharedLines();
  const qtys = React.useMemo(() => { const o = {}; lines.forEach(l => { o[l.p.key] = l.qty; }); return o; }, [lines]);
  const setQty = (p, v, st, n) => {
    const next = pmSet(qtys, p, v, st, n), val = next[pmKey(p, v, st)] || 0;
    ofCartSetQty(pmLine(p, v, val, st), val);
    return val;
  };
  return [qtys, setQty];
}
// Slim line under a grid: what's in the cart from these products, and a way to review it.
function PmCartLine({ sum, onView, label, style }) {
  const has = sum.cases > 0;
  return <div role="status" aria-live="polite" style={{ display:'flex', alignItems:'center', gap:12, flexWrap:'wrap', fontSize:14, color:has ? 'var(--forest)' : 'var(--text-muted)', fontVariantNumeric:'tabular-nums', ...style }}>
    <span style={{ display:'inline-flex', alignItems:'center', gap:7 }}>
      {has && <span style={{ width:20, height:20, borderRadius:'50%', background:'var(--status-positive, #1F6B3A)', color:'#fff', display:'inline-flex', alignItems:'center', justifyContent:'center' }}><Lu name="check" size={12} stroke={3} /></span>}
      {has ? <span><strong style={{ fontWeight:600 }}>{sum.cases} {sum.cases === 1 ? 'case' : 'cases'} · {flMoney(sum.total)}</strong> in your cart{label ? ' ' + label : ''}{sum.stores > 1 ? ' across ' + sum.stores + ' stores' : ''}</span>
        : <span>Type cases in any box. They go straight into your cart.</span>}
    </span>
    {has && onView && <button type="button" onClick={onView} style={{ border:'none', background:'none', padding:0, font:'inherit', fontSize:14, fontWeight:600, color:'var(--forest)', textDecoration:'underline', textUnderlineOffset:3, cursor:'pointer' }}>Review cart</button>}
  </div>;
}
Object.assign(window, { PM_STORES, PM_COLS, pmColsFor, usePmStores, usePmCart, PmCartLine, pmEff, pmHasYour, pmKey, pmLine, pmSet, pmSummary, pmMerge, PmHead, PurchaseMatrix });
