const $=s=>document.querySelector(s),pages=[...document.querySelectorAll('section')];
let page=0;
document.querySelectorAll('.next').forEach(b=>b.onclick=()=>{pages[page].classList.remove('on');page=(page+1)%pages.length;pages[page].classList.add('on');scrollTo(0,0)});
$('#env').onclick=()=>{$('#env').hidden=true;$('#letter').hidden=false;rain(25)};

function petal(x,y){const p=document.createElement('div');p.className='fall';p.style.cssText=`left:${x}px;top:${y}px;border-radius:70% 0;animation-duration:${2.5+Math.random()*3}s;--x:${Math.random()*160-80}px;background:hsl(${338+Math.random()*12} 80% ${62+Math.random()*20}%)`;document.body.append(p);setTimeout(()=>p.remove(),5600)}
function rain(n){for(let i=0;i<n;i++)setTimeout(()=>petal(Math.random()*innerWidth,-20),i*70)}
setInterval(()=>{if(page<pages.length-1&&!document.hidden)petal(Math.random()*innerWidth,-20)},700);

/* 3D bead bouquet: points on surfaces, rotated and depth-sorted each frame */
const cv=$('#c'),g=cv.getContext('2d'),H=300,S=4;let W,img,zb,rgb,ids;
const P=[],TAU=Math.PI*2,mix=(a,b,t)=>{t=Math.max(0,Math.min(1,t));return a.map((v,i)=>v+(b[i]-v)*t)};
function surf(nu,nv,f,col,id=0){
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu*2-1,v=j/nv,p=f(u,v),a=f(u+.01,v),b=f(u,v+.01),
  d=a.map((q,k)=>q-p[k]),e=b.map((q,k)=>q-p[k]),
  n=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],l=Math.hypot(...n)||1,c=col(u,v),r=Math.random;
  P.push([...p,n[0]/l,n[1]/l,n[2]/l,...c.map(q=>q*(.93+r()*.14)),id,(r()-.5)*260,-90-r()*160,(r()-.5)*260,r()*.7+p[1]/600])}}

const heads=[];
for(let i=0;i<18;i++){const rr=52*Math.sqrt((i+.3)/18),a=i*2.4;heads.push([rr*Math.cos(a),192-rr*rr/125,rr*Math.sin(a)*.75,a])}
heads.forEach(([x,y,z,a],i)=>{
 const lx=x/120,lz=z/120,at=(px,py,pz)=>[x+px+py*lx,y+py,z+pz+py*lz];
 for(let k=0;k<6;k++){const out=k%2==0;
  surf(30,44,(u,v)=>{const th=a+k*TAU/6+u*1.05*Math.sqrt(Math.max(0,1-((v-.4)/.61)**2)),
    r=13.5*Math.sin(Math.PI*(.1+.68*v))**.7*(out?1.07:.92)*(1-.07*u*u);
    return at(r*Math.sin(th),v*(out?29:32)*(1-.08*u*u),r*Math.cos(th))},
   (u,v)=>{let c=mix([168,38,62],[238,98,112],v*1.8);c=mix(c,[252,196,176],(Math.abs(u)-.6)*2.2+(v-.75)*1.6);
    return mix(c,[190,44,70],(1-Math.abs(u)*3)*(1-v)+(Math.sin(u*17)>.7?.25:0))},i+1)}
 surf(8,150,(u,v)=>[x*v*v+2*Math.cos(u*3.1),66+(y-64)*v,z*v*v+2*Math.sin(u*3.1)],()=>[82,128,58]);
});
for(let k=0;k<12;k++){const a=k*TAU/12+.2;
 surf(20,120,(u,v)=>{const r=8+54*v,w=9*Math.sin(Math.PI*(v*.94+.03));
  return [Math.sin(a)*r+Math.cos(a)*u*w,80+90*v+(k%3)*7*v+Math.abs(u)*4,Math.cos(a)*r*.7-Math.sin(a)*u*w]},
  u=>Math.abs(u)<.1?[140,170,90]:[66,112,54])}

/* kraft paper: two layered cones, lower at the front */
const weave=(u,v)=>1+.09*Math.sin(u*230)*Math.sin(v*150)+.06*Math.sin(u*19+v*7);
[[1,0,[184,142,98]],[.9,-12,[158,116,78]]].forEach(([s,drop,c],n)=>surf(520,170,(u,v)=>{
  const th=u*Math.PI,f=Math.cos(th),top=178-30*f+10*Math.abs(Math.sin(th*3+n))+drop,
  r=(12+58*v**.85)*s+1.5*Math.sin(th*14+n)*v+(n?1.5:0);
  return [r*Math.sin(th),66+(top-66)*v,r*.74*f]},
 (u,v)=>v>.975?[240,218,178]:c.map(q=>q*weave(u,v))));
surf(260,80,(u,v)=>{const th=u*Math.PI,r=14+15*Math.sin(v*2.1)+1.5*Math.sin(th*12)*v;return [r*Math.sin(th),66-52*v,r*.74*Math.cos(th)]},
 (u,v)=>[178,136,92].map(q=>q*weave(u,v)));

/* ribbon and bow */
const pink=u=>Math.abs(u)>.75?[248,170,170]:[222,112,126];
surf(330,14,(u,v)=>{const th=u*Math.PI;return [15*Math.sin(th),62+10*v,11.5*Math.cos(th)]},()=>[214,104,120]);
for(const s of [-1,1]){
 surf(16,240,(u,v)=>{const t=v*TAU,w=5*Math.sin(v*Math.PI)+1.5;return [s*(16-16*Math.cos(t)),67+Math.sin(t)*11+s*0+u*w,19+4*Math.sin(v*Math.PI)]},pink);
 surf(16,150,(u,v)=>[s*(3+25*v+4*Math.sin(v*6))+u*(3.5+2*v),64-(s<0?52:44)*v,18+9*Math.sin(v*2)],pink);
}
surf(40,40,(u,v)=>{const t=u*Math.PI,p=v*Math.PI;return [6*Math.sin(p)*Math.cos(t),67+6*Math.cos(p),20+6*Math.sin(p)*Math.sin(t)]},()=>[228,120,132]);

let yaw=0,spin=0,start=0,drag=null,moved=0;
const drift=[];
function size(){W=Math.max(140,Math.round(H*innerWidth/innerHeight));cv.width=W*S;cv.height=H*S;img=g.createImageData(W*S,H*S);zb=new Float32Array(W*H);rgb=new Float32Array(W*H*3);ids=new Uint8Array(W*H)}
size();addEventListener('resize',size);
for(let i=0;i<70;i++)drift.push([Math.random(),Math.random()*H,.15+Math.random()*.4]);
const L=[-.5,.6,.62];
function frame(now){
 requestAnimationFrame(frame);
 if(page!=1){start=0;return}
 start=start||now;const t=(now-start)/1000,a=spin+.35*Math.sin(t*.5),ca=Math.cos(a),sa=Math.sin(a);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,ray=Math.max(0,Math.sin((x-y*.6)*.09))*Math.max(0,1-y/230),gl=Math.max(0,1-Math.hypot(x-W/2,y-130)/190);
  rgb[i*3]=14+46*gl+26*ray;rgb[i*3+1]=8+25*gl+17*ray;rgb[i*3+2]=7+17*gl+9*ray;zb[i]=-1e9;ids[i]=0}
 const put=(x,y,z,r,gg,b,id)=>{if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(z<=zb[i])return;zb[i]=z;rgb[i*3]=r;rgb[i*3+1]=gg;rgb[i*3+2]=b;ids[i]=id};
 const K=Math.min(1.3,(W-6)/140);
 for(const p of P){
  let x=p[0],y=p[1],z=p[2];
  const k=Math.min(1,Math.max(0,(t-p[13])/1.4)),q=(1-k)**3;x+=p[10]*q;y+=p[11]*q;z+=p[12]*q;
  const X=x*ca+z*sa,Z=z*ca-x*sa,Y=(y-122)*.985-Z*.17;
  let nx=p[3]*ca+p[5]*sa,ny=p[4],nz=p[5]*ca-p[3]*sa;if(nz<0){nx=-nx;ny=-ny;nz=-nz}
  const d=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]),l=.45+.72*d,h=d**14*45;
  put(Math.round(W/2+X*K),Math.round(152-Y*K),Z+(y-122)*.17,p[6]*l+h,p[7]*l+h,p[8]*l+h,p[9]);
 }
 for(const f of drift){f[1]=(f[1]+f[2])%H;const x=Math.round(f[0]*W+4*Math.sin(t+f[1]*.05)),y=Math.floor(f[1]);
  for(let n=0;n<4;n++)put(x+n%2,y+(n>>1),f[2]>.35?999:-999,206,108,104,0)}
 const d=img.data;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;
  for(let j=0;j<S;j++)for(let k=0;k<S;k++){const m=j==3||k==3?.45:j==0||k==0?1.18:1,o=((y*S+j)*W*S+x*S+k)*4;
   d[o]=rgb[i*3]*m;d[o+1]=rgb[i*3+1]*m;d[o+2]=rgb[i*3+2]*m;d[o+3]=255}}
 g.putImageData(img,0,0);
}
requestAnimationFrame(frame);
cv.onpointerdown=e=>{drag=e.clientX;moved=0};
cv.onpointermove=e=>{if(drag===null)return;const d=e.clientX-drag;drag=e.clientX;spin+=d*.01;moved+=Math.abs(d)};
cv.onpointercancel=()=>drag=null;
cv.onpointerup=e=>{drag=null;if(moved>8)return;const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*W),y=Math.floor((e.clientY-r.top)/r.height*H);
 if(ids[y*W+x])for(let n=0;n<14;n++)setTimeout(()=>petal(e.clientX+Math.random()*40-20,e.clientY),n*50)};

const cols=['#f2a7b8','#fbe3d2','#e2778f','#f7c6cf','#fff3e4','#c94f68'];
$('#intro').onclick=()=>{const z=Math.max(110,innerWidth/6),nx=Math.ceil(innerWidth/z*1.7),ny=Math.ceil(innerHeight/z*1.7);
 for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){const e=document.createElement('div'),c=cols[Math.random()*6|0];e.className='bloom';
  e.style.cssText=`left:${x*z*.6-z*.6+Math.random()*30}px;top:${y*z*.6-z*.6+Math.random()*30}px;animation-delay:${Math.random()*.5}s`;
  e.innerHTML=`<svg width="${z*1.3}" height="${z*1.3}" viewBox="-50 -50 100 100">${[0,60,120,180,240,300].map(a=>`<ellipse cy="-25" rx="17" ry="25" fill="${c}" stroke="#b9607233" transform="rotate(${a})"/>`).join('')}<circle r="11" fill="#e9b45c"/></svg>`;
  document.body.append(e);setTimeout(()=>e.remove(),3100)}
 setTimeout(()=>$('#intro').remove(),1100)};
/* songs */
const audio={sila:new Audio('sila.mp3'),cloud9:new Audio('cloud9.mp3')};
function paint(){document.querySelectorAll('.play').forEach(b=>b.querySelector('.state').textContent=audio[b.dataset.song].paused?'▶ Play':'❚❚ Pause');$('.tape').classList.toggle('playing',Object.values(audio).some(a=>!a.paused))}
Object.values(audio).forEach(a=>a.onplay=a.onpause=a.onended=paint);
document.querySelectorAll('.play').forEach(btn=>btn.onclick=()=>{const a=audio[btn.dataset.song],start=a.paused;Object.values(audio).forEach(o=>o.pause());if(start)a.play().catch(()=>btn.querySelector('.state').textContent='Tap to retry')});
const notes=['For your smile.','For your eyes.','For your laugh.','For your kind heart.','For every good morning.','For every good night.','For being brave.','For making me happy.','For your silly moments.','For your dreams.','For the way you care.','For our memories.','For our next adventure.','For your patience.','For being you.','For all the hugs I owe you.','For today.','For this whole new year.','And one for forever. 💗'];
let got=0;
notes.forEach((t,i)=>{const b=document.createElement('button');b.textContent='💋';b.setAttribute('aria-label','Kiss '+(i+1));$('#kisses').append(b);
 b.onclick=e=>{if(!b.classList.contains('got')){b.classList.add('got');$('#count').textContent=++got}
  $('#note').textContent=got==19?t+' All 19 are yours. Happy birthday!':t;if(got==19)rain(60);
  const r=b.getBoundingClientRect(),p=document.createElement('span');p.className='pop';p.textContent='💋';p.style.cssText=`left:${r.left+10}px;top:${r.top}px`;document.body.append(p);setTimeout(()=>p.remove(),1000)}});
