// 用手機裡的金鑰直接問 Claude。金鑰由使用者自己貼，只存在這支手機的瀏覽器，只會送到 api.anthropic.com
"use strict";
const aiKey=()=>{const k=get("aikey","");return typeof k==="string"?k:""};
// 回傳 AI 照 keys 寫好的幾段字（有圖片時給 content，要清單時給 schema）；失敗就丟出可以直接顯示的中文說明
async function claude(o,keys,ms){
 const cut=new AbortController(),t=setTimeout(()=>cut.abort(),ms),props={};for(const k of keys)props[k]={type:"string"};let r,j=null;
 const fast=o.model.includes("haiku"),body={model:o.model,max_tokens:o.max,system:o.system,messages:[{role:"user",content:o.content||o.text}],output_config:{effort:o.effort,format:{type:"json_schema",schema:o.schema||{type:"object",properties:props,required:keys,additionalProperties:false}}}},head={"content-type":"application/json","x-api-key":aiKey(),"anthropic-version":"2026-10-21","anthropic-dangerous-direct-browser-access":"true"};
 if(fast)body.thinking={type:"disabled"};else{body.fallbacks="default";head["anthropic-beta"]="server-side-fallback-2026-07-01"}
 try{r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",signal:cut.signal,credentials:"omit",cache:"no-store",headers:head,body:JSON.stringify(body)});j=await r.json()}
 catch(e){throw Error(cut.signal.aborted?"等太久沒有回應，請再試一次":r?"AI 的回答讀不出來，請再試一次":"連不上 Claude，檢查網路後再試一次")}finally{clearTimeout(t)}
 if(!r.ok){const m=String(j&&j.error&&j.error.message||"");throw Error(r.status===401?"金鑰不對或已經停用，請重新貼一次":m.includes("credit balance")?"Claude 帳戶沒有餘額，要到 Console 的 Billing 儲值":r.status===429?"太頻繁或已達用量上限，等一下再試":r.status>=500?"Claude 現在很忙，等一下再試":"AI 沒有回答（"+r.status+"）："+m.slice(0,160))}
 if(j.stop_reason!=="end_turn")throw Error(j.stop_reason==="refusal"?"AI 拒絕回答這段內容":"這次沒有寫完，請再試一次");
 try{const d=JSON.parse(j.content.filter(c=>c.type==="text").map(c=>c.text).join(""));for(const k of keys)d[k]=String(d[k]||"").trim();return d}catch(e){throw Error("AI 的回答讀不出來，請再試一次")}
}
// 貼金鑰的畫面；done 在存好或刪掉之後叫
function keyForm(done){
 const i=el("input"),n=el("p","small"),two=el("div","two"),ok=el("button","","存起來"),no=el("button","","刪除金鑰");i.type="password";i.autocomplete="off";i.placeholder=aiKey()?"已經有金鑰，貼新的會換掉":"sk-ant-…";i.setAttribute("aria-label","Claude API 金鑰");i.setAttribute("autocapitalize","off");i.spellcheck=false;no.disabled=!aiKey();
 ok.onclick=()=>{const s=i.value.replace(/\s+/g,"");if(!/^sk-ant-[\w-]{20,}$/.test(s)){n.textContent="這不像 Claude 的金鑰，應該是 sk-ant- 開頭的一長串";n.className="small bad";return}put("aikey",s);i.value="";if(aiKey()!==s){n.textContent="這個瀏覽器不能存東西（可能是私密瀏覽），金鑰沒有存起來";n.className="small bad";return}done(true)};
 no.onclick=()=>{try{localStorage.removeItem("lw_aikey")}catch(e){}done(false)};two.append(ok,no);
 const cam=el("button","","用鏡頭掃電腦的 QR 碼");cam.onclick=()=>$("box").replaceChildren(...scanForm(s=>{put("aikey",s);if(aiKey()===s){done(true);return}const f=keyForm(done);f[3].textContent="這個瀏覽器不能存東西（可能是私密瀏覽），金鑰沒有存起來";f[3].className="small bad";$("box").replaceChildren(...f)},()=>$("box").replaceChildren(...keyForm(done))));
 return[cam,el("p","","電腦：設定 → 手機 →「手機金鑰」，會顯示 QR 碼。或是在這裡貼上你自己的 Claude API 金鑰。"),i,n,two,el("p","small","金鑰只存在這支手機的這個瀏覽器裡，只會送到 Claude 的伺服器（api.anthropic.com），不會放到網站上。拿到你手機的人用得到它，所以建議到 Claude Console 另外開一把手機專用的金鑰並設定花費上限，手機掉了就把那一把停用。")]}
