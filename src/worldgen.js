// --- Dünya: bölgelere ayrılmış altıgen kara parçası
const GC=36,GR=34,HW=62,HH=37;
const TER={yamac:{n:'Yamaç',k:1},ova:{n:'Nehir ovası',k:1.45},kiyi:{n:'Kıyı',k:1.15},orman:{n:'Yağmurlu yayla',k:.9},bozkir:{n:'Bozkır',k:.6},dag:{n:'Dağlık',k:.4},col:{n:'Çöl',k:.3}};
const PLACE=['Karasu','Taşova','Sazlık','Akyamaç','Bozdüz','Derinova','Kızıltepe','Yelbeli','Çağlayan','Kuzgun','Tuzla','Söğütlü','Ardıçlı','Göksu','Gündoğan','Esenkıyı','Kumluca','Yarbaşı'];
let wcache={};
function world(seed,yer){const key=seed+yer;if(wcache.key==key)return wcache;let z=seed>>>0||1;const r=()=>(z=(z*1664525+1013904223)>>>0)/4294967296;
 const R=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++){if((i==0||i==3)&&(j==0||j==3)&&r()<.5)continue;R.push({c:4.5+i*9+(r()-.5)*4,r:4.5+j*8.3+(r()-.5)*3.6})}
 const home=R.reduce((b,a,i)=>Math.hypot(a.c-17,a.r-17)<Math.hypot(R[b].c-17,R[b].r-17)?i:b,0);R[home].c=17;R[home].r=17;
 const pool=['yamac','ova','bozkir','orman','kiyi','dag','col','yamac','ova','bozkir','orman','kiyi','bozkir','yamac','ova','dag'],names=PLACE.slice();
 R.forEach((a,i)=>{const p=pool.splice(Math.floor(r()*pool.length),1)[0];a.t=i==home?yer:p;a.n=i==home?'Ana yurt':names.splice(Math.floor(r()*names.length),1)[0];a.adj=[];a.n0=0;a.sx=0;a.sy=0});
 const H=[],at=(c,r)=>c>=0&&r>=0&&c<GC&&r<GR?H[r*GC+c]:null;
 for(let y=0;y<GR;y++)for(let x=0;x<GC;x++){const q=r(),edge=Math.min(x,y*.95,GC-1-x,(GR-1-y)*.95);let g=-1,bd=1e9,b2=1e9,b2i=0;
  R.forEach((a,i)=>{const d=Math.hypot(x+(y&1)/2-a.c,(y-a.r)*.95)+Math.sin(x*.7+i*3)*.7+Math.cos(y*.8+i*2)*.7;if(d<bd){b2=bd;b2i=g;bd=d;g=i}else if(d<b2){b2=d;b2i=i}});
  const sea=edge<1.2+q*1.1||bd>7.2+q*1.2;H.push({c:x,r:y,x:(x+(y&1)/2)*HW,y:y*HH,q,g:sea?-1:g,bd,b2,rv:r()})}
 const nb=h=>[[1,0],[-1,0],[h.r&1,-1],[(h.r&1)-1,-1],[h.r&1,1],[(h.r&1)-1,1]].map(([a,b])=>at(h.c+a,h.r+b));
 const R0=R[home];
 for(const h of H){if(h.g<0)continue;const a=R[h.g],dx=h.c+(h.r&1)/2-a.c,dy=(h.r-a.r)*.95,d=Math.hypot(dx,dy);h.d=d;
  if(a.t=='kiyi'&&dx<-3.1+Math.sin(h.r*.9)*.5)h.sea=1;if(a.t=='ova'&&Math.abs(dx+3.4+Math.sin(h.r*.62)*.6)<.62)h.w=1;if(a.t=='orman'&&Math.abs(dx-4-Math.sin(h.r*.8)*.5)<.5)h.w=1;
  if(h.g==home?(dy<-4.6&&a.t!='ova'&&Math.abs(dx)<4.5):a.t=='dag'?h.rv<.5&&d>1.2:a.t=='yamac'&&dy<-2.8&&h.rv<.6)h.m=1;if(h.sea){h.g=-1}else{a.n0++;a.sx+=h.x;a.sy+=h.y}}
 for(const h of H){h.nb=nb(h);if(h.g<0)continue;for(const k of h.nb)if(k&&k.g>=0&&k.g!=h.g&&!R[h.g].adj.includes(k.g))R[h.g].adj.push(k.g)}
 R.forEach((a,i)=>{a.x=i==home?(17+.5)*HW:a.sx/Math.max(1,a.n0);a.y=i==home?17*HH:a.sy/Math.max(1,a.n0);a.k=TER[a.t].k*(i==home?1.3:1)*Math.min(1,a.n0/45)});
 // her bölge haritada komşusuna bağlı olsun
 R.forEach((a,i)=>{if(!a.adj.length){const j=R.reduce((b,o,k)=>k!=i&&(b<0||Math.hypot(o.x-a.x,o.y-a.y)<Math.hypot(R[b].x-a.x,R[b].y-a.y))?k:b,-1);a.adj.push(j);R[j].adj.push(i)}});
 return wcache={key,H,R,home}}
const wo=s=>world(s.seed0,s.yer);
// --- Başlangıç
const YER={yamac:{n:'Tepe yamaçları',g:'Güneybatı Asya benzeri',x:'Yabani tahıl yamaçlarda kendiliğinden yetişir, yağmur düzensizdir.',a:'Tarıma erken geçiş',e:'Sık kuraklık'},ova:{n:'Nehir ovası',g:'Büyük taşkın ovaları benzeri',x:'Her taşkın toprağı yeniler, kalabalık kentler besler.',a:'En kalabalık kentler',e:'Adalet daha çabuk bozulur'},kiyi:{n:'Balıklı kıyı',g:'Jōmon Japonyası benzeri',x:'Deniz yıl boyu besler. Ekmeden yerleşmek mümkündür.',a:'Tarımsız da kalabalık',e:'Tarıma geçiş yavaş'},orman:{n:'Yağmurlu yayla',g:'Yeni Gine yaylaları benzeri',x:'Kök bitkiler ve muz yetişir, orman çabuk yenilenir.',a:'Doğa çabuk toparlanır, bahçe tarımı güçlü',e:'Tahıl verimi düşüktür'}};
const PEOPLES=[['Varnalar','#6b3f8f','savasci','Savaşçı'],['Sueliler','#1f6f8a','tuccar','Tüccar'],['Okharlar','#4b5a2a','icine','İçine kapalı'],['Tirmişler','#b0407a','yayilmaci','Yayılmacı']];
