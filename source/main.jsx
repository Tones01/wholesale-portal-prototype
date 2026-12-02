// Main entry — assembles the canvas with all three directions

function NotesPanel({ title, summary, anatomy, notes, tradeoffs }) {
  return (
    <div style={{
      width: '100%', height: '100%', background: '#fff',
      border: `1px solid ${W.border}`, padding: 24,
      fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
      color: W.text, fontSize: 12, lineHeight: 1.5,
      display: 'flex', flexDirection: 'column', gap: 18,
    }}>
      <div>
        <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Direction</div>
        <div style={{ fontSize: 22, color: W.ink, fontWeight: 800, letterSpacing: -0.4, marginTop: 2 }}>{title}</div>
      </div>

      <div style={{ fontSize: 13, color: W.text, lineHeight: 1.55 }}>{summary}</div>

      <div>
        <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>Anatomy</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {anatomy.map(([k, v], i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 10, fontSize: 11 }}>
              <span style={{ color: W.muted, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 600 }}>{k}</span>
              <span style={{ color: W.text }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>Annotations</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notes.map(([n, txt], i) => <Note key={i} n={n}>{txt}</Note>)}
        </div>
      </div>

      <div style={{ marginTop: 'auto', padding: 14, background: W.surface2, border: `1px solid ${W.borderSoft}` }}>
        <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700, marginBottom: 6 }}>Tradeoffs</div>
        <div style={{ fontSize: 11, color: W.text, lineHeight: 1.5 }}>{tradeoffs}</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <DesignCanvas>

      {/* ============ LOGIN + DASHBOARD ============ */}
      <DCSection
        id="entry"
        title="Wholesale portal · Login + post-login dashboard"
        subtitle="The two screens that sit BEFORE the shop home. Login is a single best-practice B2B layout; the dashboard is the wholesale front door — resume cart, orders in flight, quick reorder, compliance, rep — then hand off to the shop."
      >
        <DCArtboard id="entry-notes" label="Notes · Login & dashboard" width={360} height={2600}>
          <NotesPanel
            title="Login + discovery-led landing"
            summary="Login is intentionally boring — one column for buyers, one for trust. The dashboard is rebuilt around DISCOVERY rather than personal data: time pressure up top, then the 6 categories as the hero moment, then merchandiser-curated rails (sale, brands, trending, bestsellers), then human touch (rep, announcements). Nothing here requires account-level data the platform doesn't reliably have."
            anatomy={[
              ['Login form', 'Email + password, forgot link, 21+/licensed compliance ack, apply link, support number.'],
              ['Brand panel', 'Wordmark · headline · 3 spec stats · pull-quote · trust marks (SOC 2, TLS, METRC, Net terms).'],
              ['Age gate', 'First-visit modal — 30-day acknowledgement stored locally. Sits over the form, not before it.'],
              ['Greeting', 'Name + date only. No personal financial stats.'],
              ['Cutoff bar', 'Heavy-bordered countdown to Friday delivery + min-order reminder. Platform-wide, not personal.'],
              ['Resume cart', 'Dark strip — only renders if a cart was saved. Session signal only.'],
              ['Category tiles', '6 large tiles, 3 cols × 2 rows. Hero discovery moment. Sub-cat chips + SKU count.'],
              ['Sale rail', '4-up product cards · "ends Friday" eyebrow. Merchandiser-set.'],
              ['Brand directory', 'Horizontal strip of featured brands with SKU counts. Fades right to suggest scroll.'],
              ['Trending', '4-up rail · aggregate signal across all CA buyers (anonymized).'],
              ['Inline ad', 'One supplier ad slot, wide format, between rails.'],
              ['Bestsellers', '6 small tiles — #1 SKU in each of the 6 categories, last 30 days.'],
              ['Rep + Announcements', 'Two-up at the bottom. Rep card with text/call/samples CTAs. Announcements include recalls.'],
              ['Footer CTA', 'Two doors into the shop — categories or the home page (Direction A/B/C).'],
            ]}
            notes={[
              [1, 'Greeting is just name + date. No "open balance" or "weekly spend" tiles — we don\'t have that data and faking it erodes trust.'],
              [2, 'Cutoff countdown is the hardest-working element on the page. Time pressure works for every buyer regardless of account state.'],
              [3, 'Resume cart — only signal we have that\'s personal-ish. Session-level, no server data needed.'],
              [4, 'Six category tiles are the HERO. This is the answer to "now what?" for a new buyer; for a returning buyer it\'s the fastest path to the catalog.'],
              [5, 'Sale rail with a countdown framing. Merchandiser-set — no personalization needed to be useful.'],
              [6, 'Brand directory strip earns its place: 62 California brands is a lot, and the A–Z entry point matters for buyers who shop by maker.'],
              [7, 'Trending uses AGGREGATE, anonymized signal — "what CA dispensaries are buying" — not personal history. Honest about what we know.'],
              [8, 'One supplier ad inline. Restraint earns the buyer\'s trust on the surface.'],
              [9, 'Rep card promoted to its own block with 3 actions (text / call / samples). You said this was the strongest, so it gets the heaviest border on the page.'],
            ]}
            tradeoffs="Pros: ships today — no dependency on financial, order, or license data sources. Earns the buyer's time with curation, not personalization. Suppliers get clean ad inventory. Cons: less differentiation between returning and new buyers — a daily power user sees the same surface every time. Recommend layering personal data back in (orders in flight, balance, etc.) as it becomes available, starting with orders, then balance, then license."
          />
        </DCArtboard>

        <DCArtboard id="login-desktop" label="Login · Desktop · 1280" width={1280} height={820}>
          <Login_Desktop/>
        </DCArtboard>

        <DCArtboard id="login-agegate" label="Login · First-visit age gate · 1280" width={1280} height={820}>
          <Login_AgeGate/>
        </DCArtboard>

        <DCArtboard id="login-mobile" label="Login · Mobile · 360" width={440} height={840}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <Login_Mobile/>
          </div>
        </DCArtboard>

        <DCArtboard id="dashboard-desktop" label="Dashboard · Desktop · 1280" width={1280} height={2640}>
          <Dashboard_Desktop/>
        </DCArtboard>

        <DCArtboard id="dashboard-mobile" label="Dashboard · Mobile · 360" width={440} height={2000}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <Dashboard_Mobile/>
          </div>
        </DCArtboard>
      </DCSection>

      {/* ============ HOME-PAGE OVERVIEW (existing) ============ */}
      <DCSection
        id="overview"
        title="Wholesale portal · Home page wireframes"
        subtitle="Three directions × desktop + mobile. Mid-fi grayscale. Same content model, different IH and cart treatments."
      >
        <DCArtboard id="brief" label="Brief & shared system" width={520} height={620}>
          <div style={{
            width: '100%', height: '100%', background: '#fff',
            padding: 28, fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
            fontSize: 12, color: W.text, lineHeight: 1.55,
            display: 'flex', flexDirection: 'column', gap: 16,
          }}>
            <div>
              <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>What this is</div>
              <div style={{ fontSize: 18, color: W.ink, fontWeight: 800, marginTop: 4, letterSpacing: -0.3 }}>Cannabis wholesale portal — home page</div>
            </div>
            <div>
              You sell bulk cases to licensed retailers and you also run paid placements for suppliers. Three things must feel obvious on the home page:
              <ol style={{ paddingLeft: 18, margin: '8px 0 0', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <li><strong>Supplier ad inventory</strong> — multiple slots, never confusable with editorial.</li>
                <li><strong>Six categories</strong> — Flower, Vape, Pre-Roll, Edibles, Concentrate, Wellness.</li>
                <li><strong>Curated rails</strong> — sale, new, restocked, recommended, trending, featured producer.</li>
              </ol>
            </div>
            <div style={{ borderTop: `1px solid ${W.borderSoft}`, paddingTop: 14 }}>
              <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700, marginBottom: 6 }}>Shared across all three directions</div>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <li><strong>Card model</strong> — brand, name, strain + THC, size variants (3.5g / 7g / 14g…), case size, $/case + $/unit, stock state, badge, qty stepper, Add button.</li>
                <li><strong>Strain variants</strong> — selectable chips on the card so power users never leave the rail.</li>
                <li><strong>Persistent cart visibility</strong> — every direction keeps the cart total + count visible without leaving the home page.</li>
                <li><strong>Account context</strong> — license + retail location pinned in the top bar.</li>
                <li><strong>Ad slot conventions</strong> — dashed border + "Supplier ad" label so paid placements are auditable.</li>
              </ul>
            </div>
            <div style={{ borderTop: `1px solid ${W.borderSoft}`, paddingTop: 14, fontSize: 11, color: W.muted }}>
              Mid-fi grayscale, IBM Plex Sans, real copy. Hatched blocks = imagery slots. Dashed borders = supplier ad slots. Pin numbers correspond to the annotation list on each direction.
            </div>
          </div>
        </DCArtboard>

        <DCArtboard id="legend" label="Shared product card · anatomy" width={340} height={620}>
          <div style={{
            padding: 24, background: W.surface2,
            fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
            display: 'flex', flexDirection: 'column', gap: 16,
            height: '100%',
          }}>
            <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.9, textTransform: 'uppercase', fontWeight: 700 }}>Product card · annotated</div>
            <div style={{ position: 'relative' }}>
              <ProductCard p={SAMPLE_PRODUCTS[0]}/>
              <Pin n="A" style={{ top: 4, left: -10 }}/>
              <Pin n="B" style={{ top: 4, right: -10 }}/>
              <Pin n="C" style={{ top: 220, left: -10 }}/>
              <Pin n="D" style={{ top: 290, left: -10 }}/>
              <Pin n="E" style={{ bottom: 60, right: -10 }}/>
              <Pin n="F" style={{ bottom: 6, right: -10 }}/>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11, color: W.text }}>
              <Note n="A">Sale / New / Restocked badge.</Note>
              <Note n="B">Stock state — In stock or "Low · 4 cs".</Note>
              <Note n="C">Strain tag + THC%.</Note>
              <Note n="D">Size variants — tap to switch without leaving rail.</Note>
              <Note n="E">$ / case primary, $ / unit secondary.</Note>
              <Note n="F">Qty stepper + Add — always visible.</Note>
            </div>
          </div>
        </DCArtboard>
      </DCSection>

      {/* ============ DIRECTION A ============ */}
      <DCSection
        id="dir-a"
        title="Direction A · Sidebar-led, dense"
        subtitle="McMaster / Faire / Shopify Wholesale energy. Categories permanently visible, rails packed tight, mini-cart docked right."
      >
        <DCArtboard id="a-notes" label="Notes · Direction A" width={360} height={2400}>
          <NotesPanel
            title="A · Sidebar-led, dense"
            summary="Built for high-velocity reordering. The categories tree, the cart, and the navigation never move — the power user can scan and add without scrolling out of context. Density is the point."
            anatomy={[
              ['Header', 'Account context bar · search · reorder · account · cart'],
              ['Sub-nav', 'Shop all · Order again · Deals · New · Brands A–Z · Samples · Lab results'],
              ['Categories', 'Left rail tree, expandable. Sub-categories + counts visible.'],
              ['Banners', '1 hero at top of main + 2 thin inline ads between rails'],
              ['Curated rails', 'Reorder (list-row format) → Sale → New → Restocked → Featured producer → Trending'],
              ['Cart', 'Sticky right rail, full mini-cart visible at all times'],
              ['Mobile', 'Header + chip row · rails compress to 2-up · bottom sticky cart bar'],
            ]}
            notes={[
              [1, 'Hero supplier ad slot — paid placement, clearly labeled.'],
              [2, 'Persistent categories tree with sub-categories and counts. First category expanded by default.'],
              [3, 'Reorder rail uses list rows, not cards. Highest velocity = densest UI.'],
              [4, 'Mini-cart docked. No drawer, no modal — the cart is part of the page.'],
            ]}
            tradeoffs="Wins on speed and information density. Cost: less room for editorial, less inviting for new accounts who haven't built ordering habits yet. Sidebar+cart sandwich the main column — needs ≥1280 to breathe."
          />
        </DCArtboard>

        <DCArtboard id="a-desktop" label="Desktop · 1280" width={1280} height={2400}>
          <DirA_Desktop/>
        </DCArtboard>

        <DCArtboard id="a-mobile" label="Mobile · 360" width={400} height={1700}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <DirA_Mobile/>
          </div>
        </DCArtboard>
      </DCSection>

      {/* ============ DIRECTION B ============ */}
      <DCSection
        id="dir-b"
        title="Direction B · Category tiles, interleaved banners"
        subtitle="Top categories presented as visual tiles. One hero, plus 2-up banners woven between rails. Floating cart pill."
      >
        <DCArtboard id="b-notes" label="Notes · Direction B" width={360} height={2500}>
          <NotesPanel
            title="B · Category tiles, interleaved"
            summary="A middle path. Category-first entry up top for visual scanning, then rails for power users, with ad slots breaking up every couple of rails. The cart lives in a floating pill so the main column gets full width."
            anatomy={[
              ['Header', 'Logo · Shop-by-category button · search · reorder · account · cart counter'],
              ['Categories', '6 tiles at the top of body, each with imagery + sub-cat list'],
              ['Banners', '1 hero · 2-up split between rails · 1 inline thin'],
              ['Curated rails', 'Recommended → New → Restocked → On sale → Featured producer block → Trending'],
              ['Cart', 'Floating dark pill bottom-right, count + total + "Check out →"'],
              ['Mobile', '3×2 tile grid at top · 2-up cards in rails · sticky bottom pill'],
            ]}
            notes={[
              [1, 'Category tiles let new accounts orient before they know any SKUs.'],
              [2, 'Hero ad is single and explicit — easier to sell as premium inventory.'],
              [3, 'Recommended rail leads with the buyer\'s name to ground personalization.'],
              [4, 'Floating cart pill — always reachable but never blocks content.'],
            ]}
            tradeoffs="Best balance of merch and shop-ability. Cost: category tile imagery is real work (someone has to produce 6 hero shots). The floating pill can occlude content on small viewports — needs careful z-index and a hide-on-scroll-up rule."
          />
        </DCArtboard>

        <DCArtboard id="b-desktop" label="Desktop · 1280" width={1280} height={2700}>
          <DirB_Desktop/>
        </DCArtboard>

        <DCArtboard id="b-mobile" label="Mobile · 360" width={400} height={1700}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <DirB_Mobile/>
          </div>
        </DCArtboard>
      </DCSection>

      {/* ============ DIRECTION C ============ */}
      <DCSection
        id="dir-c"
        title="Direction C · Mega-menu, editorial hero, slide-in cart"
        subtitle="Categories live behind a single Shop button (mega-menu shown open). Hero leads with the featured producer. Cart is a side drawer."
      >
        <DCArtboard id="c-notes" label="Notes · Direction C" width={360} height={2600}>
          <NotesPanel
            title="C · Mega-menu, editorial"
            summary="The home page becomes a discovery surface. The featured producer is the headline, ads sit side-by-side as secondaries, categories tuck behind a mega-menu so the page stays roomy. Cart slides in from the right when summoned."
            anatomy={[
              ['Header', 'Shop button (mega-menu) · search · reorder · account · cart pill with total'],
              ['Mega-menu', 'Full-width panel with 6 categories + sub-cats + sponsored slot. Shown open as preview.'],
              ['Hero', 'Featured producer split tile — image + copy + 2 CTAs. Paid placement.'],
              ['Banners', '2 secondary side-by-side · 1 inline · 1 promo slot inside mega-menu'],
              ['Categories', 'Mega-menu + a quieter "Jump to" chip row in body'],
              ['Curated rails', 'Recommended → New → On sale → Restocked → Trending'],
              ['Cart', 'Slide-in side drawer (shown open). Header cart pill triggers it.'],
              ['Mobile', 'Shop button opens full-screen menu. Hero, chips, rails, sticky cart bar.'],
            ]}
            notes={[
              [1, 'Editorial featured-producer hero — best slot to sell to suppliers.'],
              [2, 'Mega-menu shown open: all 6 categories surface their sub-categories at once.'],
              [3, 'Two secondary banners — sponsored producers fight for the same slot type, easy to scale.'],
              [4, 'Recommended rail uses larger cards — more breathing room than Direction A.'],
              [5, 'Slide-in cart drawer with minimum-met progress bar and inline qty stepper.'],
            ]}
            tradeoffs="Best for premium / supplier-funded merch. Cost: one click to get to categories (vs. zero in A and B). Side drawer is a familiar pattern but can feel modal — power users may prefer A's always-on cart."
          />
        </DCArtboard>

        <DCArtboard id="c-desktop" label="Desktop · 1320" width={1320} height={2800}>
          <DirC_Desktop/>
        </DCArtboard>

        <DCArtboard id="c-mobile" label="Mobile · 360" width={400} height={1700}>
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <DirC_Mobile/>
          </div>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
