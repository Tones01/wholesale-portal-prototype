// Flower category — sample catalogue (CAD, per-unit wholesale)
const V = (size, cs, reg, your, stock) => ({ size, cs, reg, your: your == null ? '' : your, stock });
const FLOWER_SEED = [
  { id:'f13', sku:'OF-FL-1430', name:'Liquid Imagination', producer:'Coulee Craft', type:'Sativa', thc:'24–27%', cbd:'<1%', terp:'Terpinolene · Myrcene', tags:['New','Craft'],
    variants:[V('7 g',20,30.00,27.00,36), V('28 g',8,96.00,null,14)] },
  { id:'f1', sku:'OF-FL-1042', name:'Prairie Haze', producer:'North 40 Farms', type:'Sativa', thc:'22–26%', cbd:'<1%', terp:'Limonene · Pinene', tags:['Local','Craft'],
    variants:[V('3.5 g',24,16.00,14.40,38), V('7 g',20,29.00,26.10,22), V('28 g',8,98.00,null,9)] },
  { id:'f2', sku:'OF-FL-1180', name:'Northern Lights', producer:'Riverbend Farms', type:'Indica', thc:'19–23%', cbd:'<1%', terp:'Myrcene · Caryophyllene', tags:['Local'],
    variants:[V('3.5 g',24,13.50,null,64), V('7 g',20,15.00,null,51), V('28 g',8,84.00,null,14)] },
  { id:'f3', sku:'OF-FL-1211', name:'Dusk OG', producer:'North 40 Farms', type:'Hybrid', thc:'24–28%', cbd:'<1%', terp:'Caryophyllene · Limonene', tags:['New','Local'],
    variants:[V('3.5 g',24,17.00,null,40), V('5 g',20,23.50,null,30), V('7 g',20,31.00,null,26)] },
  { id:'f4', sku:'OF-FL-1305', name:'Coulee Cookies', producer:'Coulee Craft', type:'Hybrid', thc:'25–29%', cbd:'<1%', terp:'Caryophyllene · Linalool', tags:['Craft','Limited'],
    variants:[V('3.5 g',24,18.50,16.65,6), V('7 g',20,34.00,null,4)] },
  { id:'f5', sku:'OF-FL-1322', name:'Qu’Appelle Kush', producer:'Great Plains', type:'Indica', thc:'20–24%', cbd:'<1%', terp:'Myrcene · Humulene', tags:[],
    variants:[V('3.5 g',24,12.00,null,80), V('14 g',12,42.00,null,30), V('28 g',8,76.00,68.40,18)] },
  { id:'f6', sku:'OF-FL-1340', name:'Wheat King', producer:'Great Plains', type:'Sativa', thc:'18–21%', cbd:'<1%', terp:'Terpinolene · Ocimene', tags:['Value'],
    variants:[V('7 g',20,22.00,null,44), V('28 g',8,69.00,null,20)] },
  { id:'f7', sku:'OF-FL-1356', name:'Aspen Parkland', producer:'Riverbend Farms', type:'Hybrid', thc:'21–25%', cbd:'<1%', terp:'Limonene · Linalool', tags:['New'],
    variants:[V('3.5 g',24,15.50,null,52), V('7 g',20,28.50,null,31)] },
  { id:'f8', sku:'OF-FL-1371', name:'Balanced Meadow 1:1', producer:'Borealis', type:'Hybrid', thc:'8–10%', cbd:'8–10%', terp:'Myrcene · Bisabolol', tags:['CBD'],
    variants:[V('3.5 g',24,14.00,null,27)] },
  { id:'f9', sku:'OF-FL-1388', name:'Lake Diefenbaker', producer:'Coulee Craft', type:'Sativa', thc:'23–27%', cbd:'<1%', terp:'Terpinolene · Pinene', tags:['Craft','Local'],
    variants:[V('3.5 g',24,17.50,15.75,12), V('7 g',20,32.00,28.80,8)] },
  { id:'f10', sku:'OF-FL-1394', name:'Pembina Purple', producer:'North 40 Farms', type:'Indica', thc:'22–25%', cbd:'<1%', terp:'Myrcene · Linalool', tags:['Local'],
    variants:[V('3.5 g',24,16.00,null,33), V('7 g',20,29.50,null,19), V('28 g',8,99.00,null,5)] },
  { id:'f11', sku:'OF-FL-1402', name:'Smalls — Blend', producer:'Great Plains', type:'Hybrid', thc:'17–22%', cbd:'<1%', terp:'Varies by lot', tags:['Value'],
    variants:[V('7 g',20,19.00,null,70), V('28 g',8,58.00,null,36)] },
  { id:'f12', sku:'OF-FL-1415', name:'Grasslands Gelato', producer:'Coulee Craft', type:'Hybrid', thc:'26–30%', cbd:'<1%', terp:'Caryophyllene · Limonene', tags:['New','Craft','Limited'],
    variants:[V('3.5 g',24,19.50,null,3)] },
];
const FL_TYPES = ['Indica','Sativa','Hybrid'];
const FL_SIZES = ['3.5 g','5 g','7 g','14 g','28 g'];
const FL_TAGS = ['New','Local','Craft','Limited','Value','CBD'];
const FL_PRODUCERS = [...new Set(FLOWER_SEED.map(p => p.producer))];
const FL_CATS = ['Flower','Pre-rolls','Vapes','Concentrates','Edibles','Beverages','Wellness'];
const TAG_TONE = { New:'dusty', Local:'forest', Craft:'sage', Limited:'ochre', Value:'neutral', CBD:'dusty' };
const TYPE_TONE = { Indica:'dusty', Sativa:'ochre', Hybrid:'sage' };
const flMoney = n => { const v = Number(n); return (n === '' || isNaN(v)) ? '—' : '$' + v.toLocaleString('en-CA', { minimumFractionDigits:2, maximumFractionDigits:2 }); };
Object.assign(window, { FLOWER_SEED, FL_TYPES, FL_SIZES, FL_TAGS, FL_PRODUCERS, FL_CATS, TAG_TONE, TYPE_TONE, flMoney });
