function fresh(seed,yer='yamac',ad='Bin Kuşak halkı'){seed=seed>>>0||1;const s={v:2,cal:3,seed,seed0:seed,yer,ad,t:0,era:0,N:yer=='kiyi'?420:320,F:56,S:62,A:78,H:64,E:92,D:8,M:62,B:0,C:0,conq:0,laws:{pay:'esit',yon:'meclis',ina:'ata',gec:'avci',dog:'serbest',sin:'evlilik',hak:'tore',hiz:'usta'},chg:null,pick:null,act:null,tut:{},marks:{},imp:{},prac:{},hab:{},guard:{},el:0,ideas:{},known:{},ev:null,seen:{},aim:null,warn:0,col:0,hist:[],log:[],eraAt:[0],why:{},last:null,over:''};
 const W=world(seed,yer);s.own=W.R.map(()=>-1);s.own[W.home]=0;
 const far=W.R.map((a,i)=>[i,Math.hypot(a.x-W.R[W.home].x,a.y-W.R[W.home].y)]).filter(a=>a[0]!=W.home&&!W.R[W.home].adj.includes(a[0])).sort((a,b)=>b[1]-a[1]);const used=[];
 s.P=PEOPLES.map((p,i)=>{let h=far.find(a=>!used.some(u=>W.R[u].adj.includes(a[0])||u==a[0]))||far.find(a=>!used.includes(a[0]))||[W.R.findIndex((_,k)=>k!=W.home&&s.own[k]<0)];h=h[0];used.push(h);s.own[h]=i+1;return{n:p[0],c:p[1],ch:p[2],rel:p[2]=='tuccar'?15:p[2]=='savasci'?-15:0,pw:26+rnd(s)*12,era:0,met:false,war:0,fr:0,ally:false,trade:false,dead:false}});
 for(const k in s.laws){s.imp[k]=92;s.prac[k]=s.laws[k]}draw(s);return s}
// --- Yardımcılar
const open_=(s,slot)=>SLOTS.find(x=>x[0]==slot)[3]<=s.era;
const regs=(s,i=0)=>s.own.map((o,k)=>o==i?k:-1).filter(k=>k>=0);
const lawOn=(s,id)=>s.laws[LAW[id].slot]==id&&open_(s,LAW[id].slot);
const active=s=>SLOTS.filter(x=>open_(s,x[0])).map(x=>s.laws[x[0]]);
// [kanun, ağırlık]: kâğıttaki kural ile sahadaki eski uygulamanın karışımı
const parts=s=>SLOTS.filter(x=>open_(s,x[0])).flatMap(([k])=>{const i=(s.imp?.[k]??92)/100,o=s.prac?.[k];return o&&o!=s.laws[k]&&i<.97?[[s.laws[k],i],[o,1-i]]:[[s.laws[k],1]]});
// Bölge başına kişi: yaklaşık 40.000 km² için avcı-toplayıcıda 0,05, ilk çiftçide 1, sanayi öncesi tarımda 7-25, bugün 150 kişi/km²
const KB=[3000,40000,220000,400000,620000,1300000,1600000,2100000];
// Sanayi çağında verim artışı: gübre, makine ve yeni tohumla aynı toprak daha çok insan besler. Dünya tahıl verimi 1950-2000 arasında yaklaşık 2,6 katına çıktı (FAO).
const YLD=[[1800,1],[1900,1.4],[1950,1.7],[2000,2.8],[2050,3],[2235,3.1]];
const yld=y=>{if(y<=YLD[0][0])return 1;for(let i=1;i<YLD.length;i++){const[a,u]=YLD[i-1],[b,v]=YLD[i];if(y<=b)return u+(v-u)*(y-a)/(b-a)}return YLD[YLD.length-1][1]};
// Toprağın beslediği nüfusun çarpanları. cap() bunları çarpar; ekran aynı çarpanları gösterir.
function capF(s,L){const W=wo(s),one=id=>{const k=+(LAW[id].fx.match(/K\*([\d.]+)/)||[0,1])[1];let y=1;if(id=='avci')y=s.yer=='kiyi'?2:1;if(id=='kok')y=s.yer=='orman'?1.6:.72;if(id=='tahil'||id=='sulama')y=s.yer=='orman'?.8:s.yer=='kiyi'?.9:1;return(s.era?k:1)*y};
 const R=regs(s),a=R.reduce((t,i)=>t+W.R[i].k,0),i=(s.imp?.gec??92)/100,o=s.prac?.gec,m=L?one(L):o&&o!=s.laws.gec&&i<.97?one(s.laws.gec)*i+one(o)*(1-i):one(s.laws.gec);
 return{base:KB[s.era],yl:s.era>4?yld(YEARS[s.t]??2235):1,m,a,n:R.length,e:.5+.5*Math.min(1,s.E/70),c:1-Math.min(.35,s.C*.07),cf:s.cf||1}}
function cap(s,L){const f=capF(s,L);return f.base*f.yl*f.m*Math.pow(f.a,.95)*f.e*f.c*f.cf}
// Kaç bölge yönetilebilir? Hem bugünkü güce hem gidişata bakar, küçüğünü alır: ekrandaki "yeterli" sözü sonradan bozulmaz.
const capR=D=>1+Math.floor(D/13);
const room=s=>capR(Math.min(s.D,target(s).D.v)-(s.yonAt!=null||s.t>4?3.5:0));
// Yönetilemeyen bölge sayısı. Geçici sarsıntıda değil, düzenin kendisi yetmediğinde oluşur.
const over_=s=>Math.max(0,regs(s).length-capR(Math.max(s.D,target(s).D.v)+4));
const live_=(s,id)=>lawOn(s,id)&&(s.imp?.[LAW[id].slot]??92)>=40,clashes=s=>CLASH.filter(c=>live_(s,c[0])&&live_(s,c[1])),fits=s=>FIT.filter(c=>live_(s,c[0])&&live_(s,c[1]));
// --- TOPLUM: dört grubun çıkarı ve gücü. Oyuncu karar vermezse kararı bu güç dengesi verir.
// Çıkarlar, kanunun göstergelere etkisi üzerinden hesaplanır (A adalet varlıklıların zararına, üretenlerin yararına vb.).
const GRP={halk:{n:'Üretenler',x:'Çiftçi, işçi, zanaatkâr',w:{A:1,F:.8,H:.5,S:.3,D:-.2}},seckin:{n:'Varlıklılar',x:'Toprak ve sermaye sahipleri',w:{A:-1,F:.7,D:.25,H:.2,S:.1}},bilen:{n:'İnanç ve bilgi çevresi',x:'Büyücü, rahip, öğretmen, bilim insanı',w:{S:.6,H:.35,A:.25,B:1.6}},gorev:{n:'Askerler ve memurlar',x:'Yönetimin eli ayağı',w:{D:1,S:.4,H:-.4,F:.25}}};
// Dağınık köylü zor örgütlenir, bu yüzden üretenlerin gücü tarım devletlerinde düşer, sanayi ve kentle geri gelir.
function power(s){const e=s.era,p={halk:(.3+s.S/330+s.H/260)*[1,.9,.6,.5,.52,.72,1.25,1.2][e],seckin:(.2+(100-s.A)/95)*[.15,.45,1.15,1.35,1.3,1.1,.8,.85][e]+(s.el||0)/300,bilen:[.22,.26,.32,.36,.38,.3,.34,.36][e],gorev:(.12+s.D/105)*[.3,.6,1,1,1,1,.9,.9][e]},t=p.halk+p.seckin+p.bilen+p.gorev;for(const k in p)p[k]/=t;return p}
// Komşu baskısı: zayıf devletler yutulduğu için tarım çağlarında herkes güçlü devlete bir ölçüde razı olur (Turchin).
const threat=s=>[0,.05,.3,.34,.28,.22,.12,.1][s.era]*(s.P.some(p=>p.war)?1.6:1)*cl((62-s.D)/35,0,1);
// Özgür olmayanların payı (köle, borç kölesi, toprağa bağlı köylü)
function kulT(s){const e=s.era,L=s.laws;if(e<2)return 0;if(e>5)return L.pay=='kole'?20:1;let v=[0,0,7,12,10,7][e]+(L.pay=='kole'?22:0)+(L.gec=='malikane'?18:0)+(L.sin=='savasci'?4:0)+(L.yon=='imparator'||L.yon=='kral'?2:0)+Math.min(8,s.conq*2)+(35-s.A)*.12;if(L.pay=='ortakmal')v-=5;if(L.pay=='hayir')v-=2;if(L.hak=='esithak'||L.hak=='esitkad')v-=16;if(e==5)v-=3*dT(s,s.eraAt[5]??s.t);return cl(v,0,45)}
// Bir etki dizisinin gruba yararı
function util(s,g,str,id){const w=GRP[g].w;let u=0;for(const[k,o,v]of fx(s,str||'')){if(o=='*'){if(k=='w')u+=(v-1)*(g=='gorev'?22:4)*(s.P.some(p=>p.war||p.met&&p.rel<-20)?1.6:.7);continue}if(k=='L'){const l=lawFrom(s,v);if(l)u+=util(s,g,LAW[l].fx,l)-util(s,g,LAW[s.laws[LAW[l].slot]].fx,s.laws[LAW[l].slot]);continue}if(k.startsWith('i:'))continue;if(k=='M')u+=v*(g=='gorev'?.5:.25);else if(k=='E')u+=v*(s.E<45?.45:.08)*(g=='halk'||g=='bilen'?1:.4);else if(k=='N')u+=v*.5;else if(w[k])u+=v*w[k]}
 if(id&&LAW[id].slot=='gec'){const r=cap(s,id)/Math.max(1,cap(s));u+=cl(Math.log(r)*(s.era>4?38:24),-28,28)*(w.F||.3)*(s.N/cap(s)>.6?1.5:.8)}
 if(id&&(g=='halk'||g=='bilen'))for(const k in s.ideas){if(IDEA[k].pro.includes(id))u+=s.ideas[k]*.16;if(IDEA[k].con.includes(id))u-=s.ideas[k]*.2}
 return u}
const support=(s,str,id,p=power(s))=>{const q=threat(s);return Object.keys(GRP).reduce((a,g)=>a+p[g]*util(s,g,str,id),0)+(q?fx(s,str||'').reduce((a,[k,o,v])=>a+(k=='D'?v*q:k=='w'?(v-1)*18*q:0),0):0)};
// Kurumlar birbirini çeker: tahıl vergiyi kolaylaştırır, büyük ölçek ortak mülkiyeti zorlaştırır, çelişen kurumlar birbirini iter.
const okul_=s=>live_(s,'okul');
const FREE=/^(yurttas|anayasa|demok)$/,isFree=s=>FREE.test(s.laws.yon);
// Demokrasinin dayanıklılığı: geçim, eğitim, adalet ve rıza korur; yoksulluk, seçkin çekişmesi ve savaş yıpratır (Przeworski, Boix, Svolik).
const demR=s=>cl(.5+(58-s.F)*.035+(38-s.A)*.015+(50-s.M)*.035+(s.el||0)*.02-(live_(s,'okul')?.35:0)+(s.P.some(p=>p.war)?.4:0)-Math.min(.4,dT(s,s.yonAt||0)*.05),.04,3);
function match(s,slot,id){let v=0;if(s.era>4&&slot=='yon'){if(id=='anayasa'||id=='demok')v-=cl((62-s.A)*.22+(60-s.F)*.12+(okul_(s)?0:3),0,14)-(s.era>5?15:0);if(id=='parti')v+=(s.M<45?4:0)-(s.era>5?12:0);if(s.era==5&&FREE.test(id)){const y=YEARS[s.t];v-=y<1840?10:y<1900?5:-6}}if(slot=='hak'&&s.era>1){if(id=='baba')v+=[0,0,9,13,12,9,-1,-9][s.era]+(/tahil|sulama|nobet|malikane/.test(s.laws.gec)?3:0)-(okul_(s)?5:0);if(id=='yurth'&&!isFree(s))v-=s.era>4?3:7;if(id=='dinh'&&s.laws.ina=='resmi')v+=4;if(id=='esitkad')v-=[0,0,0,0,0,14,0,-3][s.era]}for(const c of FIT)if(c[0]==id&&lawOn(s,c[1])||c[1]==id&&lawOn(s,c[0]))v+=3;for(const c of CLASH)if(c[0]==id&&lawOn(s,c[1])||c[1]==id&&lawOn(s,c[0]))v-=4;if(id=='ortakmal'&&s.era>1)v-=3.5*(s.era-1);if(id=='kole'&&s.era>4)v-=4*dT(s,s.eraAt[5]??s.t)+(s.era>5?40:0);if(id=='artan')v-=[0,0,0,0,0,0,7,13][s.era];if(id=='petrol')v+=26;if(id=='fabrika'&&s.era>5)v-=4+2*dT(s,s.eraAt[6]??s.t);if(id=='parti')v+=6;if(id=='temiz'&&s.era==6)v-=3;if(id=='asar'&&/tahil|sulama|nobet/.test(s.laws.gec))v+=2;return v}
// Alandaki her seçeneğe toplumun desteği. Yürürlükteki düzene alışkanlık payı eklenir.
function stand(s,slot){const p=power(s);return options(s,slot).filter(id=>!unlocked(s,id)).map(id=>({id,v:support(s,LAW[id].fx,id,p)+match(s,slot,id)+(s.laws[slot]==id?4+Math.min(12,(s.hab?.[slot]||0)*1.5):0)})).sort((a,b)=>b.v-a.v)}
// Kanun ne ölçüde uygulanır? Devletin gücü artırır, toplumsal normla çatışma düşürür (Acemoğlu ve Jackson).
/* Zorluk tarihi değiştirmez, oyuncunun gücünü değiştirir: zor oyunda toplum ana kurallarınıza daha çok direnir */
function expect(s,slot,id){const L=stand(s,slot),me=L.find(x=>x.id==id)||{v:-20},top=L[0]||{v:0};return cl(74+s.D*.24+(me.v-top.v)*2.1-(s.zor>1&&s.guard[slot]&&s.laws[slot]==id?20:0),12,100)}
const who=(s,str,id)=>{const p=power(s);return Object.keys(GRP).map(g=>[g,util(s,g,str,id)]).map(([g,u])=>({g,u,p:p[g]}))};
// Bir soruda toplum kendi haline kalırsa ne seçer? split: ilk iki seçenek arasındaki fark küçükse toplum bölünmüştür.
function leaning(s){if(s.ev=='ulku')return null;const e=evo(s),p=power(s),L=e.o.map((o,i)=>({i,v:support(s,(o[1]||'')+' '+(e.q?o[2]||'':''),null,p)})).sort((a,b)=>b.v-a.v);return{i:L[0].i,gap:L[0].v-(L[1]?.v??0),L}}
// --- İKLİM: gerçek takvimin bilinen büyük dalgalanmaları. Bölgeye göre şiddeti değişir.
const CLIM=[[-27000,-17000,.74,'Buzul Çağı’nın en soğuk dönemi'],[-10900,-9700,.84,'Genç Dryas soğuğu'],[-9700,-6200,1.06,'Ilık ve yağışlı Holosen başlangıcı'],[-6200,-6000,.88,'8,2 bin yıl öncesinin ani soğuması'],[-2200,-1900,.86,'4,2 bin yıl öncesinin kuraklığı'],[-1250,-1000,.86,'Geç Tunç Çağı kuraklığı'],[-200,250,1.04,'Ilıman Roma dönemi'],[536,660,.87,'536 sonrası soğuma'],[950,1250,1.04,'Orta Çağ ılıman dönemi'],[1560,1715,.89,'Küçük Buzul Çağı’nın doruğu']];
function climate(s,t=s.t){const a=YEARS[t],b=YEARS[t+1]??a+30,len=b-a;let f=1,n='',best=0;for(const[x,y,k,l]of CLIM){const ov=Math.max(0,Math.min(b,y)-Math.max(a,x))/len;if(ov<=0)continue;const sev=(s.yer=='orman'||s.yer=='kiyi')&&k<1&&a>-9000?.45:1;f+=(k-1)*Math.min(1,ov*1.4)*sev;if(ov>best){best=ov;n=l}}return{f,n:best>.18?n:''}}
// --- Gidişat: her göstergenin yöneldiği düzey ve nedenleri
const BASE={S:[58,52,45,43,43,44,45,46],A:[71,54,47,43,43,39,42,40],H:[60,55,47,45,46,49,55,55],E:[90,90,90,90,90,90,90,90],D:[6,16,27,33,37,44,50,54]};
const EN={F:'Çağın temel geçimi',S:'Çağın ortak bağları',A:'Çağın servet birikimi',H:'Çağın alışkanlıkları',E:'Kendi halindeki doğa',D:'Çağın yönetim araçları'};
// Kurucu bir kararın bugün gidişata kattığı: iki çağ geçince etkisi azalır, yarım uygulanan karar yarım etki eder.
/* Kurucu kararın gerekçe satırı: soru ve verilen yanıt */const markL=m=>{const e=EV.find(x=>x.id==m.q);return'Karar: '+(e?e.n+(e.n.endsWith('?')?' ':': '):'')+m.l};
const markFx=(s,m)=>{const f=(s.era-m.era>1?.6:1)*(m.w||1);return fx(s,m.fx).filter(([k,o])=>VN[k]&&o!='*').map(([k,o,v])=>[k,v*f*(k=='D'?.65:1)])};
// Ana kuralın bugün gidişata kattığı (uygulanma payıyla)
const lawFx=(s,slot)=>parts(s).filter(([id])=>id==s.laws[slot]).flatMap(([id,q])=>fx(s,LAW[id].fx).filter(([k,o])=>VN[k]&&o!='*').map(([k,o,v])=>[k,v*q]));
function target(s){const T={},K=cap(s),e=s.era,R=regs(s).length,tr=s.P.filter(p=>p.trade&&!p.dead).length,wars=s.P.filter(p=>p.war&&!p.dead).length;
 for(const k in BASE)T[k]=[[EN[k],BASE[k][e]]];T.F=[[EN.F,[50,46,43,42,42,36,37,34][e]],[s.N>K?(e>4?'Dışarıya bağımlı gıda':'Toprağı aşan nüfus'):'Boş toprak',cl(42*(1-s.N/K),e>4?-40:-45,22)]];T.M=[];
 for(const[id,q]of parts(s))for(const[k,o,v]of fx(s,LAW[id].fx))if(T[k]&&o!='*')T[k].push([lname(id,e)+(id!=s.laws[LAW[id].slot]?' (eski uygulama)':s.guard?.[LAW[id].slot]?' (ana kuralınız)':''),v*q]);
 // kurucu kararların kalıcı izi
 for(const th in s.marks||{}){const m=s.marks[th];for(const[k,v]of markFx(s,m))if(T[k])T[k].push([markL(m),v])}
 if(tr){T.F.push(['Ticaret',tr*3])}if(wars){T.F.push(['Savaş',-9*wars]);T.S.push(['Ortak tehlike',7]);T.D.push(['Savaş için örgütlenme',5])}
 if(s.el>12){T.M.push(['Makam bekleyen seçkinler',-s.el*.17]);T.S.push(['Seçkin rekabeti',-s.el*.09])}if(s.cf&&s.cf<.96)T.F.push(['Kötü iklim',-(1-s.cf)*40]);
 if(s.kul>3){T.A.push(['Zorla çalıştırılanlar',-s.kul*.2]);T.H.push(['Zorla çalıştırılanlar',-s.kul*.18]);T.F.push(['Zorla alınan emek',s.kul*.08])}if(s.vas){T.F.push(['Haraç',-7]);T.H.push(['Yabancı egemenliği',-12]);T.D.push(['Yabancı egemenliği',-8]);T.M.push(['Yabancı egemenliği',-8]);T.S.push(['Yabancıya karşı birlik',5])}
 if(s.C>.15){T.F.push(['Isınan dünya',-s.C*5]);T.E.push(['Isınan dünya',-s.C*6])}
 T.E.push(['Nüfusun yükü',-[4,12,16,19,21,25,27,24][e]*cl(s.N/K,.4,1.4)]);if(s.yer=='orman')T.E.push(['Yağmurlu yayla',8]);if(s.yer=='ova'&&e)T.A.push(['Ovanın bereketi ve beyleri',-5]);
 if(s.A<40)T.S.push(['Adaletsizlik',-(40-s.A)*.35]);if(s.F>72)T.S.push(['Rahatlık',-(s.F-72)*.4]);if(s.S<40)T.D.push(['Dağılan birlik',-(40-s.S)*.35]);if(s.M<40)T.D.push(['Rızasız yönetim',-(40-s.M)*.3]);
 const old=dT(s,s.yonAt||0);if(old>4&&e){const x=Math.min(16,(old-4)*1.6);T.S.push(['Yaşlanan yönetim',-x]);T.D.push(['Yaşlanan yönetim',-x*.6]);T.A.push(['Yaşlanan yönetim',-x*.5])}
 const D0=T.D.reduce((a,x)=>a+x[1],0),ov=Math.max(0,R-capR(Math.max(s.D,cl(D0))+4));if(ov){T.S.push(['Yönetilemeyen bölgeler',-5*ov]);T.A.push(['Yönetilemeyen bölgeler',-4*ov])}
 // Rıza: halkın neye önem verdiği çağla değişir
 const wH=[0,0,.12,.16,.18,.34,.42,.45][e],wA=[.3,.34,.28,.28,.3,.38,.4,.42][e];T.M.push(['Alışılmış düzen',47],['Artan beklentiler',-[3,4,6,8,10,14,21,23][e]],['Geçim',(s.F-48)*.5],['Adalet',(s.A-45)*wA],['Birlik',(s.S-48)*.3]);if(wH)T.M.push(['Özgürlük',(s.H-45)*wH]);
 if(e>1&&s.D<30)T.M.push(['Güçsüz devlet',-(30-s.D)*.4]);if(ov)T.M.push(['Yönetilemeyen bölgeler',-7*ov]);
 for(const k in s.ideas){const v=s.ideas[k]/100,a=IDEA[k].pro.some(p=>lawOn(s,p)),c=IDEA[k].con.some(p=>lawOn(s,p));if(a)T.M.push(['“'+IDEA[k].n+'” destekliyor',v*9]);if(c)T.M.push(['“'+IDEA[k].n+'” karşı',-v*17])}
 for(const c of clashes(s))T.M.push(['Çelişki: '+low(lname(c[0],e))+' ile '+low(lname(c[1],e)),-8]);fits(s).slice(0,3).forEach(c=>T.M.push(['Uyum: '+low(lname(c[0],e))+' ile '+low(lname(c[1],e)),4]));
 const O={};for(const k in T){const L=T[k].filter(x=>Math.abs(x[1])>=.5);O[k]={v:cl(T[k].reduce((a,x)=>a+x[1],0)),L}}return O}
// Rızasızlık hangi düzeyde isyana döner? Güçlü devlet daha uzun dayanır.
const breakAt=s=>Math.round(38-s.D*.16);
const mood=s=>{const b=breakAt(s);return s.M<b?'isyanın eşiğinde':s.M<b+8?'öfkeli':s.M<47?'huzursuz':s.M<62?'razı':'memnun'};
// Varsayımsal durum: bir kanun ya da yeni bölge ile gidişat. Rıza, göstergeler yerine oturduktan sonrası için hesaplanır.
function after(s,ch){const q={...s,imp:{...s.imp},prac:{...s.prac},yonAt:ch.laws?.yon?s.t:s.yonAt,laws:{...s.laws},own:ch.own!=null?s.own.map((o,i)=>i==ch.own?0:o):s.own};for(const k in ch.laws||{}){if(ch.laws[k]!=s.laws[k]){q.prac[k]=s.laws[k];q.laws[k]=ch.laws[k];q.imp[k]=expect(s,k,ch.laws[k])}}for(let i=0;i<3;i++){const t=target(q);for(const k of'FSAHED')q[k]+=(t[k].v-q[k])*.6}const t=target(q),o={};for(const k in t)o[k]=k=='M'?t[k].v:q[k];return o}
// Bazı kanunlar çağın başında henüz mümkün değildir (kömürlü fabrika 1500'de yoktu). Değer: çağ girişinden sonra geçmesi gereken tur.
const LAG={asar:1,imparator:1,kole:1,universite:1,hastane:1,ticaret:1,ozel:2,laik:3,bayrak:3,zorunluas:4,anayasa:4,fabrika:3,esithak:3,okul:4,park:5,artan:5,kamu:5,parti:5,saglik:5,esitkad:5,nukleer:0,karbon:1,temiz:1,yildiz:2,algoritma:1,temel:1};
const lag=(s,id)=>s.era==LAW[id].a?Math.max(0,(LAG[id]||0)-dT(s,s.eraAt[s.era]??s.t)):0;
function unlocked(s,id){const L=LAW[id],g=lag(s,id);if(g&&s.laws[L.slot]!=id)return'Bilgi ve araçlar henüz yetmiyor, yaklaşık '+g+' tur sonra';return L.idea&&s.era<=L.a&&!s.known[L.idea]&&s.laws[L.slot]!=id?'“'+IDEA[L.idea].n+'” düşüncesi %25 yayılınca açılır':''}
const options=(s,slot)=>LAWS.filter(l=>l[0]==slot&&s.era>=l[3]&&s.era<=l[4]).map(l=>l[1]);
// Oyuncunun koyduğu kural "ana kural" olur: toplum onu sessizce değiştiremez, ama direnebilir. En çok dört ana kural korunabilir.
const MAXG=4,guards=s=>Object.keys(s.guard||{}).filter(k=>open_(s,k));
function change(s,slot,id){if(s.chg||(s.laws[slot]==id&&s.guard[slot])||unlocked(s,id)||!open_(s,slot))return false;if(!s.guard[slot]&&guards(s).length>=MAXG)return false;s.chg={k:slot,l:s.laws[slot],p:s.prac[slot],i:s.imp[slot],g:s.guard[slot],h:s.hab[slot]};if(s.laws[slot]==id){s.guard[slot]=s.t+1;return true}const e=expect(s,slot,id);s.prac[slot]=s.laws[slot];s.laws[slot]=id;s.imp[slot]=Math.min(e,35);s.guard[slot]=s.t+1;s.hab[slot]=0;return true}
function undo(s){const c=s.chg;if(!c)return;s.laws[c.k]=c.l;s.prac[c.k]=c.p;s.imp[c.k]=c.i;if(c.g)s.guard[c.k]=c.g;else delete s.guard[c.k];s.hab[c.k]=c.h;s.chg=null}
// Toplumun kendi yaptığı değişiklik
function shift(s,slot,id){s.prac[slot]=s.laws[slot];s.laws[slot]=id;s.imp[slot]=55;s.hab[slot]=0;delete s.guard[slot]}
// --- Danışman: önerisini aynı modelle sınar, bu yüzden oyunla çelişmez
function advise(s){if(s.over||s.t<2)return null;const now=after(s,{}),sc=o=>o.M*1.3+Math.min(o.F,55)*.6+Math.min(o.S,55)*.3+Math.min(o.A,50)*.3+Math.min(o.E,50)*.35+(s.era>1?Math.min(o.H,45)*.25:0)+(s.era?Math.min(o.D,45)*.3:0);
 const W=wo(s),R=regs(s).length,rm=s.era?room(s):1;let why='',best=null;
 if(!s.chg)for(const[slot]of SLOTS){if(!open_(s,slot))continue;for(const id of options(s,slot)){if(id==s.laws[slot]||unlocked(s,id)||(!s.guard[slot]&&guards(s).length>=MAXG)||expect(s,slot,id)<38)continue;const o=after(s,{laws:{[slot]:id}}),g=sc(o)-sc(now);if(!best||g>best.g)best={g,slot,id,o}}}
 if(over_(s))why='Devlet '+R+' bölgeyi taşıyamıyor, '+rm+' bölgeye yetiyor.';else{const bad=[['M',42,'Rıza düşüyor'],['F',38,'Geçim bozuluyor'],['S',36,'Birlik çözülüyor'],['A',28,'Adaletsizlik büyüyor'],['E',34,'Doğa tükeniyor'],['D',22,'Devlet zayıf'],['H',28,'İnsanlar nefes alamıyor']].filter(([k,v])=>(k!='H'||s.era>2)&&(k!='D'||s.era>1)&&(k!='E'||s.era)&&now[k]<v)[0];if(bad)why=bad[2]+'.'}
 const c=clashes(s)[0];if(!why&&c)why=c[2];
 if(why&&best&&best.g>3){const d=Object.keys(best.o).map(k=>[k,best.o[k]-now[k]]),dn=d.filter(x=>x[1]<-4&&x[0]!='M').sort((a,b)=>a[1]-b[1])[0];return{t:why+' Öneri: '+low(lname(best.id,s.era))+(dn?', bedeli '+low(VN[dn[0]])+'.':'.'),go:{t:'rule',k:best.slot}}}
 if(s.era&&!s.act&&R<rm){const a=acts(s).filter(a=>a.t=='yerles'&&!a.why).sort((a,b)=>W.R[b.i].k-W.R[a.i].k)[0];if(a&&s.N>cap(s)*.55)return{t:`Nüfus sıkışıyor, devletiniz ${rm} bölgeye yetiyor. ${W.R[a.i].n} bölgesine yerleşebilirsiniz.`,go:{t:'bolge',i:a.i}}}
 if(why)return{t:why+' Bu tur daha iyi bir kanun görünmüyor; karar verirken bunu göz önünde tutun.'};
 if(best&&best.g>11)return{t:'Durum iyi. İsterseniz “'+low(lname(best.id,s.era))+'” kuralı düzeni daha da güçlendirir.',go:{t:'rule',k:best.slot}};return{t:'Düzen yerinde. Bu tur bir şey değiştirmeniz gerekmiyor.'}}
// --- İkilem seçimi. İlk turlar sabittir: oyun kuralları sırayla öğretilir.
// Üç kararın ikisi kurucu sorudur, biri dış sarsıntı. Soruyu toplumun durumu seçer: baskısı yüksek olan öne çıkar, kalanı şansa bağlıdır.
function draw(s){if(!s.aim&&s.t>=5&&!(s.t-(s.aimSkip??-9)<8)){s.ev='ulku';return}const M=s.marks||{},lastTh=s.ths||[],NB={};
 /* Her oyunun kendi gündemi: olayların ağırlığı oyun başında bir kez rastgele çarpılır */
 /* Ateş Çağı sonrasındaki soruların üçte biri bu oyunun gündemine hiç girmez: her oyun başka sorular görür */
 if(!s.evw){s.evw={};for(const e of EV)s.evw[e.id]=e.q&&e.a>0&&rnd(s)<.3?0:+Math.exp((rnd(s)+rnd(s)+rnd(s)-1.5)*1.8).toFixed(2)}
 const L=EV.map(e=>{if(s.era<e.a||s.era>e.b)return[e,0];const n=s.seen[e.id];const op=s.seenO?.[e.id];if(n!=null&&(e.one||dT(s,n)<(op?3:e.q?14:10)||e.q&&!op&&s.era-s.eraAt.findLastIndex(x=>x!=null&&x<=n)<2))return[e,0];if(e.q&&lastTh.includes(e.th))return[e,0];let w=Math.pow(e.w(s),.6);if(e.nb){const C=s.P.map((p,i)=>[i,p.met&&!p.dead&&s.vas?.i!==i?e.nb(s,p,i):0]).filter(x=>x[1]>0);if(!C.length)return[e,0];NB[e.id]=C;w=2*Math.max(...C.map(x=>x[1]))}if(n!=null&&!op)w*=e.q?.25:.3;return[e,w*(s.evw[e.id]??1)]}).filter(x=>x[1]>0);
 const Q=L.filter(x=>x[0].q),X=L.filter(x=>!x[0].q),pick=L=>{let r=rnd(s)*L.reduce((a,x)=>a+x[1],0);for(const[e,w]of L){r-=w;if(r<=0)return e}return L[0][0]};
 /* Sarsıntı payı yıl başına sabit; soru kalmadıysa tur sakin geçer */const sh_=s.t>0&&X.length&&rnd(s)>=1-.34*zOf(s),N_=X.filter(x=>x[0].nb),e=sh_?pick(X):Q.length?pick(Q):N_.length&&rnd(s)<.8?pick(N_):EV.find(e=>e.id=='sakin');s.ev=e.id;s.seen[e.id]=s.t;if(s.seenO)delete s.seenO[e.id];if(e.nb){const C=NB[e.id];let r=rnd(s)*C.reduce((a,x)=>a+x[1],0);s.evp=C.find(x=>(r-=x[1])<=0)?.[0]??C[0][0]}if(e.th)s.ths=[...lastTh,e.th].slice(-3)}
const evo=s=>EV.find(e=>e.id==s.ev);
// --- Dış adımlar
function acts(s){const W=wo(s),A=[],mine=regs(s),near=new Set(mine.flatMap(i=>W.R[i].adj));
 near.forEach(i=>{if(s.own[i]==-1)A.push({t:'yerles',i,why:s.F<35?'Geçim 35 altında, kimse yola çıkmak istemiyor':''})});
 s.P.forEach((p,i)=>{if(!p.met||p.dead)return;if(p.war)A.push({t:'baris',i});else{A.push({t:'armagan',i,why:s.F<30?'Verecek fazlalık yok':''});if(!p.trade)A.push({t:'ticaret',i,why:p.rel<0?'Önce ilişkiyi düzeltin':''});else if(!p.ally)A.push({t:'ittifak',i,why:p.rel<45?'İlişki 45 ve üstü olmalı':''});const ad=mine.some(k=>W.R[k].adj.some(j=>s.own[j]==i+1));if(s.era>0&&ad)A.push({t:'savas',i,why:''})}});return A}
const milW=s=>parts(s).reduce((m,[id,q])=>{for(const[k,o,v]of fx(s,LAW[id].fx))if(k=='w')m*=1+(v-1)*q;return m},1);
// savaş gücü: devlet gücü ile birlik birlikte
const str=s=>(6+s.D*.4+s.S*.4)*milW(s)*Math.pow(1.3,s.era)*(.75+.08*regs(s).length)*(s.P.some(p=>p.ally&&!p.dead)?1.2:1);
const pstr=(s,p,i)=>(8+p.pw)*Math.pow(1.3,p.era)*(.75+.08*regs(s,i+1).length);
const COST=[100,100,100,100,100,100,100,1e9],GAIN=[14.5,9.2,10.2,10.2,10.6,9.6,15,0];
function gain(s){const gap=CALERA[Math.min(s.t,TURNS-1)]-s.era,tr=s.P.filter(p=>p.trade&&!p.dead).length;let l=0;for(const[id,q]of parts(s))for(const[k,,v]of fx(s,LAW[id].fx))if(k=='B')l+=v*q;for(const th in s.marks||{})for(const[k,,v]of fx(s,s.marks[th].fx))if(k=='B')l+=v;return Math.max(2,(GAIN[s.era]+l*.9+(s.H-48)*.07+tr*.8+(s.F<30?-2:0)+(s.yer=='yamac'&&!s.era?1:0))*(gap>0?1.5:gap<0?.6:1))*zOf(s)}
const eraLeft=s=>{if(s.era>6)return 0;const c=CALERA.indexOf(s.era+1)-s.t;return Math.max(1,c-1,Math.min(Math.ceil((COST[s.era]-s.B)/gain(s)),Math.max(c,0)+3))};
// --- Tur
// Kısa turun eski tura oranı: adım başına işleyen olasılık ve artışlar bununla ölçeklenir
const zOf=s=>{const y=YEARS[s.t]??2235;return Math.min(1,((YEARS[s.t+1]??y+30)-y)/Y0L(y))},zP=(p,z)=>1-Math.pow(1-Math.min(1,Math.max(0,p)),z),
// Kısa turda yılda daha çok soru düşer; sorunun bir kezlik etkisi o oranda küçülür (kalıcı etkisi değişmez)
 qK=s=>{const z=zOf(s);return z>=1?1:.66*z/(1-.34*z)};
function step(s){const W=wo(s),b={N:s.N,B:s.B};for(const k in VN)b[k]=s[k];const news=[],cal=CALERA[s.t],e0=s.era,shock={},sh=(k,l,v)=>{(shock[k]=shock[k]||[]).push([l,v])};let head='',tail='';const yrs=(YEARS[s.t+1]??YEARS[s.t]+30)-YEARS[s.t],pace=x=>1-Math.exp(-yrs/x),z=zOf(s),Pz=p=>zP(p,z),ot=OT(YEARS[s.t]??2235);
 const apply=(st,l,K=1)=>{for(let[k,o,v]of fx(s,st)){if(k!='L')v*=K;if(k=='L'){const id=lawFrom(s,v),sl=id&&LAW[id].slot;if(id&&!(auto&&s.guard[sl])){const o=s.laws[sl];shift(s,sl,id);if(!auto&&guards(s).length<MAXG)s.guard[sl]=s.t+1;if(LAW[id].idea)s.known[LAW[id].idea]=1;if(open_(s,LAW[id].slot))news.push(lname(o,s.era)+' yerine '+low(lname(id,s.era))+' geldi.')}}else if(k.startsWith('i:')){const i=k.slice(2);if(IDEA[i].a<=s.era+1&&(s.ideas[i]||Object.keys(s.ideas).length<3))s.ideas[i]=cl((s.ideas[i]||0)+v)}else if(k=='N')s.N*=1+v/100;else if(k=='B')s.B=Math.max(0,s.B+v);else if(k=='C')s.C=Math.max(0,s.C+v);else if(k=='r')s.P.forEach(p=>{if(p.met)p.rel=cl(p.rel+v,-100,100)});else if(k=='X')s.conq+=v;else if('pwty'.includes(k)&&k.length==1){const p=s.P[s.evp];if(p&&!p.dead){if(k=='p')p.rel=cl(p.rel+v,-100,100);else if(k=='w'&&!p.war){p.war=1;p.fr=0;p.ally=p.trade=false;p.rel=-70;news.push(p.n+' ile savaş başladı.')}else if(k=='t'&&!p.trade){p.trade=true;news.push(p.n+' ile ticaret başladı.')}else if(k=='y'&&!p.ally){p.ally=true;news.push(p.n+' ile ittifak kurdunuz.')}}}else sh(k,l,v)}};
 // 1. karar: oyuncu verir, vermezse toplum kendi güç dengesine göre karar verir
 const ln=leaning(s);let auto=false,dec=null;if(s.pick==null){auto=true;if(s.ev=='ulku')s.pick=-1;else{const z=ln.L.map(x=>({i:x.i,v:x.v+(rnd(s)-.5)*7})).sort((a,b)=>b.v-a.v)[0];s.pick=z.i}}
 if(s.ev=='sakin')head='Sakin yıllar';else if(s.ev=='ulku'){if(s.pick>=0){s.aim=AIMS[s.pick][0];head='Ülkü seçildi: '+AIMS[s.pick][1]}else{head='Halk kendi yoluna devam etti';s.aimSkip=s.t}}else{const e=evo(s),o=e.o[s.pick];/* Oyuncusuz toplum soruyu eski takvimin sıklığında çözer; kalan turlarda soru açık kalır */if(auto&&e.q&&rnd(s)>=qK(s)){head=tx(s,e.n)+(tx(s,e.n).endsWith('?')?' ':': ')+'Toplum henüz karara varamadı, soru açık kaldı';(s.seenO=s.seenO||{})[e.id]=1}else{head=tx(s,e.n)+(tx(s,e.n).endsWith('?')?' '+(auto?'Toplum':'Siz'):': '+(auto?'toplum':'siz'))+' “'+tx(s,o[0])+'” '+(auto?'dedi':'dediniz');dec={n:tx(s,e.n),l:tx(s,o[0]),th:e.q&&o[2]?e.th:null,auto};apply(o[1],tx(s,e.n),e.q&&!auto?qK(s):1);if(e.q){s.marks=s.marks||{};const old=s.marks[e.th];if(old&&old.q+old.l!=e.id+o[0]&&ot-OT(YEARS[old.t])>4){const c=-Math.min(6,Math.round((ot-OT(YEARS[old.t]))*.5));sh('M','Eski düzenden vazgeçmek',c);news.push('“'+old.l+'” düzeninden çıkarı olanlar direndi.')}if(o[2]){const me=ln.L.find(x=>x.i==s.pick).v,w=auto?1:cl(1+(me-ln.L[0].v)*.03+(s.D-30)*.002,.4,1)*(s.zor>1?.7:1);s.marks[e.th]={l:o[0],q:e.id,fx:o[2],t:s.t,era:s.era,w,by:auto?0:1};if(!auto)s.dk=[...(s.dk||[]),{t:s.t,l:o[0],q:e.id,fx:o[2],w}].slice(-80);if(w<.65)news.push('Kararınız yarım uygulanıyor, çünkü toplumun çoğu başka yolu istiyordu.')}else delete s.marks[e.th]}}}
 if(s.chg)head+='. '+(s.era<2?'Yeni töre: ':'Yeni kanun: ')+low(lname(s.laws[s.chg.k],s.era));
 for(const[id,q]of parts(s))for(let[k,o_,v]of fx(s,LAW[id].fx)){v*=q;if(k=='C')s.C=Math.max(0,s.C+v);if(k=='r')s.P.forEach(p=>{if(p.met)p.rel=cl(p.rel+v,-100,100)})}
 // 1b. iklim
 const ci=climate(s);s.cf=ci.f*(1+(rnd(s)-.5)*.06);if(ci.n&&ci.n!=s.cn)news.push((ci.f<1?'İklim kötüleşti: ':'İklim elverişli: ')+ci.n+'.');s.cn=ci.n;
 // 1c. kanunların yürürlüğü ve toplumun kendi değişiklikleri
 {const p=power(s);let moved=0;for(const[slot]of SLOTS){if(!open_(s,slot))continue;const L=stand(s,slot),cur=s.laws[slot],best=L[0];if(!best)continue;const g=s.guard[slot],ex=expect(s,slot,cur);s.imp[slot]+=(ex-s.imp[slot])*Math.max(Pz(.3),pace(90));if(s.imp[slot]>=50){s.hab[slot]=Math.min(8,(s.hab[slot]||0)+Math.max(.6*z,pace(120)));}if(s.imp[slot]>95)s.prac[slot]=cur;
   const me=L.find(x=>x.id==cur)?.v??-20,gap=best.v-me;if(best.id==cur||moved>1||s.chg?.k==slot)continue;const W=who(s,LAW[best.id].fx,best.id).map(x=>({...x,d:x.p*(x.u-util(s,x.g,LAW[cur].fx,cur))})).sort((a,b)=>b.d-a.d)[0];
   if(!g){if(gap>3&&rnd(s)<pace(s.era>4?70:260)*Math.min(1,gap/11)){const o=lname(cur,s.era);shift(s,slot,best.id);moved++;news.push(GRP[W.g].n+', '+lead(s,W.g)+' önderliğinde, ağır bastı: '+low(o)+' yerine '+low(lname(best.id,s.era))+'.')}}
   else if(s.imp[slot]<33&&s.t-g>1&&rnd(s)<Pz(.5)){const o=lname(cur,s.era);shift(s,slot,best.id);moved++;s.M=cl(s.M-3);news.push('“'+o+'” kuralınız kâğıtta kaldı. '+GRP[W.g].n+' kendi düzenini kurdu: '+low(lname(best.id,s.era))+'.')}
   else if(s.imp[slot]<45&&s.t-g<4)news.push('“'+lname(cur,s.era)+'” kuralınıza uyulmuyor, en çok direnen: '+low(GRP[W.g].n)+'.')}}
 // 1d. seçkin döngüsü: barış ve eşitsizlik uzadıkça makam isteyen çoğalır
 if(s.era>1)s.el=cl((s.el||0)+z*((s.M>breakAt(s)?3.2:1)*(1+(50-s.A)/55)*(Y0L(YEARS[s.t])>60?1:.6)*(s.P.some(p=>p.war)?.4:1)-(s.marks.seckin?.q=='seckin1'&&/sınav|vergi/.test(s.marks.seckin.l)?2.2:0)-(lawOn(s,'artan')?2:0)));
 // 1e. salgın: kalabalık ve ticaret yayar, sağlık düzeni hafifletir
 if(s.era&&s.ev!='veba'&&s.ev!='salgin'){const de=cl(s.N/cap(s),0,1.3),tr=s.P.filter(p=>p.trade).length;if(rnd(s)<Pz(.04+de*.06+tr*.02)){const h=HEALTH.some(x=>live_(s,x)),v=[0,.07,.1,.12,.15,.07,.015,.012][s.era]*(h?.55:1)*(.5+rnd(s)*1.2);s.N*=1-v;if(v>.03){sh('A','Salgından sonra kıt emek',v*35);sh('S','Salgın korkusu',-v*25);s.el*=1-v;news.push('Salgında '+birde(v)+' öldü.')}}}
 // 2. dış adım: oyuncu atmazsa toplum kendi atar
 if(!s.act&&s.era){const A=acts(s).filter(a=>!a.why),y=A.filter(a=>a.t=='yerles').sort((a,b)=>W.R[b.i].k-W.R[a.i].k)[0],t=A.find(a=>a.t=='ticaret'&&s.P[a.i].rel>8),b=A.find(a=>a.t=='baris'),p=power(s);if(b&&rnd(s)<Pz(.4))s.act=b;else if(y&&s.N>cap(s)*.6&&regs(s).length<room(s)+(rnd(s)<.2?1:0)&&rnd(s)<Pz(.75))s.act={...y,au:1};else if(t&&rnd(s)<Pz(.3))s.act=t;else{const w=A.filter(a=>a.t=='savas').find(a=>str(s)>pstr(s,s.P[a.i],a.i)*1.3&&!s.P[a.i].trade);if(w&&p.gorev+p.seckin>.5&&rnd(s)<Pz(.1))s.act={...w,au:1}}}
 if(s.act){const a=s.act,p=s.P[a.i];if(a.t=='yerles'&&s.own[a.i]==-1){s.own[a.i]=0;sh('F','Yola çıkanların payı',-5);news.push(a.au?'Kalabalıklaşan aileler '+W.R[a.i].n+' bölgesine yayıldı.':W.R[a.i].n+' bölgesine yerleştiniz.')}
  if(a.t=='armagan'){p.rel=cl(p.rel+22,-100,100);sh('F','Armağan',-4);news.push(p.n+' armağanınızı kabul etti.')}if(a.t=='ticaret'){p.trade=true;p.rel=cl(p.rel+6,-100,100);news.push(p.n+' ile ticaret başladı.')}if(a.t=='ittifak'){p.ally=true;news.push(p.n+' ile ittifak kurdunuz.')}
  if(a.t=='savas'){p.war=1;p.fr=0;p.ally=p.trade=false;p.rel=-70;news.push(a.au?'Komutanlar ve varlıklılar '+p.n+' halkına savaş açtı.':p.n+' halkına savaş açtınız.')}
  if(a.t=='baris'){if(rnd(s)<.5+p.fr*.2+p.war*.08){p.war=0;p.rel=-20;news.push(p.n+' ile barış yapıldı.')}else news.push(p.n+' barış teklifini geri çevirdi.')}}
 // 3. düşünceler: aynı anda en çok üç
 for(const k of Object.keys(s.ideas)){const I=IDEA[k],v=s.ideas[k],st=s.tut[k]||0,old=s.era-I.a>2?-6:s.era-I.a>1?-2:0;let g=(I.w(s)?4:-3)+(s.H-45)*.06+old+(I.pro.some(p=>lawOn(s,p))?1.5:0)-Math.max(0,v-70)*.2+st*7;if(st<0)sh('H','Bastırılan düşünce',-4*z);
  s.ideas[k]=cl(v+g*z);if(s.ideas[k]>=25&&!s.known[k]){s.known[k]=1;const u=LAWS.filter(l=>l[8]==k&&l[3]<=s.era).map(l=>low(l[2]));news.push('“'+I.n+'” yaygınlaştı.'+(u.length?' Yeni kanun açıldı: '+u.join(', ')+'.':''))}if(s.ideas[k]<3){delete s.ideas[k];delete s.tut[k]}}
 // Dünyada doğmuş modern düşünceler komşular ve ticaret ortakları üzerinden öğrenilir
 {const y=YEARS[s.t]??2235,c=s.P.filter(p=>p.met&&!p.dead).length+s.P.filter(p=>p.trade&&!p.dead).length;if(c)for(const k in IDEAY){const I=IDEA[k];if(s.known[k]||s.era<I.a-1)continue;const W=cl((y-IDEAY[k])/40,0,1);if(W&&rnd(s)<1-Math.exp(-.0025*c*W*yrs)){s.known[k]=1;const u=LAWS.filter(l=>l[8]==k&&l[3]<=s.era).map(l=>low(l[2]));news.push('“'+I.n+'” komşulardan yayıldı.'+(u.length?' Yeni kanun açıldı: '+u.join(', ')+'.':''))}}}
 if(s.t>=3){const C=Object.keys(IDEA).filter(k=>!s.ideas[k]&&IDEA[k].a<=s.era&&s.era-IDEA[k].a<2&&!(s.gone||{})[k]&&IDEA[k].w(s));const n=Object.keys(s.ideas);if(C.length&&rnd(s)<Pz(n.length<2?.6:.28)){const k=C[Math.floor(rnd(s)*C.length)];if(n.length>=3){const o=n.sort((a,b)=>IDEA[a].a-IDEA[b].a||s.ideas[a]-s.ideas[b])[0];if(s.era>IDEA[o].a||s.ideas[o]<20){delete s.ideas[o];delete s.tut[o];(s.gone=s.gone||{})[o]=1;s.ideas[k]=10}}else s.ideas[k]=10;if(s.ideas[k])news.push('Yeni düşünce: '+IDEA[k].n+'.')}}
 // 4. göstergeler gidişatına yaklaşır
 if(s.laws.yon!=s.yon0){s.yon0=s.laws.yon;s.yonAt=s.t}
 const t=target(s);s.why={};for(const k in t){const q=(shock[k]||[]).reduce((a,x)=>a+x[1],0),v=s[k]+(t[k].v-s[k])*Pz(k=='E'?.28:k=='M'?.45:.34)+q;s.why[k]=(shock[k]||[]).map(x=>[x[0],x[1]]);s[k]=cl(v)}
 // 5. nüfus: geçim iyiyse artar; sanayi sonrası refah doğumları azaltır
 // Büyüme hızı yıl başına işler. Eğitim, sağlık ve kadın hakları doğumları azaltır (demografik dönüşüm).
 {const ind=s.era>=5,fe=ind?cl(1-(live_(s,'okul')?.25:0)-(live_(s,'saglik')?.2:0)-(live_(s,'esitkad')?.35:0)-(s.era>5?.35:0)-(s.F>62?.15:0),-.12,1):1,r=ind?.011*fe:.0019;s.N*=Math.exp(cl(s.F>40?r*yrs*cl((s.F-40)/22,0,1):-Math.max(.0012,.004*(ind?1:.6))*yrs*cl((40-s.F)/22,0,1),-.45*z,.95*z));if(s.F<20){s.N*=Math.pow(1-(20-s.F)*.009,z);news.push('Kıtlık can aldı.')}}
 // 6. komşular
 s.P.forEach((p,i)=>{if(p.dead)return;const mine=regs(s),his=regs(s,i+1);if(!p.met&&(ot>6||his.some(h=>W.R[h].adj.some(a=>s.own[a]==0)))&&s.P.filter(q=>q.met).length<=Math.floor(ot/5)){p.met=true;news.push('Yeni bir halkla karşılaştınız: '+p.n+', '+low(PEOPLES[i][3])+' bir halk.')}
  if(cal>p.era&&rnd(s)<Pz(.5)){p.era++;if(p.met&&!p.dead)news.push(p.n+' halkı '+ERAS[p.era].n+'’na geçti.')}p.pw=cl(p.pw+z*((rnd(s)-.45)*5+({savasci:1.1,yayilmaci:.6,icine:.1,tuccar:0}[p.ch])-p.pw*.02),14,78);
  const free=his.flatMap(h=>W.R[h].adj).filter(a=>s.own[a]==-1);if(free.length&&ot>6&&rnd(s)<Pz({yayilmaci:.15,savasci:.09,tuccar:.08,icine:.04}[p.ch])){const a=free[Math.floor(rnd(s)*free.length)];s.own[a]=i+1;if(p.met)news.push(p.n+', '+W.R[a].n+' bölgesine yerleşti.')}
  if(!p.met)return;p.rel=cl(p.rel+z*(({tuccar:1,savasci:-1.2,yayilmaci:-1,icine:0}[p.ch])+(p.trade?1.6:0)+(p.ally?1:0)-p.rel*.03),-100,100);if(p.ally&&p.rel<20){p.ally=false;news.push(p.n+' ittifaktan ayrıldı.')}if(p.trade&&p.rel<-15){p.trade=false;news.push(p.n+' ile ticaret kesildi.')}
  const border=his.filter(h=>W.R[h].adj.some(a=>s.own[a]==0)),a=str(s),c=pstr(s,p,i);
  if(p.war){p.war+=z;s.N*=Math.pow(.975,z);const x=(a*(.75+rnd(s)*.5))/(c*(.75+rnd(s)*.5));p.fr+=(x>1.1?1:x<.9?-1:0)*z;
   if(p.fr>=2&&border.length){const r=border[Math.floor(rnd(s)*border.length)];s.own[r]=0;s.conq++;p.fr=0;s.M=cl(s.M+3);news.push(W.R[r].n+' bölgesini '+p.n+' halkından aldınız.');if(!regs(s,i+1).length){p.dead=true;p.war=0;news.push(gen(p.n)+' devleti sona erdi. Halkı artık sizinle yaşıyor.')}}
   else if(p.fr<=-2){p.fr=0;const L=mine.filter(m=>m!=W.home&&W.R[m].adj.some(a=>s.own[a]==i+1));if(L.length){const r=L[Math.floor(rnd(s)*L.length)];s.own[r]=i+1;s.M=cl(s.M-5);news.push(p.n+' '+W.R[r].n+' bölgesini ele geçirdi.')}else if(c>a*1.15&&!s.vas){s.vas={i,t:s.t};s.vasN=(s.vasN||0)+1;s.M=cl(s.M-8);s.F=cl(s.F-9);s.N*=.93;p.war=0;p.rel=-30;for(const k in s.imp)s.imp[k]=cl(s.imp[k]-15,12);news.push(p.n+' hükümdarı '+nRuler(s,i)+' sizi fethetti. Artık haraç ödüyorsunuz, kurallarınız onların izin verdiği kadar işliyor.')}else{s.M=cl(s.M-6);s.F=cl(s.F-8);p.war=0;p.rel=-25;news.push(p.n+' ana yurdunuzu kuşattı. Ağır tazminatla barış yaptınız.')}}
   if(p.war>5&&rnd(s)<Pz(.4)){p.war=0;p.rel=-20;news.push(p.n+' ile savaş yorgunlukla bitti.')}}
  else if(s.era>0&&border.length&&p.rel<-35&&!p.ally&&!s.vas&&!lawOn(s,'nukleer')&&c>a*.8&&rnd(s)<Pz(.34)){p.war=1;p.fr=0;p.trade=false;news.push(p.n+' hükümdarı '+nRuler(s,i)+' size savaş açtı!')}});
 if(YEARS[s.t]>=1760)s.C+=(.04+(YEARS[s.t]>=1995?.04:0))*z;
 if(s.vas){const p=s.P[s.vas.i],n=ot-OT(YEARS[s.vas.t]);if(p.dead||n>0&&rnd(s)<Pz(.2+n*.08+(str(s)>pstr(s,p,s.vas.i)?.35:0))){s.vas=null;s.M=cl(s.M+10);s.S=cl(s.S+5);news.push(gen(p.n)+' egemenliği sona erdi.')}}
 // fetih: komşular ve bozkır orduları zayıf, dağınık devletleri yutar
 if(s.era>1&&s.era<6&&!s.vas){const L=s.P.map((p,i)=>({p,i,r:pstr(s,p,i)/str(s)})).filter(x=>x.p.met&&!x.p.dead&&!x.p.ally).sort((a,b)=>b.r-a.r)[0];if(L){const h=.00034*yrs*cl((L.r-.62)*1.6,.05,2.2)*(s.S<45?1.5:1)*(L.p.trade?.7:1);if(rnd(s)<1-Math.exp(-h)){s.vas={i:L.i,t:s.t};s.vasN=(s.vasN||0)+1;L.p.war=0;L.p.trade=false;L.p.rel=-35;s.M=cl(s.M-8);s.F=cl(s.F-8);s.N*=.92;s.kul=cl((s.kul||0)+5);for(const k in s.imp)s.imp[k]=cl(s.imp[k]-15,12);news.unshift(L.p.n+' hükümdarı '+nRuler(s,L.i)+' sizi fethetti. Artık haraç ödüyorsunuz, kurallarınız onların izin verdiği kadar işliyor.')}}}
 // 6b. iktidar: yöneten ev yaşlandıkça kırılganlaşır. Risk ilk iki yüzyılda artar, sonra sabitlenir (Scheffer ve ark., 324 devlet).
 // Tur yüzlerce yıl sürse de hesap onar yıllık adımlarla yapılır, böylece bir turda birkaç yönetim gelip geçebilir.
 if(s.era>1&&s.t>=s.eraAt[2]){s.ruler=s.ruler??YEARS[s.t];dynOf(s);const free=isFree(s)||s.laws.yon=='uzman',str_=cl(1+(48-s.M)*.03+(s.el||0)*.022+(45-s.D)*.012+(s.cf<.95?.4:0),.4,3),R_=[];
  for(let y=YEARS[s.t]+10;y<=YEARS[s.t]+yrs;y+=10){const age=y-s.ruler;if(rnd(s)<1-Math.exp(-.085*str_*(free?.2:1)*Math.min(1,age/200))){R_.push(age);dynSwap(s,y);s.ruler=y}}
  if(R_.length){const n=Math.min(3,R_.length);s.fall=(s.fall||0)+R_.length;s.reigns=[...(s.reigns||[]),...R_].slice(-60);s.yonAt=s.t;s.el*=Math.pow(.72,n);s.S=cl(s.S-1);s.D=cl(s.D*Math.pow(.95,n));s.M=cl(s.M-1-n);for(const[k]of SLOTS)s.imp[k]=cl(s.imp[k]-(s.guard[k]?5:3)*n,12);const by=s.el>16?'Dışarıda kalan seçkinler ayaklandı':s.cf<.95?'Kötü hasat yılları yönetimi yıprattı':s.P.some(p=>p.war)?'Savaş yönetimi yıprattı':'Yaşlanan yönetim içinden çözüldü';
   const L=regs(s).filter(r=>r!=W.home),ls=L.length>1&&rnd(s)<.2*n?L[Math.floor(rnd(s)*L.length)]:null;if(ls!=null)s.own[ls]=-1;{const F=s.dyns.slice(-R_.length),f0=F[0];news.unshift('İktidar el değiştirdi: '+dynLabel(s,f0)+' '+(f0.to-f0.from)+' yıl sonra düştü. '+by+'.'+(R_.length>1?' Ardından '+(R_.length-1)+' yönetim daha gelip geçti.':'')+' Yerine '+dynLabel(s,s.dyn)+' geldi, başta '+rulerTxt(s,s.dyn.from)+'.'+(ls!=null?' '+W.R[ls].n+' koptu.':'')+' Kanunların uygulanışı gevşedi.')}}}
 // 6c. demokrasinin yıkılması: darbe, seçilmişin yetkiyi toplaması ya da iç savaş
 if(s.era>4&&isFree(s)&&s.chg?.k!='yon'){const h=.01*demR(s);if(rnd(s)<1-Math.exp(-h*Math.min(yrs,65))){const g=s.guard.yon,o=lname(s.laws.yon,s.era),how=s.laws.yon=='demok'||rnd(s)<.5?'Seçimle gelen yönetim yetkileri adım adım topladı':'Ordu yönetime el koydu',to=lag(s,'parti')?'imparator':rnd(s)<(s.era>6?.35:.12)?(s.era>6?'algoritma':'uzman'):'parti';shift(s,'yon',to);s.H=cl(s.H-8);s.demF=(s.demF||0)+1;news.unshift(how+'. '+o+' yerine '+low(lname(to,s.era))+' geldi.'+(g?' Ana kuralınız düştü.':''))}}
 // 6d. zorla çalıştırılanlar: savaş, büyük toprak ve tutsak ticareti artırır; eşit yurttaşlık ve sanayi emeği bitirir
 {const x=kulT(s);s.kul=cl((s.kul||0)+(x-(s.kul||0))*Pz(.45));const v=s.kul;if(v>=10&&!s.kulN){s.kulN=1;news.push('Tutsaklar ve borçlular zorla çalıştırılıyor. '+birde(v/100).replace(/^./,c=>c.toLocaleUpperCase('tr'))+' özgür değil.')}else if(v<3&&s.kulN){s.kulN=0;news.push('Zorla çalıştırma büyük ölçüde sona erdi.')}}
 // 7. isyan: rıza eşiğin altında iki tur kalırsa düzen çöker
 const br=breakAt(s);if(s.M<br){s.warn=(s.warn||0)+z;if(s.warn>=2-1e-9){s.warn=0;s.yonAt=s.t;s.col++;s.ruler=YEARS[s.t+1]??YEARS[s.t];const ch=[],set=(k,id)=>{if(open_(s,k)&&s.laws[k]!=id&&!lag(s,id)){shift(s,k,id);ch.push(low(lname(id,s.era)))}},e=s.era;
   set('yon',['meclis','meclis','kral',s.known.demos?'yurttas':'kral','sura',/* 1850 öncesi devrimlerin çoğu restorasyon ya da otoriter yönetimle bitti (1789, 1848) */lag(s,'anayasa')?'imparator':rnd(s)<((YEARS[s.t]??2000)<1850?.3:(YEARS[s.t]??2000)<1900?.45:.6)?'anayasa':lag(s,'parti')?'mutlak':'parti',rnd(s)<.65?'demok':'parti',rnd(s)<.6?'demok':'parti'][e]);if(s.A<45)set('pay',['esit','ortakmal','ortakmal','hayir','hayir','artan','artan','temel'][e]);if(e>1&&/baba|agir|olagan/.test(s.laws.hak))set('hak',['tore','tore','kisas','yurth','yurth','esithak','esithak','esithak'][e]);if(s.laws.ina=='sansur')set('ina',e<5?'millet':'laik');
   const L=regs(s).filter(r=>r!=W.home),X=Math.max(0,L.length+1-capR(s.D*.75)),lost=[];for(let i=0;i<Math.min(L.length,Math.max(L.length?1:0,X));i++){const r=L.splice(Math.floor(rnd(s)*L.length),1)[0];s.own[r]=-1;lost.push(W.R[r].n)}
   const fd=e>1?dynSwap(s,YEARS[s.t+1]??YEARS[s.t]):null;s.el*=.35;s.N*=.9;s.D=cl(s.D*.72);s.S=cl(s.S+8);s.A=cl(s.A+10);s.M=54;tail='Düzen çöktü'+(fd?', '+dynLabel(s,fd)+' yıkıldı':'')+'.'+(lost.length?' Kopan bölge: '+lost.join(', ')+'.':'')+(ch.length?' Yerine kurulan düzen: '+ch.join(', ')+'.':'')}
  else{const n=Math.ceil((2-1e-9-s.warn)/zOf({...s,t:s.t+1}));tail='Halk isyanın eşiğinde. Rıza '+(n<=1?'gelecek turda da':n+' tur daha')+' isyan çizgisinin ('+br+') altında kalırsa düzen çökecek.'}}else s.warn=0;
 // 8. çağ
 s.B+=gain(s);if(s.era<7&&s.B>=COST[s.era]&&CALERA0[Math.min(CALERA0.length-1,Math.floor(ot+1e-9)+(s.era<5?2:1))]>s.era){s.B=0;s.era++;s.eraAt[s.era]=s.t+1;for(const th in s.marks||{})if(s.era-s.marks[th].era>2)delete s.marks[th];const sw=[];for(const[slot,,,a]of SLOTS){const id=s.laws[slot],L=LAW[id];if(L.b<s.era){const n=stand({...s,laws:{...s.laws,[slot]:L.next}},slot).filter(x=>!lag(s,x.id)).map(x=>x.id==L.next?{...x,v:x.v-4}:x).sort((a,b)=>b.v-a.v)[0]?.id||L.next,g=s.guard[slot];shift(s,slot,n);if(a<s.era)sw.push(low(lname(id,e0))+' yerine '+low(lname(n,s.era))+(g?' (ana kuralınızın çağı geçti)':''))}}
  if(s.era==6){if(s.laws.gec=='fabrika'&&rnd(s)<.6)shift(s,'gec','petrol');if(s.laws.pay=='kole')shift(s,'pay','ozel')}
  news.unshift(ERAS[s.era].n+' başladı.'+(sw.length?' Eskiyen düzenler değişti: '+sw.join('; ')+'.':''))}else s.B=Math.min(s.B,COST[s.era]);
 const d={};for(const k in VN)d[k]=Math.round(s[k])-Math.round(b[k]);d.N=Math.round((s.N/b.N-1)*100);
 /* tarihin bedeli: insan-yıl ve yıl olarak birikir (oyun sonu yüzleşmesi) */{const S_=s.st=s.st||{};S_.kul=(S_.kul||0)+(s.kul||0)/100*s.N*yrs;S_.ac=(S_.ac||0)+(s.F<30?yrs:0);S_.vas=(S_.vas||0)+(s.vas?yrs:0);S_.sav=(S_.sav||0)+(s.P.some(p=>p.war&&!p.dead)?yrs:0);S_.y=(S_.y||0)+yrs}s.log.unshift({t:s.t,head,tail,news,d});s.hist.push([s.N,s.F,s.E,s.S,s.M,s.A,s.H,s.D,s.era].map(v=>v>100?Math.round(v):+v.toFixed(1)));s.last={b,e0,head,tail,news,dec,chg:s.chg?.k||null};s.t++;s.chg=null;s.pick=null;s.act=null;
 if(s.N<60)s.over='yok';else if(s.t>=TURNS)s.over='son';else draw(s)}
// Karışmadan ilerle: önemli bir şey olana kadar toplum kendi yürür
function run(s,max=5){const b0={N:s.N,B:s.B};for(const k in VN)b0[k]=s[k];const t0=s.t,e0=s.era,g0=guards(s).length;let why='';for(let i=0;i<max&&!s.over&&!why;i++){const c=s.col,f=s.fall||0,e=s.era;step(s);why=s.col>c?'Düzen çöktüğü için durduk.':s.warn?'Halk isyanın eşiğinde, o yüzden durduk.':s.era>e?'Yeni bir çağ başladığı için durduk.':guards(s).length<g0?'Bir ana kuralınız düştüğü için durduk.':s.vas?.t==s.t-1?'Fethedildiğiniz için durduk.':(s.fall||0)>f&&s.t-t0>2?'İktidar el değiştirdiği için durduk.':s.P.some(p=>p.war==1)?'Savaş çıktığı için durduk.':s.ev!='ulku'&&s.t-t0>2&&leaning(s).gap<1?'Toplum yeni soruda ikiye bölündüğü için durduk.':''}s.last={...s.last,b:b0,e0,from:t0,why};return s.t-t0}
const tx=(s,v)=>typeof v=='function'?v(s):v;
function verdict(s){const H=s.hist,n=H.length||1,av=i=>H.reduce((a,h)=>a+h[i],0)/n,ok=s.over=='yok'?.3:1,R=regs(s).length,mn=H.reduce((a,h)=>a+Math.min(h[1],h[5]),0)/n,early=s.eraAt.reduce((a,t,e)=>a+(e&&t?CALERA.indexOf(e)-t:0),0),z=(v,a,b)=>cl((v-a)/(b-a)*100);
 const sc={adil:z(mn*.6+Math.min(s.F,s.A)*.4,18,66)*ok,ozgur:z(av(6)*.6+s.H*.4,20,78)*ok,kalici:cl(z((av(4)+av(3))/2,36,66)-s.col*11)*ok,bilge:cl(s.era*11+early*1.6),doga:cl(z(av(2)*.4+s.E*.6,28,84)-s.C*8)*ok,buyuk:cl(R*8+s.D*.3+Math.log10(Math.max(1,s.N))*4-14)*ok};
 return{sc,b:[['Faydacı (Bentham)',z(av(1)*.5+s.F*.5,25,68)*ok,'İnsanlar ortalama ne kadar iyi yaşadı?'],['Hakkaniyetçi (Rawls)',sc.adil,'En kötü durumdakinin payı neydi?'],['Özgürlükçü (Mill)',sc.ozgur,'İnsanlar kendi hayatını yaşayabildi mi?'],['Haldunca (İbn Haldun)',sc.kalici,'Birlik ve rıza düzeni ne kadar yaşattı?']]}}
