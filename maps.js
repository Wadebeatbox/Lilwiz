// 能用手指滑動、放大的地圖，和上面的雷達、衛星雲圖
"use strict";
(()=>{
const R=Math.PI/180,mer=a=>Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,a))*R/2))/R,lat=y=>(2*Math.atan(Math.exp(y*R))-Math.PI/2)/R,turn=x=>((x+540)%360+360)%360-180,FONT='24px "Cubic 11","PingFang TC",monospace';
// 海岸線先算好，滑動時才順
let land=null;function coast(){if(land||!window.COAST)return land;land=COAST.map(p=>{const q=new Path2D();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){const x=p[i]/100,y=mer(p[i+1]/100);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;i?q.lineTo(x,y):q.moveTo(x,y)}q.closePath();return[q,x0,x1,y0,y1]});return land}
// 中心經緯度，上下左右大約幾度。同一張圖再呼叫一次時，滑過的位置不會跑掉
window.map=(c,lon,la,half,draw,h=520,opt={})=>{let m=c.lw;const key=[lon,la,half,h].join();if(!m)m=c.lw=make(c);m.draw=draw;m.opt=opt;m.h=h;if(m.key!==key){m.key=key;m.home=[lon,mer(la),360/half*Math.max(.2,Math.cos(la*R))];if(!m.moved)m.reset()}m.paint();return m};
function make(c){const m={c,moved:false,lon:0,y:0,k:2,full:false},W=720;let raf=0;
 const H=()=>c.height,size=()=>{const h=m.full&&m.pane?Math.max(200,Math.round(W*m.pane.clientHeight/Math.max(1,m.pane.clientWidth))):m.h;if(c.width!==W||c.height!==h){c.width=W;c.height=h}};
 const fix=()=>{m.k=Math.max(Math.max(2,H()/340),Math.min(600,m.k));m.lon=turn(m.lon);const top=mer(85)-H()/2/m.k;m.y=top<0?0:Math.max(-top,Math.min(top,m.y))};
 m.reset=()=>{[m.lon,m.y,m.k]=m.home;m.moved=false;if(m.back)m.back.hidden=true};
 m.ask=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;m.paint()})};
 m.touch=()=>{m.moved=true;if(m.back)m.back.hidden=false;m.ask();clearTimeout(m.idle);m.idle=setTimeout(()=>{if(m.opt.rest)m.opt.rest()},500)};
 m.paint=()=>{wrap();size();fix();const g=c.getContext("2d"),h=H(),k=m.k,X=x=>W/2+turn(x-m.lon)*k,Y=a=>h/2-(mer(a)-m.y)*k,v={g,m,k,W,h,X,Y,lon:m.lon,lat:lat(m.y),x0:m.lon-W/2/k,x1:m.lon+W/2/k,top:m.y+h/2/k,bot:m.y-h/2/k};
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.setLineDash([]);g.fillStyle="#000";g.fillRect(0,0,W,h);if(m.opt.under)m.opt.under(v);
  const L=coast(),see=[];if(L)for(const p of L)for(const off of[-360,0,360])if(p[2]+off>=v.x0&&p[1]+off<=v.x1&&p[4]>=v.bot&&p[3]<=v.top)see.push([p[0],off]);
  const go=f=>{for(const[p,off]of see){g.setTransform(k,0,0,-k,W/2+(off-m.lon)*k,h/2+m.y*k);f(p)}g.setTransform(1,0,0,1,0,0)};
  if(!m.opt.bare){g.fillStyle="#3c3c3a";go(p=>g.fill(p))}if(m.opt.mid)m.opt.mid(v);g.strokeStyle=m.opt.bare?"#c4c4be":"#8e8e89";g.lineWidth=2/k;go(p=>g.stroke(p));
  g.font=FONT;m.draw({X,Y,ctx:g,view:v,seg(p,q,col){const a=X(p[0]),b=a+turn(q[0]-p[0])*k;g.strokeStyle=col;g.lineWidth=k<4?3:5;g.beginPath();g.moveTo(a,Y(p[1]));g.lineTo(b,Y(q[1]));g.stroke()},
   dot(o,a,col,s,z=6){const x=X(o),y=Y(a);if(x<-40||x>W+40||y<-40||y>h+40)return;g.fillStyle="#000";g.fillRect(x-z-2,y-z-2,z*2+4,z*2+4);g.fillStyle=col;g.fillRect(x-z,y-z,z*2,z*2);if(s){const l=x>W-120;g.textAlign=l?"right":"left";g.lineWidth=5;g.strokeStyle="#000";const tx=x+(l?-14:14);g.strokeText(s,tx,y+8);g.fillText(s,tx,y+8)}},
   line(l,col,dash){if(l.length<2)return;g.strokeStyle=col;g.lineWidth=5;g.setLineDash(dash?[10,8]:[]);g.beginPath();let x=X(l[0][0]);l.forEach((p,i)=>{if(i)x+=turn(p[0]-l[i-1][0])*k;i?g.lineTo(x,Y(p[1])):g.moveTo(x,Y(p[1]))});g.stroke();g.setLineDash([])}})};
 // 放大鈕、縮小鈕、全螢幕
 const btn=(n,s,f)=>{const b=el("button");b.append(art(n));b.setAttribute("aria-label",s);b.onclick=e=>{e.stopPropagation();f()};return b};
 const zoom=(f,x=W/2,y=H()/2)=>{const a=m.lon+(x-W/2)/m.k,b=m.y-(y-H()/2)/m.k;m.k*=f;fix();m.lon=a-(x-W/2)/m.k;m.y=b+(y-H()/2)/m.k;m.touch()};m.zoom=zoom;
 m.grow=on=>{m.full=on;if(m.shut){m.shut.hidden=!on;m.bigb.hidden=on}m.box.classList.toggle("full",on);whole();m.paint();if(m.opt.rest)m.opt.rest()};
 function wrap(){if(m.pane){if(m.opt.ctl&&m.opt.ctl.parentNode!==m.box)m.box.append(m.opt.ctl);return}if(!c.parentNode)return;const d=el("div","mapbox"),p=el("div","pane"),r=el("div","tools");c.replaceWith(d);p.append(c,r);d.append(p);m.back=btn("返回","回到原來的位置",()=>{m.reset();m.ask();if(m.opt.rest)m.opt.rest()});m.back.hidden=!m.moved;const big=btn("全螢幕","全螢幕",()=>m.grow(true)),x=m.shut=btn("叉","關閉全螢幕",()=>m.grow(false));m.bigb=big;x.className="shut";x.hidden=!m.full;big.hidden=m.full;r.append(x,big,btn("加","放大",()=>{if(m.opt.big&&!m.full)m.grow(true);zoom(1.7)}),btn("減","縮小",()=>zoom(1/1.7)),m.back);m.box=d;m.pane=p;if(m.opt.ctl)d.append(m.opt.ctl)}
 // 手指：一指滑動、兩指放大、點兩下放大
 const P=new Map();let went=0,vx=0,vy=0,last=0,fly=0,tapAt=0,tx=0,ty=0;const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H()]};c.style.touchAction="none";c.style.width="100%";
 c.addEventListener("pointerdown",e=>{cancelAnimationFrame(fly);if(!P.size)went=0;P.set(e.pointerId,at(e));vx=vy=0;last=performance.now();try{c.setPointerCapture(e.pointerId)}catch(x){}});
 c.addEventListener("pointermove",e=>{const o=P.get(e.pointerId);if(!o)return;const n=at(e),dx=n[0]-o[0],dy=n[1]-o[1];if(P.size===1){went+=Math.hypot(dx,dy);if(went<12)return;P.set(e.pointerId,n);const t=performance.now(),s=Math.max(8,t-last);last=t;vx=vx*.6+dx/s*.4;vy=vy*.6+dy/s*.4;m.lon-=dx/m.k;m.y+=dy/m.k;fix();m.touch()}else if(P.size===2){went=99;const q=[...P.entries()].find(z=>z[0]!==e.pointerId)[1],f=Math.hypot(n[0]-q[0],n[1]-q[1])/Math.max(10,Math.hypot(o[0]-q[0],o[1]-q[1]));m.lon-=dx/2/m.k;m.y+=dy/2/m.k;P.set(e.pointerId,n);zoom(f,(n[0]+q[0])/2,(n[1]+q[1])/2)}});
 const up=e=>{if(!P.delete(e.pointerId)||P.size)return;if(went<12){const[x,y]=at(e),t=Date.now();if(e.type==="pointerup"){if(t-tapAt<320&&Math.hypot(x-tx,y-ty)<50){tapAt=0;zoom(2,x,y)}else{tapAt=t;tx=x;ty=y}}return}if(performance.now()-last>60)return;let t0=performance.now();const step=t=>{const d=Math.min(40,t-t0);t0=t;vx*=Math.pow(.996,d);vy*=Math.pow(.996,d);if(Math.hypot(vx,vy)<.03)return;m.lon-=vx*d/m.k;m.y+=vy*d/m.k;fix();m.touch();fly=requestAnimationFrame(step)};fly=requestAnimationFrame(step)};c.addEventListener("pointerup",up);c.addEventListener("pointercancel",up);
 // opt.big：小張的時候點一下就放大成全螢幕；opt.pick(x,y,地圖)：點到東西時回傳 true
 c.addEventListener("click",e=>{if(went>=12){e.stopImmediatePropagation();went=0;return}const[x,y]=at(e);if(m.opt.pick&&m.opt.pick(x,y,m)){tapAt=0;return}if(m.opt.big&&!m.full){tapAt=0;m.grow(true)}},true);
 c.addEventListener("wheel",e=>{e.preventDefault();const[x,y]=at(e);zoom(Math.exp(-e.deltaY/400),x,y)},{passive:false});
 const fit=()=>{if(!c.isConnected){if(m.full){m.full=false;whole()}return}if(m.full)m.paint()};addEventListener("resize",()=>setTimeout(fit,60));
 all.push(new WeakRef(m));return m}
const all=[],whole=()=>document.body.classList.toggle("mapfull",all.some(r=>{const m=r.deref();return m&&m.full&&m.c.isConnected}));window.mapSmall=()=>{for(const r of all){const m=r.deref();if(m&&m.full)m.grow(false)}};addEventListener("keydown",e=>{if(e.key==="Escape")mapSmall()});

// ---------- 圖磚 ----------
const kept=new Map(),wake=new Set(),ping=()=>{for(const f of wake)f()};
function tile(u){let t=kept.get(u);if(t){kept.delete(u);kept.set(u,t);return t}t={ok:0,img:new Image()};t.img.decoding="async";t.img.referrerPolicy="no-referrer";t.img.onload=()=>{t.ok=1;ping()};t.img.onerror=()=>{t.ok=-1;t.at=Date.now();ping()};t.img.src=u;kept.set(u,t);if(kept.size>500)for(const[k,o]of kept){if(kept.size<=400)break;if(o.ok)kept.delete(k)}return t}
// 畫滿畫面的圖磚，還沒到的先用粗一點的那張墊著。回傳還缺幾張
function tiles(v,lo,hi,url){const z=Math.max(lo,Math.min(hi,Math.round(Math.log2(v.k*360/256)+.2))),n=2**z,s=360/n,g=v.g;let miss=0;const a=Math.floor((v.x0+180)/s),b=Math.floor((v.x1+180)/s),top=Math.max(0,Math.floor((180-v.top)/s)),end=Math.min(n-1,Math.floor((180-v.bot)/s));g.imageSmoothingEnabled=true;
 for(let y=top;y<=end;y++)for(let x=a;x<=b;x++){const X=Math.round(v.W/2+(x*s-180-v.lon)*v.k),X2=Math.round(v.W/2+((x+1)*s-180-v.lon)*v.k),Y=Math.round(v.h/2-(180-y*s-v.m.y)*v.k),Y2=Math.round(v.h/2-(180-(y+1)*s-v.m.y)*v.k),q=(x%n+n)%n,t=tile(url(z,q,y));if(t.ok>0)g.drawImage(t.img,X,Y,X2-X,Y2-Y);else if(!t.ok){miss++;for(let u=1;z-u>=lo;u++){const p=kept.get(url(z-u,q>>u,y>>u));if(p&&p.ok>0){const w=p.img.width/2**u;g.drawImage(p.img,(q%2**u)*w,(y%2**u)*w,w,w,X,Y,X2-X,Y2-Y);break}}}}return miss}

// ---------- 雷達 ----------
const TEN=6e5,stamp=t=>new Date(t).toISOString().replace(/[-:T]/g,"").slice(0,12);
let RV=[],rvAt=0,rvBad=false;async function rain(){if(Date.now()-rvAt<24e4)return;rvAt=Date.now();try{const d=await load("https://api.rainviewer.com/public/weather-maps.json");RV=(d.radar.past||[]).filter(f=>/^\/v2\/radar\/[\w-]+$/.test(f.path)).map(f=>[f.time*1000,f.path]);rvBad=false}catch(e){rvBad=true;rvAt=Date.now()-2e5}ping()}
// 氣象署的回波圖是白底，把沒有顏色的地方變黑，只留回波，再照地圖的投影拉正
const BOX=[115,126.5,17.75,29.25],shots=new Map();
function shot(t){let s=shots.get(t);if(s&&!(s.ok<0&&Date.now()-s.at>6e4))return s;s={ok:0};shots.set(t,s);if(shots.size>30)shots.delete([...shots.keys()].sort()[0]);const i=new Image();i.referrerPolicy="no-referrer";i.onerror=()=>{s.ok=-1;s.at=Date.now();ping()};i.onload=()=>{s.c=echo(i);s.ok=1;ping()};i.src="https://www.cwa.gov.tw/Data/radar/CV1_1000_"+stamp(t+288e5)+".png";return s}
function echo(img){const N=1000,mk=()=>{const c=document.createElement("canvas");c.width=c.height=N;return c},a=mk(),g=a.getContext("2d");g.drawImage(img,0,0,N,N);g.globalCompositeOperation="saturation";g.fillStyle="#808080";g.fillRect(0,0,N,N);g.globalCompositeOperation="difference";g.drawImage(img,0,0,N,N);const all=(op,f)=>{g.globalCompositeOperation=op;g.fillStyle=f;g.fillRect(0,0,N,N)};all("difference","#fff");all("lighter","#1c1c1c");all("difference","#fff");g.globalCompositeOperation="lighter";for(let i=0;i<6;i++)g.drawImage(a,0,0);g.globalCompositeOperation="multiply";g.drawImage(img,0,0,N,N);g.globalCompositeOperation="source-over";g.fillStyle="#000";g.fillRect(0,0,390,210);g.fillRect(0,885,150,115);g.fillRect(925,670,75,330);
 const o=mk(),q=o.getContext("2d"),T=mer(BOX[3]),B=mer(BOX[2]);for(let y=0;y<N;y+=4){const l0=lat(T-(T-B)*y/N),l1=lat(T-(T-B)*(y+4)/N),s0=(BOX[3]-l0)/11.5*N,s1=(BOX[3]-l1)/11.5*N;q.drawImage(a,0,s0,N,s1-s0,0,y,N,4)}a.width=a.height=0;return o}
function radar(v,t){const g=v.g,off=Math.round((v.lon-120.75)/360)*360,x0=v.W/2+(BOX[0]+off-v.lon)*v.k,x1=v.W/2+(BOX[1]+off-v.lon)*v.k,y0=v.Y(BOX[3]),y1=v.Y(BOX[2]),hit=x1>0&&x0<v.W&&y1>0&&y0<v.h,all=x0<=0&&x1>=v.W&&y0<=0&&y1>=v.h;const r={t:0,miss:0,tw:false};let c=null;
 if(hit)for(let i=0;i<4;i++){const s=shot(t-i*TEN);if(s.ok>0){c=s;r.t=t-i*TEN;r.tw=true;break}if(!s.ok){r.miss++;break}}
 if(hit&&!c)for(const[k,s]of[...shots].sort((a,b)=>b[0]-a[0]))if(s.ok>0&&k<=t){c=s;r.t=k;r.tw=true;break}
 if(!all||hit&&!c&&!r.miss){const f=[...RV].reverse().find(f=>f[0]<=t+6e4);if(f){g.save();if(c){g.beginPath();g.rect(0,0,v.W,v.h);g.rect(x0,y0,x1-x0,y1-y0);g.clip("evenodd")}r.miss+=tiles(v,1,7,(z,x,y)=>`https://tilecache.rainviewer.com${f[1]}/256/${z}/${x}/${y}/2/1_1.png`);g.restore();if(!r.t)r.t=f[0]}else if(!r.t&&!rvBad)r.miss++}
 if(c){g.save();g.globalCompositeOperation="lighten";g.imageSmoothingEnabled=v.k<90;g.drawImage(c.c,x0,y0,x1-x0,y1-y0);g.restore()}return r}

// ---------- 衛星雲圖：看地圖中間在哪，用那裡的衛星 ----------
let JMA=[],jmaAt=0,jmaBad=false;async function himawari(){if(Date.now()-jmaAt<24e4)return;jmaAt=Date.now();try{const d=await load("https://www.jma.go.jp/bosai/himawari/data/satimg/targetTimes_fd.json");JMA=d.map(x=>x.validtime).filter(s=>/^\d{14}$/.test(s)).map(s=>[Date.parse(s.replace(/(....)(..)(..)(..)(..)(..)/,"$1-$2-$3T$4:$5:$6Z")),s]).slice(-40);jmaBad=false}catch(e){jmaBad=true;jmaAt=Date.now()-2e5}ping()}
const iso=t=>new Date(t).toISOString().slice(0,19)+"Z",wms=(l,step,t)=>(z,x,y)=>{const s=40075016.6856/2**z,a=-20037508.3428+x*s,b=20037508.3428-(y+1)*s;return`https://view.eumetsat.int/geoserver/wms?service=WMS&version=1.1.1&request=GetMap&layers=${l}&styles=&format=image/png&srs=EPSG:3857&width=256&height=256&bbox=${[a,b,a+s,b+s].map(n=>n.toFixed(2)).join(",")}&time=${iso(t)}`};
const bird=o=>{o=turn(o);return o>=75||o<-170?"向日葵衛星":o<-105?"GOES-West 衛星":o<-35?"GOES-East 衛星":"Meteosat 衛星"};
function cloud(v,t){const n=bird(v.lon),g=v.g,r={t:0,miss:0,n};if(n[0]==="向"){const f=[...JMA].reverse().find(f=>f[0]<=t+6e4);if(!f){if(!jmaBad)r.miss=1;return r}r.t=f[0];r.miss=tiles(v,3,5,(z,x,y)=>`https://www.jma.go.jp/bosai/himawari/data/satimg/${f[1]}/fd/${f[1]}/B13/TBB/${z}/${x}/${y}.jpg`);g.save();g.globalCompositeOperation="difference";g.fillStyle="#323232";g.fillRect(0,0,v.W,v.h);g.globalCompositeOperation="color-dodge";g.fillStyle="#5a5a5a";g.fillRect(0,0,v.W,v.h);g.restore()}
 else if(n[0]==="M"){const e=v.lon>30;r.t=Math.floor((t-15e5)/9e5)*9e5;r.miss=tiles(v,1,6,wms(e?"msg_iodc:ir108":"msg_fes:ir108",9e5,r.t))}
 else{r.t=Math.floor((t-36e5)/TEN)*TEN;const w=n.includes("West")?"GOES-West":"GOES-East";r.miss=tiles(v,1,6,(z,x,y)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${w}_ABI_Band13_Clean_Infrared/default/${iso(r.t)}/GoogleMapsCompatible_Level6/${z}/${y}/${x}.png`)}return r}

// ---------- 雷達和雲圖的按鈕、時間軸 ----------
// modes：可以選的圖；paint(g)：上面要再畫什麼
window.sky2=(modes,first,paint)=>{let mode=first,at=0,play=0,m=null;const ctl=el("div","stack ctl"),row=el("div","two"),bar=el("div","play"),go=el("button"),slide=el("input"),say=el("p","small"),key=el("canvas");row.style.gridTemplateColumns=`repeat(${modes.length},1fr)`;
 const NAME={none:"地圖",rain:"雷達",cloud:"雲圖",both:"都看"},end=()=>Math.floor((Date.now()-3e5)/TEN)*TEN,time=()=>end()-(12-at)*TEN;at=12;
 modes.forEach(k=>{const b=el("button",k===mode?"on":"",NAME[k]);b.onclick=()=>{mode=k;[...row.children].forEach(x=>x.classList.toggle("on",x===b));o.fresh();o.again()};row.append(b)});
 slide.type="range";slide.min=0;slide.max=12;slide.value=12;slide.setAttribute("aria-label","時間");slide.oninput=()=>{stop();at=+slide.value;o.again()};
 const face=()=>{go.replaceChildren(art(play?"暫停":"播放"));go.setAttribute("aria-label",play?"暫停":"播放最近 2 小時")},stop=()=>{clearTimeout(play);play=0;face()},step=()=>{if(!key.isConnected||document.hidden||!key.offsetParent){stop();return}if(o.miss&&o.waits++<16){play=setTimeout(step,250);return}o.waits=0;at=at>=12?0:at+1;slide.value=at;o.again();play=setTimeout(step,at>=12?1400:o.miss?250:420)};
 go.onclick=()=>{if(play)stop();else{at=12;o.waits=0;play=setTimeout(step,10);face()}};bar.append(go,slide);key.width=720;key.height=46;key.style.width="100%";ctl.append(row,bar,say,key);
 const scale=()=>{const g=key.getContext("2d"),L=["#00ffff","#00c8ff","#0096ff","#0000ff","#00ff00","#00c800","#009600","#ffff00","#ffc800","#ff9600","#ff0000","#c80000","#960000","#ff00ff"];g.fillStyle="#000";g.fillRect(0,0,720,46);L.forEach((c,i)=>{g.fillStyle=c;g.fillRect(90+i*36,4,34,14)});g.font=FONT;g.fillStyle="#a9a9a4";g.textAlign="left";g.fillText("小雨",20,22);g.textAlign="right";g.fillText("大雨",700,22);g.textAlign="center";[0,15,30,45,60].forEach(v=>g.fillText(v,90+v/5*36,42));};
 const o={ctl,miss:0,waits:0,get bare(){return mode==="cloud"||mode==="both"},under(v){this.a=this.b=null;if(mode==="cloud"||mode==="both")this.a=cloud(v,time())},mid(v){if(mode==="rain"||mode==="both")this.b=radar(v,time());const a=this.a,b=this.b,h=x=>{const d=new Date(x);return d.getFullYear()+"/"+md(d)+" "+hm(d)};this.miss=(a?a.miss:0)+(b?b.miss:0);bar.hidden=mode==="none";key.hidden=!(b&&b.tw);say.hidden=mode==="none";
   const s=[];if(b)s.push(b.t?"雷達 "+h(b.t)+"（"+(b.tw?"氣象署":"RainViewer")+"）":b.miss?"雷達讀取中…":rvBad?"連不上雷達":"沒有雷達資料");if(b&&b.t&&!b.tw)s.push("藍色小雨，黃色紅色大雨");if(a)s.push(a.t?"雲圖 "+h(a.t)+"（"+a.n+"）":a.miss?"雲圖讀取中…":"連不上雲圖");if(this.miss&&(a&&a.t||b&&b.t))s.push("讀取中…");const t=s.join("　");if(say.textContent!==t)say.textContent=t},
  rest(){if(m)m.ask()},fresh(){if(mode==="rain"||mode==="both")rain();if(mode==="cloud"||mode==="both")himawari()},again(){if(m)m.ask()},bind(x){m=x;wake.add(()=>{if(x.c.isConnected&&x.c.offsetParent)x.ask()});return x},get mode(){return mode}};face();scale();return o};
// 過去某一天的彩色衛星照片，也可以滑動
window.photo=(layers,day)=>({bare:true,under(v){layers.split(",").forEach((l,i)=>{v.g.save();if(i)v.g.globalCompositeOperation="lighten";tiles(v,1,l.startsWith("VIIRS")||l.startsWith("MODIS")?9:6,(z,x,y)=>`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/${l}/default/${day}/GoogleMapsCompatible_Level9/${z}/${y}/${x}.jpg`);v.g.restore()})}});
window.mapWake=f=>wake.add(f);
})();
