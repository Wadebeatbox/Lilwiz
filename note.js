// AI 註解：按了才寫。在家請電腦寫（金鑰留在電腦），在外面用手機裡的金鑰寫
"use strict";
// 電腦版 Note.cs 有同一份說明，改的時候兩邊一起改
const SKYP=`You explain the weather to an ordinary person who knows no meteorology. The user message holds data for one place: current values, a table every 3 hours from 12 hours ago to 36 hours ahead, daily forecasts, sea-level pressure and temperature 600 km away in four directions, and sometimes nearby station readings, official warnings and active storms.

Write four fields in ${["Traditional Chinese as written in Taiwan, with Taiwan vocabulary","English","Japanese"][LANG]}:
- why: why the weather is the way it is right now. Name the causes the data supports, such as wind direction and where that air comes from, the pressure difference between directions, temperature and wind at 850 hPa (about 1.5 km up), humidity at 700 hPa (about 3 km up), cloud, sunshine, terrain and the sea near this place.
- next: what changes over the next day and a half, and at about what time, and why.
- tips: what that means for today and tomorrow: clothing, umbrella, laundry, going out, sun.
- fact: one piece of weather knowledge that helps in understanding today's situation.

Rules:
- Everything about this place must come from the data. Never invent a reading, a front, a typhoon or a warning. When you infer a cause the data only suggests, say it is likely rather than certain. If the data is not enough to tell, say so.
- Mention an official warning only if it is listed, and never contradict it.
- Write the way you would explain it to a friend: everyday words, 2 to 4 short sentences per field, and explain any weather term you need. Use rounded numbers, and only the few that matter.
- Plain text only, with no markdown, headings, lists or emoji.`;
const rawP=s=>{const e=el("p");e.dataset.raw="1";e.textContent=s;return e};
const NKEYS=["why","next","tips","fact"];
// 自己加的地區不送名字，只說在哪個城市附近
function notePlace(c){if(!c.own)return c.n;let b=CITIES[0],f=1e9;for(const x of CITIES){const d=km(x.a,x.o,c.a,c.o);if(d<f){f=d;b=x}}return f<40?b.n+"附近":"離"+b.n+"約 "+Math.round(f/50)*50+" 公里的地方"}
async function noteFacts(c){
 const site="https://api.open-meteo.com/v1/forecast",F=v=>v==null?"-":String(+(+v).toFixed(1)),cols=["temperature_2m","dew_point_2m","relative_humidity_2m","precipitation","precipitation_probability","weather_code","cloud_cover","pressure_msl","wind_speed_10m","wind_direction_10m","temperature_850hPa","wind_speed_850hPa","wind_direction_850hPa","relative_humidity_700hPa","cape"],now=["temperature_2m","apparent_temperature","relative_humidity_2m","dew_point_2m","weather_code","cloud_cover","precipitation","pressure_msl","wind_speed_10m","wind_direction_10m","wind_gusts_10m"],days=["weather_code","temperature_2m_max","temperature_2m_min","precipitation_sum","precipitation_probability_max","uv_index_max","wind_gusts_10m_max"];
 const dx=Math.min(30,5.4/Math.max(.1,Math.cos(c.a*Math.PI/180))),turn=v=>((v+180)%360+360)%360-180,la=[Math.min(89,c.a+5.4),c.a,Math.max(-89,c.a-5.4),c.a],lo=[c.o,turn(c.o+dx),c.o,turn(c.o-dx)],two=l=>l.map(v=>v.toFixed(2)).join(",");
 const[d,round]=await Promise.all([load(`${site}?latitude=${c.a.toFixed(2)}&longitude=${c.o.toFixed(2)}&timezone=auto&past_days=1&forecast_days=4&wind_speed_unit=ms&current=${now}&hourly=${cols}&daily=${days}`),load(`${site}?latitude=${two(la)}&longitude=${two(lo)}&current=pressure_msl,temperature_2m`).catch(()=>null)]);
 const h=d.hourly,y=d.daily,at=d.current.time,i0=h.time.findIndex(t=>t.slice(0,13)===at.slice(0,13));if(i0<0)throw Error("time");
 let s=`Place: ${notePlace(c)}\nLocal time: ${at.replace("T"," ")}\nUnits: temperature °C, rain mm, wind m/s and the direction it blows from in degrees, pressure hPa, humidity and cloud %. weather_code is the WMO code. Source: Open-Meteo forecast model.\n\nNow: ${now.map(k=>k+" "+F(d.current[k])).join(", ")}\n\nEvery 3 hours (rain is the total of that one hour):\ntime,${cols}\n`;
 for(let i=Math.max(0,i0-12);i<=Math.min(h.time.length-1,i0+36);i+=3)s+=h.time[i].slice(5).replace("T"," ")+(i===i0?" (now)":"")+","+cols.map(k=>F(h[k]&&h[k][i])).join(",")+"\n";
 s+=`\nDaily:\ndate,${days}\n`+y.time.map((t,i)=>t+","+days.map(k=>F(y[k]&&y[k][i])).join(",")).join("\n")+"\n";
 if(Array.isArray(round)&&round.length===4)s+="\n600 km away right now: "+round.map((r,i)=>["north","east","south","west"][i]+" "+F(r.current.pressure_msl)+" hPa "+F(r.current.temperature_2m)+" °C").join("; ")+"\n";
 if(OBS&&obsFor===c.n&&c===city)s+=`\nNearby station reading (Central Weather Administration): ${OBS.t}°C${OBS.h!=null?", humidity "+OBS.h+"%":""}${OBS.r!=null?", rain today "+OBS.r+" mm":""}\n`;
 {const r=TEMPS.area(c)==="jp"?TEMPS.real(c):null;if(r!=null)s+=`\nNearest station reading (Japan Meteorological Agency): ${r}°C\n`}
 if(c===city&&!me&&inTw()){const w=[...new Set(live().filter(about).map(w=>w.n))].slice(0,6);if(w.length)s+="\nOfficial warnings in effect: "+w.join("；")+"\n"}
 const st=S.filter(x=>x.now&&km(c.a,c.o,x.a,x.o)<3000).map(x=>x.n+", "+Math.round(km(c.a,c.o,x.a,x.o)/50)*50+" km "+way(c.a,c.o,x.a,x.o));if(st.length)s+="\nActive tropical storms within 3000 km: "+st.join("; ")+"\n";
 return s}

let nBusy="",nErr="";
const noteKey=c=>c.n+"|"+c.a+","+c.o+(LANG?"|"+LANG:""),noteHave=()=>{const n=get("note",null);return n&&n.k===noteKey(city)&&Date.now()-n.t<18e5?n:null};
function noteSave(c,d,by){const n={k:noteKey(c),n:c.n,t:Date.now(),by};for(const k of NKEYS)n[k]=String(d[k]||"").slice(0,4000);put("note",n);return n}
const noteOpen=()=>!$("pop").hidden&&$("box").dataset.note==="1";
function notePop(...l){const x=el("button","","關閉");x.onclick=shut;const h=el("p","big","AI 註解");h.dataset.ai="1";$("box").replaceChildren(h,...l,x);$("box").dataset.note="1";$("pop").hidden=false;$("box").scrollTop=0}
new MutationObserver(()=>{const f=$("box").firstElementChild;if(!f||!f.dataset.ai)delete $("box").dataset.note}).observe($("box"),{childList:true});
function noteShow(n){const t=new Date(n.t),l=[el("p","small",n.n+"　"+md(t)+" "+hm(t)+" 寫的（"+(n.by==="pc"?"電腦":"手機")+"）")];["現在為什麼這樣","接下來會怎樣","生活提醒","氣象小知識"].forEach((s,i)=>{const d=el("div");d.append(el("p","warm",s),rawP(n[NKEYS[i]]));l.push(d)});
 const a=el("button","","重寫一次");a.onclick=()=>noteAsk();notePop(...l,el("p","small","這是 AI（Claude Sonnet 5.6）看預報數字推論的，可能有錯，不是官方預報。警報和災害以氣象署公告為準。資料：Open-Meteo，台灣另外加氣象署的實測和特報。"),a)}
// 手機沒辦法自己判斷在不在家，所以讓人選
function noteAsk(say){nErr="";const a=el("button","","在家：請電腦寫"),b=el("button","","在外面：用手機的金鑰寫"),k=el("button","",aiKey()?"換掉或刪除手機的金鑰":"貼上手機的金鑰");a.onclick=notePc;b.onclick=noteSelf;k.onclick=noteKeys;
 notePop(...(say?[el("p","bad",say)]:[]),el("p","",city.n+"現在的天氣，請 AI 說明為什麼會這樣、接下來會怎樣、生活上要注意什麼，再加一個氣象小知識。"),a,el("p","small","電腦的程式要開著，手機要連同一個 Wi-Fi。會先跳到電腦的頁面，寫好自動回來。金鑰留在電腦裡。"),b,el("p","small",aiKey()?"直接從手機問 Claude，會用你手機裡那把金鑰的餘額。":"還沒貼金鑰，第一次按會請你貼。"),k)}
function noteKeys(){notePop(...keyForm(()=>noteAsk()))}
function noteWait(){notePop(el("p","",nBusy),el("p","small","可以先關掉這個視窗，寫好再按「AI 註解」就看得到。手機不要鎖住，也不要離開這個網頁。"))}
async function noteSelf(){if(nBusy)return noteWait();if(!aiKey()){notePop(...keyForm(ok=>ok?noteSelf():noteAsk()));return}const c=city;let n=null;nErr="";nBusy=c.n+"　看資料寫註解中，大約半分鐘…";noteWait();
 try{let f;try{f=await noteFacts(c)}catch(e){throw Error("連不上天氣資料，沒有送給 AI。等一下再按一次")}n=noteSave(c,await claude({model:"claude-sonnet-5-6",max:16000,effort:"medium",system:SKYP,text:f},NKEYS,12e4),"phone")}catch(e){nErr=e.message}
 nBusy="";if(noteOpen())n?noteShow(n):noteAsk(nErr)}
async function notePc(){if(nBusy)return noteWait();const u=get("pc","");if(!good(u)){noteAsk("還沒貼電腦的網址。到下面的「電腦」分頁貼一次，之後就會記住。");return}const c=city;nBusy="整理天氣資料中…";noteWait();
 try{const f=await noteFacts(c);nBusy="";put("noteat",{k:noteKey(c),t:Date.now()});location.href=u.replace(/[?#].*$/,"").replace(/\/+(n\/?)?$/,"")+"/n#w="+pack64({h:location.origin+location.pathname.replace(/index\.html$/,""),f,g:LANG})}catch(e){nBusy="";noteAsk("連不上天氣資料，沒有送給電腦。等一下再按一次")}}
const noteTap=()=>{if(nBusy)return noteWait();const n=noteHave();n?noteShow(n):noteAsk(nErr)};
{const b=el("button","","AI 註解：為什麼是這種天氣");b.id="note";b.onclick=noteTap;$("walert").after(b)}
// 從電腦回來
if(location.hash.startsWith("#n=")){let o=null;try{o=open64(location.hash.slice(3))}catch(e){}history.replaceState(null,"",location.pathname);
 addEventListener("load",()=>{const w=get("noteat",null),c=w&&Date.now()-w.t<18e5&&MINE.find(x=>noteKey(x)===w.k);put("noteat",null);if(!o||!c)return;
  if(typeof o.why==="string"&&o.why&&!o.e){const n=noteSave(c,o,"pc");noteShow(n)}else noteAsk({off:"電腦的「手機遙控」關著，打開後再按一次。",slow:"電腦寫太久沒有回應，請再按一次。",old:"電腦的程式是舊的，關掉重開後再按一次。"}[o.e]||"電腦說："+String(o.e||"沒有寫出來").slice(0,200))})}
