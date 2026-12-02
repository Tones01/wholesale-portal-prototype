// Open Fields back office: shared kit (header, nav, buttons, pills, fields, toast) for every back-office screen.
const MDS = window.OpenFieldsDesignSystem_f61653;
const mInk = 'var(--forest)', mMuted = 'var(--text-muted)', mLine = 'var(--ivory-300)', mSoft = 'var(--ivory-200)';
const mCard = { background: 'var(--white)', border: '1px solid ' + mLine, borderRadius: 'var(--radius-lg)' };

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
function MTopBar({ label = 'Merchandising', note = 'Changes go live on the buyer portal when you save' }) {
  return <div style={{ background: 'var(--forest)', color: 'var(--ivory-70)' }}>
    <div className="bo-top" style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', height: 34, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--status-positive)' }}></span>Back office · {label}</span>
      <span style={{ whiteSpace: 'nowrap' }}>{note}</span>
    </div>
  </div>;
}
const BO_NAV = [['Order Queue.html', 'Orders'], ['Product Catalog.html', 'Catalogue'], ['Merchandising.html#collections', 'Collections'], ['Merchandising.html#tags', 'Tags'], ['Merchandising.html#sales', 'Sale prices'], ['Retail Accounts.html', 'Retail accounts']];
function MHeader({ active }) {
  return <header style={{ position: 'sticky', top: 0, zIndex: 30, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderBottom: '1px solid ' + mLine }}>
    <div className="bo-hdr" style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', gap: 20 }}>
      <a href="Order Queue.html" aria-label="Back office home" style={{ display: 'inline-flex' }}><MDS.Logo variant="primary" height={24} /></a>
      <span style={{ width: 1, height: 26, background: mLine }}></span>
      <nav aria-label="Back office" style={{ display: 'flex', gap: 4 }}>
        {BO_NAV.map(([href, label]) => { const on = label === active;
          return <a key={label} href={href} aria-current={on ? 'page' : undefined} style={{ height: 36, padding: '0 13px', display: 'inline-flex', alignItems: 'center', borderRadius: 'var(--radius-md)', fontSize: 14.5, fontWeight: on ? 600 : 500, color: mInk, background: on ? mSoft : 'transparent', whiteSpace: 'nowrap' }}>{label}</a>; })}
      </nav>
      <span style={{ flex: 1 }}></span>
      <a href="Wholesale Landing v2.html" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 600, color: mInk, whiteSpace: 'nowrap' }}>View as buyer →</a>
    </div>
  </header>;
}
const mIconBtn = { width: 28, height: 28, border: '1px solid transparent', borderRadius: 'var(--radius-md)', background: 'transparent', color: mMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 };
const mHeadRow = { fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: mMuted, background: mSoft };
