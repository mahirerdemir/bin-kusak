addEventListener('resize',()=>{if(!s)return;size();hud();build()});
let on=0;function go(){if(!on){on=1;requestAnimationFrame(loop);document.fonts?.ready.then(()=>pins())}}
function boot(d){vw=innerWidth;let o=d?.v==2?d:null;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(o?.v==2&&o.laws&&o.ev){s=o;for(const[k,v]of Object.entries({marks:{},imp:{},prac:{},hab:{},guard:{},el:0,zor:0}))s[k]=s[k]??v;for(const k in s.laws){s.imp[k]=s.imp[k]??85;s.prac[k]=s.prac[k]??s.laws[k]}if(s.ev!='ulku'&&!evo(s)){s.pick=null;draw(s)}hud();size();build();if(s.ph=='yer')show({t:'yer'});else if(s.ph=='oz'&&s.last)open({t:'oz'});else{s.ph='';if(s.over)open({t:'son'});else coach()}}else neu();go()}
const h=window.claude?.hot;h?.ready?h.ready(boot):boot(h?.data)}
