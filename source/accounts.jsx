// Open Fields back office: Retail accounts. Accounts, their stores, terms and credit,
// which buyers can order for which stores, and new account requests (from the sign-in page).
const RA_KEY = 'of-accounts-v1';
const RA_REQ_KEY = 'of-account-requests-v1';
const RA_GROUPS = ['Standard', 'Prairie Rose Group', 'Northern Cannabis Co.', 'Great White North Retail'];
const RA_TERMS = ['Net 15', 'Net 30', 'Net 45'];
const RA_ROLES = [['admin', 'Account admin'], ['buyer', 'Buyer'], ['manager', 'Store manager']];
const raDay = iso => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }) : '';
const raRole = r => (RA_ROLES.find(x => x[0] === r) || [r, r])[1];

function raSeed() {
  const st = (id, name, city, licence, limit, used, route) => ({ id, name, city, licence, limit, used, route });
  const by = (id, name, email, role, stores, status, last) => ({ id, name, email, role, stores, status, last });
  const now = Date.now(), ago = d => new Date(now - d * 864e5).toISOString().slice(0, 10);
  return {
    accounts: [
      { id: 'a-prairie', name: 'Prairie Rose Cannabis', group: 'Prairie Rose Group', terms: 'Net 30', status: 'active', since: '2023-04-12',
        stores: [st('s1', 'Broadway', 'Saskatoon, SK', 'CRSA-SK-22041', 25000, 13265.75, 'Thursday'), st('s2', 'Stonebridge', 'Saskatoon, SK', 'CRSA-SK-22043', 20000, 5855.40, 'Thursday'), st('s3', 'Cathedral', 'Regina, SK', 'CRSA-SK-22044', 20000, 8915.60, 'Wednesday')],
        buyers: [by('b1', 'Dana Whitford', 'dana@prairierose.ca', 'admin', ['s1', 's2', 's3'], 'active', ago(1)), by('b2', 'Marcus Lee', 'marcus@prairierose.ca', 'buyer', ['s1', 's2'], 'active', ago(3)), by('b3', 'Tara Bell', 'tara@prairierose.ca', 'manager', ['s3'], 'active', ago(6))] },
      { id: 'a-riverside', name: 'Riverside Cannabis Co.', group: 'Northern Cannabis Co.', terms: 'Net 15', status: 'active', since: '2024-02-20',
        stores: [st('s1', 'Osborne', 'Winnipeg, MB', 'CRSA-MB-30188', 15000, 4210, 'Tuesday')],
        buyers: [by('b1', 'Priya Sandhu', 'priya@riversidecannabis.ca', 'admin', ['s1'], 'active', ago(1)), by('b2', 'Cole Martin', 'cole@riversidecannabis.ca', 'buyer', ['s1'], 'invited', '')] },
      { id: 'a-highplains', name: 'High Plains Dispensary', group: 'Standard', terms: 'Net 30', status: 'active', since: '2022-11-03',
        stores: [st('s1', 'Victoria Ave', 'Regina, SK', 'CRSA-SK-22103', 10000, 3105, 'Wednesday')],
        buyers: [by('b1', 'Sam Okafor', 'sam@highplains.ca', 'admin', ['s1'], 'active', ago(2))] },
      { id: 'a-wheatcity', name: 'Wheat City Cannabis', group: 'Great White North Retail', terms: 'Net 30', status: 'active', since: '2024-07-15',
        stores: [st('s1', 'Rosser Ave', 'Brandon, MB', 'CRSA-MB-30044', 12000, 6020, 'Tuesday'), st('s2', '18th Street', 'Brandon, MB', 'CRSA-MB-30045', 12000, 2210, 'Tuesday')],
        buyers: [by('b1', 'Erin Fehr', 'erin@wheatcity.ca', 'admin', ['s1', 's2'], 'active', ago(4))] },
      { id: 'a-northern', name: 'Northern Lights Retail', group: 'Prairie Rose Group', terms: 'Net 30', status: 'hold', since: '2023-09-01',
        stores: [st('s1', 'Central Ave', 'Prince Albert, SK', 'CRSA-SK-22165', 12000, 13240, 'Thursday')],
        buyers: [by('b1', 'Lee Ann Rae', 'leeann@northernlightsretail.ca', 'admin', ['s1'], 'active', ago(2))] },
      { id: 'a-coulee', name: 'Coulee Cannabis', group: 'Standard', terms: 'Net 30', status: 'active', since: '2025-01-08',
        stores: [st('s1', 'Central Ave N', 'Swift Current, SK', 'CRSA-SK-22077', 8000, 2460, 'Wednesday')],
        buyers: [by('b1', 'Mo Haddad', 'mo@couleecannabis.ca', 'admin', ['s1'], 'active', ago(5))] },
    ],
    requests: [
      { id: 'r-lantern', business: 'Lantern Leaf Cannabis', contact: 'Jordan Kim', email: 'jordan@lanternleaf.ca', licence: 'CRSA-SK-22310', stores: 1, city: 'Moose Jaw, SK', note: 'Opening our second location in the spring.', at: ago(1) },
      { id: 'r-coyote', business: 'Coyote Creek Cannabis', contact: 'Alex Moreau', email: 'alex@coyotecreek.ca', licence: 'CRSA-SK-22288', stores: 3, city: 'Saskatoon, SK', note: 'Three stores, currently buying from another distributor.', at: ago(2) },
    ],
    declined: [],
  };
}
function raLoad() {
  let s = null; try { s = JSON.parse(localStorage.getItem(RA_KEY) || 'null'); } catch (e) {}
  if (!s || !s.accounts) s = raSeed();
  let fresh = []; try { fresh = JSON.parse(localStorage.getItem(RA_REQ_KEY) || '[]'); } catch (e) {}
  fresh.forEach(r => { if (!s.requests.some(x => x.id === r.id) && !s.declined.some(x => x.id === r.id) && !s.accounts.some(a => a.fromRequest === r.id)) s.requests.unshift(r); });
  return s;
}
function useAccounts() {
  const [s, setS] = React.useState(raLoad);
  const update = fn => setS(cur => { const next = fn(JSON.parse(JSON.stringify(cur))); try { localStorage.setItem(RA_KEY, JSON.stringify(next)); } catch (e) {} return next; });
  return [s, update];
}

function RaCredit({ used, limit }) {
  const pct = Math.min(100, Math.round(used / limit * 100)), over = used > limit;
  return <div style={{ minWidth: 0 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: over ? '#A3322A' : mMuted, fontVariantNumeric: 'tabular-nums', marginBottom: 4 }}><span>{money(used)}</span><span>{money(limit)}</span></div>
    <div style={{ height: 5, borderRadius: 3, background: mSoft, overflow: 'hidden' }}><div style={{ width: pct + '%', height: '100%', background: over ? '#C0473C' : pct > 80 ? 'var(--ochre)' : 'var(--forest)' }} /></div>
  </div>;
}

function AccountDrawer({ a, onClose, update, toast }) {
  const [inv, setInv] = React.useState({ name: '', email: '', role: 'buyer', stores: a.stores.map(s => s.id) });
  const [err, setErr] = React.useState('');
  React.useEffect(() => { const k = e => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const edit = fn => update(s => { fn(s.accounts.find(x => x.id === a.id)); return s; });
  const used = a.stores.reduce((t, s) => t + s.used, 0), limit = a.stores.reduce((t, s) => t + s.limit, 0);
  const invite = () => {
    if (!inv.name.trim()) return setErr('Enter a name');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inv.email.trim())) return setErr('Enter a valid email');
    if (!inv.stores.length) return setErr('Pick at least one store');
    edit(x => x.buyers.push({ id: 'b' + Date.now().toString(36), name: inv.name.trim(), email: inv.email.trim(), role: inv.role, stores: inv.stores, status: 'invited', last: '' }));
    setInv({ name: '', email: '', role: 'buyer', stores: a.stores.map(s => s.id) }); setErr(''); toast('Invite sent to ' + inv.email.trim());
  };
  const toggleStore = (b, sid) => edit(x => { const y = x.buyers.find(z => z.id === b.id); y.stores = y.stores.includes(sid) ? y.stores.filter(i => i !== sid) : [...y.stores, sid]; });
  return <React.Fragment>
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(13,33,27,.42)', zIndex: 50 }} />
    <aside role="dialog" aria-modal="true" aria-label={a.name} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: 760, maxWidth: '100vw', background: 'var(--white)', zIndex: 51, display: 'flex', flexDirection: 'column', boxShadow: '-18px 0 48px rgba(13,33,27,.16)' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid ' + mSoft, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}><span style={{ fontSize: 24, fontWeight: 300, color: mInk }}>{a.name}</span><MPill tone={a.status === 'active' ? 'live' : 'sale'}>{a.status === 'active' ? 'Active' : 'On credit hold'}</MPill></div>
          <div style={{ fontSize: 13.5, color: mMuted, marginTop: 4 }}>{a.stores.length} {a.stores.length === 1 ? 'store' : 'stores'} · customer since {new Date(a.since + 'T12:00:00').toLocaleDateString('en-CA', { month: 'short', year: 'numeric' })}</div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: mInk }}><Lu name="x" size={22} /></button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          <MField label="Pricing group" hint="Sets the prices this account sees"><select style={mInput} value={a.group} onChange={e => { const v = e.target.value; edit(x => { x.group = v; }); toast('Pricing group updated'); }}>{RA_GROUPS.map(g => <option key={g}>{g}</option>)}</select></MField>
          <MField label="Payment terms"><select style={mInput} value={a.terms} onChange={e => { const v = e.target.value; edit(x => { x.terms = v; }); toast('Terms updated'); }}>{RA_TERMS.map(t => <option key={t}>{t}</option>)}</select></MField>
          <MField label="Ordering" hint={a.status === 'active' ? 'Buyers can place orders' : 'Orders wait for release in D365'}><MSeg label="Ordering" value={a.status} onChange={v => { edit(x => { x.status = v; }); toast(v === 'active' ? 'Account active' : 'Account put on hold'); }} options={[['active', 'Active'], ['hold', 'On hold']]} /></MField>
        </div>

        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}><span style={{ fontSize: 16, fontWeight: 600, color: mInk }}>Stores</span><span style={{ fontSize: 12.5, color: mMuted }}>Credit used {money(used)} of {money(limit)}</span></div>
          <div className="bo-scroll" style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)' }}>
            <div className="ra-row" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr) 110px 150px 90px', gap: 12, padding: '9px 14px', ...mHeadRow, minWidth: 620 }}><span>Store</span><span>Licence</span><span>Credit limit</span><span>Used</span><span>Route</span></div>
            {a.stores.map(s => <div key={s.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr) 110px 150px 90px', gap: 12, padding: '11px 14px', alignItems: 'center', borderTop: '1px solid ' + mSoft, minWidth: 620 }}>
              <span><span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: mInk }}>{s.name}</span><span style={{ fontSize: 12, color: mMuted }}>{s.city}</span></span>
              <span style={{ fontSize: 13, color: 'var(--text-body)' }}>{s.licence}</span>
              <input type="number" min="0" step="500" value={s.limit} onChange={e => { const v = Math.max(0, Number(e.target.value) || 0); edit(x => { x.stores.find(y => y.id === s.id).limit = v; }); }} onBlur={() => toast('Credit limit saved')} style={{ ...mInput, height: 34, width: '100%' }} aria-label={'Credit limit for ' + s.name} />
              <RaCredit used={s.used} limit={s.limit || 1} />
              <span style={{ fontSize: 13, color: 'var(--text-body)' }}>{s.route}</span>
            </div>)}
          </div>
        </section>

        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}><span style={{ fontSize: 16, fontWeight: 600, color: mInk }}>Buyers and store access</span><span style={{ fontSize: 12.5, color: mMuted }}>{a.buyers.length} {a.buyers.length === 1 ? 'person' : 'people'}</span></div>
          <p style={{ margin: '0 0 10px', fontSize: 13, color: mMuted }}>Each buyer only sees and orders for the stores ticked here. On the portal, their store switcher lists just those stores.</p>
          <div className="bo-scroll" style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)' }}>
            {a.buyers.map((b, i) => <div key={b.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.3fr) 150px minmax(0,1.6fr) 34px', gap: 12, padding: '12px 14px', alignItems: 'center', borderTop: i ? '1px solid ' + mSoft : 'none', minWidth: 640 }}>
              <span style={{ minWidth: 0 }}><span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: mInk }}>{b.name}{b.status === 'invited' && <MPill tone="scheduled" style={{ height: 20, fontSize: 11 }}>Invited</MPill>}</span><span style={{ fontSize: 12, color: mMuted }}>{b.email}{b.last ? ' · last order ' + raDay(b.last) : ''}</span></span>
              <select style={{ ...mInput, height: 34 }} value={b.role} onChange={e => { const v = e.target.value; edit(x => { x.buyers.find(y => y.id === b.id).role = v; }); toast(b.name + ' is now ' + raRole(v).toLowerCase()); }} aria-label={'Role for ' + b.name}>{RA_ROLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {a.stores.map(s => { const on = b.stores.includes(s.id);
                  return <button key={s.id} type="button" aria-pressed={on} onClick={() => toggleStore(b, s.id)} style={{ height: 28, padding: '0 10px', borderRadius: 999, border: '1px solid ' + (on ? mInk : mLine), background: on ? mInk : 'var(--white)', color: on ? 'var(--ivory)' : mMuted, fontFamily: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}>{on && <Lu name="check" size={12} stroke={2.6} />}{s.name}</button>; })}
              </span>
              <button type="button" aria-label={'Remove ' + b.name} onClick={() => { edit(x => { x.buyers = x.buyers.filter(y => y.id !== b.id); }); toast(b.name + ' removed'); }} style={mIconBtn}><Lu name="trash" size={14} /></button>
            </div>)}
          </div>
          <div style={{ marginTop: 14, border: '1px dashed ' + mLine, borderRadius: 'var(--radius-md)', padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: mInk }}>Invite a buyer</span>
            <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 160px', gap: 10 }}>
              <input style={mInput} placeholder="Full name" value={inv.name} onChange={e => { setInv({ ...inv, name: e.target.value }); setErr(''); }} aria-label="Buyer name" />
              <input style={mInput} placeholder="name@store.ca" value={inv.email} onChange={e => { setInv({ ...inv, email: e.target.value }); setErr(''); }} aria-label="Buyer email" />
              <select style={mInput} value={inv.role} onChange={e => setInv({ ...inv, role: e.target.value })} aria-label="Buyer role">{RA_ROLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, color: mMuted }}>Can order for:</span>
              {a.stores.map(s => <label key={s.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: mInk, cursor: 'pointer' }}><MCheck checked={inv.stores.includes(s.id)} onChange={v => setInv({ ...inv, stores: v ? [...inv.stores, s.id] : inv.stores.filter(x => x !== s.id) })} label={'Can order for ' + s.name} />{s.name}</label>)}
              <span style={{ flex: 1 }} />
              {err && <span role="alert" style={{ fontSize: 13, color: '#A3322A' }}>{err}</span>}
              <MBtn kind="primary" onClick={invite}><Lu name="plus" size={14} stroke={2.2} />Send invite</MBtn>
            </div>
          </div>
        </section>
      </div>
    </aside>
  </React.Fragment>;
}

function RequestCard({ r, update, toast }) {
  const [setup, setSetup] = React.useState(false);
  const [cfg, setCfg] = React.useState({ group: 'Standard', terms: 'Net 30', limit: 10000 });
  const [sure, setSure] = React.useState(false);
  const approve = () => {
    update(s => {
      s.requests = s.requests.filter(x => x.id !== r.id);
      const stores = Array.from({ length: Math.max(1, Number(r.stores) || 1) }, (_, i) => ({ id: 's' + (i + 1), name: r.stores > 1 ? 'Store ' + (i + 1) : (r.city || '').split(',')[0] || 'Main store', city: r.city || '', licence: i === 0 ? r.licence : 'To confirm', limit: Number(cfg.limit) || 0, used: 0, route: 'To set' }));
      s.accounts.unshift({ id: 'a-' + r.id, fromRequest: r.id, name: r.business, group: cfg.group, terms: cfg.terms, status: 'active', since: new Date().toISOString().slice(0, 10), stores,
        buyers: [{ id: 'b1', name: r.contact, email: r.email, role: 'admin', stores: stores.map(x => x.id), status: 'invited', last: '' }] });
      return s;
    });
    toast(r.business + ' approved. Invite sent to ' + r.email);
  };
  const decline = () => { update(s => { s.requests = s.requests.filter(x => x.id !== r.id); s.declined.unshift({ ...r, declinedAt: new Date().toISOString().slice(0, 10) }); return s; }); toast(r.business + ' declined'); };
  return <div style={{ ...mCard, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}><span style={{ fontSize: 17, fontWeight: 600, color: mInk }}>{r.business}</span>{r.fromPortal && <MPill tone="live">From the sign-in page</MPill>}</div>
        <div style={{ fontSize: 13.5, color: mMuted, marginTop: 3 }}>{r.contact} · {r.email} · applied {raDay(r.at)}</div>
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        {!setup && <MBtn kind="primary" onClick={() => setSetup(true)}>Approve</MBtn>}
        {sure ? <MBtn kind="danger" onClick={decline}>Yes, decline</MBtn> : <MBtn onClick={() => setSure(true)}>Decline</MBtn>}
      </div>
    </div>
    <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, background: 'var(--ivory)', borderRadius: 'var(--radius-md)', padding: 14 }}>
      <div><div className="of-eyebrow" style={{ fontSize: 10.5 }}>Licence</div><div style={{ fontSize: 14, color: mInk, marginTop: 3 }}>{r.licence}</div></div>
      <div><div className="of-eyebrow" style={{ fontSize: 10.5 }}>Stores</div><div style={{ fontSize: 14, color: mInk, marginTop: 3 }}>{r.stores} · {r.city}</div></div>
      <div><div className="of-eyebrow" style={{ fontSize: 10.5 }}>Note</div><div style={{ fontSize: 14, color: mInk, marginTop: 3 }}>{r.note || '—'}</div></div>
    </div>
    {setup && <div style={{ border: '1px solid ' + mLine, borderRadius: 'var(--radius-md)', padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <span style={{ fontSize: 14, fontWeight: 600, color: mInk }}>Set up the account before approving</span>
      <div className="mc-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <MField label="Pricing group"><select style={mInput} value={cfg.group} onChange={e => setCfg({ ...cfg, group: e.target.value })}>{RA_GROUPS.map(g => <option key={g}>{g}</option>)}</select></MField>
        <MField label="Payment terms"><select style={mInput} value={cfg.terms} onChange={e => setCfg({ ...cfg, terms: e.target.value })}>{RA_TERMS.map(t => <option key={t}>{t}</option>)}</select></MField>
        <MField label="Credit limit per store"><input type="number" min="0" step="500" style={mInput} value={cfg.limit} onChange={e => setCfg({ ...cfg, limit: e.target.value })} /></MField>
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}><MBtn onClick={() => setSetup(false)}>Cancel</MBtn><MBtn kind="primary" onClick={approve}>Approve and send invite</MBtn></div>
    </div>}
  </div>;
}

function AccountsApp() {
  const [s, update] = useAccounts();
  const [tab, setTab] = React.useState(() => location.hash === '#requests' ? 'requests' : 'accounts');
  const [q, setQ] = React.useState('');
  const [open, setOpen] = React.useState(null);
  const [toast, toastEl] = useToast();
  const stores = s.accounts.reduce((t, a) => t + a.stores.length, 0), buyers = s.accounts.reduce((t, a) => t + a.buyers.length, 0), hold = s.accounts.filter(a => a.status === 'hold').length;
  const rows = s.accounts.filter(a => !q || (a.name + ' ' + a.group + ' ' + a.stores.map(x => x.city + ' ' + x.name).join(' ') + ' ' + a.buyers.map(b => b.name + ' ' + b.email).join(' ')).toLowerCase().includes(q.toLowerCase()));
  const openA = open && s.accounts.find(a => a.id === open);
  const COLS = 'minmax(0,1.5fr) 70px 70px minmax(0,1.1fr) 80px 180px 130px 20px';
  const stat = (l, n, sub, warn) => <div style={{ ...mCard, padding: '16px 18px' }}><div className="of-eyebrow" style={{ fontSize: 11, color: warn && n ? '#7A5314' : undefined }}>{l}</div><div style={{ fontSize: 30, fontWeight: 300, color: warn && n ? '#7A5314' : mInk, marginTop: 4 }}>{n}</div><div style={{ fontSize: 12.5, color: mMuted }}>{sub}</div></div>;
  return <React.Fragment>
    <MTopBar label="Retail accounts" note="Accounts, stores and buyer access" />
    <MHeader active="Retail accounts" />
    <main style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 32px 64px' }}>
      <MHead eyebrow="Back office" title="Retail accounts" sub="Every retailer you sell to: their stores, terms and credit, and which buyers can order for which stores. New retailers who apply from the sign-in page land in Requests."
        actions={<MSeg label="View" value={tab} onChange={v => { setTab(v); history.replaceState(null, '', v === 'requests' ? '#requests' : '#'); }} options={[['accounts', 'Accounts'], ['requests', 'Requests' + (s.requests.length ? ' (' + s.requests.length + ')' : '')]]} />} />
      {tab === 'accounts' ? <React.Fragment>
        <div className="bo-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 20 }}>
          {stat('Accounts', s.accounts.length, 'Retail companies')}
          {stat('Stores', stores, 'Licensed locations')}
          {stat('Buyers', buyers, 'People who can order')}
          {stat('On credit hold', hold, hold ? 'Orders wait for release' : 'None right now', true)}
        </div>
        <section style={mCard}>
          <div style={{ padding: 14, borderBottom: '1px solid ' + mSoft }}><input style={{ ...mInput, width: '100%' }} placeholder="Search accounts, stores, cities, buyers" value={q} onChange={e => setQ(e.target.value)} aria-label="Search accounts" /></div>
          <div className="bo-scroll">
            <div className="ra-row" style={{ display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '10px 18px', ...mHeadRow }}><span>Account</span><span>Stores</span><span>Buyers</span><span>Pricing group</span><span>Terms</span><span>Credit used</span><span>Status</span><span></span></div>
            {rows.map(a => { const used = a.stores.reduce((t, x) => t + x.used, 0), limit = a.stores.reduce((t, x) => t + x.limit, 0);
              return <button type="button" key={a.id} className="ra-row" onClick={() => setOpen(a.id)} style={{ all: 'unset', boxSizing: 'border-box', width: '100%', cursor: 'pointer', display: 'grid', gridTemplateColumns: COLS, gap: 12, padding: '13px 18px', alignItems: 'center', borderTop: '1px solid ' + mSoft }}>
                <span style={{ minWidth: 0 }}><span style={{ display: 'block', fontSize: 14.5, fontWeight: 600, color: mInk }}>{a.name}</span><span style={{ fontSize: 12, color: mMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{[...new Set(a.stores.map(x => x.city))].join(' · ')}</span></span>
                <span style={{ fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{a.stores.length}</span>
                <span style={{ fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{a.buyers.length}</span>
                <span style={{ fontSize: 13.5, color: 'var(--text-body)' }}>{a.group}</span>
                <span style={{ fontSize: 13.5, color: 'var(--text-body)' }}>{a.terms}</span>
                <RaCredit used={used} limit={limit || 1} />
                <span>{a.status === 'active' ? <MPill tone="live">Active</MPill> : <MPill tone="sale">On credit hold</MPill>}</span>
                <span style={{ color: mMuted }}><Lu name="chevRight" size={16} /></span>
              </button>; })}
            {!rows.length && <div style={{ padding: 22, fontSize: 14, color: mMuted }}>No accounts match.</div>}
          </div>
        </section>
      </React.Fragment>
      : <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {s.requests.length ? s.requests.map(r => <RequestCard key={r.id} r={r} update={update} toast={toast} />)
          : <div style={{ ...mCard, padding: 28, textAlign: 'center', color: mMuted, fontSize: 14.5 }}>No requests waiting. New retailers apply from the sign-in page.</div>}
        {s.declined.length > 0 && <div style={{ fontSize: 13, color: mMuted, marginTop: 6 }}>Declined: {s.declined.map(d => d.business).join(', ')}</div>}
      </div>}
      <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', fontSize: 12.5, color: mMuted }}>
        <span>Prototype: accounts are sample data saved in this browser.</span>
        <MBtn kind="ghost" style={{ height: 30, fontSize: 12.5 }} onClick={() => { try { localStorage.removeItem(RA_KEY); localStorage.removeItem(RA_REQ_KEY); } catch (e) {} location.reload(); }}>Reset sample data</MBtn>
      </div>
    </main>
    {openA && <AccountDrawer a={openA} onClose={() => setOpen(null)} update={update} toast={toast} />}
    {toastEl}
  </React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<AccountsApp />);
