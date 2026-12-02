// Open Fields back office: Merchandising (Collections, Tags, Sale prices).
// Reads and writes the shared merchandising store, so changes show on the buyer portal.
const MDS = window.OpenFieldsDesignSystem_f61653;
const mInk = 'var(--forest)', mMuted = 'var(--text-muted)', mLine = 'var(--ivory-300)', mSoft = 'var(--ivory-200)';
const mCard = { background: 'var(--white)', border: '1px solid ' + mLine, borderRadius: 'var(--radius-lg)' };
const M_CATS = [...new Set(OF_CATALOG.map(p => p.cat))];
const M_PRODUCERS = [...new Set(OF_CATALOG.map(p => p.brand))].sort();
const mRange = p => { const r = p.sizes.map(s => s.reg); const lo = Math.min(...r), hi = Math.max(...r); return lo === hi ? money(lo) : money(lo) + '–' + money(hi); };

/* ------------------------------ small parts ------------------------------ */
function MBtn({ kind = 'secondary', children, style, ...rest }) {
  const base = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, height: 38, padding: '0 15px', borderRadius: 'var(--radius-md)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, cursor: rest.disabled ? 'default' : 'pointer', whiteSpace: 'nowrap', opacity: rest.disabled ? 0.45 : 1 };
  const k = { primary: { background: mInk, color: 'var(--ivory)', border: '1px solid ' + mInk }, secondary: { background: 'var(--white)', color: mInk, border: '1px solid ' + mLine }, ghost: { background: 'transparent', color: mInk, border: '1px solid transparent' }, danger: { background: 'var(--white)', color: '#A3322A', border: '1px solid #E7C2BD' } }[kind];
  return <button type="button" style={{ ...base, ...k, ...style }} {...rest}>{children}</button>;
}
function MPill({ tone = 'neutral', children, style }) {
  const t = { live: ['#E3F1E7', '#1F6B3A'], scheduled: ['#E4ECF3', '#2D5A7B'], draft: [mSoft, mMuted], ended: [mSoft, mMuted], sale: ['#F6E7C8', '#7A5314'], neutral: [mSoft, mInk], accent: ['#E7EDE4', mInk] }[tone] || [mSoft, mInk];
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 9px', borderRadius: 999, background: t[0], color: t[1], fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', ...style }}>{children}</span>;
}
const mInput = { height: 38, padding: '0 11px', border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', background: 'var(--white)', fontFamily: 'inherit', fontSize: 14, color: mInk, minWidth: 0 };
function MField({ label, hint, children }) {
  return <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <span style={{ fontSize: 13, fontWeight: 600, color: mInk }}>{label}</span>
    {children}
    {hint && <span style={{ fontSize: 12, color: mMuted }}>{hint}</span>}
  </label>;
}
function MSeg({ value, options, onChange, label }) {
  return <div role="radiogroup" aria-label={label} className="bo-seg" style={{ display: 'inline-flex', gap: 2, padding: 3, borderRadius: 'var(--radius-md)', background: mSoft, border: '1px solid ' + mLine }}>
    {options.map(([v, l]) => { const on = v === value;
      return <button key={v} type="button" role="radio" aria-checked={on} onClick={() => onChange(v)} style={{ height: 32, padding: '0 13px', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13.5, fontWeight: on ? 600 : 500, background: on ? 'var(--white)' : 'transparent', color: mInk, boxShadow: on ? '0 1px 2px rgba(13,33,27,.12)' : 'none', whiteSpace: 'nowrap' }}>{l}</button>; })}
  </div>;
}
function MCheck({ checked, onChange, label }) {
  return <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} aria-label={label} style={{ width: 17, height: 17, accentColor: 'var(--forest)', cursor: 'pointer', flex: 'none' }} />;
}
function MHead({ eyebrow, title, sub, actions }) {
  return <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', marginBottom: 24 }}>
    <div style={{ maxWidth: 680 }}>
      <div className="of-eyebrow">{eyebrow}</div>
      <h1 style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, fontSize: 'clamp(30px,3.4vw,42px)', letterSpacing: '-0.02em', color: mInk, margin: '8px 0 6px' }}>{title}</h1>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: 'var(--text-body)' }}>{sub}</p>
    </div>
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{actions}</div>
  </div>;
}
let mToastT = null;
function useToast() {
  const [msg, setMsg] = React.useState('');
  const show = t => { setMsg(t); clearTimeout(mToastT); mToastT = setTimeout(() => setMsg(''), 1800); };
  const el = msg ? <div role="status" style={{ position: 'fixed', left: '50%', bottom: 24, transform: 'translateX(-50%)', zIndex: 60, background: mInk, color: 'var(--ivory)', padding: '10px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 600, boxShadow: '0 8px 24px rgba(13,33,27,.25)', display: 'inline-flex', alignItems: 'center', gap: 8 }}><Lu name="check" size={15} stroke={2.4} />{msg}</div> : null;
  return [show, el];
}

/* ------------------------------ header ------------------------------ */
function MTopBar() {
  return <div style={{ background: 'var(--forest)', color: 'var(--ivory-70)' }}>
    <div className="bo-top" style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', height: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--status-positive)' }}></span>Back office · Merchandising</span>
      <span style={{ whiteSpace: 'nowrap' }}>Changes go live on the buyer portal when you save</span>
    </div>
  </div>;
}
const BO_NAV = [['Order Queue.html', 'Orders'], ['Product Catalog.html', 'Catalogue'], ['Merchandising.html#collections', 'Collections'], ['Merchandising.html#tags', 'Tags'], ['Merchandising.html#sales', 'Sale prices']];
function MHeader({ tab }) {
  return <header style={{ position: 'sticky', top: 0, zIndex: 30, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid ' + mLine }}>
    <div className="bo-hdr" style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', gap: 20 }}>
      <a href="Order Queue.html" aria-label="Back office home" style={{ display: 'inline-flex' }}><MDS.Logo variant="primary" height={24} /></a>
      <span style={{ width: 1, height: 26, background: mLine }}></span>
      <nav aria-label="Back office" style={{ display: 'flex', gap: 4 }}>
        {BO_NAV.map(([href, label]) => { const on = label.toLowerCase().startsWith(tab === 'sales' ? 'sale' : tab);
          return <a key={label} href={href} aria-current={on ? 'page' : undefined} style={{ height: 36, padding: '0 13px', display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--radius-md)', fontSize: 14.5, fontWeight: on ? 600 : 500, color: mInk, background: on ? mSoft : 'transparent', whiteSpace: 'nowrap' }}>{label}</a>; })}
        <span title="Not built in this prototype" style={{ height: 36, padding: '0 12px', display: 'inline-flex', alignItems: 'center', fontSize: 14, color: 'var(--text-caption)', whiteSpace: 'nowrap' }}>Retail accounts</span>
      </nav>
      <span style={{ flex: 1 }}></span>
      <a href="Wholesale Landing v2.html" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 600, color: mInk, whiteSpace: 'nowrap' }}>View as buyer →</a>
    </div>
  </header>;
}

/* ============================== COLLECTIONS ============================== */
const NEW_COL = () => ({ id: 'c-' + Date.now().toString(36), title: '', eyebrow: '', type: 'smart', match: 'all', rules: [{ field: 'tag', value: 'New' }], ids: [], sort: 'az', home: false, tile: false, status: 'draft', start: '', end: '' });
function ruleText(c) {
  if (c.type === 'manual') return (c.ids || []).length + ' hand-picked';
  if (!(c.rules || []).length) return 'No conditions yet';
  return c.rules.map(r => r.field === 'sale' ? (r.value === 'no' ? 'not on sale' : 'on sale') : (RULE_FIELDS.find(f => f[0] === r.field) || [0, r.field])[1] + ' is ' + r.value).join(c.match === 'any' ? ' or ' : ' and ');
}
function stateTone(s) { return s === 'Active' ? 'live' : s === 'Scheduled' ? 'scheduled' : s === 'Ended' ? 'ended' : 'draft'; }

function ColRow({ c, m, pos, total, onUp, onDown, onEdit, onHome }) {
  const n = collectionProducts(c, m).length, st = collectionState(c);
  return <div className="mc-row" style={{ display: 'grid', gridTemplateColumns: '64px minmax(0,1.6fr) minmax(0,1.2fr) 90px 150px 150px', gap: 14, alignItems: 'center', padding: '14px 18px', borderTop: '1px solid ' + mSoft }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {pos ? <React.Fragment>
        <span style={{ width: 22, fontSize: 13, fontWeight: 700, color: mMuted, fontVariantNumeric: 'tabular-nums' }}>{pos}</span>
        <span style={{ display: 'flex', flexDirection: 'column' }}>
          <button type="button" aria-label={'Move ' + c.title + ' up'} disabled={pos === 1} onClick={onUp} style={mArrow(pos === 1)}><Lu name="arrowUp" size={13} stroke={2.2} /></button>
          <button type="button" aria-label={'Move ' + c.title + ' down'} disabled={pos === total} onClick={onDown} style={mArrow(pos === total)}><Lu name="arrowDown" size={13} stroke={2.2} /></button>
        </span>
      </React.Fragment> : <span style={{ color: 'var(--text-caption)', fontSize: 13 }}>—</span>}
    </div>
    <button type="button" onClick={onEdit} style={{ all: 'unset', cursor: 'pointer', minWidth: 0 }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: mInk }}>{c.title || 'Untitled collection'}</div>
      <div style={{ fontSize: 12.5, color: mMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.eyebrow || 'No label'}{c.tile ? ' · featured tile' : ''}</div>
    </button>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
      <MPill tone="accent"><Lu name={c.type === 'smart' ? 'zap' : 'layers'} size={12} />{c.type === 'smart' ? 'Smart' : 'Manual'}</MPill>
      <span style={{ fontSize: 12.5, color: mMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ruleText(c)}</span>
    </div>
    <div style={{ fontSize: 14, fontWeight: 600, color: n ? mInk : 'var(--text-caption)', fontVariantNumeric: 'tabular-nums' }}>{n} {n === 1 ? 'product' : 'products'}</div>
    <div><MPill tone={stateTone(st)}>{st}{st === 'Scheduled' ? ' · ' + shortDay(c.start) : c.end && st === 'Active' ? ' · to ' + shortDay(c.end) : ''}</MPill></div>
    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
      <MBtn kind="ghost" style={{ height: 32, padding: '0 10px', fontSize: 13 }} onClick={onHome}>{c.home ? 'Remove from home' : 'Add to home'}</MBtn>
      <MBtn style={{ height: 32, padding: '0 10px', fontSize: 13 }} onClick={onEdit} aria-label={'Edit ' + c.title}><Lu name="pencil" size={13} /></MBtn>
    </div>
  </div>;
}
const mArrow = off => ({ width: 22, height: 16, border: 'none', background: 'transparent', color: off ? 'var(--ivory-300)' : mInk, cursor: off ? 'default' : 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' });

function CollectionsView({ m, update, toast }) {
  const [edit, setEdit] = React.useState(null);
  const home = m.collections.filter(c => c.home), other = m.collections.filter(c => !c.home);
  const move = (id, d) => update(s => { const hs = s.collections.filter(c => c.home), i = hs.findIndex(c => c.id === id), j = i + d; if (j < 0 || j >= hs.length) return s; const a = s.collections.indexOf(hs[i]), b = s.collections.indexOf(hs[j]); [s.collections[a], s.collections[b]] = [s.collections[b], s.collections[a]]; return s; });
  const toggleHome = c => { update(s => { const x = s.collections.find(y => y.id === c.id); x.home = !x.home; if (!x.home) x.tile = false; return s; }); toast(c.home ? 'Removed from the home page' : 'Added to the home page'); };
  const head = <div className="mc-row mc-head" style={{ display: 'grid', gridTemplateColumns: '64px minmax(0,1.6fr) minmax(0,1.2fr) 90px 150px 150px', gap: 14, padding: '11px 18px', background: mSoft, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: mMuted }}>
    <span>Order</span><span>Collection</span><span>Products in it</span><span>Size</span><span>Status</span><span></span>
  </div>;
  return <React.Fragment>
    <MHead eyebrow="Merchandising" title="Collections" sub="Collections are the rows and tiles buyers see on the home page. Smart collections fill themselves from tags, categories and sales, so they stay current without anyone touching them."
      actions={<React.Fragment><a href="Wholesale Landing v2.html" style={{ textDecoration: 'none' }}><MBtn><Lu name="eye" size={15} />View home page</MBtn></a><MBtn kind="primary" onClick={() => setEdit(NEW_COL())}><Lu name="plus" size={15} stroke={2.2} />Create collection</MBtn></React.Fragment>} />
    <section style={{ ...mCard, marginBottom: 22 }}>
      <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 10 }}><Lu name="home" size={18} /><span style={{ fontSize: 16, fontWeight: 600, color: mInk }}>On the home page</span><span style={{ fontSize: 13, color: mMuted }}>Top to bottom, in this order</span></div>
      <div className="bo-scroll">
        {head}
        <div className="mc-row" style={{ display: 'grid', gridTemplateColumns: '64px minmax(0,1.6fr) minmax(0,1.2fr) 90px 150px 150px', gap: 14, alignItems: 'center', padding: '14px 18px', borderTop: '1px solid ' + mSoft, background: 'var(--ivory-100, #FBF9F4)' }}>
          <span style={{ fontSize: 13, color: 'var(--text-caption)' }}>Fixed</span>
          <div><div style={{ fontSize: 15, fontWeight: 600, color: mInk }}>Reorder your regulars</div><div style={{ fontSize: 12.5, color: mMuted }}>Personal to each buyer, always first</div></div>
          <span style={{ fontSize: 12.5, color: mMuted }}>From each buyer's last six orders</span><span></span><MPill tone="live" style={{ justifySelf: 'start' }}>Active</MPill><span></span>
        </div>
        {home.map((c, i) => <ColRow key={c.id} c={c} m={m} pos={i + 1} total={home.length} onUp={() => move(c.id, -1)} onDown={() => move(c.id, 1)} onEdit={() => setEdit(JSON.parse(JSON.stringify(c)))} onHome={() => toggleHome(c)} />)}
      </div>
    </section>
    <section style={mCard}>
      <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 10 }}><Lu name="layers" size={18} /><span style={{ fontSize: 16, fontWeight: 600, color: mInk }}>Other collections</span><span style={{ fontSize: 13, color: mMuted }}>Saved but not on the home page</span></div>
      <div className="bo-scroll">
        {head}
        {other.length ? other.map(c => <ColRow key={c.id} c={c} m={m} onEdit={() => setEdit(JSON.parse(JSON.stringify(c)))} onHome={() => toggleHome(c)} />)
          : <div style={{ padding: '22px 18px', fontSize: 14, color: mMuted, borderTop: '1px solid ' + mSoft }}>Every collection is on the home page.</div>}
      </div>
    </section>
    {edit && <ColEditor c={edit} m={m} onClose={() => setEdit(null)}
      onSave={c => { update(s => { const i = s.collections.findIndex(x => x.id === c.id); if (i >= 0) s.collections[i] = c; else s.collections.push(c); return s; }); setEdit(null); toast('Collection saved'); }}
      onDelete={id => { update(s => { s.collections = s.collections.filter(x => x.id !== id); return s; }); setEdit(null); toast('Collection deleted'); }} />}
  </React.Fragment>;
}

function ColEditor({ c: init, m, onClose, onSave, onDelete }) {
  const [c, setC] = React.useState(init);
  const [q, setQ] = React.useState('');
  const [sure, setSure] = React.useState(false);
  const exists = m.collections.some(x => x.id === c.id);
  const set = patch => setC(x => ({ ...x, ...patch }));
  const setRule = (i, patch) => setC(x => ({ ...x, rules: x.rules.map((r, j) => j === i ? { ...r, ...patch } : r) }));
  const valuesFor = f => f === 'tag' ? m.tags : f === 'category' ? M_CATS : f === 'producer' ? M_PRODUCERS : ['yes', 'no'];
  const preview = collectionProducts(c, m);
  const pick = OF_CATALOG.filter(p => !q || (p.name + ' ' + p.brand + ' ' + p.cat).toLowerCase().includes(q.toLowerCase()));
  const toggleId = id => setC(x => ({ ...x, ids: x.ids.includes(id) ? x.ids.filter(y => y !== id) : [...x.ids, id] }));
  React.useEffect(() => { const k = e => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const canSave = c.title.trim().length > 0;
  return <React.Fragment>
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(13,33,27,.42)', zIndex: 50 }} />
    <aside role="dialog" aria-modal="true" aria-label={exists ? 'Edit collection' : 'Create collection'} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 600, maxWidth: '100vw', background: 'var(--white)', zIndex: 51, display: 'flex', flexDirection: 'column', boxShadow: '-18px 0 48px rgba(13,33,27,.16)' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid ' + mSoft, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div><div className="of-eyebrow">{exists ? 'Edit collection' : 'New collection'}</div><div style={{ fontSize: 22, fontWeight: 300, color: mInk, marginTop: 4 }}>{c.title || 'Untitled collection'}</div></div>
        <button type="button" onClick={onClose} aria-label="Close" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: mInk }}><Lu name="x" size={22} /></button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
          <MField label="Title" hint="What buyers see as the row heading"><input style={mInput} value={c.title} placeholder="New this week" onChange={e => set({ title: e.target.value })} autoFocus /></MField>
          <MField label="Small label above it" hint="Optional"><input style={mInput} value={c.eyebrow} placeholder="Just landed" onChange={e => set({ eyebrow: e.target.value })} /></MField>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: mInk }}>How products get in</span>
          <MSeg label="Collection type" value={c.type} onChange={v => set({ type: v, sort: v === 'manual' ? 'manual' : (c.sort === 'manual' ? 'az' : c.sort) })} options={[['smart', 'Smart: by conditions'], ['manual', 'Manual: pick products']]} />
          {c.type === 'smart' ? <div style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 14, color: mInk }}>Products must match
              <select style={{ ...mInput, height: 34 }} value={c.match} onChange={e => set({ match: e.target.value })}><option value="all">all conditions</option><option value="any">any condition</option></select></div>
            {c.rules.map((r, i) => <div key={i} className="mc-rule" style={{ display: 'grid', gridTemplateColumns: '1fr auto 1.2fr 34px', gap: 8, alignItems: 'center' }}>
              <select style={mInput} aria-label="Condition field" value={r.field} onChange={e => setRule(i, { field: e.target.value, value: valuesFor(e.target.value)[0] })}>{RULE_FIELDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              <span style={{ fontSize: 13.5, color: mMuted }}>is</span>
              <select style={mInput} aria-label="Condition value" value={r.value} onChange={e => setRule(i, { value: e.target.value })}>{valuesFor(r.field).map(v => <option key={v} value={v}>{r.field === 'sale' ? (v === 'yes' ? 'Yes' : 'No') : v}</option>)}</select>
              <button type="button" aria-label="Remove condition" onClick={() => setC(x => ({ ...x, rules: x.rules.filter((_, j) => j !== i) }))} style={{ width: 34, height: 34, border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', background: 'var(--white)', color: mInk, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Lu name="x" size={15} /></button>
            </div>)}
            <div><MBtn kind="ghost" style={{ height: 32, padding: '0 6px', fontSize: 13.5 }} onClick={() => setC(x => ({ ...x, rules: [...x.rules, { field: 'tag', value: m.tags[0] }] }))}><Lu name="plus" size={14} stroke={2.2} />Add condition</MBtn></div>
          </div>
          : <div style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <div style={{ padding: 10, borderBottom: '1px solid ' + mSoft, display: 'flex', gap: 10, alignItems: 'center' }}>
              <input style={{ ...mInput, flex: 1 }} placeholder="Search products to add" value={q} onChange={e => setQ(e.target.value)} />
              <span style={{ fontSize: 13, color: mMuted, whiteSpace: 'nowrap' }}>{c.ids.length} picked</span>
            </div>
            <div style={{ maxHeight: 260, overflowY: 'auto' }}>
              {pick.map(p => <label key={p.id} style={{ display: 'grid', gridTemplateColumns: '20px 1fr auto', gap: 10, alignItems: 'center', padding: '9px 12px', borderBottom: '1px solid ' + mSoft, cursor: 'pointer', background: c.ids.includes(p.id) ? 'var(--ivory-100, #FBF9F4)' : 'var(--white)' }}>
                <MCheck checked={c.ids.includes(p.id)} onChange={() => toggleId(p.id)} label={'Include ' + p.name} />
                <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 14, fontWeight: 500, color: mInk }}>{p.name}</span><span style={{ fontSize: 12, color: mMuted }}>{p.brand} · {p.cat}</span></span>
                <span style={{ fontSize: 12.5, color: mMuted, fontVariantNumeric: 'tabular-nums' }}>{mRange(p)}/ea</span>
              </label>)}
            </div>
          </div>}
        </div>

        <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <MField label="Sort products by"><select style={mInput} value={c.sort} onChange={e => set({ sort: e.target.value })}>
            {c.type === 'manual' && <option value="manual">The order you picked them</option>}
            <option value="az">Name, A to Z</option><option value="price-asc">Price, low to high</option><option value="price-desc">Price, high to low</option><option value="discount">Biggest discount first</option>
          </select></MField>
          <MField label="Status"><MSeg label="Status" value={c.status} onChange={v => set({ status: v })} options={[['active', 'Active'], ['draft', 'Draft']]} /></MField>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: mInk }}>Where it shows</span>
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: mInk, cursor: 'pointer' }}><MCheck checked={c.home} onChange={v => set({ home: v, tile: v ? c.tile : false })} label="Show on the home page" />Show as a row on the home page</label>
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: c.home ? mInk : 'var(--text-caption)', cursor: c.home ? 'pointer' : 'default' }}><MCheck checked={c.tile} onChange={v => c.home && set({ tile: v })} label="Feature as a tile" />Also feature it as a tile under "Featured collections"</label>
        </div>

        <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <MField label="Starts" hint="Leave blank to start now"><input type="date" style={mInput} value={c.start} onChange={e => set({ start: e.target.value })} /></MField>
          <MField label="Ends" hint="Leave blank to run until you stop it"><input type="date" style={mInput} value={c.end} min={c.start || undefined} onChange={e => set({ end: e.target.value })} /></MField>
        </div>

        <div style={{ background: 'var(--ivory)', border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: mInk }}>{preview.length} {preview.length === 1 ? 'product' : 'products'} in this collection</span>
            <span style={{ fontSize: 12, color: mMuted }}>Updates as you change it</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {preview.slice(0, 14).map(p => { const s = activeSale(p.id, m); return <span key={p.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 999, background: 'var(--white)', border: '1px solid ' + mLine, fontSize: 12.5, color: mInk }}>{p.name}{s && <span style={{ color: '#7A5314', fontWeight: 700 }}>−{s.pct}%</span>}</span>; })}
            {preview.length > 14 && <span style={{ fontSize: 12.5, color: mMuted, padding: '5px 4px' }}>+{preview.length - 14} more</span>}
            {!preview.length && <span style={{ fontSize: 13, color: mMuted }}>Nothing matches yet. Try another condition, or pick products by hand.</span>}
          </div>
        </div>
      </div>
      <div style={{ padding: '16px 24px', borderTop: '1px solid ' + mSoft, display: 'flex', gap: 10, alignItems: 'center', background: 'var(--ivory-200)' }}>
        {exists && (sure ? <MBtn kind="danger" onClick={() => onDelete(c.id)}>Yes, delete it</MBtn> : <MBtn kind="danger" onClick={() => setSure(true)}><Lu name="trash" size={14} />Delete</MBtn>)}
        <span style={{ flex: 1 }} />
        <MBtn onClick={onClose}>Cancel</MBtn>
        <MBtn kind="primary" disabled={!canSave} onClick={() => canSave && onSave({ ...c, title: c.title.trim() })}>{exists ? 'Save changes' : 'Create collection'}</MBtn>
      </div>
    </aside>
  </React.Fragment>;
}

/* ================================ TAGS ================================ */
function TagsView({ m, update, toast }) {
  const [sel, setSel] = React.useState([]);
  const [q, setQ] = React.useState('');
  const [only, setOnly] = React.useState('');
  const [newTag, setNewTag] = React.useState('');
  const [bulk, setBulk] = React.useState(m.tags[0] || '');
  const [renaming, setRenaming] = React.useState(null);
  const [delAsk, setDelAsk] = React.useState(null);
  const count = t => OF_CATALOG.filter(p => tagsOf(p.id, m).includes(t)).length;
  const rows = OF_CATALOG.filter(p => (!q || (p.name + ' ' + p.brand + ' ' + p.sku).toLowerCase().includes(q.toLowerCase())) && (!only || tagsOf(p.id, m).includes(only)));
  const allOn = rows.length && rows.every(p => sel.includes(p.id));
  const addTag = () => { const t = newTag.trim(); if (!t) return; if (m.tags.some(x => x.toLowerCase() === t.toLowerCase())) { toast('That tag already exists'); return; } update(s => { s.tags.push(t); return s; }); setNewTag(''); toast('Tag "' + t + '" added'); };
  const bulkApply = add => { if (!bulk || !sel.length) return; update(s => { sel.forEach(id => { const cur = s.productTags[id] || []; s.productTags[id] = add ? (cur.includes(bulk) ? cur : [...cur, bulk]) : cur.filter(t => t !== bulk); }); return s; }); toast((add ? 'Added "' : 'Removed "') + bulk + '" ' + (add ? 'to ' : 'from ') + sel.length + (sel.length === 1 ? ' product' : ' products')); };
  const removeOne = (id, t) => { update(s => { s.productTags[id] = (s.productTags[id] || []).filter(x => x !== t); return s; }); toast('Removed "' + t + '"'); };
  const addOne = (id, t) => { if (!t) return; update(s => { const cur = s.productTags[id] || []; if (!cur.includes(t)) s.productTags[id] = [...cur, t]; return s; }); toast('Added "' + t + '"'); };
  const rename = (from, to) => { to = to.trim(); setRenaming(null); if (!to || to === from) return; update(s => { s.tags = s.tags.map(t => t === from ? to : t); Object.keys(s.productTags).forEach(k => { s.productTags[k] = s.productTags[k].map(t => t === from ? to : t); }); s.collections.forEach(c => (c.rules || []).forEach(r => { if (r.field === 'tag' && r.value === from) r.value = to; })); return s; }); toast('Renamed to "' + to + '"'); };
  const del = t => { update(s => { s.tags = s.tags.filter(x => x !== t); Object.keys(s.productTags).forEach(k => { s.productTags[k] = s.productTags[k].filter(x => x !== t); }); return s; }); setDelAsk(null); if (only === t) setOnly(''); toast('Tag "' + t + '" deleted'); };
  const usedIn = t => m.collections.filter(c => (c.rules || []).some(r => r.field === 'tag' && r.value === t)).map(c => c.title);
  return <React.Fragment>
    <MHead eyebrow="Merchandising" title="Tags" sub="Tags group products for smart collections and for the filters buyers use. Add or remove a tag on many products at once." actions={null} />
    <div className="mt-grid" style={{ display: 'grid', gridTemplateColumns: '300px minmax(0,1fr)', gap: 20, alignItems: 'start' }}>
      <section style={mCard}>
        <div style={{ padding: '16px 18px', borderBottom: '1px solid ' + mSoft, fontSize: 16, fontWeight: 600, color: mInk }}>All tags</div>
        {m.tags.map(t => { const used = usedIn(t);
          return <div key={t} style={{ padding: '10px 14px 10px 18px', borderBottom: '1px solid ' + mSoft }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {renaming === t ? <input autoFocus defaultValue={t} style={{ ...mInput, height: 32, flex: 1 }} onBlur={e => rename(t, e.target.value)} onKeyDown={e => { if (e.key === 'Enter') rename(t, e.target.value); if (e.key === 'Escape') setRenaming(null); }} aria-label={'Rename ' + t} />
                : <button type="button" onClick={() => setOnly(only === t ? '' : t)} style={{ all: 'unset', cursor: 'pointer', flex: 1, display: 'flex', alignItems: 'center', gap: 8 }} aria-pressed={only === t}>
                    <MPill tone={only === t ? 'accent' : 'neutral'} style={{ boxShadow: only === t ? 'inset 0 0 0 1.5px var(--forest)' : 'none' }}><Lu name="tag" size={12} />{t}</MPill>
                    <span style={{ fontSize: 12.5, color: mMuted }}>{count(t)}</span>
                  </button>}
              {renaming !== t && <React.Fragment>
                <button type="button" aria-label={'Rename ' + t} onClick={() => setRenaming(t)} style={mIconBtn}><Lu name="pencil" size={13} /></button>
                <button type="button" aria-label={'Delete ' + t} onClick={() => setDelAsk(delAsk === t ? null : t)} style={mIconBtn}><Lu name="trash" size={13} /></button>
              </React.Fragment>}
            </div>
            {used.length > 0 && <div style={{ fontSize: 11.5, color: mMuted, marginTop: 5 }}>Used by: {used.join(', ')}</div>}
            {delAsk === t && <div style={{ marginTop: 8, padding: 10, borderRadius: 'var(--radius-md)', background: '#FBF1EF', fontSize: 12.5, color: '#7A2A22', display: 'flex', flexDirection: 'column', gap: 8 }}>
              Remove "{t}" from {count(t)} {count(t) === 1 ? 'product' : 'products'}{used.length ? ' and stop ' + used.length + (used.length === 1 ? ' collection' : ' collections') + ' matching on it' : ''}?
              <div style={{ display: 'flex', gap: 8 }}><MBtn kind="danger" style={{ height: 30, fontSize: 12.5 }} onClick={() => del(t)}>Delete tag</MBtn><MBtn style={{ height: 30, fontSize: 12.5 }} onClick={() => setDelAsk(null)}>Keep it</MBtn></div>
            </div>}
          </div>; })}
        <div style={{ padding: 14, display: 'flex', gap: 8 }}>
          <input style={{ ...mInput, flex: 1 }} placeholder="New tag, e.g. Holiday" value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => e.key === 'Enter' && addTag()} aria-label="New tag name" />
          <MBtn kind="primary" onClick={addTag} disabled={!newTag.trim()}>Add</MBtn>
        </div>
      </section>
      <section style={mCard}>
        <div style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', borderBottom: '1px solid ' + mSoft }}>
          <input style={{ ...mInput, flex: '1 1 220px' }} placeholder="Search products, producers, SKUs" value={q} onChange={e => setQ(e.target.value)} aria-label="Search products" />
          <select style={mInput} value={only} onChange={e => setOnly(e.target.value)} aria-label="Show products with tag"><option value="">All products</option>{m.tags.map(t => <option key={t} value={t}>Tagged {t}</option>)}</select>
        </div>
        <div style={{ padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', background: sel.length ? 'var(--ivory)' : 'var(--white)', borderBottom: '1px solid ' + mSoft, minHeight: 54 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: sel.length ? mInk : mMuted }}>{sel.length ? sel.length + ' selected' : 'Select products to tag them in bulk'}</span>
          {sel.length > 0 && <React.Fragment>
            <select style={{ ...mInput, height: 34 }} value={bulk} onChange={e => setBulk(e.target.value)} aria-label="Tag to add or remove">{m.tags.map(t => <option key={t} value={t}>{t}</option>)}</select>
            <MBtn kind="primary" style={{ height: 34 }} onClick={() => bulkApply(true)}><Lu name="plus" size={14} stroke={2.2} />Add tag</MBtn>
            <MBtn style={{ height: 34 }} onClick={() => bulkApply(false)}>Remove tag</MBtn>
            <MBtn kind="ghost" style={{ height: 34 }} onClick={() => setSel([])}>Clear</MBtn>
          </React.Fragment>}
        </div>
        <div className="bo-scroll">
          <div className="mt-row mc-head" style={{ display: 'grid', gridTemplateColumns: '28px minmax(0,1.4fr) minmax(0,1fr) 110px minmax(0,1.8fr)', gap: 12, padding: '10px 14px', background: mSoft, fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: mMuted, alignItems: 'center' }}>
            <MCheck checked={!!allOn} onChange={v => setSel(v ? [...new Set([...sel, ...rows.map(p => p.id)])] : sel.filter(id => !rows.some(p => p.id === id)))} label="Select all shown" />
            <span>Product</span><span>Producer</span><span>Category</span><span>Tags</span>
          </div>
          {rows.map(p => { const tags = tagsOf(p.id, m), on = sel.includes(p.id);
            return <div key={p.id} className="mt-row" style={{ display: 'grid', gridTemplateColumns: '28px minmax(0,1.4fr) minmax(0,1fr) 110px minmax(0,1.8fr)', gap: 12, padding: '10px 14px', alignItems: 'center', borderTop: '1px solid ' + mSoft, background: on ? 'var(--ivory-100, #FBF9F4)' : 'var(--white)' }}>
              <MCheck checked={on} onChange={v => setSel(v ? [...sel, p.id] : sel.filter(x => x !== p.id))} label={'Select ' + p.name} />
              <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: mInk }}>{p.name}</span><span style={{ fontSize: 12, color: mMuted }}>{p.sku}</span></span>
              <span style={{ fontSize: 13.5, color: 'var(--text-body)' }}>{p.brand}</span>
              <span style={{ fontSize: 13.5, color: 'var(--text-body)' }}>{p.cat}</span>
              <span style={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'center' }}>
                {tags.map(t => <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, height: 24, padding: '0 4px 0 9px', borderRadius: 999, background: mSoft, fontSize: 12, fontWeight: 600, color: mInk }}>{t}<button type="button" aria-label={'Remove ' + t + ' from ' + p.name} onClick={() => removeOne(p.id, t)} style={{ width: 18, height: 18, border: 'none', borderRadius: '50%', background: 'transparent', color: mMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}><Lu name="x" size={11} stroke={2.4} /></button></span>)}
                <select value="" onChange={e => addOne(p.id, e.target.value)} aria-label={'Add a tag to ' + p.name} style={{ height: 24, padding: '0 6px', border: '1px dashed ' + mLine, borderRadius: 999, background: 'var(--white)', fontFamily: 'inherit', fontSize: 12, color: mMuted, cursor: 'pointer' }}>
                  <option value="">+ tag</option>{m.tags.filter(t => !tags.includes(t)).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </span>
            </div>; })}
          {!rows.length && <div style={{ padding: 22, fontSize: 14, color: mMuted }}>No products match.</div>}
        </div>
      </section>
    </div>
  </React.Fragment>;
}
const mIconBtn = { width: 28, height: 28, border: '1px solid transparent', borderRadius: 'var(--radius-md)', background: 'transparent', color: mMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 };

/* ============================== SALE PRICES ============================== */
function SalesView({ m, update, toast }) {
  const today = todayISO();
  const [filter, setFilter] = React.useState('all');
  const [q, setQ] = React.useState('');
  const [sel, setSel] = React.useState([]);
  const [b, setB] = React.useState({ pct: 15, start: today, end: isoDay(Date.now() + 7 * 864e5), funded: 'Supplier' });
  const st = id => saleStatus(m.sales[id], today);
  const counts = { live: 0, scheduled: 0, ended: 0, none: 0 };
  OF_CATALOG.forEach(p => counts[st(p.id)]++);
  const ending = OF_CATALOG.filter(p => st(p.id) === 'live' && m.sales[p.id].end && (Date.parse(m.sales[p.id].end) - Date.parse(today)) / 864e5 <= 3).length;
  const rows = OF_CATALOG.filter(p => (filter === 'all' || st(p.id) === filter) && (!q || (p.name + ' ' + p.brand + ' ' + p.sku).toLowerCase().includes(q.toLowerCase())));
  const setSale = (id, patch, quiet) => { update(s => { const cur = s.sales[id] || { pct: 0, start: today, end: isoDay(Date.now() + 7 * 864e5), funded: 'Supplier' }; const next = { ...cur, ...patch }; if (!next.pct) delete s.sales[id]; else s.sales[id] = next; return s; }); if (!quiet) toast(patch.pct === 0 ? 'Sale removed' : 'Sale saved'); };
  const applyBulk = () => { if (!sel.length || !b.pct) return; update(s => { sel.forEach(id => { s.sales[id] = { pct: Number(b.pct), start: b.start, end: b.end, funded: b.funded }; }); return s; }); toast(b.pct + '% off set on ' + sel.length + (sel.length === 1 ? ' product' : ' products')); setSel([]); };
  const endNow = ids => { const y = isoDay(Date.now() - 864e5); update(s => { ids.forEach(id => { if (s.sales[id]) s.sales[id].end = y < s.sales[id].start ? s.sales[id].start : y; }); return s; }); toast(ids.length === 1 ? 'Sale ended' : ids.length + ' sales ended'); setSel([]); };
  const tone = { live: 'live', scheduled: 'scheduled', ended: 'ended' };
  const label = { live: 'Live', scheduled: 'Scheduled', ended: 'Ended', none: 'No sale' };
  const allOn = rows.length && rows.every(p => sel.includes(p.id));
  const stat = (k, n, sub) => <button type="button" onClick={() => setFilter(k)} style={{ all: 'unset', cursor: 'pointer', ...mCard, padding: '16px 18px', boxShadow: filter === k ? 'inset 0 0 0 2px var(--forest)' : 'none' }}>
    <div className="of-eyebrow" style={{ fontSize: 11 }}>{label[k] || k}</div>
    <div style={{ fontSize: 30, fontWeight: 300, color: mInk, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
    <div style={{ fontSize: 12.5, color: mMuted }}>{sub}</div>
  </button>;
  const COLS = '28px minmax(0,1.5fr) 110px 92px 120px 150px 150px 130px 110px 70px';
  return <React.Fragment>
    <MHead eyebrow="Merchandising" title="Sale prices" sub="Set a sale once and buyers see it everywhere: the sale badge and crossed-out price on cards, the product page, and the On sale collection. Sales start and end on their own dates."
      actions={<a href="Wholesale Landing v2.html#c-sale" style={{ textDecoration: 'none' }}><MBtn><Lu name="eye" size={15} />See On sale row</MBtn></a>} />
    <div className="bo-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
      {stat('live', counts.live, ending ? ending + ' ending in 3 days or less' : 'Showing to buyers now')}
      {stat('scheduled', counts.scheduled, 'Start on their own date')}
      {stat('ended', counts.ended, 'Kept for your records')}
      {stat('none', counts.none, 'Regular price only')}
    </div>
    <section style={mCard}>
      <div style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', borderBottom: '1px solid ' + mSoft }}>
        <MSeg label="Show" value={filter} onChange={setFilter} options={[['all', 'All'], ['live', 'Live'], ['scheduled', 'Scheduled'], ['ended', 'Ended'], ['none', 'No sale']]} />
        <input style={{ ...mInput, flex: '1 1 220px' }} placeholder="Search products, producers, SKUs" value={q} onChange={e => setQ(e.target.value)} aria-label="Search products" />
      </div>
      <div style={{ padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', background: sel.length ? 'var(--ivory)' : 'var(--white)', borderBottom: '1px solid ' + mSoft, minHeight: 58 }}>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: sel.length ? mInk : mMuted }}>{sel.length ? sel.length + ' selected:' : 'Select products to put several on sale at once'}</span>
        {sel.length > 0 && <React.Fragment>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><input type="number" min="1" max="90" value={b.pct} onChange={e => setB({ ...b, pct: e.target.value })} style={{ ...mInput, width: 70, height: 34 }} aria-label="Percent off" /><span style={{ fontSize: 13.5, color: mInk }}>% off</span></span>
          <span style={{ fontSize: 13.5, color: mMuted }}>from</span><input type="date" value={b.start} onChange={e => setB({ ...b, start: e.target.value })} style={{ ...mInput, height: 34 }} aria-label="Sale starts" />
          <span style={{ fontSize: 13.5, color: mMuted }}>to</span><input type="date" value={b.end} min={b.start} onChange={e => setB({ ...b, end: e.target.value })} style={{ ...mInput, height: 34 }} aria-label="Sale ends" />
          <select value={b.funded} onChange={e => setB({ ...b, funded: e.target.value })} style={{ ...mInput, height: 34 }} aria-label="Funded by"><option>Supplier</option><option>Open Fields</option></select>
          <MBtn kind="primary" style={{ height: 34 }} onClick={applyBulk} disabled={!b.pct}>Apply to {sel.length}</MBtn>
          <MBtn style={{ height: 34 }} onClick={() => endNow(sel.filter(id => m.sales[id]))}>End sales</MBtn>
          <MBtn kind="ghost" style={{ height: 34 }} onClick={() => setSel([])}>Clear</MBtn>
        </React.Fragment>}
      </div>
      <div className="bo-scroll">
        <div className="ms-row mc-head" style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '10px 14px', background: mSoft, fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: mMuted, alignItems: 'center' }}>
          <MCheck checked={!!allOn} onChange={v => setSel(v ? [...new Set([...sel, ...rows.map(p => p.id)])] : sel.filter(id => !rows.some(p => p.id === id)))} label="Select all shown" />
          <span>Product</span><span>Regular /ea</span><span>% off</span><span>Sale /ea</span><span>Starts</span><span>Ends</span><span>Funded by</span><span>Status</span><span></span>
        </div>
        {rows.map(p => { const s = m.sales[p.id], k = st(p.id), on = sel.includes(p.id), lo = Math.min(...p.sizes.map(x => x.reg));
          return <div key={p.id} className="ms-row" style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '10px 14px', alignItems: 'center', borderTop: '1px solid ' + mSoft, background: on ? 'var(--ivory-100, #FBF9F4)' : 'var(--white)' }}>
            <MCheck checked={on} onChange={v => setSel(v ? [...sel, p.id] : sel.filter(x => x !== p.id))} label={'Select ' + p.name} />
            <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: mInk }}>{p.name}</span><span style={{ fontSize: 12, color: mMuted }}>{p.brand} · {p.sizes.map(x => x.size).join(', ')}</span></span>
            <span style={{ fontSize: 14, color: 'var(--text-body)', fontVariantNumeric: 'tabular-nums' }}>{mRange(p)}</span>
            <input type="number" min="0" max="90" value={s ? s.pct : ''} placeholder="0" onChange={e => setSale(p.id, { pct: Math.max(0, Math.min(90, Number(e.target.value) || 0)) })} style={{ ...mInput, height: 34, width: '100%' }} aria-label={'Percent off for ' + p.name} />
            <span style={{ fontSize: 14, fontWeight: s && s.pct ? 700 : 400, color: s && s.pct ? '#7A5314' : 'var(--text-caption)', fontVariantNumeric: 'tabular-nums' }}>{s && s.pct ? money(salePrice(lo, s.pct)) + (p.sizes.length > 1 ? '+' : '') : '—'}</span>
            <input type="date" disabled={!s} value={s ? s.start : ''} onChange={e => setSale(p.id, { start: e.target.value })} style={{ ...mInput, height: 34, width: '100%', opacity: s ? 1 : 0.4 }} aria-label={'Sale start for ' + p.name} />
            <input type="date" disabled={!s} value={s ? s.end : ''} min={s ? s.start : undefined} onChange={e => setSale(p.id, { end: e.target.value })} style={{ ...mInput, height: 34, width: '100%', opacity: s ? 1 : 0.4 }} aria-label={'Sale end for ' + p.name} />
            <select disabled={!s} value={s ? s.funded : 'Supplier'} onChange={e => setSale(p.id, { funded: e.target.value })} style={{ ...mInput, height: 34, width: '100%', opacity: s ? 1 : 0.4 }} aria-label={'Funded by for ' + p.name}><option>Supplier</option><option>Open Fields</option></select>
            <span>{k === 'none' ? <span style={{ fontSize: 13, color: 'var(--text-caption)' }}>No sale</span> : <MPill tone={tone[k]}>{label[k]}</MPill>}</span>
            <span style={{ display: 'flex', justifyContent: 'flex-end' }}>{k === 'live' ? <MBtn kind="ghost" style={{ height: 30, padding: '0 8px', fontSize: 12.5 }} onClick={() => endNow([p.id])}>End</MBtn> : s ? <MBtn kind="ghost" style={{ height: 30, padding: '0 8px', fontSize: 12.5 }} onClick={() => setSale(p.id, { pct: 0 })}>Clear</MBtn> : null}</span>
          </div>; })}
        {!rows.length && <div style={{ padding: 22, fontSize: 14, color: mMuted }}>No products in this view.</div>}
      </div>
    </section>
  </React.Fragment>;
}

/* ================================ PAGE ================================ */
function MerchApp() {
  const read = () => { const h = location.hash.slice(1); return ['collections', 'tags', 'sales'].includes(h) ? h : 'collections'; };
  const [tab, setTab] = React.useState(read);
  const [m, update] = useMerch();
  const [toast, toastEl] = useToast();
  React.useEffect(() => { const h = () => { setTab(read()); window.scrollTo(0, 0); }; window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  const props = { m, update, toast };
  return <React.Fragment>
    <MTopBar />
    <MHeader tab={tab} />
    <main style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 32px 64px' }}>
      {tab === 'collections' && <CollectionsView {...props} />}
      {tab === 'tags' && <TagsView {...props} />}
      {tab === 'sales' && <SalesView {...props} />}
      <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', fontSize: 12.5, color: mMuted }}>
        <span>Prototype: changes are saved in this browser and show on the buyer side right away.</span>
        <MBtn kind="ghost" style={{ height: 30, fontSize: 12.5 }} onClick={() => { merchReset(); toast('Sample data restored'); }}>Reset sample data</MBtn>
      </div>
    </main>
    {toastEl}
  </React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<MerchApp />);
