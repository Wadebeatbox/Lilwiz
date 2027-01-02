// 手機版的造型：顏色、外框、按鈕和電腦版造型的裝飾。每個畫面用 COL 的顏色畫
"use strict";
const COL={back:"#000",deep:"#000",main:"#dcdcd6",other:"#ffa028",ink:"#f4f4f0",mid:"#8e8e89",dim:"#3c3c3a",soft:"#a9a9a4",water:"#c4c4be",shade:"#77776f"};
const SKIN=(()=>{
const read=(k,d)=>{try{const v=localStorage.getItem("lw_"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},hex=s=>{const n=parseInt(s.slice(1),16);return[n>>16,n>>8&255,n&255]},css=c=>"#"+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join(""),mix=(a,b,t)=>{a=hex(a);b=hex(b);return css(a.map((v,i)=>v+(b[i]-v)*t))};
// 造型檔的寫法見電腦版「造型模組\說明.txt」
function parse(t){const k={name:["","",""],frame:"經典",fill:"棋盤",button:"立體",corner:"四角",scan:20,edge:[0,0,0,0],props:[],colors:{},sprites:{}},put={"名稱":v=>k.name[0]=v,"英文名稱":v=>k.name[1]=v,"日文名稱":v=>k.name[2]=v,"外框":v=>k.frame=v,"底紋":v=>k.fill=v,"按鈕":v=>k.button=v,"文字框":v=>k.corner=v,"掃描線":v=>k.scan=+v,"掃描範圍":v=>k.area=v,"我的顏色":v=>k.main=v,"對方的顏色":v=>k.other=v,"底色":v=>k.back=v,"留邊":v=>k.edge=v.split(",").map(Number),"色":v=>{const i=v.lastIndexOf(" ");k.colors[v.slice(0,i)]=v.slice(i+1)}};let pic=null;
 for(const l of t.split("\n")){const h=/^\[(.+)\]$/.exec(l);if(h){pic=k.sprites[h[1]]=[];continue}if(!l){pic=null;continue}if(pic){pic.push(l);continue}const i=l.indexOf("=");if(i<0)continue;const n=l.slice(0,i),v=l.slice(i+1);if(put[n])put[n](v);else if(/^(畫|蓋|閃甲|閃乙)$/.test(n)){const j=v.indexOf(" ");k.props.push([n,v.slice(0,j),v.slice(j+1).split(",").map(s=>s.trim())])}}return k}
const all={"0":parse("名稱=經典\n英文名稱=Classic\n日文名稱=クラシック")};for(const f in window.SKINS||{})all[f]=parse(SKINS[f]);for(const f in all)all[f].win=all[f].frame==="視窗";
const STAR="2_星艦";let id=read("skin",STAR);if(!all[id])id=all[STAR]?STAR:"0";const now=all[id],win=now.frame==="視窗",root=document.documentElement;
if(now.main){const m=hex(now.main);Object.assign(COL,{main:now.main,other:now.other||COL.other,back:now.back||"#000",deep:mix("#000000",now.back||"#000000",.54),ink:mix(now.main,"#ffffff",.8),mid:css(m.map(v=>v*.6)),dim:css(m.map(v=>v*.28)),soft:css(m.map(v=>v*.78)),water:css(m.map(v=>v*.88)),shade:css(m.map(v=>v*.5))})}
// 按鈕和警報框：9 格的小圖
const q=s=>s.replace("#","%23"),svg=(n,l)=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${n}' height='${n}' shape-rendering='crispEdges'%3E${l.join("")}%3C/svg%3E")`,R=(x,y,w,h,c)=>`%3Crect x='${x}' y='${y}' width='${w}' height='${h}' fill='${q(c)}'/%3E`;
function key(edge,light,face,low){const l=[R(0,6,27,15,edge),R(3,3,21,21,edge),R(6,0,15,27,edge)];if(light)l.push(`%3Cpath d='M0 6h3v-3h3v-3h15v3h-15v3h-3v15h-3z' fill='${q(light)}'/%3E`);l.push(R(3,6,21,15,face),R(6,3,15,21,face));if(low)l.push(R(6,21,15,3,low),R(21,6,3,15,low));return svg(27,l)}
const box=(a,b,c,d)=>svg(36,[R(0,9,36,18,a),R(3,6,30,24,a),R(6,3,24,30,a),R(9,0,18,36,a),R(3,9,30,18,b),R(6,6,24,24,b),R(9,3,18,30,b),R(6,9,24,18,c),R(9,6,18,24,c),R(9,9,18,18,d)]);
const C=COL,face2=mix(C.deep,C.dim,.7),B=now.button==="外框"?[key(C.dim,C.mid,C.deep),key(C.mid,mix(C.deep,C.dim,.4),C.dim),key(C.mid,C.main,face2)]:now.button==="平面"?[key(C.dim,"",C.dim),key(C.mid,"",C.mid),key(C.main,"",face2)]:[key(mix(C.deep,"#000000",.5),C.mid,C.dim,mix(C.deep,C.dim,.5)),key(C.mid,mix(C.deep,"#000000",.5),face2),key(C.main,C.main,face2)];
const V={"--b0":B[0],"--b1":B[1],"--b2":B[2],"--f0":box(C.main,C.deep,C.dim,C.deep)};for(const k of["back","deep","main","other","ink","mid","dim","soft","water","shade"])V["--"+k]=C[k];V["--panel"]=C.deep;V["--cv"]="transparent";
// 舊版視窗：灰色面板、黑字；畫出來的圖維持黑底，顏色才看得清楚
if(win)Object.assign(V,{"--back":"#008080","--deep":"#c0c0c0","--panel":"#c0c0c0","--main":"#000080","--other":"#8a3c00","--ink":"#000","--mid":"#606060","--dim":"#a0a0a0","--soft":"#3a3a3a","--water":"#103c60","--shade":"#808080","--cv":"#000"});
for(const k in V)root.style.setProperty(k,V[k]);root.dataset.frame=now.frame;root.dataset.corner=now.corner;root.dataset.skin=id;
// 手機橫放時太矮，放不下裝飾，只留外框和顏色
const has=now.props.length>0,prop=()=>has&&innerHeight>=560;if(has)root.dataset.prop="1";

// ---------- 外框和裝飾，畫在最後面的畫布上 ----------
const dpr=()=>Math.max(1,window.devicePixelRatio||1),at=(s,size)=>{const m=/^(左|右|上|下|中)?([+-]?\d+)?$/.exec(s)||[],n=+(m[2]||0);return n+(m[1]==="右"||m[1]==="下"?size:m[1]==="中"?Math.floor(size/2):0)},paint=n=>now.colors[n]||(n[0]==="#"?n:{"主色":C.main,"中色":C.mid,"暗色":C.dim,"亮色":C.ink,"對方色":C.other,"底色":C.back,"深色":C.deep,"黑":"#000","白":"#fff"}[n]||"transparent");
// 一格是多少點：裝飾要放得下，又不能糊掉
function cell(){if(!prop())return 2;const e=now.edge,most=innerWidth/(165+e[0]+e[2]),d=dpr();return Math.max(1/d,Math.min(2,Math.floor(most*d)/d))}
// 裝飾佔掉的四邊（點）
function room(){if(!has)return null;const s=cell();return!prop()?[8,8,8,8]: now.edge.map(v=>Math.round(v*s))}
function word(g,cx,y,s,col,big){const n=12,c=document.createElement("canvas"),q=c.getContext("2d",{willReadFrequently:true});c.width=s.length*n+4;c.height=n+3;const f=(big?12:12)+'px "Cubic 11",monospace';q.font=f;q.textBaseline="top";q.fillStyle="#fff";const w=Math.ceil(q.measureText(s).width);q.fillText(s,0,1);const d=q.getImageData(0,0,c.width,c.height).data,k=big?1:.5,x0=Math.round(cx-w*k/2);g.fillStyle=col;for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++)if(d[(j*c.width+i)*4+3]>110)g.fillRect(x0+i*k,y+j*k,k,k)}
function prop1(g,[,kind,a],w,h){const X=i=>at(a[i],w),Y=i=>at(a[i],h),B=(x,y,w,h,c)=>{g.fillStyle=c;if(w>0&&h>0)g.fillRect(x,y,w,h)};switch(kind){
 case"方塊":B(X(0),Y(1),X(2)-X(0),Y(3)-Y(1),paint(a[4]));break;
 case"框":{const c=paint(a[4]),x=X(0),y=Y(1),u=X(2)-x,v=Y(3)-y;B(x,y,u,1,c);B(x,y+v-1,u,1,c);B(x,y,1,v,c);B(x+u-1,y,1,v,c);break}
 case"拱":{const x0=X(0),y0=Y(1),x1=X(2),y1=Y(3),mx=(x0+x1-1)/2,rx=(x1-x0)/2,ry=Math.max(1,y1-y0),c=paint(a[4]);for(let y=y0;y<y1;y++){const q=(y1-y-.5)/ry,hf=rx*Math.sqrt(Math.max(0,1-q*q)),l=Math.max(x0,Math.ceil(mx-hf)),r=Math.min(x1-1,Math.floor(mx+hf));B(l,y,r-l+1,1,c)}break}
 case"圓":{const r=+a[2],c=paint(a[3]),x0=X(0),y0=Y(1);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.7)B(x0+x,y0+y,1,1,c);break}
 case"線":{const x0=X(0),y0=Y(1),x1=X(2),y1=Y(3),n=Math.max(1,Math.abs(x1-x0),Math.abs(y1-y0)),c=paint(a[4]);for(let i=0;i<=n;i++)B(x0+Math.round((x1-x0)*i/n),y0+Math.round((y1-y0)*i/n),1,1,c);break}
 case"梯形":{const l0=X(0),r0=X(1),y0=Y(2),l1=X(3),r1=X(4),y1=Y(5),c=paint(a[6]);for(let y=y0;y<y1;y++){const t=(y-y0)/Math.max(1,y1-y0-1),p=Math.round(l0+(l1-l0)*t),q=Math.round(r0+(r1-r0)*t);B(p,y,q-p,1,c)}break}
 case"格子":{const bw=+a[4],bh=+a[5],gap=+a[6],c=paint(a[7]);if(bw+gap<1||bh+gap<1)break;for(let y=Y(1);y+bh<=Y(3);y+=bh+gap)for(let x=X(0);x+bw<=X(2);x+=bw+gap)B(x,y,bw,bh,c);break}
 case"大字":word(g,X(0),Y(1),a[2],paint(a[3]),true);break;case"小字":word(g,X(0),Y(1),a[2],paint(a[3]),false);break;
 case"圖":(now.sprites[a[2]]||[]).forEach((l,y)=>{for(let x=0;x<l.length;x++)if(l[x]!==".")B(X(0)+x,Y(1)+y,1,1,paint(l[x]))})}}
// 外框的一格，跟電腦版 Dash.cs 的 Rim 一樣。null：透明
function rim(x,y,w,h){const kind=now.frame,ex=Math.min(x,w-1-x),ey=Math.min(y,h-1-y),edge=Math.min(ex,ey),cut=kind==="八角"?12:4;
 if(kind==="齒輪"){const l=ex<ey?ey:ex;if(edge<3&&(l+2)%12<5)return null;if(edge<3&&((l+2)%12===5||(l+2)%12===11))return ex+ey>=4?"#000":null}
 if(ex+ey<cut)return null;const near=Math.min(edge,ex+ey-cut),corner=ex+ey<cut+2,light=x<3||y<3||kind!=="經典"&&x+y<w-1-x+h-1-y&&(corner||edge<7&&(x<7||y<7));
 if(kind==="經典"?edge===0||corner&&ex+ey<cut+1:near===0)return"#000";
 if(kind==="鉚釘"&&near<6)return near===5?"#000":near===1?light?C.main:C.dim:near===4?C.dim:(edge===2||edge===3)&&((ex<ey?y:x)%12>>1)===3?(edge===2)===((x+y)%2>0)?C.ink:C.main:C.mid;
 if(kind==="雙線"&&near<6)return near===1?C.main:near===4?C.mid:"#000";if(kind==="齒輪"&&near<7)return near<3?C.mid:near<5?light?C.main:C.dim:near===5?"#000":C.deep;
 if(kind==="八角"&&near<5)return near<3?light?C.main:C.dim:near===3?"#000":C.mid;if(kind==="經典"&&(edge<3||corner))return light?C.main:C.dim;if(kind==="經典"&&edge===3)return"#000";return edge<6?C.deep:""}
function pattern(g,ox,oy,w,h){const faint=mix(C.back.length<5?"#000000":C.back,C.dim,.25),border=mix(C.back.length<5?"#000000":C.back,C.deep.length<5?"#000000":C.deep,.5);g.fillStyle=now.fill==="星空"?C.deep:C.back;g.fillRect(ox,oy,w,h);g.fillStyle=faint;
 if(now.fill==="格線"){for(let x=4;x<w;x+=8)g.fillRect(ox+x,oy,1,h);for(let y=4;y<h;y+=8)g.fillRect(ox,oy+y,w,1)}else if(now.fill==="斜紋"){for(let y=0;y<h;y++)for(let x=-((y)%10);x<w;x+=10)g.fillRect(ox+Math.max(0,x),oy+y,Math.min(4,4+x<0?0:x<0?4+x:4),1)}
 else if(now.fill==="電路"){for(let y=0;y<h;y++)for(let x=0;x<w;x++){const gx=x/14|0,gy=y/14|0,u=x%14,v=y%14,r=(gx*73+gy*151+gx*gy*31)%7;if(u>=6&&u<=8&&v>=6&&v<=8&&!(u===7&&v===7)||r<4&&v===7&&u>8||r>1&&u===7&&v>8||gx>0&&((gx-1)*73+gy*151+(gx-1)*gy*31)%7<4&&v===7&&u<6||gy>0&&(gx*73+(gy-1)*151+gx*(gy-1)*31)%7>1&&u===7&&v<6)g.fillRect(ox+x,oy+y,1,1)}}
 else if(now.fill==="棋盤"){g.fillStyle=now.main?border:mix("#000000",C.dim,.3);for(let y=0;y<h;y++)for(let x=y%2;x<w;x+=2)g.fillRect(ox+x,oy+y,1,1)}}
let was="",base=null,stars=[],size=null;
function draw(c,n){const s=cell(),w=Math.ceil(innerWidth/s),top=prop()||win?parseFloat(getComputedStyle(document.body).getPropertyValue("--st"))||0:0,h=Math.ceil(innerHeight/s),y0=Math.round(top/s),H=h-y0,k=[w,h,y0].join();const g=c.getContext("2d");
 if(was!==k){was=k;c.width=w;c.height=h;c.style.width=w*s+"px";c.style.height=h*s+"px";base=document.createElement("canvas");base.width=w;base.height=h;const q=base.getContext("2d");q.fillStyle="#000";q.fillRect(0,0,w,h);q.translate(0,y0);stars=[];
  if(win){const B=(x,y,u,v,c)=>{q.fillStyle=c;q.fillRect(x,y,u,v)},bar=Math.round(($("where").getBoundingClientRect().bottom+5)/s)-y0;B(0,0,w,H,"#c0c0c0");B(0,0,w-1,1,"#dfdfdf");B(0,0,1,H-1,"#dfdfdf");B(1,1,w-3,1,"#fff");B(1,1,1,H-3,"#fff");B(0,H-1,w,1,"#202020");B(w-1,0,1,H,"#202020");B(1,H-2,w-2,1,"#808080");B(w-2,1,1,H-2,"#808080");B(3,3,w-6,bar,"#000080")}
  else{const deco=prop(),L=deco?now.props:[],e=deco?now.edge:[0,0,0,0];for(const p of L)if(p[0]==="畫")prop1(q,p,w,H);const x1=e[0],y1=e[1],iw=w-e[0]-e[2],ih=H-e[1]-e[3];
   const scr=document.createElement("canvas");scr.width=iw;scr.height=ih;const z=scr.getContext("2d");pattern(z,0,0,iw,ih);if(now.scan){z.fillStyle=`rgba(0,0,0,${now.scan/100})`;for(let y=1;y<ih;y+=2)z.fillRect(0,y,iw,1)}
   for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){if(x>=16&&x<iw-16&&y>=16&&y<ih-16){x=iw-17;continue}const t=rim(x,y,iw,ih);if(t===null)z.clearRect(x,y,1,1);else if(t){z.fillStyle=t;z.fillRect(x,y,1,1)}}q.drawImage(scr,x1,y1);
   if(now.fill==="星空"){let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<iw*ih/500;i++)stars.push([x1+10+rnd()*(iw-20)|0,y0+y1+10+rnd()*(ih-20)|0,rnd()*12|0])}
   for(const p of L)if(p[0]==="蓋")prop1(q,p,w,H)}size=[w,H,y0]}
 g.clearRect(0,0,w,h);g.drawImage(base,0,0);for(const[x,y,p]of stars){g.fillStyle=(n+p)%12?C.dim:C.mid;g.fillRect(x,y,1,1)}g.save();g.translate(0,size[2]);const on=n%4<2?"閃甲":"閃乙";if(prop())for(const p of now.props)if(p[0]===on)prop1(g,p,size[0],size[1]);g.restore()}
return{id,all,now,win,room,draw,star:id===STAR,again:()=>{was=""}}})();
