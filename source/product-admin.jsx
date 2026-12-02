// Open Fields — Back office · Product Catalog (staff-facing CRUD)
// Shopify-like utilitarian product configuration: list + full-page editor.
const { useState, useMemo, useRef, useEffect } = React;
const OFP = window.OpenFieldsDesignSystem_f61653;
const { Button, Badge, Input, Select } = OFP;

/* ------------------------------ icons ------------------------------ */
const PICONS = {
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  arrowL:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  copy:'<rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  upload:'<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
};
function PIc({ name, size = 18, stroke = 1.75, style }) {
  const d = PICONS[name]; if (!d) return null;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ display:'block', flex:'none', ...style }} dangerouslySetInnerHTML={{ __html: d }}></svg>;
}

/* ------------------------------ vocab ------------------------------ */
const PSTATUS = { Active:{ tone:'positive', note:'Visible to retailers' }, Draft:{ tone:'ochre', note:'Not yet published' }, Archived:{ tone:'neutral', note:'Hidden from portal' } };
const PFLOW = ['Active','Draft','Archived'];
const CATEGORIES = ['Flower','Pre-rolls','Concentrates','Vapes','Edibles','Beverages','Wellness'];
const PRODUCERS = ['North 40 Farms','Coulee Craft','Wheatland Extracts','Riverbend Farms','Great Plains','Sunfield Vapor','Borealis'];
function pmoney(n){ const v = Number(n); return isNaN(v) ? '—' : '$' + v.toLocaleString('en-CA',{ minimumFractionDigits:2, maximumFractionDigits:2 }); }

const PSEED = [
  { id:1,  sku:'OF-FL-1042', name:'Prairie Haze',           producer:'North 40 Farms',    brand:'North 40',        category:'Flower',       size:'3.5 g · 24/case',  price:'16.00', thc:'22–26%', cbd:'<1%',  desc:'Sativa-forward flower grown under prairie sun. Bright citrus nose, dense mid-size buds, hand-trimmed.', img:null, status:'Active',  updated:'Jul 15, 2026' },
  { id:2,  sku:'OF-PR-2210', name:'Riverbend Kush',         producer:'Coulee Craft',      brand:'Coulee Craft',    category:'Pre-rolls',    size:'5×0.5 g · 30/case',price:'15.00', thc:'18–22%', cbd:'<1%',  desc:'Indica pre-roll five-pack rolled from whole flower — no shake, no trim. Slow, even burn.', img:null, status:'Active',  updated:'Jul 15, 2026' },
  { id:3,  sku:'OF-CN-3390', name:'Badlands Diamonds',      producer:'Wheatland Extracts',brand:'Badlands',        category:'Concentrates', size:'1 g · 16/case',    price:'37.00', thc:'88–94%', cbd:'0%',   desc:'THCA diamonds in a terpene-rich sauce. Small-batch, cold-cured, strain-specific.', img:null, status:'Active',  updated:'Jul 14, 2026' },
  { id:4,  sku:'OF-CN-3355', name:'Sundance Live Rosin',    producer:'Wheatland Extracts',brand:'Badlands',        category:'Concentrates', size:'1 g · 20/case',    price:'26.00', thc:'72–78%', cbd:'<1%',  desc:'Solventless live rosin pressed from fresh-frozen Sundance. Full-melt, 90-micron.', img:null, status:'Active',  updated:'Jul 12, 2026' },
  { id:5,  sku:'OF-ED-5090', name:'Saskatoon Berry Gummies',producer:'Great Plains',      brand:'Prairie Sweets',  category:'Edibles',      size:'10 mg · 40/case',  price:'16.00', thc:'10 mg',  cbd:'0 mg', desc:'Soft gummies made with real Saskatoon berry purée. 2×5 mg scored pieces per pack.', img:null, status:'Active',  updated:'Jul 11, 2026' },
  { id:6,  sku:'OF-FL-1180', name:'Northern Lights',        producer:'Riverbend Farms',   brand:'Riverbend',       category:'Flower',       size:'7 g · 20/case',    price:'15.00', thc:'19–23%', cbd:'<1%',  desc:'Classic indica cut in a value 7 g format. Earthy, sweet, consistent harvest to harvest.', img:null, status:'Active',  updated:'Jul 10, 2026' },
  { id:7,  sku:'OF-VP-6120', name:'Lemon Coulee Live Pod',  producer:'Sunfield Vapor',      brand:'Sunfield',         category:'Vapes',        size:'1 g · 20/case',    price:'28.00', thc:'78–84%', cbd:'<1%',  desc:'Live resin 510 pod, single-strain Lemon Coulee. No added terpenes, no cutting agents.', img:null, status:'Active',  updated:'Jul 8, 2026' },
  { id:8,  sku:'OF-ED-5120', name:'Wild Mint Chews',        producer:'Great Plains',      brand:'Prairie Sweets',  category:'Edibles',      size:'10 ct · 40/case',  price:'14.00', thc:'10 mg',  cbd:'0 mg', desc:'Cooling mint chews, 1 mg per piece for precise low-dose sessions.', img:null, status:'Active',  updated:'Jul 8, 2026' },
  { id:9,  sku:'OF-WL-4180', name:'Calm CBN Softgels 20:1', producer:'Borealis',          brand:'Borealis',        category:'Wellness',     size:'30 ct · 12/case',  price:'27.00', thc:'1 mg',   cbd:'20 mg',desc:'Nighttime softgel with a 20:1 CBN-to-THC ratio. Awaiting final label proof.', img:null, status:'Draft',   updated:'Jul 16, 2026' },
  { id:10, sku:'OF-BV-7240', name:'Prairie Sparkling',      producer:'Coulee Craft',      brand:'Coulee Craft',    category:'Beverages',    size:'355 ml · 24/case', price:'12.00', thc:'5 mg',   cbd:'0 mg', desc:'Lightly sweet sparkling beverage, 5 mg fast-onset. Flavour TBD with producer.', img:null, status:'Draft',   updated:'Jul 16, 2026' },
  { id:11, sku:'OF-FL-1211', name:'Dusk OG',                producer:'North 40 Farms',    brand:'North 40',        category:'Flower',       size:'3.5 g · 24/case',  price:'17.00', thc:'24–28%', cbd:'<1%',  desc:'New evening-leaning OG cross from North 40. Pending first COA.', img:null, status:'Draft',   updated:'Jul 14, 2026' },
  { id:12, sku:'OF-FL-1099', name:'Harvest Moon',           producer:'Riverbend Farms',   brand:'Riverbend',       category:'Flower',       size:'28 g · 8/case',    price:'89.00', thc:'20–24%', cbd:'<1%',  desc:'Retired bulk format — replaced by the 7 g line.', img:null, status:'Archived',updated:'Jun 2, 2026' },
];
const BLANK = { sku:'', name:'', producer:'', brand:'', category:'Flower', size:'', price:'', thc:'', cbd:'', desc:'', img:null, status:'Draft', updated:'' };
function nextSku(products){ const n = 1300 + products.length; return 'OF-NW-' + n; }
function today(){ return new Date().toLocaleDateString('en-CA',{ month:'short', day:'numeric', year:'numeric' }); }

/* ------------------------------ chrome ------------------------------ */
function PTopBar() {
  return <div style={{ background:'var(--forest)', color:'var(--ivory-70)' }}>
    <div className="bo-top" style={{ maxWidth:1320, margin:'0 auto', padding:'0 32px', height:34, display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:12.5 }}>
      <span style={{ display:'inline-flex', alignItems:'center', gap:8, letterSpacing:'0.02em', whiteSpace:'nowrap' }}><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--status-positive)' }}></span>Back office · Catalog desk</span>
      <span style={{ display:'inline-flex', alignItems:'center', gap:18, whiteSpace:'nowrap' }}><span>ERP: Microsoft D365 · connected</span><span style={{ color:'var(--border-on-dark)' }}>|</span><span>Western Canada · SK / MB</span></span>
    </div>
  </div>;
}
const pIconBtn = { width:36, height:36, display:'inline-flex', alignItems:'center', justifyContent:'center', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', background:'var(--white)', color:'var(--forest)', cursor:'pointer' };
function PHeader() {
  return <header style={{ position:'sticky', top:0, zIndex:30, background:'rgba(255,255,255,0.86)', backdropFilter:'blur(16px)', WebkitBackdropFilter:'blur(16px)', borderBottom:'1px solid var(--ivory-300)' }}>
    <div className="bo-hdr" style={{ maxWidth:1320, margin:'0 auto', padding:'0 32px', height:64, display:'flex', alignItems:'center', gap:20 }}>
      <a href="Order Queue.html" aria-label="Back office home" style={{ display:'inline-flex' }}><OFP.Logo variant="primary" height={24} /></a>
      <span style={{ width:1, height:26, background:'var(--ivory-300)' }}></span>
      <nav aria-label="Back office" style={{ display:'flex', gap:4 }}>
        <a href="Order Queue.html" style={{ height:36, padding:'0 14px', display:'inline-flex', alignItems:'center', borderRadius:'var(--radius-md)', fontSize:14.5, fontWeight:500, color:'var(--forest)' }}>Orders</a>
        <a href="Product Catalog.html" aria-current="page" style={{ height:36, padding:'0 14px', display:'inline-flex', alignItems:'center', borderRadius:'var(--radius-md)', fontSize:14.5, fontWeight:600, color:'var(--forest)', background:'var(--ivory-200)' }}>Catalogue</a>
        {[['Merchandising.html#collections', 'Collections'], ['Merchandising.html#tags', 'Tags'], ['Merchandising.html#sales', 'Sale prices']].map(([href, l]) => <a key={l} href={href} style={{ height:36, padding:'0 13px', display:'inline-flex', alignItems:'center', borderRadius:'var(--radius-md)', fontSize:14.5, fontWeight:500, color:'var(--forest)', whiteSpace:'nowrap' }}>{l}</a>)}
        <a href="Retail Accounts.html" style={{ height:36, padding:'0 13px', display:'inline-flex', alignItems:'center', borderRadius:'var(--radius-md)', fontSize:14.5, fontWeight:500, color:'var(--forest)', whiteSpace:'nowrap' }}>Retail accounts</a>
      </nav>
      <span style={{ flex:1 }}></span>
      <a href="Wholesale Landing v2.html" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13.5, fontWeight:600, color:'var(--forest)', whiteSpace:'nowrap' }}>View as buyer →</a>
      <button title="Notifications" style={pIconBtn}><PIc name="bell" size={18} /></button>
      <div style={{ display:'flex', alignItems:'center', gap:9, paddingLeft:6 }}>
        <div style={{ width:32, height:32, borderRadius:'50%', background:'var(--sage-200)', color:'var(--forest)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:13 }}>PN</div>
        <div style={{ lineHeight:1.2 }}><div style={{ fontSize:13, fontWeight:600, color:'var(--forest)' }}>Priya N.</div><div style={{ fontSize:11, color:'var(--text-caption)' }}>Catalog desk</div></div>
      </div>
    </div>
  </header>;
}

/* ------------------------------ shared bits ------------------------------ */
function PStatusBadge({ status, style }) { return <Badge tone={PSTATUS[status].tone} variant="soft" dot style={style}>{status}</Badge>; }
function Thumb({ p, size = 44 }) {
  if (p.img) return <img src={p.img} alt={p.name} style={{ width:size, height:size, borderRadius:'var(--radius-md)', objectFit:'cover', border:'1px solid var(--ivory-300)', display:'block', flex:'none' }} />;
  return <div style={{ width:size, height:size, borderRadius:'var(--radius-md)', background:'var(--ivory-200)', border:'1px solid var(--ivory-300)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-caption)', flex:'none' }}><PIc name="image" size={Math.round(size*0.42)} /></div>;
}
function FieldLabel({ children }) { return <label style={{ fontFamily:'var(--font-sans)', fontWeight:500, fontSize:13, color:'var(--forest)' }}>{children}</label>; }
function PCard({ title, aside, children }) {
  return <section style={{ background:'var(--white)', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-lg)', padding:'20px 22px' }}>
    {(title || aside) && <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:16 }}>
      <h2 style={{ fontFamily:'var(--font-sans)', fontWeight:600, fontSize:15, color:'var(--forest)', margin:0 }}>{title}</h2>
      {aside && <span style={{ fontSize:12.5, color:'var(--text-caption)' }}>{aside}</span>}
    </div>}
    {children}
  </section>;
}
function Textarea({ label, value, onChange, placeholder, rows = 5, helper }) {
  const [focus, setFocus] = useState(false);
  return <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
    {label && <FieldLabel>{label}</FieldLabel>}
    <textarea rows={rows} value={value} placeholder={placeholder} onChange={onChange} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      style={{ resize:'vertical', fontFamily:'var(--font-sans)', fontSize:15, lineHeight:1.5, color:'var(--text-body)', background:'var(--white)', border:`1.5px solid ${focus ? 'var(--forest)' : 'var(--border-hairline)'}`, borderRadius:'var(--radius-md)', padding:'11px 14px', outline:'none', boxShadow:focus ? 'var(--ring)' : 'none', transition:'border-color 160ms, box-shadow 160ms' }}></textarea>
    {helper && <span style={{ fontSize:12.5, color:'var(--text-caption)' }}>{helper}</span>}
  </div>;
}

/* ------------------------------ list view ------------------------------ */
function PSegTabs({ filter, setFilter, counts, total }) {
  const items = [{ k:'All', n:total }].concat(PFLOW.map(s => ({ k:s, n:counts[s] || 0 })));
  return <div className="bo-seg" style={{ display:'inline-flex', background:'var(--ivory-200)', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', padding:3, gap:2 }}>
    {items.map(it => { const active = filter === it.k;
      return <button key={it.k} onClick={() => setFilter(it.k)} style={{ display:'inline-flex', alignItems:'center', gap:7, height:34, padding:'0 14px', border:'none', borderRadius:'var(--radius-sm)', cursor:'pointer', fontFamily:'var(--font-sans)', fontWeight:500, fontSize:13.5, background:active ? 'var(--white)' : 'transparent', color:active ? 'var(--forest)' : 'var(--text-muted)', boxShadow:active ? 'var(--shadow-sm)' : 'none', transition:'background 140ms, color 140ms' }}>
        {it.k}<span style={{ fontSize:11.5, fontWeight:600, fontVariantNumeric:'tabular-nums', color:active ? 'var(--text-muted)' : 'var(--text-caption)' }}>{it.n}</span>
      </button>; })}
  </div>;
}
const PCOLS = '56px 1.6fr 1.1fr 1fr 110px 96px 118px 108px 84px';
function PHead({ children, right }) { return <div style={{ fontSize:11, fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--text-caption)', textAlign:right ? 'right' : 'left' }}>{children}</div>; }
function ProductRow({ p, onEdit, onDuplicate, last }) {
  const [hover, setHover] = useState(false);
  const act = (extra) => ({ ...pIconBtn, width:32, height:32, ...extra });
  return <div onClick={() => onEdit(p.id)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    style={{ display:'grid', gridTemplateColumns:PCOLS, gap:14, padding:'11px 20px', alignItems:'center', minWidth:1000, borderBottom:last ? 'none' : '1px solid var(--ivory-200)', cursor:'pointer', background:hover ? 'var(--ivory-200)' : 'var(--white)', transition:'background 120ms' }}>
    <Thumb p={p} size={40} />
    <div style={{ minWidth:0 }}>
      <div style={{ fontSize:14, fontWeight:500, color:'var(--forest)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.name}</div>
      <div style={{ fontSize:12, color:'var(--text-caption)', fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.sku}{p.size ? ' · ' + p.size : ''}</div>
    </div>
    <span style={{ fontSize:13, color:'var(--text-body)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.producer}</span>
    <span style={{ fontSize:13, color:'var(--text-muted)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.brand}</span>
    <span style={{ fontSize:13, color:'var(--text-muted)' }}>{p.category}</span>
    <span style={{ textAlign:'right', fontSize:14, fontWeight:500, color:'var(--forest)', fontVariantNumeric:'tabular-nums' }}>{pmoney(p.price)}</span>
    <PStatusBadge status={p.status} />
    <span style={{ fontSize:12.5, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums' }}>{p.updated}</span>
    <div style={{ display:'flex', gap:6, justifyContent:'flex-end', opacity:hover ? 1 : 0, transition:'opacity 120ms' }}>
      <button title="Edit" style={act()} onClick={(e) => { e.stopPropagation(); onEdit(p.id); }}><PIc name="pencil" size={15} /></button>
      <button title="Duplicate" style={act()} onClick={(e) => { e.stopPropagation(); onDuplicate(p.id); }}><PIc name="copy" size={15} /></button>
    </div>
  </div>;
}
function ProductTable({ products, onEdit, onDuplicate }) {
  return <div style={{ background:'var(--white)', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-lg)', overflowX:'auto' }}>
    <div style={{ display:'grid', gridTemplateColumns:PCOLS, gap:14, padding:'13px 20px', minWidth:1000, borderBottom:'1px solid var(--ivory-300)', background:'var(--ivory-200)' }}>
      <PHead></PHead><PHead>Product</PHead><PHead>Producer</PHead><PHead>Brand</PHead><PHead>Category</PHead><PHead right>Price/ea</PHead><PHead>Status</PHead><PHead>Updated</PHead><PHead></PHead>
    </div>
    {products.length === 0 && <div style={{ padding:'56px 20px', textAlign:'center', color:'var(--text-muted)', fontSize:14 }}>No products match this filter.</div>}
    {products.map((p, i) => <ProductRow key={p.id} p={p} onEdit={onEdit} onDuplicate={onDuplicate} last={i === products.length - 1} />)}
  </div>;
}

/* ------------------------------ editor ------------------------------ */
function ImageField({ draft, set }) {
  const fileRef = useRef(null);
  const pick = (e) => { const f = e.target.files && e.target.files[0]; if (f) set('img', URL.createObjectURL(f)); e.target.value = ''; };
  return <div>
    <input ref={fileRef} type="file" accept="image/*" onChange={pick} style={{ display:'none' }} />
    {draft.img
      ? <div style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
          <img src={draft.img} alt="" style={{ width:180, height:180, objectFit:'cover', borderRadius:'var(--radius-lg)', border:'1px solid var(--ivory-300)', display:'block' }} />
          <div style={{ display:'flex', flexDirection:'column', gap:10, paddingTop:4 }}>
            <Button variant="secondary" size="sm" iconLeft={<PIc name="upload" size={15} />} onClick={() => fileRef.current.click()}>Replace image</Button>
            <Button variant="ghost" size="sm" iconLeft={<PIc name="trash" size={15} />} onClick={() => set('img', null)}>Remove</Button>
            <span style={{ fontSize:12.5, color:'var(--text-caption)', maxWidth:220, lineHeight:1.45 }}>Square, min 800×800. Product on plain background — bright, warm-neutral.</span>
          </div>
        </div>
      : <button onClick={() => fileRef.current.click()} style={{ width:'100%', padding:'34px 20px', display:'flex', flexDirection:'column', alignItems:'center', gap:10, background:'var(--ivory-100, var(--ivory-200))', border:'1.5px dashed var(--ivory-300)', borderRadius:'var(--radius-lg)', cursor:'pointer', color:'var(--text-muted)', fontFamily:'var(--font-sans)' }}>
          <span style={{ width:44, height:44, borderRadius:'50%', background:'var(--white)', border:'1px solid var(--ivory-300)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--forest)' }}><PIc name="upload" size={19} /></span>
          <span style={{ fontSize:14, fontWeight:500, color:'var(--forest)' }}>Upload product image</span>
          <span style={{ fontSize:12.5, color:'var(--text-caption)' }}>PNG or JPG · square · min 800×800</span>
        </button>}
  </div>;
}

function Editor({ product, isNew, products, onSave, onClose, onDelete, onDuplicate }) {
  const [draft, setDraft] = useState(product);
  const [tried, setTried] = useState(false);
  useEffect(() => { setDraft(product); setTried(false); }, [product.id]);
  const set = (k, v) => setDraft(d => ({ ...d, [k]: v }));
  const dirty = JSON.stringify(draft) !== JSON.stringify(product);
  const missing = { name:!draft.name.trim(), producer:!draft.producer, price:!draft.price || isNaN(Number(draft.price)) };
  const invalid = missing.name || missing.producer || missing.price;
  const err = (k, msg) => (tried && missing[k]) ? msg : undefined;
  const save = () => { if (invalid) { setTried(true); return; } onSave({ ...draft, updated: today() }); };

  return <div style={{ position:'fixed', inset:0, zIndex:50, background:'var(--white)', overflowY:'auto' }}>
    <div style={{ position:'sticky', top:0, zIndex:5, background:'rgba(255,255,255,0.9)', backdropFilter:'blur(16px)', WebkitBackdropFilter:'blur(16px)', borderBottom:'1px solid var(--ivory-300)' }}>
      <div style={{ maxWidth:1100, margin:'0 auto', padding:'0 32px', height:64, display:'flex', alignItems:'center', gap:16 }}>
        <Button variant="ghost" size="sm" iconLeft={<PIc name="arrowL" size={17} />} onClick={onClose}>{dirty ? 'Discard & back' : 'Back to catalog'}</Button>
        <span style={{ flex:1 }}></span>
        {dirty && <span style={{ fontSize:12.5, color:'var(--ochre-600)', fontWeight:500, whiteSpace:'nowrap' }}>Unsaved changes</span>}
        <PStatusBadge status={draft.status} />
        <Button variant="primary" size="sm" iconLeft={<PIc name="check" size={16} />} onClick={save}>{isNew ? 'Create product' : 'Save changes'}</Button>
      </div>
    </div>
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'32px 32px 72px' }}>
      <div style={{ marginBottom:24 }}>
        <div className="of-eyebrow">{isNew ? 'New product' : 'Edit product'}</div>
        <h1 style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:38, letterSpacing:'-0.02em', color:'var(--forest)', margin:'8px 0 0', lineHeight:1.06 }}>{draft.name.trim() || 'Untitled product'}</h1>
        {!isNew && <div style={{ fontSize:13, color:'var(--text-caption)', marginTop:6, fontVariantNumeric:'tabular-nums' }}>{draft.sku} · last updated {product.updated}</div>}
      </div>
      <div className="bo-edit" style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:24, alignItems:'start' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
          <PCard title="Details">
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <Input label="Strain / product name" placeholder="e.g. Prairie Haze" value={draft.name} error={err('name','Strain name is required.')} onChange={(e) => set('name', e.target.value)} />
              <Textarea label="Description" rows={5} placeholder="What retailers see on the portal — format, effects, what makes it move." value={draft.desc} onChange={(e) => set('desc', e.target.value)} helper="Plain, concrete copy. Sentence case, no hype." />
            </div>
          </PCard>
          <PCard title="Image">
            <ImageField draft={draft} set={set} />
          </PCard>
          <PCard title="Pricing & format">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              <Input label="Regular price (per each)" placeholder="0.00" value={draft.price} error={err('price','A valid price is required.')} helper="Wholesale price, CAD." iconLeft={<span style={{ fontSize:14, fontWeight:600 }}>$</span>} onChange={(e) => set('price', e.target.value)} />
              <Input label="Format & case size" placeholder="e.g. 3.5 g · 24/case" value={draft.size} onChange={(e) => set('size', e.target.value)} helper="Net weight or count, units per case." />
            </div>
          </PCard>
          <PCard title="Potency" aside="From the current COA">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
              <Input label="THC" placeholder="e.g. 22–26% or 10 mg" value={draft.thc} onChange={(e) => set('thc', e.target.value)} />
              <Input label="CBD" placeholder="e.g. <1% or 20 mg" value={draft.cbd} onChange={(e) => set('cbd', e.target.value)} />
            </div>
          </PCard>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
          <PCard title="Status">
            <Select value={draft.status} options={PFLOW} onChange={(e) => set('status', e.target.value)} />
            <div style={{ fontSize:12.5, color:'var(--text-muted)', marginTop:10 }}>{PSTATUS[draft.status].note}.</div>
          </PCard>
          <PCard title="Organization">
            <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
              <Select label="Producer" value={draft.producer} error={err('producer','Choose a producer.')} options={[{ value:'', label:'Select a producer…' }].concat(PRODUCERS)} onChange={(e) => set('producer', e.target.value)} />
              <Input label="Brand" placeholder="e.g. Badlands" value={draft.brand} onChange={(e) => set('brand', e.target.value)} helper="Consumer-facing brand, if different from producer." />
              <Select label="Category" value={draft.category} options={CATEGORIES} onChange={(e) => set('category', e.target.value)} />
              <Input label="SKU" value={draft.sku} disabled helper="Assigned by the catalog desk — synced to D365." onChange={() => {}} />
            </div>
          </PCard>
          {!isNew && <PCard title="Actions">
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              <Button variant="secondary" size="sm" iconLeft={<PIc name="copy" size={15} />} onClick={() => onDuplicate(product.id)}>Duplicate product</Button>
              {draft.status !== 'Archived' && <Button variant="secondary" size="sm" iconLeft={<PIc name="archive" size={15} />} onClick={() => set('status', 'Archived')}>Archive</Button>}
              <Button variant="ghost" size="sm" iconLeft={<PIc name="trash" size={15} />} style={{ color:'var(--status-error, #B3261E)' }} onClick={() => { if (window.confirm('Delete “' + (product.name || 'this product') + '” permanently? Archiving is usually enough.')) onDelete(product.id); }}>Delete permanently</Button>
            </div>
          </PCard>}
        </div>
      </div>
    </div>
  </div>;
}

/* ------------------------------ toast ------------------------------ */
function Toast({ msg }) {
  if (!msg) return null;
  return <div style={{ position:'fixed', bottom:28, left:'50%', transform:'translateX(-50%)', zIndex:80, background:'var(--forest)', color:'var(--ivory)', borderRadius:'var(--radius-md)', padding:'11px 20px', fontSize:13.5, fontWeight:500, display:'flex', alignItems:'center', gap:9, boxShadow:'var(--shadow-md)' }}>
    <PIc name="check" size={15} stroke={2.2} />{msg}
  </div>;
}

/* ------------------------------ app ------------------------------ */
function App() {
  const [products, setProducts] = useState(PSEED);
  const [filter, setFilter] = useState('All');
  const [cat, setCat] = useState('All categories');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null); // product object being edited
  const [toast, setToast] = useState('');
  const ping = (m) => { setToast(m); window.clearTimeout(ping.t); ping.t = window.setTimeout(() => setToast(''), 2600); };

  const counts = useMemo(() => { const c = {}; products.forEach(p => { c[p.status] = (c[p.status] || 0) + 1; }); return c; }, [products]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p =>
      (filter === 'All' || p.status === filter) &&
      (cat === 'All categories' || p.category === cat) &&
      (!q || [p.name, p.producer, p.brand, p.sku].some(v => (v || '').toLowerCase().includes(q))));
  }, [products, filter, cat, query]);

  const openEdit = (id) => setEditing(products.find(p => p.id === id));
  const openNew = () => setEditing({ ...BLANK, id:'new', sku:nextSku(products) });
  const duplicate = (id) => {
    const src = products.find(p => p.id === id);
    setEditing({ ...src, id:'new', sku:nextSku(products), name:src.name + ' (copy)', status:'Draft' });
  };
  const save = (draft) => {
    if (draft.id === 'new') {
      const id = Math.max(...products.map(p => p.id), 0) + 1;
      setProducts(ps => [{ ...draft, id }, ...ps]); ping('Product created');
    } else { setProducts(ps => ps.map(p => p.id === draft.id ? draft : p)); ping('Changes saved'); }
    setEditing(null);
  };
  const remove = (id) => { setProducts(ps => ps.filter(p => p.id !== id)); setEditing(null); ping('Product deleted'); };

  return <React.Fragment>
    <PTopBar />
    <PHeader />
    <main style={{ maxWidth:1320, margin:'0 auto', padding:'32px' }}>
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:20, marginBottom:24 }}>
        <div>
          <div className="of-eyebrow">Wholesale portal listings</div>
          <h1 style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:42, letterSpacing:'-0.02em', lineHeight:1.04, color:'var(--forest)', margin:'8px 0 0' }}>Product Catalog</h1>
          <p style={{ fontSize:14.5, color:'var(--text-muted)', margin:'8px 0 0' }}>Everything retailers can order. Add, edit, and publish products — changes go live on the portal on save.</p>
        </div>
        <Button variant="primary" size="md" iconLeft={<PIc name="plus" size={17} />} onClick={openNew}>Add product</Button>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, marginBottom:16, flexWrap:'wrap' }}>
        <PSegTabs filter={filter} setFilter={setFilter} counts={counts} total={products.length} />
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <Select value={cat} options={['All categories'].concat(CATEGORIES)} onChange={(e) => setCat(e.target.value)} style={{ padding:'8px 38px 8px 14px', fontSize:13.5 }} />
          <div style={{ width:300 }}>
            <Input placeholder="Search strain, producer, brand, SKU…" value={query} onChange={(e) => setQuery(e.target.value)} iconLeft={<PIc name="search" size={17} />} style={{ fontSize:13.5 }} containerStyle={{ gap:0 }} />
          </div>
        </div>
      </div>
      <div style={{ fontSize:12.5, color:'var(--text-caption)', marginBottom:12 }}>Showing {visible.length} of {products.length} products{filter !== 'All' ? ' · ' + filter : ''}{cat !== 'All categories' ? ' · ' + cat : ''}</div>
      <ProductTable products={visible} onEdit={openEdit} onDuplicate={duplicate} />
    </main>
    {editing && <Editor product={editing} isNew={editing.id === 'new'} products={products} onSave={save} onClose={() => setEditing(null)} onDelete={remove} onDuplicate={duplicate} />}
    <Toast msg={toast} />
  </React.Fragment>;
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
