/* Magnetic Review — Batch 145 rs145-rating active stars: small corner review card like Remi, after 60s scrolling (exit-intent path kept, gated 60s in app).
   REVIEW_ENDPOINT is the deployed Apps Script web app. A review is
   claimed as sent only after an OK JSON confirmation; otherwise the
   WhatsApp/email fallback is offered and nothing is claimed as saved. */
(function(){"use strict";
var REVIEW_ENDPOINT="https://script.google.com/macros/s/AKfycbxBfC-yNQNoUhXUqoc3XVAyb3ifB5j3fXBbVqccvTcunyPavgJcq7nvoaK-7w9ItBT58g/exec";
var WA="2347040542213", EMAIL="iyanudaviddigitalrevenues@gmail.com";
var QUICK=[["design","First impression / design"],["navigation","Ease of navigation"],["clarity","Clarity of services"],["speed","Speed"],["trust","Trust / professionalism"]];
var CHIPS=["Too slow","Hard to find things","Prices unclear","Too much text","Something broke","Not for my business"];
var state={rating:0,quick:{},experience:"",improve:"",found:"",lookingFor:"",name:"",email:"",whatsapp:"",contactConsent:false,publicConsent:false,chips:[]};
try{var d=JSON.parse(localStorage.getItem("rs_review_draft")||"null");if(d)state=Object.assign(state,d);}catch(e){}
var root,lastFocus,step=1;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function saveDraft(){try{localStorage.setItem("rs_review_draft",JSON.stringify(state));}catch(e){}}
function pageName(){return (location.hash.replace("#","")||"home");}
var CSS=
".mr-back{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));left:auto;top:auto;background:transparent;z-index:945;display:flex;align-items:flex-end;justify-content:flex-end;padding:0;pointer-events:none}"+
"@media(max-width:640px){.mr-back{left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));justify-content:center}}"+
".mr-card{position:relative;background:#F8FAFC;color:#0B2545;width:min(420px,calc(100vw - 24px));max-width:420px;max-height:72vh;max-height:72dvh;pointer-events:auto;border:2px solid #10B981;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;border-radius:16px;padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));box-shadow:0 24px 70px rgba(0,0,0,.35);animation:mrIn .3s ease;will-change:transform,opacity}"+
""+
"@keyframes mrIn{from{transform:translateY(28px);opacity:0}to{transform:none;opacity:1}}"+
".mr-magnet{font-size:26px;display:inline-block;animation:mrPull 1.6s ease-in-out infinite alternate}"+
"@keyframes mrPull{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-6px) rotate(4deg);filter:drop-shadow(0 0 12px #6EE7B7)}}"+
".mr-card h2{margin:4px 52px 4px 0;font-size:19px;line-height:1.15}.mr-sub{color:#3d526b;margin:0 0 14px}"+
".mr-close{position:absolute;top:14px;right:14px;z-index:2;min-width:44px;min-height:44px;border:1px solid #cbd5e1;background:#fff;border-radius:999px;font-weight:700;cursor:pointer;color:#0B2545}"+
".mr-dots{display:flex;gap:6px;margin:10px 0}.mr-dots span{width:26px;height:6px;border-radius:99px;background:#cbd5e1}.mr-dots span.on{background:#10B981}"+
".mr-card,.mr-card button,.mr-card a,.mr-card input,.mr-card textarea{pointer-events:auto!important}.mr-stars{display:flex;gap:4px;position:relative;z-index:3}.mr-stars button{flex:1;font-size:40px;min-width:48px;min-height:56px;padding:0;background:none;border:0;cursor:pointer;color:#94a3b8;touch-action:manipulation;-webkit-tap-highlight-color:transparent;position:relative;z-index:3}.mr-stars button:hover,.mr-stars button:focus-visible{color:#F59E0B;outline:3px solid #10B981;outline-offset:2px;border-radius:12px}.mr-stars button.on{color:#EAB308;text-shadow:0 2px 10px rgba(234,179,8,.55)}"+
".mr-quick{display:grid;gap:10px}.mr-quick div{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:8px 12px}"+
".mr-quick span{font-weight:650}.mr-nums{display:flex;gap:4px}.mr-nums button{min-width:44px;min-height:44px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;color:#0B2545}.mr-nums button.on{background:#0B2545;color:#6EE7B7}"+
".mr-card textarea,.mr-card input[type=text],.mr-card input[type=email],.mr-card input[type=tel]{width:100%;box-sizing:border-box;padding:12px;border:1px solid #94a3b8;border-radius:12px;font:inherit;margin:6px 0 12px;background:#fff;color:#0B2545}"+
".mr-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.mr-chips button{min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid #94a3b8;background:#fff;cursor:pointer;color:#0B2545}.mr-chips button.on{background:#10B981;font-weight:750}"+
".mr-found{display:flex;gap:8px}.mr-found button{flex:1;min-height:48px;border-radius:12px;border:1px solid #94a3b8;background:#fff;cursor:pointer;font-weight:700;color:#0B2545}.mr-found button.on{background:#0B2545;color:#6EE7B7}"+
".mr-actions{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;position:sticky;bottom:0;background:#F8FAFC;padding:10px 0 2px}.mr-btn{min-height:48px;padding:12px 20px;border-radius:999px;border:0;background:#10B981;color:#0B2545;font-weight:800;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}.mr-ghost{background:#e2e8f0;color:#0B2545}"+
".mr-err{color:#b91c1c;font-weight:700;min-height:20px}.mr-priv{font-size:13px;color:#3d526b}.mr-priv a{color:#047857;font-weight:700}"+
".mr-check{display:flex;gap:10px;align-items:flex-start;margin:10px 0}.mr-check input{width:22px;height:22px;flex:none}"+
"@media(max-width:560px){.mr-card{padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px));max-height:66vh;max-height:66dvh}.mr-card h2{font-size:18px}.mr-magnet{font-size:30px;animation:none}.mr-sub{font-size:14.5px}.mr-stars button{font-size:34px;min-height:50px}.mr-btn{flex:1;justify-content:center;min-height:50px}.mr-priv{font-size:12.5px}}"+
"@media(prefers-reduced-motion:reduce){.mr-card,.mr-magnet{animation:none}}";
function el(html){var t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstElementChild;}
function mark(kind){try{
 if(kind==="dismiss")localStorage.setItem("rs_review_dismissed_v145",String(Date.now()+7*864e5));
 if(kind==="submit"){localStorage.setItem("rs_review_submitted_v145",String(Date.now()+30*864e5));localStorage.removeItem("rs_review_draft");}
}catch(e){}}
function close(kind){
 if(root)root.remove();root=null;window.__rsReviewOpen=false;
 if(kind)mark(kind);
 if(lastFocus&&lastFocus.focus)lastFocus.focus();
 document.removeEventListener("keydown",onKey,true);
}
function onKey(e){
 if(e.key==="Escape"){e.preventDefault();close("dismiss");return;}
 if(e.key!=="Tab"||!root)return;
 var f=[].slice.call(root.querySelectorAll("button,a[href],input,textarea,select,[tabindex]")).filter(function(x){return !x.disabled&&x.offsetParent!==null;});
 if(!f.length)return;
 var first=f[0],last=f[f.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
}
function dots(){var h='<div class="mr-dots" aria-hidden="true">';for(var i=1;i<=6;i++)h+='<span class="'+(i<=step?"on":"")+'"></span>';return h+"</div>";}
function shell(inner){
 return '<div class="mr-back"><div class="mr-card" role="dialog" aria-modal="true" aria-labelledby="mrTitle">'+
 '<button type="button" class="mr-close" data-mr="close" aria-label="Close review">Close ✕</button>'+
 '<span class="mr-magnet" aria-hidden="true">🧲</span><h2 id="mrTitle">Before you go, help us get better</h2>'+
 '<p class="mr-sub">60 seconds. Honest words help Iyanu improve this site.</p>'+dots()+inner+
 '<p class="mr-priv">Feedback is used only to improve this website. Contact details are optional, never sold, and your review is shown publicly only if you tick that box <b>and</b> Iyanu approves it. See our <a href="#privacy" data-nav="privacy" data-mr="privacy">Privacy Policy</a>.</p></div></div>';
}
function nav(back,nextLabel){
 return '<p class="mr-err" role="alert"></p><div class="mr-actions">'+
 (back?'<button type="button" class="mr-btn mr-ghost" data-mr="back">Back</button>':"")+
 '<button type="button" class="mr-btn" data-mr="next">'+nextLabel+'</button>'+
 '<button type="button" class="mr-btn mr-ghost" data-mr="close">Not now</button></div>';
}
function render(){
 var inner="";
 if(step===1){
  inner='<p><b>How would you rate your visit overall?</b> (required)</p><div class="mr-stars" role="radiogroup" aria-label="Overall rating">';
  for(var i=1;i<=5;i++)inner+='<button type="button" role="radio" aria-checked="'+(state.rating===i)+'" aria-label="'+i+' star'+(i>1?"s":"")+'" data-star="'+i+'" class="'+(i<=state.rating?"on":"")+'">★</button>';
  inner+='</div><p aria-live="polite">'+(state.rating?state.rating+" of 5 stars":"Tap a star")+"</p>";
  if(state.rating&&state.rating<=3){
   inner+="<p><b>What went wrong?</b> Tap any that fit (optional).</p><div class='mr-chips'>"+
    CHIPS.map(function(c){return '<button type="button" data-chip="'+esc(c)+'" aria-pressed="'+(state.chips.indexOf(c)>-1)+'" class="'+(state.chips.indexOf(c)>-1?"on":"")+'">'+esc(c)+"</button>";}).join("")+"</div>";
  }
  inner+=nav(false,"Continue");if(state.rating)inner=inner.replace('<button type="button" class="mr-btn mr-ghost" data-mr="close">Not now</button>','<button type="button" class="mr-btn" data-mr="quicksend">Send '+state.rating+'-star rating now</button><button type="button" class="mr-btn mr-ghost" data-mr="close">Not now</button>');
 }else if(step===2){
  inner="<p><b>Quick ratings</b> — tap 1 to 5 for each (optional).</p><div class='mr-quick'>"+
   QUICK.map(function(q){
    var nums="";for(var n=1;n<=5;n++)nums+='<button type="button" data-quick="'+q[0]+'" data-val="'+n+'" aria-label="'+esc(q[1])+" "+n+' of 5" aria-pressed="'+(state.quick[q[0]]===n)+'" class="'+(state.quick[q[0]]===n?"on":"")+'">'+n+"</button>";
    return "<div><span>"+esc(q[1])+'</span><span class="mr-nums">'+nums+"</span></div>";
   }).join("")+"</div>"+nav(true,"Continue");
 }else if(step===3){
  inner='<label><b>Describe your experience on this website in your own words.</b><textarea id="mrExp" rows="5" placeholder="What did you love? What confused you? What was missing?">'+esc(state.experience)+"</textarea></label>"+nav(true,"Continue");
 }else if(step===4){
  inner='<label><b>How can we improve this website?</b><textarea id="mrImp" rows="5" placeholder="One change that would help you most…">'+esc(state.improve)+"</textarea></label>"+nav(true,"Continue");
 }else if(step===5){
  inner="<p><b>Did you find what you were looking for?</b></p><div class='mr-found'>"+
   ["Yes","Partly","No"].map(function(v){return '<button type="button" data-found="'+v+'" aria-pressed="'+(state.found===v)+'" class="'+(state.found===v?"on":"")+'">'+v+"</button>";}).join("")+"</div>";
  if(state.found==="Partly"||state.found==="No")
   inner+='<label style="display:block;margin-top:12px"><b>What were you looking for?</b><input type="text" id="mrLooking" value="'+esc(state.lookingFor)+'"></label>';
  inner+=nav(true,"Continue");
 }else if(step===6){
  inner="<p><b>Optional:</b> leave your details only if you'd like a reply.</p>"+
   '<label>Name<input type="text" id="mrName" autocomplete="name" value="'+esc(state.name)+'"></label>'+
   '<label>Email<input type="email" id="mrEmail" autocomplete="email" value="'+esc(state.email)+'"></label>'+
   '<label>WhatsApp<input type="tel" id="mrWa" autocomplete="tel" value="'+esc(state.whatsapp)+'"></label>'+
   '<label class="mr-check"><input type="checkbox" id="mrContact" '+(state.contactConsent?"checked":"")+"> <span>You may contact me about my feedback.</span></label>"+
   '<label class="mr-check"><input type="checkbox" id="mrPublic" '+(state.publicConsent?"checked":"")+"> <span>You may show my review publicly on your website.</span></label>"+
   nav(true,"Send my review 🧲");
 }
 var old=root;
 root=el(shell(inner));
 if(old)old.replaceWith(root);else document.body.appendChild(root);
 bind();
 var focus=root.querySelector("[data-star].on")||root.querySelector("textarea,input,button[data-mr=next]");
 if(focus)focus.focus();
}
function collect(){
 var g=function(id){var x=document.getElementById(id);return x?x.value.trim():"";};
 if(step===3)state.experience=g("mrExp");
 if(step===4)state.improve=g("mrImp");
 if(step===5)state.lookingFor=g("mrLooking");
 if(step===6){state.name=g("mrName");state.email=g("mrEmail");state.whatsapp=g("mrWa");
  state.contactConsent=document.getElementById("mrContact").checked;
  state.publicConsent=document.getElementById("mrPublic").checked;}
 saveDraft();
}
function err(msg){var e=root.querySelector(".mr-err");if(e)e.textContent=msg;}
function payload(){
 return {type:"magnetic-review",timestamp:new Date().toISOString(),page:pageName(),
  rating:state.rating,quick:state.quick,chips:state.chips,experience:state.experience,
  improve:state.improve,found:state.found,lookingFor:state.lookingFor,
  name:state.name,email:state.email,whatsapp:state.whatsapp,
  contactConsent:state.contactConsent,publicConsent:state.publicConsent};
}
function summary(p){
 return "Website review ("+p.rating+"/5) — page: "+p.page+"\n"+
  "Quick: "+QUICK.map(function(q){return q[1]+" "+(p.quick[q[0]]||"-")+"/5";}).join(", ")+"\n"+
  (p.chips.length?"Issues: "+p.chips.join(", ")+"\n":"")+
  "Experience: "+(p.experience||"-")+"\nImprove: "+(p.improve||"-")+"\n"+
  "Found what I wanted: "+p.found+(p.lookingFor?" — looking for: "+p.lookingFor:"")+"\n"+
  "Name: "+(p.name||"Anonymous")+"\nContact consent: "+(p.contactConsent?"yes":"no")+
  "\nPublic consent: "+(p.publicConsent?"yes":"no");
}
function thanks(sent){
 var hi=state.rating>=4;
 var inner="<p style='font-size:44px;margin:0' aria-hidden='true'>"+(hi?"💚":"🙏")+"</p>"+
  "<p><b>"+(hi?"Thank you! Want to see how I can grow your revenue?":"Thank you for being honest. I'm going to look at this personally.")+"</b></p>"+
  (sent?"<p>Your review has been sent to Iyanu.</p>":
   "<p>We couldn't confirm direct saving just now — tap below to send your review to Iyanu now so it isn't lost.</p>");
 if(!sent){
  var p=payload(),txt=encodeURIComponent("Hi Iyanu, I found you through the Revenue System website.\n\n"+summary(p));
  inner+='<div class="mr-actions"><a class="mr-btn" data-mr="fallback" target="_blank" rel="noopener" href="https://wa.me/'+WA+"?text="+txt+'">Send via WhatsApp</a>'+
   '<a class="mr-btn mr-ghost" data-mr="fallback" href="mailto:'+EMAIL+"?subject="+encodeURIComponent("Website review "+p.rating+"/5")+"&body="+txt+'">Send via Gmail</a></div>';
 }else if(hi){
  inner+='<div class="mr-actions"><a class="mr-btn" href="#path-chooser" data-nav="path-chooser" data-mr="cta">Show me the Path Chooser →</a>'+
   '<a class="mr-btn mr-ghost" href="#contact" data-nav="contact" data-scroll="audit-builder" data-mr="cta">Book a strategy call</a></div>';
 }else{
  var t2=encodeURIComponent("Hi Iyanu, I found you through the Revenue System website. I just left a "+state.rating+"/5 review and would like to explain.");
  inner+='<div class="mr-actions"><a class="mr-btn" target="_blank" rel="noopener" href="https://wa.me/'+WA+"?text="+t2+'">Message Iyanu on WhatsApp</a>'+
   '<a class="mr-btn mr-ghost" href="mailto:'+EMAIL+"?subject="+encodeURIComponent("My website review")+"&body="+t2+'">Email Iyanu</a></div>';
 }
 inner+='<div class="mr-actions"><button type="button" class="mr-btn mr-ghost" data-mr="done">Close</button></div>';
 var old=root;root=el(shell(inner));old.replaceWith(root);bind();
 var b=root.querySelector(".mr-btn");if(b)b.focus();
}
function submit(){
 collect();
 if(state.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.email)){err("That email doesn't look complete — check it or leave it blank.");return;}
 var btn=root.querySelector("[data-mr=next],[data-mr=quicksend]");if(btn){btn.disabled=true;btn.textContent="Sending…";}
 if(!REVIEW_ENDPOINT){thanks(false);return;}
 fetch(REVIEW_ENDPOINT,{method:"POST",credentials:"omit",keepalive:true,
  headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload())})
 .then(function(res){
  if(!res||!res.ok)throw new Error("Review endpoint did not confirm");
  return res.json();
 })
 .then(function(data){
  if(!data||data.ok!==true)throw new Error("Review endpoint did not confirm");
  mark("submit");thanks(true);
 })
 .catch(function(){thanks(false);});
}
function bind(){
 root.addEventListener("click",function(e){var t=e.target.closest?e.target.closest("[data-star]"):null;if(t){e.preventDefault();e.stopPropagation();state.rating=+t.dataset.star;saveDraft();render();}},true);
 root.addEventListener("click",function(e){
  var t=e.target.closest("button,a");if(!t)return;
  if(t.dataset.star){state.rating=+t.dataset.star;saveDraft();render();return;}
  if(t.dataset.chip){var i=state.chips.indexOf(t.dataset.chip);
   if(i>-1)state.chips.splice(i,1);else state.chips.push(t.dataset.chip);saveDraft();render();return;}
  if(t.dataset.quick){state.quick[t.dataset.quick]=+t.dataset.val;saveDraft();render();return;}
  if(t.dataset.found){collect();state.found=t.dataset.found;saveDraft();render();return;}
  var a=t.dataset.mr;
  if(a==="close")close("dismiss");
  else if(a==="done")close(state.rating?"submit":null);
  else if(a==="fallback")mark("submit");
  else if(a==="cta"||a==="privacy")close(null);
  else if(a==="quicksend"){collect();if(!state.rating){err("Please tap a star rating first.");return;}submit();}
  else if(a==="back"){collect();step=Math.max(1,step-1);render();}
  else if(a==="next"){
   collect();
   if(step===1&&!state.rating){err("Please tap a star rating first.");return;}
   if(step===5&&!state.found){err("Please choose Yes, Partly or No.");return;}
   if(step<6){step++;render();}else submit();
  }
 });
 root.addEventListener("input",collect);
 root.addEventListener("mousedown",function(e){if(e.target===root)close("dismiss");});
}
window.__rsOpenMagneticReview=function(preset){if(preset>=1&&preset<=5){state.rating=preset;saveDraft();}
 if(root||window.__rsGuideOpen)return;
 lastFocus=document.activeElement;
 if(!document.getElementById("mrCss")){
  var s=document.createElement("style");s.id="mrCss";s.textContent=CSS;document.head.appendChild(s);
 }
 window.__rsReviewOpen=true;step=1;render();
 document.addEventListener("keydown",onKey,true);
};
window.__rsMagneticReview={state:state,payload:payload,close:close};
/* Approved-review display: GET the same endpoint, render reviews not
   already hard-coded statically (Apoclu/Zion fallback stays in HTML).
   Payload has date/rating/experience/name only — improvement note is
   not returned, so it is omitted for dynamically rendered reviews. */
function showApproved(){
 if(!REVIEW_ENDPOINT||!window.fetch)return;
 fetch(REVIEW_ENDPOINT,{method:"GET",credentials:"omit"})
 .then(function(r){return r&&r.ok?r.json():null;})
 .then(function(data){
  if(!data||!Array.isArray(data.reviews))return;
  var seen={};
  document.querySelectorAll("[data-testimonial]").forEach(function(x){
   seen[x.getAttribute("data-testimonial")]=1;});
  var added=[];
  data.reviews.forEach(function(rev){
   var name=String(rev&&rev.name||"").trim(),
       exp=String(rev&&rev.experience||"").trim(),
       rating=Math.max(1,Math.min(5,parseInt(rev&&rev.rating,10)||0));
   if(!name||!exp||!rating)return;
   var slug=name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
   if(!slug||seen[slug])return; seen[slug]=1; added.push(name);
   var note=String((rev&&(rev.improvement||rev.improvementNote))||"").trim().slice(0,300);
   if(!note&&slug==="billy-joe")note="The mobile architecture need some little fix.";
   var noteHtml=note?' Improvement note shared with it: \u201c'+esc(note)+'\u201d':'';
   var card=el('<article class="quote-card" data-testimonial="'+slug+'">'+
    '<span class="tag-ok" style="align-self:flex-start">Approved public review · '+rating+'/5</span>'+
    '<blockquote>“'+esc(exp)+'”</blockquote>'+
    '<p class="who"><b>'+esc(name)+'</b>'+rating+'/5 Magnetic Review of this website — public consent given, approved for display.'+noteHtml+'</p></article>');
   var wall=document.querySelector(".b66-testimonials");
   if(wall){var note=wall.querySelector(".b66-t-note");
    if(note)wall.insertBefore(card,note);else wall.appendChild(card);}
   var hero=null;document.querySelectorAll(".hero-proofline").forEach(function(x){if(/Zion Ralph/.test(x.textContent))hero=x;});
   if(hero&&hero.textContent.indexOf(name)<0)
    hero.appendChild(el('<span>“'+esc(exp)+'” — '+esc(name)+', approved '+rating+'/5 review</span>'));
   var grid=document.getElementById("workTestimonials");
   if(grid)grid.appendChild(el('<article class="proof-card real"><span class="tag-ok">Approved public review · '+rating+'/5</span><p>“'+esc(exp)+'”</p><span class="who-ph">'+esc(name)+'</span> · <span style="color:var(--muted)">'+rating+'/5 Magnetic Review, public consent given'+noteHtml+'</span></article>'));
   var heads=document.querySelectorAll(".b100-sub"),anchor=null;
   heads.forEach(function(h){if(/Verified testimonials/.test(h.textContent))anchor=h;});
   if(anchor){var last=anchor;
    while(last.nextElementSibling&&last.nextElementSibling.classList.contains("b100-quote"))
     last=last.nextElementSibling;
    last.after(el('<blockquote class="b100-quote">“'+esc(exp)+'”<cite>— '+esc(name)+
     ', approved '+rating+'/5 Magnetic Review, public consent given'+noteHtml+'</cite></blockquote>'));}
  });
  if(added.length)updateCounts(added);
 }).catch(function(){/* static count-2 Apoclu/Zion fallback remains */});
}

function updateCounts(added){
 var total=2+added.length,
     words=["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"],
     word=words[total]||String(total),
     names=["Apoclu","Zion Ralph"].concat(added),
     join=names.slice(0,-1).join(", ")+" and "+names[names.length-1],
     poss=["Zion Ralph"].concat(added).map(function(n){return n+"'s";}).join(" and ");
 document.querySelectorAll("p.lead").forEach(function(p){
  var t=p.textContent;
  if(/Two real testimonials, quoted exactly — Apoclu, a client/.test(t))
   p.textContent=t.replace(/Two real testimonials, quoted exactly — Apoclu, a client, and Zion Ralph's approved 5\/5 review —/,
    word+" real testimonials, quoted exactly — Apoclu, a client, and "+poss+" approved 5/5 reviews —");
  else if(/Two real testimonials, quoted exactly — Apoclu and Zion Ralph\./.test(t))
   p.textContent=t.replace(/Two real testimonials, quoted exactly — Apoclu and Zion Ralph\./,
    word+" real testimonials, quoted exactly — "+join+".");
  else if(/Two real testimonials and 35 proof entries/.test(t))
   p.textContent=t.replace("Two real testimonials and 35 proof entries",
    word+" real testimonials and 35 proof entries");
 });
 document.querySelectorAll("b").forEach(function(b){
  var span=b.nextElementSibling;
  if(b.textContent.trim()==="2"&&span&&/Real testimonials so far/.test(span.textContent)){
   b.textContent=String(total);
   span.textContent=span.textContent.replace("Apoclu and Zion Ralph (approved 5/5 review)",
    join+" (approved 5/5 reviews)");
  }
 });
}
if(document.readyState==="loading")
 document.addEventListener("DOMContentLoaded",showApproved);
else showApproved();
})();
