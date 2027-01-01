// 用鏡頭讀電腦「手機金鑰」的 QR 碼。只認得那一種大小（版本 8、9），畫面只在手機裡處理，不存、不送出去
"use strict";
const QR=(()=>{
 const EX=[],LO=[];for(let i=0,x=1;i<255;i++){EX[i]=x;LO[x]=i;x<<=1;if(x>255)x^=0x11d}
 const mul=(a,b)=>a&&b?EX[(LO[a]+LO[b])%255]:0,inv=a=>EX[(255-LO[a])%255],at=(p,x)=>{let r=0;for(let i=p.length-1;i>=0;i--)r=mul(r,x)^p[i];return r};
 // 糾錯：壞掉的字不超過一半的糾錯碼就救得回來
 function fix(w,ec){
  const s=[];let any=0;for(let i=0;i<ec;i++){let r=0;for(const b of w)r=mul(r,EX[i])^b;s.push(r);any|=r}if(!any)return w;
  let c=[1],b=[1],l=0,m=1,bb=1;
  for(let n=0;n<ec;n++){let d=s[n];for(let i=1;i<=l;i++)d^=mul(c[i]||0,s[n-i]);if(!d){m++;continue}const t=c.slice(),k=mul(d,inv(bb));for(let i=0;i<b.length;i++)c[i+m]=(c[i+m]||0)^mul(k,b[i]);if(2*l<=n){l=n+1-l;b=t;bb=d;m=1}else m++}
  for(let i=0;i<c.length;i++)c[i]=c[i]||0;if(l>ec/2)return null;
  const om=[];for(let i=0;i<ec;i++){let r=0;for(let j=0;j<=i;j++)r^=mul(c[j]||0,s[i-j]);om.push(r)}
  const out=w.slice();let found=0;
  for(let i=0;i<w.length;i++){const p=w.length-1-i,xi=EX[(255-p)%255];if(at(c,xi))continue;let d=0;for(let j=1;j<c.length;j+=2)d^=mul(c[j],EX[(255-p)*(j-1)%255]);if(!d)return null;out[i]^=mul(EX[p],mul(at(om,xi),inv(d)));found++}
  if(found!==l)return null;for(let i=0;i<ec;i++){let r=0;for(const q of out)r=mul(r,EX[i])^q;if(r)return null}return out}
 // 每一點跟附近的平均比，光線不平均也分得出黑白
 function bits(g,w,h){const S=new Float64Array((w+1)*(h+1)),o=new Uint8Array(w*h),R=Math.max(8,Math.min(w,h)>>4);for(let y=0;y<h;y++){let r=0;for(let x=0;x<w;x++){r+=g[y*w+x];S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+r}}
  for(let y=0;y<h;y++){const a=Math.max(0,y-R),b=Math.min(h,y+R+1);for(let x=0;x<w;x++){const c=Math.max(0,x-R),d=Math.min(w,x+R+1),m=(S[b*(w+1)+d]-S[a*(w+1)+d]-S[b*(w+1)+c]+S[a*(w+1)+c])/((b-a)*(d-c));if(g[y*w+x]<m*.94)o[y*w+x]=1}}return o}
 const ok5=r=>{const u=(r[0]+r[1]+r[2]+r[3]+r[4])/7;return u>=1.4&&[1,1,3,1,1].every((k,i)=>Math.abs(r[i]-k*u)<k*u*(k===3?.45:.65)+.6)&&u};
 // 從中間的黑塊往兩邊量，看是不是 1:1:3:1:1
 function cross(b,w,h,x,y,dx,dy,max){const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h?b[j*w+i]:-1,r=[0,0,0,0,0];let i=x,j=y,n=0;if(on(i,j)!==1)return null;const go=(sx,sy,k,i,j)=>{for(const[q,v]of[[k[0],1],[k[1],0],[k[2],1]])while(on(i,j)===v){r[q]++;i+=sx;j+=sy;if(r[q]>max)return 0}return 1};
  if(!go(-dx,-dy,[2,1,0],x,y))return null;const back=r[2];if(!go(dx,dy,[2,3,4],x+dx,y+dy))return null;const u=ok5(r);return u?{u,c:-back+.5+r[2]/2}:null}
 function eyes(b,w,h){const l=[];for(let y=0;y<h;y+=2){let r=[0,0,0,0,0],was=0,n=0;for(let x=0;x<=w;x++){const v=x<w?b[y*w+x]:-1;if(v===was){n++;continue}r=[r[1],r[2],r[3],r[4],n];if(was===1&&ok5(r)){
    let cx=Math.round(x-r[4]-r[3]-r[2]/2),cy=y;const a=cross(b,w,h,cx,cy,0,1,r[2]*2);if(a){cy=Math.round(cy+a.c);const e=cross(b,w,h,cx,cy,1,0,r[2]*2);if(e){const px=cx+e.c,py=cy,u=(a.u+e.u)/2,o=l.find(q=>Math.hypot(q.x-px,q.y-py)<u*3);if(o){o.x=(o.x*o.n+px)/(o.n+1);o.y=(o.y*o.n+py)/(o.n+1);o.u=(o.u*o.n+u)/(o.n+1);o.n++}else l.push({x:px,y:py,u,n:1})}}}was=v;n=1}}
  return l.filter(q=>q.n>1).sort((a,b)=>b.n-a.n).slice(0,8)}
 // 四個點對四個點，算出斜著拍時每一格在哪裡
 function map4(f,t){const m=[];for(let i=0;i<4;i++){const[x,y]=f[i],[u,v]=t[i];m.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])}
  for(let i=0;i<8;i++){let p=i;for(let j=i;j<8;j++)if(Math.abs(m[j][i])>Math.abs(m[p][i]))p=j;[m[i],m[p]]=[m[p],m[i]];if(Math.abs(m[i][i])<1e-9)return null;for(let j=0;j<8;j++)if(j!==i){const k=m[j][i]/m[i][i];for(let q=i;q<9;q++)m[j][q]-=k*m[i][q]}}
  const a=m.map((r,i)=>r[8]/r[i]);return(x,y)=>{const d=a[6]*x+a[7]*y+1;return[(a[0]*x+a[1]*y+a[2])/d,(a[3]*x+a[4]*y+a[5])/d]}}
 const MASK=[(x,y)=>(x+y)%2,(x,y)=>y%2,(x,y)=>x%3,(x,y)=>(x+y)%3,(x,y)=>((y>>1)+(x/3|0))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
 const FORM=Array.from({length:32},(_,f)=>{let r=f;for(let i=0;i<10;i++)r=r<<1^(r>>9)*0x537;return(f<<10|r)^0x5412}),far=(a,b)=>{let n=0;for(let v=a^b;v;v&=v-1)n++;return n};
 function words(M,n){
  const mid=n>>1,each=n===49?97:116,ec=n===49?24:30,c=[];for(let i=0;i<15;i++)c.push(i<6?[8,i]:i===6?[8,7]:i===7?[8,8]:i===8?[7,8]:[14-i,8]);let a=0,b=0;for(let i=0;i<15;i++){a|=M(...c[i])<<i;b|=M(...(i<8?[n-1-i,8]:[8,n-15+i]))<<i}
  let best=-1,d=4;FORM.forEach((f,i)=>{const k=Math.min(far(f,a),far(f,b));if(k<d){d=k;best=i}});if(best<0||best>>3!==1)return null;const mask=MASK[best&7];
  const al=[[6,mid],[mid,6],[mid,mid],[mid,n-7],[n-7,mid],[n-7,n-7]],skip=(x,y)=>x<9&&y<9||x>=n-8&&y<9||x<9&&y>=n-8||x===6||y===6||x<6&&y>=n-11||y<6&&x>=n-11||al.some(p=>Math.abs(x-p[0])<3&&Math.abs(y-p[1])<3);
  const w=[];let v=0,k=0,up=true;for(let r=n-1;r>0;r-=2){if(r===6)r--;for(let i=0;i<n;i++){const y=up?n-1-i:i;for(const x of[r,r-1])if(!skip(x,y)){v=v<<1|(M(x,y)^(mask(x,y)===0?1:0));if(++k===8){w.push(v);v=k=0}}}up=!up}
  const all=[];for(let p=0;p<2;p++){const q=[];for(let i=0;i<each;i++)q.push(w[i*2+p]);for(let i=0;i<ec;i++)q.push(w[each*2+i*2+p]);const g=fix(q,ec);if(!g)return null;all.push(...g.slice(0,each))}
  if(all[0]>>4!==4)return null;const len=(all[0]&15)<<4|all[1]>>4;let s="";if(len>each*2-2)return null;for(let i=0;i<len;i++)s+=String.fromCharCode((all[i+1]&15)<<4|all[i+2]>>4);return s}
 return(g,w,h)=>{
  const b=bits(g,w,h),e=eyes(b,w,h),on=p=>{const x=p[0]|0,y=p[1]|0;return x>=0&&y>=0&&x<w&&y<h?b[y*w+x]:0};
  for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++)for(let k=j+1;k<e.length;k++){
   let t=[e[i],e[j],e[k]];const us=t.map(q=>q.u);if(Math.max(...us)>Math.min(...us)*1.7)continue;const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);if(D(t[0],t[1])>=D(t[1],t[2])&&D(t[0],t[1])>=D(t[0],t[2]))t=[t[2],t[0],t[1]];else if(D(t[0],t[2])>=D(t[1],t[2]))t=[t[1],t[0],t[2]];
   let[A,B,C]=t;if((B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x)<0)[B,C]=[C,B];const ab=D(A,B),ac=D(A,C);if(ab>ac*1.6||ac>ab*1.6)continue;
   for(const n of[49,53]){const z=n-7,r=1-3/z,ux=(B.x-A.x)/z,uy=(B.y-A.y)/z,vx=(C.x-A.x)/z,vy=(C.y-A.y)/z,gx=A.x+(ux+vx)*z*r,gy=A.y+(uy+vy)*z*r,hits=[];
    // 右下角的小方框：在猜的位置附近找最像的
    for(let p=-16;p<=16;p+=.5)for(let q=-16;q<=16;q+=.5){const x=gx+ux*p+vx*q,y=gy+uy*p+vy*q;let s=0;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const f=Math.max(Math.abs(a),Math.abs(c));if(Math.abs(a)===2&&Math.abs(c)===2)continue;s+=on([x+ux*a+vx*c,y+uy*a+vy*c])===(f===1?0:1)?1:0}if(s>=18)hits.push([s-Math.hypot(p,q)*.04,x,y])}
    hits.sort((a,b)=>b[0]-a[0]);const near=A.u*1.2,pick=[];for(const q of hits){if(pick.length>13)break;if(!pick.some(p=>Math.hypot(p[1]-q[1],p[2]-q[2])<near))pick.push(q)}for(const q of pick){const f=map4([[3.5,3.5],[n-3.5,3.5],[3.5,n-3.5],[n-6.5,n-6.5]],[[A.x,A.y],[B.x,B.y],[C.x,C.y],[q[1],q[2]]]);if(!f)continue;const s=words((x,y)=>{let k=0;for(const[a,c]of[[.5,.5],[.35,.5],[.65,.5],[.5,.35],[.5,.65]])k+=on(f(x+a,y+c));return k>2?1:0},n);if(s)return s}}}
  return null}})();

// 把一張畫面（影片或照片）縮到 side 點的正方形再讀
function qrLook(src,sw,sh,side,whole){const c=document.createElement("canvas"),s=whole?Math.max(sw,sh):Math.min(sw,sh);c.width=c.height=side;const x=c.getContext("2d",{willReadFrequently:true});x.fillStyle="#fff";x.fillRect(0,0,side,side);x.drawImage(src,(side-sw*side/s)/2,(side-sh*side/s)/2,sw*side/s,sh*side/s);
 const d=x.getImageData(0,0,side,side).data,g=new Uint8Array(side*side);for(let i=0;i<g.length;i++)g[i]=d[i*4]*77+d[i*4+1]*150+d[i*4+2]*29>>8;return QR(g,side,side)}
const qrKey=s=>{const m=/#k=(sk-ant-[\w-]{20,})$/.exec(s||"");return m?m[1]:""};

// 掃描畫面。got(金鑰) 在讀到時叫，back 在按返回時叫。視窗關掉鏡頭就跟著關
function scanForm(got,back){
 const v=document.createElement("video"),t=el("p","","正在打開鏡頭…"),file=el("input"),shot=el("button","","改用拍照"),no=el("button","","返回"),two=el("div","two");let st=null,end=false;v.muted=v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("aria-label","鏡頭畫面");v.style.cssText="display:block;width:100%;aspect-ratio:1;object-fit:cover;background:#000";file.type="file";file.accept="image/*";file.setAttribute("capture","environment");file.hidden=true;
 const stop=()=>{end=true;if(st)for(const k of st.getTracks())k.stop();st=null;v.srcObject=null},bad=s=>{t.textContent=s;t.className="bad"};
 const take=s=>{if(!s)return false;const k=qrKey(s);if(!k){bad("這不是電腦「手機金鑰」的 QR 碼");return false}stop();got(k);return true};
 no.onclick=()=>{stop();back()};shot.onclick=()=>file.click();
 file.onchange=async()=>{const f=file.files[0];file.value="";if(!f)return;t.textContent="讀照片中…";t.className="";try{const i=await createImageBitmap(f);let s=null;for(const z of[1000,1600,700])if(s=qrLook(i,i.width,i.height,z,true))break;if(!s)bad("照片裡讀不到 QR 碼。靠近一點、拍正、不要反光，再拍一次");else take(s)}catch(e){bad("這張照片打不開，再拍一次")}};
 (async()=>{try{if(!navigator.mediaDevices)throw 0;const s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"environment",width:{ideal:1920},height:{ideal:1080}}});if(end||!v.isConnected){for(const k of s.getTracks())k.stop();return}st=s;v.srcObject=s;await v.play();t.textContent="對準電腦上的 QR 碼，讓它佔滿畫面的一半以上";
   const loop=()=>{if(end)return;if(!v.isConnected){stop();return}if(v.videoWidth&&!document.hidden){try{if(take(qrLook(v,v.videoWidth,v.videoHeight,720)))return}catch(e){}}setTimeout(loop,120)};loop()}
  catch(e){if(!end){v.hidden=true;v.style.display="none";bad(e&&e.name==="NotAllowedError"?"沒有鏡頭的權限。可以按「改用拍照」，拍一張 QR 碼也行":"鏡頭打不開。可以按「改用拍照」，拍一張 QR 碼也行")}}})();
 two.append(shot,no);return[v,t,two,file]}
