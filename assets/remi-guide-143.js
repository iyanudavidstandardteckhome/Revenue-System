/* Remi — Friendly Cartoon Guide, Batch 143: small Remi, appears after 45s, auto-disappears after 10s if untouched. MOOD_ENDPOINT is the same deployed Apps Script
   web app as Magnetic Review. If posting is not confirmed, the mood
   queues locally; confused/frustrated messages still hand off via
   WhatsApp and are never claimed as saved to the Sheet. */
(function(){"use strict";
if(window.__rsRemiGuide143Loaded)return;window.__rsRemiGuide143Loaded=true;
var MOOD_ENDPOINT="https://script.google.com/macros/s/AKfycbxBfC-yNQNoUhXUqoc3XVAyb3ifB5j3fXBbVqccvTcunyPavgJcq7nvoaK-7w9ItBT58g/exec";
var WA="2347040542213";
var MOODS=[
 ["😍","Loving it","cheer","Love hearing that! Want me to show you how your business can earn more?","#contact/audit-builder","Get my Free Revenue Audit"],
 ["🤩","Impressed","cheer","That made my day! Want me to show you how your business can earn more?","#contact/audit-builder","Get my Free Revenue Audit"],
 ["😎","Cool","cheer","Cool is our middle name. Want me to show you how your business can earn more?","#contact/audit-builder","Get my Free Revenue Audit"],
 ["🙂","Good","cheer","Good is a great start. Want me to show you how your business can earn more?","#contact/audit-builder","Get my Free Revenue Audit"],
 ["🤔","Curious","tilt","Curious is good! Want a quick tour?","#services","Tour the Services"],
 ["😕","Confused","tilt","Sorry about that! Tell me what's confusing and I'll point you to the right place.","",""],
 ["😴","Bored","yawn","Bored? I once fell asleep reading my own sitemap. Let me fix that — watch this instead.","#demos","See the Demo Library"],
 ["😤","Frustrated","tilt","I'm really sorry. Tell me what went wrong, or message Iyanu personally — he reads these himself.","",""],
 ["🤯","Mind blown","celebrate","Mind blown is my favourite review. See what else could grow your revenue:","#services","Explore Services"],
 ["💰","Ready to make more money","money","Now we're talking! Let's turn that energy into a plan.","#contact/audit-builder","Get my Free Revenue Audit"]
];
var side="right",root=null,startedAt=Date.now(),activeSeconds=45,chosen=null,autoTimer=null,interacted=false;
try{side=localStorage.getItem("rs_remi_side")==="left"?"right":"left";
 localStorage.setItem("rs_remi_side",side);}catch(e){}
if(window.__rsRemiTestSide)side=window.__rsRemiTestSide;
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function pageName(){return(location.hash.replace("#","").split("/")[0]||"home");}
function saveMood(message){
 var rec={type:"remi-mood",emoji:chosen?chosen[0]:"",label:chosen?chosen[1]:"",
  page:pageName(),seconds:activeSeconds,message:message||"",
  at:new Date().toISOString()};
 try{sessionStorage.setItem("rs_remi_mood",chosen?chosen[1]:"");}catch(e){}
 function queueMood(){
  try{var q=JSON.parse(localStorage.getItem("rs_mood_queue")||"[]");
   q.push(rec);localStorage.setItem("rs_mood_queue",JSON.stringify(q.slice(-50)));}catch(e){}
 }
 if(MOOD_ENDPOINT){
  try{
   var request=fetch(MOOD_ENDPOINT,{method:"POST",credentials:"omit",keepalive:true,
    headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(rec)});
   if(request&&request.then){
    request.then(function(res){
     if(!res||!res.ok)throw new Error("Mood endpoint did not confirm");
     return res.json();
    }).then(function(data){
     if(!data||data.ok!==true)queueMood();
    }).catch(function(){queueMood();});
   }
  }catch(e){queueMood();}
 }else queueMood();
 return rec;
}
var CSS=
".remi-wrap{position:fixed;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:940;display:flex;align-items:flex-end;gap:8px;width:min(420px,calc(100vw - 24px));max-width:min(420px,calc(100vw - 24px));font-family:inherit}"+
".remi-wrap.right{right:14px;flex-direction:row-reverse}.remi-wrap.left{left:14px}"+
".remi-img{width:64px;height:auto;flex:0 0 auto;filter:drop-shadow(0 10px 18px rgba(11,37,69,.35));animation:remiWalkIn 1.1s ease both,remiBob .55s ease-in-out 1.1s 3}"+
".remi-wrap.left .remi-img{--from:-140px}.remi-wrap.right .remi-img{--from:140px}"+
"@keyframes remiWalkIn{from{transform:translateX(var(--from)) rotate(-3deg);opacity:0}60%{opacity:1}to{transform:none;opacity:1}}"+
"@keyframes remiBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-7px) rotate(2deg)}}"+
".remi-img.wave{animation:remiWave .5s ease-in-out 4}"+
"@keyframes remiWave{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg) translateY(-4px)}}"+
".remi-img.tilt{transform:rotate(-4deg)}.remi-img.celebrate{animation:remiJump .45s ease 3}"+
"@keyframes remiJump{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px) rotate(3deg)}}"+
".remi-img.yawn{transform:rotate(3deg) scale(.98)}.remi-img.money{animation:remiJump .4s ease 4}"+
".remi-wrap.leaving .remi-img{animation:remiWalkOut .9s ease both}"+
"@keyframes remiWalkOut{to{transform:translateX(var(--from));opacity:0}}"+
".remi-card{flex:1 1 auto;box-sizing:border-box;background:#F8FAFC;color:#0B2545;border:2px solid #10B981;border-radius:16px;padding:12px 14px;box-shadow:0 18px 50px rgba(11,37,69,.35);animation:remiPop .45s ease .55s both;max-height:none;overflow:visible;min-width:0;overflow-wrap:normal;word-break:normal;hyphens:none}"+
"@keyframes remiPop{from{transform:translateY(14px) scale(.96);opacity:0}to{transform:none;opacity:1}}"+
".remi-card h2{font-size:16px;margin:0 34px 4px 0}.remi-sub{color:#3d526b;font-size:13px;margin:0 0 8px}"+
".remi-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.remi-card *{overflow-wrap:normal!important;word-break:normal!important;hyphens:none!important}"+
".remi-grid button{min-height:44px;border:1px solid #cbd5e1;background:#fff;border-radius:11px;font-size:13.5px;font-weight:650;color:#0B2545;cursor:pointer;text-align:left;padding:7px 9px;min-width:0;white-space:normal;overflow:visible;overflow-wrap:normal;word-break:normal;line-height:1.25}"+
".remi-grid button:hover,.remi-grid button:focus-visible{border-color:#10B981;background:#ecfdf5;outline:3px solid #6EE7B7}"+
".remi-x{float:right;min-width:44px;min-height:44px;border:1px solid #cbd5e1;background:#fff;border-radius:999px;font-weight:800;cursor:pointer;color:#0B2545}"+
".remi-hide{background:none;border:0;color:#3d526b;text-decoration:underline;cursor:pointer;min-height:44px;font-size:13px;padding:4px}"+
".remi-cta{display:inline-flex;align-items:center;min-height:48px;background:#10B981;color:#06281c;font-weight:800;border-radius:999px;padding:10px 18px;text-decoration:none;margin:8px 6px 4px 0}"+
".remi-cta.alt{background:#0B2545;color:#F8FAFC}"+
".remi-card textarea{width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:12px;padding:10px;font:inherit;min-height:76px}"+
".remi-privacy{font-size:12px;color:#3d526b;margin-top:8px}.remi-privacy a{color:#047857}"+
"@media(max-height:640px) and (min-width:641px){.remi-card{max-height:calc(100dvh - 32px);overflow-y:auto;overflow-x:hidden;scrollbar-gutter:stable;padding-right:30px}}@media(max-width:640px){.remi-wrap{left:10px!important;right:10px;bottom:calc(88px + env(safe-area-inset-bottom,0px));max-width:none;width:auto}.remi-img{width:40px}.remi-card{flex:1;min-width:0;padding:12px;padding-right:24px;max-height:52vh;max-height:52dvh;overflow-y:auto;overflow-x:hidden;scrollbar-gutter:stable;border-radius:16px}.remi-card h2{font-size:15px}.remi-sub{font-size:13.5px;margin-bottom:8px}.remi-grid{grid-template-columns:1fr 1fr;gap:6px}.remi-grid button{min-height:44px;font-size:13px;padding:6px 7px}.remi-cta{min-height:46px;padding:9px 14px}.remi-card textarea{min-height:64px;font-size:16px}.remi-privacy{font-size:11.5px}}"+
"@media(prefers-reduced-motion:reduce){.remi-img,.remi-card,.remi-wrap.leaving .remi-img{animation:none!important}}";
function close(hide,auto){if(autoTimer){clearTimeout(autoTimer);autoTimer=null;}
 if(!root)return;
 try{sessionStorage.setItem("rs_remi_done131","1");
  if(hide){sessionStorage.setItem("rs_remi_hidden131","1");
   localStorage.setItem("rs_remi_hide_until131",String(Date.now()+7*24*60*60*1000));}}catch(e){}
 window.__rsGuideOpen=false;try{window.dispatchEvent(new CustomEvent("rs-remi-closed",{detail:{hide:!!hide,auto:!!auto}}))}catch(e){}
 var img=root.querySelector(".remi-img");
 if(img)img.className="remi-img wave";
 root.classList.add("leaving");
 var r=root;root=null;
 setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r);},950);
}
function reply(m){
 interacted=true;if(autoTimer){clearTimeout(autoTimer);autoTimer=null;}
 chosen=m;saveMood("");
 var img=root.querySelector(".remi-img");
 img.className="remi-img "+m[2];
 var body=root.querySelector(".remi-body");
 var needsText=(m[1]==="Confused"||m[1]==="Frustrated");
 var html='<p class="remi-sub" aria-live="polite"><strong>'+m[0]+" "+esc(m[1])+
  ".</strong> "+esc(m[3])+"</p>";
 if(m[1]==="Curious")
  html+='<a class="remi-cta" href="#services">Tour the Services</a>'+
        '<a class="remi-cta alt" href="#demos">Demo Library</a>';
 else if(m[4])
  html+='<a class="remi-cta" href="'+m[4]+'">'+esc(m[5])+"</a>";
 if(needsText){
  html+='<label>What happened?<textarea id="remiMsg" '+
   'placeholder="Tell us in your own words…"></textarea></label>'+
   '<a class="remi-cta" id="remiWa" target="_blank" rel="noopener" href="https://wa.me/'+WA+
   '?text='+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website. Remi asked how I feel and I'm "+m[1].toLowerCase()+": ")+
   '">Message Iyanu on WhatsApp</a>'+
   '<a class="remi-cta alt" href="#services">Show me Services</a>'+
   '<a class="remi-cta alt" href="#demos">Show me Demos</a>';
 }
 html+='<div><button type="button" class="remi-hide" id="remiBye">Thanks, bye Remi 👋</button></div>';
 body.innerHTML=html;
 var ta=body.querySelector("#remiMsg"),wa=body.querySelector("#remiWa");
 if(ta&&wa)ta.addEventListener("input",function(){
  wa.href="https://wa.me/"+WA+"?text="+encodeURIComponent(
   "Hi Iyanu, I found you through the Revenue System website. Remi asked how I feel and I'm "+
   m[1].toLowerCase()+": "+ta.value);});
 var bye=body.querySelector("#remiBye");
 if(bye)bye.addEventListener("click",function(){
  if(ta&&ta.value)saveMood(ta.value);close(false);});
 body.querySelectorAll("a.remi-cta").forEach(function(a){
  a.addEventListener("click",function(){
   if(ta&&ta.value)saveMood(ta.value);
   setTimeout(function(){close(false);},350);});});
 var first=body.querySelector("a,button,textarea");
 if(first)first.focus({preventScroll:true});
}
function open(seconds){
 if(root||window.__rsReviewOpen||document.querySelector('.remi-wrap'))return;
 if(pageName()==="videos")return; /* Batch 64: never block Video Library nav/play */
 activeSeconds=seconds||40;startedAt=Date.now();
 window.__rsGuideOpen=true;
 var style=document.createElement("style");style.textContent=CSS;
 document.head.appendChild(style);
 root=document.createElement("div");
 root.className="remi-wrap "+side;
 root.setAttribute("role","dialog");
 root.setAttribute("aria-label","Remi, your Revenue Guide, asks how you are feeling");
 root.innerHTML=
  '<img class="remi-img" src="assets/remi-guide.webp" alt="Remi, your friendly Revenue Guide, waving hello" width="320" height="661">'+
  '<div class="remi-card"><button type="button" class="remi-x" aria-label="Close Remi">✕</button>'+
  "<h2>Hi, I'm Remi 👋 How are you doing?</h2>"+
  '<div class="remi-body"><p class="remi-sub">How are you feeling so far? Tell me — no pressure, one tap is enough.</p>'+
  '<div class="remi-grid" role="group" aria-label="Choose your mood">'+
  MOODS.map(function(m,i){
   return '<button type="button" data-mood="'+i+'" aria-label="'+esc(m[1])+'">'+
    m[0]+" "+esc(m[1])+"</button>";}).join("")+
  "</div></div>"+
  '<button type="button" class="remi-hide" id="remiHide">Hide this</button>'+
  '<p class="remi-privacy">Your mood helps us improve pages. No personal details unless you write them. <a href="#privacy">Privacy</a></p>'+
  "</div>";
 document.body.appendChild(root);
 interacted=false;
 ["pointerdown","keydown","input","touchstart"].forEach(function(ev){
  root.addEventListener(ev,function(){interacted=true;
   if(autoTimer){clearTimeout(autoTimer);autoTimer=null;}},{passive:true});});
 autoTimer=setTimeout(function(){if(root&&!interacted)close(false,true);},10000); /* Batch143: disappear after 10s untouched */
 root.querySelector(".remi-x").addEventListener("click",function(){close(false);});
 root.querySelector("#remiHide").addEventListener("click",function(){close(true);});
 root.querySelectorAll("[data-mood]").forEach(function(b){
  b.addEventListener("click",function(){reply(MOODS[+b.dataset.mood]);});});
 document.addEventListener("keydown",function escKey(e){
  if(e.key==="Escape"&&root){close(false);
   document.removeEventListener("keydown",escKey);}});
 setTimeout(function(){var img=root&&root.querySelector(".remi-img");
  if(img)img.classList.add("wave");},550);
}
window.addEventListener("hashchange",function(){if(root&&pageName()==="videos")close(false);});
window.__rsOpenRemi=open;
window.__rsRemiMoods=MOODS;
})();
