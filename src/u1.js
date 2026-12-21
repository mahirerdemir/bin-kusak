// Bin Kuşak: ekran, rehber, onay adımları, kamera ve kayıt. Öngörüler model.js'teki after() ve target() ile hesaplanır.
{const $=i=>document.getElementById(i),KEY='bin-kusak-2',calm=matchMedia('(prefers-reduced-motion:reduce)');
let s,view=null,draft=null,armed=0,LO,old=null,fadeT=0,floats=[],cam={x:CX,y:CY,z:1},vw=0,vh=0,dpr=1,top0=0,bot0=0,buf=null,auto=1,lab=1,fresh_=[];
const cv=$('map'),g=cv.getContext('2d'),dlg=$('dlg');
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const yr=t=>{const y=YEARS[t];return y<0?'MÖ '+(-y).toLocaleString('tr'):(y<1000?'MS ':'')+y};
const num=n=>n>=1e9?(n/1e9).toFixed(1).replace('.',',')+' mr':n>=1e7?Math.round(n/1e6)+' mn':n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' mn':n>=1e4?Math.round(n/1e3)+' bin':Math.round(n/10)*10<1e4?(Math.round(n/10)*10).toLocaleString('tr'):Math.round(n/1e3)+' bin';
const KW=()=>s.era<2?{a:'Töre',p:'Töreler'}:{a:'Kanun',p:'Kanunlar'};
const vis=k=>k=='M'||SHOW[k]<=s.era,R_=i=>wo(s).R[i],canLaw=()=>s.t>=2||s.era>0;
const good=d=>d>0?'up':'dn';
const XN={N:'Nüfus',B:'Bilgi',r:'Komşularla ilişki',C:'Isınma'};
function effT(str,K=1){const L=fx(s,str).map(([k,o,v])=>{if(k!='L'&&!k.startsWith('i:')){v*=K;if(Math.abs(v)<(k=='C'?.05:.5))return''}if(k=='L'){const id=lawFrom(s,v);return id&&open_(s,LAW[id].slot)?`<b>${KW().a} değişir: ${low(lname(id,s.era))}</b>`:''}if(k.startsWith('i:'))return s.t>3?`“${IDEA[k.slice(2)].n}” güçlenir`:'';if(k=='X')return'';return`${VN[k]||XN[k]} ${v>0?'+':'−'}${k=='C'?Math.abs(v).toFixed(1).replace('.',','):Math.round(Math.abs(v))}${k=='N'?'%':''}`}).filter(Boolean);return L.join(', ')}
// Koşullu ikilemlerde iki sonuç da açıkça yazılır
function eff(str,K=1){const m=str.match(/(\w+)([<>])(\d+)\?([^:]+):(.+)$/);if(!m)return effT(str,K);const pre=str.slice(0,m.index).trim(),hpq=m[1]=='hp',ok=hpq?HEALTH.some(h=>lawOn(s,h)):s[m[1]]>+m[3];return[pre&&effT(pre,K),`${hpq?'Sağlık hizmeti varsa':VN[m[1]]+' '+m[3]+' üstündeyse'}${ok?' (şu an öyle)':''}: ${effT(m[4],K)}`,`Değilse${ok?'':' (şu an böyle)'}: ${effT(m[5],K)}`].filter(Boolean).join('<br>')}
const evn=()=>s.ev=='ulku'?'Nasıl bir halk olacağız?':evo(s).n;
const opts=()=>s.ev=='ulku'?AIMS.map(a=>[a[1],a[2]+'. Ölçüt: '+a[3]]):evo(s).o.map(o=>[tx(s,o[0]),evo(s).q?[o[2]?'<b>Kalıcı:</b> '+effT(o[2]):'',o[1]&&eff(o[1],qK(s))?eff(o[1],qK(s)).replace(/^(?!<b>)/,'Bir kez: '):''].filter(Boolean).join('<br>'):eff(o[1])]);
// Zorluk: yalnız oyuncunun yardımını ve gücünü değiştirir, toplumun kendi tarihini değil
const ZOR=[['Rehberli','Danışman her tur bir sorun ve çözüm önerir.'],['Orta','Danışman yok. Durumu göstergelerden siz okursunuz.'],['Zor','Danışman yok. Toplum ana kurallarınıza daha çok direnir, kurucu kararlarınız daha zayıf uygulanır.']];
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}window.claude?.hot?.snapshot?.(()=>s)}
let tt;function toast(t){const e=$('toast');e.textContent=t;e.hidden=false;e.style.bottom=bot0+12+'px';clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,3600)}
const r0=v=>Math.round(v);
// "Adalet 41 → 55" biçiminde öngörü
function fore(a,b,min=3){const L=['M','F','S','A','H','E'].filter(k=>vis(k)&&Math.abs(b[k]-a[k])>=min).sort((x,y)=>(y=='M')-(x=='M')||Math.abs(b[y]-a[y])-Math.abs(b[x]-a[x])).slice(0,5).map(k=>`${VN[k]} ${r0(a[k])} → <span class="${good(b[k]-a[k])}">${r0(b[k])}</span>`);if(vis('D')&&capR(a.D)!=capR(b.D))L.push(`Yönetilebilir bölge ${capR(a.D)} → <span class="${good(b.D-a.D)}">${capR(b.D)}</span>`);else if(vis('D')&&Math.abs(b.D-a.D)>=4&&L.length<5)L.push(`Devlet ${r0(a.D)} → <span class="${good(b.D-a.D)}">${r0(b.D)}</span>`);return L.join(', ')}
// Kim destekler, kim direnir? (yürürlükteki düzene ya da seçeneklerin ortalamasına göre)
const camp=L=>{const y=L.filter(x=>x.d>2.5).map(x=>GRP[x.g].n),n=L.filter(x=>x.d<-2.5).map(x=>GRP[x.g].n);return[y.length?`<span class="up">Destekler:</span> ${low(y.join(', '))}.`:'',n.length?`<span class="dn">Direnir:</span> ${low(n.join(', '))}.`:''].filter(Boolean).join(' ')};
const campLaw=(id,cur)=>camp(who(s,LAW[id].fx,id).map(x=>({...x,d:x.u-util(s,x.g,LAW[cur].fx,cur)})));
const campOpt=i=>{const F=evo(s).o.map(o=>(o[1]||'')+' '+(evo(s).q?o[2]||'':''));return camp(Object.keys(GRP).map(g=>{const U=F.map(f=>util(s,g,f));return{g,d:U[i]-U.reduce((a,x)=>a+x,0)/U.length}}))};
const uyg=v=>v<40?'kâğıtta kalıyor':v<60?'yarım uygulanıyor':v<80?'çoğunlukla uygulanıyor':'yerleşmiş';
function guc(){const p=power(s),C={halk:'#1f6b4a',seckin:'#b3260f',bilen:'#7a4aa0',gorev:'#2c5f86'};return`<h3>Güç dengesi</h3><div class="pw" role="img" aria-label="${Object.keys(GRP).map(g=>GRP[g].n+' yüzde '+r0(p[g]*100)).join(', ')}">${Object.keys(GRP).map(g=>`<s style="flex:${p[g]};background:${C[g]}"></s>`).join('')}</div>${Object.keys(GRP).sort((a,b)=>p[b]-p[a]).map(g=>`<div class="ln"><span><i class="dot" style="background:${C[g]}"></i><b>${GRP[g].n}</b><br><small>${GRP[g].x}</small></span><b>%${r0(p[g]*100)}</b></div>`).join('')}<p class="idea">Siz karışmadığınızda kararı bu denge verir. Denge; servet, birlik, özgürlük ve devlet gücüyle değişir.</p>`}
const actName=a=>({yerles:()=>R_(a.i).n+' bölgesine yerleş',armagan:()=>'Armağan gönder: '+s.P[a.i].n,ticaret:()=>'Ticaret aç: '+s.P[a.i].n,ittifak:()=>'İttifak kur: '+s.P[a.i].n,savas:()=>'Savaş aç: '+s.P[a.i].n,baris:()=>'Barış öner: '+s.P[a.i].n})[a.t]();
function settleNote(i){const R=regs(s).length,rm=room(s),k=R_(i).k;const fits_=R+1<=rm;return fits_?`Devletiniz ${rm} bölgeye yetiyor, bu ${R+1}. bölgeniz olur: <b class="up">taşıyabilirsiniz</b>. Besleme gücü ${k>1.2?'çok yüksek':k>.9?'yüksek':k>.6?'orta':'düşük'}.`:`Devletiniz ${rm} bölgeye yetiyor, bu ${R+1}. bölgeniz olur: <b class="dn">taşıyamazsınız</b>. ${fore(after(s,{}),after(s,{own:i}))||'Rıza ve birlik zamanla düşer'}. Önce devleti güçlendiren bir kanun gerekir.`}
const actNote=a=>({yerles:()=>settleNote(a.i),armagan:()=>'Geçim bir kez 4 azalır, ilişki 22 artar.',ticaret:()=>'Geçimi ve bilgiyi sürekli artırır.',ittifak:()=>'Savaşta gücünüzü artırır.',savas:()=>{const r=str(s)/pstr(s,s.P[a.i],a.i);return'Güç dengesi '+(r>1.4?'sizden yana':r>1.1?'az farkla sizden yana':r>.9?'başa baş':r>.7?'az farkla onlardan yana':'onlardan yana')+'. Savaş sürdükçe geçim düşer. Kazanılan bölgeyi yönetmek de devlet ister.'},baris:()=>'Üstünseniz ya da savaş uzadıysa kabul olasılığı yüksektir.'})[a.t]();

