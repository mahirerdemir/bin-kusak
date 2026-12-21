// Bin Kuşak derleme: src/ içindeki parçaları birleştirip dist/ klasörüne oyunu çıkarır. Çalıştır: node build.mjs
import{readFileSync as r,writeFileSync as w,mkdirSync,copyFileSync}from'fs';
const S=f=>r('src/'+f,'utf8'),J=(o,L)=>w('dist/'+o,L.map(S).join('\n'));
mkdirSync('dist',{recursive:true});
J('model.js',['m1.js','worldgen.js','names.js','m2.js']);
J('events.js',['shocks.js','qs.js']);
J('ui.js',['u1.js','p_draw.js','u2.js','p_chart.js','u3.js','u5.js','p_inp.js','u4.js']);
for(const f of['data.js','map.js'])copyFileSync('src/'+f,'dist/'+f);
// Tarayıcı önbelleği eski kodu tutmasın: her derlemede betiklere sürüm eklenir.
const v=Date.now().toString(36);
let hs='';try{hs=(await import('child_process')).execSync('git rev-parse --short HEAD',{stdio:['ignore','pipe','ignore']}).toString().trim()}catch(e){}
const sur='sürüm '+new Intl.DateTimeFormat('tr-TR',{timeZone:'Europe/Istanbul',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date()).replace(',','')+(hs?' · '+hs:'');
w('dist/index.html',r('src/index.html','utf8').replace(/<script src="([a-z]+\.js)"><\/script>/g,(m,f)=>`<script src="${f}?v=${v}"></script>`).replace('__SURUM__',sur).replace('<head>','<head><meta http-equiv="Cache-Control" content="no-cache">'));
console.log('dist/ hazır: index.html dosyasını tarayıcıda açın');
