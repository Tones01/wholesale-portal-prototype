const fs=require('fs'),path=require('path'),{minify}=require('terser');
const DS='_ds/open-fields-design-system-f6165368-eed9-4c57-a6fb-12c25eaeb9e4';const ROOT=path.join(__dirname,'..'),D=path.join(ROOT,'.build'),O=path.join(ROOT,'site');
fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O,{recursive:true});
const MAP={'Wholesale Landing v2.html':'index.html','Portal Login.html':'login.html','Flower Category.html':'flower.html','Product Detail.html':'product.html','Account.html':'account.html','Order Queue.html':'orders.html','Product Catalog.html':'catalogue.html','Merchandising.html':'merchandising.html','Retail Accounts.html':'accounts.html'};
const fix=s=>{for(const [a,b] of Object.entries(MAP)){const u=b==='index.html'?'/':'/'+b.replace('.html','');
  s=s.split(encodeURI(a)).join(u).split(a+'#').join(u+'#').split(a+'?').join(u+'?').split("'"+a+"'").join("'"+u+"'").split('"'+a+'"').join('"'+u+'"');}return s;};
(async()=>{
  const files=[];
  const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const p=path.join(d,e.name);e.isDirectory()?walk(p):files.push(path.relative(D,p))});walk(D);
  for(const f of files){
    if(f==='index.html'||f.startsWith('vendor/'))continue;
    if(/\.(avif|jpg|jpeg|png|webp|woff2?)$/.test(f)){fs.mkdirSync(path.dirname(path.join(O,f)),{recursive:true});fs.copyFileSync(path.join(D,f),path.join(O,f));continue;}
    let s=fs.readFileSync(path.join(D,f),'utf8'), out=(MAP[f]||f).replace(DS,'ds');
    s=s.split(DS).join('ds');
    if(f.endsWith('.js')){ s=fix(s); s=(await minify(s,{compress:{passes:2},mangle:{toplevel:false},format:{comments:false}})).code; }
    if(f.endsWith('.html')){
      s=fix(s);
      s=s.replace('<script src="vendor/react.production.min.js"></script>','<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js" crossorigin="anonymous"></script>');
      s=s.replace('<script src="vendor/react-dom.production.min.js"></script>','<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js" crossorigin="anonymous"></script>');
      s=s.replace(/<script>([\s\S]*?)<\/script>/g,(m,c)=>m); // keep inline
      const inl=[];s=await (async()=>{let r=s;for(const m of [...s.matchAll(/<script>([\s\S]*?)<\/script>/g)]){const c=(await minify(m[1],{format:{comments:false}})).code;r=r.replace(m[0],'<script>'+c+'</script>')}return r})();
      s=s.replace(/src="(?!https?:|\/)([^"]+\.js)"/g,'src="/$1"').replace(/href="(?!https?:|\/|#)([^"]+\.css)"/g,'href="/$1"');
      s=s.replace(/\n\s*\n/g,'\n');
    }
    if(f.endsWith('.css')) s=s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ');
    fs.mkdirSync(path.dirname(path.join(O,out)),{recursive:true});fs.writeFileSync(path.join(O,out),s);
  }

  let tot=0;const all=[];const w2=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const p=path.join(d,e.name);if(e.isDirectory())w2(p);else{const z=fs.statSync(p).size;tot+=z;all.push([z,path.relative(O,p)])}});w2(O);
  all.sort((a,b)=>b[0]-a[0]).forEach(([z,p])=>console.log(String(z).padStart(7),p));console.log('TOTAL',tot);
  fs.writeFileSync(O+'/tweaks-panel.js',fs.readFileSync(path.join(__dirname,'tweaks-stub.js'),'utf8'));
})();
