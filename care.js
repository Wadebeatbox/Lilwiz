// 警報和避難建議。建議照官方頁面整理，每一項都附來源
"use strict";
const GUIDE={
"地震":{k:1,quick:"搖晃時：趴下、掩護、穩住，護住頭和脖子。",l:["室內：趴低，躲到穩固的桌子下，抓緊桌腳。沒有桌子就離開窗戶、吊燈、櫥櫃，用雙手護住頭和脖子","在床上：留在床上趴著，用枕頭護住頭","在廚房：手邊關得到才關火，關不到就先保護自己","在戶外：不要跑進室內。離開建築物旁、招牌、樹下","開車：減速、開警示燈，停到空曠的地方，留在車裡等搖完","在電梯旁：不要進電梯","搖完以後：走樓梯，不搭電梯。房子有裂痕就到外面去","在海邊、河口：馬上離開，往高處走"],s:[["氣象署","https://scweb.cwa.gov.tw/webdata/PDF/Earthquake_precautions/index.html"],["全民安全指引","https://prepare.mnd.gov.tw/emergency-responses"]]},
"海嘯":{k:3,quick:"馬上離開海邊，往 3 樓以上的高處走，不要開車。",l:["往內陸、往高處走，堅固建築物的 3 樓以上","看到海水突然後退，或遠處有一排白浪過來：馬上往高處跑","不要開車，會塞住，也可能連車一起被沖走","來不及跑到高處：抓緊大樹、鋼筋這類固定的東西","第一波過後不要回去，後面可能還有。聽到長聲 90 秒才是警報解除"],s:[["消防署","https://www.nfa.gov.tw/cht/index.php?code=list&flag=detail&ids=1517&article_id=10284"],["氣象署","https://scweb.cwa.gov.tw/zh-tw/guidance/protection/226"]]},
"颱風":{k:0,quick:"待在家裡，不要外出。",l:["早點回家，不要外出。登山、露營取消或趕快下山","關好門窗，收起陽台的花盆和會被吹走的東西","準備手電筒、電池、行動電源、水和幾天的食物","住在低窪的地方：提早搬到高處","住在山坡地：政府通知撤離就走，不要等","颱風過後：積水下面可能有水溝、坑洞，不要硬闖"],s:[["消防署","https://www.nfa.gov.tw/kid/index.php?code=list&flag=detail&ids=659&article_id=1290"],["全民安全指引","https://prepare.mnd.gov.tw/emergency-responses"]]},
"淹水":{k:0,quick:"往高處走，不要硬闖積水。",l:["淹水二級警戒：再下雨，3 小時內可能開始淹","淹水一級警戒：再下雨，可能已經開始淹","住在低窪的地方：提早搬到高處","會淹進屋子時：先關掉電源","盡量不要外出，車子先移到安全的地方","積水下面可能有水溝、坑洞，不要硬闖"],s:[["災防科技中心","https://corsline.ncdr.nat.gov.tw/ncdr/info/typhoon"],["消防署","https://www.nfa.gov.tw/kid/index.php?code=list&flag=detail&ids=659&article_id=1290"]]},
"土石流":{k:2,quick:"往高處走，不要順著溪流的方向跑。",l:["黃色警戒：準備好避難包和證件，隨時可以走","紅色警戒：照公所和警消的指示，盡早撤離","看到這些就馬上走：樹或電線桿傾斜、地面裂開、山上傳來隆隆聲、河水變濁夾著木頭","往高處跑，不要順著溪流或土石流的方向跑","離開溪流、山坡、排水溝和橋"],s:[["全民安全指引","https://prepare.mnd.gov.tw/emergency-responses"],["農村水保署警戒","https://corsline.ncdr.nat.gov.tw/ncdr/info/typhoon"]]},
"核災":{k:5,quick:"進到室內，關好門窗，等政府通知。",l:["在室內：留在屋裡，關好門窗和通風設備，看電視或聽廣播","在戶外：回家或進到最近的建築物，鋼筋水泥的最好","在車上：關上車窗，聽廣播","碘片：政府通知才吃，不要自己先吃","通知疏散才走：關掉瓦斯和電器，帶簡單行李到指定地點"],s:[["核安會","https://www.nusc.gov.tw/%E4%BE%BF%E6%B0%91%E6%9C%8D%E5%8B%99/%E6%B0%91%E7%9C%BE%E9%97%9C%E5%88%87%E5%95%8F%E7%AD%94%E8%B3%87%E8%A8%8A/%E6%A0%B8%E5%AD%90%E4%BA%8B%E6%95%85%E7%B7%8A%E6%80%A5%E6%87%89%E8%AE%8A/%E6%A0%B8%E7%81%BD%E6%87%89%E8%AE%8A--220_237_2273_4019.html"]]}};

// 用位置時以手機位置為準，沒有就用選的城市
const herePos=()=>me?{a:me.a,o:me.o,n:"你的位置"}:city,inTw=()=>{const s=herePos();return s.a>21&&s.a<27&&s.o>118&&s.o<123};
const news=s=>link("相關報導","https://news.google.com/search?q="+encodeURIComponent(TR(s))+["&hl=zh-TW&gl=TW&ceid=TW:zh-Hant","&hl=en-US&gl=US&ceid=US:en","&hl=ja&gl=JP&ceid=JP:ja"][LANG]);

// ---------- 避難頁最上面：現在該怎麼做 ----------
let guide="";
function openGuide(n){tab(3);guide=n;drawGuide()}
function drawGuide(){const b=$("guide");b.replaceChildren();const r=el("div","three");for(const n in GUIDE){const k=el("button",n===guide?"on":"",n);k.onclick=()=>{guide=guide===n?"":n;drawGuide()};r.append(k)}b.append(r);const g=GUIDE[guide];if(g){const c=el("div","card stack");c.append(el("p","big warm",g.quick));for(const s of g.l)c.append(el("p","","・"+s));b.append(c);const w=el("div","two");g.s.forEach(x=>w.append(link("來源："+x[0],x[1])));b.append(w,el("p","small","下面只列適用"+KINDS[g.k]+"的避難所。政府的通知跟這裡不一樣時，照政府的。"))}else b.append(el("p","small","選一種災害，看該怎麼做和適合的避難所。沒有網路也能看。"));$("kind").value=g?g.k:-1;shelters()}

// ---------- 氣象署警特報 ----------
// 氣象署只提供 js 檔，放進隔離的框裡讀，它碰不到這個網頁的東西
let CWA=null,cwaAt=0,cwaBad=false;
function cwa(){const f=document.createElement("iframe");f.hidden=true;f.setAttribute("sandbox","allow-scripts");f.referrerPolicy="no-referrer";const done=ok=>{clearTimeout(t);removeEventListener("message",on);f.remove();cwaBad=!ok;if(!ok)last.c=Date.now()-24e4;if(!ok&&!CWA){const o=get("cwa",null);if(o){CWA=o.d;cwaAt=o.t}}drawCwa();alarm()};
 const on=e=>{if(e.source!==f.contentWindow)return;try{const d=JSON.parse(e.data);if(!d)return done(false);CWA=Object.entries(d).map(([k,v])=>{const c=(v||{}).C||{};return{k:String(k).slice(0,12),n:String(c.title||"").slice(0,40),i:String(c.issued||"").slice(0,20),v:String(c.validto||"").slice(0,20),s:String(c.content_web||c.content||"").slice(0,4000)}}).filter(x=>x.n);cwaAt=Date.now();put("cwa",{d:CWA,t:cwaAt});done(true)}catch(x){done(false)}};
 const t=setTimeout(()=>done(false),20000);addEventListener("message",on);f.srcdoc='<!DOCTYPE html><meta charset="utf-8"><script src="https://www.cwa.gov.tw/Data/js/warn/Warning_Content.js?'+Math.floor(Date.now()/6e4)+'"><\/script><script>parent.postMessage(JSON.stringify(typeof WarnContent==="object"?WarnContent:null),"*")<\/script>';document.body.append(f)}
const live=()=>(CWA||[]).filter(w=>{const t=Date.parse(w.v.replace(/\//g,"-").replace(" ","T")+":00+08:00");return!(t<Date.now())});
// 內文有沒有寫到這個縣市；用位置時看最近的台灣城市
const county=()=>{const s=herePos();let b=null,f=1e9;for(const c of CITIES)if(c.a>21&&c.a<27&&c.o>118&&c.o<123){const d=km(c.a,c.o,s.a,s.o);if(d<f){f=d;b=c}}return{"馬祖":"連江"}[b.n]||b.n},about=w=>w.s.replace(/臺/g,"台").includes(county());
function drawCwa(){if(typeof wxAlert==="function")wxAlert();const b=$("cwa");b.replaceChildren();if(!inTw())return;const l=live();b.append(el("h2","","氣象署警特報"));if(!cwaAt)b.append(el("p","small",cwaBad?"連不上氣象署，會自動再試":"讀取中…"));else{const a=new Date(cwaAt);l.sort((x,y)=>about(y)-about(x));for(const w of l){const r=el("button","row");r.append(el("span","big"+(about(w)?" warm":""),w.n),el("span","small",(about(w)?"有寫到"+county():"沒有寫到"+county())+"　"+w.i.slice(5)+" 發布"));r.onclick=()=>showCwa(w);b.append(r)}b.append(el("p","small",(l.length?"":"現在沒有警特報。")+(cwaBad?"連不上，這是 "+md(a)+" "+hm(a)+" 的資料":"更新 "+hm(a))))}}
const fits=w=>/颱風/.test(w.n)?"颱風":/雨/.test(w.n)?"淹水":/海嘯/.test(w.n)?"海嘯":/地震/.test(w.n)?"地震":"";
function showCwa(w){const t=el("p");t.dataset.raw="1";t.textContent=w.s.trim();t.style.whiteSpace="pre-line";const g=fits(w),r=el("div",g?"two":""),x=el("button","","關閉");x.style.width="100%";x.onclick=shut;if(g){const k=el("button","","該怎麼做");k.onclick=()=>{shut();openGuide(g)};r.append(k)}r.append(x);$("box").replaceChildren(el("p","big warm",w.n),el("p","small","氣象署 "+w.i+" 發布，到 "+w.v),t,r);$("pop").hidden=false;$("box").scrollTop=0}

// ---------- 海嘯（日本氣象廳） ----------
let TSU=null,tsuAt=0;
async function tsunami(){try{const l=await load("https://api.p2pquake.net/v2/history?codes=552&limit=1"),b=$("tsu"),ok=tsuAt=Date.now(),e=(l||[])[0];b.replaceChildren();TSU=null;if(!e||e.cancelled||Date.now()-Date.parse((e.issue?e.issue.time:e.time).replace(/\//g,"-").replace(" ","T")+"+09:00")>864e5)return;const g={MajorWarning:"大津波警報（最嚴重）",Warning:"津波警報",Watch:"津波注意報"};TSU={id:"tsu"+(e.id||e.time),l:(e.areas||[]).map(a=>[String(a.name),g[a.grade]||"",a.grade])};const c=el("div","card bad");c.append(el("p","big","日本氣象廳發布海嘯警報"));for(const a of TSU.l.slice(0,12))c.append(el("p","",a[0]+"　"+a[1]));const k=el("button","","該怎麼做");k.onclick=()=>openGuide("海嘯");c.append(k);b.append(c);alarm()}catch(e){}}

// ---------- 地震：幾秒後到、大約幾級 ----------
// 搖晃的主波每秒約 3.5 公里，最先到的小震動約 6.5 公里；只用距離推算，不是官方預警
const reach=(q,v)=>{const s=herePos();return q.t+Math.hypot(km(q.a,q.o,s.a,s.o),q.d)/v*1000},arrive=q=>reach(q,3.5);
// 台灣常用的最大加速度公式（吳逸民等），換成氣象署的震度分級
function guess(q){const s=herePos(),r=Math.max(5,Math.hypot(km(q.a,q.o,s.a,s.o),q.d)),g=1.657*Math.exp(1.533*q.m)*Math.pow(r,-1.607),i=[.8,2.5,8,25,80,140,250,440,800].findIndex(x=>g<x);return["0 級","1 級","2 級","3 級","4 級","5 弱","5 強","6 弱","6 強","7 級"][i<0?9:i]}
const wait=q=>{const n=Math.ceil((arrive(q)-Date.now())/1000),s=new Date(arrive(q));return n>0?"大約 "+n+" 秒後搖到"+herePos().n:"大約 "+hm(s)+":"+pad(s.getSeconds())+" 搖到"+herePos().n};

// ---------- 紅色提醒 ----------
let ringing="";
function alarm(){const a=$("alarm"),s=herePos(),show=(id,title,lines,g,more)=>{if(ringing===id&&!a.hidden)return;mapSmall();ringing=id;const r=el("div","two"),x=el("button","","知道了"),m=el("button","","看詳細"),k=el("button","","該怎麼做，去哪避難"),ok=()=>{seen.add(id);put("seen",[...seen].slice(-200));a.hidden=true;ringing=""};x.onclick=()=>{ok();alarm()};m.onclick=()=>{ok();more()};k.onclick=()=>{ok();openGuide(g)};r.append(m,x);a.replaceChildren(el("p","big",title),...lines.map(t=>typeof t==="string"?el("p","",t):t),el("p","big",GUIDE[g].quick),k,r);a.hidden=false};
 for(const q of Q){const d=km(q.a,q.o,s.a,s.o);if(Date.now()-q.t>18e5||seen.has(q.id)||!(q.m>=5&&d<500||q.m>=4&&d<100))continue;const c=el("p","",wait(q));c.id="count";c.q=q;show(q.id,"地震　規模 "+q.m.toFixed(1),[place(q)+"，"+hm(new Date(q.t))+"，離"+s.n+" "+Math.round(d)+" 公里",c,s.n+"震度推估約 "+guess(q)+"。資料通常晚幾分鐘，不是預警，以氣象署公布的為準。"],"地震",()=>{tab(1);showQuake(q)});return}
 const near=s.o>118&&s.o<150&&s.a>21&&s.a<46;if(TSU&&near&&!seen.has(TSU.id)){const l=TSU.l.filter(a=>!inTw()||/沖縄|宮古|八重山/.test(a[0])||a[2]==="MajorWarning");if(l.length){show(TSU.id,"日本發布海嘯警報",[l.slice(0,4).map(a=>a[0]+" "+a[1]).join("、"),inTw()?"這是日本的警報。台灣有沒有，以氣象署公布的為準。":""].filter(Boolean),"海嘯",()=>tab(1));return}}
 if(inTw())for(const w of live()){const g=/海嘯/.test(w.n)||/颱風/.test(w.n)?fits(w):/豪雨/.test(w.n+w.s)&&/雨/.test(w.n)&&about(w)?"淹水":"",id="cwa"+w.k+w.i.slice(0,10);if(!g||seen.has(id))continue;show(id,w.n,["氣象署 "+w.i.slice(5)+" 發布"+(about(w)?"，有寫到"+county():"")],g,()=>showCwa(w));return}
 a.hidden=true;ringing=""}
setInterval(()=>{const c=$("count");if(c&&!$("alarm").hidden)c.textContent=wait(c.q)},1000);

// ---------- 地震詳細：地震波 ----------
function showQuake(q){const x=$("box"),t=new Date(q.t),s=herePos(),d=km(q.a,q.o,s.a,s.o),c=el("canvas"),near=d<1000,f=el("div","facts card"),row=(n,v)=>{const e=el("span","",v);f.append(el("span","small",n),e);return e};c.style.width="100%";
 row("時間",md(t)+" "+hm(t)+":"+pad(t.getSeconds())+"（手機時間）");row("深度",Math.round(q.d)+" 公里");row("距離","離"+s.n+" "+Math.round(d)+" 公里");let count=null;if(near){count=row("搖晃",wait(q));row("震度","推估約 "+guess(q)+"，實際可能差一兩級")}const sea=row("海嘯","");sea.textContent=TSU?"日本氣象廳有發布海嘯警報":q.a>20&&q.a<50&&q.o>118&&q.o<155?(Date.now()-tsuAt>6e5?"連不上，查不到。看官方公告":"日本氣象廳現在沒有海嘯警報"+(q.o<123?"。台灣看氣象署":"")):"看下面的海嘯警報中心";
 const half=Math.max(near?2.5:6,Math.min(40,d/80));let gone=0,px=720/half/2/111;const draw=z=>{px=(z.Y(q.a)-z.Y(q.a+1))/111;const g=z.ctx,mid=[z.X(q.o),z.Y(q.a)];z.dot(s.o,s.a,COL.main,s.n);z.dot(q.o,q.a,"#ff5050","");for(const[v,col,wide]of[[6.5,"#dcdcd6",3],[3.5,COL.other,7]]){const r=Math.sqrt(Math.max(0,(gone*v)**2-q.d**2))*px;if(r<2||r>2e4)continue;g.strokeStyle=col;g.lineWidth=wide;g.globalAlpha=.9;g.beginPath();g.arc(mid[0],mid[1],r,0,7);g.stroke();g.globalAlpha=1}},note=el("p","small"),again=el("button","","重播地震波（10 倍速）");
 // 走了幾秒：外圈是先到的小震動，內圈是主要的搖晃
 const paint=n=>{gone=n;if(c.lw)c.lw.paint()};
 const end=Math.max(60,Math.min(400,620/px/3.5));let from=0,fast=10,on=false;const step=()=>{if(!c.isConnected||$("pop").hidden){on=false;return}const n=fast===1?(Date.now()-q.t)/1000:(Date.now()-from)/1000*fast;if(n>end){on=false;paint(0);note.textContent="橘色是主要的搖晃，白色是先到的小震動。用距離推算，不是官方資料";again.disabled=false;return}paint(n);note.textContent="地震後 "+Math.round(n)+" 秒"+(fast===1?"（現在）":"");requestAnimationFrame(step)};
 const play=k=>{fast=k;from=Date.now();again.disabled=true;if(!on){on=true;step()}};again.onclick=()=>play(10);const r=el("div","two"),a=LANG===1?place(q).replace(/^.* km \w+ of |^Near /,""):LANG?place(q).replace(/の[東西南北]+ .*$|付近$/,""):place(q).replace(/(東北|東南|西南|西北|東|南|西|北)方 .*$|附近$/,"");r.append(link("氣象署地震報告","https://www.cwa.gov.tw/V8/C/E/index.html"),link("海嘯警報中心","https://www.tsunami.gov/"),news(a+" 地震"));const k=el("button","","該怎麼做");k.onclick=()=>{shut();openGuide("地震")};r.append(k);const b=el("button","","關閉");b.onclick=shut;
 x.replaceChildren(el("p","big","規模 "+q.m.toFixed(1)+"　"+place(q)),c,note,again,f,el("p","warm",GUIDE["地震"].quick),r,b);$("pop").hidden=false;x.scrollTop=0;map(c,q.o,q.a,half,draw);play((Date.now()-q.t)/1000<end?1:10);const tick=setInterval(()=>{if(!c.isConnected||$("pop").hidden){clearInterval(tick);return}if(count)count.textContent=wait(q)},1000);jma(q,(n,v)=>{if(c.isConnected)row(n,v)})}
// 日本的地震：日本氣象廳公布的震度
const PREF={"東京":"東京都","大阪":"大阪府","福岡":"福岡県","札幌":"北海道","沖繩":"沖縄県"},JS={10:"1",20:"2",30:"3",40:"4",45:"5 弱",50:"5 強",55:"6 弱",60:"6 強",70:"7"};
async function jma(q,add){if(!(q.a>20&&q.a<50&&q.o>120&&q.o<155)||Date.now()-q.t>1728e5)return;try{const l=(await load("https://api.p2pquake.net/v2/history?codes=551&limit=100")).filter(e=>{const h=(e.earthquake||{}).hypocenter||{};return h.latitude>0&&Math.abs(Date.parse(e.earthquake.time.replace(/\//g,"-").replace(" ","T")+"+09:00")-q.t)<12e4&&km(h.latitude,h.longitude,q.a,q.o)<200}),e=l.find(x=>(x.points||[]).length)||l[0];if(!e)return;if(JS[e.earthquake.maxScale])add("日本公布","最大震度 "+JS[e.earthquake.maxScale]);const p=!me&&PREF[city.n],m=p?Math.max(0,...(e.points||[]).filter(z=>z.pref===p).map(z=>z.scale)):0;if(JS[m])add(city.n,p+"內最大震度 "+JS[m])}catch(e){}}

// ---------- 位置 ----------
function locate(){const n=$("hnote");if(!navigator.geolocation){n.textContent="這個瀏覽器不能讀位置";return}n.textContent="讀取位置中…";navigator.geolocation.getCurrentPosition(p=>{me={a:p.coords.latitude,o:p.coords.longitude};put("gps",1);moved()},()=>{n.textContent="讀不到位置。到 iPhone 設定 → 隱私權與安全性 → 定位服務，允許 Safari 使用。先改用上面選的城市。"},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}
function moved(){$("gps").textContent=me?"改回用"+city.n:"用我的位置找最近的";$("gnote").textContent=me?"地震提醒和避難所都用你的位置算。下次打開會自動再讀一次，位置本身不會存起來。":"";shelters();drawCwa();drawQuakes();ringing="";$("alarm").hidden=true;alarm()}
$("gps").onclick=()=>{if(me){me=null;put("gps",0);moved()}else locate()};
$("city").addEventListener("change",()=>{put("gps",0);moved()});
drawGuide();drawCwa();if(get("gps",0))locate();
