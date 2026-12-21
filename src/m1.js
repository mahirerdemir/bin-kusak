// Bin Kuşak: simülasyon. Ekranla ilgisi yoktur, Node'da da çalışır.
// Temel fikir: her göstergenin bir GİDİŞATI (hedef düzeyi) vardır. Kanunlar, çağ ve komşular gidişatı belirler,
// gösterge her tur aradaki farkın üçte birini kapatır. Ekrandaki öngörüler de aynı target() işlevinden gelir.
const cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),low=t=>t.toLocaleLowerCase('tr'),
/* -ler/-lar ile biten halk adlarına iyelik eki: Tirmişlerin, Varnaların */gen=n=>n+(/[eiöü][^aeıioöuü]*$/.test(n)?'in':'ın'),
/* oranı ek gerektirmeyen biçimde söyler: her 7 kişiden biri */birde=v=>v>=.4?'nüfusun neredeyse yarısı':'yaklaşık her '+Math.max(2,Math.round(1/v))+' kişiden biri';
function rnd(s){s.seed=(s.seed*1664525+1013904223)>>>0;return s.seed/4294967296}
const LAW={};for(const[slot,id,n,a,b,fx,d,next,idea]of LAWS)LAW[id]={slot,id,n,a,b,fx,d,next,idea};
const IDEA={};for(const[id,n,a,pro,con,w,x,who]of IDEAS)IDEA[id]={id,n,a,pro:pro.split(' '),con:con.split(' '),w,x,who};
const lname=(id,era)=>{const p=LAW[id].n.split('|');return p[era>0&&p[1]?1:0]};
function fx(s,str){const out=[];let t=str;const m=t.match(/(\w+)([<>])(\d+)\?([^:]+):(.+)$/);
 if(m){t=t.slice(0,m.index);const v=m[1]=='hp'?(HEALTH.some(h=>lawOn(s,h))?10:0):s[m[1]];t+=' '+((m[2]=='>'?v>+m[3]:v<+m[3])?m[4]:m[5])}
 for(const w of t.split(' ').filter(Boolean)){if(w.startsWith('L:')){out.push(['L','+',w.slice(2)]);continue}const i=w.match(/^i:(\w+)\+([\d.]+)$/);if(i){out.push(['i:'+i[1],'+',+i[2]]);continue}
  const k=w.match(/^([A-Za-z]+)([+\-*])([\d.]+)$/);if(!k)throw Error('etki: '+w);out.push([k[1],k[2],k[2]=='-'?-k[3]:+k[3]])}return out}
// Seçeneğin getirdiği kanun: çağa uyan ilki
function lawFrom(s,v){const L=v=='TARIM'?[s.yer=='orman'?'kok':'tahil']:v.split(',');return L.find(id=>LAW[id].a<=s.era&&LAW[id].b>=s.era&&s.laws[LAW[id].slot]!=id&&!lag(s,id))}
