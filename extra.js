// 氣象署的累積雨量圖、各鄉鎮現在的實測，和最近的 AED
"use strict";
// 氣象署只提供 js 檔，放進隔離的框裡讀，它碰不到這個網頁的東西
function cwaFile(path,name){return new Promise((ok,no)=>{const f=document.createElement("iframe");f.hidden=true;f.setAttribute("sandbox","allow-scripts");f.referrerPolicy="no-referrer";const end=(g,v)=>{clearTimeout(t);removeEventListener("message",on);f.remove();g(v)},on=e=>{if(e.source!==f.contentWindow)return;try{const d=JSON.parse(e.data);d?end(ok,d):end(no,Error("empty"))}catch(x){end(no,x)}},t=setTimeout(()=>end(no,Error("slow")),15000);addEventListener("message",on);
 f.srcdoc='<!DOCTYPE html><meta charset="utf-8"><script src="https://www.cwa.gov.tw/Data/js/'+path+'?'+Math.floor(Date.now()/3e5)+'"><\/script><script>parent.postMessage(JSON.stringify(typeof '+name+'==="object"?'+name+':null),"*")<\/script>';document.body.append(f)})}
const taiwan=c=>c.a>21&&c.a<27&&c.o>118&&c.o<123;
// 在哪個鄉鎮市區：先看界線，不在裡面的（離島、海邊）找最近的
const nearTown=c=>{const l=window.TOWNS||[],q=mapTown(c.o,c.a),h=q&&l.find(t=>t[0]===q[4]);if(h)return h;let b=null,f=1e9;for(const t of l){const d=km(c.a,c.o,t[3],t[4]);if(d<f){f=d;b=t}}return b};
// 名字裡沒有寫到區的，補上是哪一區（台北 → 信義區）
function townTag(c){if(TEMPS.area(c)!=="tw")return"";const t=nearTown(c);return!t||c.n.includes(t[2].length>2?t[2].replace(/[鄉鎮市區]$/,""):t[2])?"":t[2]}
// 現在幾度：有實測用實測，沒有就用預報推算的
const nowTemp=(c,d)=>TEMPS.real(c)??d.current.temperature_2m;

// ---------- 現在的實測 ----------
let OBS=null,obsFor="";
async function observe(){const c=city,t=taiwan(c)&&nearTown(c);if(!t){OBS=null;obsFor="";return}try{const d=(await cwaFile("GT/TableData_GT_T_"+(/^6/.test(t[0])?t[0].slice(0,2):t[0].slice(0,5))+".js","GT"))[t[0]];if(c!==city)return;const n=v=>v===""||v==null||!isFinite(+v)?null:+v,o={t:n(d.C_T),f:n(d.C_AT),h:n(d.RH),r:n(d.Rain)};if(o.t==null)throw 0;OBS=o;OBS.w=t[1]+t[2];obsFor=c.n}catch(e){if(obsFor!==c.n)OBS=null}if(W)drawTiles(hourNow())}

// ---------- 累積雨量圖 ----------
async function openRain(){const x=el("button","","關閉"),note=el("p","small","讀取中…"),im=el("img"),r=el("div","three"),a=el("button","","＜ 前一張"),z=el("button","","後一張 ＞");x.onclick=shut;im.alt="累積雨量圖";im.style.cssText="width:100%;display:block";im.hidden=true;r.append(a,x,z);a.disabled=z.disabled=true;$("box").replaceChildren(el("p","big","今天累積雨量（氣象署）"),note,im,r);$("pop").hidden=false;$("box").scrollTop=0;
 try{const d=await cwaFile("rainfall/RainfallImg_Day.js","RainDay"),l=Object.values(d.Tab0.Day0).filter(v=>/^[\w.-]+$/.test(v.img));let i=0;if(!l.length)throw 0;im.onload=()=>{im.hidden=false;note.textContent="從半夜 0 點到 "+l[i].text+" 下了多少"};im.onerror=()=>{im.hidden=true;note.textContent=l[i].text+" 的圖讀不到"};const go=k=>{i=k;a.disabled=i>=l.length-1;z.disabled=i<1;note.textContent="讀取中…";im.src="https://www.cwa.gov.tw/Data/rainfall/"+l[i].img+".jpg"};a.onclick=()=>go(i+1);z.onclick=()=>go(i-1);go(0)}catch(e){note.textContent="讀不到氣象署的雨量圖，等一下再試"}}
{const b=el("button","","今天累積雨量圖");b.onclick=openRain;b.id="rainkey";b.hidden=!taiwan(city);$("amap").previousElementSibling.before(b);$("city").addEventListener("change",()=>{b.hidden=!taiwan(city);last.obs=0;OBS=null})}

// ---------- 最近的 AED ----------
let aedWait=null;
const loadAed=()=>aedWait||(aedWait=new Promise((ok,no)=>{const s=document.createElement("script");s.src="aed.js";s.onload=ok;s.onerror=()=>{aedWait=null;s.remove();no()};document.head.append(s)}));
async function openAed(){const x=el("button","","關閉"),l=el("div","stack"),note=el("p","small","讀取中…");x.onclick=shut;x.style.width="100%";$("box").replaceChildren(el("p","big","最近的 AED"),note,l,x);$("pop").hidden=false;$("box").scrollTop=0;const at=herePos();if(!taiwan(at)){note.textContent="AED 只有台灣的資料";return}
 try{await loadAed()}catch(e){note.textContent="讀不到，檢查網路後再按一次";return}
 note.textContent="離"+(me?"你的位置":city.n+"市中心附近的參考點")+"最近的 10 個。"+(me?"":"按「用我的位置找最近的」會更準。")+"有人沒有呼吸：先打 119，再請旁邊的人去拿 AED。位置只在手機裡計算，不會傳出去。";
 for(const[d,s]of AEDS.map(s=>[km(at.a,at.o,s[3],s[4]),s]).sort((p,q)=>p[0]-q[0]).slice(0,10)){const c=el("div","card");c.append(el("p","big",s[0]),el("p","small",(d<1?Math.round(d*1000)+" 公尺":d.toFixed(1)+" 公里")+"（直線）　"+s[1]),el("p","","放在："+(s[2]||"沒有寫")),link("用地圖帶路",`https://maps.apple.com/?daddr=${s[3]},${s[4]}`));c.lastChild.style.marginTop="8px";l.append(c)}l.append(el("p","small","來源：衛生福利部，"+AED_DATE+" 下載。晚上或假日，大樓可能沒開。"))}
{const b=el("button","","找最近的 AED（電擊器）");b.onclick=openAed;$("gnote").after(b)}

// 天氣頁最上面那塊左右滑，換前一個或後一個地區
{const b=$("now");let x0=null,y0=0;b.style.touchAction="pan-y";b.addEventListener("pointerdown",e=>{x0=e.clientX;y0=e.clientY});addEventListener("pointerup",e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5||MINE.length<2)return;const i=MINE.indexOf(city)+(dx<0?1:-1);go(MINE[(i+MINE.length)%MINE.length])});addEventListener("pointercancel",()=>{x0=null})}
$("where").onclick=()=>openPlaces();
