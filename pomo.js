// 番茄鐘：沒有電腦也能用，只存在這支手機。按「連線到電腦」時把紀錄帶過去，回來時帶電腦的紀錄
"use strict";
// 番茄鐘歷史的畫面，電腦供應的網頁和手機版用同一份。l：[開始時間, 秒, 做完, 任務, 手機做的]
function story(mk,l,w,st,draw){
 const key=d=>d.getFullYear()*1e4+d.getMonth()*100+d.getDate(),day=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),now=day(new Date(),0),sums=new Map(),md=d=>(d.getMonth()+1)+"/"+d.getDate();
 const span=s=>{const m=Math.round(s/60),h=Math.floor(m/60);return h?h+w.h+(m%60?" "+m%60+w.m:""):m+w.m};for(const r of l){const k=key(new Date(r[0]));sums.set(k,(sums.get(k)||0)+r[1])}
 const have=d=>sums.has(key(d));let run=0,d=have(now)?now:day(now,-1);while(have(d)){run++;d=day(d,-1)}
 let best=0,n=0,was=null;for(const r of [...l].sort((a,b)=>a[0]-b[0])){const t=day(new Date(r[0]),0);if(was&&+t===+was)continue;n=was&&+day(was,1)===+t?n+1:1;was=t;best=Math.max(best,n)}
 const top=mk("div","hs");for(const[a,b]of[[w.today,span(sums.get(key(now))||0)],[w.all,span(l.reduce((a,r)=>a+r[1],0))],[w.run,run+w.d],[w.best,best+w.d]]){const c=mk("div");c.append(mk("span","dimmer",a),mk("span","",b));top.append(c)}
 if(!l.length)return[top,mk("p","dimmer",w.none)];
 const size=st.month?30:7,last=day(now,-st.back*size),first=day(last,1-size),inside=l.filter(r=>r[0]>=+first&&r[0]<+day(last,1)).sort((a,b)=>b[0]-a[0]),vals=Array.from({length:size},(_,i)=>sums.get(key(day(first,i)))||0),most=Math.max(600,...vals),bars=mk("div","bars"+(st.month?" many":""));
 vals.forEach((v,i)=>{const t=day(first,i),c=mk("div"),b=mk("i",v?+t===+now?"hot":"":"no");b.style.height=(v?Math.max(4,Math.round(v/most*90)):3)+"px";c.append(mk("span","",!st.month&&v?(v/3600).toFixed(1):""),b,mk("span","",!st.month?md(t):i%5===4?String(t.getDate()):""));bars.append(c)});
 const turn=mk("div","hturn"),btn=(s,off,f)=>{const b=mk("button","",s);b.disabled=off;b.onclick=()=>{f();draw()};return b};const oldest=Math.min(...l.map(r=>r[0]));
 turn.append(btn("◀",oldest>=+first,()=>st.back++),btn(st.month?w.week:w.month,false,()=>{st.month=!st.month;st.back=0}),btn("▶",!st.back,()=>st.back--));
 const out=[top,mk("p","",md(first)+" – "+md(last)+"　"+span(vals.reduce((a,b)=>a+b,0))),mk("p","dimmer",st.month?w.daily:w.hours),bars,turn,mk("h3","",w.tasks)],tasks=new Map();for(const r of inside){const t=tasks.get(r[3])||[0,0];t[0]+=r[1];t[1]++;tasks.set(r[3],t)}
 const line=(a,b)=>{const r=mk("div","hl");r.append(mk("span","",a),mk("span","dimmer",b));return r},order=[...tasks].sort((a,b)=>b[1][0]-a[1][0]);if(!order.length)out.push(mk("p","dimmer",w.empty));for(const[t,v]of order.slice(0,30)){const b=mk("div","hb");b.style.width=Math.max(2,v[0]/order[0][1][0]*100)+"%";out.push(line(t||w.blank,span(v[0])+"　×"+v[1]),b)}
 out.push(mk("h3","",w.each));let at=0;for(const r of inside.slice(0,200)){const t=new Date(r[0]),k=key(t);if(k!==at){at=k;out.push(mk("p","dimmer",md(t)+"　"+span(sums.get(k))))}out.push(line(String(t.getHours()).padStart(2,"0")+":"+String(t.getMinutes()).padStart(2,"0")+"　"+(r[3]||w.blank),span(r[1])+"　"+(r[2]?w.done:w.part)+(r[4]?"　"+w.phone:"")))}
 return out}
const pack64=o=>{let s="";for(const b of new TextEncoder().encode(JSON.stringify(o)))s+=String.fromCharCode(b);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},open64=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))));

// ---------- 計時：存的是時間點，網頁被關掉或手機鎖住也不會算錯 ----------
const PW={today:"今天",all:"累計",run:"連續",best:"最長連續",h:" 小時",m:" 分",d:" 天",none:"還沒有紀錄。每做一輪作業就會記一筆（不到 10 秒的不記）。",month:"看一個月",week:"看一週",daily:"每天做了多久",hours:"每天做了多久（小時）",tasks:"每個任務",each:"每一輪",empty:"這段時間沒有紀錄",blank:"（沒有寫任務）",done:"做完",part:"沒做完",phone:"手機"};
// ROUNDS：[開始, 秒, 做完, 任務, 手機做的, 電腦有了]
let ROUNDS=(get("rounds",[])||[]).filter(r=>Array.isArray(r)&&r.length>5),PS=Object.assign({work:25,rest:5,task:""},get("pset",{})),PT=Object.assign({on:false,run:false,rest:false,due:false,left:0,end:0,sec:0,from:0,id:0},get("ptime",{})),PCT=get("pcclock",null);const PV={month:false,back:0};
const full=()=>(PT.rest?PS.rest:PS.work)*60,keepP=()=>{put("ptime",PT);put("pset",PS)};
function putRound(r){const i=ROUNDS.findIndex(x=>x[0]===r[0]);if(i<0)ROUNDS.push(r);else if(r[1]>=ROUNDS[i][1]){r[3]=r[3]||ROUNDS[i][3];ROUNDS[i]=r}ROUNDS.sort((a,b)=>a[0]-b[0]);if(ROUNDS.length>3000)ROUNDS=ROUNDS.slice(-3000)}
const doneSec=()=>PT.sec+(PT.run?Math.max(0,Math.min(Date.now(),PT.end)-PT.from)/1000:0);
function logP(){if(!PT.on||PT.rest||!PT.id)return;const s=Math.round(doneSec());if(s<10)return;putRound([PT.id,s,PT.due?1:0,PS.task,1,0]);put("rounds",ROUNDS)}
function settle(){if(PT.run&&Date.now()>=PT.end){PT.sec=doneSec();PT.run=false;PT.due=true;PT.left=0;logP();keepP();drawLog();return true}return false}
function beginP(rest){settle();logP();PT={on:true,run:true,rest,due:false,left:0,end:0,sec:0,from:Date.now(),id:rest?0:Date.now()};PT.end=PT.from+full()*1000;keepP();drawP();drawLog()}
function holdP(){settle();if(!PT.on||PT.due)return;if(PT.run){PT.sec=doneSec();PT.left=(PT.end-Date.now())/1000;PT.run=false;logP()}else{PT.from=Date.now();PT.end=PT.from+PT.left*1000;PT.run=true}keepP();drawP();drawLog()}
function redoP(){settle();logP();PT={on:false,run:false,rest:false,due:false,left:0,end:0,sec:0,from:0,id:0};keepP();drawP();drawLog()}
const leftP=()=>!PT.on?full():PT.due?0:PT.run?Math.max(0,(PT.end-Date.now())/1000):PT.left,msP=s=>{s=Math.ceil(s-.001);return pad(Math.floor(s/60))+":"+pad(s%60)};

// ---------- 畫面 ----------
const PK={};
{const p=$("p6"),b=(k,s,f,c)=>{const x=PK[k]=el("button",c,s);x.onclick=f;return x},card=el("div","card stack"),c=PK.clock=el("canvas");c.width=17;c.height=5;c.setAttribute("role","img");c.style.cssText="width:min(100%,306px);margin:10px auto";PK.word=el("p","big");PK.word.style.textAlign="center";
 const two=el("div","two");two.append(b("go","",()=>{if(!PT.on)beginP(false);else if(PT.due)beginP(!PT.rest);else holdP()}),b("turn","",()=>beginP(!PT.rest)),b("redo","重來",redoP));
 const t=PK.task=el("input");t.maxLength=60;t.value=PS.task;t.placeholder="現在要做什麼（可以留空）";t.setAttribute("aria-label","任務");t.enterKeyHint="done";t.onchange=()=>{PS.task=t.value.trim();keepP();logP();drawLog()};t.onkeydown=e=>{if(e.key==="Enter")t.blur()};
 const time=(k,s,lo,hi,step)=>{const r=el("div","time"),v=PK[k]=el("div","step"),add=n=>{const was=full();let x=PS[k]+n;x=Math.max(lo,Math.min(hi,x));PS[k]=x;if(PT.on&&!PT.due&&PT.rest===(k==="rest")){const d=full()-was;if(PT.run)PT.end=Math.max(Date.now()+1000,PT.end+d*1000);else PT.left=Math.max(1,PT.left+d)}keepP();drawP()};const a=el("button","","−"),z=el("button","","＋");a.setAttribute("aria-label",s+"減少");z.setAttribute("aria-label",s+"增加");a.onclick=()=>add(-step);z.onclick=()=>add(step);r.append(a,v,z);return r};
 PK.pc=el("p","small");PK.pc.style.textAlign="center";card.append(PK.word,c,PK.pc,two,t,time("work","作業",5,120,5),time("rest","休息",1,60,1));PK.sync=el("p","small");PK.log=el("div","stack");const s=el("button","","跟電腦同步");s.onclick=()=>{carry.go=1;$("pc").click();carry.go=0};p.append(card,el("h2","","跟電腦連動"),PK.sync,s,el("h2","","歷史紀錄"),PK.log)}
let pWas="";function drawP(){const done=settle(),t=msP(leftP()),w=!PT.on?"番茄鐘":PT.due?PT.rest?"休息完了":"時間到，休息一下":(PT.rest?"休息":"作業")+(PT.run?"中":"暫停"),blink=PT.due&&tick%4<2,k=[t,w,blink,PS.work,PS.rest].join();
 let pc="";if(PCT&&PCT.end>Date.now())pc="電腦："+(PCT.rest?"休息中 ":"作業中 ")+msP((PCT.end-Date.now())/1000)+(PCT.task?"　"+PCT.task:"");if(PK.pc.textContent!==pc)PK.pc.textContent=pc;PK.pc.hidden=!pc;
 if(k===pWas&&!done)return;pWas=k;digits(PK.clock,t,true);PK.word.textContent=w;PK.word.className="big"+(blink?" warm":"");PK.go.textContent=!PT.on?"開始作業":PT.due?PT.rest?"開始作業":"去休息":PT.run?"暫停":"繼續";PK.go.classList.toggle("on",blink);const stop=PT.on&&!PT.run&&!PT.due;PK.turn.textContent=PT.rest?"換作業":"換休息";PK.turn.hidden=!stop;PK.redo.style.gridColumn=stop?"1/-1":"";PK.redo.disabled=!PT.on;PK.work.textContent="作業 "+PS.work+" 分";PK.rest.textContent="休息 "+PS.rest+" 分"}
function drawLog(){const wait=ROUNDS.filter(r=>!r[5]).length;PK.sync.textContent=(wait?"有 "+wait+" 筆還沒傳到電腦。":"")+"每次從這裡連線到電腦，手機的紀錄和正在倒數的時間都會自動匯入電腦。在電腦的頁面按「回手機版」，電腦的紀錄也會帶回來。";PK.log.replaceChildren(...story(el,ROUNDS.map(r=>r.slice(0,5)),PW,PV,drawLog))}

// ---------- 帶去電腦、帶回來 ----------
function carry(){settle();logP();const o={h:location.origin+location.pathname.replace(/index\.html$/,""),l:ROUNDS.filter(r=>!r[5]&&r[0]!==(PT.on&&!PT.due?PT.id:-1)).slice(0,400).map(r=>r.slice(0,4))};if(carry.go)o.g=1;o.s=o.l.length?o.l[o.l.length-1][0]:0;if(PT.on&&!PT.due)o.v={id:PT.id||Date.now(),rest:PT.rest?1:0,end:PT.run?PT.end:0,left:PT.left,sec:PT.sec,from:PT.from,task:PS.task};return"#p="+pack64(o)}
function bring(h){let o;try{o=open64(h.slice(3))}catch(e){return false}if(!o||!Array.isArray(o.l))return false;
 const got=new Set();for(const r of o.l.slice(0,1000)){if(!Array.isArray(r)||!(r[0]>1.7e12&&r[0]<Date.now()+864e5)||!(r[1]>=1&&r[1]<=86400))continue;got.add(r[0]);putRound([r[0],Math.round(r[1]),r[2]?1:0,String(r[3]||"").slice(0,60),r[4]?1:0,1])}
 for(const r of ROUNDS)if(got.has(r[0])||typeof o.s==="number"&&r[0]<=o.s)r[5]=1;if(o.k&&PT.on&&(PT.id===o.k||PT.rest&&o.k===1)){PT={on:false,run:false,rest:false,due:false,left:0,end:0,sec:0,from:0,id:0}}
 PCT=o.c&&o.c.end>Date.now()?{end:+o.c.end,rest:!!o.c.rest,task:String(o.c.task||"").slice(0,60)}:null;put("pcclock",PCT);put("rounds",ROUNDS);keepP();return true}
if(location.hash.startsWith("#r=")){const ok=bring(location.hash);history.replaceState(null,"",location.pathname);addEventListener("load",()=>{if(ok){tab(6);PK.sync.textContent="跟電腦同步好了。"+PK.sync.textContent}})}
drawP();drawLog();
