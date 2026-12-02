// Portal — Login screen
// Single best-practice B2B layout: split brand panel + form.
// Includes: email + password, forgot-password, 21+/licensed compliance ack,
// apply-for-account link, trust footer. Age-gate modal as a separate state.

function LoginShell({ width = 1280, height = 820, children }) {
  return (
    <div style={{
      width, height, background: W.surface2,
      fontFamily: 'IBM Plex Sans, system-ui, sans-serif',
      color: W.text, position: 'relative', overflow: 'hidden',
    }}>{children}</div>
  );
}

// ---- Trust marks row ----
function TrustRow({ stacked = false }) {
  const items = [
    ['SOC 2', 'Type II audited'],
    ['256-bit TLS', 'In transit + at rest'],
    ['METRC linked', 'Inventory sync, no double-entry'],
    ['Net 15 / 30', 'On approved credit'],
  ];
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: stacked ? '1fr 1fr' : 'repeat(4, 1fr)',
      gap: stacked ? 14 : 18,
      borderTop: `1px solid ${W.border}`,
      paddingTop: stacked ? 16 : 18,
    }}>
      {items.map(([k, v], i) => (
        <div key={i}>
          <div style={{ fontSize: 11, color: W.ink, fontWeight: 700, letterSpacing: -0.1 }}>{k}</div>
          <div style={{ fontSize: 10, color: W.muted, marginTop: 2 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

// ---- Brand value props (left panel) ----
function BrandPanelDesktop() {
  return (
    <div style={{
      flex: 1, height: '100%',
      background: '#fff',
      borderRight: `1px solid ${W.border}`,
      padding: '40px 48px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      position: 'relative',
    }}>
      {/* Top: logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          width: 28, height: 28, background: W.ink, color: '#fff',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, letterSpacing: -0.4,
        }}>S</span>
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: -0.3, color: W.ink }}>Shopify Wholesale</div>
        <span style={{
          marginLeft: 6, fontSize: 9, letterSpacing: 0.8, textTransform: 'uppercase',
          color: W.muted, border: `1px solid ${W.border}`, padding: '2px 6px', fontWeight: 600,
        }}>Cannabis · CA</span>
      </div>

      {/* Middle: pitch + decorative chunk */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 480 }}>
        <div>
          <div style={{ fontSize: 11, color: W.muted, letterSpacing: 1.2, textTransform: 'uppercase', fontWeight: 700 }}>
            Wholesale buyer portal
          </div>
          <h1 style={{
            margin: '12px 0 0', fontSize: 40, lineHeight: 1.08,
            letterSpacing: -0.8, fontWeight: 700, color: W.ink,
            textWrap: 'balance',
          }}>
            One catalog. Every brand. Cases at the price your floor needs.
          </h1>
        </div>

        {/* Decorative spec-row */}
        <div style={{
          border: `1px solid ${W.border}`, background: W.surface2,
          padding: '18px 20px',
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
        }}>
          {[
            ['8,400+', 'SKUs in stock'],
            ['62', 'California brands'],
            ['Thu 4pm', 'Cutoff · ship Fri'],
          ].map(([k, v], i) => (
            <div key={i} style={{
              padding: '0 18px',
              borderLeft: i === 0 ? 'none' : `1px solid ${W.border}`,
            }}>
              <div style={{ fontSize: 22, color: W.ink, fontWeight: 700, letterSpacing: -0.5, fontVariantNumeric: 'tabular-nums' }}>{k}</div>
              <div style={{ fontSize: 10, color: W.muted, letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Pull-quote */}
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{
            width: 48, height: 48, background: W.hatch, border: `1px solid ${W.border}`,
            flex: '0 0 48px',
          }}/>
          <div>
            <div style={{ fontSize: 13, color: W.ink, lineHeight: 1.5, fontStyle: 'italic', textWrap: 'pretty', maxWidth: 380 }}>
              "Reorders that used to take an hour are ten minutes. The reps don't call me anymore — which is the nicest thing I can say."
            </div>
            <div style={{ fontSize: 11, color: W.muted, marginTop: 6 }}>
              Maya R., Higher Path · Oakland
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: trust marks */}
      <TrustRow/>
    </div>
  );
}

// ---- Form panel ----
function LoginForm({ pinned = false, width = 480 }) {
  return (
    <div style={{
      width, height: '100%', background: W.surface2,
      padding: '40px 48px',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      position: 'relative',
    }}>
      {/* Top right: support */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8, fontSize: 11, color: W.muted }}>
        <Icon name="headset" size={14}/>
        <span>Trouble signing in? <a style={{ color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2 }}>Call (510) 555-0142</a></span>
      </div>

      {/* Middle: form */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div>
          <div style={{ fontSize: 11, color: W.muted, letterSpacing: 1.2, textTransform: 'uppercase', fontWeight: 700 }}>
            Buyer sign in
          </div>
          <h2 style={{
            margin: '8px 0 6px', fontSize: 28, lineHeight: 1.1,
            letterSpacing: -0.6, fontWeight: 700, color: W.ink,
          }}>
            Welcome back.
          </h2>
          <div style={{ fontSize: 13, color: W.muted, lineHeight: 1.5 }}>
            Use the email tied to your retail license. New accounts approved within 1 business day.
          </div>
        </div>

        {/* Email */}
        <div style={{ position: 'relative' }}>
          <label style={{ fontSize: 10, color: W.muted, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 700 }}>Work email</label>
          <div style={{
            marginTop: 6, height: 46, background: '#fff',
            border: `1.5px solid ${W.ink}`,
            display: 'flex', alignItems: 'center', padding: '0 14px',
            fontSize: 14, color: W.ink, fontWeight: 500,
          }}>
            maya@higherpath.co
            <span style={{ marginLeft: 'auto', width: 8, height: 18, background: W.ink, animation: 'caret 1s steps(1) infinite' }}/>
          </div>
          {pinned && <Pin n="1" style={{ top: 24, right: -34 }}/>}
        </div>

        {/* Password */}
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <label style={{ fontSize: 10, color: W.muted, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 700 }}>Password</label>
            <a style={{ fontSize: 11, color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2 }}>Forgot it?</a>
          </div>
          <div style={{
            marginTop: 6, height: 46, background: '#fff',
            border: `1.5px solid ${W.border}`,
            display: 'flex', alignItems: 'center', padding: '0 14px',
            fontSize: 14, color: W.muted,
          }}>
            <span style={{ letterSpacing: 4, color: W.ink }}>•••••••••</span>
            <a style={{ marginLeft: 'auto', fontSize: 11, color: W.muted, textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 600 }}>Show</a>
          </div>
          {pinned && <Pin n="2" style={{ top: 24, right: -34 }}/>}
        </div>

        {/* Compliance ack */}
        <div style={{ position: 'relative', display: 'flex', gap: 12, alignItems: 'flex-start', padding: '14px 14px', border: `1px solid ${W.border}`, background: '#fff' }}>
          <div style={{
            width: 18, height: 18, border: `1.5px solid ${W.ink}`,
            background: W.ink, color: '#fff', flex: '0 0 18px',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            marginTop: 1,
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 5 5 9-12"/>
            </svg>
          </div>
          <div style={{ fontSize: 11, color: W.text, lineHeight: 1.5 }}>
            I confirm I'm an authorized buyer for a <strong style={{ color: W.ink }}>licensed retailer</strong> in California, I'm <strong style={{ color: W.ink }}>21 or older</strong>, and I've read the <a style={{ color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2 }}>buyer terms</a>.
          </div>
          {pinned && <Pin n="3" style={{ top: 14, right: -34 }}/>}
        </div>

        {/* Submit */}
        <div style={{ position: 'relative' }}>
          <button style={{
            width: '100%', height: 48, background: W.ink, color: '#fff',
            border: 'none', fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
            textTransform: 'uppercase', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            Sign in <Icon name="arrowR" size={14}/>
          </button>
          <div style={{ marginTop: 10, fontSize: 11, color: W.muted, textAlign: 'center' }}>
            New retailer? <a style={{ color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2, fontWeight: 600 }}>Apply for a buyer account →</a>
          </div>
          {pinned && <Pin n="4" style={{ top: 12, right: -34 }}/>}
        </div>
      </div>

      {/* Bottom: legal */}
      <div style={{ fontSize: 10, color: W.muted, lineHeight: 1.6 }}>
        For licensed cannabis retailers only. Shopify Wholesale verifies BCC license status with the State of California on every sign-in. Not for personal use.
        <div style={{ marginTop: 8, display: 'flex', gap: 14 }}>
          <a style={{ color: W.muted, textDecoration: 'underline', textUnderlineOffset: 2 }}>Buyer terms</a>
          <a style={{ color: W.muted, textDecoration: 'underline', textUnderlineOffset: 2 }}>Privacy</a>
          <a style={{ color: W.muted, textDecoration: 'underline', textUnderlineOffset: 2 }}>Accessibility</a>
        </div>
      </div>
    </div>
  );
}

// ---- DESKTOP: split layout ----
function Login_Desktop() {
  return (
    <LoginShell width={1280} height={820}>
      <div style={{ display: 'flex', height: '100%' }}>
        <BrandPanelDesktop/>
        <LoginForm pinned width={520}/>
      </div>
    </LoginShell>
  );
}

// ---- AGE GATE / first-visit modal ----
function Login_AgeGate() {
  return (
    <LoginShell width={1280} height={820}>
      {/* dimmed background */}
      <div style={{ display: 'flex', height: '100%', filter: 'opacity(0.35) grayscale(1)' }}>
        <BrandPanelDesktop/>
        <LoginForm width={520}/>
      </div>
      {/* dimmer */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(20,20,20,0.55)' }}/>
      {/* modal */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 520, background: '#fff', border: `1.5px solid ${W.ink}`,
        boxShadow: '0 24px 48px rgba(0,0,0,0.25)',
      }}>
        <div style={{ padding: '32px 36px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{
            display: 'inline-flex', width: 'fit-content',
            border: `1px solid ${W.ink}`, padding: '4px 8px',
            fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700, color: W.ink,
          }}>Compliance gate · First visit</div>
          <h3 style={{
            margin: 0, fontSize: 26, lineHeight: 1.15,
            letterSpacing: -0.5, fontWeight: 700, color: W.ink,
            textWrap: 'balance',
          }}>
            Before you sign in — are you a licensed buyer, 21 or over?
          </h3>
          <div style={{ fontSize: 13, color: W.text, lineHeight: 1.6 }}>
            This portal sells cannabis at wholesale to verified retailers in California. We'll check your license against the BCC registry. If you got here by accident, that's fine — leave and we won't hold it against you.
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <button style={{
              flex: 1, height: 46, background: W.ink, color: '#fff', border: 'none',
              fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase',
              cursor: 'pointer',
            }}>Yes, I'm a licensed buyer 21+</button>
            <button style={{
              height: 46, padding: '0 18px', background: '#fff', color: W.ink,
              border: `1.5px solid ${W.ink}`, fontSize: 12, fontWeight: 700,
              letterSpacing: 0.5, textTransform: 'uppercase', cursor: 'pointer',
            }}>Leave</button>
          </div>
        </div>
        <div style={{
          padding: '12px 36px', borderTop: `1px solid ${W.border}`,
          fontSize: 10, color: W.muted, background: W.surface2,
        }}>
          Your answer is stored in your browser for 30 days. You'll be asked again after that.
        </div>
      </div>
      <Pin n="5" style={{ top: 130, left: 'calc(50% + 250px)' }}/>
    </LoginShell>
  );
}

// ---- MOBILE ----
function Login_Mobile() {
  return (
    <PhoneFrame width={400} height={780} label="Sign in">
      <div style={{ background: '#fff', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* compressed brand top */}
        <div style={{ padding: '22px 22px 18px', borderBottom: `1px solid ${W.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 22, height: 22, background: W.ink, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>S</span>
            <div style={{ fontSize: 13, fontWeight: 700, color: W.ink }}>Shopify Wholesale</div>
            <span style={{ marginLeft: 6, fontSize: 8, letterSpacing: 0.8, textTransform: 'uppercase', color: W.muted, border: `1px solid ${W.border}`, padding: '2px 5px', fontWeight: 600 }}>CA</span>
          </div>
          <div style={{ marginTop: 16, fontSize: 11, color: W.muted, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 700 }}>Buyer sign in</div>
          <h2 style={{ margin: '6px 0 4px', fontSize: 22, letterSpacing: -0.4, color: W.ink, fontWeight: 700 }}>Welcome back.</h2>
          <div style={{ fontSize: 12, color: W.muted, lineHeight: 1.5 }}>Use the email tied to your retail license.</div>
        </div>

        {/* form */}
        <div style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 18, flex: 1 }}>
          <div>
            <label style={{ fontSize: 10, color: W.muted, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 700 }}>Work email</label>
            <div style={{ marginTop: 6, height: 44, background: '#fff', border: `1.5px solid ${W.ink}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 13, color: W.ink, fontWeight: 500 }}>
              maya@higherpath.co
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label style={{ fontSize: 10, color: W.muted, letterSpacing: 0.8, textTransform: 'uppercase', fontWeight: 700 }}>Password</label>
              <a style={{ fontSize: 10, color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2 }}>Forgot it?</a>
            </div>
            <div style={{ marginTop: 6, height: 44, background: '#fff', border: `1.5px solid ${W.border}`, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 13, color: W.ink, letterSpacing: 4 }}>
              •••••••••
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '12px', border: `1px solid ${W.border}`, background: W.surface2 }}>
            <div style={{ width: 16, height: 16, border: `1.5px solid ${W.ink}`, background: W.ink, color: '#fff', flex: '0 0 16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-12"/>
              </svg>
            </div>
            <div style={{ fontSize: 10.5, color: W.text, lineHeight: 1.5 }}>
              I'm an authorized buyer for a <strong style={{ color: W.ink }}>licensed retailer</strong>, <strong style={{ color: W.ink }}>21 or older</strong>, and agree to the <a style={{ color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2 }}>buyer terms</a>.
            </div>
          </div>
          <button style={{
            width: '100%', height: 48, background: W.ink, color: '#fff',
            border: 'none', fontSize: 12, fontWeight: 700, letterSpacing: 0.6,
            textTransform: 'uppercase', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            Sign in <Icon name="arrowR" size={13}/>
          </button>
          <div style={{ fontSize: 11, color: W.muted, textAlign: 'center' }}>
            New retailer? <a style={{ color: W.ink, textDecoration: 'underline', textUnderlineOffset: 2, fontWeight: 600 }}>Apply for an account →</a>
          </div>
        </div>

        {/* trust footer */}
        <div style={{ padding: '14px 22px 22px', borderTop: `1px solid ${W.border}`, background: W.surface2 }}>
          <TrustRow stacked/>
        </div>
      </div>
    </PhoneFrame>
  );
}

Object.assign(window, { Login_Desktop, Login_Mobile, Login_AgeGate });
