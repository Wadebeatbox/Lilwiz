// 地圖上各地現在的溫度：台灣是氣象署鄉鎮實測，日本是氣象廳測站，其他城市是 Open-Meteo 推算
"use strict";
(()=>{
const T={on:false,ver:0},TW=new Map(),JP=new Map(),CITY=new Map(),asked=new Map(),ping=()=>{T.ver++;if(T.ping)T.ping();dispatchEvent(new Event("temps"))};let run=0,line=[],twAt="",jpAt="",jpNext=0,cityNext=0,jpBad=false,twBad=false,ST=null;
const STOPS=[[-15,180,120,255],[-5,80,100,255],[5,40,160,255],[12,40,210,210],[18,60,200,80],[24,210,220,50],[28,255,160,40],[33,255,70,50],[38,200,30,120]];
T.color=(t,light=0)=>{t=Math.max(-15,Math.min(38,t));let i=1;while(t>STOPS[i][0])i++;const a=STOPS[i-1],b=STOPS[i],f=(t-a[0])/(b[0]-a[0]);return`rgb(${[1,2,3].map(k=>{const n=a[k]+(b[k]-a[k])*f;return Math.round(n+(255-n)*light)}).join()})`};
// 氣象署一個縣市一個檔，看得到的縣市才讀，一次最多 4 個，10 分鐘內不重讀
const next=()=>{while(run<4&&line.length){const c=line.shift();run++;cwaFile("GT/TableData_GT_T_"+c+".js","({g:GT,t:GT_Time})").then(d=>{for(const k in d.g){const s=d.g[k].C_T;if(s!==""&&s!=null&&isFinite(+s))TW.set(k,+s);else TW.delete(k)}const w=/(\d\d:\d\d)\s*$/.exec(d.t&&d.t.C||"");if(w&&w[1])twAt=w[1];twBad=false},()=>{asked.set(c,Date.now()-54e4);twBad=!TW.size}).then(()=>{run--;ping();next()})}};
T.town=id=>{const c=/^6/.test(id)?id.slice(0,2):id.slice(0,5);if(Date.now()-(asked.get(c)||0)>6e5){asked.set(c,Date.now());line.push(c);next()}const t=TW.get(id);return t===undefined?null:t};
async function japan(){if(Date.now()<jpNext)return;jpNext=Date.now()+6e5;try{const get=async u=>{const r=await fetch("https://www.jma.go.jp/bosai/amedas/data/"+u,{credentials:"omit",cache:"no-store"});if(!r.ok)throw 0;return r},w=(await(await get("latest_time.txt")).text()).trim();if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d/.test(w))throw 0;const d=await(await get("map/"+w.slice(0,19).replace(/\D/g,"")+".json")).json();JP.clear();for(const k in d){const t=d[k].temp;if(t&&t[0]!=null&&t[1]===0)JP.set(k,t[0])}jpAt=hm(new Date(w));jpBad=false}catch(e){jpBad=!JP.size;jpNext=Date.now()+6e4}ping()}
const stations=()=>{if(!ST&&window.STATIONSJP)ST=STATIONSJP.split(";").map(s=>{const t=s.split(",");return[t[0],t[1]/1e4,t[2]/1e4,+t[3]]});return ST||[]};
T.station=id=>{japan();const t=JP.get(id);return t===undefined?null:t};
// 沒有測站的市町村：用最近的測站（不用 1000 公尺以上高山上的）
T.near=(o,a,most=1)=>{japan();let b=null,f=1e9;for(const s of stations()){if(s[3]>1000)continue;const t=JP.get(s[0]);if(t===undefined)continue;const d=((s[1]-o)*Math.cos(a*Math.PI/180))**2+(s[2]-a)**2;if(d<f){f=d;b=t}}return f<most?b:null};
async function cities(){if(Date.now()<cityNext)return;cityNext=Date.now()+9e5;const l=[...new Set([...CITIES,...MINE])].filter(c=>!area(c));try{let d=await load(`https://api.open-meteo.com/v1/forecast?latitude=${l.map(c=>c.a).join()}&longitude=${l.map(c=>c.o).join()}&current=temperature_2m`);if(!Array.isArray(d))d=[d];if(d.length!==l.length)throw 0;l.forEach((c,i)=>{const t=d[i].current&&d[i].current.temperature_2m;if(t!=null)CITY.set(c,t)})}catch(e){cityNext=Date.now()+6e4}ping()}
const area=c=>c.a>21.7&&c.a<26.5&&c.o>118&&c.o<122.4&&!(c.o<120&&c.a>24.55&&c.o>118.6)?"tw":c.a>24&&c.a<45.6&&c.o>122.8&&c.o<146&&!(c.o<129&&c.a>32.8)?"jp":"";
// 一個城市現在幾度；沒打開或還沒讀到是 null
T.city=c=>{const w=area(c);if(w==="tw"){const t=nearTown(c);return t?T.town(t[0]):null}if(w==="jp"){if(!window.STATIONSJP)return null;return T.near(c.o,c.a)}cities();const t=CITY.get(c);return t===undefined?null:t};
T.area=area;
// 這個地方現在量到的溫度：台灣是氣象署鄉鎮實測，日本是 30 公里內的氣象廳測站，沒有就是 null。strict：地圖上點的，要真的在陸地上
T.real=(c,strict)=>{const w=area(c);if(w==="tw"){const t=strict?mapTown(c.o,c.a):nearTown(c);return t?T.town(strict?t[4]:t[0]):null}if(w==="jp"){if(!window.STATIONSJP){mapJapan().catch(()=>{});return null}return T.near(c.o,c.a,.073)}return null};
T.say=(tw,jp,other)=>{const s=[];if(tw)s.push(TW.size?twAt+"（氣象署）":twBad?"（連不上氣象署）":"");if(jp)s.push(JP.size?jpAt+"（日本氣象廳）":jpBad?"（連不上日本氣象廳）":"");if(other&&CITY.size)s.push("其他城市（Open-Meteo 推算）");const l=s.filter(Boolean);return"現在溫度 "+(l.length?l.join("、"):"讀取中…")};
window.TEMPS=T;
})();
