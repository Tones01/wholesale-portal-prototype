// Portal — Post-login landing dashboard
// Discovery-first concept. No personal data (no balance / credit / orders / history).
// Front door: cutoff countdown → resume cart → 6 category tiles (hero) → sale rail →
// brand directory → trending in CA → bestsellers by category → rep + announcements.

// =================================================================
//  Shared header
// =================================================================
function PortalHeader({ active = 'Dashboard' }) {
  const navItems = ['Dashboard', 'Shop all', 'Order again', 'Deals', 'New arrivals', 'Brands A–Z', 'Lab results'];
  return (
    <React.Fragment>
      <div style={{
        height: 30, background: W.ink, color: '#fff', fontSize: 11,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 28px',
      }}>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name="pin" size={11}/> Shopping as <strong style={{ fontWeight: 600 }}>Higher Path Dispensary · Oakland, CA</strong>
          </span>
          <a style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: 2 }}>Switch account</a>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ color: '#aaa' }}>Min. order $750 · cutoff Thu 4pm</span>
          <a style={{ color: '#fff', display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="headset" size={12}/> Talk to your rep</a>
        </div>
      </div>

      <div style={{ background: '#fff', borderBottom: `1px solid ${W.border}`, padding: '16px 28px', display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.4, color: W.ink, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 24, height: 24, background: W.ink, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>S</span>
          Shopify Wholesale
        </div>
        <div style={{ flex: 1, maxWidth: 720, display: 'flex', border: `1.5px solid ${W.ink}`, height: 42 }}>
          <button style={{ background: W.surface2, borderRight: `1px solid ${W.border}`, padding: '0 14px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, color: W.ink, fontWeight: 600, border: 'none', cursor: 'pointer' }}>
            All categories <Icon name="chev" size={12}/>
          </button>
          <input placeholder="Search 8,400+ SKUs, brands, strains…" style={{ flex: 1, border: 'none', outline: 'none', padding: '0 14px', fontSize: 13 }}/>
          <button style={{ background: W.ink, border: 'none', color: '#fff', padding: '0 18px', cursor: 'pointer' }}><Icon name="search" size={16}/></button>
        </div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 12, color: W.ink }}>
          <a style={{ display: 'inline-flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
            <Icon name="refresh" size={18}/><span style={{ fontSize: 10 }}>Reorder</span>
          </a>
          <a style={{ display: 'inline-flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
            <Icon name="user" size={18}/><span style={{ fontSize: 10 }}>Account</span>
          </a>
          <a style={{ display: 'inline-flex', flexDirection: 'column', gap: 2, alignItems: 'center', position: 'relative' }}>
            <Icon name="cart" size={18}/><span style={{ fontSize: 10 }}>Cart · $1,840</span>
            <span style={{ position: 'absolute', top: -4, right: 0, minWidth: 16, height: 16, background: W.ink, color: '#fff', borderRadius: 8, fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>11</span>
          </a>
        </div>
      </div>

      <div style={{
        background: '#fff', borderBottom: `1px solid ${W.border}`,
        padding: '0 28px', display: 'flex', alignItems: 'center', gap: 26,
        height: 40, fontSize: 12,
      }}>
        {navItems.map((l, i) => (
          <a key={i} style={{
            color: l === active ? W.ink : W.text,
            fontWeight: l === active ? 700 : 500,
            borderBottom: l === active ? `2px solid ${W.ink}` : '2px solid transparent',
            height: 40, display: 'inline-flex', alignItems: 'center',
          }}>{l}</a>
        ))}
        <span style={{ flex: 1 }}/>
        <span style={{ fontSize: 11, color: W.muted }}>Cart $1,840 of $750 min · above minimum</span>
      </div>
    </React.Fragment>
  );
}

// =================================================================
//  Building blocks
// =================================================================

function SectionTitle({ eyebrow, title, action, count }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
      <div>
        {eyebrow && <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>{eyebrow}</div>}
        <div style={{ fontSize: 19, color: W.ink, fontWeight: 700, letterSpacing: -0.3, marginTop: 2, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          {title}
          {count != null && <span style={{ fontSize: 12, color: W.muted, fontWeight: 500 }}>· {count}</span>}
        </div>
      </div>
      {action && (
        <a style={{ fontSize: 12, color: W.ink, textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          {action} <Icon name="arrowR" size={12}/>
        </a>
      )}
    </div>
  );
}

// Big editorial category tile (3-up grid, used twice for 6 categories)
function CategoryTile({ name, subs, count, height = 220, dark = false }) {
  return (
    <a style={{
      position: 'relative', height, background: '#fff',
      border: `1.5px solid ${W.ink}`, display: 'flex', flexDirection: 'column',
      overflow: 'hidden', cursor: 'pointer', textDecoration: 'none',
    }}>
      {/* image */}
      <div style={{
        flex: 1, background: dark ? W.ink : W.hatch,
        borderBottom: `1.5px solid ${W.ink}`,
        position: 'relative', minHeight: 110,
      }}>
        <div style={{
          position: 'absolute', top: 12, left: 14,
          fontSize: 9, color: dark ? '#aaa' : W.muted,
          letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700,
        }}>Category</div>
        <div style={{
          position: 'absolute', bottom: 14, left: 14,
          fontSize: 28, color: dark ? '#fff' : W.ink, fontWeight: 700, letterSpacing: -0.6,
        }}>{name}</div>
        <div style={{
          position: 'absolute', top: 12, right: 14,
          fontSize: 11, color: dark ? '#fff' : W.ink, fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          background: dark ? 'transparent' : 'rgba(255,255,255,0.85)',
          border: `1px solid ${dark ? '#fff' : W.ink}`,
          padding: '2px 8px',
        }}>{count} SKUs</div>
      </div>
      {/* subs */}
      <div style={{
        padding: '10px 14px 12px', display: 'flex', flexWrap: 'wrap', gap: 6,
        background: '#fff',
      }}>
        {subs.map((s, i) => (
          <span key={i} style={{
            fontSize: 11, color: W.text, padding: '3px 8px',
            border: `1px solid ${W.border}`,
          }}>{s}</span>
        ))}
      </div>
    </a>
  );
}

// Brand directory tile
function BrandTile({ name, count }) {
  return (
    <a style={{
      flex: '0 0 168px', height: 92, background: '#fff',
      border: `1px solid ${W.border}`, padding: '12px 14px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      cursor: 'pointer', textDecoration: 'none',
    }}>
      <div style={{
        width: 36, height: 18,
        background: W.surface3, color: W.muted,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 9, letterSpacing: 0.6, fontWeight: 600,
      }}>logo</div>
      <div>
        <div style={{ fontSize: 12, color: W.ink, fontWeight: 700, letterSpacing: -0.1 }}>{name}</div>
        <div style={{ fontSize: 10, color: W.muted, marginTop: 2 }}>{count} SKUs</div>
      </div>
    </a>
  );
}

// Bestseller mini-tile — small card showing #1 product in a category
function BestsellerTile({ category, brand, name, price, rank = '#1' }) {
  return (
    <a style={{
      background: '#fff', border: `1px solid ${W.border}`,
      padding: '14px 14px', display: 'flex', gap: 12, alignItems: 'flex-start',
      cursor: 'pointer', textDecoration: 'none', position: 'relative',
    }}>
      <PHImage ratio="1 / 1" label="" style={{ width: 56, height: 56, flex: '0 0 56px' }}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{
            fontSize: 9, color: W.ink, fontWeight: 700, letterSpacing: 0.6,
            textTransform: 'uppercase', padding: '2px 5px', background: W.surface3,
          }}>{rank} in {category}</span>
        </div>
        <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 600, marginTop: 5 }}>{brand}</div>
        <div style={{ fontSize: 12.5, color: W.ink, fontWeight: 600, marginTop: 1, lineHeight: 1.25 }}>{name}</div>
        <div style={{ fontSize: 11, color: W.muted, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{price}/cs</div>
      </div>
    </a>
  );
}

// =================================================================
//  Sample content
// =================================================================
const DASH_CATEGORIES = [
  { name: 'Flower',      subs: ['Indica', 'Sativa', 'Hybrid', 'Pre-packs', 'Smalls'],   count: 1842 },
  { name: 'Vape',        subs: ['Pods', 'Disposables', 'Cartridges', '510 thread'],     count: 1206 },
  { name: 'Pre-Roll',    subs: ['Singles', 'Multi-packs', 'Infused', 'Blunts'],         count: 988 },
  { name: 'Edibles',     subs: ['Gummies', 'Chocolate', 'Beverages', 'Baked'],          count: 1420, dark: true },
  { name: 'Concentrate', subs: ['Live Resin', 'Rosin', 'Diamonds', 'Hash'],             count: 1118 },
  { name: 'Wellness',    subs: ['Oils', 'Capsules', 'Topicals', 'CBD/CBN'],             count: 826 },
];

const DASH_BRANDS = [
  ['Cookies', 142], ['Stiiizy', 86], ['Kiva Confections', 64],
  ['Glasshouse', 110], ['Raw Garden', 78], ['Wyld', 52],
  ['Connected', 94], ['Papa & Barkley', 38],
  ['Jeeter', 120], ['Almora Farm', 68], ['Pacific Stone', 84],
  ['710 Labs', 46],
];

const DASH_BESTSELLERS = [
  { cat: 'Flower',      brand: 'Glasshouse',  name: 'Blue Dream — Smalls 7g',     price: '$432' },
  { cat: 'Vape',        brand: 'Stiiizy',     name: 'Pod — Strawberry Cough',     price: '$580' },
  { cat: 'Pre-Roll',    brand: 'Cookies',     name: 'Gary Payton Pre-Roll',       price: '$510' },
  { cat: 'Edibles',     brand: 'Kiva',        name: 'Camino Gummies — Bliss',     price: '$720' },
  { cat: 'Concentrate', brand: 'Raw Garden',  name: 'Live Resin — Banana OG',     price: '$460' },
  { cat: 'Wellness',    brand: 'Papa & B.',   name: 'Releaf Balm 600mg',          price: '$348' },
];

// =================================================================
//  DESKTOP DASHBOARD — discovery-led
// =================================================================
function Dashboard_Desktop() {
  return (
    <div style={{ fontFamily: 'IBM Plex Sans, system-ui, sans-serif', color: W.text, background: W.surface2, position: 'relative' }}>
      <PortalHeader active="Dashboard"/>

      {/* ============ GREETING + CUTOFF ============ */}
      <div style={{ padding: '28px 28px 0', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 11, color: W.muted, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>
              Thursday · Jun 12, 2026
            </div>
            <h1 style={{
              margin: '8px 0 6px', fontSize: 34, lineHeight: 1.08,
              letterSpacing: -0.7, fontWeight: 700, color: W.ink,
              textWrap: 'balance',
            }}>
              Good morning, Maya.
            </h1>
            <div style={{ fontSize: 13, color: W.muted }}>
              Higher Path Dispensary · Oakland · 2 locations linked
            </div>
          </div>
          <button style={{
            height: 44, padding: '0 22px', background: W.ink, color: '#fff', border: 'none',
            fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            Continue to shop <Icon name="arrowR" size={13}/>
          </button>
        </div>
        <Pin n="1" style={{ top: 28, left: -8 }}/>
      </div>

      {/* ============ CUTOFF COUNTDOWN BAR ============ */}
      <div style={{ padding: '20px 28px 0', position: 'relative' }}>
        <div style={{
          border: `1.5px solid ${W.ink}`, background: '#fff',
          padding: '14px 22px', display: 'grid',
          gridTemplateColumns: '1fr auto auto auto auto auto',
          gap: 22, alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Friday delivery cutoff</div>
            <div style={{ fontSize: 14, color: W.ink, fontWeight: 700, marginTop: 3 }}>Order by Thu 4pm PT to ship next-day.</div>
          </div>
          {[['06', 'hrs'], ['19', 'min'], ['42', 'sec']].map(([n, l], i) => (
            <div key={i} style={{ textAlign: 'center', minWidth: 56 }}>
              <div style={{ fontSize: 30, color: W.ink, fontWeight: 700, letterSpacing: -0.8, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{n}</div>
              <div style={{ fontSize: 9, color: W.muted, letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: 700, marginTop: 4 }}>{l}</div>
            </div>
          ))}
          <div style={{ borderLeft: `1px solid ${W.border}`, padding: '4px 0 4px 22px' }}>
            <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: 600 }}>Min. order</div>
            <div style={{ fontSize: 13, color: W.ink, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>$750</div>
          </div>
          <a style={{
            fontSize: 11, color: W.ink, textDecoration: 'underline',
            textUnderlineOffset: 2, fontWeight: 600,
          }}>Delivery calendar →</a>
        </div>
        <Pin n="2" style={{ top: 12, left: -8 }}/>
      </div>

      {/* ============ RESUME CART ============ */}
      <div style={{ padding: '14px 28px 0', position: 'relative' }}>
        <div style={{
          background: W.ink, color: '#fff', padding: '18px 24px',
          display: 'flex', alignItems: 'center', gap: 24,
        }}>
          <div style={{
            width: 44, height: 44, background: '#fff', color: W.ink,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 44px',
          }}>
            <Icon name="cart" size={20} color={W.ink}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: '#aaa', letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>You left a cart here</div>
            <div style={{ fontSize: 16, color: '#fff', fontWeight: 700, marginTop: 3, letterSpacing: -0.2 }}>
              $1,840 · 11 items · 7 brands · saved 2 days ago
            </div>
          </div>
          <button style={{ height: 38, padding: '0 18px', background: '#fff', color: W.ink, border: 'none', fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Resume cart →</button>
          <a style={{ fontSize: 12, color: '#bbb', textDecoration: 'underline', textUnderlineOffset: 2 }}>Discard</a>
        </div>
        <Pin n="3" style={{ top: 18, left: -8 }}/>
      </div>

      {/* ============ CATEGORY TILES (HERO DISCOVERY MOMENT) ============ */}
      <div style={{ padding: '36px 28px 0', position: 'relative' }}>
        <SectionTitle eyebrow="Shop the catalog" title="Six categories" count="8,400 SKUs" action="View all SKUs"/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {DASH_CATEGORIES.map((c, i) => (
            <CategoryTile key={i} name={c.name} subs={c.subs} count={c.count.toLocaleString()} dark={c.dark}/>
          ))}
        </div>
        <Pin n="4" style={{ top: 6, left: -8 }}/>
      </div>

      {/* ============ SALE ENDS FRIDAY ============ */}
      <div style={{ padding: '36px 28px 0', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 6, height: 6, background: W.ink, borderRadius: '50%' }}/>
              Limited time · ends Fri 11:59pm
            </div>
            <div style={{ fontSize: 19, color: W.ink, fontWeight: 700, letterSpacing: -0.3, marginTop: 2 }}>
              On sale this week <span style={{ fontSize: 12, color: W.muted, fontWeight: 500 }}>· 38 SKUs</span>
            </div>
          </div>
          <a style={{ fontSize: 12, color: W.ink, textDecoration: 'underline', textUnderlineOffset: 3, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            See all deals <Icon name="arrowR" size={12}/>
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          <ProductCard p={SAMPLE_PRODUCTS[0]} density="dense"/>
          <ProductCard p={SAMPLE_PRODUCTS[4]} density="dense"/>
          <ProductCard p={SAMPLE_PRODUCTS[2]} density="dense"/>
          <ProductCard p={SAMPLE_PRODUCTS[7]} density="dense"/>
        </div>
        <Pin n="5" style={{ top: 6, left: -8 }}/>
      </div>

      {/* ============ BRAND DIRECTORY STRIP ============ */}
      <div style={{ padding: '36px 28px 0', position: 'relative' }}>
        <SectionTitle eyebrow="Browse by maker" title="Featured brands" count="62 in California" action="A–Z brand directory"/>
        <div style={{
          display: 'flex', gap: 10, overflow: 'hidden', position: 'relative',
        }}>
          {DASH_BRANDS.slice(0, 7).map(([n, c], i) => (
            <BrandTile key={i} name={n} count={c}/>
          ))}
          {/* fade to suggest scroll */}
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: 80,
            background: 'linear-gradient(90deg, rgba(246,246,246,0) 0%, rgba(246,246,246,1) 100%)',
            pointerEvents: 'none',
          }}/>
        </div>
        <Pin n="6" style={{ top: 6, left: -8 }}/>
      </div>

      {/* ============ TRENDING + AD BANNER ============ */}
      <div style={{ padding: '36px 28px 0', position: 'relative' }}>
        <SectionTitle eyebrow="What CA dispensaries are buying" title="Trending this week" count="aggregate · anonymized" action="See top 50"/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
          <ProductCard p={SAMPLE_PRODUCTS[1]} density="dense"/>
          <ProductCard p={SAMPLE_PRODUCTS[3]} density="dense"/>
          <ProductCard p={SAMPLE_PRODUCTS[6]} density="dense"/>
          <ProductCard p={SAMPLE_PRODUCTS[5]} density="dense"/>
        </div>
        <Pin n="7" style={{ top: 6, left: -8 }}/>
      </div>

      {/* ============ INLINE SUPPLIER AD ============ */}
      <div style={{ padding: '28px 28px 0', position: 'relative' }}>
        <AdBanner size="wide" label="Supplier ad" kicker="Featured · Stiiizy" headline="Summer promo: 15% off any pod case, 50+ cases." cta="Shop Stiiizy"/>
        <Pin n="8" style={{ top: -8, right: -8 }}/>
      </div>

      {/* ============ BESTSELLERS BY CATEGORY ============ */}
      <div style={{ padding: '36px 28px 0', position: 'relative' }}>
        <SectionTitle eyebrow="Top of every shelf" title="Bestsellers by category" count="last 30 days" action="Full rankings"/>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {DASH_BESTSELLERS.map((b, i) => (
            <BestsellerTile key={i} category={b.cat} brand={b.brand} name={b.name} price={b.price}/>
          ))}
        </div>
      </div>

      {/* ============ REP + ANNOUNCEMENTS ============ */}
      <div style={{ padding: '36px 28px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, position: 'relative' }}>
        {/* Rep card */}
        <div style={{ background: '#fff', border: `1.5px solid ${W.ink}`, padding: '22px 24px', display: 'flex', gap: 18, alignItems: 'center' }}>
          <div style={{
            width: 76, height: 76, borderRadius: '50%',
            background: W.hatch, border: `1.5px solid ${W.ink}`, flex: '0 0 76px',
          }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: W.muted, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>Your rep · Bay Area</div>
            <div style={{ fontSize: 18, color: W.ink, fontWeight: 700, marginTop: 4, letterSpacing: -0.3 }}>Jordan Lim</div>
            <div style={{ fontSize: 12, color: W.muted, marginTop: 2, lineHeight: 1.5 }}>
              Knows your floor · helps with samples, custom case counts, and anything weird on a manifest.
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button style={{ height: 36, padding: '0 16px', background: W.ink, color: '#fff', border: 'none', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Text Jordan</button>
              <button style={{ height: 36, padding: '0 16px', background: '#fff', color: W.ink, border: `1px solid ${W.ink}`, fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Book a call</button>
              <button style={{ height: 36, padding: '0 16px', background: '#fff', color: W.ink, border: `1px solid ${W.ink}`, fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Request samples</button>
            </div>
          </div>
          <Pin n="9" style={{ top: -8, left: -8 }}/>
        </div>

        {/* Announcements */}
        <div style={{ background: '#fff', border: `1px solid ${W.border}`, padding: '18px 22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Announcements</div>
            <a style={{ fontSize: 11, color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2 }}>All updates</a>
          </div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Platform', 'Cutoff for July 4 holiday delivery moves to Wed Jul 2, 2pm.', '2h ago'],
              ['Recall',   'Brand X · Live Rosin Lot LR-08812. Pull from floor.',          'yesterday'],
              ['New brand','Connected Cannabis now shipping Northern CA.',                  '3 days ago'],
            ].map(([k, t, d], i) => (
              <div key={i} style={{ paddingBottom: i < 2 ? 12 : 0, borderBottom: i < 2 ? `1px solid ${W.borderSoft}` : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Badge tone={k === 'Recall' ? 'dark' : 'outline'}>{k}</Badge>
                  <span style={{ fontSize: 10, color: W.faint }}>{d}</span>
                </div>
                <div style={{ fontSize: 12.5, color: W.ink, lineHeight: 1.45 }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ FOOTER CTA ============ */}
      <div style={{
        margin: '36px 28px 36px',
        border: `1.5px solid ${W.ink}`, background: '#fff',
        padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 10, color: W.muted, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>Ready to shop?</div>
          <div style={{ fontSize: 20, color: W.ink, fontWeight: 700, marginTop: 3, letterSpacing: -0.3 }}>8,400 SKUs across 6 categories — your floor by Friday.</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{ height: 44, padding: '0 22px', background: '#fff', color: W.ink, border: `1.5px solid ${W.ink}`, fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Browse categories</button>
          <button style={{ height: 44, padding: '0 22px', background: W.ink, color: '#fff', border: 'none', fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Continue to shop home <Icon name="arrowR" size={13}/>
          </button>
        </div>
      </div>
    </div>
  );
}

// =================================================================
//  MOBILE DASHBOARD — discovery-led
// =================================================================
function Dashboard_Mobile() {
  return (
    <PhoneFrame width={400} height={1700} label="Dashboard">
      <div style={{ background: W.surface2, fontFamily: 'IBM Plex Sans, system-ui, sans-serif' }}>
        {/* compressed header */}
        <div style={{ background: W.ink, color: '#fff', fontSize: 10, padding: '6px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="pin" size={10}/> Higher Path · Oakland</span>
          <a style={{ color: '#fff', textDecoration: 'underline' }}>Switch</a>
        </div>
        <div style={{ background: '#fff', borderBottom: `1px solid ${W.border}`, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="menu" size={20}/>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, color: W.ink, fontSize: 14 }}>
            <span style={{ width: 20, height: 20, background: W.ink, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>S</span>
            Wholesale
          </div>
          <span style={{ flex: 1 }}/>
          <Icon name="search" size={18}/>
          <div style={{ position: 'relative' }}>
            <Icon name="cart" size={20}/>
            <span style={{ position: 'absolute', top: -6, right: -8, minWidth: 16, height: 16, background: W.ink, color: '#fff', borderRadius: 8, fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>11</span>
          </div>
        </div>

        {/* greeting */}
        <div style={{ padding: '20px 16px 8px' }}>
          <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 700 }}>Thu · Jun 12</div>
          <div style={{ fontSize: 24, color: W.ink, fontWeight: 700, letterSpacing: -0.5, marginTop: 4, textWrap: 'balance' }}>
            Good morning, Maya.
          </div>
        </div>

        {/* cutoff bar */}
        <div style={{ padding: '0 16px' }}>
          <div style={{ border: `1.5px solid ${W.ink}`, background: '#fff', padding: '12px 14px', display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Ships Friday if you order in</div>
              <div style={{ fontSize: 14, color: W.ink, fontWeight: 700, marginTop: 2 }}>Cutoff Thu 4pm PT</div>
            </div>
            {[['06', 'h'], ['19', 'm']].map(([n, l], i) => (
              <div key={i} style={{ textAlign: 'center', minWidth: 38 }}>
                <div style={{ fontSize: 22, color: W.ink, fontWeight: 700, letterSpacing: -0.5, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 8, color: W.muted, letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: 700, marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* resume cart */}
        <div style={{ padding: '14px 16px 0' }}>
          <div style={{ background: W.ink, color: '#fff', padding: '14px 16px' }}>
            <div style={{ fontSize: 9, color: '#aaa', letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Cart in progress</div>
            <div style={{ fontSize: 15, color: '#fff', fontWeight: 700, marginTop: 4, letterSpacing: -0.2 }}>$1,840 · 11 items</div>
            <div style={{ fontSize: 10.5, color: '#bbb', marginTop: 2 }}>Saved 2 days ago · 7 brands</div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <button style={{ flex: 1, height: 38, background: '#fff', color: W.ink, border: 'none', fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Resume →</button>
              <button style={{ height: 38, padding: '0 12px', background: 'transparent', color: '#bbb', border: `1px solid #555`, fontSize: 11, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Discard</button>
            </div>
          </div>
        </div>

        {/* category tiles 2-col */}
        <div style={{ padding: '24px 16px 0' }}>
          <SectionTitle eyebrow="Shop the catalog" title="Six categories" action="All SKUs"/>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {DASH_CATEGORIES.map((c, i) => (
              <CategoryTile key={i} name={c.name} subs={c.subs.slice(0, 3)} count={c.count.toLocaleString()} dark={c.dark} height={170}/>
            ))}
          </div>
        </div>

        {/* sale rail 2-up */}
        <div style={{ padding: '24px 16px 0' }}>
          <SectionTitle eyebrow="Ends Friday" title="On sale" count="38" action="All deals"/>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <ProductCard p={SAMPLE_PRODUCTS[0]} density="dense"/>
            <ProductCard p={SAMPLE_PRODUCTS[4]} density="dense"/>
          </div>
        </div>

        {/* brand strip */}
        <div style={{ padding: '24px 0 0' }}>
          <div style={{ padding: '0 16px' }}>
            <SectionTitle eyebrow="Browse by maker" title="Featured brands" action="A–Z"/>
          </div>
          <div style={{ padding: '0 16px', display: 'flex', gap: 10, overflowX: 'auto', position: 'relative' }}>
            {DASH_BRANDS.slice(0, 6).map(([n, c], i) => (
              <BrandTile key={i} name={n} count={c}/>
            ))}
          </div>
        </div>

        {/* trending 2-up */}
        <div style={{ padding: '24px 16px 0' }}>
          <SectionTitle eyebrow="CA dispensaries this week" title="Trending" action="Top 50"/>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <ProductCard p={SAMPLE_PRODUCTS[1]} density="dense"/>
            <ProductCard p={SAMPLE_PRODUCTS[3]} density="dense"/>
          </div>
        </div>

        {/* supplier ad */}
        <div style={{ padding: '20px 16px 0' }}>
          <AdBanner size="wide" label="Supplier ad" kicker="Featured · Stiiizy" headline="15% off pod cases, 50+ cs" cta="Shop"/>
        </div>

        {/* bestsellers list */}
        <div style={{ padding: '24px 16px 0' }}>
          <SectionTitle eyebrow="Top of every shelf" title="Bestsellers"/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {DASH_BESTSELLERS.slice(0, 4).map((b, i) => (
              <BestsellerTile key={i} category={b.cat} brand={b.brand} name={b.name} price={b.price}/>
            ))}
          </div>
        </div>

        {/* rep card */}
        <div style={{ padding: '24px 16px 0' }}>
          <div style={{ background: '#fff', border: `1.5px solid ${W.ink}`, padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: W.hatch, border: `1px solid ${W.ink}`, flex: '0 0 52px' }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Your rep</div>
              <div style={{ fontSize: 14, color: W.ink, fontWeight: 700, marginTop: 2 }}>Jordan Lim</div>
              <div style={{ fontSize: 10.5, color: W.muted }}>Bay Area · samples & manifests</div>
            </div>
            <button style={{ height: 34, padding: '0 14px', background: W.ink, color: '#fff', border: 'none', fontSize: 10.5, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer' }}>Text</button>
          </div>
        </div>

        {/* announcements */}
        <div style={{ padding: '24px 16px 0' }}>
          <SectionTitle eyebrow="Updates" title="Announcements"/>
          <div style={{ background: '#fff', border: `1px solid ${W.border}`, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Recall',   'Brand X · Live Rosin Lot LR-08812. Pull from floor.', 'yesterday'],
              ['Platform', 'July 4 cutoff moves to Wed Jul 2, 2pm.',              '2h ago'],
            ].map(([k, t, d], i) => (
              <div key={i} style={{ paddingBottom: i < 1 ? 12 : 0, borderBottom: i < 1 ? `1px solid ${W.borderSoft}` : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Badge tone={k === 'Recall' ? 'dark' : 'outline'}>{k}</Badge>
                  <span style={{ fontSize: 10, color: W.faint }}>{d}</span>
                </div>
                <div style={{ fontSize: 12, color: W.ink, lineHeight: 1.45 }}>{t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* footer CTA */}
        <div style={{ padding: '24px 16px' }}>
          <button style={{
            width: '100%', height: 50, background: W.ink, color: '#fff', border: 'none',
            fontSize: 12, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            Continue to shop home <Icon name="arrowR" size={13}/>
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}

Object.assign(window, { Dashboard_Desktop, Dashboard_Mobile });
