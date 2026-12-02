// Product detail extras — descriptions, specs, UPCs per format
const GRAMS = { '3.5 g':3.5, '5 g':5, '7 g':7, '14 g':14, '28 g':28 };
const PD_EXTRA = {
  f1:{ desc:'Sativa-forward flower grown under long prairie days outside Rosthern. Bright citrus and pine on the nose, dense mid-size buds, hand-trimmed and slow-cured for two weeks. A dependable daytime shelf staple that customers come back for.',
    lineage:'Haze × Northern Lights #5', province:'Saskatchewan', region:'Rosthern', method:'Greenhouse', medium:'Living soil', drying:'Hang dry', trim:'Hand trimmed', harvest:'Aug 28, 2026', packaged:'Sep 14, 2026' },
  f2:{ desc:'A classic indica cut, grown the same way every run. Earthy and sweet with a soft hash finish — consistent harvest to harvest, which is why it anchors the value end of so many menus.',
    lineage:'Afghani × Thai', province:'Manitoba', region:'Morden', method:'Indoor', medium:'Coco', drying:'Rack dry', trim:'Machine trimmed', harvest:'Aug 12, 2026', packaged:'Sep 2, 2026' },
};
const PD_DEFAULT = { lineage:'Proprietary cross', province:'Saskatchewan', region:'—', method:'Indoor', medium:'Coco', drying:'Hang dry', trim:'Hand trimmed', harvest:'Aug 2026', packaged:'Sep 2026' };
function pdUpc(p, vi) {
  const n = String(parseInt(p.id.slice(1), 10)).padStart(3, '0');
  const body = '62830' + '1' + n + String(vi + 1).padStart(2, '0');
  let s = 0; for (let i = 0; i < 11; i++) s += Number(body[i]) * (i % 2 === 0 ? 3 : 1);
  return body + ((10 - (s % 10)) % 10);
}
function pdInfo(p) {
  const x = { ...PD_DEFAULT, ...(PD_EXTRA[p.id] || {}) };
  if (!x.desc) x.desc = `${p.type} flower from ${p.producer}, grown in ${x.province}. ${p.terp} lead the terpene profile. Hand-selected lots, packed to order.`;
  return x;
}
Object.assign(window, { GRAMS, pdUpc, pdInfo });
