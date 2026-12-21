// KRONİK, SONUÇ KARTI, DÜNYA KODU (docs/OYNANIS.md, madde 3)
// Kronik: günlükten dönüm noktalarını seçer (hikâye ayıklama). Kart: paylaşılabilir görsel. Dünya kodu: aynı başlangıcı arkadaşla oynamak.
const YK={yamac:'YAM',ova:'OVA',kiyi:'KIY',orman:'ORM'},dkod=()=>YK[s.yer]+'-'+((s.seed0??s.seed)>>>0).toString(36).toUpperCase(),
 dcoz=t=>{const m=String(t||'').trim().toUpperCase().match(/^(YAM|OVA|KIY|ORM)[-\s]?([0-9A-Z]{1,7})$/);if(!m)return null;const n=parseInt(m[2],36);if(!(n>0&&n<4294967296))return null;return{yer:Object.keys(YK).find(k=>YK[k]==m[1]),seed:n}},
 SITE='https://mahirerdemir.github.io/bin-kusak/',dlink=()=>SITE+'?dunya='+dkod();
// Bir günlük satırından kronik maddeleri: [önem, metin]
function krMad(l){const M=[],T=x=>x.replace(/ Kanunların uygulanışı gevşedi\./,'');if(/ (Siz|siz) “/.test(l.head))M.push([3,l.head.replace(/ Siz “/,' “').replace(/: siz “/,': “').replace(/” dediniz$/,'” dediniz')+'.']);
 for(const n of l.news||[]){let m;if(/Çağı başladı\./.test(n))M.push([6,n.split('.')[0]+'.']);
  else if(m=n.match(/^İktidar el değiştirdi: (.+?) (\d+) yıl sonra düştü/)){if(+m[2]>=250)M.push([4,`${m[1]} ${m[2]} yıl sürdükten sonra düştü.`])}
  else if(m=n.match(/Salgında nüfusun yaklaşık %(\d+)/)){if(+m[1]>=10)M.push([4,n])}
  else if(/sizi fethetti|egemenliği sona erdi|size savaş açtı|halkına savaş açtı|Seçimle gelen|Ordu yönetime|zorla çalıştırılıyor|Zorla çalıştırma büyük|kâğıtta kaldı|İklim kötüleşti/.test(n))M.push([4,T(n)])}
 if(l.tail&&/çöktü|yok oldu|söndü/.test(l.tail))M.push([5,l.tail]);return M}
function kronik(){const L=[...s.log].reverse(),E={};for(const l of L){const e=(s.hist[l.t]||[])[8]??s.era;for(const[w,x]of krMad(l))(E[e]=E[e]||[]).push({t:l.t,w,x})}
 const D=[...(s.dyns||[])],uz=D.sort((a,b)=>(b.to-b.from)-(a.to-a.from))[0],P=[];
 P.push(`${esc(s.ad)}, ${yil(YEARS[0])} ile ${yil(YEARS[Math.min(s.t,YEARS.length-1)])} arasında yaşadı.`);
 if(s.dyns?.length)P.push(`${s.dyns.length+1} yönetim gördü${uz?`; en uzun soluklusu ${dynLabel(s,uz)} oldu, ${uz.to-uz.from} yıl sürdü`:''}.`);
 P.push(s.col?`Düzeni ${s.col} kez çöktü.`:'Düzeni hiç çökmedi.');if(s.vasN)P.push(`${s.vasN} kez yabancı egemenliğine girdi.`);if(s.demF)P.push(`Demokrasisini ${s.demF} kez yitirdi.`);
 return`<p>${P.join(' ')}</p>${Object.keys(E).sort((a,b)=>a-b).map(e=>{const A=E[e],k=A.filter(x=>x.w>=5),r=A.filter(x=>x.w<5).sort((a,b)=>b.w-a.w||a.t-b.t).slice(0,Math.max(0,6-k.length)),S=[...k,...r].sort((a,b)=>a.t-b.t);
  return S.length?`<h3>${ERAS[e].n}</h3><ol class="kr">${S.map(x=>`<li><b>${yr(x.t)}</b> ${x.x}</li>`).join('')}</ol>`:''}).join('')}`}
// Paylaşılabilir sonuç kartı (1080×1350). Yazı tipi yüklenmemişse sistem yazı tipine düşer.
function kartCiz(){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),F=(w,z)=>`${w} ${z}px Gabarito, Figtree, system-ui, sans-serif`,R=verdict(s),A=AIMS.find(a=>a[0]==s.aim);
 g.fillStyle='#2a121b';g.fillRect(0,0,W,H);g.fillStyle='#c8321f';g.fillRect(0,0,W,14);
 const T=(t,x,y,f,col='#fff3d6',al='left')=>{g.font=f;g.fillStyle=col;g.textAlign=al;g.fillText(t,x,y)};
 const sar=(t,x,y,mw,f,lh,col)=>{g.font=f;const w=t.split(' ');let l='',yy=y;for(const k of w){const z=l?l+' '+k:k;if(g.measureText(z).width>mw&&l){T(l,x,yy,f,col);l=k;yy+=lh}else l=z}if(l)T(l,x,yy,f,col);return yy+lh};
 T('BİN KUŞAK',80,110,F(700,38),'#f6c445');T(s.ad,80,190,F(700,72));
 T(`${yil(YEARS[0])} – ${yil(YEARS[Math.min(s.t,YEARS.length-1)])}${s.over?'':' (sürüyor)'}`,80,250,F(400,34),'#f6d9a8');
 let y=330;const D=[...(s.dyns||[])].sort((a,b)=>(b.to-b.from)-(a.to-a.from))[0],sat=[`${num(s.N)} insan, ${regs(s).length} bölge, ${ERAS[s.era].n}`,s.dyns?.length?`${s.dyns.length+1} yönetim. En uzunu ${dynLabel(s,D)}, ${D.to-D.from} yıl`:'',s.col?`Düzen ${s.col} kez çöktü`:'Düzen hiç çökmedi',s.vasN?`${s.vasN} kez fethedildi`:'',A?`Ülkü: ${low(A[1])}, ${r0(R.sc[A[0]])} / 100`:''].filter(Boolean);
 for(const x of sat)y=sar(x,80,y,W-160,F(400,38),52)+6;
 y+=30;T('Dört felsefe aynı tarihe bakıyor',80,y,F(700,34),'#f6c445');y+=40;
 for(const[n,x]of R.b){T(n,80,y+34,F(400,32));g.fillStyle='#4a2433';g.fillRect(560,y+10,420,30);g.fillStyle='#7fd6a6';g.fillRect(560,y+10,420*Math.max(0,Math.min(100,x))/100,30);T(String(r0(x)),1000,y+36,F(700,32),'#fff3d6','right');y+=64}
 const Hs=s.hist;if(Hs.length>2){const x0=80,x1=W-80,y0=y+40,y1=y0+170,X=i=>x0+i/(Hs.length-1)*(x1-x0),Y=v=>y1-v/100*(y1-y0);g.strokeStyle='#fff3d633';g.lineWidth=2;g.strokeRect(x0,y0,x1-x0,y1-y0);
  for(const[i,col]of[[4,'#f6c445'],[5,'#ff7a5c'],[6,'#7fd6a6']]){g.strokeStyle=col;g.lineWidth=5;g.beginPath();Hs.forEach((h,j)=>{j?g.lineTo(X(j),Y(h[i])):g.moveTo(X(j),Y(h[i]))});g.stroke()}
  T('Rıza',x0,y1+40,F(400,26),'#f6c445');T('Adalet',x0+120,y1+40,F(400,26),'#ff7a5c');T('Özgürlük',x0+270,y1+40,F(400,26),'#7fd6a6');y=y1+60}
 T('Aynı dünyada oyna: '+dkod(),80,H-110,F(700,36),'#f6c445');T(SITE.replace('https://',''),80,H-60,F(400,30),'#f6d9a8');return c}
async function kartPaylas(){const c=kartCiz(),b=await new Promise(r=>c.toBlob(r,'image/png')),ad=(s.ad||'bin-kusak').replace(/[^\p{L}\p{N} ._-]/gu,'').trim()||'bin-kusak',f=new File([b],ad+'.png',{type:'image/png'}),txt=`${s.ad}: ${ERAS[s.era].n}, ${s.col?`düzen ${s.col} kez çöktü`:'düzen hiç çökmedi'}. Aynı dünyada oyna: ${dlink()}`;
 try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],title:'Bin Kuşak',text:txt});return}}catch(e){if(e.name=='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Kart indirildi.')}
V.kronik=()=>`${head('Halkınızın tarihi')}${kronik()}<div class="act"><button data-x="1">Kapat</button><button class="y" data-kart="1">Kartı paylaş</button></div>`;
// Dünya kodu: başlangıç ekranında girilir ya da ?dunya= bağlantısıyla gelir
const dunyaUyg=k=>{const d=dcoz(k);if(!d){const E=$('dkerr');if(E){E.hidden=false;E.textContent='Kod çözülemedi. Örnek: OVA-1Z4K9Q'}return}try{localStorage.setItem(OLD,JSON.stringify(s))}catch(e){}const o=s;s=fresh(d.seed,d.yer,o?.ad);s.ph='yer';s.co=o?.co||{};s.noco=o?.noco;s.zor=o?.zor||0;hud();build(1);save();show({t:'yer'},1);toast('Arkadaşınızın dünyası yüklendi: '+YER[d.yer].n+'.')};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!s)return;const D=b.dataset;
 if(D.kronik){shut();open({t:'kronik'})}else if(D.kart){kartPaylas()}
 else if(b.id=='dkkopy'){const t=dlink();(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>toast('Bağlantı kopyalandı.'),()=>toast(t))}
 else if(b.id=='dkuyg')dunyaUyg($('dkin')?.value)});
let dkBek=null;
V.yer0=()=>{const d=dcoz(dkBek);return`${head('Bir dünya bağlantısı açtınız')}<p>Bağlantıdaki dünya: <b>${dkBek.toUpperCase()}</b>, ${YER[d.yer].n.toLocaleLowerCase('tr')}. Arkadaşınızla aynı başlangıçtan oynarsınız; sonrası kararlarınıza bağlı.</p><p class="hint">Şu anki oyununuz silinmez: yedeklenir, Halkınız → Kaydı taşı altından geri dönebilirsiniz.</p><div class="act"><button data-x="1">Şimdiki oyuna devam</button><button class="y" id="dkbas">Bu dünyada başla</button></div>`};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.id=='dkbas'&&dkBek){const k=dkBek;dkBek=null;dunyaUyg(k)}});
// OYUN SONU YÜZLEŞMESİ: tarihin bedeli ve oyuncunun kendi kararlarının bedeli (Frostpunk: "Değdi mi?")
const buyuk=v=>v>=1e9?(v/1e9).toLocaleString('tr',{maximumFractionDigits:1})+' milyar':v>=1e6?Math.round(v/1e6).toLocaleString('tr')+' milyon':v>=1e3?Math.round(v/1e3).toLocaleString('tr')+' bin':Math.round(v).toLocaleString('tr'),
 ek2=n=>{const w=sonKelime(n),v=[...w].reverse().find(c=>'aeıioöuü'.includes(c)),u={a:'ı',ı:'ı',o:'u',u:'u',e:'i',i:'i',ö:'ü',ü:'ü'}[v],son='aeıioöuü'.includes(w.slice(-1));return'’'+(son?'s':'')+u+'nd'+('aıou'.includes(v)?'a':'e')};
function bedel(){const S=s.st||{},R=verdict(s),A=AIMS.find(a=>a[0]==s.aim),Y=S.y||1,sat=[],yl=v=>Math.round(v).toLocaleString('tr');
 if(S.kul>1000)sat.push(`<b>${buyuk(S.kul)} insan-yılı</b> zorla çalıştırılarak geçti: köleler, borç köleleri, toprağa bağlı köylüler.`);
 if(S.ac>=30)sat.push(`<b>${yl(S.ac)} yıl</b> boyunca, yani tarihinizin %${Math.max(1,Math.round(S.ac/Y*100))}${ek2(Math.max(1,Math.round(S.ac/Y*100)))} halk kıtlık sınırında yaşadı.`);
 if(S.sav>=30)sat.push(`<b>${yl(S.sav)} yıl</b> savaşla geçti.`);
 if(S.vas>=10)sat.push(`<b>${yl(S.vas)} yıl</b> yabancı egemenliği altında haraç ödendi.`);
 const K=(s.dk||[]).map(d=>{const L=fx(s,d.fx||'').filter(([k,o])=>VN[k]&&o!='*').map(([k,,v])=>[k,v*(d.w||1)]),n=L.filter(x=>x[1]<0&&'AHFSE'.includes(x[0])),p=L.filter(x=>x[1]>0);return{d,n,p,c:n.reduce((a,x)=>a+x[1],0)}}).filter(x=>x.n.length).sort((a,b)=>a.c-b.c).slice(0,4);
 const fark=A&&R.sc[A[0]]-R.sc.adil>=20?`<p>Ülkünüz için puanınız <b>${r0(R.sc[A[0]])}</b>, ama en kötü durumdakinin payı <b>${r0(R.sc.adil)}</b>. Bu tarihin bedelini en çok en yoksullar ödedi.</p>`:'';
 if(!sat.length&&!K.length&&!fark)return'';
 return`<h3>Kimin pahasına?</h3>${sat.length?`<ul class="bd">${sat.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${fark}${K.length?`<p style="margin-top:8px"><b>Kendi kararlarınızın bedeli</b></p><ul class="bd">${K.map(({d,n,p})=>`<li>${yilEk(YEARS[d.t],'de')} “${d.l}” dediniz: ${effL(n)}${p.length?`, karşılığında ${effL(p)}`:''}.</li>`).join('')}</ul>`:''}<p class="idea"><b>Değdi mi?</b> Bu soruya oyun puan vermiyor.</p>`}
// SES: dosya yok, her şey WebAudio ile anlık üretilir. Varsayılan kapalı; açılınca çağa göre ortam sesi ve kısa işaretler.
let AC=null,SM=null,amb=null,ambE=-1,crk=null;
const sesAcik=()=>!!UI.ses;
function acx(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();SM=AC.createGain();SM.gain.value=.22;SM.connect(AC.destination)}if(AC.state=='suspended')AC.resume();return AC}
function gurultu(sn=2){const b=AC.createBuffer(1,AC.sampleRate*sn,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function ambDur(){if(amb){const a=amb;amb=null;try{a.g.gain.setTargetAtTime(0,AC.currentTime,.4);setTimeout(()=>a.n.forEach(x=>{try{x.stop()}catch(e){}}),1500)}catch(e){}}clearInterval(crk);crk=null;ambE=-1}
function ambBas(){if(!sesAcik()||!acx()||!s)return;const e=s.era;if(ambE==e&&amb)return;ambDur();ambE=e;const g=AC.createGain();g.gain.value=0;g.connect(SM);g.gain.setTargetAtTime(1,AC.currentTime,1.2);const N=[];
 // rüzgâr: süzgeçli gürültü, yavaş salınan süzgeç
 const w=AC.createBufferSource();w.buffer=gurultu(3);w.loop=true;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=e>4?300:500;bp.Q.value=.8;const wg=AC.createGain();wg.gain.value=e>5?.12:.35;
 const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.07;lg.gain.value=220;lf.connect(lg);lg.connect(bp.frequency);w.connect(bp);bp.connect(wg);wg.connect(g);w.start();lf.start();N.push(w,lf);
 if(e>=5&&e<7){const o=AC.createOscillator(),lp=AC.createBiquadFilter(),og=AC.createGain();o.type='sawtooth';o.frequency.value=55;lp.type='lowpass';lp.frequency.value=180;og.gain.value=.18;o.connect(lp);lp.connect(og);og.connect(g);o.start();N.push(o)}
 if(e>=6){[220,277.2,329.6].forEach((f,i)=>{const o=AC.createOscillator(),og=AC.createGain(),tl=AC.createOscillator(),tg=AC.createGain();o.frequency.value=f*(e>6?1.5:1);og.gain.value=.05;tl.frequency.value=.11+i*.05;tg.gain.value=.035;tl.connect(tg);tg.connect(og.gain);o.connect(og);og.connect(g);o.start();tl.start();N.push(o,tl)})}
 // ateş çıtırtısı: kısa gürültü patlamaları
 if(e<3){const nb=gurultu(.2);crk=setInterval(()=>{if(!amb||document.hidden)return;for(let i=0;i<1+Math.floor(Math.random()*3);i++){const t=AC.currentTime+Math.random()*.4,b=AC.createBufferSource(),hp=AC.createBiquadFilter(),cg=AC.createGain();b.buffer=nb;hp.type='highpass';hp.frequency.value=1800+Math.random()*2000;cg.gain.setValueAtTime(.0001,t);cg.gain.exponentialRampToValueAtTime(.25+Math.random()*.3,t+.004);cg.gain.exponentialRampToValueAtTime(.0001,t+.05);b.connect(hp);hp.connect(cg);cg.connect(g);b.start(t,Math.random()*.1,.06)}},450)}
 amb={g,n:N}}
function nota(f,t,d=.5,v=.35,tip='sine'){const o=AC.createOscillator(),g=AC.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(SM);o.start(t);o.stop(t+d+.05)}
function isaret(tur){if(!sesAcik()||!acx())return;const t=AC.currentTime+.05;
 if(tur=='kotu'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.5);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.7,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.9);o.connect(g);g.connect(SM);o.start(t);o.stop(t+1);nota(73.4,t+.35,.8,.4)}
 else if(tur=='cag')[392,523.3,659.3,784].forEach((f,i)=>nota(f,t+i*.13,.9,.22,'triangle'));
 else{nota(659.3,t,.35,.18,'triangle');nota(784,t+.11,.45,.15,'triangle')}}
function sesTur(e0){if(!sesAcik())return;const L=s.last||{},X=[L.tail||'',...(L.news||[])].join(' ');isaret(s.era>e0?'cag':/çöktü|fethetti|savaş açtı|Salgında|yok oldu|Ordu yönetime/.test(X)?'kotu':'tur');ambBas()}
function sesDegis(){UI.ses=!UI.ses;uiSave();if(UI.ses){acx();ambBas();isaret('tur');toast('Ses açıldı.')}else{ambDur();toast('Ses kapandı.')}document.querySelectorAll('[data-ses]').forEach(b=>b.textContent=UI.ses?'Sesi kapat':'Sesi aç')}
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else if(sesAcik())AC.resume()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.ses)sesDegis()});
// ilk dokunuşta, ses açıksa ortamı başlat (tarayıcılar sesi ancak bir dokunuştan sonra izin verir)
document.addEventListener('pointerdown',()=>{if(sesAcik()&&!amb)ambBas()},{passive:true});
// İÇERİK PAKETLERİ: oyuncu kendi kurucu sorularını JSON olarak ekler (biçim: docs/PAKET.md).
// Model ayarını korumak için yalnız soru eklenir; kanun değiştiren etki (L:) yasak, her etki en çok ±8.
const PKEY='bin-kusak-paket';let PK=null,pkDon=false;
function paketDenetle(j){const H=[];let o;try{o=typeof j=='string'?JSON.parse(j):j}catch(e){return{H:['JSON okunamadı: '+e.message]}}
 if(!o||typeof o!='object')return{H:['Paket bir nesne olmalı.']};const ad=String(o.ad||'').trim().slice(0,40);if(!ad)H.push('"ad" eksik.');const S=Array.isArray(o.sorular)?o.sorular:[];if(!S.length)H.push('"sorular" listesi boş.');if(S.length>60)H.push('En çok 60 soru.');
 const ids=new Set(),Q=[];S.slice(0,60).forEach((q,i)=>{const n='Soru '+(i+1)+': ',id=String(q.id||'').replace(/[^a-z0-9_]/gi,'').slice(0,24);if(!id)H.push(n+'"id" eksik.');else if(ids.has(id))H.push(n+'"id" tekrar ediyor.');ids.add(id);
  if(!THEME[q.tema])H.push(n+'"tema" şunlardan biri olmalı: '+Object.keys(THEME).join(', ')+'.');const a=+q.cagdan,b=+q.caga;if(!(a>=0&&b<=7&&a<=b&&Number.isInteger(a)&&Number.isInteger(b)))H.push(n+'"cagdan" ve "caga" 0 ile 7 arasında tam sayı olmalı, cagdan ≤ caga.');
  for(const k of['soru','metin'])if(!String(q[k]||'').trim())H.push(n+'"'+k+'" eksik.');const O=Array.isArray(q.secenekler)?q.secenekler:[];if(O.length<2||O.length>4)H.push(n+'2 ile 4 seçenek olmalı.');
  const etk=(t,m)=>{t=String(t||'').trim();if(!t)return'';for(const w of t.split(/\s+/)){const k=w.match(/^([FSAHEDM])([+-])(\d+(\.\d+)?)$/);if(!k){H.push(n+m+': "'+w+'" geçersiz. Biçim: A+3 F-2 (F S A H E D M).');continue}if(+k[3]>8)H.push(n+m+': "'+w+'" en çok 8 olabilir.')}return t};
  const o2=O.map((x,j)=>[String(x.ad||'').trim().slice(0,60)||(H.push(n+'seçenek '+(j+1)+' adı eksik.'),'?'),etk(x.bir_kez,'seçenek '+(j+1)+' bir_kez'),etk(x.kalici,'seçenek '+(j+1)+' kalici')]);
  const ag=Math.max(.2,Math.min(3,+q.agirlik||1)),ne=String(q.neden||'').slice(0,200);
  Q.push({id:'pk_'+id,th:q.tema,a,b,n:esc(String(q.soru).slice(0,90)),x:esc(String(q.metin).slice(0,400)),w:()=>ag,why:()=>esc(ne),o:o2.map(([l,f,z])=>[esc(l),f,z]),i:esc(String(q.arastirma||'Bu soru bir oyuncu paketinden geliyor.').slice(0,600)),kan:'Oyuncu paketi, doğrulanmadı',q:1,pk:esc(ad)})});
 return{H,P:{ad:esc(ad),yazar:esc(String(o.yazar||'').slice(0,40)),Q,ham:o}}}
function paketKur(){const i=EV.findIndex(e=>e.pk);if(i>=0)for(let k=EV.length-1;k>=0;k--)if(EV[k].pk)EV.splice(k,1);PK=null;let j=null;try{j=localStorage.getItem(PKEY)}catch(e){}if(!j)return;const r=paketDenetle(j);if(r.H.length)return;PK=r.P;EV.push(...PK.Q)}
paketKur();
const ORNEK={ad:'Örnek paket',yazar:'Adınız',sorular:[{id:'su_hakki',tema:'ortak',cagdan:2,caga:5,soru:'Kuraklıkta kuyu kimin?',metin:'Yağmur iki yıldır yağmadı. Köyün tek derin kuyusu bir ailenin tarlasında.',neden:'Kuraklık uzadı.',agirlik:1.2,secenekler:[{ad:'Herkes sırayla çeker',kalici:'S+3 A+2',bir_kez:'F-2'},{ad:'Sahibi satar',kalici:'F+2 A-4',bir_kez:''},{ad:'Yönetim dağıtır',kalici:'D+3 H-2',bir_kez:''}],arastirma:'Elinor Ostrom ortak kaynakların, kullananların kendi koyduğu kurallarla uzun süre yönetilebildiğini gösterdi (Governing the Commons, 1990).',kanit:'Güçlü: çok sayıda saha çalışması'}]};
V.paket=()=>`${head('İçerik paketi',0)}<p>Kendi kurucu sorularınızı ekleyebilirsiniz. Paket soruları oyunda “oyuncu paketi, doğrulanmadı” diye işaretlenir. Kanun değiştiremez, her etki en çok ±8 olur; böylece modelin tarih ayarı bozulmaz.</p>${PK?`<div class="pv">Yüklü paket: <b>${PK.ad}</b>${PK.yazar?`, ${PK.yazar}`:''}. ${PK.Q.length} soru.</div>`:'<p class="hint">Şu an yüklü paket yok.</p>'}<label>Paket (JSON)<textarea id="pkin" rows="7" spellcheck="false" placeholder='{"ad": "...", "sorular": [...]}'></textarea></label><input type="file" id="pkdosya" accept=".json,application/json" hidden><p class="lks"><button class="lk" id="pkdos">Dosyadan seç</button><button class="lk" id="pkorn">Örnek paketi doldur</button>${PK?'<button class="lk" id="pksil">Paketi kaldır</button>':''}</p><div id="pkerr" class="al bad" hidden></div><div class="act"><button id="pkkap">Kapat</button><button class="y" id="pkyuk">Paketi yükle</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!s)return;
 if(b.dataset.paket){pkDon=view?.t=='yer';shut();open({t:'paket'})}
 else if(b.id=='pkkap'){shut();if(pkDon||s.ph=='yer')show({t:'yer'})}else if(b.id=='pkorn'){$('pkin').value=JSON.stringify(ORNEK,null,2)}
 else if(b.id=='pkdos'){$('pkdosya').click()}
 else if(b.id=='pksil'){try{localStorage.removeItem(PKEY)}catch(x){}paketKur();show({t:'paket'},1);toast('Paket kaldırıldı.')}
 else if(b.id=='pkyuk'){const t=$('pkin').value,r=paketDenetle(t),E=$('pkerr');if(r.H.length){E.innerHTML='<b>Paket yüklenemedi</b><ul>'+r.H.slice(0,8).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';E.hidden=false;return}try{localStorage.setItem(PKEY,JSON.stringify(r.P.ham))}catch(x){}paketKur();show({t:'paket'},1);toast(PK.Q.length+' soru eklendi. Uygun çağ gelince gündeme düşer.')}});
document.addEventListener('change',e=>{if(e.target.id!='pkdosya')return;const f=e.target.files?.[0];if(!f)return;f.text().then(t=>{$('pkin').value=t})});
