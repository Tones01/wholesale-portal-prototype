const fs=require('fs'),path=require('path'),babel=require('@babel/core');
const ROOT=path.join(__dirname,'..'),SRC=path.join(ROOT,'source'),OUT=path.join(ROOT,'.build');
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT+'/vendor',{recursive:true});
const tx=code=>babel.transformSync(code,{presets:[['@babel/preset-react',{runtime:'classic'}]],plugins:['@babel/plugin-transform-block-scoping'],babelrc:false,configFile:false,compact:false}).code;
fs.cpSync(SRC+'/_ds',OUT+'/_ds',{recursive:true});fs.cpSync(SRC+'/assets',OUT+'/assets',{recursive:true});
for(const f of ['proto-nav.js','demo-bar.js','responsive.css']) fs.copyFileSync(SRC+'/'+f,OUT+'/'+f);
fs.copyFileSync(path.join(ROOT,'node_modules/react/umd/react.production.min.js'),OUT+'/vendor/react.production.min.js');
fs.copyFileSync(path.join(ROOT,'node_modules/react-dom/umd/react-dom.production.min.js'),OUT+'/vendor/react-dom.production.min.js');
const jsx=fs.readdirSync(SRC).filter(f=>f.endsWith('.jsx'));
for(const f of jsx) fs.writeFileSync(OUT+'/'+f.replace(/\.jsx$/,'.js'),tx(fs.readFileSync(SRC+'/'+f,'utf8')));
const pages=fs.readdirSync(SRC).filter(f=>f.endsWith('.html')&&f!=='index.html');
for(const p of pages){
  let h=fs.readFileSync(SRC+'/'+p,'utf8');
  if(p==='resume.html'){fs.writeFileSync(OUT+'/'+p,h);continue;} // plain page: no demo bar, age gate or prototype nav
  h=h.replace(/<script src="https:\/\/unpkg\.com\/react@[^"]*"[^>]*><\/script>/,'<script src="vendor/react.production.min.js"></script>');
  h=h.replace(/<script src="https:\/\/unpkg\.com\/react-dom@[^"]*"[^>]*><\/script>/,'<script src="vendor/react-dom.production.min.js"></script>');
  h=h.replace(/\s*<script src="https:\/\/unpkg\.com\/@babel[^"]*"[^>]*><\/script>/,'');
  h=h.replace(/<script type="text\/babel" src="([^"]+)\.jsx"><\/script>/g,'<script src="$1.js"></script>');
  h=h.replace(/<script type="text\/babel">([\s\S]*?)<\/script>/g,(m,c)=>'<script>'+tx(c)+'</script>');
  if(/unpkg|text\/babel/.test(h)) throw new Error('leftover in '+p);
  h=h.replace(/\s*<script src="image-slot.js"><\/script>/,'');
  h=h.replace('</head>','<link rel="stylesheet" href="responsive.css">\n</head>');
  h=h.replace('</head>','<script>document.addEventListener("error",function(e){if(e.target&&e.target.tagName==="IMG")e.target.style.visibility="hidden"},true)</script>\n</head>');
  h=h.replace('<body>','<body>\n<script src="demo-bar.js"></script>');
  h=h.replace('</body>','<script src="proto-nav.js"></script>\n</body>');
  fs.writeFileSync(OUT+'/'+p,h);
}
fs.copyFileSync(OUT+'/Wholesale Landing v2.html',OUT+'/index.html');
console.log('built',pages.length,'pages,',jsx.length,'scripts');
// Drop compiled scripts that no page loads, so unused source never gets published.
const pagesHtml=fs.readdirSync(OUT).filter(f=>f.endsWith('.html')).map(f=>fs.readFileSync(path.join(OUT,f),'utf8')).join('\n');
fs.readdirSync(OUT).filter(f=>f.endsWith('.js')).forEach(f=>{ if(!pagesHtml.includes('src="'+f+'"')) fs.unlinkSync(path.join(OUT,f)); });
