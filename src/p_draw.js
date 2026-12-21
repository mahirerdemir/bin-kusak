// --- çizim
const Q=()=>Math.min(vw<700?1.5:1.7,Math.max(.8,cam.z*dpr));
function build(fade){LO=dress(layout(s));const q=Q(),b=document.createElement('canvas');b.width=WW*q;b.height=(WH+70)*q;const c=b.getContext('2d');c.setTransform(q,0,0,q,0,60*q);paint(c,LO);if(fade&&buf&&!calm.matches){old=buf;fadeT=performance.now()}else old=null;buf=b}
const px=(x,y)=>[(x-cam.x)*cam.z+vw/2,(y-cam.y)*cam.z+(top0+vh-bot0)/2];
function frame(now){const t=calm.matches?0:now/1000;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#246c84';g.fillRect(0,0,vw,vh);if(!buf)return;
 const[ox,oy]=px(0,-60),w=WW*cam.z,h=(WH+70)*cam.z,k=old?Math.min(1,(now-fadeT)/1100):1;if(old){g.drawImage(old,ox,oy,w,h);g.globalAlpha=k}g.drawImage(buf,ox,oy,w,h);g.globalAlpha=1;if(k==1)old=null;
 const[zx,zy]=px(0,0);g.setTransform(dpr*cam.z,0,0,dpr*cam.z,dpr*zx,dpr*zy);live(g,LO,t);
 floats=floats.filter(q=>now-q.t<4400);g.textAlign='center';g.lineJoin='round';g.font='700 '+16/cam.z+'px Gabarito,Figtree,sans-serif';for(const q of floats){const u=(now-q.t)/4400;if(u<0)continue;g.globalAlpha=u<.7?1:(1-u)/.3;g.lineWidth=5/cam.z;g.strokeStyle='#fffaf0';const y=q.y-(calm.matches?0:u*28);g.strokeText(q.s,q.x,y);g.fillStyle=q.c;g.fillText(q.s,q.x,y)}g.globalAlpha=1}
let last=0;function loop(n){if(n-last>32&&!document.hidden){last=n;frame(n)}requestAnimationFrame(loop)}
function clampCam(){cam.x=Math.max(80,Math.min(WW-80,cam.x));cam.y=Math.max(60,Math.min(WH-60,cam.y))}
function size(){dpr=Math.min(2,devicePixelRatio||1);vw=innerWidth;vh=innerHeight;cv.width=vw*dpr;cv.height=vh*dpr;top0=$('top').offsetHeight;bot0=$('bot').offsetHeight;$('zoom').style.bottom=bot0+10+'px';$('rules').style.top=top0+8+'px';$('dip').style.top=top0+8+'px';$('feed').style.bottom=bot0+8+'px';fitFeed();
 if(auto){cam.z=Math.max(.62,Math.min(1.35,vw/392,(vh-top0-bot0)/430));cam.x=CX;cam.y=CY-18}clampCam();pins()}
