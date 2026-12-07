// Open Fields — Retailer portal · Product detail (flower)
const { useState } = React;
const OFD = window.OpenFieldsDesignSystem_f61653;

const pdEff = v => (v.your !== '' && !isNaN(Number(v.your))) ? Number(v.your) : Number(v.reg);
const pdHasYour = v => v.your !== '' && !isNaN(Number(v.your)) && Number(v.your) < Number(v.reg);
const pdLine = (p, v, qty, st) => ({ p:{ key:p.id + '|' + v.size + (st ? '|' + st.id : ''), brand:p.producer + (st ? ' · ' + st.name : ''), name:`${p.name} · ${v.size}`, cat:'Flower', casePrice:Math.round(pdEff(v) * v.cs * 100) / 100 }, qty });

function PdSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return <section style={{ borderTop:'1px solid var(--ivory-300)' }}>
    <button onClick={() => setOpen(o => !o)} style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'22px 0', border:'none', background:'none', cursor:'pointer', fontFamily:'var(--font-sans)' }}>
      <span style={{ fontSize:20, fontWeight:500, color:'var(--forest)', letterSpacing:'-0.01em' }}>{title}</span>
      <Lu name={open ? 'minus' : 'plus'} size={20} style={{ color:'var(--forest)' }} />
    </button>
    <div style={{ display:'grid', gridTemplateRows:open ? '1fr' : '0fr', transition:'grid-template-rows 260ms cubic-bezier(0.22,0.61,0.36,1)' }}>
      <div style={{ overflow:'hidden' }}><div style={{ paddingBottom:32 }}>{children}</div></div>
    </div>
  </section>;
}
function Fact({ label, value, mono }) {
  return <div style={{ display:'flex', flexDirection:'column', gap:4, minWidth:0 }}>
    <span className="of-eyebrow" style={{ fontSize:10.5 }}>{label}</span>
    <span style={{ fontSize:15, fontWeight:500, color:'var(--forest)', fontVariantNumeric:'tabular-nums', letterSpacing:mono ? '0.04em' : 0, whiteSpace:'nowrap' }}>{value}</span>
  </div>;
}
function SlotImage({ id, placeholder, radius = 'var(--radius-lg)', glyph = true }) {
  return <div style={{ position:'relative', aspectRatio:'1 / 1', borderRadius:radius, overflow:'hidden', border:'1px solid var(--ivory-300)' }}>
    {glyph && <ProductImage cat="Flower" ratio="1 / 1" height="100%" />}
    <div className="slot-layer" style={{ position:'absolute', inset:0, background:'var(--sage-200)' }}><image-slot id={id} shape="rect" fit="contain" placeholder={placeholder}></image-slot></div>
  </div>;
}

// Next Thursday delivery for orders in by Tuesday 3 pm (local time).
function pdNextDelivery() {
  const now = new Date(), d = new Date(now); d.setHours(15, 0, 0, 0);
  d.setDate(d.getDate() + ((2 - d.getDay() + 7) % 7));
  if (d <= now) d.setDate(d.getDate() + 7);
  const thu = new Date(d); thu.setDate(d.getDate() + 2);
  const f = (x, o) => x.toLocaleDateString('en-CA', o);
  return 'Delivers ' + f(thu, { weekday:'long', month:'short', day:'numeric' }) + ' · order by ' + f(d, { weekday:'short' }) + ' 3 pm';
}
function ProductDetail() {
  const id = new URLSearchParams(location.search).get('id') || 'f13';
  const p = FLOWER_SEED.find(x => x.id === id) || FLOWER_SEED[0];
  const info = pdInfo(p);
  const [vi, setVi] = useState(0);
  const [qtys, setQty] = usePmCart();
  const [img, setImg] = useState(0);
  const [shopOpen, setShopOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lines, setLines] = useSharedLines();
  const v = p.variants[vi];
  const unit = pdEff(v), g = GRAMS[v.size] || 0, upc = pdUpc(p, vi);
  const low = v.stock <= 8;
  const cartCount = lines.reduce((s, l) => s + l.qty, 0);
  const cartTotal = lines.reduce((s, l) => s + l.p.casePrice * l.qty, 0);
  const sum = pmSummary(qtys, [p]);
  const related = FLOWER_SEED.filter(x => x.id !== p.id).sort((a, b) => (b.producer === p.producer) - (a.producer === p.producer) || (b.type === p.type) - (a.type === p.type)).slice(0, 4);
  const specs = [
    ['Licensed producer', p.producer], ['SKU', p.sku], ['UPC', upc], ['Net weight', `${v.size} per unit`], ['Units per case', v.cs], ['Case net weight', `${(g * v.cs).toLocaleString('en-CA')} g`],
    ['Plant type', p.type], ['Lineage', info.lineage], ['THC', p.thc], ['CBD', p.cbd], ['Terpenes', p.terp],
    ['Growing province', info.province], ['Growing region', info.region], ['Growing method', info.method], ['Growing medium', info.medium], ['Drying method', info.drying], ['Trimming method', info.trim],
    ['Harvest date', info.harvest], ['Packaged date', info.packaged],
  ];

  return <React.Fragment>
    <TopBar />
    <Header shopOpen={shopOpen} setShopOpen={setShopOpen} cartCount={cartCount} cartTotal={cartTotal} onCart={() => setCartOpen(true)} />
    <MegaMenu open={shopOpen} onClose={() => setShopOpen(false)} accent="#D8A94A" />
    <main className="pd-wrap" style={{ paddingTop:28, paddingBottom:72 }}>
      <nav style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:'var(--text-muted)', marginBottom:28, flexWrap:'wrap' }}>
        <a href="Wholesale Landing v2.html">Home</a><Lu name="chevRight" size={13} /><a href="Wholesale Landing v2.html">Shop</a><Lu name="chevRight" size={13} /><a href="Flower Category.html">Flower</a><Lu name="chevRight" size={13} /><span style={{ color:'var(--forest)', fontWeight:500 }}>{p.name}</span>
      </nav>

      <div className="pd-hero">
        <div style={{ display:'grid', gridTemplateColumns:'64px minmax(0,1fr)', gap:14, alignItems:'start' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[0, 1, 2].map(i => <button key={i} onClick={() => setImg(i)} style={{ padding:0, border:`1.5px solid ${img === i ? 'var(--forest)' : 'transparent'}`, borderRadius:'var(--radius-md)', background:'none', cursor:'pointer' }}>
              <div style={{ width:60, height:60, borderRadius:6, overflow:'hidden' }}><ProductImage cat="Flower" ratio="1 / 1" /></div>
            </button>)}
          </div>
          <div style={{ position:'relative' }}>
            <SlotImage key={img} id={`pd-${p.id}-${img}`} placeholder={['Drop packshot', 'Drop bud close-up', 'Drop label / back of pack'][img]} />
            <span style={{ position:'absolute', top:16, right:16 }}><OFD.Badge tone={TYPE_TONE[p.type]} variant="solid">{p.type}</OFD.Badge></span>
          </div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:22, minWidth:0 }}>
          <div>
            <a href={ofFlower({ producer: p.producer })} className="of-eyebrow" style={{ color:'var(--text-muted)' }}>{p.producer}</a>
            <h1 style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:'clamp(34px,3.8vw,46px)', lineHeight:1.05, letterSpacing:'-0.02em', color:'var(--forest)', margin:'10px 0 14px', textWrap:'balance', display:'flex', alignItems:'center', gap:12 }}>{p.name}<InCartPill id={p.id} style={{ width:26, height:26 }} /><FavHeart id={p.id} name={p.name} size={40} style={{ marginLeft:'auto' }} /></h1>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6, alignItems:'center' }}>
              <OFD.Badge tone="forest" variant="soft">THC {p.thc}</OFD.Badge>
              <OFD.Badge tone="forest" variant="soft">CBD {p.cbd}</OFD.Badge>
              {v.sale ? <OFD.Badge tone="ochre" variant="solid">{'Sale \u2212' + v.sale + '% \u00b7 ends ' + shortDay(v.saleEnd)}</OFD.Badge> : pdHasYour(v) && <OFD.Badge tone="ochre" variant="soft">Your price</OFD.Badge>}
              {p.tags.map(t => <OFD.Badge key={t} tone={TAG_TONE[t]} variant="soft">{t}</OFD.Badge>)}
            </div>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', flexWrap:'wrap', gap:'4px 12px' }}>
              <span className="of-eyebrow" style={{ fontSize:11 }}>Order by store</span>
              <span style={{ fontSize:12.5, color:'var(--text-caption)', whiteSpace:'nowrap' }}>Cases go straight to your cart · before tax &amp; excise</span>
            </div>
            <div style={{ border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-md)', background:'var(--white)', overflowX:'auto' }}>
              <div className="pm-min" style={{ minWidth:520 }}>
                <div style={{ padding:'10px 16px', background:'var(--ivory)', borderBottom:'1px solid var(--ivory-300)' }}><PmHead /></div>
                <div style={{ padding:'4px 16px 10px' }}><PurchaseMatrix p={p} qtys={qtys} setQty={setQty} footer active={vi} onRow={setVi} /></div>
              </div>
            </div>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, minmax(0,1fr))', gap:16, padding:'16px 0', borderTop:'1px solid var(--ivory-300)', borderBottom:'1px solid var(--ivory-300)' }}>
            <Fact label="Net weight" value={`${v.size} / unit`} />
            <Fact label="Case" value={`${v.cs} units · ${(g * v.cs).toLocaleString('en-CA')} g`} />
            <Fact label="UPC" value={upc} mono />
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:8, fontSize:13.5, color:'var(--text-muted)' }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:8 }}><Lu name="truck" size={15} />{pdNextDelivery()}</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop:56 }}>
        <PdSection title="Description">
          <p style={{ margin:0, fontSize:16, lineHeight:1.6, color:'var(--text-body)', textWrap:'pretty' }}>{info.desc}</p>
        </PdSection>
        <PdSection title="Specifications">
          <dl className="pd-specs">
            {specs.map(([k, val]) => <div key={k} style={{ display:'grid', gridTemplateColumns:'200px minmax(0,1fr)', gap:16, padding:'12px 0', borderBottom:'1px solid var(--ivory-200)' }}>
              <dt className="of-eyebrow" style={{ fontSize:11, alignSelf:'center' }}>{k}</dt>
              <dd style={{ margin:0, fontSize:14.5, color:'var(--forest)', fontVariantNumeric:'tabular-nums', letterSpacing:k === 'UPC' ? '0.04em' : 0 }}>{val}</dd>
            </div>)}
          </dl>
        </PdSection>
        <div style={{ borderTop:'1px solid var(--ivory-300)' }}></div>
      </div>

      <section style={{ marginTop:64 }}>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom:20, paddingBottom:14, borderBottom:'1px solid var(--ivory-300)' }}>
          <div>
            <div className="of-eyebrow">More flower</div>
            <div style={{ fontFamily:'var(--font-sans)', fontWeight:300, fontSize:28, letterSpacing:'-0.02em', color:'var(--forest)', marginTop:6 }}>You might also stock</div>
          </div>
          <a href="Flower Category.html" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:14, fontWeight:500 }}>All flower<Lu name="arrowR" size={15} /></a>
        </div>
        <div className="pd-related">
          {related.map(r => { const rv = r.variants[0];
            return <a key={r.id} href={'Product Detail.html?id=' + r.id} className="pd-card" style={{ position:'relative', display:'flex', flexDirection:'column', background:'var(--white)', border:'1px solid var(--ivory-300)', borderRadius:'var(--radius-lg)', overflow:'hidden', color:'inherit' }}>
              <ProductImage cat="Flower" ratio="4 / 3" />
              <FavHeart id={r.id} name={r.name} size={32} style={{ position:'absolute', top:10, right:10 }} />
              <div style={{ padding:'14px 16px 16px', display:'flex', flexDirection:'column', gap:4 }}>
                <span className="of-eyebrow" style={{ fontSize:10.5 }}>{r.producer}</span>
                <span style={{ fontSize:15, fontWeight:500, color:'var(--forest)' }}>{r.name}</span>
                <span style={{ fontSize:12.5, color:'var(--text-muted)' }}>{r.type} · THC {r.thc}</span>
                <span style={{ fontSize:14, fontWeight:600, color:'var(--forest)', marginTop:6, fontVariantNumeric:'tabular-nums' }}>From {flMoney(Math.min(...r.variants.map(pdEff)))} <span style={{ fontWeight:400, fontSize:12, color:'var(--text-caption)' }}>/ea · {r.variants.map(x => x.size).join(', ')}</span></span>
              </div>
            </a>; })}
        </div>
      </section>
    </main>
    <Footer />
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} setLines={setLines} />
  </React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<ProductDetail />);
