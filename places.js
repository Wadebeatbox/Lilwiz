// 我的地區：自己加、刪、排順序，可以選世界各地。清單只存在這支手機裡
"use strict";
let MINE=[],PL=null,plAt=0,plEdit=false;
// 內建的城市有測站歷史，清單裡只存名字；自己加的存座標和時區
const fill=p=>{const c=CITIES.find(c=>c.n===p.n&&p.a==null);if(c)return c;if(typeof p.a!=="number"||typeof p.o!=="number"||!p.n)return null;const q={n:String(p.n),a:p.a,o:p.o,z:p.z||"UTC",r:p.r||"",own:true},h=get("past_"+p.n,null);if(h&&h.a===p.a&&h.o===p.o){q.c=h.c;q.f=h.f;q.m=1}return q};
function savePlaces(){put("places",MINE.map(c=>c.own?{n:c.n,a:c.a,o:c.o,z:c.z,r:c.r}:{n:c.n}))}
function startPlaces(){const old=get("places",null),was=get("city","台北");MINE=(Array.isArray(old)&&old.length?old:[{n:was}]).map(fill).filter(Boolean);if(!MINE.length)MINE=[CITIES[0]];const c=MINE.find(c=>c.n===was)||MINE[0];fillPick(c);return c}
function fillPick(now){const s=$("city");s.replaceChildren(...MINE.map(c=>new Option(c.n,c.n)),new Option("＋ 增加地區",""));s.value=(now||city).n;$("where").textContent=s.value+" ▾"}

// ---------- 搜尋 ----------
const same=s=>s.replace(/臺/g,"台").trim().toLowerCase();
function near0(q){const s=same(q),l=[];for(const c of CITIES)if(c.n.includes(s)||s.length>1&&s.replace(/[市縣]$/,"")===c.n)l.push({n:c.n,r:"有測站歷史紀錄",a:c.a,o:c.o,city:c});
 for(const[id,co,n,a,o]of window.TOWNS||[]){const f=co+n;if(n.startsWith(s)||f.startsWith(s)||s.length>1&&f.includes(s))l.push({n:n.length>2?n.replace(/[鄉鎮市區]$/,""):n,r:co+n,a,o,z:"Asia/Taipei"})}return l.slice(0,40)}
const wiki=(h,p)=>load(`https://${h}.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&`+p,12000);
const skip=/機場|车站|車站|大學|大学|醫院|医院|球場|球场|公司|事件|協會|乐队|樂團|電影|国家$|國家$|島國|岛国/;
// 中文維基找名稱；沒有座標的，用它對應的英文條目拿座標
async function fromWiki(q){const e=encodeURIComponent,base="&prop=coordinates|description|info|langlinks&lllang=en&lllimit=50&inprop=varianttitles&coprop=type&colimit=50&converttitles=1&redirects=1";
 const jobs=await Promise.allSettled([wiki("zh","titles="+[q,q+"市",q+"島"].map(e).join("|")+base),wiki("zh","generator=prefixsearch&gpslimit=8&gpssearch="+e(q)+base)]);if(jobs.every(j=>j.status==="rejected"))throw 0;
 const pages=[],seen=new Set();jobs.forEach(j=>{const l=j.value&&j.value.query&&j.value.query.pages||[];l.sort((a,b)=>(a.index||0)-(b.index||0));for(const p of l)if(!p.missing&&!seen.has(p.pageid)){seen.add(p.pageid);pages.push(p)}});
 const en=p=>p.langlinks&&p.langlinks[0]&&p.langlinks[0].title,lost=pages.filter(p=>!p.coordinates&&en(p)).slice(0,10);
 if(lost.length)try{const d=await wiki("en","prop=coordinates&coprop=type&colimit=50&titles="+lost.map(p=>e(en(p))).join("|"));for(const x of d.query.pages||[])if(x.coordinates)for(const p of lost)if(en(p)===x.title)p.coordinates=x.coordinates}catch(x){}
 return pages.map(p=>{const c=p.coordinates&&p.coordinates[0],d=p.description||"",t=String(p.varianttitles&&p.varianttitles["zh-tw"]||p.title).replace(/\s*[（(].*$/,"");if(!c||/^(country|railwaystation|airport|edu|event)$/.test(c.type||"")||skip.test(t+" "+d))return null;return{n:t.slice(0,16),r:d.slice(0,40)||"座標 "+c.lat.toFixed(1)+", "+c.lon.toFixed(1),a:c.lat,o:c.lon}}).filter(Boolean)}
async function fromMeteo(q){const d=await load("https://geocoding-api.open-meteo.com/v1/search?count=8&language=zh&name="+encodeURIComponent(q),12000);return(d.results||[]).filter(r=>/^PPL/.test(r.feature_code||"")&&r.population>0).map(r=>({n:String(r.name).slice(0,16),r:[r.country,r.admin1].filter(Boolean).join(" "),a:r.latitude,o:r.longitude,z:r.timezone}))}
async function findPlaces(q){const l=near0(q),add=x=>{if(!l.some(y=>km(x.a,x.o,y.a,y.o)<12))l.push(x)};const[a,b]=await Promise.allSettled([fromWiki(q),fromMeteo(q)]);(a.value||[]).forEach(add);(b.value||[]).forEach(add);return{l:l.slice(0,30),bad:a.status==="rejected"&&b.status==="rejected"}}

// 加進清單。同名但不同地方時，名字後面加上地區
async function addPlace(x){const have=MINE.find(c=>x.city?c===x.city:km(c.a,c.o,x.a,x.o)<2);if(have)return have;let c=x.city;if(!c){let z=x.z;if(!z){const d=await load(`https://api.open-meteo.com/v1/forecast?latitude=${x.a.toFixed(3)}&longitude=${x.o.toFixed(3)}&timezone=auto&current=temperature_2m`);z=d.timezone}
  let n=x.n;const used=n=>MINE.some(c=>c.n===n)||CITIES.some(c=>c.n===n);if(used(n)){const r=String(x.r||"").split(/[ ，,。]/)[0].slice(0,8);n=x.n+"（"+(r||"另一個")+"）";for(let i=2;used(n);i++)n=x.n+" "+i}
  c=fill({n,a:+x.a.toFixed(3),o:+x.o.toFixed(3),z,r:x.r})}MINE.push(c);savePlaces();PL=null;plAt=0;fillPick();return c}
function dropPlace(c){if(MINE.length<2)return;MINE=MINE.filter(x=>x!==c);if(c.own)for(const k of["past_","w_"])try{localStorage.removeItem("lw_"+k+c.n)}catch(e){}savePlaces();PL=PL&&PL.filter(x=>x.c!==c);fillPick();if(c===city)go(MINE[0])}
function movePlace(c,d){const i=MINE.indexOf(c),j=i+d;if(j<0||j>=MINE.length)return;[MINE[i],MINE[j]]=[MINE[j],MINE[i]];savePlaces();fillPick()}
function go(c){$("city").value=c.n;$("city").dispatchEvent(new Event("change"));$("where").textContent=c.n+" ▾"}
function choose(c){shut();go(c);document.querySelector("main").scrollTop=0}

// ---------- 視窗：一個地區一張卡，上下滑；往左滑出現刪除，編輯時按住左邊拖著排 ----------
const nowAt=(c,d)=>{try{return new Intl.DateTimeFormat("zh-TW",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:d&&d.timezone||c.z}).format(new Date())}catch(e){return""}};
function openPlaces(ask){plEdit=false;const box=$("box"),head=el("p","big","我的地區"),note=el("p","small"),f=el("form","find"),i=el("input"),s=el("button","","搜尋"),found=el("div"),list=el("div","stack"),foot=el("div","two"),edit=el("button","","編輯"),x=el("button","","關閉"),n=el("button","","加入離我最近的");let no=0;
 i.type="search";i.placeholder="搜尋城市，例如 板橋、京都";i.setAttribute("aria-label","找地區");i.enterKeyHint="search";s.type="submit";f.append(i,s);
 const card=c=>{const d=PL&&(PL.find(p=>p.c===c)||{}).d,w=el("div","swipe"),b=el("button","spot"+(c===city?" on":"")),del=el("button","del","刪除"),k=el("span","k"),v=el("canvas");v.width=36;v.height=28;if(d)icon(v,d.current.weather_code,d.current.is_day,2);
  k.append(v,el("span","",d?word(d.current.weather_code):""));b.append(el("span","big",c.n),el("span","t",d?Math.round(d.current.temperature_2m)+"°":"-"),el("span","small",nowAt(c,d)+(c===city?"　現在看的":"")),el("span"),k,el("span","small r",d?"最高 "+Math.round(d.daily.temperature_2m_max[0])+"° 最低 "+Math.round(d.daily.temperature_2m_min[0])+"°":""));
  del.hidden=true;del.onclick=()=>{dropPlace(c);draw()};w.append(del,b);let x0=null,y0=0,dx=0,open=0,slid=false;const put=v=>{b.style.transform=v?`translateX(${v}px)`:"";del.hidden=!v};
  b.onpointerdown=e=>{x0=e.clientX;y0=e.clientY;dx=0;slid=false};b.onpointermove=e=>{if(x0==null||MINE.length<2)return;dx=e.clientX-x0;if(!slid&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(e.clientY-y0)){slid=true;try{b.setPointerCapture(e.pointerId)}catch(x){}}if(slid)put(Math.max(-92,Math.min(0,open+dx)))};
  b.onpointerup=b.onpointercancel=()=>{if(x0==null)return;x0=null;if(slid){open=open+dx<-46?-92:0;put(open)}};b.onclick=()=>{if(slid){slid=false;return}if(open){open=0;put(0);return}choose(c)};return w};
 const row=c=>{const r=el("div","edit"),g=el("button","grip"),q=el("button","","刪除");g.append(art("清單"));g.setAttribute("aria-label","拖著排順序，或用上下鍵："+c.n);q.setAttribute("aria-label","刪除"+c.n);q.disabled=MINE.length<2;q.onclick=()=>{dropPlace(c);draw()};r.append(g,el("span","big",c.n),q);let y0=null;
  g.onkeydown=e=>{const d=e.key==="ArrowUp"?-1:e.key==="ArrowDown"?1:0;if(d){e.preventDefault();movePlace(c,d);draw();const t=list.children[MINE.indexOf(c)];if(t)t.firstChild.focus()}};
  g.onpointerdown=e=>{y0=e.clientY;try{g.setPointerCapture(e.pointerId)}catch(x){}r.classList.add("up")};g.onpointermove=e=>{if(y0==null)return;let dy=e.clientY-y0;const go=(t,d)=>{const was=r.offsetTop;if(d<0)list.insertBefore(r,t);else list.insertBefore(t,r);movePlace(c,d);y0+=r.offsetTop-was;dy=e.clientY-y0;try{g.setPointerCapture(e.pointerId)}catch(x){}};
   const a=r.previousElementSibling,z=r.nextElementSibling;if(a&&dy<-a.offsetHeight*.6)go(a,-1);else if(z&&dy>z.offsetHeight*.6)go(z,1);r.style.transform=`translateY(${dy}px)`};g.onpointerup=g.onpointercancel=()=>{y0=null;r.style.transform="";r.classList.remove("up")};return r};
 const say0=()=>{note.textContent=!PL?"讀取中…":"更新 "+hm(new Date(plAt))+"。"+(plEdit?"按住左邊的圖示拖著排順序":"點一張切換，往左滑可以刪除")};
 const draw=()=>{say0();edit.textContent=plEdit?"完成":"編輯";edit.classList.toggle("on",plEdit);list.replaceChildren(...MINE.map(plEdit?row:card))};
 const fetchAll=async()=>{if(PL&&Date.now()-plAt<9e5&&MINE.every(c=>PL.some(p=>p.c===c))){say0();return}note.textContent="讀取中…";const l=[...MINE];try{let d=await load(`https://api.open-meteo.com/v1/forecast?latitude=${l.map(c=>c.a).join()}&longitude=${l.map(c=>c.o).join()}&timezone=auto&forecast_days=1&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min`);if(!Array.isArray(d))d=[d];if(d.length!==l.length)throw 0;PL=l.map((c,k)=>({c,d:d[k]}));plAt=Date.now();say0();if(!plEdit)draw()}catch(e){note.textContent="連不上天氣資料"}};
 f.onsubmit=async e=>{e.preventDefault();const q=i.value.trim(),me=++no;if(!q){found.replaceChildren();return}i.blur();const row=x=>{const b=el("button","row"),t=MINE.some(c=>x.city?c===x.city:km(c.a,c.o,x.a,x.o)<2);b.append(el("span","big","＋ "+x.n),el("span","small",(x.r||"")+(t?"（已經在清單裡）":"")));b.onclick=async()=>{b.disabled=true;try{choose(await addPlace(x))}catch(e){b.disabled=false;b.lastChild.textContent="加不進去，檢查網路後再按一次"}};return b};
  const l0=near0(q);found.replaceChildren(el("p","small","搜尋中…"),...l0.map(row));found.scrollIntoView({block:"nearest"});const r=await findPlaces(q);if(me!==no)return;found.replaceChildren(el("p","small",r.l.length?"點一個加進清單"+(r.bad?"（連不上網路，只找台灣和內建城市）":""):r.bad?"連不上搜尋資料，檢查網路後再試":"找不到「"+q+"」，換個寫法或用英文試試"),...r.l.map(row));found.scrollIntoView({block:"start"})};
 i.oninput=()=>{if(!i.value.trim()){no++;found.replaceChildren()}};
 n.onclick=()=>{if(!navigator.geolocation){n.textContent="這個瀏覽器不能讀位置";return}n.textContent="讀取位置中…";navigator.geolocation.getCurrentPosition(async p=>{const a=p.coords.latitude,o=p.coords.longitude,l=[...CITIES.map(c=>({n:c.n,a:c.a,o:c.o,city:c})),...(window.TOWNS||[]).map(([,co,n,a,o])=>({n:n.length>2?n.replace(/[鄉鎮市區]$/,""):n,r:co+n,a,o,z:"Asia/Taipei"}))].sort((x,y)=>km(x.a,x.o,a,o)-km(y.a,y.o,a,o))[0];choose(await addPlace(l))},()=>{n.textContent="讀不到位置，檢查定位有沒有允許"},{timeout:15000,maximumAge:6e5})};
 edit.onclick=()=>{plEdit=!plEdit;draw()};x.onclick=shut;foot.append(edit,x);n.style.width="100%";draw();box.replaceChildren(head,note,list,f,found,n,foot);$("pop").hidden=false;box.scrollTop=0;fetchAll();if(ask)i.focus()}

// ---------- 自己加的地區：歷史用 Open-Meteo 推算（1940 年到現在），按了才下載，存在手機裡 ----------
function months(d){const T=d.time,V=[d.temperature_2m_max,d.temperature_2m_min,d.precipitation_sum],r=[],c=new Array(744).fill(null);for(let i=0;i<744;i++)if(i%2)c[i]=0;let m=null,until="";
 for(let i=0;i<T.length;i++){const[y,mo,da]=T[i].split("-").map(Number),hi=V[0][i],lo=V[1][i],w=V[2][i];if(hi==null&&lo==null&&w==null)continue;until=[y,mo,da];if(!m||m.y!==y||m.mo!==mo){m={y,mo,h:[],l:[],w:[]};r.push(m)}if(hi!=null)m.h.push([hi,da]);if(lo!=null){m.l.push([lo,da]);const k=dayIndex(mo,da),v=Math.round(lo*10);if(c[k]==null||v<c[k]){c[k]=v;c[k+1]=y}}if(w!=null)m.w.push([w,da])}
 const top=(l,s)=>l.length?l.reduce((a,b)=>(b[0]-a[0])*s>0?b:a):[null,0],avg=l=>l.length>=20?+(l.reduce((a,b)=>a+b[0],0)/l.length).toFixed(1):null,sum=l=>+l.reduce((a,b)=>a+b[0],0).toFixed(1),last=r[r.length-1];
 return{c,f:r[0].y,u:until,m:1,r:r.map(m=>{const h=top(m.h,1),l=top(m.l,-1),w=top(m.w,1);return[m.y,m.mo,h[0],h[1],l[0],l[1],avg(m.h),avg(m.l),m.w.length>=27||m===last?sum(m.w):null,w[0],w[1]]})}}
const pastBusy={};
function ownPast(c){const h=get("past_"+c.n,null);if(h&&h.a===c.a&&h.o===c.o)return h;return null}
async function loadPast(c){const old=ownPast(c);if(old&&Date.now()-old.t<30*864e5)return old;if(!pastBusy[c.n])pastBusy[c.n]=(async()=>{try{const d=await load(`https://archive-api.open-meteo.com/v1/archive?latitude=${c.a}&longitude=${c.o}&timezone=auto&start_date=1940-01-01&end_date=${new Date(Date.now()-864e5).toISOString().slice(0,10)}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum`,60000),h=months(d.daily);h.a=c.a;h.o=c.o;h.t=Date.now();put("past_"+c.n,h);c.c=h.c;c.f=h.f;c.m=1;return h}catch(e){if(old)return old;throw e}finally{delete pastBusy[c.n]}})();return pastBusy[c.n]}
