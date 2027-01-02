// 天氣頁的地圖：點一個地方，看那裡的天氣、時間、日出日落、附近的地震和颱風，可以用 Google 地圖打開
// 地名：台灣和日本用內建的界線，其他地方查 OpenStreetMap（會送出點的座標，四捨五入到約 100 公尺）
"use strict";
(()=>{
const KEYS=["borough","suburb","city_district","town","village","municipality","city","county","state","country"],kept=new Map();let asked=0,turnNo=0,P=null,m=null,wait=0;
// 同一個名字常常寫成「简体;繁體」，只留一個；日本的漢字換成台灣的寫法
const KANJI={"区":"區","県":"縣","国":"國","広":"廣","沢":"澤","浜":"濱","関":"關","塩":"鹽","竜":"龍","滝":"瀧","桜":"櫻","栄":"榮","気":"氣","渋":"澀","豊":"豐","徳":"德","姫":"姬","恵":"惠","団":"團","鉄":"鐵","駅":"驛","戸":"戶","鶏":"雞","麦":"麥","黒":"黑","穂":"穗","総":"總","斎":"齋","観":"觀","宝":"寶","桟":"棧","曽":"曾","両":"兩","余":"餘","礼":"禮","舎":"舍","亀":"龜","円":"圓","学":"學","満":"滿","歳":"歲","巻":"卷","軽":"輕","庁":"廳","蔵":"藏","内":"內","糸":"絲","尔":"爾","别":"別","东":"東","兰":"蘭","马":"馬","门":"門","岛":"島","罗":"羅","亚":"亞","乌":"烏","乡":"鄉","镇":"鎮","汉":"漢","庆":"慶","华":"華","广":"廣","龙":"龍","湾":"灣","泽":"澤","滨":"濱","图":"圖","维":"維","莱":"萊","贝":"貝","纳":"納","诺":"諾","顿":"頓","济":"濟","阳":"陽","宁":"寧","苏":"蘇","圣":"聖","连":"連","义":"義","远":"遠","边":"邊","临":"臨","县":"縣","长":"長","弥":"彌","猟":"獵","寿":"壽","仏":"佛","鴬":"鶯","瀬":"瀨","頼":"賴","剣":"劍","号":"號","稲":"稻","様":"樣","読":"讀","辺":"邊","条":"條","当":"當","壱":"壹"};
const trad=s=>LANG?s:s.replace(/[一-龥]/g,c=>KANJI[c]||c),one=s=>{const p=String(s||"").split(/\s*[;/]\s*/).filter(Boolean);return p.length?LANG?p[0]:trad(p[p.length-1]):""};
window.googleMap=(a,o)=>"https://www.google.com/maps/search/?api=1&query="+(+a.toFixed(5))+","+(+o.toFixed(5));
const coord=(a,o)=>Math.abs(a).toFixed(3)+"°"+(a<0?"S":"N")+" "+Math.abs(o).toFixed(3)+"°"+(o<0?"W":"E");
// [名字, 在哪裡]；海上查不到是 null，連不上會丟出錯誤
async function nameOf(a,o){const w=TEMPS.area({a,o});if(w==="jp")await mapJapan().catch(()=>{});if(w&&LANG!==1){const t=mapTown(o,a);if(t&&w==="tw")return[t[0],LANG===2?"台湾 "+t[5]:t[5]+t[0]];if(t)return[trad(t[0]),LANG===2?t[5]:"日本 "+trad(t[5])]}
 const at="&lat="+a.toFixed(3)+"&lon="+o.toFixed(3);if(kept.has(at))return kept.get(at);const d0=Math.max(0,asked+1100-Date.now());asked=Date.now()+d0;if(d0)await new Promise(f=>setTimeout(f,d0));
 const d=await load("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=12&accept-language="+["zh-TW","en","ja"][LANG]+at),q=d&&d.address||{},raw=KEYS.map(k=>q[k]).find(Boolean);let r=null;
 if(raw){const l=String(d.display_name||"").split(",").map(s=>s.trim()),i=l.indexOf(raw);let s=[...new Set(l.slice(i+1).filter(s=>!/^[\dA-Z]*\d[\dA-Z\- ]*$/.test(s)).map(one))].filter(s=>s&&s!==one(raw)&&s!==one(q.region)).slice(-3);if(LANG!==1)s.reverse();r=[one(raw).slice(0,24),s.join(LANG===1?", ":" ").slice(0,60)]}
 if(kept.size>200)kept.clear();kept.set(at,r);return r}

// ---------- 畫面 ----------
const ctl=el("div","stack ctl info"),row=el("div","two"),name=el("p","big warm"),where=el("p","small"),air=el("div","air"),temp=el("span","t"),word2=el("span"),sun=el("p"),near=el("div","small"),keys=el("div","stack"),src=el("p","small"),home=el("button","","我的地區"),world=el("button","","全世界"),add=el("button");let goo=null;
air.append(temp,word2);row.append(home,world);ctl.append(row,name,where,air,sun,near,keys,src);name.dataset.raw=where.dataset.raw="1";
const have=()=>MINE.find(c=>P.c?c===P.c:km(c.a,c.o,P.a,P.o)<2),told=s=>{src.dataset.say=s;write()};
function write(){if(!P)return;const d=P.d,c=d&&d.current,real=TEMPS.real(P,!P.c),now=real??(c?c.temperature_2m:null),n=v=>Math.round(v)+"°",w=TEMPS.area(P);
 name.textContent=P.t?P.t[0]:P.named?P.bad?"地圖上的點":"海上或沒有地名的地方":"讀取中…";where.textContent=(P.t&&P.t[1]?P.t[1]+"　":"")+coord(P.a,P.o);for(const e of[name,where])P.t&&!P.c?e.dataset.raw="1":delete e.dataset.raw;
 temp.textContent=now==null?P.d===null?"…":"--":n(now);word2.textContent=c?word(c.weather_code)+"\n最高 "+n(Math.max(d.daily.temperature_2m_max[0],now))+"　最低 "+n(Math.min(d.daily.temperature_2m_min[0],now)):P.d===null?"":"連不上天氣資料";
 if(d){const t=new Date(Date.now()+(d.utc_offset_seconds+new Date().getTimezoneOffset()*60)*1000),s=k=>{const v=(d.daily[k][0]||"");return v.slice(0,4)==="1970"||!v?"-":v.slice(11)};sun.textContent="當地時間 "+md(t)+" "+hm(t)+"　日出 "+s("sunrise")+"　日落 "+s("sunset")}else sun.textContent="";
 // 附近 500 公里的地震（24 小時內、規模 4 以上）和 1000 公里內的颱風，跟電腦版一樣
 const at=t=>{const x=new Date(t+((d?d.utc_offset_seconds:-new Date().getTimezoneOffset()*60)+new Date().getTimezoneOffset()*60)*1000);return md(x)+" "+hm(x)},far=(x,y)=>km(P.a,P.o,x,y),l=[],q=Q.map(q=>[far(q.a,q.o),q]).filter(x=>x[0]<=500).sort((x,y)=>x[0]-y[0]),st=S.filter(s=>s.now).map(s=>[far(s.a,s.o),s]).filter(x=>x[0]<=1000).sort((x,y)=>x[0]-y[0]);
 if(!qAt)l.push(qOld?"讀不到地震資料":"地震讀取中…");else if(!q.length)l.push("附近 500 公里，24 小時內沒有規模 4 以上的地震");for(const[k,x]of q.slice(0,2))l.push("地震 規模 "+x.m.toFixed(1)+"　"+at(x.t)+"　距離 "+Math.round(k)+" 公里　深度 "+Math.round(x.d)+" 公里");if(q.length>2)l.push("還有 "+(q.length-2)+" 次地震");
 if(!sAt)l.push(sOld?"讀不到颱風資料":"颱風讀取中…");else if(!st.length)l.push("附近 1000 公里沒有颱風");for(const[k,x]of st.slice(0,2))l.push("颱風 "+x.n+"　距離 "+Math.round(k)+" 公里　"+at(x.t));
 near.replaceChildren(...l.map(s=>el("p","",s)));
 const g=googleMap(P.a,P.o);if(!goo||goo.href!==g){goo=link("用 Google 地圖打開",g);keys.replaceChildren(goo,add)}
 const mine=have();add.textContent=P.fail?"加不進去，再按一次":mine?"已經在我的地區":"加進我的地區";add.disabled=!!mine||!P.named||!d;
 src.textContent=src.dataset.say||"溫度："+(real==null?"Open-Meteo 推算":w==="tw"?"氣象署實測":"日本氣象廳最近的測站")+"　地名："+(P.c?"我的地區":w==="tw"&&LANG!==1&&P.t?"內政部鄉鎮界線":w==="jp"&&LANG!==1&&P.t?"國土交通省":"© OpenStreetMap")}
const box=()=>m&&m.ask();
function look(a,o,c){const me=++turnNo;clearTimeout(wait);o=((o+540)%360+360)%360-180;P={a:+a.toFixed(4),o:+o.toFixed(4),t:null,d:null,named:false,c};const p=P;
 if(c){p.t=[c.n,c.r&&c.own?c.r:townTag(c)];p.named=true;if(W&&c===city)p.d=W}write();box();
 wait=setTimeout(()=>{if(!c)nameOf(p.a,p.o).then(t=>{p.t=t},()=>{p.bad=true}).then(()=>{p.named=true;if(me===turnNo)write()});
  if(!p.d)load(`https://api.open-meteo.com/v1/forecast?latitude=${p.a.toFixed(3)}&longitude=${p.o.toFixed(3)}&timezone=auto&forecast_days=1&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset`).then(d=>{p.d=d},()=>{p.d=undefined}).then(()=>{if(me===turnNo)write()})},c?0:350)}   // 連點兩下是放大，等一下再查
function mine(){const k=TEMPS.area(city)?700:60;if(m){m.home=[city.o,m.merc(city.a),k];m.reset();m.ask()}look(city.a,city.o,city)}
home.onclick=mine;world.onclick=()=>{m.lon=P.o;m.y=m.merc(20);m.k=2;m.touch()};
add.onclick=async()=>{const p=P;add.disabled=true;p.fail=false;try{const t=p.t||["地圖上的點",""];await addPlace({n:t[0],r:t[1],a:p.a,o:p.o,z:p.d.timezone})}catch(e){p.fail=true}write();box()};
const draw=g=>{names(g);if(P){const x=g.X(P.o),y=g.Y(P.a),c=g.ctx;for(const[r,k]of[[8,"#000"],[5,COL.other]]){c.fillStyle=k;c.fillRect(x-r/2,y-30,r,30+(r-5));c.fillRect(x-r-7,y-46,2*r+14,2*r+10)}c.fillStyle="#000";c.fillRect(x-4,y-40,8,8)}};
// 換地區時，地圖跟著移過去
window.atlasFollow=()=>{if(!window.names||!window.map)return;if(!m)m=map($("amap"),city.o,city.a,1,draw,560,{ctl,pick(x,y,z){clearTimeout(pickAt);const a=z.latAt(y),o=z.lonAt(x);pickAt=setTimeout(()=>look(a,o),340);return false},tell:told});if(!P||P.c&&P.c!==city)mine();else{if(P.c&&W)P.d=W;write();box()}};let pickAt=0;
$("amap").addEventListener("dblclick",()=>clearTimeout(pickAt));addEventListener("temps",write);setInterval(()=>{if(!document.hidden&&!$("p0").hidden)write()},3e4);mapWake(()=>{if(m&&m.c.offsetParent)m.ask()});
})();
