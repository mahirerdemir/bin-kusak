// Bin Kuşak: harita çizimi. Durağan dünya bir kez ara tuvale çizilir, insanlar, duman ve su her karede üstüne eklenir.
const WW=GC*HW+HW/2,WH=GR*HH,CX=17.5*HW,CY=17*HH;
// Alanların kentteki yeri (başkente göre)
const ANC={yon:[4,-96],ina:[-98,-66],hiz:[108,-58],pay:[-134,12],hak:[124,22],sin:[104,104],gec:[-118,124],dog:[-112,-170]};
const hs=(a,b,k)=>{const x=Math.sin(a*127.1+b*311.7+k*74.7)*43758.5453;return x-Math.floor(x)};
const COL=['#c22c14',...PEOPLES.map(p=>p[1])];
// Durumdan görünüm üretir: hangi altıgende ev, tarla, orman var
function layout(s){const W=wo(s),V=new Map(),set=(h,o)=>V.set(h,{...V.get(h),...o}),home=W.home,e=s.era,gec=s.laws.gec,A={};
 const near=(x,y)=>W.H.reduce((b,h)=>h.g<0||h.m||h.w?b:!b||Math.hypot(h.x-x,h.y-y)<Math.hypot(b.x-x,b.y-y)?h:b,null);
 for(const k in ANC){const h=near(CX+ANC[k][0],CY+ANC[k][1]+6);A[k]=h;if(!['gec','dog'].includes(k))set(h,{u:'yapi',k})}A.ates=near(CX,CY+18);set(A.ates,{u:'meydan'});
 W.R.forEach((R,i)=>{const o=s.own[i];if(o<0)return;const me=o==0,er=me?e:s.P[o-1].era,cap_=me&&i==home,first=!me&&regs(s,o)[0]==i;
  const L=W.H.filter(h=>h.g==i&&!h.m&&!h.w&&!V.has(h)).map(h=>({h,d:cap_?Math.hypot(h.x-CX,(h.y-CY-10)*1.6)+h.q*46:Math.hypot(h.x-R.x,(h.y-R.y)*1.6)+h.q*30})).sort((a,b)=>a.d-b.d);
  let nt=cap_?Math.round([3,5,8,11,13,17,23,24][er]*(.5+.7*Math.min(1,s.N/cap(s)))):Math.round([1,2,3,4,5,6,8,8][er]*(first?1.5:.8)*(me?.5+.6*Math.min(1,s.N/cap(s)):1));
  const dog=cap_?h=>Math.hypot(h.x-CX-ANC.dog[0],(h.y-CY-ANC.dog[1])*1.4)<80:()=>false;
  for(const{h}of L){if(nt<=0)break;if(V.has(h)||dog(h))continue;set(h,{u:'ev',er,o,n:er?3:2});nt--}
  const G=me?gec:'tahil';let nf=er==0||me&&G=='avci'?0:Math.round((cap_?[0,5,10,13,15,15,14,13][er]:[0,1,3,4,5,6,6,6][er])*({coban:.3,kok:.8,ticaret:.7}[G]||1));
  const fx_=cap_?CX+ANC.gec[0]:R.x-30,fy=cap_?CY+ANC.gec[1]+10:R.y+30;
  L.filter(a=>!V.has(a.h)&&!dog(a.h)).sort((a,b)=>Math.hypot(a.h.x-fx_,a.h.y-fy)+a.h.q*40-Math.hypot(b.h.x-fx_,b.h.y-fy)-b.h.q*40).slice(0,nf).forEach(({h},j)=>set(h,{u:'tarla',G,er,nadas:me&&(G=='nobet'||s.laws.dog=='ortakk'&&s.S>=40)&&j%4==3}));
  if(me&&e>=5){const want=G=='fabrika'?(cap_?4:2):G=='petrol'?(cap_?3:1):0;let k=0;for(const{h}of L.slice().reverse())if(k<want&&!V.has(h)&&Math.hypot(h.x-R.x,h.y-R.y)<260){set(h,{u:'fab',er});k++}
   const tb=G=='temiz'||G=='dongu'||G=='yildiz'?(cap_?6:3):0;k=0;for(const{h}of L)if(k<tb&&!V.has(h)&&h.q>.3){set(h,{u:G=='yildiz'&&k==0&&cap_?'roket':'turbin'});k++}}});
 // orman: bölge türü ve doğa durumu
 const fp={yamac:.44,ova:.24,kiyi:.5,orman:.88,bozkir:.07,dag:.4,col:0};
 for(const h of W.H){if(h.g<0||h.m||h.w||V.get(h)?.u)continue;const R=W.R[h.g],nd=h.g==home&&Math.hypot(h.x-CX-ANC.dog[0],(h.y-CY-ANC.dog[1])*1.4)<80;if(!nd&&h.rv>fp[R.t])continue;
  const q=s.own[h.g]==0?Math.pow(s.E/88,1.15):s.own[h.g]>0?.75:1;if(nd?s.E>14:hs(h.c,h.r,7)<q)set(h,{tree:1,nd});else set(h,{stump:1})}
 return{W,V,A,e,s}}
const mix=(a,b,t)=>`rgb(${a.map((x,i)=>Math.round(x+(b[i]-x)*Math.max(0,Math.min(1,t)))).join()})`;
const GRD={yamac:[190,168,80],ova:[140,166,74],kiyi:[150,168,82],orman:[104,148,64],bozkir:[206,180,96],dag:[160,140,96],col:[226,194,128]};
function paint(g,LO){const{W,V,A,e,s}=LO;
 const P=(p,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()},O=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},ln=(x,y,X,Y,f,w)=>{g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()},box=(x,y,w,h,f,d)=>{P([x-w,y,x-w,y-h,x+w,y-h,x+w,y],f);P([x+w*.35,y,x+w*.35,y-h,x+w,y-h,x+w,y],d)};
 const hx=(x,y,w=HW/2+.7,h=HH*.667+.6)=>[x,y-h,x+w,y-h/2,x+w,y+h/2,x,y+h,x-w,y+h/2,x-w,y-h/2];
 for(const h of W.H){const v=V.get(h)||{};let f;
  if(h.g<0){const d=h.nb.some(n=>n&&n.g>=0);f=d?mix([70,156,166],[84,170,176],h.q):mix([36,108,132],[46,122,144],h.q);P(hx(h.x,h.y+5),f);continue}
  const R=W.R[h.g],me=s.own[h.g]==0;if(h.w)f=mix([62,146,164],[80,164,176],h.q);else if(h.m)f=mix([150,106,80],[172,124,92],h.q);
  else{const c=GRD[R.t],E=me?s.E/100:.75,b=[180,138,84].map((x,i)=>x+(c[i]-x)*Math.max(0,Math.min(1,E*1.5-.3+(h.q-.5)*.5)));f=mix(b,[b[0]+15,b[1]+13,b[2]+8],h.q);
   if(v.u=='tarla')f=s.F<28&&h.g==W.home&&!v.nadas&&v.G!='coban'?mix([186,150,98],[166,132,86],h.q):v.nadas?'#b5a561':v.G=='kok'?mix([126,84,52],[142,98,58],h.q):v.G=='coban'?mix([150,176,84],[164,186,92],h.q):v.G=='sulama'?mix([146,172,62],[222,184,66],h.q):mix([228,184,66],[214,162,50],h.q);
   if(v.u=='ev'||v.u=='yapi'||v.u=='meydan'){const r=v.er??e;f=r<4?mix([214,170,108],[204,158,98],h.q):r<6?mix([196,172,140],[186,160,128],h.q):mix([176,178,174],[188,190,186],h.q)}if(v.u=='fab')f='#8d7f74'}
  P(hx(h.x,h.y+8),h.w?'#2a6d80':h.m?'#6e4434':'#7a5a34');P(hx(h.x,h.y+(h.w?5:0)),f);
  if(v.u=='tarla'&&v.G!='coban')for(let i=-2;i<3;i++){const X=h.x+i*10,k=13-Math.abs(i)*3;ln(X-5,h.y+k,X+5,h.y-k,v.nadas?'#93803f':v.G=='kok'?'#6fa04a':v.G=='sulama'?'#4f9fb2':'#a9741d',v.er>4?2:3)}}
 // sınırlar
 for(const h of W.H){const o=h.g<0?-1:s.own[h.g];if(o<0||o>0&&!s.P[o-1].met)continue;const p=hx(h.x,h.y,HW/2-2,HH*.667-2);
  [[1,2,4],[3,8,10],[2,0,2],[0,0,10],[4,4,6],[5,6,8]].forEach(([,a,b],i)=>{const n=h.nb[[0,1,2,3,4,5][i]];const no=n?(n.g<0?-2:s.own[n.g]):-2;if(no==o)return;ln(p[a],p[a+1],p[b],p[b+1],COL[o],4)})}
 // yollar
 const home=W.R[W.home];if(e>=1){g.lineCap='round';for(const r of regs(s))if(r!=W.home){const R=W.R[r];g.setLineDash(e<3?[8,8]:[]);ln(home.x,home.y+10,R.x,R.y,e>5?'#5c5a58':'#e9cf98',e<3?4:e<6?6:8);if(e>5){g.setLineDash([10,9]);ln(home.x,home.y+10,R.x,R.y,'#fff3d6',1.6)}g.setLineDash([])}
  s.P.forEach((p,i)=>{if(p.trade&&!p.dead){const R=W.R[regs(s,i+1)[0]];g.setLineDash([3,11]);ln(home.x,home.y+10,R.x,R.y,'#fff3d6',5);g.setLineDash([])}})}
 const tree=(x,y,k,q,palm)=>{O(x+3,y+1,10*k,4*k,'#3a2a1a44');ln(x,y,x,y-10*k,'#54301f',3*k);if(palm&&q>.55)for(let i=0;i<5;i++)ln(x,y-16*k,x+Math.cos(i*1.26)*14*k,y-16*k+Math.sin(i*1.26)*7*k,'#4c7a33',5*k);else{O(x,y-18*k,10*k,13*k,q>.5?'#3b5f2c':'#466b30');O(x+3*k,y-21*k,5*k,7*k,'#7d9a41')}};
 const house=(x,y,r,q)=>{const k=.95;
  if(r==0){P([x-12,y,x,y-21,x+12,y],'#cf8a56');P([x+2,y,x,y-21,x+12,y],'#8f4f34');P([x-4,y,x-1,y-9,x+2,y],'#3a1a1c')}
  else if(r<3){box(x,y,11*k,13,'#ecc08f','#b97a50');P([x-13,y-13,x+13,y-13,x+10,y-18,x-10,y-18],r==1?'#7a3b28':'#f3d9ac');P([x-6,y,x-6,y-8,x-1,y-8,x-1,y],'#3a1a1c')}
  else if(r<5){box(x,y,11,13,r==3?'#f7ead0':'#dcc3a0',r==3?'#cbb28c':'#a5805c');P([x-14,y-12,x,y-24,x+14,y-12],q>.5?'#b8452c':'#c9603a');P([x,y-24,x+14,y-12,x+4,y-12],'#8c3322');P([x-6,y,x-6,y-7,x-1,y-7,x-1,y],'#3a1a1c')}
  else if(r==5){const h=18+q*8;box(x,y,10,h,'#c8705a','#8e4638');P([x-12,y-h,x,y-h-9,x+12,y-h],'#4a3a44');for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle='#ffe08a';g.fillRect(x-7+i*6,y-h+4+j*8,3,4)}}
  else if(r==6){const h=22+q*34;box(x,y,9,h,q>.5?'#dfe3e2':'#b9c7cc',q>.5?'#9aa6a8':'#7d929a');for(let j=0;j<h/7-1;j++){g.fillStyle=j%3?'#5f7d8c':'#ffe08a';g.fillRect(x-7,y-h+4+j*7,9,3)}}
  else{const h=q>.45?30+q*34:12;if(q>.45){box(x,y,8,h,'#f4f1e6','#b9c4bb');O(x,y-h,8,5,'#7fb08a');ln(x-8,y-h*.5,x+2,y-h*.5,'#6d9c6a',4);O(x-3,y-h*.5-3,5,4,'#5d8f4e')}else{O(x,y-6,13,12,'#dff0ee');P([x-13,y-5,x+13,y-5,x+13,y,x-13,y],'#f4f1e6');g.strokeStyle='#8fb3b5';g.lineWidth=1.4;g.beginPath();g.ellipse(x,y-6,6,12,0,3.14,6.28);g.stroke()}}};
 const big=(x,y,k,law)=>{const r=e,flag=(X,Y,c)=>{ln(X,Y,X,Y-18,'#2a121b',2.4);P([X,Y-18,X+14,Y-13,X,Y-8],c)};
  if(k=='yon'){const z=.9+(100-s.A)/90+(r>1?.15:0);if(r<2&&law=='meclis'){for(let i=0;i<7;i++){const a=i*.9;O(x+Math.cos(a)*19,y+Math.sin(a)*10,5,3.4,'#8d7a68');O(x+Math.cos(a)*19,y+Math.sin(a)*10-2,5,3,'#cbb9a0')}return}
   const open=/yurttas|anayasa|demok|sura|meclis/.test(law);if(open&&r>2){box(x,y+8,24*z,20*z,'#fbf2dc','#d2bf9a');for(let i=-3;i<4;i++)ln(x+i*6.5*z,y+8,x+i*6.5*z,y+8-18*z,'#b9a27a',2.4);P([x-27*z,y+8-20*z,x,y+8-34*z,x+27*z,y+8-20*z],r>4?'#4f7d7a':'#c9603a');if(r>4)O(x,y+8-33*z,10*z,10*z,'#5f9490')}
   else{box(x,y+8,20*z,24*z,r>5?'#cfd3d2':'#f6dcae',r>5?'#8b9597':'#cf9763');P([x-24*z,y+8-24*z,x+24*z,y+8-24*z,x+17*z,y+8-33*z,x-17*z,y+8-33*z],'#c22c14');if(r>1){box(x-20*z,y+9,6*z,34*z,'#f0cf9a','#b98655');box(x+20*z,y+9,6*z,34*z,'#f0cf9a','#b98655')}P([x-5*z,y+8,x-5*z,y+8-12*z,x+3*z,y+8-12*z,x+3*z,y+8],'#3a1a1c')}flag(x,y+8-31*z,COL[0]);if(law=='parti')for(const X of[-11,11]){P([x+X*z-4.5,y+8-27*z,x+X*z+4.5,y+8-27*z,x+X*z+4.5,y+8-7*z,x+X*z,y+8-10*z,x+X*z-4.5,y+8-7*z],'#c22c14');O(x+X*z,y+8-20*z,2.8,2.8,'#f6c445')}if(s.vas&&s.P[s.vas.i])flag(x+15*z,y+8-38*z,COL[s.vas.i+1])}
  if(k=='ina'){if(r<2&&law!='tapinak'){for(let i=0;i<4;i++){const X=x-24+i*16,Y=y+(i%2)*8+4;P([X-3.5,Y,X-3.5,Y-22,X+3.5,Y-22,X+3.5,Y],'#d8bf95');P([X-8,Y-21,X-8,Y-28,X+8,Y-28,X+8,Y-21],'#f5e2bd')}}else if(r==2){for(let i=0;i<4;i++)box(x,y+10-i*9,27-i*7,9,['#e0b77c','#ecc893','#f3d9ac','#fbeccb'][i],'#b88a55')}else if(r==3){box(x,y+8,22,4,'#e8d7b0','#bfa779');for(let i=-2;i<3;i++)ln(x+i*9,y+4,x+i*9,y-16,'#fff6df',4);P([x-26,y-16,x,y-30,x+26,y-16],'#f0dcae')}else if(law=='bayrak'){box(x,y+8,7,38,'#e9e2cf','#b3a88c');flag(x,y-28,COL[0])}else{box(x,y+8,18,18,'#f3e3c3','#c7a97c');O(x,y-10,14,13,'#4d8f93');O(x-4,y-14,5,6,'#7fb9b8');box(x+23,y+8,3.5,36,'#f7ead0','#c7a97c');P([x+18,y-27,x+23,y-38,x+28,y-27],'#4d8f93')}}
  if(k=='hiz'&&r>1&&!HEALTH.includes(law)){if(s.laws.ina=='sansur'){box(x,y+8,18,16,'#8d8078','#5e544e');for(let i=-2;i<3;i++)ln(x+i*6,y+6,x+i*6,y-6,'#2a121b',2)}else if(r<3){box(x,y+8,15,13,'#f1cf9d','#b98655');for(let i=0;i<3;i++)P([x-12+i*9,y-6,x-12+i*9,y-14,x-6+i*9,y-14,x-6+i*9,y-6],'#b7794c')}else{box(x,y+8,21,r>5?30:17,r>5?'#d7e4e4':'#e6cfa6',r>5?'#8aa7ab':'#a98656');P([x-24,y+8-(r>5?30:17),x,y-4-(r>5?30:17),x+24,y+8-(r>5?30:17)],'#2f6f7d');box(x-14,y+9,5,r>5?44:30,'#f2e2bf','#b79a6c');O(x-14,y-(r>5?38:24),6,6,'#f6c445')}}
  if(k=='pay'&&r>0){if(r<4){if(law!='alan'){O(x-9,y+6,11,5,'#a8683d');box(x-9,y+6,10,18,'#dda66c','#a8683d');P([x-22,y-11,x-9,y-24,x+4,y-11],'#63301f');box(x+13,y+8,8,13,'#dda66c','#a8683d');P([x+2,y-4,x+13,y-15,x+24,y-4],'#63301f')}}else for(let i=0;i<3;i++){const X=x-20+i*20,Y=y+(i%2)*9+2;box(X,Y,8,10,'#e9cfa4','#b08d5f');P([X-12,Y-9,X+12,Y-9,X+8,Y-17,X-8,Y-17],['#c22c14','#f6c445','#2f7f95'][i])}}
  if(k=='hiz'&&r>1&&HEALTH.includes(law)){if(law=='su'){for(let i=-1;i<2;i++){P([x+i*18-9,y+8,x+i*18-9,y-16,x+i*18+9,y-16,x+i*18+9,y+8],'#e3cda6');O(x+i*18,y-1,5.5,8,'#8a6c47');P([x+i*18-5.5,y+8,x+i*18-5.5,y,x+i*18+5.5,y,x+i*18+5.5,y+8],'#8a6c47')}ln(x-27,y-16,x+27,y-16,'#4f9fb2',5)}else if(r<4&&law!='hastane'){box(x,y+8,12,12,'#e6cfa6','#a98656');O(x+18,y+4,6,4,'#5d8f4e')}else{box(x,y+8,20,r>5?32:16,'#fbf5e6','#cdbf9f');const Y=y-(r>5?14:3);g.fillStyle='#2f8f5b';g.fillRect(x-9,Y-2,12,4);g.fillRect(x-5,Y-6,4,12)}}
  if(k=='hak'&&r>1){if(r<4){P([x-7,y+8,x-6,y-18,x+6,y-18,x+7,y+8],'#4b4650');O(x,y-18,6,6,'#5d5764');for(let i=0;i<4;i++)ln(x-4,y-12+i*5,x+4,y-12+i*5,'#b9b0bf',1.4)}else{box(x,y+8,17,15,'#f2e6cc','#c2ac82');P([x-20,y-7,x,y-18,x+20,y-7],'#7d6a8a');ln(x-8,y-24,x+8,y-24,'#2a121b',2);ln(x,y-28,x,y-18,'#2a121b',2);O(x-8,y-20,4,2,'#f6c445');O(x+8,y-20,4,2,'#f6c445')}}
  if(k=='sin'&&r>0){if(r<6){box(x,y+8,9,30,'#cdb793','#8f7650');for(let i=-1;i<2;i++){g.fillStyle='#e4d2b0';g.fillRect(x-2.5+i*6.5,y-27,4,6)}flag(x,y-22,COL[0])}else{box(x-6,y+8,18,11,'#8d9a72','#5f6b4b');if(law=='nukleer'){box(x+19,y+8,5,26,'#f0f0ea','#b5b5aa');P([x+14,y-18,x+19,y-30,x+24,y-18],'#c22c14')}else flag(x-4,y-3,COL[0])}}};
 for(const h of W.H){const{x,y}=h,v=V.get(h);if(h.m){const k=34+h.q*26;P([x-30,y+12,x-4,y-k,x+30,y+12],'#a8684c');P([x-4,y-k,x+30,y+12,x+4,y+12],'#7d4636');if(h.q>.4)P([x-4,y-k,x-11,y-k+15,x-4,y-k+11,x+5,y-k+16],'#ffeccb')}
  if(!v)continue;const me=h.g>=0&&s.own[h.g]==0,R=h.g>=0?W.R[h.g]:0;
  if(v.tree)for(let i=0;i<3;i++)tree(x-16+i*16+hs(h.c,h.r,i+5)*6,y-2+((i*7)%3)*8,.8+hs(h.c,h.r,i+9)*.4,hs(h.c,h.r,i+20),R.t=='orman');
  if(v.stump&&h.q>.3)for(let i=0;i<2;i++){O(x-9+i*16,y+(i%2)*8,4.5,2.5,'#6b4226');O(x-9+i*16,y+(i%2)*8-3,4.5,2.5,'#d9a870')}
  if(v.nd&&v.tree){const l=s.laws.dog;if(/kutsal|park/.test(l)){ln(x-20,y+14,x-20,y-8,'#fff0cf',3);P([x-20,y-8,x-8,y-4,x-20,y],l=='kutsal'?'#c22c14':l=='park'?'#2f8f5b':'#2a121b')}if(l=='ortakk'){ln(x-20,y+14,x-20,y-2,'#fff0cf',5);ln(x-24,y+3,x-16,y+3,'#2a121b',2)}}
  if(v.u=='ev'){const n=v.n;for(let i=0;i<n;i++)house(x+[-15,15,0][i],y+[0,3,15][i],v.er,hs(h.c,h.r,i+2));if(v.o&&h.q<.35)ln(x+26,y+8,x+26,y-16,'#2a121b',2),P([x+26,y-16,x+38,y-12,x+26,y-8],COL[v.o])}
  if(v.u=='yapi')big(x,y,v.k,s.laws[v.k]);
  if(v.u=='tarla'&&v.G=='coban')for(let i=0;i<5;i++){const X=x-18+hs(h.c,h.r,i)*36,Y=y-8+hs(h.r,h.c,i)*18;O(X,Y,5,3.4,'#fbf3df');O(X+5,Y-1,2,2,'#3a2a22')}
  if(v.u=='tarla'&&v.G=='malikane'&&h.q>.7)house(x,y+4,4,.8);
  if(v.u=='fab'){box(x,y+12,24,18,'#a8564a','#6f342c');for(let i=0;i<3;i++)P([x-24+i*16,y-6,x-24+i*16,y-15,x-8+i*16,y-6],'#5c2c26');for(const X of[-14,4])box(x+X,y-4,4,32,'#8c4a3f','#5c2c26')}
  if(v.u=='turbin'){ln(x,y+10,x,y-34,'#f4f4ee',3.4);P([x-22,y+12,x-4,y+4,x-4,y+10,x-22,y+18],'#33566e')}
  if(v.u=='roket'){box(x,y+10,5,42,'#f7f7f2','#b9bdbb');P([x-5,y-32,x,y-46,x+5,y-32],'#c22c14');ln(x+12,y+10,x+12,y-38,'#6b6b6b',3)}}
 if(lawOn(s,'kapali')){const r=150+e*13;for(let a=0;a<6.28;a+=12/r){const X=CX+Math.cos(a)*r*1.15,Y=CY+10+Math.sin(a)*r*.72;if(Math.abs(a-1.57)<.12)continue;ln(X,Y+6,X,Y-(e>1?10:8),e>1&&e<6?'#b59a72':e>5?'#7b8488':'#6b4226',e>1?9:4.5);if(e>1&&e<6)ln(X,Y-10,X,Y-13,'#dcc7a0',9)}}
}
const man=(g,x,y,c,k=1)=>{g.fillStyle='#2a121b44';g.beginPath();g.ellipse(x,y,4*k,1.8*k,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(x-3.4*k,y);g.lineTo(x-1.8*k,y-9*k);g.lineTo(x+1.8*k,y-9*k);g.lineTo(x+3.4*k,y);g.fill();g.fillStyle='#5a2c20';g.beginPath();g.arc(x,y-11*k,2.5*k,0,7);g.fill()};
// hareketli katman
function live(g,LO,t,calm){const{W,V,A,e,s}=LO,f=A.ates;g.lineCap='round';
 g.strokeStyle='#d5eee488';g.lineWidth=1.8;for(const h of W.H)if((h.g<0||h.w)&&h.rv>.8){const d=Math.sin(t*.8+h.q*9)*5;g.beginPath();g.moveTo(h.x-9+d,h.y+6);g.quadraticCurveTo(h.x+d,h.y+1,h.x+9+d,h.y+6);g.stroke()}
 if(e<2){const fl=1+Math.sin(t*9)*.12;g.fillStyle='#f6a52c55';g.beginPath();g.ellipse(f.x,f.y+2,24*fl,12*fl,0,0,7);g.fill();g.fillStyle='#3a1a1c';g.fillRect(f.x-9,f.y,18,4);g.fillStyle='#f6732c';g.beginPath();g.moveTo(f.x-7,f.y+1);g.quadraticCurveTo(f.x-6,f.y-12*fl,f.x+1,f.y-20*fl);g.quadraticCurveTo(f.x+9,f.y-8,f.x+7,f.y+1);g.fill();g.fillStyle='#ffe08a';g.beginPath();g.ellipse(f.x,f.y-4,3.4,5*fl,0,0,7);g.fill()}
 else{g.fillStyle='#e9dcc0';g.beginPath();g.ellipse(f.x,f.y+4,22,10,0,0,7);g.fill();g.fillStyle='#58a6b8';g.beginPath();g.ellipse(f.x,f.y+3,11,5,0,0,7);g.fill();g.fillStyle='#fff6df';g.fillRect(f.x-2,f.y-14,4,17)}
 const nr=Math.round(3+s.S/7),rad=22+(100-s.S)*.2;for(let i=0;i<nr;i++){const a=i/nr*6.283+.3;man(g,f.x+Math.cos(a)*rad*1.25,f.y+6+Math.sin(a)*rad*.6,i%3?'#c22c14':'#2a121b')}
 for(const p of LO.ppl){const u=(1-Math.cos(t*p.v+p.p))/2,x=p.a.x+(p.b.x-p.a.x)*u+Math.sin(p.p*5)*9,y=p.a.y+14+(p.b.y-p.a.y)*u+Math.cos(p.p*7)*5;man(g,x,y-Math.abs(Math.sin(t*5+p.p))*1.4,p.c,.9)}
 const u=s.M-breakAt(s),o=A.yon;if(u<12&&s.era>0)for(let i=0;i<Math.round((18-u)/2.4);i++){const a=i*.62+.4,x=o.x+Math.cos(a)*50,y=o.y+22+Math.sin(a)*22;man(g,x,y,'#7d1608',1.05);g.fillStyle='#ffb02e';g.beginPath();g.ellipse(x+5,y-16-Math.sin(t*8+i)*1.4,2.4,4,0,0,7);g.fill()}
 for(const h of LO.smoke)for(let i=0;i<3;i++){const u=(t*.12+i/3+h.q)%1;g.fillStyle=`rgba(70,62,62,${.42*(1-u)})`;g.beginPath();g.arc(h.x-12+Math.sin(u*4+h.q*9)*6+u*18,h.y-38-u*50,5+u*11,0,7);g.fill()}
 for(const h of LO.turb){const a=t*1.6+h.q*9;g.strokeStyle='#fbfbf6';g.lineWidth=3;for(let i=0;i<3;i++){g.beginPath();g.moveTo(h.x,h.y-34);g.lineTo(h.x+Math.cos(a+i*2.094)*17,h.y-34+Math.sin(a+i*2.094)*17);g.stroke()}}
 // zorla çalıştırılanlar: tarlada zincirli işçiler ve gözetmen
 if((s.kul||0)>=6&&LO.tarla?.length){const n=Math.min(LO.tarla.length,Math.round(s.kul/5));for(let i=0;i<n;i++){const h=LO.tarla[(i*3)%LO.tarla.length],b=calm?0:Math.sin(t*2.2+i)*1.2;let px=0,py=0;for(let j=0;j<3;j++){const x=h.x-14+j*12,y=h.y+4+j*3;man(g,x,y+b*(j%2?1:-1),'#6e6766',.85);if(j){g.strokeStyle='#3a3534';g.lineWidth=1.2;g.beginPath();g.moveTo(px,py);g.lineTo(x-2,y-2);g.stroke()}px=x+2;py=y-2}man(g,h.x+26,h.y-4,'#7d1608',1);g.strokeStyle='#2a121b';g.lineWidth=1.6;g.beginPath();g.moveTo(h.x+29,h.y-10);g.lineTo(h.x+36,h.y-20+(calm?0:Math.sin(t*3+i)*3));g.stroke()}}
 // haraç kervanı: yükler egemen halka doğru taşınır
 if(s.vas&&s.P[s.vas.i]){const p=s.P[s.vas.i],b=regs(s,s.vas.i+1).map(k=>W.R[k]).sort((a,c)=>Math.hypot(a.x-CX,a.y-CY)-Math.hypot(c.x-CX,c.y-CY))[0];if(b)for(let j=0;j<4;j++){const u=calm?j/4+.1:(t*.05+j/4)%1,x=CX+(b.x-CX)*u,y=CY+10+(b.y-CY-10)*u;man(g,x,y,p.c,1);g.fillStyle='#e0b45a';g.beginPath();g.ellipse(x+4,y-13,4,3.4,0,0,7);g.fill()}}
 // savaş cephesi
 s.P.forEach((p,i)=>{if(!p.war||p.dead)return;const b=regs(s,i+1).map(k=>W.R[k]).sort((a,c)=>Math.hypot(a.x-CX,a.y-CY)-Math.hypot(c.x-CX,c.y-CY))[0];if(!b)return;const x=(b.x+CX)/2,y=(b.y+CY)/2;for(let j=0;j<6;j++){const d=Math.sin(t*2+j)*3;man(g,x-16+d+(j%2)*5,y-16+j*7,COL[0],1.2);man(g,x+16-d-(j%2)*5,y-16+j*7,p.c,1.2)}});
 if(s.ev=='akin'&&!s.over)for(let i=0;i<10;i++){const x=CX+80+(i%5)*14,y=CY-176+Math.floor(i/5)*14;man(g,x,y,'#4b2b66',1.15);g.strokeStyle='#2a121b';g.lineWidth=1.6;g.beginPath();g.moveTo(x+5,y);g.lineTo(x+5,y-20);g.stroke()}
 for(const h of LO.boats){const x=h.x+Math.sin(t*.25+h.q*9)*18,y=h.y;g.fillStyle='#54281f';g.beginPath();g.ellipse(x,y,e<3?13:17,e<3?4.5:6,0,0,3.15);g.fill();if(e<2)man(g,x,y+1,'#c22c14',.8);else if(e<5){g.strokeStyle='#3a1a1c';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-26);g.stroke();g.fillStyle='#fff3d6';g.beginPath();g.moveTo(x+2,y-25);g.quadraticCurveTo(x+18,y-14,x+2,y-4);g.fill()}else{g.fillStyle='#f3ead6';g.fillRect(x-8,y-8,14,8);g.fillStyle='#c22c14';g.fillRect(x-2,y-15,5,8)}}}
function dress(LO){const{W,V,s,e,A}=LO,E=[...V].filter(([h,v])=>v.u=='ev'&&v.o==0&&h.g==W.home).map(a=>a[0]),F=[...V].filter(([h,v])=>v.u=='tarla'&&h.g==W.home).map(a=>a[0]),T=[...V].filter(([h,v])=>v.tree&&h.g==W.home).map(a=>a[0]);const n=Math.min(70,Math.round(8+Math.log10(Math.max(10,s.N))*7));if(!E.length)E.push(A.ates);
 LO.tarla=F;LO.ppl=Array.from({length:n},(_,i)=>{const h=E[i%E.length],w=i%4==0?[A.ates]:i%4==1?['hiz','ina','pay','hak'].map(k=>A[k]):F.length?F:T.length?T:E,t=w[Math.floor(hs(i,3,4)*w.length)];return{a:h,b:t,p:hs(i,1,2)*6.28,v:.16+hs(i,2,3)*.16,c:['#c22c14','#2a121b','#8a3d5c','#e0892b'][i%4]}});
 LO.smoke=[...V].filter(([,v])=>v.u=='fab').map(a=>a[0]);LO.turb=[...V].filter(([,v])=>v.u=='turbin').map(a=>a[0]);
 LO.boats=W.H.filter(h=>h.g<0&&h.rv>.5&&h.nb.some(n=>n&&n.g>=0&&s.own[n.g]>=0)).filter((_,i)=>i%9==0).slice(0,6+e);return LO}
