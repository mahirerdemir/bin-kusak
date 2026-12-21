// İSİMLER: anlatım katmanı. Modelin rnd(s) dizisine dokunmaz; her isim oyunun ilk tohumundan (seed0) karma ile türetilir.
// Böylece aynı dünya hep aynı isimleri verir ve tarihsel ayar (hind.cjs) değişmez.
// Sylvester: hikâyenin duygusunu oyuncu ekler; isimler ve tanıdık roller bunu kolaylaştırır (docs/OYNANIS.md).
function h32(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function hr(t){let x=h32(t)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
// Her halkın kendi ses düzeni: ünsüz, ünlü ve hece sonu kümesi tohumdan seçilir
const PH_C='k t s m n r l v d b g h y z ş ç p f'.split(' '),PH_V='a e i o u ı'.split(' '),PH_E='n r l s m k t y z'.split(' ');
function lang(s,who){s._ph=s._ph||{};if(s._ph[who])return s._ph[who];const r=hr((s.seed0??s.seed??1)+'|dil|'+who),pick=(A,n)=>{const B=[...A];for(let i=B.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[B[i],B[j]]=[B[j],B[i]]}return B.slice(0,n)};
 return s._ph[who]={c:pick(PH_C,7+Math.floor(r()*4)),v:pick(PH_V,3+Math.floor(r()*2)),e:pick(PH_E,3+Math.floor(r()*3)),z:2+Math.floor(r()*2)}}
function word(s,who,key){const L=lang(s,who),r=hr((s.seed0??s.seed??1)+'|'+who+'|'+key),q=A=>A[Math.floor(r()*A.length)];let n=Math.max(2,L.z-(r()<.35?1:0)),w='';
 for(let i=0;i<n;i++){w+=(i==0&&r()<.15?'':q(L.c))+q(L.v);if(r()<(i==n-1?.45:.18))w+=q(L.e)}w=w.replace(/([^aeıioöuü])\1+/g,'$1');return w.charAt(0).toLocaleUpperCase('tr')+w.slice(1)}
const ROMA=['','','II','III','IV','V','VI','VII','VIII','IX','X'];
// Yönetim biçimine göre unvan ve kuşak süresi (yıl). Seçilen yönetimlerde önder kısa sürede değişir.
const UNVAN={meclis:['Yaşlılar sözcüsü',30],beceri:['Önder',20],soy:['Şef',26],rahip:['Rahip-kral',26],kral:['Kral',26],yurttas:['Meclis başkanı',4],imparator:['İmparator',24],sura:['Şûra başkanı',20],mutlak:['Kral',26],anayasa:['Cumhurbaşkanı',8],parti:['Parti lideri',14],demok:['Başbakan',6],uzman:['Kurul başkanı',8],algoritma:['Denetim kurulu başkanı',8]};
const FREEK=/^(yurttas|anayasa|demok|uzman|algoritma)$/;
// Hanedan ya da rejim kaydı: {n ad, from başlangıç yılı, k yönetim türü, i sıra}
function newDyn(s,y){const k=s.laws?.yon||'meclis',i=(s.dyns||[]).length+(s.dyn?1:0);return{n:word(s,'me','hn'+i),from:y,k,i}}
function dynSwap(s,y){if(!s.dyn){s.dyn=newDyn(s,s.ruler??y)}s.dyns=[...(s.dyns||[]),{...s.dyn,to:y,k:s.laws?.yon||s.dyn.k}].slice(-40);s.dyn=newDyn(s,y);return s.dyns[s.dyns.length-1]}
function dynOf(s){if(!s.dyn&&s.era>1)s.dyn=newDyn(s,s.ruler??YEARS[s.eraAt?.[2]??s.t]??YEARS[s.t]);return s.dyn}
const dynLabel=(s,d,k=d===s.dyn?s.laws?.yon:d.k)=>FREEK.test(k)?((k=='algoritma'?'Ağ yönetimi ':'')+'“'+d.n+'” dönemi'):k=='parti'?'“'+d.n+'” rejimi':/^(meclis|beceri)$/.test(k)?d.n+' soyunun önderliği':d.n+' hanedanı';
// Yılın yöneticisi: hanedanda kuşaklar, seçilmiş yönetimde dönemler. Aynı ad tekrar gelirse sıra numarası alır (II, III).
function rulerAt(s,y=YEARS[s.t]){const k=s.laws?.yon||'meclis',[un,gen]=UNVAN[k]||['Önder',25];if(s.era<2){const g=Math.floor((y-YEARS[0])/gen);return{un,n:word(s,'me','yl'+g)}}
 const d=dynOf(s);if(!d)return{un,n:''};const g=Math.max(0,Math.floor((y-d.from)/gen)),free=FREEK.test(k);if(free)return{un,n:word(s,'me','sc'+d.i+'_'+g)};
 const pool=[0,1,2,3].map(j=>word(s,'me','hk'+d.i+'_'+j)),seq=Array.from({length:g+1},(_,j)=>pool[Math.floor(hr(d.n+'|'+j)()*pool.length)]),n=seq[g],c=seq.filter(x=>x==n).length;return{un,n:n+(c>1?' '+(ROMA[c]||c):'')}}
const rulerTxt=(s,y)=>{const r=rulerAt(s,y);return r.n?r.un+' '+r.n:r.un};
// Grupların önde gelen kişisi, yaklaşık otuz yılda bir değişir
const lead=(s,g,y=YEARS[s.t])=>word(s,'me','gr'+g+'_'+Math.floor((y+80000)/30));
// Komşu hükümdarı, kendi dilinden
const nRuler=(s,i,y=YEARS[s.t])=>word(s,'n'+i,'r'+Math.floor((y+80000)/26));
// Sayıya gelen ek: okunuştaki son kelimeye göre ünlü uyumu ve sertleşme (275'ten, 90'da, 1500'de)
function sonKelime(n){n=Math.abs(Math.round(n));if(n==0)return'sıfır';const B=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],O=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
 if(n%10)return B[n%10];if(n%100)return O[(n%100)/10];if(n%1000)return'yüz';if(n%1e6)return'bin';return'milyon'}
function ek(n,tur){const w=sonKelime(n),v=[...w].reverse().find(c=>'aeıioöuü'.includes(c)),a='aıou'.includes(v),sert='çfhkpsşt'.includes(w.slice(-1)),d=sert?'t':'d';return'’'+d+(a?'a':'e')+(tur=='den'?'n':'')}
const yil=y=>y<0?'MÖ '+(-y).toLocaleString('tr'):String(y),yilEk=(y,t)=>yil(y)+ek(y,t);
