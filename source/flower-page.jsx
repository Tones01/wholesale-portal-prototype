// Open Fields — Retailer portal · Flower category (line view)
// Chrome (TopBar, Header, MegaMenu, CartDrawer, Footer) shared with Wholesale Landing v2 via portal-chrome.jsx.
const { useState, useMemo } = React;
const OFF = window.OpenFieldsDesignSystem_f61653;
const { Button, Badge, Select } = OFF;

const FICONS = {
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  sliders:'<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  panelL:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
};
function FIc({ name, size = 18, stroke = 1.75, style }) {
  if (!FICONS[name]) return <Lu name={name} size={size} stroke={stroke} style={style} />;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ display:'block', flex:'none', ...style }} dangerouslySetInnerHTML={{ __html: FICONS[name] }}></svg>;
}
const effPrice = v => (v.your !== '' && !isNaN(Number(v.your))) ? Number(v.your) : Number(v.reg);
const hasYour = v => v.your !== '' && !isNaN(Number(v.your)) && Number(v.your) < Number(v.reg);

/* ------------------------------ filters (collapsible) ------------------------------ */
function FCheck({ label, checked, onChange, count }) {
  return <label style={{ display:'flex', alignItems:'center', gap:10, padding:'5px 0', cursor:'pointer', fontSize:14, color:'var(--text-body)' }}>
    <span style={{ width:18, height:18, borderRadius:4, border:`1.5px solid ${checked ? 'var(--forest)' : 'var(--border-hairline)'}`, background:checked ? 'var(--forest)' : 'var(--white)', color:'var(--ivory)', display:'flex', alignItems:'center', justifyContent:'center', flex:'none', transition:'background 140ms' }}>{checked && <Lu name="check" size={12} stroke={2.4} />}</span>
    <input type="checkbox" checked={checked} onChange={onChange} style={{ display:'none' }} />
    <span style={{ flex:1 }}>{label}</span>
    {count != null && <span style={{ fontSize:12, color:'var(--text-caption)', fontVariantNumeric:'tabular-nums' }}>{count}</span>}
  </label>;
}
function FGroup({ title, active, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return <div style={{ borderTop:'1px solid var(--ivory-300)' }}>
    <button onClick={() => setOpen(o => !o)} style={{ width:'100%', display:'flex', alignItems:'center', gap:8, padding:'14px 0', border:'none', background:'none', cursor:'pointer', fontFamily:'var(--font-sans)', color:'var(--forest)' }}>
      <span className="of-eyebrow" style={{ fontSize:11, color:'var(--forest)', whiteSpace:'nowrap' }}>{title}</span>
      {active > 0 && <span style={{ minWidth:18, height:18, padding:'0 5px', borderRadius:9, background:'var(--forest)', color:'var(--ivory)', fontSize:10.5, fontWeight:600, display:'inline-flex', alignItems:'center', justifyContent:'center' }}>{active}</span>}
      <span style={{ flex:1 }}></span>
      <Lu name="chevDown" size={16} style={{ transform:open ? 'rotate(180deg)' : 'none', transition:'transform 180ms', color:'var(--text-muted)' }} />
    </button>
    <div style={{ display:'grid', gridTemplateRows:open ? '1fr' : '0fr', transition:'grid-template-rows 220ms cubic-bezier(0.22,0.61,0.36,1)' }}>
      <div style={{ overflow:'hidden' }}><div style={{ paddingBottom:14 }}>{children}</div></div>
    </div>
  </div>;
}
function FilterSidebar({ f, toggle, setF, counts, onHide }) {
  const grp = (key, items) => items.map(v => <FCheck key={v} label={v} checked={f[key].includes(v)} onChange={() => toggle(key, v)} count={counts[key][v] || 0} />);
  return <aside>
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingBottom:12 }}>
      <span style={{ fontWeight:600, fontSize:15, color:'var(--forest)' }}>Filters</span>
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <button onClick={() => setF({ types:[], sizes:[], producers:[], tags:[], yourOnly:false, saleOnly:false })} style={{ border:'none', background:'none', padding:0, cursor:'pointer', fontFamily:'var(--font-sans)', fontSize:13, color:'var(--text-muted)', textDecoration:'underline', textUnderlineOffset:3 }}>Clear</button>
        <button onClick={onHide} title="Hide filters" style={{ width:30, height:30, border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', background:'var(--white)', color:'var(--forest)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}><Lu name="x" size={15} /></button>
      </div>
    </div>
    <FGroup title="Pricing" active={(f.yourOnly ? 1 : 0) + (f.saleOnly ? 1 : 0)}><FCheck label="On sale" checked={!!f.saleOnly} onChange={() => setF({ ...f, saleOnly:!f.saleOnly })} count={counts.sale} /><FCheck label="Has your price" checked={f.yourOnly} onChange={() => setF({ ...f, yourOnly:!f.yourOnly })} count={counts.your} /></FGroup>
    <FGroup title="Strain type" active={f.types.length}>{grp('types', FL_TYPES)}</FGroup>
    <FGroup title="Format" active={f.sizes.length}>{grp('sizes', FL_SIZES)}</FGroup>
    <FGroup title="Tags" active={f.tags.length} defaultOpen={false}>{grp('tags', FL_TAGS)}</FGroup>
    <FGroup title="Producer" active={f.producers.length} defaultOpen={false}>{grp('producers', FL_PRODUCERS)}</FGroup>
  </aside>;
}

/* ------------------------------ row ------------------------------ */
function FlowerRow({ p, variants, editing, onPrice, qtys, setQty, inCart, last, open, onToggle }) {
  const [hover, setHover] = useState(false);
  const any = p.variants.some(hasYour);
  const vs = variants || p.variants;
  const sub = pmSummary(qtys, [p]);
  const from = Math.min(...vs.map(effPrice));
  return <div style={{ borderBottom:last ? 'none' : '1px solid var(--ivory-200)', background:open ? 'var(--ivory-100, #FBF9F4)' : hover ? 'var(--ivory-100, #FBF9F4)' : 'var(--white)', transition:'background 140ms' }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <div className="fl-crow" onClick={onToggle} style={{ cursor:'pointer' }}>
      <a href={'Product Detail.html?id=' + p.id} onClick={e => e.stopPropagation()} style={{ width:48, height:48, borderRadius:'var(--radius-md)', overflow:'hidden', display:'block' }}><ProductImage cat="Flower" ratio="1 / 1" /></a>
      <div style={{ minWidth:0, display:'flex', flexDirection:'column', gap:3 }}>
        <div style={{ display:'flex', alignItems:'center', gap:6, minWidth:0, flexWrap:'wrap' }}>
          <a href={'Product Detail.html?id=' + p.id} onClick={e => e.stopPropagation()} style={{ fontSize:15.5, fontWeight:500, color:'var(--forest)', marginRight:2, textDecoration:hover ? 'underline' : 'none', textUnderlineOffset:3 }}>{p.name}</a>
          <Badge tone={TYPE_TONE[p.type]} variant="soft" style={{ fontSize:11, padding:'3px 8px' }}>{p.type}</Badge>
          {p.variants[0].sale ? <Badge tone="ochre" variant="solid" style={{ fontSize:11, padding:'3px 8px' }}>{'Sale \u2212' + p.variants[0].sale + '% \u00b7 ends ' + shortDay(p.variants[0].saleEnd)}</Badge> : any && <Badge tone="ochre" variant="soft" style={{ fontSize:11, padding:'3px 8px' }}>Your price</Badge>}
          <InCartPill id={p.id} style={{ height:22, fontSize:11.5 }} />
        </div>
        <div style={{ fontSize:12.5, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums', textWrap:'pretty' }}>{p.producer} · THC {p.thc} · {vs.map(v => v.size).join(', ')}</div>
      </div>
      <div className="fl-from" style={{ textAlign:'right', fontVariantNumeric:'tabular-nums' }}>
        <div style={{ fontSize:15, fontWeight:600, color:'var(--forest)' }}>{flMoney(from)}<span style={{ fontSize:12, fontWeight:400, color:'var(--text-caption)' }}> /ea</span></div>
        <div style={{ fontSize:12, color:'var(--text-caption)' }}>{vs.length > 1 ? 'from' : vs[0].cs + '/cs'}</div>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', gap:12, minWidth:0 }}>
        {sub.cases > 0 && <span style={{ fontSize:13.5, fontWeight:600, color:'var(--forest)', fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap' }}>{sub.cases} cs · {flMoney(sub.total)}</span>}
        <span style={{ display:'inline-flex', alignItems:'center', gap:6, height:34, padding:'0 12px', borderRadius:'var(--radius-md)', border:`1.5px solid ${open ? 'var(--forest)' : 'var(--ivory-300)'}`, background:open ? 'var(--forest)' : 'var(--white)', color:open ? 'var(--ivory)' : 'var(--forest)', fontSize:13.5, fontWeight:500, whiteSpace:'nowrap', transition:'background 140ms, border-color 140ms' }}>{open ? 'Done' : sub.cases ? 'Edit' : 'Order'}<Lu name="chevDown" size={14} style={{ transform:open ? 'rotate(180deg)' : 'none', transition:'transform 180ms' }} /></span>
      </div>
    </div>
    <div style={{ display:'grid', gridTemplateRows:open ? '1fr' : '0fr', transition:'grid-template-rows 240ms cubic-bezier(0.22,0.61,0.36,1)' }}>
      <div style={{ overflow:'hidden' }}>
        <div className="fl-pm fl-pmx" style={{ padding:'10px 14px 6px', background:'var(--white)', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)' }}>
          <div style={{ paddingBottom:8, borderBottom:'1px solid var(--ivory-200)' }}><PmHead /></div>
          {open && <PurchaseMatrix p={p} variants={variants} qtys={qtys} setQty={setQty} inCart={inCart} editing={editing} onPrice={onPrice} footer />}
        </div>
      </div>
    </div>
  </div>;
}

/* ------------------------------ app ------------------------------ */
function FlowerPage() {
  const [products, setProducts] = useState(FLOWER_SEED);
  // Filters can arrive in the link (from the menu, home page or a producer), e.g. ?tag=Craft or ?producer=North 40 Farms
  const qp = useMemo(() => new URLSearchParams(location.search), []);
  const [f, setF] = useState(() => ({ types:qp.getAll('type'), sizes:qp.getAll('size'), producers:qp.getAll('producer'), tags:qp.getAll('tag'), yourOnly:qp.get('your') === '1', saleOnly:qp.get('sale') === '1' }));
  const [query, setQuery] = useState(qp.get('q') || '');
  const [sort, setSort] = useState(qp.get('sort') || 'featured');
  const [editing, setEditing] = useState(false);
  const [showFilters, setShowFilters] = useState(() => window.innerWidth >= 760);
  const [shopOpen, setShopOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lines, setLines] = useSharedLines();
  const cartCount = lines.reduce((s, l) => s + l.qty, 0);
  const cartTotal = lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0);

  const toggle = (k, v) => setF(s => ({ ...s, [k]: s[k].includes(v) ? s[k].filter(x => x !== v) : [...s[k], v] }));
  const onPrice = (id, vi, field, val) => setProducts(ps => ps.map(p => p.id !== id ? p : { ...p, variants: p.variants.map((v, i) => i !== vi ? v : { ...v, [field]: val }) }));
  const [qtys, setQtys] = useState({});
  const [opened, setOpened] = useState({});
  const anyOpen = list => list.some(p => opened[p.id]);
  const toggleRow = id => setOpened(c => ({ ...c, [id]:!c[id] }));
  const setQty = (p, v, st, n) => setQtys(q => pmSet(q, p, v, st, n));
  const sum = pmSummary(qtys, products);
  const addAll = () => { if (!sum.cases) return; setLines(ls => pmMerge(ls, sum.items)); setQtys({}); setCartOpen(true); };
  const inCart = key => { const l = lines.find(x => x.p.key === key); return l ? l.qty : 0; };

  const matches = (p, skip) => {
    const q = query.trim().toLowerCase();
    if (q && !(p.name + ' ' + p.producer + ' ' + p.sku).toLowerCase().includes(q)) return false;
    if (skip !== 'types' && f.types.length && !f.types.includes(p.type)) return false;
    if (skip !== 'sizes' && f.sizes.length && !p.variants.some(v => f.sizes.includes(v.size))) return false;
    if (skip !== 'producers' && f.producers.length && !f.producers.includes(p.producer)) return false;
    if (skip !== 'tags' && f.tags.length && !f.tags.every(t => p.tags.includes(t))) return false;
    if (skip !== 'your' && f.yourOnly && !p.variants.some(hasYour)) return false;
    if (skip !== 'sale' && f.saleOnly && !p.variants.some(v => v.sale > 0)) return false;
    return true;
  };
  const counts = useMemo(() => {
    const c = { types:{}, sizes:{}, producers:{}, tags:{}, your:0, sale:0 };
    products.forEach(p => {
      if (matches(p, 'types')) c.types[p.type] = (c.types[p.type] || 0) + 1;
      if (matches(p, 'sizes')) p.variants.forEach(v => c.sizes[v.size] = (c.sizes[v.size] || 0) + 1);
      if (matches(p, 'producers')) c.producers[p.producer] = (c.producers[p.producer] || 0) + 1;
      if (matches(p, 'tags')) p.tags.forEach(t => c.tags[t] = (c.tags[t] || 0) + 1);
      if (matches(p, 'your') && p.variants.some(hasYour)) c.your++;
      if (matches(p, 'sale') && p.variants.some(v => v.sale > 0)) c.sale++;
    });
    return c;
  }, [products, f, query]);
  const list = useMemo(() => {
    const l = products.filter(p => matches(p));
    const minP = p => Math.min(...p.variants.map(effPrice));
    const thc = p => parseFloat(p.thc.split('–').pop());
    if (sort === 'price') l.sort((a, b) => minP(a) - minP(b));
    if (sort === 'thc') l.sort((a, b) => thc(b) - thc(a));
    if (sort === 'new') l.sort((a, b) => (b.tags.includes('New') ? 1 : 0) - (a.tags.includes('New') ? 1 : 0));
    if (sort === 'az') l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [products, f, query, sort]);
  const chips = [...f.types.map(v => ['types', v]), ...f.sizes.map(v => ['sizes', v]), ...f.tags.map(v => ['tags', v]), ...f.producers.map(v => ['producers', v])];
  const activeCount = chips.length + (f.yourOnly ? 1 : 0) + (f.saleOnly ? 1 : 0);
  const chip = { display:'inline-flex', alignItems:'center', gap:6, height:30, padding:'0 8px 0 12px', borderRadius:'999px', border:'1px solid var(--ivory-300)', background:'var(--white)', color:'var(--forest)', fontFamily:'var(--font-sans)', fontSize:13, cursor:'pointer' };

  return <React.Fragment>
    <TopBar />
    <Header shopOpen={shopOpen} setShopOpen={setShopOpen} cartCount={cartCount} cartTotal={cartTotal} onCart={() => setCartOpen(true)} />
    <MegaMenu open={shopOpen} onClose={() => setShopOpen(false)} accent="#D8A94A" />
    <main style={{ background:'var(--white)' }}>
      <div className="fl-wrap" style={{ paddingTop:28, paddingBottom:72 }}>
        <nav style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:'var(--text-muted)', marginBottom:20 }}>
          <a href="Wholesale Landing v2.html">Home</a><Lu name="chevRight" size={13} /><a href="Wholesale Landing v2.html">Shop</a><Lu name="chevRight" size={13} /><span style={{ color:'var(--forest)', fontWeight:500 }}>Flower</span>
        </nav>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:24, flexWrap:'wrap', paddingBottom:20, marginBottom:20, borderBottom:'1px solid var(--ivory-300)' }}>
          <div>
            <div className="of-eyebrow" style={{ display:'flex', alignItems:'center', gap:10 }}><span style={{ width:24, height:2, background:'var(--ochre)' }}></span>Dried flower</div>
            <h1 style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:'clamp(36px,4.4vw,48px)', lineHeight:1.04, letterSpacing:'-0.02em', color:'var(--forest)', margin:'12px 0 8px' }}>Flower</h1>
            <p style={{ margin:0, maxWidth:'56ch', fontSize:15.5, lineHeight:1.5, color:'var(--text-muted)', textWrap:'pretty' }}>Whole flower from producers across Saskatchewan and Manitoba. Enter cases per store and add everything at once. Arrow keys move between cells.</p>
          </div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {CATEGORIES[0].sub.slice(0, 3).map(s => { const on = f.types.includes(s);
              return <button key={s} onClick={() => toggle('types', s)} style={{ ...chip, padding:'0 16px', height:36, fontSize:14, fontWeight:500, background:on ? 'var(--forest)' : 'var(--white)', color:on ? 'var(--ivory)' : 'var(--forest)', borderColor:on ? 'var(--forest)' : 'var(--ivory-300)' }}>{s}</button>; })}
          </div>
        </div>
        <div className={'fl-layout' + (showFilters ? '' : ' fl-layout-full')}>
          {showFilters && <div className="fl-side"><FilterSidebar f={f} toggle={toggle} setF={setF} counts={counts} onHide={() => setShowFilters(false)} /></div>}
          <section style={{ minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap', marginBottom:14 }}>
              {!showFilters && <button onClick={() => setShowFilters(true)} style={{ display:'inline-flex', alignItems:'center', gap:8, height:40, padding:'0 14px', border:'1.5px solid var(--forest)', borderRadius:'var(--radius-md)', background:'transparent', color:'var(--forest)', fontFamily:'var(--font-sans)', fontSize:14, fontWeight:500, cursor:'pointer' }}><FIc name="sliders" size={16} />Filters{activeCount > 0 && <span style={{ minWidth:18, height:18, padding:'0 5px', borderRadius:9, background:'var(--forest)', color:'var(--ivory)', fontSize:10.5, fontWeight:600, display:'inline-flex', alignItems:'center', justifyContent:'center' }}>{activeCount}</span>}</button>}
              <label style={{ display:'flex', alignItems:'center', gap:8, height:40, padding:'0 12px', width:240, border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', background:'var(--white)', color:'var(--text-muted)' }}>
                <Lu name="search" size={16} />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Filter flower…" style={{ flex:1, minWidth:0, border:'none', outline:'none', background:'transparent', fontFamily:'var(--font-sans)', fontSize:14, color:'var(--forest)' }} />
                {query && <button onClick={() => setQuery('')} style={{ border:'none', background:'none', padding:0, cursor:'pointer', color:'var(--text-caption)' }}><Lu name="x" size={14} /></button>}
              </label>
              <span style={{ fontSize:14, color:'var(--text-muted)', fontVariantNumeric:'tabular-nums', whiteSpace:'nowrap' }}><strong style={{ color:'var(--forest)', fontWeight:600 }}>{list.length}</strong> of {products.length}</span>
              <span style={{ flex:1 }}></span>
              <Select value={sort} onChange={e => setSort(e.target.value)} containerStyle={{ width:190 }} style={{ fontSize:14, padding:'9px 34px 9px 12px' }}>
                <option value="featured">Sort: Featured</option><option value="price">Price: low to high</option><option value="thc">THC: high to low</option><option value="new">Newest first</option><option value="az">Name: A–Z</option>
              </Select>
              <button onClick={() => { const o = anyOpen(list); setOpened(o ? {} : Object.fromEntries(list.map(p => [p.id, true]))); }} style={{ display:'inline-flex', alignItems:'center', gap:6, height:40, padding:'0 12px', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', background:'var(--white)', color:'var(--forest)', fontFamily:'var(--font-sans)', fontSize:14, fontWeight:500, cursor:'pointer', whiteSpace:'nowrap' }}><Lu name="chevDown" size={15} style={{ transform:anyOpen(list) ? 'rotate(180deg)' : 'none' }} />{anyOpen(list) ? 'Collapse all' : 'Expand all'}</button>
              <Button variant={editing ? 'primary' : 'secondary'} size="sm" style={{ height:40 }} iconLeft={editing ? <Lu name="check" size={15} /> : <FIc name="pencil" size={15} />} onClick={() => setEditing(e => !e)}>{editing ? 'Done' : 'Edit pricing'}</Button>
            </div>
            {(chips.length > 0 || f.yourOnly || f.saleOnly) && <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:14 }}>
              {chips.map(([k, v]) => <button key={k + v} onClick={() => toggle(k, v)} style={chip}>{v}<Lu name="x" size={13} /></button>)}
              {f.yourOnly && <button onClick={() => setF({ ...f, yourOnly:false })} style={{ ...chip, borderColor:'var(--ochre)', background:'var(--ochre-100)' }}>Your price<Lu name="x" size={13} /></button>}
              {f.saleOnly && <button onClick={() => setF({ ...f, saleOnly:false })} style={{ ...chip, borderColor:'var(--ochre)', background:'var(--ochre-100)' }}>On sale<Lu name="x" size={13} /></button>}
            </div>}
            {editing && <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', marginBottom:14, borderRadius:'var(--radius-md)', background:'var(--ochre-100)', border:'1px solid var(--ochre)', fontSize:13.5, color:'var(--forest)' }}>
              <FIc name="pencil" size={16} />
              <span>Editing prices for <strong style={{ fontWeight:600 }}>Prairie Rose Cannabis</strong>. Set a Your price below Reg. to show a discount — leave it blank for reg. price. Per unit, for the selected format.</span>
            </div>}
            <div style={{ background:'var(--white)', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-lg)' }}>
              <div style={{ position:'sticky', top:77, zIndex:20, background:'var(--white)', borderRadius:'var(--radius-lg) var(--radius-lg) 0 0', boxShadow:'0 1px 0 var(--ivory-300)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:14, flexWrap:'wrap', padding:'10px 16px 10px 20px', borderRadius:'var(--radius-lg) var(--radius-lg) 0 0', background:'var(--ivory-200)' }}>
                <span className="of-eyebrow" style={{ fontSize:10.5, whiteSpace:'nowrap' }}>Order builder</span>
                <span style={{ fontSize:14, color:sum.cases ? 'var(--forest)' : 'var(--text-caption)', fontVariantNumeric:'tabular-nums' }}>{sum.cases ? <React.Fragment><strong style={{ fontWeight:600 }}>{flMoney(sum.total)}</strong> · {sum.cases} {sum.cases === 1 ? 'case' : 'cases'} · {sum.skus} {sum.skus === 1 ? 'line' : 'lines'} · {sum.stores} {sum.stores === 1 ? 'store' : 'stores'}</React.Fragment> : 'Enter cases per store below'}</span>
                <span style={{ flex:1 }}></span>
                {sum.cases > 0 && <button onClick={() => setQtys({})} style={{ border:'none', background:'none', padding:0, fontFamily:'var(--font-sans)', fontSize:13.5, color:'var(--text-muted)', textDecoration:'underline', textUnderlineOffset:3, cursor:'pointer' }}>Clear</button>}
                <Button variant="primary" size="sm" disabled={!sum.cases} onClick={addAll} iconLeft={<Lu name="bag" size={15} />} style={{ height:36 }}>{sum.cases ? `Add ${sum.cases} to order` : 'Add to order'}</Button>
              </div>
              </div>
              {list.length === 0 && <div style={{ padding:'64px 20px', textAlign:'center', color:'var(--text-muted)', fontSize:14.5 }}>No flower matches these filters.</div>}
              {list.map((p, i) => <FlowerRow key={p.id} p={p} variants={f.sizes.length ? p.variants.filter(v => f.sizes.includes(v.size)) : null} editing={editing} onPrice={onPrice} qtys={qtys} setQty={setQty} inCart={inCart} last={i === list.length - 1} open={!!opened[p.id]} onToggle={() => toggleRow(p.id)} />)}
            </div>
          </section>
        </div>
      </div>
    </main>
    <Footer />
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} setLines={setLines} />
  </React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<FlowerPage />);
