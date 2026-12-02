// Account hub — sample data (CAD). Today = Nov 24, 2026. Net 30 terms, per-store accounts.
const AC_TODAY = new Date(2026, 10, 24);
const acD = s => new Date(s + 'T00:00:00');
const acAdd = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const acFmt = d => d.toLocaleDateString('en-CA', { month:'short', day:'numeric' });
const acFmtY = d => d.toLocaleDateString('en-CA', { month:'short', day:'numeric', year:'numeric' });
const acDay = d => d.toLocaleDateString('en-CA', { weekday:'short', month:'short', day:'numeric' });
const acDays = d => Math.round((d - AC_TODAY) / 86400000);
const AC_TERMS = 30;
const AC_LIMIT = { s1:25000, s2:20000, s3:20000 };
const AC_INVOICES = [
  ['INV-26-1290', 's1', '2026-11-13', 5960.00, 0, 'OF-58102'],
  ['INV-26-1251', 's1', '2026-10-30', 7305.75, 0, 'OF-57988'],
  ['INV-26-1214', 's1', '2026-10-02', 4812.00, 4812.00, 'OF-57731'],
  ['INV-26-1188', 's1', '2026-09-18', 6420.50, 6420.50, 'OF-57604'],
  ['INV-26-1277', 's2', '2026-11-06', 3640.00, 0, 'OF-58051'],
  ['INV-26-1233', 's2', '2026-10-14', 4215.40, 2000.00, 'OF-57840'],
  ['INV-26-1196', 's2', '2026-09-22', 3980.00, 3980.00, 'OF-57650'],
  ['INV-26-1302', 's3', '2026-11-19', 2890.00, 0, 'OF-58166'],
  ['INV-26-1268', 's3', '2026-11-03', 6025.60, 0, 'OF-58017'],
  ['INV-26-1240', 's3', '2026-10-17', 4480.25, 4480.25, 'OF-57872'],
  ['INV-26-1201', 's3', '2026-09-25', 5110.00, 5110.00, 'OF-57688'],
].map(([id, store, issued, amount, paid, order]) => {
  const iss = acD(issued), due = acAdd(iss, AC_TERMS), bal = Math.round((amount - paid) * 100) / 100;
  const status = bal === 0 ? 'Paid' : due < AC_TODAY ? 'Overdue' : paid > 0 ? 'Partially paid' : 'Due';
  return { id, store, issued:iss, due, amount, paid, bal, status, order };
}).sort((a, b) => b.issued - a.issued);
const AC_STATUS_TONE = { Paid:'sage', Due:'dusty', 'Partially paid':'neutral', Overdue:'ochre' };

const AC_NOTICES = [
  { id:'n1', type:'Recall', date:'2026-11-21', unread:true, stores:['s1'], title:'Voluntary recall: Prairie Haze 3.5 g, lot PH-0826',
    body:'Pull lot PH-0826 from sale and hold it in back stock. Your rep will collect it with your next delivery, and a credit is applied to your account on pickup.' },
  { id:'n2', type:'Account', date:'2026-11-14', unread:true, stores:['s2'], title:'INV-26-1233 is past due',
    body:'A balance of $2,215.40 was due Nov 13. Pay by EFT or cheque referencing the invoice number, or talk to your rep about a payment plan.' },
  { id:'n3', type:'Schedule', date:'2026-11-18', unread:true, stores:null, title:'Holiday delivery schedule',
    body:'No deliveries Dec 25–26 or Jan 1. Orders for the week of Dec 22 must be placed by Thursday, Dec 18 at 3 pm.' },
  { id:'n4', type:'Regulatory', date:'2026-11-05', unread:false, stores:null, title:'Excise duty adjustment on Jan 1',
    body:'Updated provincial excise amounts take effect Jan 1. Case prices in the portal update automatically, and invoices itemize the change.' },
  { id:'n5', type:'Schedule', date:'2026-10-28', unread:false, stores:null, title:'Order cut-off moves to Tuesday, 3 pm',
    body:'Starting Nov 2, orders placed by Tuesday at 3 pm deliver that Thursday.' },
].map(n => ({ ...n, date:acD(n.date) }));
const AC_NOTICE_TONE = { Recall:'ochre', Account:'dusty', Schedule:'forest', Regulatory:'sage' };

const AC_STEPS = ['Confirmed', 'Picked', 'On truck', 'Delivered'];
const AC_DELIVERIES = [
  { id:'OF-58214', store:'s1', date:'2026-11-26', step:2, cases:18, total:4120.00 },
  { id:'OF-58230', store:'s3', date:'2026-11-26', step:1, cases:12, total:2964.50 },
  { id:'OF-58241', store:'s2', date:'2026-12-01', step:0, cases:9, total:2188.00 },
  { id:'OF-58255', store:'s1', date:'2026-12-03', step:0, cases:14, total:3402.75 },
].map(d => ({ ...d, date:acD(d.date) }));

const AC_FAVS = ['f13', 'f2', 'f4', 'f9', 'f12'];
const AC_LAUNCHES = [
  { id:'l1', name:'Midnight Coulee', producer:'Coulee Craft', type:'Indica', sizes:'3.5 g, 7 g', date:'2026-12-08' },
  { id:'l2', name:'Harvest Moon', producer:'North 40 Farms', type:'Hybrid', sizes:'7 g, 28 g', date:'2026-12-15' },
  { id:'l3', name:'Riverbend Gold', producer:'Riverbend Farms', type:'Sativa', sizes:'3.5 g', date:'2027-01-06' },
].map(l => ({ ...l, date:acD(l.date) }));
const AC_RESTOCKS = [
  { id:'f4', size:'7 g', date:'2026-12-02' },
  { id:'f10', size:'28 g', date:'2026-12-04' },
  { id:'f12', size:'3.5 g', date:'2026-12-09' },
].map(r => ({ ...r, date:acD(r.date) }));

Object.assign(window, { AC_TODAY, acFmt, acFmtY, acDay, acDays, AC_TERMS, AC_LIMIT, AC_INVOICES, AC_STATUS_TONE, AC_NOTICES, AC_NOTICE_TONE, AC_STEPS, AC_DELIVERIES, AC_FAVS, AC_LAUNCHES, AC_RESTOCKS });
