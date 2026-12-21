function pins(){if(!s)return;const hide=s.ph=='yer';$('pins').hidden=$('zoom').hidden=hide;if(hide)return;
 const rr=['rules','feed'].map(i=>$(i)).filter(e=>!e.hidden).map(e=>e.getBoundingClientRect());for(const b of $('pins').children){const d=b.dataset;let X,Y;if(d.p){const r=regs(s,+d.p+1)[0];if(r==null)continue;X=R_(r).x;Y=R_(r).y-52}else if(d.ev){X=CX+10;Y=CY-190}else{const a=ANC[d.r];X=CX+a[0];Y=CY+a[1]-({yon:40+(100-s.A)*.3,ina:s.era>1?34:26,gec:0,dog:20}[d.r]??32)}
  let[x,y]=px(X,Y);const w=b.offsetWidth,h=b.offsetHeight;if(x>0&&x<vw)x=Math.max(w/2+4,Math.min(vw-w/2-4,x));for(const r of rr)if(x+w/2>r.left&&x-w/2<r.right&&y>r.top&&y-h<r.bottom)x=r.left>vw/2?r.left-w/2-6:r.right+w/2+6;b.style.transform=`translate(${Math.round(x-w/2)}px,${Math.round(y-h)}px)`;b.style.visibility=(!lab&&!d.ev)||(d.r&&cam.z<.58)||y-h<top0-4||y>vh-bot0+10||x<-w||x>vw+w?'hidden':'visible'}}

// --- üst ve alt çubuk
function hud(){const yer=s.ph=='yer',K=KW(),t=target(s),br=breakAt(s),R=regs(s).length,rm=room(s),ov=over_(s),KN=cap(s),pen=popPen(t);
 $('year').textContent=yer?'Bin Kuşak':yr(Math.min(s.t,YEARS.length-1));$('sub').innerHTML=yer?'İlk insandan geleceğe':`${ERAS[s.era].n}${s.era<7&&!s.over?`, sonraki çağa ~${eraLeft(s)} tur`:''}`;
 const mar=s.M-br;$('hud').innerHTML=`<button id="g-M" data-v="M" class="${mar<3?'bad':mar<14?'mid':''}"><span>${s.vas?'Boyunduruk altında':'Halk '+mood(s)}</span><b>${r0(s.M)}</b><em class="m"><s style="width:${s.M}%"></s><u style="left:${br}%"></u></em></button><button id="g-N" data-v="N" class="${pen<=-20?'bad':pen<=-6?'mid':''}" aria-label="Nüfus ${num(s.N)}, topraklarınız ${num(KN)} kişi besliyor"><span>Nüfus</span><b style="display:block;margin:0">${num(s.N)}</b><em class="m"><s style="width:${Math.min(100,s.N/KN*50)}%"></s><u style="left:50%"></u></em></button>${s.era?`<button id="g-D" data-v="D" class="${ov?'bad':''}"><span>Bölge</span><br><b style="margin:0">${R} / ${ov?capR(Math.max(s.D,t.D.v)+4):Math.max(rm,R)}</b></button>`:''}`;
 $('sg').innerHTML=['F','S','A','E','H'].filter(vis).map(k=>{const d=t[k].v-s[k];return`<button id="g-${k}" data-v="${k}" class="${s[k]<25?'bad':''}"><span>${VN[k]}</span><b>${r0(s[k])}${Math.abs(d)>=4?`<i aria-label="${d>0?'yükseliyor':'düşüyor'}">${d>0?'▲':'▼'}</i>`:''}</b><em class="m"><s style="width:${s[k]}%"></s><u style="left:${cl(t[k].v,0,98)}%"></u></em></button>`}).join('');$('hud').hidden=$('sg').hidden=yer;
 rulesPanel();feedPanel();$('pins').innerHTML=s.P.map((p,i)=>p.met&&!p.dead?`<button class="hk" data-p="${i}">${p.n}<small>${p.war?'savaştasınız':p.ally?'müttefik':p.trade?'ticaret':p.rel<-25?'gergin':p.rel>25?'dost':'komşu'}</small></button>`:'').join('')+(s.over?'':`<button id="ev" data-ev="1" class="${s.pick!=null?'ok':''}">${evn()}${s.pick!=null?`<small>${opts()[s.pick][0]}</small>`:''}</button>`);
 const pl=[];if(s.chg)pl.push(`<span>${K.a} değişiyor: ${low(lname(s.laws[s.chg.k],s.era))}</span><button id="undo">Geri al</button>`);if(s.act)pl.push(`<span>${actName(s.act)}</span><button id="unact">Geri al</button>`);const ask=!s.over&&!yer&&s.pick==null&&s.t>0,A=!pl.length&&!yer&&!ask?advise(s):null;if(ask){const l=leaning(s);pl.unshift(`<span><b>${evn()}</b> ${l?`Karışmazsanız toplum ${l.gap<1.5?'büyük olasılıkla ':''}“${tx(s,evo(s).o[l.i][0])}” diyecek${l.gap<1.5?', ama görüşler bölünmüş':''}.`:'Karışmazsanız halk şimdilik ülküsüz yürür.'}</span><button id="evb">Karar ver</button>`)}if(A)pl.push(`<span>${A.t}</span>${A.go?'<button id="adv">Bak</button>':''}`);adv_=A;if(!yer&&!s.over&&s.t>0)pl.unshift(trendLine(t));
 $('plan').innerHTML=pl.map(x=>`<div>${x}</div>`).join('');$('plan').hidden=!pl.length;const tab=(i,n,d,em)=>{$(i).innerHTML=`${n}<small>${d}</small>${em?`<em>${em}</em>`:''}`};const I=Object.keys(s.ideas),nf=I.filter(k=>!(s.sawI||[]).includes(k)).length;tab('by','Yönetim',s.over?'incele':[canLaw()&&K.p.toLocaleLowerCase('tr'),s.t>=4&&I.length&&'fikir',s.era&&'dünya'].filter(Boolean).join(', ')||'halkınız',nf);$('by').hidden=s.t<1;
 {const y=(YEARS[s.t+1]-YEARS[s.t]).toLocaleString('tr')+' yıl ilerle';$('go').innerHTML=s.over?'Bilanço':s.t==0&&s.pick==null?'Kararı ver':s.pick==null&&!s.chg&&!s.act?`${y}<small>karışmadan</small>`:y}$('ff').hidden=s.over||s.t<3||yer||s.pick!=null||!!s.chg||!!s.act;$('bot').style.visibility=yer?'hidden':'';
 const b=$('bot').offsetHeight,t1=$('top').offsetHeight;if(b!=bot0||t1!=top0)size();else pins();coach()}
let adv_=null;
// Panellerin açık/kapalı durumu oyun kaydından ayrı tutulur
const UI=(()=>{try{return JSON.parse(localStorage.getItem('bin-kusak-ui'))||{}}catch(e){return{}}})(),uiSave=()=>{try{localStorage.setItem('bin-kusak-ui',JSON.stringify(UI))}catch(e){}};
// Sol üst: halkın kuralları (her alanın bugünkü düzeni)
function rulesPanel(){const P=$('rules'),hide=s.ph=='yer';P.hidden=hide;if(hide)return;const c=UI.rc??false,n=guards(s).length,ok=canLaw()&&!s.over;
 P.toggleAttribute('data-c',c);P.innerHTML=`<button class="hh" id="rtog" aria-expanded="${!c}"><span>${KW().p}</span><small>${s.era||s.t>=2?`${innerWidth<=560?'':'ana kural '}${n}/${MAXG} `:''}${c?'▸':'▾'}</small></button><div class="rl">${SLOTS.filter(x=>open_(s,x[0])).map(x=>{const k=x[0],g=s.guard[k];return`<button id="p-${k}" data-r="${k}" class="${g?'ana':''} ${s.chg?.k==k?'chg':''} ${fresh_.includes(k)?'new':''}" ${ok?'':'disabled'} title="${x[2]}"><span>${x[1]}</span><b>${lname(s.laws[k],s.era)}${s.chg?.k==k?' ✓':''}</b>${g?`<i>%${r0(s.imp[k])}</i>`:''}</button>`}).join('')}</div>`}
// Sağ alt: olay akışı. Sizin halkınızın ve komşuların yaptıkları, en yenisi üstte.
function feedPanel(){const P=$('feed'),hide=s.ph=='yer'||!s.log.length;P.hidden=hide;if(hide)return;const c=UI.fc??innerWidth<=560,met=s.P.filter(p=>p.met);
 const dot=x=>{const p=met.find(p=>x.includes(p.n));return p?`<i class="dot" style="background:${p.c}"></i>`:''};
 const L=s.log.slice(0,40).flatMap(l=>[`<li class="h"><b>${yr(l.t)}</b>${l.head}.</li>`,...(l.tail?[`<li class="n x">${l.tail}</li>`]:[]),...l.news.map(x=>`<li class="n">${dot(x)}${x}</li>`)]);
 const last=s.log[0],lt=last.tail||last.news.find(x=>met.some(p=>x.includes(p.n)))||last.news[0]||last.head;
 P.toggleAttribute('data-c',c);P.innerHTML=`<button class="hh" id="ftog" aria-expanded="${!c}"><span>Olaylar</span><small>${yr(last.t)} ${c?'▴':'▾'}</small></button><div class="last">${dot(lt)}${lt}</div><ol>${L.join('')}</ol>`}
// Nüfusun geçime etkisi (gidişattaki toprak kalemi)
const popPen=t=>(t.F.L.find(x=>x[0]=='Toprağı aşan nüfus'||x[0]=='Dışarıya bağımlı gıda')||[0,0])[1];
// Ana ekranın gidişat satırı: en çok değişecek iki gösterge ve her birinin en büyük nedeni (target() üzerinden)
// Nedenler listesindeki etiketi cümlede özne olacak bir ad öbeğine çevirir
const ACC={F:'geçimi',S:'birliği',A:'adaleti',E:'doğayı',H:'özgürlüğü',D:'devleti',M:'rızayı'},up=x=>x.replace(/^./,c=>c.toLocaleUpperCase('tr')),
 why=l=>{let m;if(l.startsWith('Karar: ')){const th=Object.keys(s.marks||{}).find(k=>markL(s.marks[k])==l);return th?low(THEME[th])+' kararı':'kararınız'}if(m=l.match(/^(“.*”) (destekliyor|karşı)$/))return m[1]+' düşüncesi';if(m=l.match(/^(Uyum|Çelişki): (.*)$/))return m[2]+(m[1]=='Uyum'?' uyumu':' çelişkisi');if(m=l.match(/^(.*) \(eski uygulama\)$/))return'eski '+low(m[1])+' uygulaması';if(/ana kuralınız\)$/.test(l))return low(l.replace(/ \(ana kuralınız\)$/,''))+' (ana kuralınız)';return low(l)};
function trendLine(t){const M=['F','S','A','E','H'].filter(vis).map(k=>({k,d:t[k].v-s[k]})).filter(x=>Math.abs(x.d)>=4).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,2);
 if(!M.length)return'<span><b>Gidişat:</b> göstergeler bu düzenle yerinde duruyor.</span>';
 const T=M.map(({k,d})=>{const r=t[k].L.filter(x=>x[0]!=EN[k]&&x[1]*d>0).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0];return{k,d,r:r&&why(r[0])}});
 if(T.length==2&&T[0].r&&T[0].r==T[1].r)return`<span><b>Gidişat:</b> ${up(T[0].r)} ${T.map(x=>ACC[x.k]+' '+(x.d>0?'yükseltiyor':'düşürüyor')).join(', ')}.</span><button data-v="${M[0].k}">Neden?</button>`;
 const Z=T.map(({k,d,r})=>r?`${up(r)} ${ACC[k]} ${d>0?'yükseltiyor':'düşürüyor'}`:`${VN[k]} ${d>0?'yükseliyor':'düşüyor'}`);
 return`<span><b>Gidişat:</b> ${Z.join('; ')}.</span><button data-v="${M[0].k}">Neden?</button>`}
// --- Rehber: her kural ilk gerektiği anda, tek tek anlatılır
const COACH=[
 ['ilk',()=>s.t==0&&s.pick==null,'#ev','Onlar yaşar, siz ana kuralı koyarsınız','Ateş başında 320 kişi. Siz olmasanız da avlanır, çoğalır, kavga eder ve karar verirler. Siz yalnızca gidişatı değiştirecek ana kuralları koyarsınız. İlk soru için kırmızı işarete dokunun. Oyunun bütün kuralları sağdaki ? düğmesinde.',1],
 ['ilerle',()=>s.t==0&&s.pick!=null,'#go','Zamanı ilerletin','Kararınız hazır. Zamanı ilerletene kadar değiştirebilirsiniz.',1],
 ['uc',()=>s.t==1,'#sg','Dört şeye bakın','Geçim, birlik, adalet ve özgürlük. Sarı çubuk bugünü, beyaz çizgi bu düzenle nereye gittiğini gösterir. Üstüne dokununca nedenlerini görürsünüz.'],
 ['riza',()=>s.t==1,'#g-M','Hepsi rızaya çıkar','Halk düzeni haklı bulursa sizi taşır. Rıza çizginin altında iki tur kalırsa isyan çıkar ve düzen çöker.'],
 ['tore',()=>s.t>=2&&canLaw(),'#rules','Ana kural koyabilirsiniz','Sol üstteki listede halkınızın kuralları duruyor. Töreleri toplum kendisi de değiştirir. Birine dokunup siz koyarsanız ana kural olur: korunur, ama devletin gücü ve toplumun desteği kadar uygulanır. Aynı anda en çok dört ana kuralınız olabilir.'],
 ['birak',()=>s.t>=3&&s.pick==null,'#go','Karışmak zorunda değilsiniz','Karar vermezseniz soruyu toplum kendi güç dengesine göre çözer. » düğmesi, önemli bir şey olana kadar zamanı akıtır.'],
 ['danisman',()=>s.t>=2&&!$('plan').hidden,'#plan','Danışmanınız','Bu satır en önemli sorunu ve bir çözümü söyler. Uymak zorunda değilsiniz, her önerinin bir bedeli vardır.'],
 ['fikir',()=>s.t>=4&&Object.keys(s.ideas).length>0,'#by','Halk düşünüyor','Yönetim panelinin Fikirler sekmesinde. Toplumda en çok üç düşünce yarışır. Yaygın düşünceye uyan kanun rıza getirir, ters düşen götürür.'],
 ['tohum',()=>s.era>=1,'#g-D','Topraklar ve devlet','İkinci sayı, devletinizin kaç bölge yönetebildiğidir. Onu aşmadan yayılın. Yerleşmeden önce oyun size taşıyıp taşıyamayacağınızı söyler.'],
 ['nufus',()=>s.t>=3,'#g-N','Nüfus ve toprak','Beyaz çizgi topraklarınızın besleyebildiği nüfustur. Nüfus onu aşarsa geçim düşer. Geçim 40’ın altına inerse nüfus azalır, üstündeyse büyür. Sınırı yeni bölge, daha verimli geçim yolu ve sağlıklı doğa yükseltir.'],
 ['doga',()=>s.era>=1,'#g-E','Doğa artık sizin elinizde','Ekip biçtikçe toprak yorulur. Yorgun toprak daha az insanı besler.'],
 ['yazi',()=>s.era>=2,'#rules','Haklar ve ortak hizmet','Yazıyla birlikte iki yeni kanun alanı açıldı. İnsanların özgürlük beklentisi bundan sonra her çağda artar.'],
 ['celiski',()=>s.era>=2&&clashes(s).length>0,'#g-M','Kanunlarınız çelişiyor','Birbirini tutmayan kanunlar rızayı düşürür. Ayrıntısı için rızaya dokunun.']];
let co=null;function coach(){document.querySelectorAll('.glow').forEach(e=>e.classList.remove('glow'));const C=$('coach');co=null;if(!s||s.ph||view||s.over||s.noco){C.hidden=true;return}
 s.co=s.co||{};co=COACH.find(c=>!s.co[c[0]]&&c[1]());if(!co){C.hidden=true;return}const el=document.querySelector(co[2]);el?.classList.add('glow');C.innerHTML=`<b>${co[3]}</b><p>${co[4]}</p><div>${co[5]?'':'<button class="y" id="cok">Anladım</button>'}<button id="cno">Rehberi kapat</button></div>`;C.hidden=false;C.style.bottom=bot0+12+'px'}

// --- pencereler
const head=(t,x=1)=>`<div class="hd"><h2 id="h" tabindex="-1">${t}</h2>${x?'<button data-x="1" aria-label="Kapat">×</button>':''}</div>`,close_='<div class="act"><button data-x="1">Kapat</button></div>';
const relT=r=>r<-50?'düşmanca':r<-20?'gergin':r<20?'mesafeli':r<50?'dostça':'çok yakın';
