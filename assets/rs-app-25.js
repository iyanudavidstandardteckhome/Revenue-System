/* Slim hosting: repeated media references hydrate from the first occurrence, so each file ships once in a single-file export. */
(function(){var cache={};
window.RS_ASSET=function(k){if(!k)return '';if(cache[k])return cache[k];var el=document.querySelector('[data-asset-key="'+k+'"]');if(!el)return '';var v=el.getAttribute('src')||el.getAttribute('data-media-src')||el.getAttribute('data-src')||el.getAttribute('data-data-src')||el.getAttribute('href')||el.getAttribute('poster')||el.getAttribute('content')||'';if(v)cache[k]=v;return v;};
function hydrateEl(el){if(el.hasAttribute('data-dup')&&!el.getAttribute('src')){var s=RS_ASSET(el.getAttribute('data-dup'));if(s)el.src=s;}
if(el.hasAttribute('data-dup-href')&&!el.getAttribute('href')){var href=RS_ASSET(el.getAttribute('data-dup-href'));if(href)el.href=href;}
if(el.hasAttribute('data-dup-poster')&&!el.getAttribute('poster')){var p=RS_ASSET(el.getAttribute('data-dup-poster'));if(p)el.poster=p;}}
function hydrate(root){if(root.nodeType===1&&(root.hasAttribute('data-dup')||root.hasAttribute('data-dup-href')||root.hasAttribute('data-dup-poster')))hydrateEl(root);
if(root.querySelectorAll)root.querySelectorAll('[data-dup],[data-dup-href],[data-dup-poster]').forEach(hydrateEl);}
function loadVideo(v){var s=v.querySelector('source[data-dup-src],source[data-src],source[data-media-src],source[data-data-src]');if(s&&!s.getAttribute('src')){var u=s.getAttribute('data-media-src')||s.getAttribute('data-src')||s.getAttribute('data-data-src')||RS_ASSET(s.getAttribute('data-dup-src'));if(u){s.src=u;v.load();}}}
function init(){hydrate(document);
/* Videos load only when pressed: no autoplay, no scroll-triggered loading. Capture phase sets the source, then the native controls handle play/pause. */
function pressLoad(e){var v=e.target&&e.target.closest?e.target.closest('video'):null;if(v)loadVideo(v);}
document.addEventListener('pointerdown',pressLoad,true);
document.addEventListener('click',pressLoad,true);
document.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter'||e.key==='k'||e.key==='K')pressLoad(e);},true);
if('MutationObserver' in window){new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)hydrate(n);});});}).observe(document.body,{childList:true,subtree:true});}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();

;

/* Open site: no entry wall for anyone — fresh visitor, returning visitor,
   deep link. The welcome/audit dialog stays hidden
   until a visitor deliberately opens it from a CTA. */
(function(){
 var entered=false;
 try{
  var savedProfile=JSON.parse(window.localStorage.getItem("rs_entered_v1")||"null");
  if(savedProfile&&(/^(test)(\b|\s|[-—])/i.test(String(savedProfile.name||"").trim())||
     /^(test)(\b|\s|[-—])/i.test(String(savedProfile.biz||"").trim())||
     /^(test|qa|demo)[._+-]/i.test(String(savedProfile.email||"").trim())||
     /@(example\.|test\.|invalid)/i.test(String(savedProfile.email||"")))){
   window.localStorage.removeItem("rs_entered_v1");savedProfile=null;
  }
  entered=!!savedProfile;
 }catch(e){}
 window.__rsEntered=entered;window.__rsLookAround=true;
 var gate=document.getElementById("welcomeDialog");
 if(gate)gate.hidden=true;
 document.body.classList.remove("gate-open");
})();

;

/* ============================================================
   DEMO LIBRARY DATA — add future batches by appending objects
   to DEMOS. Every demo
   is a labelled DEMO, never client work. Prices: minimum $250,
   "Starting from $X", members save 30%.
   ============================================================ */
var DEMO_HONESTY = "This is a demo of what's possible. I can build something even better and fully customized for your business, to help you earn more from your current customers and your future ones, without you doing more work.";
/* Batch 62: light DEMOS index — heavy detail (solution/includes/
   impact/sample/calc/mock data) lazy-loads from
   assets/rs-demos-66.js and merges by slug (see ensureDemoData).
   Add a future demo here AND its detail entry in
   rs-demos-66.src.js, then re-minify both. */
var DEMOS = [
{"n": 1, "slug": "booking-website-local-service", "title": "Booking Website for a Local Service Business", "biz": "Local service businesses — trades, clinics, salons, repair shops", "industries": ["Local services", "Clinics & health", "Salons & beauty"], "size": "Starter", "goal": "Get more customers", "service": "Website", "trend": "Mobile-first booking", "price": 500, "delivery": "5–7 days", "isNew": false, "match": ["website doesn't convert", "slow or outdated website", "not enough leads"], "matchInd": ["clinic", "salon", "trade", "repair", "local", "physio", "dental", "barber", "plumb", "electric", "clean"], "visual": "booking", "problem": "This business loses money because interested visitors land on a slow, confusing website, can't see prices or availability, and leave to book with a competitor instead of calling."},
{"n": 2, "slug": "one-page-sales-page", "title": "One-Page Sales Page for a Single Offer", "biz": "Coaches, creators, consultants and product sellers with one flagship offer", "industries": ["Coaches & creators", "E-commerce", "Professional services"], "size": "Starter", "goal": "Increase order value", "service": "Landing page", "trend": "One offer, one page", "price": 350, "delivery": "3–5 days", "isNew": false, "match": ["website doesn't convert", "not enough leads"], "matchInd": ["coach", "course", "creator", "consult", "product", "fitness"], "visual": "salespage", "problem": "This business loses money because its best offer is buried inside a general website — visitors can't tell what it is, who it's for, or why they should buy now, so they click away."},
{"n": 3, "slug": "lead-magnet-welcome-sequence", "title": "Lead Magnet + Welcome Email Sequence", "biz": "Any business that wants enquiries even when visitors aren't ready to buy", "industries": ["All-industry demos", "Coaches & creators", "Professional services"], "size": "Starter", "goal": "Get more customers", "service": "Email marketing", "trend": "First-party data", "price": 450, "delivery": "4–6 days", "isNew": false, "match": ["not enough leads", "no email marketing", "customers buy once"], "matchInd": ["coach", "consult", "agency", "clinic", "store", "shop"], "visual": "emails", "problem": "This business loses money because most visitors leave without buying and without leaving any way to contact them again — every visit that doesn't convert is gone forever."},
{"n": 4, "slug": "whatsapp-email-follow-up", "title": "WhatsApp + Email Follow-Up for Every Inquiry", "biz": "Businesses that get enquiries by form, DM, WhatsApp or phone", "industries": ["Local services", "Clinics & health", "Professional services"], "size": "Starter", "goal": "Save time", "service": "Automation", "trend": "Speed-to-lead under 5 minutes", "price": 400, "delivery": "3–5 days", "isNew": false, "match": ["missed follow-ups", "not enough leads", "customers buy once"], "matchInd": ["clinic", "trade", "salon", "agency", "law", "dental", "physio"], "visual": "workflow", "problem": "This business loses money because enquiries wait hours for a reply — by the time someone responds, the customer has already booked with whoever answered first."},
{"n": 5, "slug": "google-business-local-seo", "title": "Google Business Profile + Local SEO Cleanup", "biz": "Local businesses that depend on 'near me' searches and maps", "industries": ["Local services", "Restaurants & hospitality", "Salons & beauty"], "size": "Starter", "goal": "Get more customers", "service": "SEO, GEO & local search", "trend": "AI search visibility 2027", "price": 350, "delivery": "3–4 days", "isNew": false, "match": ["not enough leads", "website doesn't convert"], "matchInd": ["restaurant", "salon", "barber", "cafe", "clinic", "local", "garage", "shop"], "visual": "gbp", "problem": "This business loses money because when nearby customers search Google or ask an AI assistant, competitors with complete profiles, fresh photos and recent reviews show up first."},
{"n": 6, "slug": "social-content-calendar-automation", "title": "Social Media Content Calendar with Automated Posting", "biz": "Businesses that know they should post consistently but never find the time", "industries": ["All-industry demos", "Restaurants & hospitality", "Coaches & creators"], "size": "Starter", "goal": "Save time", "service": "Social media", "trend": "Short-form video + consistency", "price": 450, "delivery": "4–6 days", "isNew": false, "match": ["need content", "not enough leads"], "matchInd": ["restaurant", "salon", "coach", "creator", "cafe", "fitness", "shop"], "visual": "calendar", "problem": "This business loses money because its social pages go quiet for weeks — followers forget it exists, and every quiet week hands attention (and customers) to competitors who post."},
{"n": 7, "slug": "faq-chatbot-captures-leads", "title": "FAQ Chatbot That Captures Leads", "biz": "Businesses answering the same questions all day — and missing the ones at night", "industries": ["Clinics & health", "Local services", "E-commerce"], "size": "Starter", "goal": "Save time", "service": "Chatbot", "trend": "AI assistants with human handoff", "price": 500, "delivery": "4–7 days", "isNew": false, "match": ["missed follow-ups", "not enough leads", "website doesn't convert"], "matchInd": ["clinic", "store", "shop", "salon", "dental", "physio"], "visual": "chatbot", "problem": "This business loses money because visitors with simple questions — prices, hours, availability — leave when nobody answers, especially outside working hours."},
{"n": 8, "slug": "appointment-reminders-no-show", "title": "Appointment Reminders + No-Show Reduction", "biz": "Appointment businesses — clinics, salons, consultants, trades with site visits", "industries": ["Clinics & health", "Salons & beauty", "Professional services"], "size": "Starter", "goal": "Bring customers back", "service": "Automation", "trend": "WhatsApp reminders", "price": 400, "delivery": "3–5 days", "isNew": false, "match": ["missed follow-ups", "customers buy once"], "matchInd": ["clinic", "salon", "dental", "physio", "barber", "consult"], "visual": "reminders", "problem": "This business loses money because booked customers forget, arrive late or simply don't show — every empty slot is revenue that can never be recovered."},
{"n": 9, "slug": "review-testimonial-collection", "title": "Review & Testimonial Collection Automation", "biz": "Any business whose next customer checks reviews before choosing", "industries": ["Local services", "Restaurants & hospitality", "Clinics & health"], "size": "Starter", "goal": "Get more customers", "service": "Automation", "trend": "Reviews decide local choice", "price": 350, "delivery": "3–4 days", "isNew": false, "match": ["not enough leads", "customers buy once"], "matchInd": ["restaurant", "clinic", "salon", "trade", "garage", "cafe"], "visual": "reviews", "problem": "This business loses money because happy customers rarely leave reviews on their own — so its profile looks average next to competitors with a steady stream of fresh five-star proof."},
{"n": 10, "slug": "basic-analytics-dashboard", "title": "Basic Analytics Dashboard (Traffic, Leads, Sales)", "biz": "Owners who spend on marketing but can't tell what's actually working", "industries": ["All-industry demos", "E-commerce", "Professional services"], "size": "Starter", "goal": "Increase order value", "service": "Analytics", "trend": "First-party measurement", "price": 500, "delivery": "4–6 days", "isNew": false, "match": ["no email marketing", "website doesn't convert", "other"], "matchInd": ["store", "shop", "agency", "saas", "ecommerce", "online"], "visual": "dashboard", "problem": "This business loses money because decisions are made on gut feeling — ad spend, posts and offers continue whether or not they produce a single customer."},
{"n": 11, "slug": "missed-call-text-back-home-services", "title": "Missed-Call Text-Back for Home Services", "biz": "Plumbers, electricians, HVAC, cleaners and other home-service businesses", "industries": ["Local services", "Home services & trades"], "size": "Starter", "goal": "Get more customers", "service": "Automation", "trend": "Speed-to-lead under 5 minutes", "price": 500, "delivery": "3–5 days", "isNew": false, "match": ["missed follow-ups", "not enough leads"], "matchInd": ["plumb", "electric", "hvac", "trade", "clean", "repair", "home", "garage", "roof"], "visual": "flow", "problem": "This business loses money because calls come in while the team is on a job, driving or after hours — and most callers simply ring the next company instead of leaving a voicemail."},
{"n": 12, "slug": "salon-rebooking-reminder", "title": "Salon Rebooking Reminder System", "biz": "Salons, barbers, nail and beauty studios", "industries": ["Salons & beauty", "Local services"], "size": "Starter", "goal": "Bring customers back", "service": "Automation", "trend": "WhatsApp re-engagement", "price": 400, "delivery": "3–4 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["salon", "barber", "beauty", "nail", "hair", "spa"], "visual": "flow", "problem": "This business loses money because happy clients mean to rebook, forget, and drift to whichever salon they pass next — chairs sit empty while marketing chases strangers."},
{"n": 13, "slug": "restaurant-qr-menu-guest-capture", "title": "Restaurant QR Menu + Guest Capture", "biz": "Restaurants, cafés and bars", "industries": ["Restaurants & hospitality", "Local services"], "size": "Starter", "goal": "Increase order value", "service": "Website", "trend": "First-party data", "price": 500, "delivery": "4–6 days", "isNew": false, "match": ["customers buy once", "not enough leads", "website doesn't convert"], "matchInd": ["restaurant", "cafe", "bar", "food", "hospitality", "bakery"], "visual": "check", "problem": "This business loses money because guests scan, eat and vanish — no contact details, no reason to return, and printed menus that cost money every time a price changes."},
{"n": 14, "slug": "clinic-patient-recall-starter", "title": "Clinic Patient Recall Starter", "biz": "Physiotherapy, dental and other appointment clinics", "industries": ["Clinics & health", "Local services"], "size": "Starter", "goal": "Bring customers back", "service": "Automation", "trend": "WhatsApp re-engagement", "price": 600, "delivery": "4–7 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["clinic", "physio", "dental", "health", "therapy", "vet", "optician"], "visual": "flow", "problem": "This business loses money because patients finish a course of treatment, feel better, and never hear from the clinic again — until pain sends them to whoever they find first."},
{"n": 15, "slug": "real-estate-instant-lead-response", "title": "Real Estate Instant Lead Response", "biz": "Estate agents, letting agents and property teams", "industries": ["Real estate", "Professional services"], "size": "Starter", "goal": "Get more customers", "service": "Automation", "trend": "Speed-to-lead under 5 minutes", "price": 600, "delivery": "4–6 days", "isNew": false, "match": ["missed follow-ups", "not enough leads"], "matchInd": ["real estate", "estate", "property", "letting", "realtor"], "visual": "flow", "problem": "This business loses money because portal and website enquiries sit unread for hours — and the first agent to reply usually wins the viewing, the valuation and the instruction."},
{"n": 16, "slug": "ecommerce-welcome-cart-starter", "title": "E-Commerce Welcome + Cart Recovery Starter", "biz": "Online stores selling products direct", "industries": ["E-commerce"], "size": "Starter", "goal": "Increase order value", "service": "Email marketing", "trend": "Automated flows earn more per send", "price": 650, "delivery": "5–7 days", "isNew": false, "match": ["customers buy once", "no email marketing", "website doesn't convert"], "matchInd": ["store", "shop", "ecommerce", "online", "retail", "brand"], "visual": "flow", "problem": "This business loses money because most visitors leave without buying, carts are abandoned at checkout, and first-time buyers are never given a reason to come back."},
{"n": 17, "slug": "coach-free-call-funnel", "title": "Coach Free-Call Funnel", "biz": "Coaches, consultants and course creators", "industries": ["Coaches & creators", "Professional services"], "size": "Starter", "goal": "Get more customers", "service": "Landing page", "trend": "One offer, one page", "price": 500, "delivery": "4–6 days", "isNew": false, "match": ["not enough leads", "missed follow-ups", "website doesn't convert"], "matchInd": ["coach", "consult", "course", "creator", "fitness", "trainer"], "visual": "flow", "problem": "This business loses money because interested followers have nowhere clear to go — DMs go unanswered, booking links are buried, and no-shows waste the calls that do get booked."},
{"n": 18, "slug": "quote-follow-up-trades", "title": "Quote Follow-Up for Trades", "biz": "Builders, landscapers, installers and other quoting trades", "industries": ["Home services & trades", "Local services"], "size": "Starter", "goal": "Save time", "service": "Automation", "trend": "Speed-to-lead under 5 minutes", "price": 450, "delivery": "3–5 days", "isNew": false, "match": ["missed follow-ups", "not enough leads"], "matchInd": ["trade", "builder", "landscap", "install", "plumb", "electric", "roof", "renovat"], "visual": "flow", "problem": "This business loses money because quotes go out and then silence — the customer meant to reply, got busy, and hired whoever followed up first."},
{"n": 19, "slug": "birthday-offer-automation", "title": "Birthday Offer Automation", "biz": "Any business with repeat customers — salons, restaurants, stores, clinics", "industries": ["Salons & beauty", "Restaurants & hospitality", "E-commerce"], "size": "Starter", "goal": "Bring customers back", "service": "Automation", "trend": "Personalization that feels human", "price": 350, "delivery": "2–4 days", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["salon", "restaurant", "cafe", "store", "shop", "clinic", "barber", "spa"], "visual": "flow", "problem": "This business loses money because customers feel like transactions — nothing marks the relationship, so loyalty goes to whoever remembers them."},
{"n": 20, "slug": "ai-search-visibility-geo-starter", "title": "AI Search Visibility (GEO) Starter", "biz": "Local and specialist businesses that want to be recommended by Google and AI answers", "industries": ["Local services", "Professional services", "Clinics & health"], "size": "Starter", "goal": "Get more customers", "service": "SEO, GEO & local search", "trend": "AI search visibility 2027", "price": 600, "delivery": "5–7 days", "isNew": false, "match": ["not enough leads", "website doesn't convert", "other"], "matchInd": ["local", "clinic", "salon", "law", "dental", "trade", "restaurant", "agency"], "visual": "check", "problem": "This business loses money because customers now ask Google and AI assistants “who's best near me?” — and the answer names competitors with clearer profiles, fresher reviews and better-structured information."},
{"n": 21, "slug": "conversion-website-redesign", "title": "Conversion-Focused Website Redesign", "biz": "Growing businesses whose website gets visitors but not enough enquiries, bookings or sales", "industries": ["All-industry demos", "Professional services", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Conversion over decoration", "price": 1500, "delivery": "10–14 days", "isNew": false, "match": ["website doesn't convert", "slow or outdated website", "not enough leads"], "matchInd": ["clinic", "salon", "agency", "consult", "store", "local", "law", "dental", "fitness"], "visual": "check", "problem": "This business loses money because its website looks fine but leaks: visitors cannot tell in five seconds who it helps, what it costs or what to do next — so traffic the business already earned leaves without enquiring, and past customers who check the site before returning lose confidence."},
{"n": 22, "slug": "customer-win-back-campaign", "title": "Customer Win-Back Campaign (3, 6, 12 & 24 Months)", "biz": "Any business with past customers who bought once and quietly drifted away", "industries": ["All-industry demos", "Clinics & health", "E-commerce", "Salons & beauty"], "size": "Growth", "goal": "Bring customers back", "service": "Email marketing", "trend": "Retention beats acquisition", "price": 1200, "delivery": "7–10 days", "isNew": false, "match": ["customers buy once", "no email marketing", "missed follow-ups"], "matchInd": ["clinic", "salon", "store", "shop", "restaurant", "gym", "fitness", "dental", "spa"], "visual": "flow", "problem": "This business loses money because its cheapest future sales already happened: hundreds of past customers who trusted it once are never contacted again, so they forget, drift to competitors, and the business keeps paying to find strangers instead."},
{"n": 23, "slug": "abandoned-cart-post-purchase-flows", "title": "Abandoned Cart + Post-Purchase Email Flows", "biz": "E-commerce stores and product sellers who want more revenue from traffic they already get", "industries": ["E-commerce", "Coaches & creators"], "size": "Growth", "goal": "Increase order value", "service": "Email marketing", "trend": "Automated flows earn more per send", "price": 1500, "delivery": "7–10 days", "isNew": false, "match": ["customers buy once", "no email marketing", "website doesn't convert"], "matchInd": ["store", "shop", "ecommerce", "online", "retail", "brand", "product"], "visual": "flow", "problem": "This business loses money at both ends of the sale: most shoppers abandon their cart and are never reminded, and buyers who do purchase get a receipt and silence — no care guidance, no review ask, no reason to place the second order that makes a store profitable."},
{"n": 24, "slug": "segmentation-loyalty-vip-program", "title": "Customer Segmentation, Loyalty & VIP Program", "biz": "Growing businesses that treat every customer the same and want their best customers to feel — and spend — like VIPs", "industries": ["E-commerce", "Salons & beauty", "Restaurants & hospitality", "Clinics & health"], "size": "Growth", "goal": "Bring customers back", "service": "Loyalty", "trend": "Personalization + first-party data", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["salon", "restaurant", "store", "shop", "clinic", "spa", "retail", "cafe"], "visual": "check", "problem": "This business loses money because its best customers — the ones who buy often and spend most — get the same generic messages as everyone else, while quiet customers get offers they do not need. Nobody feels recognised, so loyalty goes to whoever remembers them."},
{"n": 25, "slug": "ghl-crm-lead-scoring", "title": "GoHighLevel (GHL) CRM Setup + Lead Scoring", "biz": "Growing service businesses whose leads live in inboxes, spreadsheets and memory", "industries": ["Professional services", "Local services", "Clinics & health", "Real estate"], "size": "Growth", "goal": "Save time", "service": "CRM", "trend": "One pipeline, no lead left behind", "price": 1500, "delivery": "7–12 days", "isNew": false, "match": ["missed follow-ups", "not enough leads"], "matchInd": ["agency", "clinic", "real estate", "law", "consult", "trade", "local", "dental"], "visual": "check", "problem": "This business loses money because enquiries arrive from the website, WhatsApp, calls and socials into different places, follow-up depends on who remembers, and hot leads cool down in a spreadsheet while the team chases whoever shouted last."},
{"n": 26, "slug": "birthday-anniversary-reorder-reminders", "title": "Birthday, Anniversary & Reorder Reminders", "biz": "Businesses with repeat customers or products that run out — salons, clinics, stores, subscription-style services", "industries": ["Salons & beauty", "E-commerce", "Clinics & health", "Restaurants & hospitality"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Personalization that feels human", "price": 1000, "delivery": "5–7 days", "isNew": false, "match": ["customers buy once", "missed follow-ups", "no email marketing"], "matchInd": ["salon", "store", "shop", "clinic", "restaurant", "spa", "barber", "retail"], "visual": "flow", "problem": "This business loses money in the gaps between purchases: customers run out, forget to reorder, miss the moment they meant to rebook, and feel like transactions — so the next purchase goes to whoever happens to remind them first."},
{"n": 27, "slug": "referral-program-system", "title": "Referral Program System", "biz": "Businesses whose happiest customers would happily recommend them — if anyone asked, at the right moment", "industries": ["All-industry demos", "Local services", "Clinics & health", "Professional services"], "size": "Growth", "goal": "Get more customers", "service": "Automation", "trend": "Word of mouth, systematised", "price": 1200, "delivery": "5–8 days", "isNew": false, "match": ["not enough leads", "customers buy once"], "matchInd": ["clinic", "salon", "trade", "local", "gym", "fitness", "dental", "agency"], "visual": "flow", "problem": "This business loses money because referrals happen by luck: delighted customers are never asked at the moment of delight, there is no easy link to share, no reward for either side, and nobody tracks who sent whom — so free growth walks out the door."},
{"n": 28, "slug": "membership-community-setup", "title": "Membership & Community Setup", "biz": "Coaches, creators, clinics, studios and service businesses ready for recurring monthly income", "industries": ["Coaches & creators", "Clinics & health", "Professional services"], "size": "Growth", "goal": "Increase order value", "service": "Membership", "trend": "Recurring revenue + community", "price": 2000, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["coach", "creator", "fitness", "gym", "clinic", "course", "studio", "consult"], "visual": "check", "problem": "This business loses money because income resets to zero every month: customers buy once, get results, and leave — with no membership to stay in, no community to belong to, and no recurring revenue to plan around."},
{"n": 29, "slug": "kajabi-course-launch-funnel", "title": "Kajabi Course / Digital Product Launch Funnel", "biz": "Coaches, consultants and creators selling a course or digital product on Kajabi", "industries": ["Coaches & creators", "Professional services"], "size": "Growth", "goal": "Get more customers", "service": "Course funnel", "trend": "Launch once, sell on repeat", "price": 2000, "delivery": "10–14 days", "isNew": false, "match": ["not enough leads", "need content", "no email marketing"], "matchInd": ["coach", "course", "creator", "consult", "fitness", "trainer", "teacher"], "visual": "flow", "problem": "This business loses money because the course exists but the selling system does not: a sales page nobody lands on, a launch that depends on posting daily, students who buy and never start, and no follow-up for the far larger group who were interested but not ready."},
{"n": 30, "slug": "faceless-ugc-ad-pack-unboxing", "title": "Faceless UGC Ad Pack + Product Unboxing Videos", "biz": "Product brands, stores and service businesses that need scroll-stopping video without being on camera", "industries": ["E-commerce", "Coaches & creators", "All-industry demos"], "size": "Growth", "goal": "Get more customers", "service": "Video", "trend": "Short-form video + AI UGC", "price": 1000, "delivery": "5–8 days", "isNew": false, "match": ["need content", "not enough leads"], "matchInd": ["store", "shop", "brand", "product", "ecommerce", "creator", "retail"], "visual": "check", "problem": "This business loses money because buyers decide with their eyes: competitors' products are all over short-form video while this business posts static photos — or nothing — because the owner does not want to be on camera and filming properly feels expensive and slow."},
{"n": 31, "slug": "automated-youtube-channel", "title": "Automated YouTube Channel System", "biz": "Creators, coaches and businesses that want a YouTube presence without filming every week", "industries": ["Coaches & creators", "All-industry demos"], "size": "Growth", "goal": "Get more customers", "service": "Video", "trend": "Automated content engine", "price": 1500, "delivery": "10–14 days", "isNew": false, "match": ["need content", "not enough leads"], "matchInd": ["creator", "coach", "course", "youtube", "content", "brand"], "visual": "check", "problem": "This business loses money because YouTube is where buyers research for months before they buy — and this business is invisible there, because scripting, voicing, editing and uploading every week never survives a busy diary."},
{"n": 32, "slug": "ai-business-assistant", "title": "AI Business Assistant (AI Co-Worker)", "biz": "Busy owners and small teams drowning in email, scheduling and routine reports", "industries": ["All-industry demos", "Professional services"], "size": "Growth", "goal": "Save time", "service": "Automation", "trend": "AI assistant with human handoff", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["missed follow-ups", "not enough leads", "other"], "matchInd": ["agency", "consult", "law", "clinic", "service", "business"], "visual": "flow", "problem": "This business loses money because the owner's day disappears into inbox triage, diary ping-pong and copy-paste reports — so follow-ups slip, replies go out late, and the work that actually grows revenue never gets done."},
{"n": 33, "slug": "restaurant-reorder-loyalty", "title": "Restaurant Reorder + Loyalty System", "biz": "Restaurants, cafés and takeaways with regulars who drift to delivery apps", "industries": ["Restaurants & hospitality", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Loyalty", "trend": "First-party guest data", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["restaurant", "cafe", "food", "takeaway", "hospitality", "bar"], "visual": "flow", "problem": "This business loses money because happy diners leave no trace: no contact details, no reason to return, and the next meal goes to whichever delivery app discounts hardest — taking a commission on a customer who was already yours."},
{"n": 34, "slug": "salon-membership-rebooking", "title": "Salon Membership + Rebooking System", "biz": "Salons, barbers and beauty businesses with chairs to fill every week", "industries": ["Salons & beauty", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Membership", "trend": "Recurring revenue + community", "price": 1500, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["salon", "barber", "beauty", "spa", "nail", "hair"], "visual": "flow", "problem": "This business loses money because clients leave happy and then vanish for months — nobody rebooks them at the till, quiet weeks stay quiet, and income resets to zero every Monday while rent does not."},
{"n": 35, "slug": "clinic-patient-recall-reactivation", "title": "Clinic Patient Recall + Reactivation System", "biz": "Physiotherapy, dental and healthcare clinics with patients who never finished treatment", "industries": ["Clinics & health", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Patient recall, done respectfully", "price": 2000, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["clinic", "physio", "dental", "health", "therapy", "rehab"], "visual": "flow", "problem": "This business loses money because patients start treatment, feel a bit better, and quietly stop — unfinished plans, overdue reviews and lapsed patients who would return if anyone remembered them, while the clinic pays for ads to find strangers instead."},
{"n": 36, "slug": "real-estate-past-client-nurture", "title": "Real Estate Past-Client Nurture System", "biz": "Estate agents and realtors whose past buyers and sellers forget them by the next move", "industries": ["Real estate", "Professional services"], "size": "Growth", "goal": "Bring customers back", "service": "Email marketing", "trend": "Long-cycle nurture", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["real estate", "estate", "property", "realtor", "letting"], "visual": "flow", "problem": "This business loses money because the average client moves every few years — and by then they've forgotten the agent who did a great job, so the next instruction goes to whoever's leaflet or listing they saw last."},
{"n": 37, "slug": "ecommerce-repeat-purchase-engine", "title": "E-Commerce Repeat-Purchase Engine", "biz": "Online stores that win the first order and lose every order after it", "industries": ["E-commerce"], "size": "Growth", "goal": "Increase order value", "service": "Email marketing", "trend": "Automated flows earn more per send", "price": 2200, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["store", "shop", "ecommerce", "online", "retail", "brand"], "visual": "check", "problem": "This business loses money because acquiring a customer costs more every year, yet most buyers purchase once and are never guided to the second product, the refill, or the reason to return — so growth depends entirely on buying more traffic."},
{"n": 38, "slug": "coach-client-retention", "title": "Coach Client-Retention System", "biz": "Coaches and consultants whose clients get results — then quietly leave", "industries": ["Coaches & creators", "Professional services"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Retention beats acquisition", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["coach", "consult", "course", "creator", "trainer"], "visual": "flow", "problem": "This business loses money because clients who were getting results drift away between sessions: no check-ins, no visible progress, no next-level offer at the right moment — so the coach must constantly find new clients to stand still."},
{"n": 39, "slug": "fitness-trial-to-member", "title": "Fitness Trial-to-Member System", "biz": "Gyms, studios and fitness coaches whose free trials rarely become memberships", "industries": ["Fitness", "Coaches & creators", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Automation", "trend": "Speed-to-lead under 5 minutes", "price": 1600, "delivery": "7–12 days", "isNew": false, "match": ["not enough leads", "missed follow-ups"], "matchInd": ["gym", "fitness", "studio", "trainer", "coach", "yoga"], "visual": "flow", "problem": "This business loses money because trial sign-ups go cold: slow first replies, no-shows nobody recovers, a great first session followed by silence — so the trial ends and the prospect joins the gym that followed up."},
{"n": 40, "slug": "agency-white-label-ghl-dashboard", "title": "Agency White-Label GHL Dashboard", "biz": "Agencies and consultants selling marketing services to local businesses", "industries": ["Agencies", "Professional services", "All-industry demos"], "size": "Growth", "goal": "Save time", "service": "CRM", "trend": "White-label recurring revenue", "price": 2200, "delivery": "10–14 days", "isNew": false, "match": ["missed follow-ups", "other"], "matchInd": ["agency", "marketing", "consult", "freelanc", "ghl"], "visual": "check", "problem": "This business loses money because every client lives in a different tool: leads in one inbox, reviews in another, reports built by hand each month — so clients can't see the value, churn quietly, and the agency sells hours instead of a system."},
{"n": 41, "slug": "hospitality-direct-booking", "title": "Hospitality Direct-Booking System", "biz": "Hotels, guesthouses, short-stay apartments and boutique stays paying commission on every booking", "industries": ["Restaurants & hospitality", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Direct booking over commission", "price": 2000, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "website doesn't convert", "not enough leads"], "matchInd": ["hotel", "guesthouse", "hospitality", "stay", "apartment", "bnb", "lodge", "resort"], "visual": "flow", "problem": "This business loses money because guests discover it on a booking platform, book there, and the platform takes commission on every stay — then owns the guest relationship, so the next trip starts on the platform again instead of with the property."},
{"n": 42, "slug": "professional-services-intake-review-referral", "title": "Professional Services Intake, Review & Referral System", "biz": "Law firms, accountants, financial advisers, architects and other trust-based practices", "industries": ["Professional services", "All-industry demos"], "size": "Growth", "goal": "Get more customers", "service": "Automation", "trend": "Trust + speed-to-lead", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["missed follow-ups", "not enough leads", "customers buy once"], "matchInd": ["law", "legal", "account", "financ", "architect", "consult", "advis", "solicitor", "firm"], "visual": "flow", "problem": "This business loses money because enquiries wait for a partner to reply, intake is a chain of emails and attachments, and happy clients are never asked for the review or referral that would win the next client — so growth depends on whoever happens to remember the firm's name."},
{"n": 43, "slug": "education-enquiry-tour-enrolment", "title": "Education Enquiry, Tour & Enrolment System", "biz": "Schools, nurseries, tutoring centres, training providers and course schools", "industries": ["Education", "Local services", "Coaches & creators"], "size": "Growth", "goal": "Get more customers", "service": "Automation", "trend": "Speed-to-lead under 5 minutes", "price": 1600, "delivery": "7–12 days", "isNew": false, "match": ["missed follow-ups", "not enough leads"], "matchInd": ["school", "education", "nursery", "tutor", "training", "academy", "college", "course"], "visual": "flow", "problem": "This business loses money because parent and student enquiries sit in an inbox over weekends and holidays, tours are booked by phone tag, and families who toured but didn't enrol are never followed up — so places go to the provider who replied first and stayed in touch."},
{"n": 44, "slug": "automotive-service-recall", "title": "Automotive Service Recall System", "biz": "Garages, dealerships, tyre and MOT/service centres with a database of past vehicles", "industries": ["Automotive", "Local services", "Home services & trades"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "WhatsApp re-engagement", "price": 1600, "delivery": "7–12 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["garage", "auto", "car", "tyre", "mot", "dealership", "mechanic", "vehicle"], "visual": "flow", "problem": "This business loses money because drivers forget when a service, MOT or tyre check is due and book whoever a search shows first — while the garage that knows their car, and has years of history on file, never reminds them."},
{"n": 45, "slug": "events-venues-deposit-reminder-upsell", "title": "Events & Venues Deposit, Reminder & Upsell System", "biz": "Wedding and event venues, caterers, photographers, planners and hire companies", "industries": ["Events & venues", "Restaurants & hospitality", "Professional services"], "size": "Growth", "goal": "Increase order value", "service": "Automation", "trend": "Automated flows earn more per send", "price": 1500, "delivery": "7–12 days", "isNew": false, "match": ["missed follow-ups", "not enough leads", "customers buy once"], "matchInd": ["venue", "event", "wedding", "cater", "photograph", "planner", "hire", "party"], "visual": "flow", "problem": "This business loses money because enquiries for peak dates go unanswered for days, deposits and balances are chased by hand, and extras that would lift every booking — extra hours, catering upgrades, photo packages — are mentioned too late or not at all."},
{"n": 46, "slug": "multi-department-automation", "title": "Multi-Department Automation System", "biz": "Larger businesses where sales, support, onboarding and billing each run on manual hand-offs", "industries": ["All-industry demos", "Professional services", "Agencies"], "size": "Enterprise", "goal": "Save time", "service": "Automation", "trend": "Workflow automation with human handoff", "price": 5000, "delivery": "3–5 weeks, staged", "isNew": false, "match": ["missed follow-ups", "other"], "matchInd": ["enterprise", "department", "operations", "saas", "agency", "logistics", "multi"], "visual": "check", "problem": "This business loses money because work falls between departments: sales promises what onboarding never hears, support re-asks what billing already knows, invoices go out late — and every hand-off depends on someone remembering to forward an email."},
{"n": 47, "slug": "complete-customer-lifecycle", "title": "Complete Customer Lifecycle System", "biz": "Established businesses ready to connect first visit to repeat buyer to loyal advocate in one system", "industries": ["All-industry demos", "E-commerce", "Professional services"], "size": "Enterprise", "goal": "Bring customers back", "service": "CRM", "trend": "First-party data + retention", "price": 5000, "delivery": "4–6 weeks, staged", "isNew": false, "match": ["customers buy once", "missed follow-ups", "no email marketing", "other"], "matchInd": ["enterprise", "lifecycle", "retention", "scale", "multi", "brand", "store"], "visual": "check", "problem": "This business loses money because each stage of the customer journey lives in a different tool — ads bring visitors nobody captures, buyers nobody follows up, and loyal customers nobody rewards — so revenue leaks at every join while marketing keeps buying strangers."},
{"n": 48, "slug": "revenue-attribution-dashboard", "title": "Revenue Attribution Dashboard", "biz": "Businesses spending across ads, social, email and partnerships without knowing what pays", "industries": ["All-industry demos", "E-commerce", "Agencies"], "size": "Enterprise", "goal": "Increase order value", "service": "Analytics", "trend": "First-party measurement", "price": 4000, "delivery": "2–4 weeks", "isNew": false, "match": ["other", "no email marketing", "website doesn't convert"], "matchInd": ["analytics", "attribution", "ads", "marketing", "agency", "ecommerce", "enterprise"], "visual": "check", "problem": "This business loses money because every channel claims credit and none can prove it — budgets follow whoever reports loudest, repeat-customer revenue is invisible, and profitable channels get cut while wasteful ones survive."},
{"n": 49, "slug": "ai-support-website-whatsapp-email", "title": "AI Support Assistant — Website, WhatsApp & Email", "biz": "Busy businesses whose team answers the same questions across three inboxes, all day", "industries": ["All-industry demos", "E-commerce", "Clinics & health"], "size": "Enterprise", "goal": "Save time", "service": "Chatbot", "trend": "AI assistants with human handoff", "price": 5000, "delivery": "3–5 weeks, staged", "isNew": false, "match": ["missed follow-ups", "not enough leads", "other"], "matchInd": ["support", "chatbot", "whatsapp", "enterprise", "clinic", "store", "saas"], "visual": "flow", "problem": "This business loses money because support is slow where it should be instant and expensive where it should be simple — customers wait hours for answers the business has given a thousand times, and skilled staff burn their day copying those answers between website chat, WhatsApp and email."},
{"n": 50, "slug": "enterprise-email-personalization", "title": "Enterprise Email Marketing & Personalization", "biz": "Businesses with large lists sending one generic campaign to everyone, every time", "industries": ["E-commerce", "All-industry demos", "Professional services"], "size": "Enterprise", "goal": "Bring customers back", "service": "Email marketing", "trend": "Personalization that feels human", "price": 4500, "delivery": "3–4 weeks", "isNew": false, "match": ["no email marketing", "customers buy once", "other"], "matchInd": ["email", "list", "ecommerce", "retail", "brand", "enterprise", "newsletter"], "visual": "check", "problem": "This business loses money because a list built over years gets one-size-fits-all campaigns — new subscribers and ten-year customers, big spenders and one-time buyers all hear the same message, so opens fall, unsubscribes rise, and the list's real value stays locked."},
{"n": 51, "slug": "seo-geo-content-system", "title": "Large-Scale SEO & GEO Content System", "biz": "Established businesses that want to be found — and quoted — by Google and AI answers, not just ranked", "industries": ["All-industry demos", "Professional services", "E-commerce"], "size": "Enterprise", "goal": "Get more customers", "service": "SEO, GEO & local search", "trend": "AI search visibility 2027", "price": 4000, "delivery": "3–4 weeks", "isNew": false, "match": ["not enough leads", "website doesn't convert", "need content"], "matchInd": ["seo", "search", "content", "enterprise", "agency", "saas", "brand"], "visual": "check", "problem": "This business loses money because buyers now ask Google and AI assistants who to trust — and the answer names competitors whose content is structured, current and quotable, while this business publishes random posts nobody (and no AI) can use."},
{"n": 52, "slug": "hire-engineers-marketplace-app", "title": "Hire-Engineers Marketplace App", "biz": "Founders and platforms that want a marketplace where companies hire vetted engineers", "industries": ["SaaS & AI", "Professional services", "Agencies"], "size": "Enterprise", "goal": "Get more customers", "service": "Web app", "trend": "Marketplaces + trust systems", "price": 5000, "delivery": "6–8 weeks, staged MVP", "isNew": false, "match": ["not enough leads", "other"], "matchInd": ["engineer", "hiring", "marketplace", "saas", "startup", "platform", "tech"], "visual": "flow", "problem": "This business loses money because hiring engineers through scattered DMs, spreadsheets and generic job boards is slow and trust-free — companies can't verify skills, engineers can't prove them, and every match depends on manual chasing."},
{"n": 53, "slug": "staff-onboarding-workflow-automation", "title": "Staff Onboarding & Internal Workflow Automation", "biz": "Growing teams where every new hire and internal hand-off runs on memory and forwarded emails", "industries": ["All-industry demos", "Professional services", "Agencies"], "size": "Enterprise", "goal": "Save time", "service": "Automation", "trend": "Workflow automation with human handoff", "price": 3500, "delivery": "2–4 weeks", "isNew": false, "match": ["missed follow-ups", "other"], "matchInd": ["staff", "hiring", "team", "operations", "enterprise", "agency", "hr"], "visual": "check", "problem": "This business loses money because new starters wait days for accounts, equipment and answers, managers re-explain the same process every time, and internal requests vanish into inboxes — slow onboarding quietly costs billable weeks."},
{"n": 54, "slug": "monthly-optimization-retainer", "title": "Monthly Optimization Retainer", "biz": "Businesses with a website and marketing that work — but nobody improving them month after month", "industries": ["All-industry demos", "E-commerce", "Professional services"], "size": "Enterprise", "goal": "Increase order value", "service": "Retainer", "trend": "Ongoing optimization beats one-off builds", "price": 750, "priceSuffix": "/month", "delivery": "Ongoing monthly — first sprint in week 1", "isNew": false, "match": ["website doesn't convert", "customers buy once", "other"], "matchInd": ["retainer", "ongoing", "optimization", "enterprise", "store", "agency", "brand"], "visual": "check", "problem": "This business loses money because the website was launched and left: offers go stale, pages slowly stop converting, follow-ups never improve, and small leaks compound for a year before anyone notices."},
{"n": 55, "slug": "multi-location-clinic-system", "title": "Multi-Location Clinic System", "biz": "Clinic groups — physio, dental, rehab, veterinary — running several sites on separate diaries and lists", "industries": ["Clinics & health", "Local services"], "size": "Enterprise", "goal": "Bring customers back", "service": "CRM", "trend": "One patient view across locations", "price": 5000, "delivery": "4–6 weeks, staged", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["clinic", "physio", "dental", "rehab", "multi", "locations", "vet"], "visual": "flow", "problem": "This business loses money because each location runs its own diary, list and follow-up habits: patients who move or lapse at one site are invisible to the others, recall depends on whoever remembers, and head office can't see which site leaks patients or why."},
{"n": 56, "slug": "saas-activation-churn-save", "title": "SaaS Activation & Churn-Save System", "biz": "SaaS and subscription products losing trials before activation and customers before renewal", "industries": ["SaaS & AI", "Coaches & creators"], "size": "Enterprise", "goal": "Bring customers back", "service": "Automation", "trend": "Activation + retention over acquisition", "price": 5000, "delivery": "3–5 weeks", "isNew": false, "match": ["customers buy once", "missed follow-ups", "other"], "matchInd": ["saas", "software", "subscription", "app", "platform", "startup"], "visual": "flow", "problem": "This business loses money at both ends: trials sign up and never reach the first win, so they expire quietly; paying customers drift, hit a failed payment or a quiet month, and cancel without anyone noticing until the revenue is gone."},
{"n": 57, "slug": "logistics-quote-status-system", "title": "Logistics Quote & Status System", "biz": "Freight, courier and logistics firms quoting by email and answering 'where is it?' all day", "industries": ["Logistics", "B2B services"], "size": "Enterprise", "goal": "Save time", "service": "Automation", "trend": "Self-serve status + speed-to-quote", "price": 4500, "delivery": "3–4 weeks", "isNew": false, "match": ["missed follow-ups", "not enough leads"], "matchInd": ["logistics", "freight", "courier", "shipping", "transport", "delivery"], "visual": "flow", "problem": "This business loses money because quote requests wait in inboxes while faster competitors reply first, and once a job is won, customers chase status updates by phone — skilled staff spend the day relaying information the system already knows."},
{"n": 58, "slug": "nonprofit-donor-reactivation", "title": "Nonprofit Donor Reactivation System", "biz": "Charities and nonprofits with lapsed donors who gave once and were never asked well again", "industries": ["Nonprofits", "All-industry demos"], "size": "Enterprise", "goal": "Bring customers back", "service": "Email marketing", "trend": "Retention beats acquisition", "price": 3000, "delivery": "2–3 weeks", "isNew": false, "match": ["customers buy once", "no email marketing"], "matchInd": ["nonprofit", "charity", "donor", "ngo", "foundation", "cause"], "visual": "flow", "problem": "This organisation loses support because donors give once, receive a generic thank-you, then silence — or identical appeals regardless of what they gave to — so lapsed donors who already believe in the cause drift away unasked."},
{"n": 59, "slug": "b2b-account-nurture-system", "title": "B2B Account Nurture System", "biz": "B2B firms with long sales cycles, dormant accounts and proposals that go quiet", "industries": ["B2B services", "Professional services", "Agencies"], "size": "Enterprise", "goal": "Bring customers back", "service": "CRM", "trend": "Long-cycle nurture + account expansion", "price": 5000, "delivery": "3–5 weeks", "isNew": false, "match": ["missed follow-ups", "customers buy once"], "matchInd": ["b2b", "account", "enterprise", "consult", "agency", "services"], "visual": "check", "problem": "This business loses money because B2B deals take months and relationships cool between touches: proposals go unanswered, dormant accounts forget you exist, and expansion opportunities inside happy clients are never spotted until a competitor is already in."},
{"n": 60, "slug": "franchise-multi-location-local-marketing", "title": "Franchise & Multi-Location Local Marketing System", "biz": "Franchises and multi-site brands where every location markets differently — or not at all", "industries": ["Local services", "Restaurants & hospitality", "Clinics & health"], "size": "Enterprise", "goal": "Get more customers", "service": "SEO, GEO & local search", "trend": "Local search + brand consistency", "price": 5000, "delivery": "4–6 weeks, staged", "isNew": false, "match": ["not enough leads", "customers buy once"], "matchInd": ["franchise", "multi", "locations", "local", "restaurant", "clinic", "retail"], "visual": "check", "problem": "This business loses money because each location's Google profile, reviews, offers and follow-up depend on the local manager's spare time — some sites shine, others are invisible in 'near me' searches, and head office has no single view of what's working."},
{"n": 61, "slug": "photography-booking-gallery-upsell", "title": "Photography Booking + Gallery Upsell System", "biz": "Wedding, portrait and brand photographers who book by DM and deliver galleries with no follow-up", "industries": ["Photography & creative", "Local services"], "size": "Growth", "goal": "Increase order value", "service": "Website", "trend": "The gallery moment sells", "price": 1200, "delivery": "7–10 days", "isNew": false, "match": ["customers buy once", "missed follow-ups", "website doesn't convert"], "matchInd": ["photo", "photographer", "wedding", "portrait", "creative", "studio"], "visual": "flow", "problem": "This business loses money because enquiries sit in DMs while the photographer is on a shoot, booking is a chain of messages and bank-transfer screenshots, and the finished gallery — the moment the client is happiest — is delivered with no offer at all: no prints, no album, no extra edits, and no reminder when the anniversary or next milestone comes round."},
{"n": 62, "slug": "dental-hygiene-recall-treatment-follow-up", "title": "Dental Hygiene Recall + Treatment Follow-Up System", "biz": "Dental practices whose hygiene chairs sit empty while patients drift past their six-month recall", "industries": ["Clinics & health", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Recall revenue, respectfully", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["dental", "dentist", "clinic", "health", "hygiene", "orthodont"], "visual": "flow", "problem": "This business loses money because hygiene patients are told to 'come back in six months' and nobody makes sure they do, unfinished treatment plans (the crown, the second filling) are never chased, and post-treatment check-ins depend on whoever is free at reception — so chairs sit empty while the practice pays for ads to find strangers."},
{"n": 63, "slug": "barbershop-chair-filling-membership", "title": "Barbershop Chair-Filling Membership System", "biz": "Barbershops with busy Saturdays, empty weekday chairs and regulars who drift to whoever is free", "industries": ["Salons & beauty", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Membership", "trend": "Memberships smooth the week", "price": 1200, "delivery": "7–10 days", "isNew": false, "match": ["customers buy once", "missed follow-ups", "no email marketing"], "matchInd": ["barber", "salon", "hair", "grooming", "beauty"], "visual": "flow", "problem": "This business loses money because Saturday is a queue and Tuesday is empty, regulars stretch three weeks between cuts because nobody reminds them, and walk-ins who loved the cut are never captured — so income swings with the weather and the best clients quietly become someone else's regulars."},
{"n": 64, "slug": "startup-waitlist-launch-funnel", "title": "Startup Waitlist + Launch Funnel System", "biz": "Startups and new products collecting signups they never warm up before launch day", "industries": ["Startups", "SaaS & AI"], "size": "Growth", "goal": "Get more customers", "service": "Landing page", "trend": "Launch to a warmed-up list", "price": 1500, "delivery": "7–12 days", "isNew": false, "match": ["not enough leads", "no email marketing", "website doesn't convert"], "matchInd": ["startup", "saas", "app", "product", "founder", "software"], "visual": "flow", "problem": "This business loses money because the waitlist page collects emails into silence — no welcome, no story, no reason to stay excited — so by launch day most signups have forgotten why they joined, open rates are cold, and the launch the team worked months for lands in front of strangers."},
{"n": 65, "slug": "home-services-maintenance-plan-review-engine", "title": "Home Services Maintenance Plan + Review Engine", "biz": "Plumbers, electricians, HVAC and home-service firms whose customers only call in an emergency", "industries": ["Home services & trades", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Plans beat emergencies", "price": 1800, "delivery": "10–14 days", "isNew": false, "match": ["customers buy once", "missed follow-ups", "no email marketing"], "matchInd": ["plumb", "electric", "hvac", "heating", "home", "trade", "repair", "clean"], "visual": "flow", "problem": "This business loses money because customers only remember the firm when something breaks — then they Google and call whoever answers first — while annual servicing, safety checks and small preventive jobs that would smooth income all year are never offered, and happy customers are never asked for the review that wins the next street."},
{"n": 66, "slug": "cancellation-rescue-waitlist-fill", "title": "Cancellation Rescue + Waitlist Fill System", "biz": "Clinics, salons, studios and appointment businesses whose cancelled slots sit empty while other customers wait weeks", "industries": ["Clinics & health", "Salons & beauty", "Local services"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Empty slots, filled in minutes", "price": 950, "delivery": "7–10 days", "isNew": false, "match": ["missed follow-ups", "customers buy once"], "matchInd": ["clinic", "salon", "physio", "dental", "barber", "studio", "appointment", "beauty"], "visual": "flow", "problem": "This business loses money because a cancellation at 9am leaves a paid-for chair, room or therapist idle all day — while the waitlist lives in a notebook, a spreadsheet or someone's memory, and by the time staff ring round, the slot is too soon for anyone to take. Every rescued slot is revenue that was already earned once and then thrown away."},
{"n": 67, "slug": "first-visit-second-visit-bridge", "title": "First Visit to Second Visit Bridge", "biz": "Clinics, salons, fitness studios and service businesses where most first-time customers never come back a second time", "industries": ["Clinics & health", "Salons & beauty", "Fitness"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "The second visit makes a regular", "price": 1200, "delivery": "7–10 days", "isNew": false, "match": ["customers buy once", "missed follow-ups"], "matchInd": ["clinic", "salon", "physio", "dental", "fitness", "gym", "studio", "beauty", "coach"], "visual": "flow", "problem": "This business loses money because the first visit is treated as the finish line: the customer leaves happy, nobody books the follow-up, no one checks how they got on, and within a fortnight the good intention has faded. The business then pays again — ads, offers, discounts — to find a stranger, when the cheapest second sale was the person who already walked through the door."},
{"n": 68, "slug": "gift-card-prepaid-package-engine", "title": "Gift Card + Prepaid Package Engine", "biz": "Salons, clinics, restaurants, coaches and stores whose happy customers would buy ahead — and gift you to friends — if it were easy", "industries": ["Salons & beauty", "Restaurants & hospitality", "E-commerce", "Clinics & health"], "size": "Growth", "goal": "Increase order value", "service": "Loyalty", "trend": "Prepaid revenue, new customers included", "price": 1000, "delivery": "7–10 days", "isNew": true, "match": ["customers buy once", "no email marketing"], "matchInd": ["salon", "restaurant", "cafe", "clinic", "store", "shop", "beauty", "spa", "coach"], "visual": "flow", "problem": "This business loses money because gift cards mean phoning up, paying in person and posting a piece of card — so the birthday, thank-you and Christmas purchases go to whoever sells online in two taps. The same customers who would happily prepay a package of six visits at a small saving are never offered one, so cash arrives visit by visit and loyalty is left to chance."},
{"n": 69, "slug": "failed-payment-recovery", "title": "Failed-Payment Recovery System", "biz": "Memberships, subscriptions, coaches, SaaS and any business that bills monthly and quietly loses customers to expired cards", "industries": ["SaaS & AI", "Coaches & creators", "All-industry demos"], "size": "Growth", "goal": "Bring customers back", "service": "Automation", "trend": "Recover revenue without awkward chases", "price": 1200, "delivery": "7–10 days", "isNew": true, "match": ["customers buy once", "missed follow-ups", "no email marketing"], "matchInd": ["saas", "membership", "subscription", "coach", "course", "gym", "fitness", "agency", "software"], "visual": "flow", "problem": "This business loses money because a chunk of its 'churn' never chose to leave: a card expired, a bank flagged the payment, a balance dipped on the wrong day — and the only follow-up is a cold automated email from the payment processor that lands in spam. The customer loses access, feels embarrassed or annoyed, and quietly never comes back, while the business writes off revenue it had already earned."},
{"n": 70, "slug": "off-peak-fill-engine", "title": "Off-Peak Fill Engine", "biz": "Restaurants, salons, clinics, studios and venues that are slammed at peak times and quiet — but still paying staff — in between", "industries": ["Restaurants & hospitality", "Salons & beauty", "Clinics & health", "Fitness"], "size": "Growth", "goal": "Get more customers", "service": "Automation", "trend": "Quiet hours, priced to fill", "price": 1400, "delivery": "10–14 days", "isNew": true, "match": ["customers buy once", "not enough leads", "no email marketing"], "matchInd": ["restaurant", "cafe", "salon", "barber", "clinic", "gym", "fitness", "studio", "hospitality", "venue"], "visual": "flow", "problem": "This business loses money because its costs run all day but its income arrives in a rush: lunch and Saturday are full, Tuesday afternoon and the early evening sit empty with staff on the clock. Discounting everything to fill the gaps trains customers to wait for offers and cuts the margin on the peak hours that were already selling out."},
{"n": 71, "slug": "torque-haul-motors-dealership-website", "title": "Cars & Dump Trailer Dealership Website — Torque & Haul Motors (DEMO)", "biz": "Car dealerships and dump trailer / equipment sellers who want qualified enquiries, not just listings", "industries": ["Automotive", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Search, compare, finance, reserve — on one site", "price": 1500, "delivery": "10–14 days", "isNew": true, "liveUrl": "torque-haul-motors-demo/", "match": ["website doesn't convert", "not enough leads"], "matchInd": ["car", "dealer", "dealership", "trailer", "dump trailer", "vehicle", "auto", "truck", "equipment"], "visual": "check", "problem": "This dealership loses money because its website is a static list of stock: buyers can't compare vehicles, work out finance or value their trade-in, so they leave for a listing site and the enquiries that do arrive are unqualified tyre-kickers."},
{"n": 72, "slug": "northgate-private-clinic-website", "title": "US Private Clinic Website — Northgate Private Clinic (DEMO)", "biz": "Private clinics and appointment-based health practices that want booked patients who return", "industries": ["Clinics & health", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Book in five steps, return on reminders", "price": 1500, "delivery": "10–14 days", "isNew": true, "liveUrl": "northgate-private-clinic-demo/", "match": ["website doesn't convert", "not enough leads"], "matchInd": ["clinic", "private clinic", "doctor", "health", "patient", "medical", "primary care", "dental", "physio"], "visual": "booking", "problem": "This clinic loses money because its website is a brochure: patients can't tell which service they need, whether they're covered, or how to book, so they call a competitor — and the patients who do visit once are never reminded to return."},
{"n": 73, "slug": "savills-uk-estate-agency-concept-website", "title": "UK Estate Agency Concept Website — Savills UK Concept (CONCEPT)", "biz": "Estate agencies and property firms that want valuation instructions and viewing bookings captured on their own website", "industries": ["Real estate", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Postcode valuation in, viewing booked on WhatsApp", "price": 1499, "exactPrice": true, "delivery": "10–14 days", "isNew": true, "liveUrl": "savills-concept-demo/", "match": ["website doesn't convert", "not enough leads"], "matchInd": ["estate agent", "estate agency", "real estate", "property", "valuation", "viewings", "lettings", "realtor"], "visual": "check", "problem": "This agency loses instructions because its website is a brochure: homeowners who want a valuation hit a form and leave, buyers browse portals instead of the agency site, and viewing requests wait for office hours — so the leads that do arrive are cold and unqualified."},
{"n": 74, "slug": "velvet-blade-salon-barber-website", "title": "Salon & Barber Website — Velvet & Blade (DEMO)", "biz": "Salons, barbershops and beauty studios that want chairs booked, deposits taken and regulars rebooking on cycle", "industries": ["Salons & beauty", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Book the chair, remind the regular", "price": 1500, "delivery": "10–14 days", "isNew": true, "liveUrl": "velvet-blade-salon-barber-demo/", "match": ["website doesn't convert", "not enough leads", "customers don't return"], "matchInd": ["salon", "barber", "barbershop", "hair", "beauty", "stylist", "colour", "fade"], "visual": "check", "problem": "This salon loses money because booking runs through messages and walk-ins: prices are unclear, no deposit protects the chair from no-shows, and past clients are never reminded when their cut, colour or treatment is due — so they drift to whoever is free."},
{"n": 75, "slug": "coolcomfort-hvac-website", "title": "HVAC & Home Services Website — CoolComfort (DEMO)", "biz": "HVAC, heating, cooling and home-service companies that want emergency jobs booked, estimates followed up and maintenance members retained", "industries": ["Local services", "Home services & trades"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Emergency booking, estimate follow-up, maintenance retention", "price": 1500, "delivery": "10–14 days", "isNew": true, "liveUrl": "coolcomfort-hvac-demo/", "match": ["website doesn't convert", "not enough leads", "customers don't return"], "matchInd": ["hvac", "heating", "cooling", "air conditioning", "furnace", "home services", "trades", "maintenance plan"], "visual": "check", "problem": "This HVAC company loses money when emergency visitors cannot book fast, unsold estimates go quiet, and maintenance members lapse without renewal or win-back follow-up."},
{"n": 76, "slug": "fix-and-flourish-home-services-website", "title": "Trades & Home Services Website — Fix & Flourish (DEMO)", "biz": "Trades and home-service firms that want quote requests captured, followed up and turned into repeat maintenance customers", "industries": ["Local services", "Home services & trades"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Quote fast, follow up, maintain seasonally", "price": 1500, "delivery": "10–14 days", "isNew": true, "liveUrl": "fix-and-flourish-home-services-demo/", "match": ["website doesn't convert", "not enough leads", "customers don't return"], "matchInd": ["trades", "home services", "handyman", "plumbing", "electrical", "repairs", "maintenance plan", "quote"], "visual": "check", "problem": "This trades firm loses money when visitors cannot see services, sample prices or areas clearly, quote requests arrive unstructured, and past customers are never reminded about seasonal maintenance."},
{"n": 77, "slug": "stridewell-physiotherapy-website", "title": "Physiotherapy Clinic Website — StrideWell (DEMO)", "biz": "Physiotherapy, rehab and sports-injury clinics that want assessments booked and patients retained through follow-up and reactivation", "industries": ["Clinics & health", "Local services"], "size": "Growth", "goal": "Get more customers", "service": "Website", "trend": "Assess clearly, book easily, bring patients back", "price": 1500, "delivery": "10–14 days", "isNew": true, "liveUrl": "stridewell-physiotherapy-demo/", "match": ["website doesn't convert", "not enough leads", "customers don't return"], "matchInd": ["physiotherapy", "physio", "rehab", "sports injury", "clinic", "back pain", "knee pain", "assessment"], "visual": "check", "problem": "This physio clinic loses patients when conditions, prices and booking steps are unclear, enquiries wait for office hours, and discharged patients are never followed up or reactivated."}
];
/* Enterprise demos display one honest anchor everywhere: from $2,500, custom scope
   (standard projects $250-$5,000; the monthly retainer keeps its /month price). */
window.rsDemoPriceLabel=function(d){return (d&&d.size==="Enterprise"&&!d.priceSuffix)?"$2,500, custom scope":"$"+Number(d.price).toLocaleString("en-US")+(d.priceSuffix||"");};
window.rsDemoDisplayPrice=function(d){return (d&&d.size==="Enterprise"&&!d.priceSuffix)?2500:d.price;};

;

(function(){
"use strict";
/* ============================================================
   EDIT EVERYTHING IN ONE PLACE — data arrays below.
   Paste real links/prices/videos/testimonials here only.
   ============================================================ */
var SITE_CONFIG = {
  email: "iyanudaviddigitalrevenues@gmail.com", /* primary business email */
  alternateEmail: "iyanustandardteckhome@gmail.com",
  thirdEmail: "adebowaleiyanuoluwa9@gmail.com",
  xLink: "https://x.com/revenuesystemss",
  facebookLink: "https://www.facebook.com/davideiyanuadebowale",
  contraLink: "https://contra.com/iyanu_standard_teck_hom_55jlld3v",
  leadFormResponseUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdRBGswiDuAtsvsmM_GDTzb3ZjSa_QZYneX54zvFj9uN79NTw/formResponse", /* background form pipe (entry IDs verified from the public form) */
  whatsappLink: "https://wa.me/2347040542213",
  bookingLink: "", /* Calendly / Google Calendar booking link */
  paymentLinks: { monthly:"", sixMonths:"", yearly:"" }, /* Stripe Payment Links / PayPal */
  socials: { "X @revenuesystemss":"https://x.com/revenuesystemss", "Facebook":"https://www.facebook.com/davideiyanuadebowale", "Hire me on Contra":"https://contra.com/iyanu_standard_teck_hom_55jlld3v", "TikTok @revenuesystemsss":"https://www.tiktok.com/@revenuesystemsss", "YouTube · Quiet Systems Explains":"https://www.youtube.com/@QuietSystemsExplains", "YouTube · Uncaged Mind Films":"https://www.youtube.com/@uncagedmindfilms", "YouTube · CineCombat Channel":"https://www.youtube.com/@CineCombatChannel", "YouTube · Science In Cross Section":"https://www.youtube.com/@ScienceInCrossSection", "YouTube · Reel Revealed Shorts":"https://www.youtube.com/@ReelRevealedShorts", "YouTube · AI Shortcut Lab":"https://www.youtube.com/@AIShortcutLab-b", "YouTube · The Performance Labs HQ":"https://www.youtube.com/@ThePerformanceLabsHQ" }
};
var CORE_ITEMS = {"web": ["Business Website Design", "Business Website Development", "Website Redesign", "Landing Page Design", "Sales Page Design", "Lead Generation Landing Pages", "Service-Based Business Websites", "Portfolio Website Design", "E-commerce Website Setup", "Website Mobile Responsiveness", "Website Layout Improvement", "Website Navigation Optimization", "Website Content Updates", "Website Functionality Improvements", "Website Troubleshooting", "Website Speed Improvement", "WordPress Website Setup", "Wix Website Design", "Wix Studio Website Design", "Shopify Store Setup & Basic Customization"], "maint": ["Website Maintenance", "Website Management", "Website Content Updates", "Website Troubleshooting", "Website Error Fixes", "Website Performance Checks", "Website Functionality Testing", "Website Quality Assurance", "Website Backup Coordination", "Website Updates", "Website Redesign Consultation", "Ongoing Website Support", "Website Launch Assistance", "Basic Website Security & Update Checks"], "email": ["Email Marketing Strategy", "Email Campaign Setup", "Promotional Email Campaigns", "Email Newsletter Creation", "Welcome Email Sequences", "Customer Onboarding Emails", "Lead Nurturing Emails", "Customer Re-engagement Campaigns", "Customer Retention Emails", "Email List Management", "Email List Segmentation", "Email Subscriber Management", "Email Template Design", "Email Copywriting", "Email Campaign Scheduling", "Email Marketing Automation", "Abandoned Cart Email Campaigns", "Customer Follow-Up Emails", "Email Campaign Performance Reporting", "Email Signup Form Integration"], "auto": ["Business Workflow Automation", "Lead Capture Automation", "Lead Management Automation", "Automated Customer Follow-Ups", "Missed Inquiry Follow-Up Systems", "Automated Welcome Messages", "Customer Onboarding Automation", "Appointment Reminder Automation", "Booking & Inquiry Automation", "Form Submission Notifications", "Customer Notification Systems", "Email Follow-Up Automation", "Lead Nurturing Automation", "Customer Re-engagement Automation", "Registration Automation", "Inquiry Routing Automation", "Basic CRM Workflow Automation", "Customer Feedback Collection Automation", "Automated Newsletter Delivery", "Repetitive Administrative Task Automation"], "seo": ["On-Page SEO", "Basic Technical SEO Checks", "Website SEO Audits", "Website Content Optimization", "Title & Meta Description Optimization", "Heading Structure Optimization", "Image Alt Text Optimization", "Internal Linking Improvements", "Search Visibility Improvements", "Generative Engine Optimization (GEO)", "Website Content Discoverability", "SEO-Friendly Landing Pages"], "lead": ["Lead Generation Strategy", "Lead Capture Form Design", "Lead Generation Landing Pages", "Website Conversion Audits", "Customer Journey Optimization", "Call-to-Action Optimization", "Inquiry Form Optimization", "Lead Follow-Up System Setup", "User Experience Improvements", "Lead Conversion Process Improvements", "Website Revenue Opportunity Audits", "Lead Nurturing Strategy", "Customer Retention Strategy"], "analytics": ["Website Analytics Setup", "Google Analytics 4 Basic Setup", "Website Traffic Monitoring", "Conversion Tracking Setup", "Form Submission Tracking", "Campaign Performance Tracking", "Email Campaign Analytics", "Website Performance Reporting", "Traffic Source Analysis", "Basic Marketing Performance Reports"], "consult": ["Website Improvement Consultation", "Digital Presence Audits", "Business Website Assessment", "Email Marketing Consultation", "Business Automation Consultation", "Lead Generation Consultation", "Customer Journey Assessment", "Digital Revenue System Planning", "Website Improvement Recommendations", "Digital Marketing Strategy Consultation"]};
var SERVICES = [
{id:"web",icon:"WEB",stage:"Convert",title:"Website Design & Development",
 problem:"Visitors land on a slow, confusing or outdated site and leave without enquiring — you pay for traffic that never becomes customers.",
 money:"A fast, mobile-first site with clear offers turns more existing visitors into enquiries, bookings and sales. Every visit works harder.",
 before:"Pretty homepage, few enquiries, phone visitors bounce.",
 after:"Clear services, one-tap contact/booking, visitors become customers.",
 items:CORE_ITEMS.web},
{id:"maint",icon:"FIX",stage:"Keep it earning",title:"Website Maintenance & Support",
 problem:"Updates, errors and slow pages quietly cost sales — and fixing them eats your week.",
 money:"Your site stays fast, secure and selling while you run the business. Downtime income loss and DIY hours saved.",
 before:"Broken forms, slow pages, “I'll fix it later”.",
 after:"Checked, updated, backed up — earning without your attention.",
 items:CORE_ITEMS.maint},
{id:"email",icon:"@",stage:"Reactivate & retain",title:"Email Marketing",
 problem:"Past customers forget you; new leads go cold; carts are abandoned with no follow-up.",
 money:"Welcome, re-engagement, retention and abandoned-cart emails produce repeat income from people who already trust you — no new ad spend.",
 before:"A customer list sitting unused in a spreadsheet.",
 after:"Campaigns bringing old buyers back every month.",
 items:CORE_ITEMS.email},
{id:"auto",icon:"⚡",stage:"Automate",title:"Business Automation",
 problem:"Enquiries wait days, appointments are forgotten, staff repeat the same admin daily.",
 money:"Instant follow-ups, reminders and routing recover sales lost to slow replies and no-shows, and save staff hours weekly.",
 before:"Missed enquiries, no-shows, manual chasing.",
 after:"Every lead answered in minutes, automatically.",
 items:CORE_ITEMS.auto},
{id:"seo",icon:"SEO",stage:"Attract",title:"SEO & Online Visibility",
 problem:"Customers search Google — and ask AI — and find your competitors first.",
 money:"SEO + GEO (AI-search visibility) brings free, compounding traffic from buyers with intent, instead of renting every click.",
 before:"Invisible on Google and in AI answers.",
 after:"Found first by people ready to buy.",
 items:CORE_ITEMS.seo},
{id:"lead",icon:"LEAD",stage:"Capture & convert",title:"Lead Generation & Conversion",
 problem:"Traffic arrives but forms, offers and journeys leak — visitors leave without a trace.",
 money:"Better landing pages, lead magnets, CTAs and follow-up convert a higher share of existing traffic, so growth needs no extra ads.",
 before:"Visitors come and go anonymously.",
 after:"Visitors become named leads you can follow up.",
 items:CORE_ITEMS.lead},
{id:"analytics",icon:"DATA",stage:"Measure & grow",title:"Analytics & Tracking",
 problem:"You spend on marketing without knowing what actually produces income.",
 money:"GA4, conversion and campaign tracking stops wasted spend and doubles down on what earns.",
 before:"Guessing which marketing works.",
 after:"Every campaign judged by revenue, not likes.",
 items:CORE_ITEMS.analytics},
{id:"consult",icon:"PLAN",stage:"Plan it right",title:"Business Digital Consultation",
 problem:"Too many tools, tactics and opinions — money spent in the wrong order.",
 money:"A plain-language audit and prioritised plan means you only buy what returns income, saves money or keeps customers.",
 before:"Random spending, unclear priorities.",
 after:"A sequenced plan: highest-impact fix first.",
 items:CORE_ITEMS.consult},
{id:"chatbots",icon:"BOT",stage:"Answer 24/7",title:"Chatbots",
 problem:"Visitors ask questions at night and weekends; by morning they've bought elsewhere.",
 money:"A website/WhatsApp chatbot answers instantly, captures leads, books appointments and hands hot prospects to you — sales while you sleep.",
 before:"After-hours questions unanswered, leads lost.",
 after:"Instant answers and captured leads, 24/7.",
 items:["Website Chatbot Setup","WhatsApp Chatbot","Lead Capture Chat Flows","Appointment Booking Bot","FAQ Automation","Human Handoff Routing","Chatbot + CRM Integration"]},
{id:"assistants",icon:"AI",stage:"Save hours",title:"Business Assistants",
 problem:"You and your team drown in repetitive admin: replies, summaries, scheduling, follow-ups.",
 money:"AI business assistants draft replies, summarise enquiries, prepare follow-ups and organise your day — hours back for revenue work.",
 before:"Owner doing admin until midnight.",
 after:"Assistant handles routine; you handle growth.",
 items:["AI Email Assistant","Enquiry Summaries","Follow-Up Drafting","Calendar & Scheduling Help","Document & Report Drafting","Customer Reply Templates","Internal Knowledge Assistant"]},
{id:"aivideo",icon:"VID",stage:"Attract & sell",title:"Faceless UGC / Commercial AI Videos",
 problem:"Ads and social content are expensive and slow; your offer never gets seen or believed.",
 money:"Realistic commercial ads, breathtaking faceless UGC, product videos and unboxings — handled end to end (hook, script, voice, captions, editing) and built hook → problem → desire → proof → CTA so they convince and convert on TikTok, Reels, Shorts and YouTube, while reminding past customers to return.",
 before:"No video, invisible on social feeds.",
 after:"A library of selling videos, posted consistently.",
 items:["Faceless UGC Videos","Commercial AI Ads","Product Unboxing UGC","Testimonial Videos","Automated YouTube Channels","Short-Form Ad Hooks","Video Content Systems"]},
{id:"social",icon:"SOC",stage:"Stay top of mind",title:"Social Media Management & Automation",
 problem:"Posting is inconsistent, messages go unanswered, followers never become customers.",
 money:"Planned content, automated posting and DM follow-up keep you visible between purchases and turn followers into enquiries.",
 before:"Random posts, silent inbox, no sales path.",
 after:"Consistent presence that feeds leads and repeat sales.",
 items:["Content Planning","Automated Posting","DM & Comment Follow-Up","Social Lead Capture","Reels/Shorts Systems","Profile Optimisation","Monthly Content Reports"]},
{id:"ghl",icon:"GHL",stage:"All-in-one CRM",title:"GoHighLevel (GHL) Setup",
 problem:"Leads, messages, bookings and reviews scattered across five tools — follow-up falls through cracks.",
 money:"GHL pipelines, automations, calendars and review requests in one place mean no lead is forgotten and past customers get reactivated systematically.",
 before:"Sticky notes, missed follow-ups, lost leads.",
 after:"One pipeline: every lead tracked to revenue.",
 items:["GHL Account Setup","CRM Pipelines","Workflow Automations","Booking Calendars","Review Automation","Reactivation Campaigns","Forms, Funnels & Landing Pages"]},
{id:"kajabi",icon:"KAJ",stage:"Sell knowledge",title:"Kajabi Setup",
 problem:"Your expertise could be a course or membership, but the tech stops you launching.",
 money:"Kajabi courses, coaching, community and email in one platform turn knowledge into recurring income and keep students renewing.",
 before:"Expertise sold once, by the hour.",
 after:"Course + membership income, renewing monthly.",
 items:["Kajabi Site Setup","Course Build & Upload","Membership Offers","Sales Pages & Checkout","Email Sequences","Community Setup","Launch Support"]},
{id:"magnets",icon:"FREE",stage:"Capture leads",title:"Lead Magnets",
 problem:"Visitors aren't ready to buy today, so they leave and you can never reach them again.",
 money:"A valuable free checklist, guide, calculator or quiz exchanges value for contact details — building a list you can sell to for years.",
 before:"Anonymous traffic, gone forever.",
 after:"A growing list of warm, named leads.",
 items:["Lead Magnet Strategy","Checklists & Guides","Calculators & Quizzes","Landing Pages","Delivery Automation","Nurture Sequences","Lead Magnet Design"]},
{id:"digital",icon:"SHOP",stage:"Recurring income",title:"Digital Products",
 problem:"Income stops when you stop working; nothing sells while you sleep.",
 money:"Ebooks, templates, courses and toolkits sell repeatedly with near-zero delivery cost — and give past customers new things to buy.",
 before:"Only selling your time.",
 after:"Products selling daily, customers returning.",
 items:["Digital Product Strategy","Ebooks & Guides","Template Packs","Online Courses","Sales Pages & Checkout","Launch Campaigns","Upsells & Bundles"]},
{id:"engineers",icon:"ENG",stage:"Build the platform",title:"Hire-Engineers App / Platform",
 problem:"People need trusted engineers; engineers need clients; matching them is slow and risky.",
 money:"A platform where customers hire vetted engineers — profiles, booking, payments, reviews — earns commission on every job and retains both sides with repeat hiring.",
 before:"Word-of-mouth hiring, no trust system.",
 after:"Bookable engineers, reviews, repeat jobs, commission income.",
 items:["Platform Strategy & MVP","Engineer Profiles & Vetting","Search & Booking","Payments & Commission","Reviews & Trust System","Customer Retention Flows","Admin Dashboard"]}
];

/* PROOF BY SERVICE: exactly one strongest, honestly labelled proof project
   for every service category. DEMO/Concept items demonstrate capability;
   they are not client work and claim no results. */
var SERVICE_PROOF=[
{id:"web",label:"Real client work",title:"Apoclu — Premium Fitness Coaching Platform",built:"A complete brand and web platform for personalised lifestyle and fitness coaching, with program tiers, e-commerce paths, client stories and a premium dark design with orange membership calls to action.",features:["3 / 6 / 12-month program tiers with clear pricing","Coaching packages and merchandise e-commerce paths","Service breakdown, onboarding and testimonial showcase","Full-page view and the client's own testimonial on the case study"],income:"Premium positioning and one clear membership path help visitors choose a higher-value program instead of comparing on price alone.",retention:"Program tiers, onboarding and community/story proof give clients a reason to renew and stay inside the coaching system.",nav:"work",scroll:"apoclu-fitness-coaching",view:"View the Apoclu platform",visual:{kind:"image",srcKey:"apoclu-fitness-poster",alt:"Apoclu premium fitness coaching platform hero",head:"Real client platform"}},
{id:"maint",label:"DEMO",title:"DEMO — Website Care Report & Fix Queue",built:"A labelled sample monthly care deliverable showing how updates, backups, speed, forms and small improvements are checked, prioritised and reported in plain language.",features:["Update, security and backup status in one report","Broken-form and error fix queue, ranked by revenue risk","Speed and mobile functionality checks","Content/layout improvement list for the next cycle"],income:"Working forms, fast pages and current offers protect enquiries and sales that a neglected site quietly loses.",retention:"Returning customers find a current, trustworthy business instead of stale pages, broken links or a site that looks abandoned.",nav:"maintenance",scroll:"maint-scope-h",view:"See maintenance scope & plans",visual:{kind:"flow",head:"Sample care report · DEMO",steps:["Checks completed: updates · backup · forms","Fix first: anything blocking enquiries","Improve next: speed · content · layout","Plain-language report to the owner"]}},
{id:"email",label:"DEMO",title:"DEMO — Welcome + Win-Back Email Sequence Project",built:"Four readable template sequences — Win-Back, Welcome, Clinic Patient Reactivation and Abandoned Enquiry Follow-Up — with subject lines, timing and example details ready to rewrite in a client's voice.",features:["12 template emails across 4 sequences","Day-by-day timing for each sequence","Example name, result and offer details in every message","Income and retention job explained under every sequence"],income:"Past customers and silent enquiries receive a timely reason to reply, book or buy again without new ad spend.",retention:"Welcome and check-in messages make customers feel looked after, while a polite close keeps non-buyers warm instead of annoyed.",nav:"systems",scroll:"email-showcase",view:"Read the email sequences",visual:{kind:"flow",head:"Template sequences · DEMO",steps:["Welcome: safe hands → first win → next step","Win-back: check-in → reason to return → polite close","Clinic: progress check → maintenance → easy booking","Enquiry: instant answer → doubt removed → last call"]}},
{id:"auto",label:"Personal project",title:"AI Order & Customer Communication Automation (n8n)",built:"A built and filmed n8n workflow: a new order triggers payment routing, the right customer email, status checks, sheet updates, AI follow-up drafting and a logged record.",features:["Google Sheets order trigger","Card / Cash on Delivery / Wallet routing","Gmail updates matched to payment type","AI Agent follow-ups with every action logged"],income:"Customers get instant, correct next steps, so fewer orders stall, fewer questions pile up and more buyers complete the journey.",retention:"Reliable order updates build the trust that turns a first purchase into a second one.",nav:"work",scroll:"ai-order-automation",view:"Watch the workflow run",visual:{kind:"image",srcKey:"ai-order-automation-poster",alt:"n8n workflow canvas for the AI order automation",head:"Built workflow · watch it run"}},
{id:"seo",label:"Personal project",title:"The Revenue System — SEO & GEO Foundation",built:"The search and AI-visibility foundation of this website: service and industry pages, answer-first FAQs, structured data, internal linking, articles and a GEO checklist visitors can inspect.",features:["Dedicated service and industry landing pages","FAQ and structured-data foundations","Blog/Insights articles built from buyer questions","AI-visibility checklist: profile, reviews, citable answers"],income:"Buyers searching Google — or asking an AI assistant — can find and understand the offer before a competitor captures the enquiry.",retention:"Useful articles, clear service pages and review paths keep past customers and referrers able to find, check and recommend the business.",nav:"seo-geo",scroll:"geo-checklist",view:"Open the SEO/GEO checklist",visual:{kind:"flow",head:"This website · personal project",steps:["Service pages matched to buyer searches","Answers structured for Google and AI","Articles that compound visibility","Reviews and profile kept current"]}},
{id:"lead",label:"Personal project",title:"Revenue System Open Site + Path Chooser",built:"The live lead-capture system on this open site: browsing needs no form, and a short optional in-site welcome/Free Revenue Audit form, personalised safe-hands message, idea/explore routing, service and demo matching, and background lead capture for personal follow-up.",features:["Two-step in-site form — no detour to an external form","Qualified/nurture tagging behind the scenes","Path Chooser matches ideas to services and demos","Welcome message with a clear next step and Free Audit"],income:"Anonymous visitors become named, understood enquiries with their challenge and revenue context attached, ready for a relevant offer.",retention:"The welcome experience reassures new leads immediately and routes them into follow-up instead of leaving them to go cold.",nav:"path-chooser",scroll:"pcHome",view:"Try the Path Chooser",visual:{kind:"flow",head:"Live on this site · personal project",steps:["Visitor tells us about the business","Safe-hands welcome, personalised","Idea or explore path chosen","Matched service, demo and next step"]}},
{id:"analytics",label:"DEMO",title:"DEMO — Revenue Dashboard & Tracking Map",built:"A clearly labelled sample dashboard showing the few numbers that matter — enquiries, bookings, conversion paths, reactivated customers and campaign source — plus where each event is tracked.",features:["Sample dashboard with revenue-first metrics","Form, booking, WhatsApp and checkout event map","Traffic-source and campaign comparison view","Plain-language monthly reporting structure"],income:"Spend moves toward the pages, campaigns and follow-ups that produce enquiries and sales, instead of guesses and vanity metrics.",retention:"Repeat purchases, reactivations and returning-customer revenue are measured separately, so retention work gets credit and budget.",nav:"analytics",scroll:"sample-dashboard",view:"Open the sample dashboard",visual:{kind:"flow",head:"Sample dashboard · DEMO",steps:["Enquiries and bookings by source","Conversion path: visit → lead → sale","Reactivated and repeat revenue","One decision list for next month"]}},
{id:"consult",label:"DEMO",title:"DEMO — Sample Revenue Roadmap",built:"A labelled sample audit and roadmap for a fictional clinic, showing the leak map, install order, scope shape and measurement plan a consultation produces.",features:["Revenue leaks ranked by impact and effort","Install order across website, email, automation and tracking","Starter / Growth / Scale scope inside the approved anchor","Measurement plan tied to income and retention"],income:"Money is spent in the right order: the highest-impact fix first, distractions parked, and no tool bought before the path it serves exists.",retention:"Past-customer records, follow-up and loyalty are audited as revenue assets, not afterthoughts.",nav:"sample-audit",scroll:null,view:"Read the sample roadmap",visual:{kind:"flow",head:"Fictional clinic sample · DEMO",steps:["01 Leak map — what matters first","02 Install order — sequenced fixes","03 Scope + price anchor in writing","04 Measurement — proof it worked"]}},
{id:"chatbots",label:"Personal project",title:"Revenue Assistant — This Site's Automated Chat",built:"The automated assistant running on this website: it explains all 17 services, pricing, membership and proof, captures audit leads in chat, and hands hot prospects to Iyanu on WhatsApp or email.",features:["Answers from the same service and pricing data as the site","Clearly labelled automated — never pretending to be human","In-chat Free Revenue Audit lead capture","WhatsApp/email human handoff with context"],income:"After-hours visitors get instant answers and a next step instead of leaving to buy from whoever replies first.",retention:"Returning visitors can ask, book and re-enter the follow-up system at any hour, with their context preserved for Iyanu.",nav:"chatbots",scroll:null,view:"See chatbot packages & demos",visual:{kind:"flow",head:"Live on this site · personal project",steps:["Visitor asks at any hour","Instant service, price and proof answers","Audit details captured in chat","Human handoff to Iyanu"]}},
{id:"assistants",label:"DEMO",title:"DEMO — AI Operations Assistant Desk",built:"A labelled sample assistant workflow: enquiries are summarised, replies and follow-ups drafted, scheduling prepared and documents organised — with the owner approving anything customer-facing.",features:["Enquiry summary with urgency and next action","Reply and follow-up drafts in the owner's voice","Calendar and document preparation checklist","Human approval before anything sends"],income:"The owner spends hours on sales, delivery and growth instead of inbox admin, while hot enquiries still move fast.",retention:"No customer waits forgotten: follow-ups, reminders and check-ins are prepared on schedule and approved in minutes.",nav:"business-assistants",scroll:null,view:"See assistant engagement models",visual:{kind:"flow",head:"Sample workflow · DEMO",steps:["Enquiry arrives → assistant summarises","Draft reply + follow-up prepared","Owner approves in one tap","Customer answered, record updated"]}},
{id:"aivideo",label:"DEMO",title:"DEMO — AI Video Showcase (10 Videos)",built:"Ten labelled DEMO videos created end to end: nine DEMO ads for fictional brands — four faceless UGC / commercial demos (Lumea Glow Serum, PulseWave Pro, Velours Noir, Saffron & Smoke) and five AI-generated service and product ads (RevivePhysio clinic booking, GlowChair Salon reminders, RapidFix Plumbing quotes, AeroBrew coffee maker, PeakForm Coaching app) — plus one AI entertainment concept, Iyanu & Jett DJing a \u201990s warehouse rave (not a real event). Hook, script, voiceover, captions, in-scene branding and branded end cards on the ads — press play on any of them in the Video Library.",features:["10 playable DEMO videos, vertical 9:16","Clinic, salon, home-services, product, coaching and AI entertainment formats","Script, voiceover, captions and editing handled end to end","Built hook \u2192 problem \u2192 desire \u2192 proof \u2192 one CTA"],income:"Selling content without a camera, studio or on-camera talent turns attention into enquiries, bookings and product interest — each hook names the leak, each close sells the fix.",retention:"Reminder, rebooking and reorder angles give past customers a reason to return, and a series format keeps the brand in the feed between visits.",nav:"videos",scroll:"video-ads-demos",view:"Watch the DEMO ads",visual:{kind:"image",src:"media/image-56f2873c.webp",alt:"DEMO AI video ad poster for RevivePhysio, a fictional clinic brand",head:"DEMO showcase \u00b7 10 videos"}},
{id:"social",label:"Personal project",title:"Seven-Channel Faceless Content Operation",built:"My own content system across seven live YouTube channels, supported by the four-pillar calendar on this site: Proof, Teach, Offer and Behind the Scenes, with faceless video in the teaching slots.",features:["Seven live automated YouTube channels","Sample 7-day calendar with one CTA per post","Faceless AI video production for daily slots","Every post points to a list, booking or offer"],income:"Consistent proof and teaching content keeps the business visible between purchases and turns followers into enquiries.",retention:"A recognisable weekly rhythm keeps past customers close, reminded and ready to return or refer.",nav:"systems",scroll:"social-system",view:"See the content system",visual:{kind:"flow",head:"Own channels · personal project",steps:["Proof — trust before the offer","Teach — authority that compounds","Offer — one clear next step","Behind the scenes — people buy from people"]}},
{id:"ghl",label:"DEMO",title:"DEMO — GoHighLevel CRM Pipeline & Follow-Up Workflow",built:"A labelled sample GHL build: capture funnel, pipeline stages, instant reply, quote follow-up, booking reminders, review requests and a past-customer reactivation campaign in one CRM.",features:["Pipeline: new → contacted → quoted → booked → won","Instant enquiry reply and owner alert","No-show rescue and review automation","Reactivation campaign for lapsed customers"],income:"Every lead is answered fast and followed up until it books, replies or opts out — revenue stops leaking between tools and inboxes.",retention:"Reminders, reviews and scheduled reactivation keep customers returning and referring from the same system.",nav:"services",scroll:"ghl",view:"See the GHL setup scope",visual:{kind:"flow",head:"Sample pipeline · DEMO",steps:["New enquiry → instant reply","Quote sent → automatic follow-up","Booked → reminders cut no-shows","Past customer → reactivation invite"]}},
{id:"kajabi",label:"DEMO",title:"DEMO — Kajabi Course & Membership Funnel",built:"A labelled sample Kajabi build: sales page, checkout, course modules, onboarding sequence, community and renewal/win-back emails arranged as one membership revenue system.",features:["Course modules with drip and completion path","Membership tiers and renewal-friendly pricing display","Onboarding emails that prevent refund confusion","Community and lapsed-student win-back sequence"],income:"Expertise becomes a packaged product that can sell and renew without selling every hour personally.",retention:"Progress nudges, community value and win-back messages keep students subscribed between launches.",nav:"services",scroll:"kajabi",view:"See the Kajabi setup scope",visual:{kind:"flow",head:"Sample funnel · DEMO",steps:["Sales page sells the transformation","Checkout → instant onboarding","Lessons + community keep momentum","Renewal and win-back sequences"]}},
{id:"magnets",label:"Personal project",title:"Bring-Customers-Back Scorecard",built:"A live free lead magnet on this site: 12 questions, a score out of 24, the weakest revenue leaks named, and a downloadable report that routes the visitor to the right next step.",features:["12-question scored diagnostic","Personalised weakest-leak results","Downloadable/printable report","Free insight first, paid build only where it fits"],income:"Visitors who are not ready to buy exchange contact details for useful insight, building a warm list that can be sold to for years.",retention:"The scorecard teaches past and current customers what to fix next, keeping the business top of mind between purchases.",nav:"digital-products",scroll:"scorecard",view:"Try the free Scorecard",visual:{kind:"flow",head:"Live free tool · personal project",steps:["12 questions, honest answers","Score out of 24","Weakest leaks named plainly","Report + calm next step"]}},
{id:"digital",label:"Personal project",title:"Reactivation Toolkit — Digital Product Ladder",built:"My own digital product system: free Scorecard, $47 founding Reactivation Toolkit with sample chapter and workbook, industry kits, and the Bring Customers Back cohort — ordered personally by WhatsApp/email with manual delivery after payment.",features:["Toolkit contents, sample chapter and workbook sample","12 win-back messages, 3 shown in full","Industry kits for clinics, salons, restaurants, e-commerce and coaches","Honest founding labels — no invented sales claims"],income:"A product ladder sells repeatedly with low delivery cost and gives buyers a paid first step before done-for-you work.",retention:"Toolkits, kits and cohort lessons give past customers new value to buy and reasons to stay in the community.",nav:"reactivation-toolkit",scroll:"toolkit-sample-chapter",view:"Read the Toolkit sample",visual:{kind:"flow",head:"Own product ladder · personal project",steps:["Free Scorecard — insight first","$47 Toolkit — do it yourself","Industry kits — pre-written for your world","Cohort + done-for-you when ready"]}},
{id:"engineers",label:"Concept",title:"Concept — Hire-Engineers Marketplace",built:"A designed platform concept with a live waitlist page: vetted engineer profiles, search and booking, payments and commission, reviews and trust checks, and repeat-hiring retention flows.",features:["Engineer profiles and vetting structure","Search, booking and job-matching flow","Payments, commission and review system design","Waitlist capture for businesses and engineers"],income:"Commission on every matched job, with both sides returning because hiring through the platform is faster and safer than word of mouth.",retention:"Reviews, saved engineers and repeat-job prompts keep businesses and engineers hiring inside the platform.",nav:"engineers",scroll:"engineers-waitlist",view:"See the concept & waitlist",visual:{kind:"flow",head:"Concept · waitlist open",steps:["Business posts the job","Vetted engineers matched","Book, pay and review in-platform","Repeat hiring without starting over"]}}
];
function proofForService(id){return SERVICE_PROOF.filter(function(p){return p.id===id;})[0];}
var PORTFOLIO = [
{repo:"ghl-clinic-missed-call-text-back",cat:"Automations / GoHighLevel for Clinics",liveWork:true,tag:"Service demo — watch",title:"I Will Set Up GoHighLevel Missed-Call Text-Back and Reminders for Clinics",result:"Service demo — watch the 40-second video: missed call, instant text-back + booking link, patient books, reminders. Not a client result; no outcomes claimed.",desc:"A labelled service demo of the GoHighLevel clinic follow-up system I set up: missed patient calls trigger an instant text-back with a booking link, patients book from their phone, and automatic reminders help protect appointments and bring patients back. Order the setup on Fiverr or start with the free audit.",meta:["GoHighLevel","Clinics","Missed-call text-back","Reminders"],live:"#work",scroll:"ghl-clinic-missed-call-text-back",liveLabel:"Watch the service demo"},
{repo:"stridewell-physiotherapy-demo",cat:"Web Design / Physiotherapy Clinic",liveWork:true,tag:"DEMO — live",title:"StrideWell — Physiotherapy Clinic Website (DEMO)",result:"DEMO — open the live demo: invented physiotherapy clinic, demo services, prices and team roles, no patients or results claimed. Starting from $1,500; members save 30%.",desc:"Brand-new sale-ready DEMO physiotherapy website: condition finder with red-flag guidance, services and demo prices, multi-step booking enquiry, patient guide, reminders, review requests and reactivation. Income: booked assessments. Retention: follow-up, reminders and consented reactivation.",meta:["Web design","DEMO","Physiotherapy"],live:"stridewell-physiotherapy-demo/",scroll:"stridewell-physiotherapy-demo",liveLabel:"Open the live DEMO"}, {repo:"fix-and-flourish-home-services-demo",cat:"Web Design / Trades & Home Services",liveWork:true,tag:"DEMO — live",title:"Fix & Flourish — Trades & Home Services Website (DEMO)",result:"DEMO — open the live demo: invented home-services firm, sample services, prices and areas, no jobs or sales claimed. Starting from $1,500; members save 30%.",desc:"Brand-new sale-ready DEMO trades website: searchable services, area checker, indicative calculator, four-step quote flow, maintenance plans, Day 0/1/3/7 follow-up, missed-call text-back and seasonal reactivation. Income: structured quote requests. Retention: maintenance plans and seasonal reminders.",meta:["Web design","DEMO","Trades"],live:"fix-and-flourish-home-services-demo/",scroll:"fix-and-flourish-home-services-demo",liveLabel:"Open the live DEMO"}, {repo:"coolcomfort-hvac-demo",cat:"Web Design / HVAC & Home Services",liveWork:true,tag:"DEMO — live",title:"CoolComfort — HVAC & Home Services Website (DEMO)",result:"DEMO — open the live demo: invented HVAC company, sample services, plans and reviews, no jobs or sales claimed. Starting from $1,500; members save 30%.",desc:"Sale-ready DEMO HVAC website: emergency booking, instant estimate, maintenance plans, review proof slots, crew recruitment, estimate follow-up and retention timeline, FAQ and labelled chat. Income: booked emergency jobs and converted estimates. Retention: maintenance renewals and lapsed-member win-back.",meta:["Web design","DEMO","HVAC"],live:"coolcomfort-hvac-demo/",scroll:"coolcomfort-hvac-demo",liveLabel:"Open the live DEMO"}, {repo:"velvet-blade-salon-barber-demo",cat:"Web Design / Salon & Barber",liveWork:true,tag:"DEMO — live",title:"Velvet & Blade — Salon & Barber Website (DEMO)",result:"DEMO — open the live demo: invented salon/barber studio, sample services, stylists, reviews and products, no bookings or sales claimed. Starting from $1,500; members save 30%.",desc:"Sale-ready DEMO salon & barber website: services/prices with filters, stylist/barber profiles, multi-step booking with demo deposit, rebooking reminders, bring-back offers, retail shop with bag, DEMO reviews, FAQ and labelled chat. Income: booked chairs with deposits. Retention: cycle-timed rebooking reminders and bring-back offers.",meta:["Web design","DEMO","Salon & barber"],live:"velvet-blade-salon-barber-demo/",scroll:"velvet-blade-salon-barber-demo",liveLabel:"Open the live DEMO"}, {repo:"savills-concept-demo",cat:"Web Design / UK Estate Agency",liveWork:true,tag:"CONCEPT — live",title:"Savills UK — Concept Website by Iyanu David (CONCEPT)",result:"CONCEPT — open the live concept: unofficial redesign, not affiliated with Savills, not client work, all listings and ranges illustrative. For sale at $1,499 exact; members save 30%.",desc:"Unofficial concept estate agency website: instant postcode valuation with slot picker, sell/buy journeys, property search and filters, saved homes, detail dialogs, one-tap WhatsApp viewing requests, local office routing, WhatsApp follow-up simulator, market insights, FAQ and concept assistant. Income: booked valuation slots and viewing requests. Retention: saved homes, insights and WhatsApp follow-up.",meta:["Web design","CONCEPT","Estate agency"],live:"savills-concept-demo/",scroll:"savills-concept-demo",liveLabel:"Open the live CONCEPT"},
{repo:"torque-haul-motors-demo",cat:"Web Design / Cars & Dump Trailer Dealership",liveWork:true,tag:"DEMO — live",title:"Torque & Haul Motors — Cars & Dump Trailer Dealership Website (DEMO)",result:"DEMO — open the live demo: invented dealership, sample vehicles and reviews, no sales claimed.",desc:"Sale-ready DEMO dealership website: hero search, 12 sample vehicles, search/filter/sort, detail views, favourites, 3-way compare, finance calculator, trade-in estimator, reserve/test-drive booking, price-drop/stock alerts, long-form buyer's guide, service reminders, warranty/maintenance plans and Repeat-Buyer Club. Income: qualified enquiries and reservations. Retention: alerts, reminders, plans, repeat-buyer club.",meta:["Web design","DEMO","Dealership"],live:"torque-haul-motors-demo/",scroll:"torque-haul-motors-demo",liveLabel:"Open the live DEMO"},
{repo:"northgate-private-clinic-demo",cat:"Web Design / US Private Clinic",liveWork:true,tag:"DEMO — live",title:"Northgate Private Clinic — US Private Clinic Website (DEMO)",result:"DEMO — open the live demo: invented clinic, sample providers and testimonials, no patients claimed.",desc:"Sale-ready DEMO private clinic website: 12 searchable services, 5 sample providers, five-step booking with confirmation, demo insurance checker, service-finder quiz (no diagnosis), long-form patient guide, care plans/membership, follow-up/annual/refill reminders, demo testimonials, FAQ and automated chat. Income: booked appointments and care-plan members. Retention: reminders plus membership.",meta:["Web design","DEMO","Private clinic"],live:"northgate-private-clinic-demo/",scroll:"northgate-private-clinic-demo",liveLabel:"Open the live DEMO"},
{repo:"big-farmer-usa-demo",cat:"Web Design / Farm-to-Market & Wholesale",liveWork:true,tag:"Portfolio Demo — live",title:"Big Farmer USA \u2014 A Farm-to-Market Market With Three Doors (Portfolio Demo)",result:"Portfolio Demo \u2014 open the rebuilt live demo: public portfolio demo, not a live store. No client, sales or results claimed.",desc:"A portfolio demo website for a farm-to-market produce business, rebuilt complete. It opens with a buyer-access introduction, then opens into a full market: buyers, growers and careers each get their own path, a seasonal catalogue with a demo cart, and a wholesale brief builder. Honest label: a public portfolio demo, not a live store \u2014 products and prices are illustrative samples and no real orders are taken.",meta:["Web design", "Portfolio Demo", "E-commerce"],live:"big-farmer-usa-demo/",scroll:"big-farmer-usa-demo",liveLabel:"Open the live demo"},
{repo:"big-farmer-international-demo",cat:"Web Design / International Produce Store",liveWork:true,tag:"Portfolio Demo — live",title:"Big Farmer International \u2014 One Field, More Ways to Buy (Portfolio Demo)",result:"Portfolio Demo \u2014 open the rebuilt live demo: public portfolio demo, not a live store. No client, sales or results claimed.",desc:"A portfolio demo for an international fresh-produce store serving both households and professional buyers, rebuilt complete. Retail visitors build a sample basket; trade buyers build a quote-first wholesale brief \u2014 with a market preview across six countries. Honest label: a public portfolio store demo, not a live store \u2014 products, prices and currency conversions are illustrative, with no live inventory, checkout or shipping.",meta:["Web design", "Portfolio Demo", "E-commerce"],live:"big-farmer-international-demo/",scroll:"big-farmer-international-demo",liveLabel:"Open the live demo"},
{repo:"paw-and-kin-demo",cat:"Web Design / Pet Store & Puppy Matching",liveWork:true,tag:"Portfolio Demo — live",title:"Paw & Kin \u2014 A Good Beginning. A Lifetime of Good Care. (Portfolio Demo)",result:"Portfolio Demo \u2014 open the rebuilt live demo: public portfolio demo, not a live store. No client, sales or results claimed.",desc:"A portfolio demo for a responsible puppy-matching and pet-essentials store, rebuilt complete. It pairs thoughtful puppy introductions with a companion shop and care guidance for dogs, cats and small pets. Honest label: a public portfolio demo \u2014 not a breeder, shelter, veterinarian or live retailer. Puppy profiles are illustrative and not available, and puppies are never sold through checkout.",meta:["Web design", "Portfolio Demo", "E-commerce"],live:"paw-and-kin-demo/",scroll:"paw-and-kin-demo",liveLabel:"Open the live demo"},
{repo:"commonthread-concept",cat:"Web Design / Community Arts",liveWork:true,tag:"Concept — live",title:"CommonThread — Every Scrap Has a Second Story (Concept Website)",result:"Concept — open the live concept: fictional community-arts studio, honestly labelled samples, demo-only forms. No client or results claimed.",desc:"Fictional, self-initiated YGMN STEALTH concept for an imagined neighbourhood studio where reclaimed materials become sculpture, zines, quilts and confidence: camps & classes catalogue (Salvage Sculpture Camp, Tiny Makers Studio, Teen Zine Lab, Visible Mending Circle, Family Print Day, Thread & Loom Camp), Reuse Shop with donation checker, educator kits, events and a working Support selector that fixes the original demo's crashed /support page.",meta:["Web design","Concept","Community arts","Creative reuse"],live:"commonthread-concept/",scroll:"commonthread-concept",liveLabel:"Open the live concept"},
{repo:"northstar-home-services-concept",cat:"Web Design / Home Services",liveWork:true,tag:"Concept — live",title:"Northstar Home Services — Everyday Repairs, Clearly Scoped (Concept Website)",result:"Concept — open the live concept: fictional home-repairs business, labelled sample pricing and plans, demo inquiry. No client or results claimed.",desc:"Fictional, self-initiated YGMN STEALTH concept for an imagined home-repairs business: six clearly scoped services, four-step process, sample pricing guidance, seasonal maintenance plans and a working demo inquiry builder. Values: Scope before tools, Respect the home, Plain language. The rebuild completes the original demo's service-area placeholder.",meta:["Web design","Concept","Home services","Local services"],live:"northstar-home-services-concept/",scroll:"northstar-home-services-concept",liveLabel:"Open the live concept"},
{repo:"ai-video-ads-demo-showcase",cat:"AI Videos",liveWork:true,title:"AI Video Ads — DEMO Showcase (10 Videos)",result:"DEMO — watch all ten labelled videos play in the Video Library: nine DEMO ads plus one AI entertainment concept. No sales results claimed.",desc:"Ten labelled DEMO videos: nine DEMO ads for fictional brands — RevivePhysio clinic booking, GlowChair Salon reminders, RapidFix Plumbing instant quotes, AeroBrew smart coffee maker, PeakForm Coaching app, Lumea Glow Serum faceless UGC, PulseWave Pro headphones, Velours Noir unboxing and Saffron & Smoke restaurant — plus one AI entertainment concept, Iyanu & Jett DJing a ’90s warehouse rave (not a real event). Hook, problem, desire, proof, one CTA — new income in, past customers back.",meta:["AI video ads","DEMO","Faceless UGC","Service ads"],live:"#work",scroll:"work-ai-video-ads",liveLabel:"See the DEMO showcase"},
{repo:"luxury-packaging-branding",cat:"Branding & Packaging",liveWork:true,title:"Luxury Packaging & Product Branding Collection",result:"Six black-and-gold premium beauty & fragrance brand concepts — see the SOUVERAIN coffret pictured in full above.",desc:"NOCTURNE, OBSIDIAN, VALOIS, KAVANAUGH, OMBRE and SOUVERAIN: brand name and logo styling, label and packaging design, gold foil and embossing, photorealistic mockups. Concept collection.",meta:["Branding","Packaging","Concept collection"],live:"#work",scroll:"luxury-packaging",liveLabel:"View the collection"},
{repo:"ai-order-automation-n8n",cat:"Automations",liveWork:true,title:"AI Order & Customer Communication Automation (n8n)",result:"Real workflow — watch a full execution run in the 35-second video above.",desc:"Google Sheets trigger → Switch routing by Card / Cash on Delivery / Wallet → Gmail per payment type → Merge + status check → sheet update → Groq-powered AI Agent follow-ups → logged record of every order.",meta:["n8n","AI Agent","Google Sheets + Gmail"],live:"#work",scroll:"ai-order-automation",liveLabel:"Watch the workflow"},
{repo:"visual-travel-grid",cat:"UI/UX & Motion Design",liveWork:true,title:"Visual Travel Grid — Rethinking How We Explore Destinations",result:"Concept project — watch the 6-second motion piece above: sharp focus card, progressively blurred neighbours.",desc:"Emotion-first destination browsing: 16 atmospheric titles like \u201cA Walk Between Old Trees\u201d and \u201cSnow Trails and Cabin Fire,\u201d UI designed in Figma, animations crafted in Jitter, progressive blur guiding attention by depth instead of shadows or scaling.",meta:["UI/UX","Motion design","Figma + Jitter","Concept"],live:"#work",scroll:"visual-travel-grid",liveLabel:"Watch the grid"},
{repo:"meeting-api-hero",cat:"Web Design / UI & Motion",liveWork:true,title:"Meeting API Hero — Interactive Landing Page Design Exploration",result:"Design exploration — watch the 27-second walkthrough above: animated integration connections, hover states and the Talk to a Human button morph.",desc:"A hero for a meeting API product — transcripts, recordings and metadata from every meeting platform. Google Meet, Zoom, Teams and Slack icons connected by animated lines into one API, keyword highlighting, orbiting icons around a soft blue sphere, dual CTAs: Starting for Free / Talk to a Human.",meta:["Web design","UI & motion","Micro-interactions","Design exploration"],live:"#work",scroll:"meeting-api-hero",liveLabel:"Watch the exploration"},
{repo:"apoclu-fitness-coaching",cat:"Web Design / E-commerce & Coaching Platforms",liveWork:true,title:"Apoclu — Personalized Lifestyle and Fitness Coaching Platform",result:"Premium coaching platform — watch the hero reveal and the Blueprint services walkthrough above: dark premium design, orange Become a Member CTAs.",desc:"Complete brand and web platform with e-commerce for coaching packages and merchandise, 3 / 6 / 12-month program tiers, interactive service breakdown (Fitness Coaching, Lifestyle Assessments, Nutrition, Accountability), client story showcase, apparel section and exact tiers — Peak Performance $3,600 / 12 months, Strength & Endurance $2,400 / 6 months, 90-Day Reset $1,500 / 3 months — plus a scrollable full-page view and the client's own testimonial.",meta:["Web design","E-commerce","Coaching platform","Premium brand"],live:"#work",scroll:"apoclu-fitness-coaching",liveLabel:"Watch the platform"},
{repo:"crypto-scratchers",cat:"Web3 / Web App Development",liveWork:true,title:"Crypto Scratchers — Web3 Scratch-Card Platform",result:"Live platform governed by TICKO — transparent RNG with publicly published hashes, open code mechanics, immutable unique tickets and single-claim prizes.",desc:"A Web3 scratch-card platform built around verifiable fairness: secure-RNG draws with published hashes, publicly accessible code mechanics, a database that stores every ticket and verifies no two are identical, and prize cross-referencing so each prize is claimed only once. Governed by TICKO, a mission-driven decentralized organization.",meta:["Web3","Web app","Gaming / prize platform","DAO governance"],live:"#work",scroll:"crypto-scratchers",liveLabel:"View the platform"},
{repo:"nexproto-product-development-agency",cat:"Web Design / Agency Websites",liveWork:true,title:"Nexproto — Product Development Agency Website",result:"Clean, futuristic, trustworthy — watch the 9-second hero walkthrough and scroll the full page above: pill navigation, lime-green Start Your Project CTAs, rotating green 3D spiral.",desc:"A full-service product development agency website, designed in Figma, that helps innovators turn ideas into market-ready products from concept to distribution: one-line hero promise (From Idea to Market - We Build, Scale, and Launch Your Product), From Idea to Launch 4-step process, Solutions for Every Stage (Design & CAD, Prototyping & Manufacturing, Branding & Marketing, Distribution & Fulfillment), community stories, FAQ and final CTA — with objective, process and problem-solved sections and a scrollable full-page view.",meta:["Web design","Agency website","3D hero visual","B2B"],live:"#work",scroll:"nexproto-product-development-agency",liveLabel:"Watch the hero"},
{repo:"peakflow-digital-healthcare-saas",cat:"Healthcare / SaaS Web Design",liveWork:true,title:"Peakflow Digital — Complete Healthcare SaaS Landing Page",result:"Live U.S. healthcare SaaS platform — watch the 21-second scroll-through above: cream hero, blue italic accents, physician network to pharmacy fulfillment.",desc:"A modern, trustworthy, conversion-driven landing page for a U.S.-based SaaS platform helping healthcare entrepreneurs start and scale direct-to-consumer brands: Start or Scale Your Direct to Customer Healthcare Brand hero, three Who Are We pillars, a 3-step ecosystem (intake & prescription validation, pharmacy fulfillment, packaging/shipping/tracking), Storefront / Prescriber / Prescription / Consultation services, Why Choose Us, FAQs and contact — HIPAA-compliant intake and licensed prescriber/pharmacy networks made simple.",meta:["Healthcare","SaaS landing page","Telehealth / pharmacy","Live"],live:"#work",scroll:"peakflow-digital-healthcare-saas",liveLabel:"Watch the scroll-through"},
{repo:"monokai-premium-camera-landing",cat:"Product Landing Page / E-commerce Design",liveWork:true,title:"Monokai — Premium Camera Landing Page Design",result:"Landing page design — watch the 3-second hero reveal above: the all-metal rangefinder breaks through giant TIMELESS EXPERIENCE serif type on dark leather.",desc:"A captivating product landing page for Monokai cameras that celebrates the artistry of photography and builds desire for a camera that captures stories, not just images: typography-driven hero, leather texture system echoing the camera body, story-first positioning (Why Monokai Is Different), all-metal body craft proof card, and dual BUY NOW / EXPLORE SPECS conversion paths — premium brand positioning, visual hierarchy for craftsmanship, conversion strategy for high-value product sales, responsive across devices. Design challenges solved: differentiating in a crowded camera market through emotional storytelling, building desire for premium pricing through craftsmanship and durability, and balancing product focus with brand story. Key features, visual strategy (dark, sophisticated, premium and artistic), tools (Figma, product photography integration, typography hierarchy, conversion optimization, brand storytelling), business impact and target audience — serious photographers, creative professionals and enthusiasts who value emotional connection to their tools — are detailed in the full article.",meta:["Product landing page","Premium DTC","Typography-driven","Figma","E-commerce design"],live:"#work",scroll:"monokai-premium-camera-landing",liveLabel:"Watch the hero"},
{repo:"fung-rui-global-inspection-sourcing",cat:"B2B / Logistics & Trade Web Design",liveWork:true,title:"Fung & Rui — Global Inspection & Sourcing Experts Website",result:"Live B2B trade website — watch the 6-second hero reveal above: orange gradient authority headline, persistent Request a Quote CTA and container-port photography revealing in panels.",desc:"A dark, confident B2B website for Fung & Rui Hong Kong Limited, global inspection and sourcing experts, designed to make international trade feel controlled, credible and simple: one-line authority headline, design-to-delivery promise, dual Request a Quote / Explore Services CTAs, animated hero reveal, and service depth behind the hero — sourcing hardware, tools, components and industrial products across China and Asia, factory audits, pre-production / in-line / final random inspections and QA, end-to-end product development from concept to manufacturing, and a consultation-led enquiry path with a Hong Kong Central presence.",meta:["B2B web design","Logistics & trade","Sourcing / inspection","Live"],live:"#work",scroll:"fung-rui-global-inspection-sourcing",liveLabel:"Watch the hero reveal"},
{repo:"remote-workflow-operations-assessment",cat:"Business Automation / Operations Consulting",liveWork:true,title:"Remote Workflow & Operations Assessment",result:"Fixed-scope assessment — reduce wasted hours, cut rework, improve output quality. See the offer banner and full breakdown above.",desc:"A fixed-scope assessment offer for remote teams whose operations have grown messy: workflow mapping of handoffs, approvals, tools and bottlenecks; a waste and rework audit; operating system redesign with clear owners, checklists, templates and approval paths; and automation opportunities for the repetitive steps software and AI assistants should handle — delivered as a defined assessment with a defined output, no open-ended consulting bill. Offer positioning and visual identity: premium dark/green banner, serif authority headline, three-part promise line and a workflow-diagram visual. Perfect for remote teams, agencies, clinics and service businesses drowning in manual follow-ups and messy handoffs.",meta:["Operations consulting","Workflow mapping","Automation assessment","Fixed scope"],live:"#work",scroll:"remote-workflow-operations-assessment",liveLabel:"See the assessment"},
{repo:"carkit-automotive-app",cat:"Mobile App / Automotive",liveWork:true,title:"CarKit — Automotive App & Digital Garage",result:"Complete iOS/Android project — 6,000+ downloads, 160+ new users a week. See the phone mockup above.",desc:"Automotive app built end to end — UX/UI in Figma, architecture, mobile and backend: digital garage with service history, components, mileage and costs, receipt and warranty photos, maintenance reminders, and nearby discovery for service centers, shops, fuel and roadside help.",meta:["Mobile app","iOS + Android","UX/UI + backend","Live"],live:"#work",scroll:"carkit-automotive-app",liveLabel:"See the project"},
{repo:"medx-radiology-clinic-platform",cat:"Healthcare / Clinic Platform",liveWork:true,title:"MedX — Radiology Clinic Platform",result:"Complete clinic system — 50+ appointments a day, 10+ staff, 15-year legacy replaced. See the phone mockup above.",desc:"Radiology clinic platform from booking to results: patients, appointments, exams, results and billing POS in one system, online booking, patient portal, tablet consent signature with fingerprint saved as PDF, staff mobile app, and a 15-year data migration off the legacy system.",meta:["Clinic platform","Online booking","Patient portal","Billing POS","Live"],live:"#work",scroll:"medx-radiology-clinic-platform",liveLabel:"See the project"},
{repo:"dashform-ai-saas",cat:"AI SaaS / MVP",liveWork:true,title:"Dashform — AI Design Assets SaaS",result:"Complete AI SaaS MVP — Gemini + ChatGPT generation with Stripe subscriptions. See the laptop mockup above.",desc:"AI SaaS that generates design assets for social media, ads and print, combining Gemini and ChatGPT for prompts, copy and creative — with user accounts, subscription plans and Stripe billing built into the MVP.",meta:["AI SaaS","Gemini + ChatGPT","Stripe billing","MVP"],live:"#work",scroll:"dashform-ai-saas",liveLabel:"See the project"},
{repo:"p-world-events-pr-website",cat:"Web Design / Events & PR",liveWork:true,title:"P World — International Events & PR Website Redesign",result:"Complete redesign — hierarchy, typography and registration-ready event pages. See the laptop mockup above.",desc:"Website redesign for an international events and PR company: UX/UI in Figma, rebuilt hierarchy and typography, and complete event pages carrying topic, date, destination, speakers, agenda and registration in one clear path.",meta:["Web design","Events / PR","UX/UI + Figma","Registration"],live:"#work",scroll:"p-world-events-pr-website",liveLabel:"See the project"},
{repo:"marija-andric-photography-portfolio",cat:"Web Design / Photography Portfolio",liveWork:true,title:"Marija Andric — Photography Portfolio Website",result:"Live portfolio — minimal, editorial, imagery-led. See the laptop mockup above or open marijaandric.com.",desc:"Photography portfolio website for Marija Andric: Beauty Portraits, Street and Editorials collections in a minimal editorial design where the imagery leads, with About and Contact paths for commissions.",meta:["Portfolio website","Photography","Editorial design","Live"],live:"#work",scroll:"marija-andric-photography-portfolio",liveLabel:"See the project"},
{repo:"agenticflow-3d-animated-website",cat:"Styles I Can Build / 3D Web Design & AI SaaS",liveWork:true,title:"AgenticFlow — 3D Animated AI Agents Website",result:"Capability showcase — watch the 40-second walkthrough above: Spline 3D robot hero, agents marketplace, workflow templates and SaaS pricing.",desc:"A 3D animated website for an AI agents company, built with Spline, Angular and Tailwind CSS: a glossy humanoid robot rising through giant Autonomous Intelligence at Your Service typography, an agents marketplace (Appointment Booking and AI Blogging agents with Deploy Agent CTAs plus custom-build requests), a workflow template library (Lead Qualification, Content Publishing, Customer Onboarding, Data Processing, Support Ticketing), a trust section (Smart Automation, Instant Deployment, Enterprise Security, Real-time Analytics) and SaaS pricing tiers ($0 Starter / $29 Professional Most Popular / $99 Enterprise, design content). Shown under What I Can Do For You — the kind of interactive 3D site I can build for AI, SaaS, automation and tech brands.",meta:["3D web design","Spline","Angular","Tailwind CSS","AI agents / SaaS"],live:"#work",scroll:"agenticflow-3d-animated-website",liveLabel:"Watch the walkthrough"},
{repo:"quiet-systems-explains",cat:"Automated YouTube Channels",liveWork:true,title:"Quiet Systems Explains (@QuietSystemsExplains)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@QuietSystemsExplains",liveLabel:"View Live"},
{repo:"uncaged-mind-films",cat:"Automated YouTube Channels",liveWork:true,title:"Uncaged Mind Films (@uncagedmindfilms)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@uncagedmindfilms",liveLabel:"View Live"},
{repo:"cinecombat-channel",cat:"Automated YouTube Channels",liveWork:true,title:"CineCombat Channel (@CineCombatChannel)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@CineCombatChannel",liveLabel:"View Live"},
{repo:"science-in-cross-section",cat:"Automated YouTube Channels",liveWork:true,title:"Science In Cross Section (@ScienceInCrossSection)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@ScienceInCrossSection",liveLabel:"View Live"},
{repo:"reel-revealed-shorts",cat:"Automated YouTube Channels",liveWork:true,title:"Reel Revealed Shorts (@ReelRevealedShorts)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@ReelRevealedShorts",liveLabel:"View Live"},
{repo:"ai-shortcut-lab",cat:"Automated YouTube Channels",liveWork:true,title:"AI Shortcut Lab (@AIShortcutLab-b)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@AIShortcutLab-b",liveLabel:"View Live"},
{repo:"the-performance-labs-hq",cat:"Automated YouTube Channels",liveWork:true,title:"The Performance Labs HQ (@ThePerformanceLabsHQ)",result:"Live channel — watch the published videos on YouTube.",desc:"Automated YouTube channel run as part of the Revenue System video operation: consistent faceless content built to attract and keep an audience.",meta:["YouTube","Automated channel"],live:"https://www.youtube.com/@ThePerformanceLabsHQ",liveLabel:"View Live"},
{repo:"tiktok-revenuesystemsss",cat:"Social Media",liveWork:true,title:"TikTok @revenuesystemsss",result:"Live profile — see the short-form content in action.",desc:"Revenue System on TikTok: short-form videos on reactivation, retention and AI content that sells.",meta:["TikTok","Short-form video"],live:"https://www.tiktok.com/@revenuesystemsss",liveLabel:"View Live"},
];
var TESTIMONIALS = [
{real:true,quote:"Amazing, absolutely took anything we requested and made it possible. We had no idea what we were doing at first but they had patience and worked with us until we understood everything and felt confident with the product they delivered.",who:"Apoclu",meta:"Premium fitness coaching platform client"},
];
/* VIDEOS: 10 labelled DEMO videos (9 DEMO ads + 1 AI entertainment concept), playable press-to-play — no sample/placeholder slots. Batch 43. */
var VIDEOS = [];window.VIDEOS=VIDEOS; /* Batch 65 */
(function(){
VIDEOS.push({cat:"ugc",real:true,badge:"DEMO",dur:"DEMO · 22s",pos:"center 55%",local:RS_ASSET("demo-faceless-ugc-skincare"),captions:"media/demo-faceless-ugc-skincare.vtt",poster:RS_ASSET("demo-faceless-ugc-skincare-poster"),title:"DEMO — Lumea Glow Serum · Faceless UGC Skincare Ad",desc:"Demo ad for a fictional brand, no sales results claimed: \u201cYour skin isn't dull. It's thirsty.\u201d Hook, problem, desire, labelled-bottle proof, one CTA — faceless UGC that feels like a recommendation, not an interruption, and gives past customers a reason to reorder.",youtubeId:""});
VIDEOS.push({cat:"ads",real:true,badge:"DEMO",dur:"DEMO · 23s",pos:"center 62%",local:RS_ASSET("demo-commercial-headphones"),captions:"media/demo-commercial-headphones.vtt",poster:RS_ASSET("demo-commercial-headphones-poster"),title:"DEMO — PulseWave Pro · Headphones Commercial Ad",desc:"Demo ad for a fictional brand, no sales results claimed: \u201cHear the silence. Then hear everything.\u201d Branded ear cups and premium hero shots that justify premium pricing — hook, problem, desire, proof, CTA.",youtubeId:""});
VIDEOS.push({cat:"unboxing",real:true,badge:"DEMO",dur:"DEMO · 26s",pos:"center 55%",local:RS_ASSET("demo-unboxing-perfume"),captions:"media/demo-unboxing-perfume.vtt",poster:RS_ASSET("demo-unboxing-perfume-poster"),title:"DEMO — Velours Noir · Perfume Unboxing Video",desc:"Demo video for a fictional brand, no sales results claimed: \u201cSome scents whisper. This one stays.\u201d Labelled bottle and branded box — the reveal that removes buying uncertainty, exactly what arrives, shown before they order.",youtubeId:""});
VIDEOS.push({cat:"ads",real:true,badge:"DEMO",dur:"DEMO · 21s",pos:"center 82%",local:RS_ASSET("demo-restaurant-commercial"),captions:"media/demo-restaurant-commercial.vtt",poster:RS_ASSET("demo-restaurant-commercial-poster"),title:"DEMO — Saffron & Smoke · Restaurant Commercial Ad",desc:"Demo ad for a fictional brand, no sales results claimed: \u201cThis isn't dinner. It's why they come back.\u201d Appetite-first close-ups that win the where-should-we-eat decision — new guests in, past guests back.",youtubeId:""});
})();
var PRICING = {
 packages:[
  {name:"Starter",step:"Start lean",price:"From $250",note:"focused projects",desc:"One focused fix that makes or saves money fast.",features:["Free revenue audit","1 core service category","Essential setup & launch","Plain-language handover"],cta:"Start with Starter"},
  {name:"Growth",step:"Connected system",price:"From $1,500",note:"connected systems",desc:"The connected system: capture, follow up, reactivate.",features:["Everything in Starter","Up to 3 categories combined","Email + automation sequences","Analytics & tracking","30-day optimisation"],cta:"Grow with Growth",featured:true},
  {name:"Scale",step:"Full system",price:"$3,000–$5,000",note:"by scope",desc:"Full Revenue System across categories, built to compound.",features:["Everything in Growth","Multi-category build","AI video / chatbot / GHL / Kajabi","Retention & loyalty system","Priority support"],cta:"Scale my revenue"}
 ],
 compare:[
  ["Free revenue audit","✓","✓","✓"],["Service categories","1","Up to 3","All you need"],
  ["Email reactivation / retention","Add-on","✓","✓ Advanced"],["Automation & follow-ups","Basic","✓","✓ Advanced"],
  ["AI video / chatbot","Add-on","Add-on","✓ Included options"],["Analytics & revenue tracking","Basic","✓","✓ Full"],
  ["Support","Standard","Priority","Priority + reviews"],["Member discount","30%","30%","30%"]
 ],
 /* one honest starting anchor per category, each tied to a real scope on this site (catalogue/demo starting prices); exact quote by scope */
 rows:[
  ["Website Design & Development","From $500","Pages, booking and follow-up depth move the price; one-page and booking sites sit at the anchor."],
  ["Website Maintenance & Support","From $250","A focused fix or care setup at the anchor; ongoing care and larger repair queues are scoped separately."],
  ["Email Marketing","From $450","One welcome or win-back sequence at the anchor; multi-flow retention systems cost more by scope."],
  ["Business Automation","From $750","One follow-up or reminder workflow at the anchor; connected multi-step systems are quoted by scope."],
  ["SEO & Online Visibility","From $450","Local profile and visibility cleanup at the anchor; content systems and large-scale SEO are quoted by scope."],
  ["Lead Generation & Conversion","From $450","A lead magnet or capture path at the anchor; funnels with follow-up sequences cost more."],
  ["Analytics & Tracking","From $450","Core tracking setup at the anchor; attribution dashboards are enterprise-scope work."],
  ["Business Digital Consultation","From $250","A focused roadmap session at the anchor; deeper audits and implementation plans are scoped first."],
  ["Chatbots","From $500","An FAQ lead-capture chatbot at the anchor; multi-channel assistants with handoff cost more."],
  ["Business Assistants","From $1,800","A supervised AI co-worker scope; narrower single-task assistants are quoted after the audit."],
  ["Faceless UGC / Commercial AI Videos","From $350","A starter video or content piece at the anchor; repeatable series are Growth-scope."],
  ["Social Media Management & Automation","From $450","A content calendar with automated posting at the anchor; managed engines are quoted by rhythm and channels."],
  ["GoHighLevel (GHL) Setup","From $1,500","CRM pipeline and lead-scoring setup at the anchor; white-label and multi-location builds cost more."],
  ["Kajabi Setup","From $1,000","A course or membership platform start; full launch funnels are quoted by scope."],
  ["Lead Magnets","From $450","A lead magnet with welcome sequence at the anchor; scorecards and calculators cost more."],
  ["Digital Products","From $250","Product packaging and delivery setup; the products themselves keep their own listed prices."],
  ["Hire-Engineers App / Platform","From $2,500","Platform and marketplace builds start here — custom scope, confirmed in writing before work begins."]
 ]
};
var BLOG_POSTS = [
{slug:"ghl-clinic-missed-call-text-back",cat:"Portfolio",title:"Missed Call? Text Back, Book, Remind: GoHighLevel for Clinics (Service Demo)",desc:"A labelled 40-second service demo: missed patient call → instant GoHighLevel text-back with booking link → patient books by phone → reminders that help protect the diary. Income and retention framing, no client results claimed.",date:"22 December 2026",iso:"2026-12-22",read:"3 min read"},
{slug:"stridewell-physiotherapy-demo-website",cat:"Portfolio Demos",title:"Book the Assessment, Keep the Patient: A Physiotherapy Website Built for Income and Retention (DEMO)",desc:"A brand-new DEMO physiotherapy website for invented StrideWell: condition finder, demo prices, booking enquiry, patient guide, reminders and reactivation — honestly labelled, not a client. Starting from $1,500; members save 30%.",date:"21 December 2026",iso:"2026-12-21",read:"3 min read"},
{slug:"fix-and-flourish-home-services-demo-website",cat:"Portfolio Demos",title:"Quote the Job, Follow Up, Maintain the Home: A Trades Website Built for Income and Retention (DEMO)",desc:"A brand-new DEMO trades website for invented Fix & Flourish: searchable services, area checker, indicative calculator, four-step quote flow, maintenance plans and follow-up — honestly labelled, not a client. Starting from $1,500; members save 30%.",date:"21 December 2026",iso:"2026-12-21",read:"3 min read"},
{slug:"coolcomfort-hvac-demo-website",cat:"Portfolio Demos",title:"Book the Emergency, Follow Up the Estimate, Keep the Member: An HVAC Website Built for Income and Retention (DEMO)",desc:"A sale-ready DEMO HVAC website for invented CoolComfort: emergency booking, instant estimate, maintenance plans, review proof slots, crew recruitment and follow-up — honestly labelled, not a client. Starting from $1,500; members save 30%.",date:"19 December 2026",iso:"2026-12-19",read:"3 min read"},
{slug:"velvet-blade-salon-barber-demo-website",cat:"Portfolio Demos",title:"Book the Chair, Bring Them Back: A Salon & Barber Website With Deposits, Rebooking Reminders and a Retail Shop (DEMO)",desc:"A sale-ready DEMO salon and barber website for invented Velvet & Blade: clear service prices, stylist profiles, multi-step booking with demo deposit, rebooking reminders, bring-back offers and a retail bag — honestly labelled, not a client. Starting from $1,500; members save 30%.",date:"19 December 2026",iso:"2026-12-19",read:"2 min read"},
{slug:"savills-concept-website",cat:"Concept Websites",title:"Valuations Booked While You Sleep: An Estate Agency Website With Instant Postcode Valuation and One-Tap WhatsApp Viewings (CONCEPT)",desc:"An unofficial Savills UK concept website by Iyanu David — not affiliated with Savills, not client work: instant postcode valuation with slot picker, sell/buy journeys, property search, saved homes, one-tap WhatsApp viewings, office routing and follow-up. All listings and ranges illustrative. For sale at $1,499 exact; members save 30%.",date:"17 December 2026",iso:"2026-12-17",read:"3 min read"},
{slug:"torque-haul-motors-demo-website",cat:"Portfolio Demos",title:"Sell Cars and Dump Trailers While You Sleep: Search, Compare, Finance and Reserve in One Dealership Website (DEMO)",desc:"A sale-ready DEMO dealership website for invented Torque & Haul Motors: hero search, 12 sample vehicles, compare, finance and trade-in tools, reserve/test-drive booking, alerts, buyer's guide and Repeat-Buyer Club — honestly labelled, not a client.",date:"17 December 2026",iso:"2026-12-17",read:"3 min read"},
{slug:"northgate-private-clinic-demo-website",cat:"Portfolio Demos",title:"Book More Patients and Keep Them Coming Back: A Private Clinic Website With Booking, Care Plans and Reminders (DEMO)",desc:"A sale-ready DEMO website for invented Northgate Private Clinic (US): 12 searchable services, 5 sample providers, five-step booking, demo insurance checker, service-finder quiz, patient guide, care plans and reminders — honestly labelled, not a client.",date:"17 December 2026",iso:"2026-12-17",read:"3 min read"},
{slug:"big-farmer-usa-demo-website",cat:"Portfolio Demos",title:"Big Farmer USA \u2014 A Farm-to-Market Market With Three Doors (Portfolio Demo)",desc:"A rebuilt public portfolio demo for a farm-to-market produce business: buyer-access gate with look-around path, buyers/growers/careers doors, seasonal catalogue with demo cart and a wholesale brief builder \u2014 honestly labelled, not a live store.",date:"14 December 2026",iso:"2026-12-14",read:"3 min read"},
{slug:"big-farmer-international-demo-website",cat:"Portfolio Demos",title:"Big Farmer International \u2014 One Field, More Ways to Buy (Portfolio Demo)",desc:"A rebuilt public portfolio demo for an international fresh-produce store: retail basket, quote-first wholesale brief, six-country market currency preview and 12 sample products \u2014 honestly labelled, not a live store.",date:"14 December 2026",iso:"2026-12-14",read:"3 min read"},
{slug:"paw-and-kin-demo-website",cat:"Portfolio Demos",title:"Paw & Kin \u2014 A Good Beginning. A Lifetime of Good Care. (Portfolio Demo)",desc:"A rebuilt public portfolio demo for responsible puppy matching and pet essentials: fit check, placement standard, companion shop, care journal and inquiry builder \u2014 honestly labelled, not a live store.",date:"14 December 2026",iso:"2026-12-14",read:"3 min read"},
{slug:"commonthread-concept-website",cat:"Concept Websites",title:"CommonThread — Every Scrap Has a Second Story (Concept Website)",desc:"A fictional, self-initiated YGMN STEALTH concept for a community-arts and creative-reuse studio: camps and classes, a reuse shop, educator kits and events — completed with a working Support selector, honestly labelled, not client work.",date:"14 December 2026",iso:"2026-12-14",read:"3 min read"},
{slug:"northstar-home-services-concept-website",cat:"Concept Websites",title:"Northstar Home Services — Everyday Repairs, Clearly Scoped (Concept Website)",desc:"A fictional, self-initiated YGMN STEALTH concept for a home-repairs business: clearly scoped services, sample pricing guidance, maintenance plans and a demo inquiry builder — honestly labelled, not client work.",date:"14 December 2026",iso:"2026-12-14",read:"3 min read"},
{slug:"past-customers-cheapest-revenue-2027",cat:"Retention & Reactivation",title:"Your Past Customers Are Your Cheapest Revenue in 2027",desc:"The retention and reactivation playbook: build the list you own, segment by time and purchase, send the three-message bring-them-back sequence, automate follow-up and measure recovered revenue.",date:"8 December 2026",iso:"2026-12-08",read:"4 min read"},
{slug:"why-clinics-lose-patients",cat:"For Clinics",title:"Why Clinics Lose Patients After the First Visit — And the Follow-Up System That Fixes It",desc:"For physiotherapy, rehab and sports-performance clinics: instant replies, reminders, between-visit value, discharge follow-up, reactivation and review automation that turn one visit into a returning patient.",date:"10 December 2026",iso:"2026-12-10",read:"4 min read"},
{slug:"faceless-ai-video-daily-content",cat:"Faceless AI Video",title:"Faceless AI Video: Daily Content Without a Camera",desc:"How faceless AI video works as a daily content system — hook, rounds, captions, verdict, call to action — using the ten labelled DEMO videos, including six AI-generated videos as worked examples.",date:"12 December 2026",iso:"2026-12-12",read:"4 min read"},
{slug:"anatomy-of-a-win-back-email",cat:"Email Marketing",title:"The Anatomy of a Win-Back Email That Actually Gets Replies",desc:"Subject line, remembered detail, value before the ask, one small invitation and an easy no — the five parts of a past-customer win-back email, and how the three-message sequence fits together.",date:"12 December 2026",iso:"2026-12-12",read:"4 min read"},
{slug:"five-automations-every-service-business",cat:"Automation",title:"5 Automations Every Service Business Needs Before It Buys More Ads",desc:"Instant enquiry response, quote follow-up, appointment reminders, review and referral requests, and reactivation triggers — the five automations that protect revenue before more ad spend, in install order.",date:"12 December 2026",iso:"2026-12-12",read:"4 min read"},
{slug:"membership-retention-economics",cat:"Membership & Retention",title:"Membership & Retention Economics: When Keeping Customers Beats Finding New Ones",desc:"The recoverable-revenue formula, why a returning customer beats a first sale, and honest membership break-even maths — including when membership does not pay for itself.",date:"12 December 2026",iso:"2026-12-12",read:"4 min read"},
{slug:"clinic-booking-to-results-systems",cat:"For Clinics",title:"Booking to Results: What a Clinic System Should Actually Do",desc:"Lessons from MedX (50+ appointments a day, booking to results, 15-year migration) and Peakflow Digital: one connected patient journey, billing that reconciles itself, and history that brings patients back.",date:"12 December 2026",iso:"2026-12-12",read:"4 min read"},
{slug:"app-retention-reminders-records",cat:"Mobile Apps",title:"App Retention Is Reminders Plus Records: Lessons From CarKit",desc:"CarKit reached 6,000+ downloads by pairing maintenance reminders timed to the car with a service record that grows more valuable every year it is kept. The retention pattern any app can steal.",date:"12 December 2026",iso:"2026-12-12",read:"3 min read"},
{slug:"saas-mvp-without-overbuilding",cat:"SaaS & AI",title:"Ship the SaaS MVP Without Overbuilding: Lessons From Dashform",desc:"Dashform combined Gemini and ChatGPT with accounts, saved libraries and Stripe billing — the minimum a revenue-ready MVP needs, and what to deliberately leave for version two.",date:"12 December 2026",iso:"2026-12-12",read:"3 min read"}
];
var RSS_FEEDS = [
 /* External feeds can be added here later; the site's own articles are
    published as a downloadable RSS 2.0 feed generated from BLOG_POSTS. */
];
var FEATURES_2027 = [
["Free Revenue Audit tool","Built","Instant leak score converts curious visitors into audit leads. Live in Resources."],
["Revenue / ROI calculator","Built","Past customers × order value makes reactivation money tangible. Live on Home."],
["Retention checklist","Built","Downloadable lead magnet that also teaches customers to stay. Live in Resources."],
["Email templates library","Built","Copy-ready bring-back emails capture leads and prove expertise. Live in Resources."],
["AI chatbot / live chat","Built","Active live-chat assistant on every page: answers, lead capture and human handoff. Answers sell while you sleep."],
["Book a call on WhatsApp","Built","One tap opens WhatsApp with a ready-made message — Iyanu agrees a call time with you personally."],
["FAQ + schema (SEO/GEO)","Built","Structured answers win Google and AI-search visibility. Live site-wide."],
["Case studies & trust badges","Built","32 case-study entries with honest labels — real proof, published as it arrives, never invented."],
["Community + membership","Built","30% discount, retention path and recurring revenue. Live on Community page."],
["Video library (10 DEMO videos)","Built","Filterable video library: ten labelled DEMO videos — faceless UGC, commercial, unboxing, service and product ads for fictional brands plus one AI entertainment concept — proof, SEO and sales in one asset."]
];
var CHECKLIST = ["Welcome email within minutes of first purchase","Automated follow-up for every enquiry/quote","Appointment / delivery reminders","Re-engagement campaign for 90+ day lapsed customers","Win-back offer for 6–12 month lapsed customers","Loyalty / VIP sequence with real perks","Review request at the happiest moment","Referral invitation for delighted customers","Monthly newsletter with value + one offer","Tracking: know which messages produce revenue"];
var TEMPLATES = [
{title:"Video ad script — clinic booking",body:"Hook (0-2s): Empty slots don't pay the rent.\nProblem: Gaps in the diary while past patients drift away.\nDesire: Patients book in seconds and show up ready.\nProof: Smart reminders bring past patients back before pain returns.\nCTA: Fill your diary, and keep it full. [Book link / WhatsApp]\n\nFilm faceless: branded reception, booking screen, reminder message, full diary. Captions on every line."},
{title:"Video ad script — salon reminders",body:"Hook (0-2s): That empty chair is costing you money.\nProblem: Clients forget, no-show and never rebook.\nDesire: They confirm, they arrive, they rebook.\nProof: Reminders reach clients before they forget.\nCTA: Turn quiet days into booked-out days. [Booking link]\n\nFilm faceless: empty chair, reminder on phone, full salon. Captions on every line."},
{title:"Video ad script — home-services instant quote",body:"Hook (0-2s): A burst pipe won't wait. Neither should your quote.\nProblem: Enquiries answered hours later, after a rival replied.\nDesire: An instant quote the moment they ask.\nProof: Automatic follow-ups win the job before rivals reply.\nCTA: Be first. Be remembered. Be booked. [Quote link / WhatsApp]\n\nFilm faceless: branded uniform, quote on phone, finished job, handshake. Captions on every line."},
{title:"Video ad script — product with reorder reminder",body:"Hook (0-2s): Your morning deserves better than bitter coffee.\nProblem: The daily disappointment your product removes.\nDesire: The upgraded result, shown in one touch.\nProof: Branded product working on screen; smart reminders reorder before they run out.\nCTA: Wake up to more. [Shop link]\n\nFilm faceless: branded product and box from the first frame, result close-up, reorder reminder. Captions on every line."},
{title:"“We miss you” check-in",body:"Subject: It's been a while, [Name]\n\nHi [Name], it's [Business]. We helped you with [result] a while back and wanted to check in — how are things going?\n\nIf you need us again, reply to this email and we'll look after you. As a returning customer, here's [offer].\n\n— [Your name]"},
{title:"Useful update + invitation",body:"Subject: Something new for past customers\n\nHi [Name], since your last visit we've added [new service/improvement] that past customers asked for.\n\nWant first access? Book here: [link] — or reply and we'll arrange it.\n\n— [Your name]"},
{title:"Final friendly nudge",body:"Subject: Should we close your file, [Name]?\n\nHi [Name], we haven't heard from you in a while, so we'll assume you're all set.\n\nIf you'd like to return, reply “YES” and we'll send your returning-customer offer. Either way, thank you for choosing us before.\n\n— [Your name]"}
];

VIDEOS.push({cat:"services",real:true,badge:"DEMO · AI-generated",dur:"DEMO · 20s",local:RS_ASSET("demo-ai-revivephysio"),captions:"data:application/octet-stream;base64,V0VCVlRUCgowMDowMDowMC4xMDAgLS0+IDAwOjAwOjAyLjI0MgpFbXB0eSBzbG90cyBkb24ndCBwYXkgdGhlIHJlbnQuCgowMDowMDowMi40OTIgLS0+IDAwOjAwOjA1Ljc3MwpQYXRpZW50cyBib29rIGluIHNlY29uZHMsIHRoZW4gc2hvdyB1cCByZWFkeSB0byByZWNvdmVyLgoKMDA6MDA6MDYuMDIzIC0tPiAwMDowMDoxMC4xMzYKU21hcnQgcmVtaW5kZXJzIGJyaW5nIHBhc3QgcGF0aWVudHMgYmFjayBiZWZvcmUgcGFpbiByZXR1cm5zLgoKMDA6MDA6MTAuMzg2IC0tPiAwMDowMDoxMy45NTIKTW9yZSBib29raW5ncy4gRmV3ZXIgbm8tc2hvd3MuIFBhdGllbnRzIHdobyBzdGF5LgoKMDA6MDA6MTQuMjAyIC0tPiAwMDowMDoxNi44MTcKRmlsbCB5b3VyIGRpYXJ5LCBhbmQga2VlcCBpdCBmdWxsLgoKMDA6MDA6MTcuMDY3IC0tPiAwMDowMDoxOS41MDEKV2FudCBhIHN5c3RlbSBsaWtlIHRoaXM/IExldCdzIHRhbGsuCgo=",poster:RS_ASSET("demo-ai-revivephysio-poster"),title:"DEMO — RevivePhysio · Clinic Booking Ad",desc:"AI-generated demo ad for a fictional clinic brand, no sales results claimed: \u201cEmpty slots don't pay the rent.\u201d Patients book in seconds, smart reminders bring past patients back — new bookings in, diary kept full.",youtubeId:""});
VIDEOS.push({cat:"services",real:true,badge:"DEMO · AI-generated",dur:"DEMO · 20s",local:RS_ASSET("demo-ai-glowchair"),captions:"data:application/octet-stream;base64,V0VCVlRUCgowMDowMDowMC4xMDAgLS0+IDAwOjAwOjAzLjEzMApUaGF0IGVtcHR5IGNoYWlyIGlzIGNvc3RpbmcgeW91IG1vbmV5LgoKMDA6MDA6MDMuMzgwIC0tPiAwMDowMDowNi45MjkKR2xvd0NoYWlyIHJlbWluZGVycyByZWFjaCBjbGllbnRzIGJlZm9yZSB0aGV5IGZvcmdldC4KCjAwOjAwOjA3LjE3OSAtLT4gMDA6MDA6MTAuMTU4ClRoZXkgY29uZmlybSwgdGhleSBhcnJpdmUsIHRoZXkgcmVib29rLgoKMDA6MDA6MTAuNDA4IC0tPiAwMDowMDoxMy42NDUKTW9yZSBmaWxsZWQgY2hhaXJzIHRvZGF5LiBNb3JlIHJlZ3VsYXJzIHRvbW9ycm93LgoKMDA6MDA6MTMuODk1IC0tPiAwMDowMDoxNi44NzkKVHVybiBxdWlldCBkYXlzIGludG8gYm9va2VkLW91dCBkYXlzLgoKMDA6MDA6MTcuMTI5IC0tPiAwMDowMDoxOS42MzgKV2FudCBhIHN5c3RlbSBsaWtlIHRoaXM/IExldCdzIHRhbGsuCgo=",poster:RS_ASSET("demo-ai-glowchair-poster"),title:"DEMO — GlowChair Salon · Reminder Ad",desc:"AI-generated demo ad for a fictional salon brand, no sales results claimed: \u201cThat empty chair is costing you money.\u201d Reminders reach clients before they forget — they confirm, arrive and rebook.",youtubeId:""});
VIDEOS.push({cat:"services",real:true,badge:"DEMO · AI-generated",dur:"DEMO · 22s",local:RS_ASSET("demo-ai-rapidfix"),captions:"data:application/octet-stream;base64,V0VCVlRUCgowMDowMDowMC4xMDAgLS0+IDAwOjAwOjAzLjE3OQpBIGJ1cnN0IHBpcGUgd29uJ3Qgd2FpdC4gTmVpdGhlciBzaG91bGQgeW91ciBxdW90ZS4KCjAwOjAwOjAzLjQyOSAtLT4gMDA6MDA6MDcuMjIyClJhcGlkRml4IHNlbmRzIGFuIGluc3RhbnQgcXVvdGUgdGhlIG1vbWVudCB0aGV5IGFzay4KCjAwOjAwOjA3LjQ3MiAtLT4gMDA6MDA6MTEuNTc1CkF1dG9tYXRpYyBmb2xsb3ctdXBzIHdpbiB0aGUgam9iIGJlZm9yZSByaXZhbHMgcmVwbHkuCgowMDowMDoxMS44MjUgLS0+IDAwOjAwOjE1LjAxMgpNb3JlIGpvYnMgYm9va2VkLiBNb3JlIGN1c3RvbWVycyBjYWxsaW5nIHlvdSBiYWNrLgoKMDA6MDA6MTUuMjYyIC0tPiAwMDowMDoxOC4xNzYKQmUgZmlyc3QuIEJlIHJlbWVtYmVyZWQuIEJlIGJvb2tlZC4KCjAwOjAwOjE4LjQyNiAtLT4gMDA6MDA6MjEuMTg1CldhbnQgYSBzeXN0ZW0gbGlrZSB0aGlzPyBMZXQncyB0YWxrLgoK",poster:RS_ASSET("demo-ai-rapidfix-poster"),title:"DEMO — RapidFix Plumbing · Instant Quote Ad",desc:"AI-generated demo ad for a fictional home-services brand, no sales results claimed: \u201cA burst pipe won't wait. Neither should your quote.\u201d Instant quotes and follow-ups win the job before rivals reply.",youtubeId:""});
VIDEOS.push({cat:"ads",real:true,badge:"DEMO · AI-generated",dur:"DEMO · 23s",local:RS_ASSET("demo-ai-aerobrew"),captions:"data:application/octet-stream;base64,V0VCVlRUCgowMDowMDowMC4xMDAgLS0+IDAwOjAwOjAzLjI5NwpZb3VyIG1vcm5pbmcgZGVzZXJ2ZXMgYmV0dGVyIHRoYW4gYml0dGVyIGNvZmZlZS4KCjAwOjAwOjAzLjU0NyAtLT4gMDA6MDA6MDcuOTgxCkFlcm9CcmV3IGJyZXdzIGNhZsOpLXF1YWxpdHkgY29mZmVlIGF0IG9uZSB0b3VjaC4KCjAwOjAwOjA4LjIzMSAtLT4gMDA6MDA6MTIuMzM2ClNtYXJ0IGJlYW4gcmVtaW5kZXJzIHJlb3JkZXIgYmVmb3JlIHlvdSBydW4gb3V0LgoKMDA6MDA6MTIuNTg2IC0tPiAwMDowMDoxNi4xNjcKTW9yZSByZXBlYXQgb3JkZXJzLiBDdXN0b21lcnMgd2hvIGtlZXAgY29taW5nIGJhY2suCgowMDowMDoxNi40MTcgLS0+IDAwOjAwOjE5LjIyNgpBZXJvQnJldy4gV2FrZSB1cCB0byBtb3JlLgoKMDA6MDA6MTkuNDc2IC0tPiAwMDowMDoyMS45NzIKV2FudCBhbiBhZCBsaWtlIHRoaXM/IExldCdzIHRhbGsuCgo=",poster:RS_ASSET("demo-ai-aerobrew-poster"),title:"DEMO — AeroBrew · Smart Coffee Maker Ad",desc:"AI-generated product demo ad for a fictional brand, no sales results claimed: \u201cYour morning deserves better than bitter coffee.\u201d Café-quality at one touch, smart bean reminders reorder before you run out — repeat orders built in.",youtubeId:""});
VIDEOS.push({cat:"services",real:true,badge:"DEMO · AI-generated",dur:"DEMO · 21s",local:RS_ASSET("demo-ai-peakform"),captions:"data:application/octet-stream;base64,V0VCVlRUCgowMDowMDowMC4xMDAgLS0+IDAwOjAwOjAzLjEwMgpTdHJvbmcgY2xpZW50cyBzdGlsbCBxdWl0IHdpdGhvdXQgYSBzeXN0ZW0uCgowMDowMDowMy4zNTIgLS0+IDAwOjAwOjA2LjI1NQpQZWFrRm9ybSBjaGVjay1pbnMga2VlcCBldmVyeSBjbGllbnQgb24gdHJhY2suCgowMDowMDowNi41MDUgLS0+IDAwOjAwOjEwLjM3NwpDb2FjaGVzIHNwb3QgZHJvcC1vZmYgZWFybHksIGFuZCBicmluZyBjbGllbnRzIGJhY2suCgowMDowMDoxMC42MjcgLS0+IDAwOjAwOjE0LjU2NApNb3JlIHNpZ24tdXBzLiBMb25nZXIgbWVtYmVyc2hpcHMuIFJlYWwgcmVzdWx0cy4KCjAwOjAwOjE0LjgxNCAtLT4gMDA6MDA6MTguMDU5CkNvYWNoIG1vcmUgcGVvcGxlLiBMb3NlIGZld2VyIG9mIHRoZW0uCgowMDowMDoxOC4zMDkgLS0+IDAwOjAwOjIwLjcwMwpXYW50IGEgc3lzdGVtIGxpa2UgdGhpcz8gTGV0J3MgdGFsay4KCg==",poster:RS_ASSET("demo-ai-peakform-poster"),title:"DEMO — PeakForm Coaching · Coaching App Ad",desc:"AI-generated demo ad for a fictional coaching brand, no sales results claimed: \u201cStrong clients still quit without a system.\u201d Check-ins spot drop-off early — more sign-ups, longer memberships.",youtubeId:""});
VIDEOS.push({cat:"entertainment",real:true,badge:"AI DEMO · Entertainment concept",dur:"AI DEMO · 20s",pos:"center 45%",local:RS_ASSET("demo-ai-warehouse-rave"),captions:"media/demo-ai-warehouse-rave.vtt",captionsDefault:true,poster:RS_ASSET("demo-ai-warehouse-rave-poster"),title:"AI DEMO — Iyanu & Jett — \u201990s Warehouse Rave DJ Set",desc:"AI-generated entertainment concept built from Iyanu\u2019s own picture \u2014 Iyanu and Jett DJing a packed \u201990s warehouse rave, held breath then the drop. Not a real event, client or result: character-led AI video for personal brands, artists, venues and events that want a scene people stop, watch and share.",youtubeId:""});
window.__RS_DATA={SERVICES:SERVICES,SERVICE_PROOF:SERVICE_PROOF,PORTFOLIO:PORTFOLIO,VIDEOS:VIDEOS,BLOG_POSTS:BLOG_POSTS,TEMPLATES:TEMPLATES,CHECKLIST:CHECKLIST};
/* ---------- helpers ---------- */
var EMAIL = SITE_CONFIG.email;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(id){return document.getElementById(id);}
function moneyFmt(n){n=Number(n);if(!isFinite(n))n=0;return "$"+Math.round(n).toLocaleString("en-US");}

/* ---------- navigation + welcome/audit dialog ---------- */
var PAGES=[
{id:"home",label:"Home",icon:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'},
{id:"value-vault",label:"Value Vault — Start Here",icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3.2"/><path d="M12 5v2M12 17v2M5 12h2M17 12h2"/>'},
{id:"path-chooser",label:"Path Chooser — Start",icon:'<path d="M12 21v-6m0 0-5-4V4m5 11 5-4V4"/><circle cx="7" cy="4" r="1.6"/><circle cx="17" cy="4" r="1.6"/>'},
{id:"revenue-intelligence",label:"Revenue Intelligence — Daily Insight",icon:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/>'},
{id:"upgrade-finder",label:"Upgrade Finder — Next Upgrades",icon:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/><path d="m14 6 4-3 3 3"/>'},
{id:"start-here",label:"Start Here",icon:'<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>'},
{id:"welcome-home",label:"Welcome Home",icon:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/><path d="M12 17.5s-2.6-1.7-2.6-3.4A1.5 1.5 0 0 1 12 13a1.5 1.5 0 0 1 2.6 1.1c0 1.7-2.6 3.4-2.6 3.4z"/>'},
{id:"founder-letter",label:"Founder Letter",icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'},
{id:"welcome",label:"Tell Us About Your Business",icon:'<path d="M5 12h14M13 6l6 6-6 6"/>'},
{id:"services",label:"Services",icon:'<path d="M4 6h16M4 12h16M4 18h10"/>'},
{id:"systems",label:"Systems in Action",icon:'<path d="M4 17l6-6-6-6M12 19h8"/>'},
{id:"demos",label:"Demo Library",icon:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3zM8 21h8"/>'},
{id:"work",label:"Portfolio / Work",icon:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'},
{id:"case-studies",label:"Case Studies (32 Entries)",icon:'<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>'},
{id:"proof-by-service",label:"Proof by Service (17/17)",icon:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/>'},
{id:"results",label:"Results & Proof",icon:'<path d="M5 20v-9M11 20V5M17 20v-7M3 20h18"/>'},
{id:"clinics",label:"For Clinics",icon:'<path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z"/><path d="M12 8v6M9 11h6"/>'},
{id:"cliniques-fr",label:"Pour les cliniques (FR)",icon:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>'},
{id:"fitness",label:"For Fitness Coaches",icon:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>'},
{id:"saas",label:"For SaaS & AI Brands",icon:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'},
{id:"ecommerce",label:"For E-commerce Stores",icon:'<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6"/>'},
{id:"launch-box",label:"Launch Box — Business & Marketplace",icon:'<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>'},
{id:"local-services",label:"For Local Services",icon:'<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>'},
{id:"hvac-home-services",label:"For HVAC & Home Services",icon:'<path d="M4 14h16M6 14V8a6 6 0 0 1 12 0v6M8 18h8"/>'}, {id:"trailer-dealers",label:"For Trailer, Cargo & Equipment Dealers",icon:'<path d="M3 17h11V7H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="19" r="1.8"/><circle cx="17" cy="19" r="1.8"/>'},
{id:"recruitment",label:"For Recruitment & Staffing",icon:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.4c1.6.7 2.7 2.2 3.1 4.6"/>'},
{id:"automotive",label:"For Automotive Services",icon:'<path d="M5 16 6.5 9.5A2 2 0 0 1 8.4 8h7.2a2 2 0 0 1 1.9 1.5L19 16M5 16h14M5 16v3m14-3v3"/><circle cx="7.5" cy="13" r=".6"/><circle cx="16.5" cy="13" r=".6"/>'},
{id:"events",label:"For Events & Conferences",icon:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h3"/>'},
{id:"photography",label:"For Photographers & Creatives",icon:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l1.5-2.5h5L16 7"/>'},
{id:"creators",label:"For Creators & Channels",icon:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>'},
{id:"videos",label:"Video Library",icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>'},
{id:"engineers",label:"Hire Engineers",icon:'<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>'},
{id:"maintenance",label:"Maintenance & Support",icon:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>'},
{id:"seo-geo",label:"SEO & GEO",icon:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>'},
{id:"analytics",label:"Analytics & Tracking",icon:'<path d="M5 20v-9M11 20V5M17 20v-7M3 20h18"/>'},
{id:"branding-packaging",label:"Branding & Packaging",icon:'<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>'},
{id:"business-assistants",label:"Business Assistants",icon:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4M8 4h8"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>'},
{id:"web-design-process",label:"Web Design Process",icon:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M7 21h10"/>'},
{id:"email-marketing",label:"Email Marketing",icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'},
{id:"chatbots",label:"Chatbots",icon:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>'},
{id:"social-media",label:"Social Media Management",icon:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'},
{id:"consultation",label:"Business Digital Consultation",icon:'<circle cx="12" cy="12" r="9"/><path d="m15 9-2 6-4-2 2-4z"/>'},
{id:"mobile-apps",label:"Mobile App Development",icon:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'},
{id:"saas-mvp",label:"SaaS MVP Development",icon:'<path d="M5 15c-1.5 1.2-2 5-2 5s3.8-.5 5-2M14 4c3-1.5 6-1.5 6-1.5S20 6.5 18.5 9.5L12 16l-4-4z"/><circle cx="15" cy="9" r="1.6"/>'},
{id:"lead-generation",label:"Lead Generation & Conversion",icon:'<path d="M4 4h16l-6 7v6l-4 2v-8z"/>'},
{id:"integrations",label:"Integrations Directory",icon:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'},
{id:"recommended-tools",label:"Recommended Tools",icon:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z"/>'},
{id:"pricing",label:"Pricing",icon:'<path d="M12 2v20M17 6.5c-.8-1.2-2.6-2-5-2-3 0-5 1.6-5 3.7 0 5 10 2.6 10 7.1 0 2.1-2 3.7-5 3.7-2.4 0-4.2-.8-5-2"/>'},
{id:"community",label:"Community",icon:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.4c1.6.7 2.7 2.2 3.1 4.6"/>'},
{id:"digital-products",label:"Digital Products",icon:'<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5"/><path d="M4 19h16"/>'},
{id:"reactivation-toolkit",label:"Reactivation Toolkit — $47",icon:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'},
{id:"industry-kits",label:"Industry Kits — $67–$97",icon:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'},
{id:"bring-customers-back-cohort",label:"Cohort — $197 founding",icon:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5M16 5.2a3.5 3.5 0 0 1 0 5.9M18.5 15.4c1.6.7 2.7 2.2 3.1 4.6"/>'},
{id:"ask-anything",label:"Ask Anything",icon:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3A2.6 2.6 0 0 1 12 7.5c1.4 0 2.5 1 2.5 2.3 0 1.8-2.5 2-2.5 3.7"/><path d="M12 17h.01"/>'},
{id:"resources",label:"Free Resources",icon:'<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 19h16"/>'},
{id:"blog",label:"Blog / Insights",icon:'<path d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h4"/>'},
{id:"partner",label:"Partner / Referral",icon:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>'},
{id:"press-kit",label:"Media / Press Kit",icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h6M7 13h10M7 17h7"/>'},
{id:"about",label:"About",icon:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.9-3.8 4-6 8-6s7.1 2.2 8 6"/>'},
{id:"contact",label:"Contact",icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'},
{id:"client-hub",label:"Client Hub",icon:'<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'},
{id:"sample-audit",label:"Sample Audit Report",icon:'<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>'},
{id:"onboarding",label:"Client Onboarding Pack",icon:'<path d="M4 6h16M4 12h16M4 18h10"/><path d="m17 17 2 2 4-4"/>'},
{id:"sample-proposal",label:"Sample Proposal",icon:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h4"/>'},
{id:"share-testimonial",label:"Share a Testimonial",icon:'<path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z"/>'},
{id:"trust-center",label:"Trust Center",icon:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/>'},
{id:"privacy",label:"Privacy Policy",icon:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/>'},
{id:"terms",label:"Terms of Service",icon:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6"/>'},
{id:"accessibility",label:"Accessibility",icon:'<circle cx="12" cy="5" r="2"/><path d="M4 9h16M12 9v5m0 0-3 6m3-6 3 6"/>'},
{id:"sitemap",label:"Sitemap",icon:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7l3 8M16 7l-3 8M8.5 6h7"/>'}
];
var GATED={}; PAGES.forEach(function(p){if(p.gated)GATED[p.id]=true;});
var entered=!!window.__rsEntered, lookingAround=true, unlocked=true; /* open site: nothing is gated */
var intendedPage=(location.hash.replace("#","").split("/")[0]||"home");
if(intendedPage==="welcome")intendedPage="home";
if(intendedPage==="founder-message")intendedPage="about"; /* Batch 47: bare #founder-message alias */
if(intendedPage==="curated-proof")intendedPage="home"; /* Batch 50: bare #curated-proof alias */
if(intendedPage==="industry-clinics")intendedPage="home"; /* Batch 54 industry alias */
if(intendedPage==="industry-salon-barber")intendedPage="home"; /* Batch 54 industry alias */
if(intendedPage==="industry-trades-hvac")intendedPage="home"; /* Batch 54 industry alias */
if(intendedPage==="industry-professional-local")intendedPage="home"; /* Batch 54 industry alias */

var sideNav=$("sideNav");
var NAV_GROUPS={"welcome-home":"The New World",clinics:"For your industry",videos:"Watch & build",maintenance:"Service deep-dives",pricing:"Grow with us","trust-center":"Trust & legal"};
PAGES.forEach(function(p){
 if(NAV_GROUPS[p.id]){var gl=document.createElement("p");gl.className="side-label";gl.textContent=NAV_GROUPS[p.id];sideNav.appendChild(gl);}
 var a=document.createElement("a");
 var navId=(p.id==="about")?"founder-letter":p.id; /* About opens the Founder Letter */
 a.href='#'+navId; a.dataset.nav=navId;
 a.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p.icon+"</svg>"+esc(p.label)+(p.gated?'<span class="lock" data-lock>🔒</span>':"");
 sideNav.appendChild(a);
});

/* Batch 58: salon in the sidebar industry list, inserted immediately
   after the nav build (not at end of file), idempotent. */
(function(){
 function addSalon58(){
  var nav=document.getElementById("sideNav");if(!nav)return;
  var existing=nav.querySelectorAll('[data-scroll="industry-salon-barber"]');
  for(var i=1;i<existing.length;i++)existing[i].parentNode.removeChild(existing[i]);
  if(existing.length)return;
  var a=document.createElement("a");
  a.href="#home/industry-salon-barber";a.dataset.nav="home";a.dataset.scroll="industry-salon-barber";
  a.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 7.9 20 19M8.1 16.1 20 5"/></svg>For Salons & Barbers';
  var anchor=nav.querySelector('[data-nav="cliniques-fr"]')||nav.querySelector('[data-nav="clinics"]');
  if(anchor&&anchor.nextSibling)nav.insertBefore(a,anchor.nextSibling);
  else nav.appendChild(a);
 }
 addSalon58();
 window.__rs58SalonNav=addSalon58;
})();

var pageEls={}; document.querySelectorAll(".page").forEach(function(el){pageEls[el.dataset.page]=el;});
var sitemapList=$("sitemapList");
if(sitemapList)sitemapList.innerHTML=PAGES.map(function(p){
 var navId=(p.id==="about")?"founder-letter":p.id;
 return '<li><a href="#'+navId+'" data-nav="'+navId+'">'+esc(p.label)+'</a></li>';
}).join("");
if(unlocked)document.querySelectorAll("[data-lock]").forEach(function(l){l.textContent="✓";});
var titles={}; PAGES.forEach(function(p){titles[p.id]=p.label+" — Revenue System | Iyanu David";});
titles.home="Revenue System — Bring Customers Back. Earn More. | Iyanu David";
titles.clinics="For Physio & Rehab Clinics — Free Clinic Revenue Audit | Revenue System";
titles["cliniques-fr"]="Pour les cliniques — Audit gratuit des revenus de votre clinique | Revenue System";
titles.fitness="For Fitness Coaches — Premium Coaching Platforms & Free Fitness Revenue Audit | Revenue System";
titles.saas="For SaaS & AI Brands — Interactive Heroes, Marketplaces & Trial Conversion | Revenue System";
titles.demos="Demo Library — 77 Labelled Demo Systems With Prices | Revenue System";
titles["demo-detail"]="Demo Project | Revenue System";
titles.systems="Systems in Action — Email Sequences, Automation, Chatbot Demos & Honest Comparison | Revenue System";
titles.blog="Blog / Insights — Retention, Clinic Follow-Up & Faceless AI Video | Revenue System";
titles["client-hub"]="Client Hub — Onboarding, Process, Revisions & Payment | Revenue System";
titles.welcome="Tell Us About Your Business — Revenue System | Iyanu David";
titles.ecommerce="For E-commerce Stores — Abandoned Checkout Recovery, Repeat Orders & Free Store Audit | Revenue System";
titles["local-services"]="For Local Service Businesses — Reviews, Reminders, Reactivation & Free Local Audit | Revenue System";
titles.creators="For Creators & Channels — Faceless Video Systems & Free Creator Audit | Revenue System";
titles.maintenance="Website Maintenance & Support — Care Plans, Security, Backups & Speed | Revenue System";
titles["seo-geo"]="SEO & GEO — Local SEO, Google Profile & AI-Search Visibility | Revenue System";
titles.analytics="Analytics & Tracking — Sample Dashboard, GA4 & Conversion Tracking Setup | Revenue System";
titles.partner="Partner / Referral — Refer a Business, Terms Agreed Per Partner | Revenue System";
titles.engineers="Hire Engineers (Concept — Waitlist Open) — Revenue System | Iyanu David";
titles["branding-packaging"]="Branding & Packaging — Luxury Packaging Concepts, Logo & Identity Process | Revenue System";
titles["business-assistants"]="Business Assistants — AI Assistants, Operations Assessment & Engagement Models | Revenue System";
titles["web-design-process"]="Web Design Process — Discovery to Grow, Sample Before/After | Revenue System";
titles["email-marketing"]="Email Marketing — Welcome, Win-Back, Reactivation & Sequence Builder | Revenue System";
titles.chatbots="Chatbots — Website & WhatsApp Bots, Live Demos & Human Handoff | Revenue System";
titles["social-media"]="Social Media Management & Automation — Pillars, Calendar & Faceless Video | Revenue System";
titles.consultation="Business Digital Consultation — Strategy Session, Audit & Roadmap | Revenue System";
titles["lead-generation"]="Lead Generation & Conversion — Funnel Anatomy & Scored Checklist | Revenue System";
titles.privacy="Privacy Policy — What Forms Collect, Storage, Opt-Out & Deletion | Revenue System";
titles.terms="Terms of Service — Scope, Payment, Revisions, Ownership | Revenue System";
titles["mobile-apps"]="Mobile App Development — iOS & Android Apps With Reminders & Retention | Revenue System";
titles["saas-mvp"]="SaaS MVP Development — Accounts, Stripe, AI Integration & Trial Conversion | Revenue System";
titles.automotive="For Automotive Services & Garages — Service Reminders, Reactivation & Free Garage Audit | Revenue System";
titles["launch-box"]="Revenue System Launch Box — Business & Marketplace Launch System, No Commission | Revenue System";
titles["hvac-home-services"]="For HVAC & Home Services — Emergency Booking, Estimate Follow-Up & Free HVAC Audit | Revenue System"; titles["trailer-dealers"]="For Trailer, Cargo & Equipment Dealers — Categorised Inquiries, Quote Follow-Up & Free Dealer Audit | Revenue System";
titles.recruitment="For Recruitment & Staffing — Employer Routing, Structured Inquiry & Planning-Cycle Nurture | Revenue System";
titles.events="For Events & Conferences — Registration Pages, Delegate Retention & Free Events Audit | Revenue System";
titles.photography="For Photographers & Creatives — Portfolio Sites That Convert to Commissions | Revenue System";
titles["case-studies"]="Case Studies — 32 Entries Grouped by Industry | Revenue System";
titles.accessibility="Accessibility Statement | Revenue System";
titles["path-chooser"]="Path Chooser — I Have an Idea or Free Revenue Audit | Revenue System";
titles["revenue-intelligence"]="Revenue Intelligence — Today's Insight, Daily Ideas to Earn More From Existing Customers | Revenue System"; titles["upgrade-finder"]="Upgrade Finder — What's Your Business's Next Upgrade? 2-Minute Quiz & Roadmap | Revenue System";
titles["start-here"]="Start Here — Choose Your Path: Clinic, Coach, SaaS, Store, Creator, App, Dealer, Recruitment or Launch Box | Revenue System";
titles.integrations="Integrations Directory — GoHighLevel, Kajabi, n8n, Stripe, WhatsApp & AI Tools I Build With | Revenue System";
titles["press-kit"]="Media / Press Kit — Founder Bio, Brand, Topics & Contact | Revenue System";
titles.results="Results & Proof — 32 Proof Entries (30 Portfolio Projects), Real Testimonial, Honest Labels | Revenue System";
titles["proof-by-service"]="Proof by Service — 17 Services, 17 Proof Projects, Honest Labels | Revenue System";
titles["sample-audit"]="Sample Free Revenue Audit Report — Labelled Sample, Fictional Clinic | Revenue System";
titles.onboarding="Client Onboarding Pack — Checklist, Timeline, Revisions & Payment Milestones | Revenue System";
titles["sample-proposal"]="Sample Proposal — Starter, Growth & Scale Options, Labelled Sample | Revenue System";
titles["share-testimonial"]="Share a Testimonial — Past Clients, Honest Moderation | Revenue System";

titles["value-vault"]="Value Vault — 1,075 Values, Open to Everyone | Revenue System";
titles["recommended-tools"]="Recommended Tools — Honest Tool Guide & Affiliate Disclosure | Revenue System";
titles["welcome-home"]="Welcome Home — Grow Calmly | Revenue System | Iyanu David";
titles["digital-products"]="Digital Products — Free Scorecard, $47 Reactivation Toolkit, Industry Kits & Cohort | Revenue System";
titles["ask-anything"]="Ask Anything — Price, Refunds, AI, Trust & Every Question Answered | Revenue System";
titles["founder-letter"]="Founder Letter — Don't Take My Simplicity For Stupidity | Iyanu David";
titles["reactivation-toolkit"]="Reactivation Toolkit — $47 Founding, Sample Chapter & 12 Win-Back Messages | Revenue System";
titles["industry-kits"]="Industry Kits — Clinics, Salons, Restaurants, E-commerce & Coaches ($67–$97) | Revenue System";
titles["bring-customers-back-cohort"]="Bring Customers Back Cohort — 6 Modules, $197 Founding | Revenue System";
titles["trust-center"]="Trust Center — Guarantees, Refunds, Privacy, AI Disclosure & Values | Revenue System";
titles["not-found"]="Page Not Found — Start Here | Revenue System";
var routeDescriptions={
home:"Revenue System helps businesses bring past customers back, keep current ones and grow repeat revenue with websites, email, automation, SEO and chatbots.",
"revenue-intelligence":"Revenue Intelligence: a daily, sourced insight labelled Forecast, Trend or Opportunity — all 200 insights across bring-customers-back, automation, AI, email and WhatsApp, SEO and AI search, video, conversion, analytics, pricing and industry spotlights. Searchable archive, save for later, daily email signup. Free insight only; paid work from $250, members save 30%.",
"upgrade-finder":"Upgrade Finder: a 2-minute, 12-question quiz on website, email, automation, SEO, video, follow-up and analytics. Your Next Upgrades ranked by income impact, each with paid service, Demo Project, starting price and 30% member saving, plus a 30/90/365-day roadmap to download or print. Free insight only; paid work from $250.",
"path-chooser":"Two calm paths: I have an idea (instant matching services, demos and starting prices) or I am just exploring (Free Revenue Audit, Revenue Health Score, money leaks and Revenue Calculator). Free insight only; paid work from $250, members save 30%.",
"start-here":"One choice routes you to the right Revenue System page for your clinic, coaching, SaaS, store, channel, app, trailer dealership, recruitment service or Launch Box — plus quiz and booking.",
welcome:"Optional 60-second form: tell us about your business and get a free Revenue Audit reviewed personally by Iyanu David. The full site is open without it.",
services:"All Revenue System services: websites, email marketing, automation, SEO/GEO, lead generation, chatbots, AI video, branding and more.",
demos:"Demo Library: 77 labelled demo systems with problems, solutions, estimate calculators and starting prices. Members save 30% on every build you commission.",
"demo-detail":"A labelled demo system: problem, solution, what is included, estimate calculator and starting price.",
systems:"Live demos: email sequences, automation blueprints, chatbot scenarios, content calendar and an honest comparison.",
work:"30 portfolio projects with mockups, videos and full articles — clinics, fitness, SaaS, apps, events, photography and more.",
"case-studies":"All 32 case-study entries by industry (30 projects plus editorial and AI video demo entries), with what was built, why it works and how it earns and retains customers.",
results:"Honest proof: a real Apoclu client testimonial, 30 projects and clearly labelled capability showcases.",
 "proof-by-service":"Proof by Service: one strongest proof project for each of the 17 service categories — 1 real client project, 7 personal projects, 8 labelled DEMOs and 1 concept — each showing what was built, income and retention mechanisms, from $250, members save 30%.",
clinics:"For physio, rehab and sports clinics: follow-up, reminders, reviews and reactivation that bring patients back. Free clinic audit.",
"cliniques-fr":"Pour les cliniques de physiothérapie et rééducation : suivi, rappels, avis et réactivation des patients. Audit gratuit.",
fitness:"Premium coaching platforms like Apoclu: program tiers, e-commerce, community and retention for fitness coaches.",
saas:"For SaaS and AI brands: interactive heroes, marketplaces, onboarding and trial-to-paid conversion systems.",
ecommerce:"For e-commerce stores: abandoned checkout recovery, post-purchase follow-up and repeat-order systems.",
"local-services":"For local services: reviews, reminders, reactivation and a website that turns searches into booked jobs.",
creators:"For creators and channels: faceless AI video systems, series formats and lead capture that monetises attention.",
videos:"Video Library: faceless AI video, portfolio walkthroughs and channel systems — watch the work, not just screenshots.",
engineers:"Hire Engineers concept waitlist: vetted product engineers matched to your build, concept stage — join the waitlist.",
maintenance:"Website maintenance and care plans: security, backups, updates, speed and small fixes handled monthly.",
"seo-geo":"SEO and GEO: local SEO, Google Business Profile and AI-search visibility so customers find you first.",
analytics:"Analytics and tracking: GA4, conversion events and a sample dashboard that shows what actually earns.",
partner:"Partner and referral program: refer a business, terms agreed per partner, tracked introductions.",
pricing:"Transparent pricing anchored $250–$5,000 by scope, membership with 30% off projects, confirmed in writing first.",
community:"Community: retention playbooks, wins, questions and member resources for Revenue System clients.",
resources:"Free resources and lead magnets: checklists, templates and guides to bring customers back.",
blog:"Insights on retention, clinic follow-up, win-back email and faceless AI video — practical, no fluff.",
about:"Meet Iyanu David, founder of Iyanu David Digital Revenue System — bring customers back, earn more.",
contact:"Contact Iyanu David: free Revenue Audit, WhatsApp, email and booking — one clear next step.",
"client-hub":"Client Hub: onboarding, process, revisions, payment and what to expect working with Revenue System.",
"branding-packaging":"Branding and luxury packaging concepts, logo and identity process that justify premium pricing.",
"business-assistants":"AI business assistants and operations assessment: automate admin, follow-up and customer communication.",
"web-design-process":"Web design process from discovery to grow, with sample before/after and conversion-first build steps.",
"email-marketing":"Email marketing: welcome, win-back and reactivation sequences, with a live sequence builder.",
chatbots:"Website and WhatsApp chatbots with live demos, lead capture and honest human handoff.",
"social-media":"Social media management and automation: content pillars, calendar and faceless video systems.",
consultation:"Business digital consultation: strategy session, audit and a prioritised revenue roadmap.",
"lead-generation":"Lead generation and conversion: funnel anatomy and a scored checklist to plug the leaks.",
privacy:"Privacy policy: what the forms collect, how it is stored, opt-out and deletion rights.",
terms:"Terms of service: scope, payment, revisions and ownership for Revenue System projects.",
accessibility:"Accessibility statement: keyboard navigation, focus, contrast, reduced motion and how to report a barrier.",
"mobile-apps":"Mobile app development for iOS and Android with reminders and retention built in — CarKit proof inside.",
"saas-mvp":"SaaS MVP development: accounts, Stripe billing, AI integration and trial conversion — Dashform proof inside.",
automotive:"For garages and automotive services: service reminders, reactivation and a free garage audit.",
 "launch-box":"Revenue System Launch Box: Business Launch Box for local businesses and Marketplace Launch Box for takeaway/local ordering — customer, vendor, driver and admin web views, consented follow-up, retention campaigns, no Revenue System commission. Starter from $250, Growth from $1,500, Scale $3,000-$5,000, members save 30%.",
 "hvac-home-services":"For HVAC and home services: emergency booking, instant estimates, estimate follow-up, review proof, crew recruitment and maintenance-plan retention. CoolComfort labelled DEMO inside; free HVAC audit, insight only.",
 "trailer-dealers":"For trailer, cargo, shed and equipment dealers: unit-level inquiries categorised by type, size, options, financing and timeline, quote follow-up cadence, not-ready nurture, post-delivery check-ins and purchase-based parts offers. Torque & Haul labelled DEMO inside; free dealer audit, insight only.",
 recruitment:"For recruitment and staffing services: employer inquiries routed separately from job seekers, structured intake by role, headcount and timeline, and seasonal planning-cycle nurture. Free recruitment audit, insight only.",
events:"For events and conferences: registration pages, delegate retention and a free events audit.",
photography:"For photographers: editorial portfolios that book clients — Marija Andric proof inside.",
integrations:"Integrations directory: GoHighLevel, Kajabi, n8n, Stripe, WhatsApp and the AI tools I build with.",
"press-kit":"Media and press kit: founder bio, brand assets, speaking topics and contact details.",
 "sample-audit":"A complete labelled sample Free Revenue Audit for a fictional clinic: leaks ranked, income and retention framing, first fix, downloadable.",
onboarding:"Client onboarding pack: what happens after yes, access/assets/brand/goals checklist, timeline, revisions and payment milestones.",
"sample-proposal":"A labelled sample proposal with Starter, Growth and Scale options inside the $250–$5,000 anchor, timeline and milestones.",
"share-testimonial":"Past clients share a testimonial with publishing permission; reviewed by Iyanu before anything is published.",
"value-vault":"Value Vault: 1,075 free value items — scripts, checklists, prompts, playbooks, worksheets, hooks, demos and tools — open to everyone, no sign-up needed.",
"recommended-tools":"Recommended Tools explained honestly: GoHighLevel, Systeme.io, Shopify, n8n, Webflow, Hostinger and Kajabi — who each fits, what it earns, the caution before you buy, and a clear affiliate disclosure. Ask Iyanu before paying for anything.",
"welcome-home":"Welcome home. Grow calmly. A new world of trust and values: Iyanu David, cool calm intelligent, the Values Charter, free Scorecard and one community with two doors.",
"digital-products":"Digital products ladder: free Bring-Customers-Back Scorecard, $47 founding Reactivation Toolkit, industry kits $67-97, Bring Customers Back cohort $197 founding, community and done-for-you from $250.",
"ask-anything":"Ask anything: price, refunds, guarantee, AI, where Iyanu is based, who it is not for, products, course and community — every question answered calmly.",
"founder-letter":"A letter from Iyanu David: cool, calm, intelligent. Don't Take My Simplicity For Stupidity — values, trust and a calm welcome home.",
"reactivation-toolkit":"Reactivation Toolkit, $47 founding: full contents, Chapter 1 and workbook sample free, 12 win-back messages with 3 in full. Order by WhatsApp/email; manual delivery after payment.",
"trust-center":"Trust Center: honesty guarantee, refunds confirmed before payment, manual WhatsApp/email delivery, privacy, AI disclosure, honesty policy and the Values Charter.",
"industry-kits":"Industry Kits $67-97 founding: clinics, salons, restaurants, e-commerce and coaches — contents and template previews for every kit.",
"bring-customers-back-cohort":"Bring Customers Back cohort: 6 modules over 6 weeks, downloadable curriculum, sample lesson, founding application, who it is for and not for, $197 founding / $297.",
"not-found":"That page could not be found. Start Here routes you to the right Revenue System page in one choice.",
sitemap:"Sitemap: every Revenue System page in one place — services, industries, proof, 77 demos, products, community and trust pages."
};
function setMeta(sel,attr,val){var el=document.querySelector(sel);if(el)el.setAttribute(attr,val);}
function updateRouteMeta(id,opts){
 opts=opts||{};
 var title=opts.title||titles[id]||titles.home, desc=opts.desc||routeDescriptions[id]||routeDescriptions.home;
 var url=opts.url||("https://iyanudavidstandardteckhome.github.io/Revenue-System/#"+id);
 setMeta('meta[name="description"]',"content",desc);
 setMeta('link[rel="canonical"]',"href","https://iyanudavidstandardteckhome.github.io/Revenue-System/");
 setMeta('meta[property="og:title"]',"content",title);
 setMeta('meta[property="og:description"]',"content",desc);
 setMeta('meta[property="og:url"]',"content",url);
 setMeta('meta[property="og:type"]',"content",opts.type||"website");
 setMeta('meta[property="og:locale"]',"content","en_NG");
 setMeta('meta[name="twitter:site"]',"content","@revenuesystemss");
 setMeta('meta[name="twitter:creator"]',"content","@revenuesystemss");
 setMeta('meta[name="twitter:title"]',"content",title);
 setMeta('meta[name="twitter:description"]',"content",desc);
 document.documentElement.lang=(id==="cliniques-fr")?"fr":"en";
 var schema=document.getElementById("routeSchema");
 if(!schema){schema=document.createElement("script");schema.type="application/ld+json";schema.id="routeSchema";document.head.appendChild(schema);}
 var label=opts.label||(PAGES.filter(function(p){return p.id===id;})[0]||{}).label||title;
 var graph=(id==="home")?[]:[{"@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Home","item":"https://iyanudavidstandardteckhome.github.io/Revenue-System/#home"},
   {"@type":"ListItem","position":2,"name":label,"item":url}]}];
 if(opts.type==="article"){var art={"@type":"Article","headline":opts.headline||title,"description":desc,"url":url,"mainEntityOfPage":{"@type":"WebPage","@id":url},"image":"https://iyanudavidstandardteckhome.github.io/Revenue-System/assets/og-share.jpg","author":{"@type":"Person","@id":"https://iyanudavidstandardteckhome.github.io/Revenue-System/#iyanu","name":"Iyanu David"},"publisher":{"@id":"https://iyanudavidstandardteckhome.github.io/Revenue-System/#business"}};if(opts.iso){art.datePublished=opts.iso;art.dateModified=opts.iso;}graph.push(art);}
 else if(id==="blog")graph.push({"@type":"Blog","name":title,"description":desc,"url":url,"author":{"@type":"Person","name":"Iyanu David"}});
 else if(["services","email-marketing","chatbots","social-media","consultation","lead-generation","maintenance","seo-geo","analytics","mobile-apps","saas-mvp","branding-packaging","business-assistants","web-design-process","launch-box"].indexOf(id)>-1)
  graph.push({"@type":"Service","name":label,"description":desc,"url":url,"provider":{"@id":"https://iyanudavidstandardteckhome.github.io/Revenue-System/#business"},"areaServed":"Worldwide"});
 schema.textContent=JSON.stringify({"@context":"https://schema.org","@graph":graph});
}
window.__rsUpdateMeta=updateRouteMeta;
var robotsMeta=null;
function setNoindex(on){
 if(on&&!robotsMeta){robotsMeta=document.createElement("meta");robotsMeta.name="robots";robotsMeta.content="noindex, nofollow";document.head.appendChild(robotsMeta);}
 if(!on&&robotsMeta){robotsMeta.remove();robotsMeta=null;}
}
function destHash(id,scrollTarget){
 if(id==="blog"&&scrollTarget&&scrollTarget.indexOf("article-")===0)return "#blog/"+scrollTarget.slice(8);
 return "#"+id+(scrollTarget?"/"+scrollTarget:"");
}
window.destHash=destHash;
var rsRouteCount=0;
function focusRouteHeading(id){
 var page=pageEls[id];if(!page)return;
 var h=page.querySelector("h1")||$("main");
 if(h){if(h.tagName==="H1")h.setAttribute("tabindex","-1");h.focus({preventScroll:true});}
}
window.__rsFocusRouteHeading=focusRouteHeading;
function showPage(id,scrollTarget){
 rsRouteCount++;
 if(id==="main"){
  if(document.querySelector(".page.active")){
   var mainEl=$("main");if(mainEl){mainEl.focus({preventScroll:true});mainEl.scrollIntoView({block:"start"});}
   return;
  }
  id='home';
 }
 if(id&&id.indexOf("/")>-1&&id.indexOf("demo/")!==0){
  var parts=id.split("/");id=parts[0];
  var rest=parts.slice(1).join("/");
  if(id==="blog"&&rest)scrollTarget="article-"+rest;
  else if(rest)scrollTarget=scrollTarget||rest;
 }
 if(id==="lead-engine"){id='home';scrollTarget=scrollTarget||"lead-engine";}
 /* Batch 47: bare #founder-message is an alias for the canonical
    #about/founder-message deep link (article inside About), never 404. */
 if(id==="founder-message"){id='about';scrollTarget=scrollTarget||"founder-message";
  try{history.replaceState(null,"","#about/founder-message");}catch(e){}}
 /* Batch 50: bare #curated-proof is an alias for the canonical
    #home/curated-proof section (curated proof on Home), never 404. */
 if(id==="curated-proof"){id='home';scrollTarget=scrollTarget||"curated-proof";
  try{history.replaceState(null,"","#home/curated-proof");}catch(e){}}
 /* Batch 54: bare industry landing aliases -> canonical #home/<section>. */
 if(["industry-clinics","industry-salon-barber","industry-trades-hvac","industry-professional-local"].indexOf(id)>-1){
  scrollTarget=scrollTarget||id;id='home';
  try{history.replaceState(null,"","#home/"+scrollTarget);}catch(e){}}
 if(id&&id.indexOf("demo/")===0){
  var dslug=id.slice(5);
  if(window.__rsOpenDemo){
   if(window.__rsOpenDemo(dslug,true))return;
   window.__rsPendingDemo=null;id='not-found';scrollTarget=null;
  }else{window.__rsPendingDemo=dslug;id="demo-detail";}
 }
 if(!pageEls[id])id='not-found';
 /* lazy first-visit rendering (Vault / Demo Library / Blog list) */
 if(id==="value-vault"&&window.__rsEnsureVault)window.__rsEnsureVault();
 if(id==="demos"&&window.__rsEnsureDemos)window.__rsEnsureDemos();
 if(id==="blog"&&window.__rsEnsureBlog)window.__rsEnsureBlog();
 if(id==="revenue-intelligence"&&window.__rsEnsureInsights)window.__rsEnsureInsights();
 Object.keys(pageEls).forEach(function(k){var on=(k===id);pageEls[k].classList.toggle("active",on);pageEls[k].hidden=!on;if(on)pageEls[k].removeAttribute("aria-hidden");else pageEls[k].setAttribute("aria-hidden","true");});
 sideNav.querySelectorAll("a").forEach(function(a){
   if(a.dataset.nav===id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
 $("topPath").textContent=id;
 setNoindex(id==="not-found");
 var articleSlug=(id==="blog"&&scrollTarget&&scrollTarget.indexOf("article-")===0)?scrollTarget.slice(8):null;
 var post=articleSlug&&typeof BLOG_POSTS!=="undefined"?BLOG_POSTS.filter(function(b){return b.slug===articleSlug;})[0]:null;
 var articleEl=articleSlug?$("article-"+articleSlug):null;
 if(id==="blog"){
  if(articleSlug&&post&&articleEl){
   if(window.__rsSetBlogMode)window.__rsSetBlogMode(articleSlug,null);
   document.title=post.title+" — Revenue System Insights | Iyanu David";
   updateRouteMeta("blog",{title:document.title,headline:post.title,desc:post.desc,type:"article",
    label:post.title,iso:post.iso,url:"https://iyanudavidstandardteckhome.github.io/Revenue-System/#blog/"+post.slug});
  }else{
   if(window.__rsSetBlogMode)window.__rsSetBlogMode(null,articleSlug);
   document.title=titles.blog;updateRouteMeta("blog");
   scrollTarget=null;
  }
 }else{
  document.title=titles[id]||titles.home;updateRouteMeta(id);
 }
 if(scrollTarget){var t=$(scrollTarget);if(t){
  if(t.hidden&&(t.classList.contains("service-proof-card")||t.classList.contains("svc-card")))t.hidden=false;
  var isArticle=scrollTarget.indexOf("article-")===0;
  setTimeout(function(){
   t.scrollIntoView({behavior:isArticle?"auto":"smooth",block:"start"});
   if(isArticle){var ah=t.querySelector("h2");if(ah){ah.setAttribute("tabindex","-1");ah.focus({preventScroll:true});}}
  },40);return;}}
 window.scrollTo(0,0);
 if(rsRouteCount>1)focusRouteHeading(id);
}
window.showPage=showPage;
document.addEventListener("click",function(e){
 var skipLink=e.target.closest(".skip-link");
 if(skipLink){e.preventDefault();var mainEl=$("main");if(mainEl){mainEl.focus({preventScroll:true});mainEl.scrollIntoView({block:"start"});}return;}
 var planBtn=e.target.closest("[data-plan]");
 if(planBtn&&$("mPlan"))$("mPlan").value=planBtn.dataset.plan;
 var openEntry=e.target.closest("[data-open-entry]");
 if(openEntry){e.preventDefault();openGate();return;}
 var sl=e.target.closest("[data-scroll-link]");
 if(sl){e.preventDefault();var t=$(sl.dataset.scrollLink);if(t)t.scrollIntoView({behavior:"smooth"});return;}
 var link=e.target.closest("[data-nav]"); if(!link)return;
 e.preventDefault();
 var id=link.dataset.nav;
 if(link.dataset.auditSource&&$("fMsg")){
  if(window.rsSetInterest)window.rsSetInterest(link.dataset.auditSource,(link.dataset.auditMsg||"Please include this in my free revenue audit.")+" (Source: "+link.dataset.auditSource+")");
  else{window.__rsInterest=link.dataset.auditSource;try{sessionStorage.setItem("rs_interest_v1",link.dataset.auditSource);}catch(e){}
  if($("fMsg"))$("fMsg").value=(link.dataset.auditMsg||"Please include this in my free revenue audit.")+" (Source: "+link.dataset.auditSource+")";
  if(typeof refreshBuilder==="function")refreshBuilder();}
 }
 if(link.dataset.auditIndustry&&$("fIndustry")){$("fIndustry").value=link.dataset.auditIndustry;if(typeof refreshBuilder==="function")refreshBuilder();}
 if(link.dataset.auditService&&$("fService")){$("fService").value=link.dataset.auditService;if(typeof refreshBuilder==="function")refreshBuilder();}
 if(link.dataset.bookTopic&&$("bTopic"))$("bTopic").value=link.dataset.bookTopic;
 if(link.dataset.bookNote&&$("bNotes"))$("bNotes").value=link.dataset.bookNote;
 var gateEl2=$("welcomeDialog");
 if(gateEl2&&!gateEl2.hidden&&(id==="trust-center"||id==="privacy"||id==="terms"||id==="accessibility")){
  gateEl2.hidden=true;document.body.classList.remove("gate-open");
 }
 var dest=destHash(id,link.dataset.scroll||null);
 if(location.hash!==dest)history.pushState(null,"",dest);
 showPage(id,link.dataset.scroll||null);
 $("chatPanel").hidden=true; $("chatTeaser").hidden=true; $("chatBadge").hidden=true;
 $("chatBtn").setAttribute("aria-expanded","false");
});
window.addEventListener("hashchange",function(){(function prefillReturning(){
 var prev=storedLead();if(!prev)return;
 [["mName",prev.name],["mEmail",prev.email],["mPhone",prev.phone],["mBiz",prev.biz],
  ["fName",prev.name],["fEmail",prev.email],["fPhone",prev.phone],["fBiz",prev.biz]
 ].forEach(function(pair){var el=$(pair[0]);if(el&&pair[1]&&!el.value)el.value=pair[1];});
 refreshBuilder();
})();
showPage(location.hash.replace("#","")||"home");});

/* ---------- system stages ---------- */
var stages=[
{name:"Attract",sub:"SEO, GEO, AI video & social",note:"<b>Attract.</b> SEO, GEO and faceless AI video so the right customers find you first — Google, AI answers and social feeds."},
{name:"Convert",sub:"Websites, landing pages, chatbots",note:"<b>Convert.</b> Fast pages, clear offers and 24/7 chatbots turn visitors into enquiries, bookings and sales."},
{name:"Capture & nurture",sub:"Lead magnets, GHL, email",note:"<b>Capture & nurture.</b> Lead magnets and sequences keep interested people warm until they buy."},
{name:"Reactivate & retain",sub:"Re-engagement & loyalty",note:"<b>Reactivate & retain.</b> Campaigns that bring past customers back — even after years — and loyalty that keeps them."},
{name:"Automate & measure",sub:"Follow-ups, reminders, analytics",note:"<b>Automate & measure.</b> Instant replies, reminders and tracking, so nothing goes cold and decisions use evidence."}];
var flow=$("sysFlow"),note=$("sysNote");
stages.forEach(function(s,i){
 if(i>0){var l=document.createElement("div");l.className="sys-link";flow.appendChild(l);}
 var b=document.createElement("button");b.type="button";b.className="sys-node";
 b.setAttribute("aria-pressed",i===3?"true":"false");
 b.innerHTML='<span class="num">0'+(i+1)+'</span><span><b></b><small></small></span><span class="arrow">›</span>';
 b.querySelector("b").textContent=s.name;b.querySelector("small").textContent=s.sub;
 b.addEventListener("click",function(){flow.querySelectorAll(".sys-node").forEach(function(n){n.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed","true");note.innerHTML=s.note;});
 flow.appendChild(b);
});
note.innerHTML=stages[3].note;

/* ---------- testimonials (one-place) ---------- */
function renderTestimonials(el){
 if(!el)return;
 el.innerHTML=TESTIMONIALS.map(function(t){
  return '<article class="proof-card real">'+'<span class="tag-ok">Real client testimonial</span>'+'<p>“'+esc(t.quote)+'”</p><span class="who-ph">'+esc(t.who)+'</span> · <span style="color:var(--muted)">'+esc(t.meta)+"</span></article>";
 }).join("");
}
renderTestimonials($("homeTestimonials")); renderTestimonials($("workTestimonials"));
/* ---------- apoclu full-page zoom ---------- */
(function(){var btn=document.querySelector("[data-apoclu-zoom]"),box=$("apocluScroll");if(!btn||!box)return;
btn.addEventListener("click",function(){var on=box.classList.toggle("zoomed");btn.setAttribute("aria-pressed",on?"true":"false");btn.textContent=on?"Zoom out":"Zoom in";});})();

/* ---------- nexproto full-page zoom ---------- */
(function(){var btn=document.querySelector("[data-nexproto-zoom]"),box=$("nexprotoScroll");if(!btn||!box)return;
btn.addEventListener("click",function(){var on=box.classList.toggle("zoomed");btn.setAttribute("aria-pressed",on?"true":"false");btn.textContent=on?"Zoom out":"Zoom in";});})();

/* ---------- crypto scratchers scratch tickets ---------- */
document.querySelectorAll("[data-scratch]").forEach(function(t){
 t.addEventListener("click",function(){var on=t.classList.toggle("scratched");t.setAttribute("aria-pressed",on?"true":"false");});});

/* ---------- revenue calculator ---------- */
function calc(){
 var past=Math.round(Math.min(10000000,Math.max(0,parseFloat($("calcPast").value)||0))),
     aov=Math.min(1000000,Math.max(0,parseFloat($("calcAov").value)||0)),
     rate=Math.min(100,Math.max(0,parseFloat($("calcRate").value)||0)),
     freq=Math.min(52,Math.max(1,parseFloat($("calcFreq").value)||1)),
     returning=(past>0&&rate>0)?Math.min(past,Math.max(1,Math.round(past*rate/100))):0,
     first=returning*aov, year=first*freq;
 $("calcRateLabel").textContent=rate+"%";
 $("calcBig").textContent=moneyFmt(year);
 $("calcReturning").textContent=returning.toLocaleString("en-US");
 $("calcFirst").textContent=moneyFmt(first);
 $("calcYear").textContent=moneyFmt(year);
 $("calcSentence").textContent="If "+returning.toLocaleString("en-US")+" of your "+past.toLocaleString("en-US")+" past customers return and spend "+moneyFmt(aov)+" "+(freq===1?"once":freq+" times")+" a year…";
}
["calcPast","calcAov","calcRate","calcFreq"].forEach(function(id){$(id).addEventListener("input",calc);});
calc();

/* ---------- services explorer: searchable, filterable, expandable ---------- */

/* purchase-based next piece per category (one relevant offer, never stacked) */
var NEXT_PIECE={
 web:["a website","Website Maintenance & Support","Care keeps your site fast, secure and selling (income protected), and email follow-up turns its one-time buyers into returning customers (retention).","services","service-maint"],
 maint:["website maintenance","Email Marketing","Your site stays earning; welcome and win-back emails bring past buyers back without new ad spend (income) and keep you first in mind between purchases (retention).","services","service-email"],
 email:["email marketing","Lead Magnets","Your sequences bring people back; a lead magnet grows the list they work on, so more new enquiries arrive (income) and more past customers stay reachable (retention).","services","service-magnets"],
 auto:["automation","Chatbots","Follow-up now runs itself; a labelled chat assistant answers common questions instantly and captures after-hours leads (income), then hands hot prospects to you with context (retention).","services","service-chatbots"],
 seo:["SEO & visibility","Lead Generation & Conversion","More people can find you; the next leak is usually the enquiry path itself — quote and booking forms tied to each service turn found visitors into enquiries (income) you can follow up (retention).","services","service-lead"],
 lead:["lead generation","Email Marketing","You capture named leads; follow-up sequences convert the undecided (income) and reactivate past buyers before they drift (retention).","services","service-email"],
 analytics:["analytics & tracking","Business Automation","You can see what earns; automation acts on it — instant replies, reminders and routing recover sales (income) and stop customers being forgotten (retention).","services","service-auto"],
 consult:["a consultation & plan","Your first Starter build","The plan is sequenced; the highest-impact fix built first starts earning (income) while the retention pieces are phased in honestly (retention). Starter from $250.","pricing",null],
 chatbots:["a chatbot","Business Automation","Your assistant captures leads around the clock; automation follows every captured enquiry up until it books (income) and reminds customers back (retention).","services","service-auto"],
 assistants:["business assistants","Business Automation","Assisted work gets faster; connected automation removes the repetitive chasing entirely (income recovered) and keeps every customer touchpoint consistent (retention).","services","service-auto"],
 aivideo:["AI video ads","Social Media Management & Automation","The ads exist; a scheduled social system puts them in front of buyers daily (income) and gives past customers fresh reasons to return (retention).","services","service-social"],
 social:["a social media system","Lead Magnets","Followers are rented reach; a lead magnet turns them into an owned email list you can sell to (income) and bring back (retention) without an algorithm's permission.","services","service-magnets"],
 ghl:["a GoHighLevel (GHL) setup","Community Membership","You have the system; membership takes 30% off every future project with priority support — cheaper growth (income) and a community that keeps owners returning (retention). $150/mo, $600/6mo, $1,000/yr.","community",null],
 kajabi:["a Kajabi setup","Email Marketing","Your courses are packaged; launch, onboarding and win-back sequences fill cohorts (income) and keep students progressing and renewing (retention).","services","service-email"],
 magnets:["a lead magnet","Email Marketing","The magnet captures names; a welcome sequence turns downloads into buyers (income) and a win-back sequence brings lapsed customers home (retention).","services","service-email"],
 digital:["a digital product or the Toolkit","Done-for-you Free Revenue Audit","You've seen the method; a free audit maps it onto your business specifically — where income leaks and where past customers drift — and implementation is quoted in writing. Free insight only; builds from $250.","contact","audit-builder"],
 engineers:["the Hire-Engineers platform","Community Membership","You have the platform; membership takes 30% off every future build and optimisation, with priority support as it grows (income) and owners who stay (retention). $150/mo, $600/6mo, $1,000/yr.","community",null]
};
function nextPieceHTML(cat){
 var nx=NEXT_PIECE[cat.id]; if(!nx)return "";
 return '<div class="next-piece"><span class="np-label">Already bought '+esc(nx[0])+'?</span>'+
  'The natural next piece is <b>'+esc(nx[1])+'</b>. '+esc(nx[2])+
  ' Scoped and priced in writing before anything starts; members save 30% on paid work.'+
  '<span class="np-links"><a href="#'+nx[3]+'" data-nav="'+nx[3]+'"'+(nx[4]?' data-scroll="'+nx[4]+'"':'')+'>See '+esc(nx[1])+' →</a>'+
  '<a href="#contact" data-nav="contact" data-scroll="audit-builder">Or map it in your free audit →</a></span></div>';
}
var grid=$("svcGrid"),filtersEl=$("svcFilters"),searchEl=$("svcSearch"),countEl=$("svcCount"),noRes=$("noResults"),activeCat="all",wasSearching=false;
var totalListed=0,coreListed=0,growthListed=0;
SERVICES.forEach(function(cat,idx){
 totalListed+=cat.items.length;
 if(idx<8)coreListed+=cat.items.length; else growthListed+=cat.items.length;
 var card=document.createElement("article");card.className="svc-card";card.dataset.cat=cat.id;card.id="service-"+cat.id;card.style.scrollMarginTop="92px";
 var chips=cat.items.map(function(it){
  return '<li data-name="'+esc(it.toLowerCase())+'" data-label="'+esc(it)+'"><a href="#contact" data-nav="contact" data-scroll="audit-builder" data-service="'+esc(it)+'" data-cat-title="'+esc(cat.title)+'" title="Ask about '+esc(it)+' in your free audit">'+esc(it)+'</a><a class="chip-proof" href="#proof-by-service/proof-'+cat.id+'" data-nav="proof-by-service" data-scroll="proof-'+cat.id+'" aria-label="See proof for '+esc(it)+' ('+esc(cat.title)+')" title="See proof for this service">Proof</a></li>';
 }).join("");
 card.innerHTML=
  '<div class="svc-top"><span class="svc-ico" aria-hidden="true">'+esc(cat.icon)+'</span><div><span class="tag">'+esc(cat.stage)+" · "+cat.items.length+' services</span> <span class="svc-kind">'+(idx<8?"Core catalogue":"Growth category")+"</span><h3>"+esc(cat.title)+"</h3></div></div>"+
  '<div class="svc-block"><b>The problem it solves</b><p>'+esc(cat.problem)+"</p></div>"+
  '<div class="svc-block"><b>How it earns more / keeps customers</b><p>'+esc(cat.money)+"</p></div>"+
  '<div class="ba"><div class="before"><b>Before</b>'+esc(cat.before)+'</div><div class="after"><b>After</b>'+esc(cat.after)+"</div></div>"+
  nextPieceHTML(cat)+
  '<div class="svc-more" hidden><p class="svc-kind" style="margin:16px 0 2px">All '+cat.items.length+' services — tap a service to ask about it, or tap Proof beside it to open this category\'s proof project</p><ul class="chips">'+chips+"</ul></div>"+
  '<div class="svc-cta-row"><button type="button" class="svc-toggle" aria-expanded="false">See all '+cat.items.length+' services ↓</button><a class="svc-proof-link" href="#proof-by-service/proof-'+cat.id+'" data-nav="proof-by-service" data-scroll="proof-'+cat.id+'">See proof for this service →</a>'+
  '<a class="svc-cta" href="mailto:'+EMAIL+"?subject="+encodeURIComponent("Enquiry: "+cat.title)+"&body="+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website.\n\nI'm interested in "+cat.title+" for my business.\n\nBusiness:\nWebsite (if any):\nWhat I need:\n\nThanks!")+'">Ask about '+esc(cat.title)+" →</a></div>";
 grid.appendChild(card);
});
if($("svcCatalogueNote"))$("svcCatalogueNote").textContent=totalListed+" services listed: "+coreListed+" core entries (116 unique — 3 sit in two areas) + "+growthListed+" across 9 growth categories. Tap a service to ask about it in your free audit, or tap Proof beside any service to open its category proof project (17/17 categories covered).";
function setCardOpen(card,open){
 var more=card.querySelector(".svc-more"),btn=card.querySelector(".svc-toggle");
 if(!more||!btn)return;
 more.hidden=!open;
 btn.setAttribute("aria-expanded",open?"true":"false");
 btn.textContent=open?"Hide services ↑":"See all "+card.querySelectorAll(".chips li").length+" services ↓";
}
grid.addEventListener("click",function(e){
 var toggle=e.target.closest(".svc-toggle");
 if(toggle){var card=toggle.closest(".svc-card");setCardOpen(card,card.querySelector(".svc-more").hidden);return;}
 var svc=e.target.closest("[data-service]");
 if(svc&&$("fMsg")){
  var svcInterest=svc.dataset.service+" ("+svc.dataset.catTitle+")";
  if(window.rsSetInterest)window.rsSetInterest(svcInterest,"I'm interested in "+svcInterest+". Please include it in my free revenue audit.");
  else{window.__rsInterest=svcInterest;try{sessionStorage.setItem("rs_interest_v1",svcInterest);}catch(e){}
  $("fMsg").value="I'm interested in "+svcInterest+". Please include it in my free revenue audit.";
  if(typeof refreshBuilder==="function")refreshBuilder();}
 }
});
[{id:"all",label:"All 17 categories"}].concat(SERVICES.map(function(c){return{id:c.id,label:c.title};})).forEach(function(f){
 var b=document.createElement("button");b.type="button";b.className="filter";b.textContent=f.label;
 b.setAttribute("aria-pressed",f.id==="all"?"true":"false");
 b.addEventListener("click",function(){activeCat=f.id;filtersEl.querySelectorAll(".filter").forEach(function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed","true");applyFilter();});
 filtersEl.appendChild(b);
});
function applyFilter(){
 var q=searchEl.value.trim().toLowerCase(),visible=0,cards=0;
 grid.querySelectorAll(".svc-card").forEach(function(card){
  var catMatch=activeCat==="all"||card.dataset.cat===activeCat,shown=0;
  var titleMatch=q&&card.querySelector("h3").textContent.toLowerCase().indexOf(q)!==-1;
  card.querySelectorAll(".chips li").forEach(function(li){
   var name=li.dataset.name,match=!q||titleMatch||name.indexOf(q)!==-1;
   var link=li.querySelector("a"),orig=li.dataset.label;
   li.hidden=!(catMatch&&match);
   if(catMatch&&match){shown++;visible++;
    if(q&&!titleMatch){var idx=name.indexOf(q);
     link.innerHTML=esc(orig.slice(0,idx))+"<mark>"+esc(orig.slice(idx,idx+q.length))+"</mark>"+esc(orig.slice(idx+q.length));
    }else link.textContent=orig;}
  });
  card.hidden=!(catMatch&&shown>0); if(!card.hidden)cards++;
  if(q&&catMatch&&shown>0)setCardOpen(card,true);
  else if(!q&&wasSearching)setCardOpen(card,false);
  else if(!q&&activeCat!=="all"&&catMatch)setCardOpen(card,true);
 });
 wasSearching=!!q;
 noRes.hidden=cards>0;
 countEl.textContent=visible+" services shown · "+cards+" of 17 categories · 116 unique core";
}
searchEl.addEventListener("input",applyFilter); applyFilter();
if($("svcExpandAll"))$("svcExpandAll").addEventListener("click",function(){
 grid.querySelectorAll(".svc-card").forEach(function(card){if(!card.hidden)setCardOpen(card,true);});
});
if($("svcCollapseAll"))$("svcCollapseAll").addEventListener("click",function(){
 grid.querySelectorAll(".svc-card").forEach(function(card){setCardOpen(card,false);});
});


function serviceById(id){return SERVICES.filter(function(s){return s.id===id;})[0];}
/* ---------- proof by service: 17 categories, 17 proof projects ---------- */
(function(){
 var gridEl=$("serviceProofGrid"); if(!gridEl)return;
 function labelClass(label){return label==="DEMO"?"demo":label==="Concept"?"concept":"";}
 gridEl.innerHTML=SERVICE_PROOF.map(function(p,idx){
  var svc=serviceById(p.id)||{title:p.id};
  var visual=p.visual.kind==="image"
   ? '<div class="proof-visual"><div class="proof-visual-head"><span>'+esc(p.visual.head)+'</span><span>'+esc(p.label)+'</span></div><img src="'+esc(p.visual.src||(document.querySelector('img[data-dup-key="'+p.visual.srcKey+'"]')||{}).src||'')+'" alt="'+esc(p.visual.alt)+'" width="800" height="450" loading="lazy" decoding="async"></div>'
   : '<div class="proof-visual" role="img" aria-label="'+esc(p.title)+' — sample deliverable outline: '+esc(p.visual.steps.join("; "))+'"><div class="proof-visual-head"><span>'+esc(p.visual.head)+'</span><span>'+esc(p.label)+'</span></div><div class="proof-flow" aria-hidden="true">'+p.visual.steps.map(function(step,i){return '<span><i>'+(i+1)+'</i>'+esc(step)+'</span>';}).join("")+'</div></div>';
  var waText="Hi Iyanu, I found you through the Revenue System website. I saw the "+p.label+" proof project for "+svc.title+" — "+p.title+". I'd like something like this for my business. Please tell me the next step.";
  return '<article class="service-proof-card" id="proof-'+p.id+'" data-proof-label="'+esc(p.label)+'">'
   +'<div class="service-proof-top"><span class="service-proof-service">'+(idx+1)+' / 17 · '+esc(svc.title)+'</span><span class="proof-label '+labelClass(p.label)+'">'+esc(p.label)+'</span></div>'
   +'<h3>'+esc(p.title)+'</h3><p>'+esc(p.built)+'</p>'+visual
   +'<ul class="proof-features">'+p.features.map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ul>'
   +'<div class="proof-money"><div><b>How it helps generate income</b><p>'+esc(p.income)+'</p></div><div><b>How it retains / brings back customers</b><p>'+esc(p.retention)+'</p></div></div>'
   +'<div class="proof-price">Projects from $250 by scope · Members save 30%<small>Exact price confirmed in writing before paid work begins.</small></div>'
   +'<div class="proof-actions"><a class="btn btn-primary btn-sm" href="#'+esc(p.nav)+(p.scroll?'/'+esc(p.scroll):'')+'" data-nav="'+esc(p.nav)+'"'+(p.scroll?' data-scroll="'+esc(p.scroll)+'"':'')+'>'+esc(p.view)+' →</a>'
   +'<a class="btn btn-ghost btn-sm" href="https://wa.me/2347040542213?text='+encodeURIComponent(waText)+'" target="_blank" rel="noopener">WhatsApp Iyanu</a>'
   +'<a class="btn btn-ghost btn-sm" href="#contact" data-nav="contact" data-scroll="audit-builder" data-audit-source="Proof by Service — '+esc(svc.title)+'" data-audit-msg="I saw the '+esc(p.label)+' proof project for '+esc(svc.title)+' ('+esc(p.title)+'). Please include the closest version for my business in my free revenue audit.">Free Revenue Audit</a></div>'
   +'</article>';
 }).join("");
 var countEl2=$("serviceProofCount");
 document.querySelectorAll("[data-proof-label-filter]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var label=btn.dataset.proofLabelFilter,shown=0;
   document.querySelectorAll("[data-proof-label-filter]").forEach(function(b){b.setAttribute("aria-pressed",b===btn?"true":"false");});
   gridEl.querySelectorAll(".service-proof-card").forEach(function(card){
    var show=label==="all"||card.dataset.proofLabel===label;
    card.hidden=!show; if(show)shown++;
   });
   if(countEl2)countEl2.textContent=label==="all"
    ? "Showing all 17 proof projects — one for every service category."
    : "Showing "+shown+" "+label+" proof project"+(shown===1?"":"s")+" of 17. Every category still has exactly one proof project.";
  });
 });
})();

/* ---------- portfolio / counters / before-after ---------- */
$("repoGrid").innerHTML=PORTFOLIO.map(function(r){
 var ext=/^https?:/.test(r.live);
 return '<article class="repo" id="repo-'+esc(r.repo)+'" style="scroll-margin-top:92px"><div class="repo-head"><span class="owner">iyanu-david /</span><span class="name">'+esc(r.repo)+'</span>'+(r.tag?'<span class="tag-ph">'+esc(r.tag)+'</span>':r.liveWork?'<span class="tag-ok">Live work</span>':'<span class="tag-ph">Sample</span>')+'</div>'+
 "<h3>"+esc(r.title)+"</h3><p>"+esc(r.desc)+'</p><p class="result"><span>'+(r.liveWork?"See it live":"Result it achieved")+'</span>'+esc(r.result)+"</p>"+
 '<div class="repo-meta"><span><span class="dot"></span>'+esc(r.cat)+"</span>"+r.meta.map(function(m){return "<span>"+esc(m)+"</span>";}).join("")+"</div>"+
 '<a class="btn btn-ghost btn-sm" href="'+esc(r.live)+'"'+(ext?' target="_blank" rel="noopener"':' data-nav="'+esc(r.live.replace("#",""))+'"'+(r.scroll?' data-scroll="'+esc(r.scroll)+'"':''))+'>'+esc(r.liveLabel)+" →</a>"+(r.scroll?' <a class="btn btn-ghost btn-sm" href="#work" data-nav="work" data-scroll="'+esc(r.scroll)+'">Read the case study →</a>':"")+"</article>";
}).join("");
var counted=false;
function runCounters(){
 if(counted)return; counted=true;
 document.querySelectorAll("[data-count]").forEach(function(el){
  var target=parseInt(el.dataset.count,10),start=null;
  function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/1100);el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
 });
}
$("baRange").addEventListener("input",function(){$("baAfterWrap").style.width=this.value+"%";});

/* ---------- videos ---------- */
var VID_CATS=[{id:"all",label:"All videos"},{id:"ugc",label:"Faceless UGC"},{id:"ads",label:"Commercial Ads"},{id:"unboxing",label:"Product Unboxing"},{id:"services",label:"Service Ads"},{id:"entertainment",label:"AI Entertainment"}];
var catLabel={};VID_CATS.forEach(function(c){catLabel[c.id]=c.label;});
var vidGrid=$("vidGrid"),vidFilters=$("vidFilters"),activeVid="all";
VIDEOS.forEach(function(v){
 var card=document.createElement("article");card.className="vid";card.dataset.cat=v.cat;
 card.innerHTML='<button type="button" class="vid-thumb" aria-label="Play '+esc(v.title)+'">'+(v.poster?'<img class="vid-poster-blur" src="'+esc(v.poster)+'" alt="" aria-hidden="true" width="720" height="1280" loading="lazy" decoding="async" onload="this.classList.add(\'is-loaded\')"><img class="vid-poster" src="'+esc(v.poster)+'" alt="'+esc(v.title)+'" width="720" height="1280" loading="lazy" decoding="async" onload="this.classList.add(\'is-loaded\')">':"")+'<span class="play">▶</span><span class="dur">'+(v.dur?v.dur:v.youtubeId?"YouTube":"Real work")+"</span></button>"+
  '<div class="vid-body"><span class="'+(v.real?"tag-ok":"tag-ph")+'">'+esc(catLabel[v.cat])+(v.badge?" · "+esc(v.badge):v.real?" · Real work":"")+"</span><h3>"+esc(v.title)+"</h3><p>"+esc(v.desc)+"</p></div>";
 card.querySelector(".vid-thumb").addEventListener("click",function(){
  if(v.local){
   var vid=document.createElement("video");vid.controls=true;vid.playsInline=true;vid.preload="none";vid.width=480;vid.height=854;
   if(v.poster)vid.poster=v.poster;vid.setAttribute("aria-label",v.title);
   var src=document.createElement("source");src.src=v.local;src.type="video/mp4";vid.appendChild(src);if(v.captions){var tr=document.createElement("track");tr.kind="captions";tr.srclang="en";tr.label="English";tr.src=v.captions;if(v.captionsDefault)tr.default=true;vid.appendChild(tr);if(v.captionsDefault&&vid.textTracks&&vid.textTracks[0]){try{vid.textTracks[0].mode="showing";}catch(e){}}}
   this.replaceWith(vid);vid.play();
  }else if(v.youtubeId){
   var f=document.createElement("iframe");
   f.src="https://www.youtube-nocookie.com/embed/"+encodeURIComponent(v.youtubeId)+"?autoplay=1&rel=0";
   f.title=v.title;f.allow="accelerometer; autoplay; encrypted-media; picture-in-picture";f.allowFullscreen=true;f.loading="lazy";
   this.replaceWith(f);
  }else{
   this.querySelector(".dur").textContent="Coming soon";
  }
 });
 vidGrid.appendChild(card);
});
VID_CATS.forEach(function(c){
 var b=document.createElement("button");b.type="button";b.className="filter";b.textContent=c.label;
 b.setAttribute("aria-pressed",c.id==="all"?"true":"false");
 b.addEventListener("click",function(){activeVid=c.id;vidFilters.querySelectorAll(".filter").forEach(function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed","true");applyVid();});
 vidFilters.appendChild(b);
});
function applyVid(){
 var shown=0;
 vidGrid.querySelectorAll(".vid").forEach(function(card){var m=activeVid==="all"||card.dataset.cat===activeVid;card.hidden=!m;if(m)shown++;});
 $("vidNoResults").hidden=shown>0;
 var vidTotal=vidGrid.querySelectorAll(".vid").length;  $("vidCount").textContent=shown+" of "+vidTotal+" DEMO videos shown — four faceless UGC / commercial demos, five AI-generated service and product ads for fictional brands and one AI entertainment concept (not a real event), all playable on this page, no sales results claimed";
 $("vidCtaText").textContent=(activeVid==="all"?"Faceless UGC and commercial AI videos":catLabel[activeVid]+" videos")+" bring new customers in — and give past customers a reason to return. Members save 30%.";
}
applyVid();

/* ---------- pricing ---------- */
$("packageCards").innerHTML=PRICING.packages.map(function(p){
 return '<article class="way'+(p.featured?" featured":"")+'"><span class="step">'+esc(p.step)+"</span><h3>"+esc(p.name)+'</h3><p class="price">'+esc(p.price)+" <small>"+esc(p.note)+"</small></p><p>"+esc(p.desc)+"</p><ul>"+
  p.features.map(function(f){return "<li>"+esc(f)+"</li>";}).join("")+"</ul>"+
  '<a class="btn '+(p.featured?"btn-emerald":"btn-ghost")+'" href="#contact" data-nav="contact" data-scroll="audit-builder">'+esc(p.cta)+" →</a></article>";
}).join("");
$("compareBody").innerHTML=PRICING.compare.map(function(r){
 return "<tr><td data-label='Included'><b>"+esc(r[0])+"</b></td><td data-label='Starter'>"+esc(r[1])+"</td><td data-label='Growth'>"+esc(r[2])+"</td><td data-label='Scale'>"+esc(r[3])+"</td></tr>";
}).join("");
$("priceBody").innerHTML=PRICING.rows.map(function(r){
 return "<tr><td data-label='Category'><b>"+esc(r[0])+"</b><small>Members save 30%</small></td>"+
  '<td data-label="Starting anchor"><span class="price-cell">'+esc(r[1])+"</span></td>"+
  '<td data-label="What moves the price">'+esc(r[2])+"</td>"+
  '<td data-label="Next step"><a class="btn btn-ghost btn-sm" href="mailto:'+EMAIL+"?subject="+encodeURIComponent("Pricing: "+r[0])+"&body="+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website.\n\nI'd like an exact quote for "+r[0]+" (starting anchor "+r[1]+").\n\nBusiness:\nWebsite:\nGoal:\n\nThanks!")+'">Get exact quote →</a></td></tr>';
}).join("");

/* ---------- lead submission: in-site forms, background database pipe ----------
   Visitors only ever see this website's own forms. On submit the details
   post in the background to the lead form's formResponse endpoint (field
   IDs below verified from the public form on 11 Dec 2026, and the pipe
   proven with a labelled TEST submission: "Your response has been
   recorded"), landing privately with Iyanu, with
   qualified/nurture tagging + Iyanu's email notification. The response is
   opaque (no-cors), so the UI says "sent", never "confirmed saved"; if the
   request itself fails, a prefilled WhatsApp/email fallback is shown so a
   lead is never silently dropped. */
var LEAD_FIELDS={name:"entry.786248263",email:"entry.704072883",phone:"entry.1158348834",
 biz:"entry.1464201316",site:"entry.197225936",industry:"entry.1638037878",
 challenge:"entry.1674811729",revenue:"entry.967104526",help:"entry.464996368"};
var HELP_OPTIONS=["Website Design & Development","Website Maintenance & Support","Email Marketing",
 "Business Automation","SEO & Online Visibility","Lead Generation & Conversion","Analytics & Tracking",
 "Business Digital Consultation","Chatbots","Business Assistants","Faceless UGC / Commercial AI Videos",
 "Social Media Management & Automation","GoHighLevel (GHL)","Kajabi","Lead Magnets","Digital Products",
 "Hire Engineers App","Free Revenue Audit","Community Membership"];
function leadTag(revenue,challenge,audience){
 if(audience&&!/business owner/i.test(audience))return "nurture";
 if(["$5,000 – $20,000","$20,000 – $100,000","Over $100,000"].indexOf(revenue)!==-1)return "qualified";
 if(revenue==="$1,000 – $5,000"&&/never return|not enough leads|missed follow-ups/i.test(challenge||""))return "qualified";
 return "nurture";
}
function rsUtm(){try{var u=sessionStorage.getItem("rs_utm_v1");if(u)return u;var q=new URLSearchParams(location.search),parts=[];["utm_source","utm_medium","utm_campaign"].forEach(function(k){if(q.get(k))parts.push(k+"="+q.get(k));});u=parts.join("&")||"-";sessionStorage.setItem("rs_utm_v1",u);return u;}catch(e){return "-";}}
function leadCategory(lead){return "[RS-LEAD v1] tag="+leadTag(lead.revenue,lead.challenge,lead.audience)+"; audience="+(lead.audience||"not stated")+"; need="+(((lead.help||[]).join("+"))||lead.need||"Free Revenue Audit")+"; interest="+(lead.interest||lead.source||"Revenue System website")+"; budget="+(lead.budget||lead.revenue||"Prefer not to say")+"; timeline="+(lead.timeline||"not stated")+"; source="+(lead.source||"Revenue System website")+"; utm="+rsUtm();}
window.leadCategory=leadCategory;try{window.__rsInterest=sessionStorage.getItem("rs_interest_v1")||"";}catch(e){} rsUtm();
/* Configurator capture: whatever a visitor configured (Path Chooser,
   Upgrade Finder, calculator, demo, service) is organised into the lead
   interest/category block, persisted for the session, and prefilled into
   the audit form + WhatsApp/email fallback — like an inquiry organised by
   type, options and buying interest. Nothing is sent by this alone. */
window.rsSetInterest=function(interest,msg){
 if(!interest)return;
 window.__rsInterest=String(interest).slice(0,600);
 try{sessionStorage.setItem("rs_interest_v1",window.__rsInterest);}catch(e){}
 var f=document.getElementById("fMsg");
 if(f&&!f.dataset.rsWatch){f.dataset.rsWatch="1";f.addEventListener("input",function(){f.dataset.rsAuto="";});}
 if(f&&msg&&(!f.value.trim()||f.dataset.rsAuto==="1")){f.value=msg;f.dataset.rsAuto="1";}
 if(typeof refreshBuilder==="function")refreshBuilder();
 var wa=document.getElementById("aWhatsApp");
 if(wa&&wa.closest("#auditThanks")&&document.getElementById("auditThanks").hidden){
  wa.href="https://wa.me/2347040542213?text="+encodeURIComponent(
   "Hi Iyanu, I found you through the Revenue System website. I'm interested in: "+window.__rsInterest+". I'd like my Free Revenue Audit.");
 }
};
function validEmail(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v||"");}

/* ---------- spam friction: honeypot + minimum fill time (flag only) ----------
   Every lead form gets an invisible honeypot field and a first-touch timer.
   If the honeypot is filled or the form is submitted under 2s after first
   interaction, the lead is still sent (fast autofill is never blocked and
   the WhatsApp/email fallback is unchanged) but the lead block is flagged
   so Iyanu can verify before replying. */
var rsLastSpamFlag=null,rsLastSpamAt=0;
function rsArmHoneypot(form){
 if(!form||form.id==="chatForm"||form.querySelector("[data-rs-honeypot]"))return;
 var wrap=document.createElement("div");wrap.className="hp-field";wrap.setAttribute("aria-hidden","true");
 var lab=document.createElement("label");lab.textContent="Leave this field empty";
 var inp=document.createElement("input");inp.type="text";inp.name="company_website";
 inp.setAttribute("data-rs-honeypot","1");inp.tabIndex=-1;inp.autocomplete="off";
 lab.appendChild(inp);wrap.appendChild(lab);form.appendChild(wrap);
}
function rsArmHoneypots(root){
 if(root&&root.querySelectorAll)root.querySelectorAll("form").forEach(rsArmHoneypot);
 if(root&&root.tagName==="FORM")rsArmHoneypot(root);
}
rsArmHoneypots(document);
if("MutationObserver" in window&&document.body){
 new MutationObserver(function(muts){
  muts.forEach(function(mu){mu.addedNodes.forEach(function(nd){
   if(nd.nodeType===1)rsArmHoneypots(nd);});});
 }).observe(document.body,{childList:true,subtree:true});
}
document.addEventListener("focusin",function(e){
 var f=e.target&&e.target.closest?e.target.closest("form"):null;
 if(f&&!f.dataset.rsFirstTouch)f.dataset.rsFirstTouch=String(Date.now());
},true);
document.addEventListener("input",function(e){
 var f=e.target&&e.target.closest?e.target.closest("form"):null;
 if(f&&!f.dataset.rsFirstTouch)f.dataset.rsFirstTouch=String(Date.now());
},true);
document.addEventListener("submit",function(e){
 var f=e.target;if(!f||f.tagName!=="FORM")return;
 var hp=f.querySelector("[data-rs-honeypot]");
 var flags=[];
 if(hp&&hp.value.trim())flags.push("honeypot filled");
 var first=parseInt(f.dataset.rsFirstTouch||"0",10);
 if(first&&Date.now()-first<2000)flags.push("submitted "+(Date.now()-first)+"ms after first input");
 rsLastSpamFlag=flags.length?flags.join("; "):null;rsLastSpamAt=Date.now();
},true);
function rsConsumeSpamFlag(lead){
 if(lead&&!lead.spamFlag&&rsLastSpamFlag&&Date.now()-rsLastSpamAt<15000)lead.spamFlag=rsLastSpamFlag;
 rsLastSpamFlag=null;
}
function postLead(lead){
 rsConsumeSpamFlag(lead);
 var params=new URLSearchParams();
 params.append(LEAD_FIELDS.name,lead.name||"");
 params.append(LEAD_FIELDS.email,lead.email||"");
 params.append(LEAD_FIELDS.phone,lead.phone||"");
 params.append(LEAD_FIELDS.biz,lead.biz||"");
 params.append(LEAD_FIELDS.site,lead.site||"");
 params.append(LEAD_FIELDS.industry,((lead.industry||"")+" | "+leadCategory(lead)+(lead.spamFlag?" | SPAM-CHECK FLAG (verify before replying): "+lead.spamFlag:"")).slice(0,900));
 params.append(LEAD_FIELDS.challenge,lead.challenge||"Other");
 params.append(LEAD_FIELDS.revenue,lead.revenue||"Prefer not to say");
 (lead.help&&lead.help.length?lead.help:["Free Revenue Audit"]).forEach(function(h){params.append(LEAD_FIELDS.help,h);});
 params.append("fvv","1");params.append("pageHistory","0");
 var ctrl=("AbortController" in window)?new AbortController():null;
 var timer=ctrl?setTimeout(function(){ctrl.abort();},25000):null;
 return fetch(SITE_CONFIG.leadFormResponseUrl,{method:"POST",mode:"no-cors",credentials:"omit",
   keepalive:true,signal:ctrl?ctrl.signal:undefined,
   headers:{"Content-Type":"application/x-www-form-urlencoded"},body:params.toString()})
  .then(function(){if(timer)clearTimeout(timer);return true;})
  .catch(function(){if(timer)clearTimeout(timer);return false;});
}
function leadLines(lead){
 return ["Name: "+(lead.name||""),"Audience: "+(lead.audience||"not stated"),"Email: "+(lead.email||""),"Phone/WhatsApp: "+(lead.phone||""),
  "Business: "+(lead.biz||""),"Website: "+(lead.site||"none yet"),"Industry: "+(lead.industry||""),
  "Biggest challenge: "+(lead.challenge||""),"Monthly revenue: "+(lead.revenue||""),
  "Help wanted: "+((lead.help||[]).join(", ")||"Free Revenue Audit"),
  "Interest: "+(lead.interest||lead.source||"Revenue System website"),
  "Budget: "+(lead.budget||lead.revenue||"Prefer not to say"),"Timeline: "+(lead.timeline||"not stated"),
  "Category: "+leadCategory(lead),
  (lead.spamFlag?"Spam-check flag (verify before replying): "+lead.spamFlag:""),
  "Sent from: "+(lead.source||"Revenue System website")].filter(Boolean).join("\n");
}
function leadMailto(subject,lead){
 return "mailto:"+EMAIL+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent("Hi Iyanu,\n\n"+leadLines(lead)+"\n\nThanks!");
}
function leadWhatsApp(intro,lead){
 return SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent(intro+"\n\n"+leadLines(lead));
}
/* Sends in the background; updates a status line; reveals a fallback block
   (with prefilled WhatsApp/email links) only if the request fails. */
window.leadWhatsApp=leadWhatsApp;window.leadMailto=leadMailto;
function sendLead(lead,msgEl,fallbackEl,waEl,mailEl){
 if(msgEl)msgEl.textContent="Sending your details to Iyanu…";
 return postLead(lead).then(function(ok){
  if(ok){if(msgEl)msgEl.innerHTML='✓ Sent — thank you. If you don\'t hear back within one business day, <a href="'+esc(leadWhatsApp("Hi Iyanu, I found you through the Revenue System website. I just submitted my details and wanted to follow up:",lead))+'" target="_blank" rel="noopener">message Iyanu on WhatsApp</a>.';}
  else{
   if(msgEl)msgEl.textContent="We couldn't confirm sending just now — one tap below sends your details straight to Iyanu so nothing is lost.";
   if(waEl)waEl.href=leadWhatsApp("Hi Iyanu, here are my details from the Revenue System website:",lead);
   if(mailEl)mailEl.href=leadMailto("Revenue System — "+(lead.biz||lead.name||"new lead"),lead);
   if(fallbackEl)fallbackEl.hidden=false;
  }
  return ok;
 });
}
window.sendLead=sendLead;
/* Remember submitted visitors so they are never gated again on this device. */
function isTestLead(l){
 if(!l)return false;
 var name=String(l.name||"").trim(),biz=String(l.biz||"").trim(),email=String(l.email||"").trim().toLowerCase();
 return /^test(\b|\s|[-—])/i.test(name)||/^test(\b|\s|[-—])/i.test(biz)||
   /^(test|qa|demo)[._+-]/.test(email)||/@(example\.|test\.|invalid)/.test(email);
}
function storedLead(){
 try{
  var l=JSON.parse(window.localStorage.getItem("rs_entered_v1")||"null");
  if(isTestLead(l)){window.localStorage.removeItem("rs_entered_v1");return null;}
  return l;
 }catch(e){return null;}
}
window.storedLead=storedLead;
window.clearSavedDetails=function(){
 ["rs_entered_v1","rs_vault_saved_v1","rs_vault_progress_v1","rs_ri_saved_v1"].forEach(function(k){
  try{window.localStorage.removeItem(k);}catch(e){}
 });
 ["rs_look_around_v1","rs_exit_offer_v1"].forEach(function(k){
  try{window.sessionStorage.removeItem(k);}catch(e){}
 });
 try{history.replaceState(null,"","#home");}catch(e){location.hash="home";}
 location.reload();
};
document.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-clear-saved]"):null;
 if(b){e.preventDefault();window.clearSavedDetails();}
});
function markEntered(lead){
 entered=true;unlocked=true;
 document.querySelectorAll("[data-lock]").forEach(function(l){l.textContent="✓";});
 try{window.localStorage.setItem("rs_entered_v1",JSON.stringify({
  name:lead.name||"",email:lead.email||"",phone:lead.phone||"",biz:lead.biz||"",
  challenge:lead.challenge||"",industry:lead.industry||"",revenue:lead.revenue||"",help:Array.isArray(lead.help)?lead.help:[],
  at:new Date().toISOString()}));}catch(e){}
 if(typeof refreshWelcomeBack==="function")refreshWelcomeBack();
}

window.markEntered=markEntered;
/* ---------- welcome message after every info submission ----------
   Copy set by Iyanu (WELCOME_MESSAGE.md): personalised first name /
   business, privacy + no-spam reassurance, a value tip matched to the
   biggest challenge, clear next step + Free Revenue Audit, WhatsApp CTA.
   No reply timeframe is promised. */
function welcomeTip(challenge){
 var c=challenge||"";
 if(/never return/i.test(c))return "Start with a simple bring-them-back message to past buyers before spending on new ads.";
 if(/follow-up|go cold|too slow|missed/i.test(c))return "Reply speed wins jobs; an instant confirmation + reminder sequence stops enquiries going cold.";
 if(/content|video|social/i.test(c))return "One good customer story, reused everywhere, beats daily random posts.";
 if(/slow or outdated|outdated|slow|broken/i.test(c))return "Trust is decided in seconds; a fast, clear homepage protects every other marketing effort.";
 if(/doesn't convert|doesn't turn|few enquiries|traffic|no website/i.test(c))return "Put your strongest offer, proof and one CTA in the first screen.";
 if(/not enough|enquiries|bookings|leads|google|invisible|hard to find/i.test(c))return "Make one clear offer and one easy way to enquire — confused visitors don't enquire.";
 if(/email marketing|retention system|no email/i.test(c))return "Collect every customer's email/WhatsApp at purchase — that list is an asset you own.";
 return "Your past customers are your fastest revenue. List everyone who has already bought from you and send one friendly message inviting them back — people who paid you once are the easiest people to sell to again.";
}
function welcomeParts(name,biz,challenge,extra){
 var first=(name||"").trim().split(/\s+/)[0]||"";
 return {
  title:"Welcome to The Revenue System"+(first?", "+first:"")+" — you're in safe hands.",
  safe:biz&&biz.trim()
   ?"Thank you for trusting us with "+biz.trim()+". Your information stays private, no spam, and Iyanu personally reviews every submission."
   :"Thank you for trusting us with your business details. Your information stays private, no spam, and Iyanu personally reviews every submission.",
  tip:welcomeTip(challenge),
  next:"We review your biggest challenge and reply on WhatsApp or email with one clear next step and your Free Revenue Audit.",
  extra:extra||"",
  faster:"Message Iyanu on WhatsApp:"
 };
}
function renderWelcome(titleEl,bodyEl,name,biz,challenge,extra){
 var w=welcomeParts(name,biz,challenge,extra);
 titleEl.textContent=w.title;
 bodyEl.innerHTML=
  "<p>"+esc(w.safe)+"</p>"+
  '<p class="wm-tip"><b>Your first win while you wait:</b> '+esc(w.tip)+"</p>"+
  '<p class="wm-next"><b>What happens next:</b> '+esc(w.next)+"</p>"+
  (w.extra?"<p>"+esc(w.extra)+"</p>":"")+
  '<p class="wm-faster"><b>Want to move faster?</b> '+esc(w.faster)+' <a href="https://wa.me/2347040542213?text=Hi%20Iyanu%2C%20I%20found%20you%20through%20the%20Revenue%20System%20website." target="_blank" rel="noopener">https://wa.me/2347040542213</a></p>';
}
function welcomeText(name,biz,challenge,extra){
 var w=welcomeParts(name,biz,challenge,extra);
 return [w.title,w.safe,"Your first win while you wait: "+w.tip,
  "What happens next: "+w.next].concat(w.extra?[w.extra]:[])
  .concat(["Want to move faster? "+w.faster+" https://wa.me/2347040542213"]).join("\n\n");
}

/* ---------- welcome/audit dialog: 2-step welcome form, first screen ---------- */
var gateEl=$("welcomeDialog");
$("gHelp").innerHTML=HELP_OPTIONS.map(function(h){
 return '<label class="help-pill"><input type="checkbox" name="gHelpOpt" value="'+esc(h)+'"'+(h==="Free Revenue Audit"?" checked":"")+'><span>'+esc(h)+"</span></label>";
}).join("");
function scrollGateCard(){
 var card=gateEl.querySelector(".entry-card");
 if(card&&window.innerWidth<=900)card.scrollIntoView({behavior:"smooth",block:"start"});
 else gateEl.scrollTop=0;
}
function gateStep(step){
 $("gateStep1").hidden=step!==1;$("gateStep2").hidden=step!==2;
 $("gateFill").style.width=step===1?"50%":"100%";
 $("gateStepLabel").textContent="Step "+step+" of 2";
}
function openGate(){
 var prev=storedLead();
 if(prev){if(!$("gName").value)$("gName").value=prev.name||"";
  if(!$("gEmail").value)$("gEmail").value=prev.email||"";
  if(!$("gPhone").value)$("gPhone").value=prev.phone||"";
  if(!$("gBiz").value)$("gBiz").value=prev.biz||"";}
 $("gateFormWrap").hidden=false;$("gateThanks").hidden=true;$("gFallback").hidden=true;
 $("gateClose").hidden=false;
 refreshAudienceRoute();
 gateStep(1);gateEl.hidden=false;document.body.classList.add("gate-open");
 gateEl.scrollTop=0;
 if(window.innerWidth>640)setTimeout(function(){$("gName").focus();},60);
}
function closeGate(page){
 gateEl.hidden=true;document.body.classList.remove("gate-open");
 var target=page||intendedPage||"home";
 if(!pageEls[target])target="home";
 if(location.hash!=="#"+target)history.pushState(null,"","#"+target);
 showPage(target);
}
function fieldCheck(el,ok){el.setAttribute("aria-invalid",ok?"false":"true");return ok;}
function gateIsOwner(){return /business owner/i.test($("gAudience")?$("gAudience").value:"");}
/* Business name / Industry are required only for business owners. For every
   non-owner audience (student, job seeker, partner, just exploring) the
   labels read "(optional)", required/aria-required are switched off and any
   stale aria-invalid is cleared. With no audience chosen yet, the
   owner-style required labels stay until a choice is made. */
function refreshGateBizIndustry(){
 var v=$("gAudience")?$("gAudience").value:"";
 var nonOwner=!!v&&!gateIsOwner();
 [["gBiz","Business name"],["gIndustry","Industry"]].forEach(function(pair){
  var input=$(pair[0]);if(!input)return;
  var label=document.querySelector('label[for="'+pair[0]+'"]');
  if(nonOwner){
   if(label)label.textContent=pair[1]+" (optional)";
   input.required=false;input.removeAttribute("required");
   input.setAttribute("aria-required","false");
   input.removeAttribute("aria-invalid");
  }else{
   if(label)label.textContent=pair[1]+" *";
   input.required=true;input.setAttribute("required","");
   input.setAttribute("aria-required","true");
  }
 });
}
function gateStep1Valid(){
 var owner=gateIsOwner();
 var checks=[
  fieldCheck($("gAudience"),!!$("gAudience").value),
  fieldCheck($("gName"),!!$("gName").value.trim()),
  fieldCheck($("gEmail"),validEmail($("gEmail").value.trim())),
  fieldCheck($("gPhone"),$("gPhone").value.replace(/[^0-9]/g,"").length>=7),
  fieldCheck($("gBiz"),!owner||!!$("gBiz").value.trim()),
  fieldCheck($("gIndustry"),!owner||!!$("gIndustry").value.trim())];
 if(checks.indexOf(false)!==-1){
  $("gError1").textContent=owner?"Please complete the starred fields with a valid email and WhatsApp number, so Iyanu can review your business properly.":"Please tell us who you are, with a valid email and WhatsApp number — business details are optional for you.";
  var firstBad=["gAudience","gName","gEmail","gPhone","gBiz","gIndustry"][checks.indexOf(false)];
  $(firstBad).focus();return false;
 }
 $("gError1").textContent="";return true;
}
/* Audience routing: buyers get the audit; students, job seekers, partners
   and explorers get a kind redirect to the right door instead of being
   forced through business/revenue questions. */
var AUDIENCE_ROUTES={
 "Student / learning":{msg:"Welcome — no business details needed. Learn free first: articles, the Value Vault and the Welcome Circle are built for you. Leave your details only if you want Iyanu to point you at the right resources.",links:[["blog","Read the blog"],["resources","Free resources"],["community","Welcome Circle"]]},
 "Job seeker / engineer looking for work":{msg:"Welcome — this form is for business owners, so no audit questions for you. Engineers join the Hire Engineers waitlist; that is the honest door for work enquiries.",links:[["engineers","Hire Engineers waitlist"],["blog","Read the blog"]]},
 "Partner / referrer":{msg:"Welcome, partner — no revenue questions needed. The partner page explains introductions and terms agreed in writing first.",links:[["partner","Partner / Referral"],["case-studies","Proof to share"]]},
 "Just exploring":{msg:"Welcome — browse freely, nothing required. Start with the demos and free tools; come back to this form when something fits.",links:[["demos","Demo Library"],["resources","Free resources"],["value-vault","Value Vault"]]}
};
function refreshAudienceRoute(){
 refreshGateBizIndustry();
 var v=$("gAudience").value,box=$("gAudienceRoute"),r=AUDIENCE_ROUTES[v];
 if(!r){box.hidden=true;box.innerHTML="";$("gateSubmit").textContent="Request my Free Revenue Audit";$("gateContinue").textContent="Continue →";return;}
 box.hidden=false;
 box.innerHTML=esc(r.msg)+" "+r.links.map(function(l){return '<a href="#'+l[0]+'" data-route-page="'+l[0]+'" style="color:var(--accent-text);font-weight:750">'+esc(l[1])+" →</a>";}).join(" · ");
 $("gateSubmit").textContent="Send my details";$("gateContinue").textContent="Send my details →";
}
$("gAudience").addEventListener("change",refreshAudienceRoute);
refreshAudienceRoute();
document.addEventListener("click",function(e){
 var a=e.target.closest?e.target.closest("[data-route-page]"):null;
 if(a&&!gateEl.hidden){e.preventDefault();closeGate(a.dataset.routePage);}
});
$("gateContinue").addEventListener("click",function(){
 if(!gateStep1Valid())return;
 if(!gateIsOwner()){if($("gateForm").requestSubmit)$("gateForm").requestSubmit();return;}
 gateStep(2);scrollGateCard();
 if(window.innerWidth>640)setTimeout(function(){$("gChallenge").focus();},60);
});
$("gateBack").addEventListener("click",function(){gateStep(1);scrollGateCard();});
$("gateClose").addEventListener("click",function(){closeGate();});
/* Look around first: preview for this session only — submits nothing,
   marks no lead, and the form stays reachable via the normal CTAs. */
$("gateLookAround").addEventListener("click",function(e){
 e.preventDefault();
 lookingAround=true;unlocked=true;
 try{window.sessionStorage.setItem("rs_look_around_v1","1");}catch(err){}
 document.querySelectorAll("[data-lock]").forEach(function(l){l.textContent="✓";});
 closeGate();
});
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&!gateEl.hidden)closeGate();
});
$("gateForm").addEventListener("submit",function(e){
 e.preventDefault();
 if(!gateStep1Valid()){gateStep(1);return;}
 var challenge=$("gChallenge").value,revenue=$("gRevenue").value;
 var help=Array.prototype.map.call(document.querySelectorAll('input[name="gHelpOpt"]:checked'),function(c){return c.value;});
 var timeline=$("gTimeline")?$("gTimeline").value:"";
 var owner=gateIsOwner();
 var okC=fieldCheck($("gChallenge"),!owner||!!challenge),okR=fieldCheck($("gRevenue"),!owner||!!revenue),okT=fieldCheck($("gTimeline"),!owner||!!timeline);
 if(owner&&(!okC||!okR||!okT||!help.length)){
  $("gError2").textContent=!help.length&&okC&&okR
   ?"Choose at least one thing you'd like help with — the Free Revenue Audit is a great start."
   :"Please choose your biggest challenge and monthly revenue range.";
  if(!okC)$("gChallenge").focus();else if(!okR)$("gRevenue").focus();
  return;
 }
 $("gError2").textContent="";
 var lead={source:"Website welcome / Free Revenue Audit form",audience:$("gAudience").value,name:$("gName").value.trim(),email:$("gEmail").value.trim(),
  phone:$("gPhone").value.trim(),biz:$("gBiz").value.trim(),site:$("gSite").value.trim(),
  industry:$("gIndustry").value.trim()||$("gAudience").value,challenge:challenge||"Other",revenue:revenue||"Prefer not to say",help:help.length?help:["Free Revenue Audit"],timeline:timeline||"not stated",budget:revenue||"Prefer not to say",interest:(window.__rsInterest||"Free Revenue Audit")};
 markEntered(lead);
 $("gateFormWrap").hidden=true;$("gateThanks").hidden=false;$("gateClose").hidden=true;
 if(window.__rsRenderVault)window.__rsRenderVault();
 renderWelcome($("gThanksTitle"),$("gThanksText"),lead.name,lead.biz,challenge,
  owner?"The full site was already open — services, pricing, portfolio, case studies and the Value Vault are yours to browse while you wait."
       :"You were routed as \u201c"+lead.audience+"\u201d, so no audit questions were asked. Iyanu will reply pointing you at the right resources — blog, free tools, Welcome Circle, partner page or the Hire Engineers waitlist.");
 scrollGateCard();
 sendLead(lead,$("gSaveMsg"),$("gFallback"),$("gFallbackWa"),$("gFallbackMail"));
});
$("gateEnter").addEventListener("click",function(){closeGate("value-vault");});
$("gateEnterHome").addEventListener("click",function(){closeGate();});
$("gateCommunity").addEventListener("click",function(){closeGate("community");});

/* membership form — in-site, posts privately to Iyanu in the background */
$("memberForm").addEventListener("submit",function(e){
 e.preventDefault();
 var name=$("mName").value.trim(),email=$("mEmail").value.trim(),
     phone=$("mPhone").value.trim(),biz=$("mBiz").value.trim(),plan=$("mPlan").value;
 if(!name||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||!biz){
  $("mError").textContent="Please add your name, a valid email, WhatsApp number and business name.";return;
 }
 $("mError").textContent="";
 var lead={source:"Membership signup",name:name,email:email,phone:phone,biz:biz,site:"",
  industry:"Community Membership — "+plan,challenge:"Other",revenue:"Prefer not to say",
  help:["Community Membership"]};
 markEntered(lead);
 $("memberThanks").hidden=false;
 renderWelcome($("mThanksTitle"),$("mThanksText"),name,biz,"",
  "Your plan: "+plan+". Your 30% member discount activates once payment is confirmed — arrange payment on WhatsApp or by email: Nigerian bank transfer, crypto, or card via secure invoice.");
 $("mMailto").href=leadMailto("Community membership — "+plan,lead);
 $("mWhatsApp").href=leadWhatsApp("Hi Iyanu, I just signed up for the Revenue System Community ("+plan+"). Please send payment details.",lead);
 sendLead(lead,$("mSaveMsg"),null,$("mWhatsApp"),$("mMailto"));
 $("memberThanks").scrollIntoView({behavior:"smooth",block:"center"});
});

/* ---------- membership 30% savings calculator ---------- */
function memberCalc(){
 if(!$("mcPrice"))return;
 var price=Math.min(5000,Math.max(250,parseFloat($("mcPrice").value)||250)),
     count=Math.min(52,Math.max(1,Math.round(parseFloat($("mcCount").value)||1))),
     planEl=$("mcPlan"),plan=parseFloat(planEl.value)||1000,
     per=price*0.30,saving=per*count,net=saving-plan;
 if(!isFinite(plan)||plan<=0)plan=1000;
 $("mcSaving").textContent=moneyFmt(saving);
 $("mcMemberPrice").textContent=moneyFmt(price*0.70);
 $("mcPerProject").textContent=moneyFmt(per);
 $("mcPlanCost").textContent=moneyFmt(plan);
 $("mcNet").textContent=(net<0?"−":"")+moneyFmt(Math.abs(net));
 var onYearly=planEl.value==="1000";
 var oneMore=saving+per>=plan;
 $("mcVerdict").textContent=net>=0?
  "Membership pays for itself and leaves you "+moneyFmt(net)+" ahead — before priority support, exclusive resources and the community.":
  "At this volume the discount covers "+moneyFmt(saving)+" of the "+moneyFmt(plan)+" membership. "+
  (oneMore?"One more project puts you ahead":
   onYearly?"More projects at this price put you ahead":
   "More projects at this price — or the Yearly plan — put you ahead")+
  ", and you still get priority support, resources and community.";
 var opt=planEl.options[planEl.selectedIndex];
 if($("mcJoin")&&opt)$("mcJoin").dataset.plan=opt.dataset.label||"";
}
["mcPrice","mcCount","mcPlan"].forEach(function(id){
 if($(id))$(id).addEventListener("input",memberCalc);
 if($(id))$(id).addEventListener("change",memberCalc);
});
memberCalc();

/* ---------- resources: quiz, checklist, templates, 2027 ---------- */
/* Revenue Leak Audit: multi-step questions -> scored report -> lead capture */
var QUIZ=[
{area:"Reactivation — past customers",q:"Do past customers hear from you regularly?",
 opts:[["Yes — automated campaigns",2,"Re-engagement emails/messages go out on a system, not memory."],["Sometimes — when we remember",1,"Occasional posts or messages, nothing systematic."],["Never",0,"Past buyers hear nothing after they pay."]],
 fix:"Start a re-engagement campaign to your past customer list — the cheapest revenue you own.",
 rec:"Email Marketing (re-engagement campaigns)",help:"Email Marketing",challenge:"Customers buy once and never return"},
{area:"Follow-up speed",q:"How fast are new enquiries answered?",
 opts:[["Minutes — automatically",2,"Instant confirmation, then a human follows up."],["Same day, manually",1,"Replies depend on someone remembering."],["Days — or sometimes never",0,"Enquiries go cold before anyone replies."]],
 fix:"Install instant follow-up automation plus a chatbot, so every enquiry is answered in minutes, 24/7.",
 rec:"Business Automation + Chatbots",help:"Business Automation",challenge:"Missed follow-ups and enquiries"},
{area:"Visibility — Google & AI search",q:"Can customers find you on Google and in AI answers?",
 opts:[["Yes — top results",2,"You show up where buyers search and ask."],["Somewhere down the list",1,"Present, but competitors get found first."],["Invisible",0,"Buyers find competitors, not you."]],
 fix:"SEO + GEO (AI-search visibility) audit and fixes, so buyers find you first for free.",
 rec:"SEO & Online Visibility",help:"SEO & Online Visibility",challenge:"Not enough leads / enquiries"},
{area:"Conversion — website to leads",q:"Does your website turn visitors into enquiries or sales?",
 opts:[["Yes — and it's tracked",2,"Clear offer, proof and one-tap contact, measured."],["Some enquiries",1,"It works a little, but leaks visitors."],["Rarely / no real website",0,"Visitors leave without a trace."]],
 fix:"Conversion landing pages, a lead magnet and clear calls-to-action, so existing traffic becomes named leads.",
 rec:"Lead Generation & Conversion",help:"Lead Generation & Conversion",challenge:"Website doesn't convert visitors"},
{area:"Retention — after the sale",q:"After someone buys, is there a system to bring them back?",
 opts:[["Yes — sequences, reviews, referrals",2,"Onboarding, check-ins, review and referral prompts run automatically."],["A thank-you, then silence",1,"Good service, but no reason or reminder to return."],["Nothing",0,"Every sale is treated as the last one."]],
 fix:"Welcome, onboarding and retention sequences with review/referral prompts — customers stay yours instead of drifting away.",
 rec:"Email Marketing (retention) + Automation",help:"Email Marketing",challenge:"No email marketing / retention system"},
{area:"Measurement — knowing what earns",q:"Do you know which marketing actually makes money?",
 opts:[["Yes — tracked to revenue",2,"Every campaign judged by income, not likes."],["Rough idea",1,"You guess which spend works."],["No idea",0,"Money goes out; nobody knows what returns."]],
 fix:"GA4 and conversion tracking setup, so wasted spend stops and winning campaigns get doubled down on.",
 rec:"Analytics & Tracking",help:"Analytics & Tracking",challenge:"Other"}];
var quizAnswers=[],quizStep=0,quizReport=null,quizNumbersTouched=false;
var QUIZ_STEPS=QUIZ.length+2;
function quizStepHtml(){
 var html=QUIZ.map(function(item,i){
  return '<div class="quiz-step" data-step="'+i+'"'+(i===0?"":" hidden")+'>'+
   '<h3 style="font-size:21px;margin:0 0 4px">'+esc(item.area)+'</h3>'+
   '<p style="font-weight:750;margin:0 0 14px">'+(i+1)+". "+esc(item.q)+'</p>'+
   '<div class="quiz-opts col">'+item.opts.map(function(o){
    return '<button type="button" data-q="'+i+'" data-v="'+o[1]+'" aria-pressed="false">'+esc(o[0])+"<small>"+esc(o[2])+"</small></button>";
   }).join("")+"</div></div>";
 }).join("");
 html+='<div class="quiz-step" data-step="'+QUIZ.length+'" hidden>'+
  '<h3 style="font-size:21px;margin:0 0 4px">Your numbers</h3>'+
  '<p style="color:var(--muted);margin:0 0 16px">These power your recoverable-revenue estimate — the same inputs as the homepage Revenue Calculator. Rough numbers are fine.</p>'+
  '<div class="field"><label for="qPast">Past customers (people who bought before)</label><input id="qPast" type="number" min="0" value="500" inputmode="numeric"></div>'+
  '<div class="field-row"><div class="field"><label for="qAov">Average order value ($)</label><input id="qAov" type="number" min="0" value="120" inputmode="decimal"></div>'+
  '<div class="field"><label for="qFreq">Purchases / returning customer / year</label><input id="qFreq" type="number" min="1" max="52" value="2" inputmode="numeric"></div></div>'+
  '<div class="field"><label for="qRevenue">Monthly revenue range</label><select id="qRevenue"><option>Prefer not to say</option><option>Under $1,000</option><option>$1,000 – $5,000</option><option>$5,000 – $20,000</option><option>$20,000 – $100,000</option><option>Over $100,000</option></select></div>'+
  '<p class="form-error" id="qNumError" role="alert"></p>'+
  '<div class="quiz-nav" style="margin-top:6px"><button class="btn btn-primary" type="button" id="quizSeeReport">See my scored report →</button></div></div>';
 html+='<div class="quiz-step" data-step="'+(QUIZ.length+1)+'" hidden>'+
  '<h3 style="font-size:21px;margin:0 0 8px">Your report is ready →</h3>'+
  '<p style="color:var(--muted);margin:0">Your score, ranked leaks and recoverable-revenue estimate are beside this box. Send it to Iyanu for a personal review, or retake the audit with different answers.</p></div>';
 return html;
}
$("quizBox").innerHTML=quizStepHtml();
function showQuizStep(n){
 quizStep=n;
 document.querySelectorAll("#quizBox .quiz-step").forEach(function(el){
  el.hidden=parseInt(el.dataset.step,10)!==n;
 });
 $("quizFill").style.width=Math.round((n+1)/QUIZ_STEPS*100)+"%";
 $("quizStepLabel").textContent="Step "+(n+1)+" of "+QUIZ_STEPS+(n<QUIZ.length?" — "+QUIZ[n].area:n===QUIZ.length?" — your numbers":" — your report");
 $("quizBack").hidden=n===0;
 $("quizRetake").hidden=n!==QUIZ.length+1;
 if(n===QUIZ.length&&!quizNumbersTouched){
  if($("calcPast")&&$("qPast"))$("qPast").value=$("calcPast").value;
  if($("calcAov")&&$("qAov"))$("qAov").value=$("calcAov").value;
  if($("calcFreq")&&$("qFreq"))$("qFreq").value=$("calcFreq").value;
 }
}
$("quizBox").addEventListener("click",function(e){
 var b=e.target.closest("button[data-q]");
 if(b){
  var q=parseInt(b.dataset.q,10);
  quizAnswers[q]=parseInt(b.dataset.v,10);
  b.parentElement.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
  setTimeout(function(){showQuizStep(Math.min(q+1,QUIZ.length));},220);
  return;
 }
 if(e.target.closest("#quizSeeReport"))buildQuizReport();
});
$("quizBox").addEventListener("input",function(e){
 if(["qPast","qAov","qFreq"].indexOf(e.target.id)!==-1)quizNumbersTouched=true;
});
$("quizBack").addEventListener("click",function(){showQuizStep(Math.max(0,quizStep-1));});
$("quizRetake").addEventListener("click",function(){
 quizAnswers=[];quizReport=null;quizNumbersTouched=false;
 document.querySelectorAll("#quizBox button[data-q]").forEach(function(x){x.setAttribute("aria-pressed","false");});
 $("quizResult").hidden=true;$("quizCapture").hidden=true;$("quizThanks").hidden=true;
 $("quizForm").hidden=false;$("quizHint").hidden=false;
 showQuizStep(0);
});
function quizSummaryText(){
 if(!quizReport)return "";
 var r=quizReport;
 return "Hi Iyanu, I just took your Revenue Leak Audit.\n\n"+
  "Revenue health score: "+r.pct+"/100 ("+r.score+"/"+(QUIZ.length*2)+")\n"+
  "Biggest leaks: "+r.ranked.slice(0,3).map(function(x){return x.area;}).join("; ")+"\n"+
  "Estimated recoverable revenue: "+r.estimateText+" per year (estimate, from "+r.past.toLocaleString("en-US")+" past customers at "+moneyFmt(r.aov)+" average order)\n"+
  "Recommended first moves: "+r.recs.join("; ")+"\n\nPlease review my report and tell me my first fix.";
}
function buildQuizReport(){
 var past=Math.round(Math.min(10000000,Math.max(0,parseFloat($("qPast").value)||0))),
     aov=Math.min(1000000,Math.max(0,parseFloat($("qAov").value)||0)),
     freq=Math.min(52,Math.max(1,parseFloat($("qFreq").value)||1));
 if(past<=0||aov<=0){
  $("qNumError").textContent="Add your past customers and average order value so your estimate is real — rough numbers are fine.";
  return;
 }
 $("qNumError").textContent="";
 var score=0;
 var ranked=QUIZ.map(function(item,i){
  var v=(quizAnswers[i]==null?0:quizAnswers[i]);score+=v;
  return {area:item.area,v:v,fix:item.fix,rec:item.rec,help:item.help,challenge:item.challenge,order:i};
 }).sort(function(a,b){return a.v-b.v||a.order-b.order;});
 var pct=Math.round(score/(QUIZ.length*2)*100);
 var low=past*0.05*aov*freq, high=past*0.10*aov*freq;
 var estimateText=moneyFmt(low)+" – "+moneyFmt(high);
 var recs=[];
 ranked.forEach(function(r){if(r.v<2&&recs.indexOf(r.rec)===-1&&recs.length<3)recs.push(r.rec);});
 if(!recs.length)recs.push("Business Digital Consultation — optimise and scale what already works");
 quizReport={score:score,pct:pct,ranked:ranked,past:past,aov:aov,freq:freq,
  low:low,high:high,estimateText:estimateText,recs:recs,revenue:$("qRevenue").value};
 $("quizScoreNum").textContent=pct+"/100";
 $("quizScore").textContent=pct>=75?"Strong system — now optimise and scale.":pct>=45?"Good bones, real leaks.":"Significant revenue is leaking.";
 $("quizAdvice").textContent="You scored "+score+" of "+(QUIZ.length*2)+". Your biggest leak is "+ranked[0].area.toLowerCase()+" — fixing the top two leaks below is where the money is.";
 $("quizEstimate").textContent=estimateText;
 $("quizEstimateNote").textContent="Estimate only — not a guarantee. If just 5–10% of your "+past.toLocaleString("en-US")+" past customers return and spend "+moneyFmt(aov)+(freq===1?" once":(" "+freq+" times"))+" a year, that is the range above. Your free audit replaces these assumptions with your real numbers.";
 $("quizLeaks").innerHTML=ranked.map(function(r,i){
  var label=r.v===2?"Strong":r.v===1?"Leaking":"Big leak";
  return "<li><div class=\"lr-top\"><span>"+(i+1)+". "+esc(r.area)+"</span><span>"+label+" · "+r.v+"/2</span></div>"+
   '<div class="lr-bar" aria-hidden="true"><i style="width:'+(r.v/2*100)+'%"></i></div>'+
   (r.v===2?"<p>Keep this running — it is already earning.</p>":
    "<p class=\"lr-fix\"><b>Fix:</b> "+esc(r.fix)+"</p><p><b>Recommended:</b> "+esc(r.rec)+
    ' · <a href="#services" data-nav="services" style="color:var(--accent-text);font-weight:700">See it in Services →</a></p>')+"</li>";
 }).join("");
 $("quizRecs").textContent=recs.join("  ·  ");
 $("quizNext").textContent="Next step: send this report to Iyanu below for a personal review — or claim the full Free Revenue Audit and he will map the fixes to your real numbers.";
 $("quizWhatsApp").href=SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent(quizSummaryText());
 $("quizResult").hidden=false;
 $("quizCapture").hidden=false;
 $("quizHint").hidden=true;
 var prev=(typeof storedLead==="function")?storedLead():null;
 if(prev){[["qName",prev.name],["qEmail",prev.email],["qPhone",prev.phone],["qBiz",prev.biz]].forEach(function(pair){
  var el=$(pair[0]);if(el&&pair[1]&&!el.value)el.value=pair[1];});}
 showQuizStep(QUIZ.length+1);
 if(typeof rsTrack==="function")rsTrack("quiz_report_view",{score:pct});
 setTimeout(function(){$("quizResult").scrollIntoView({behavior:"smooth",block:"nearest"});},80);
}
$("quizForm").addEventListener("submit",function(e){
 e.preventDefault();
 if(!quizReport)return;
 var name=$("qName").value.trim(),biz=$("qBiz").value.trim(),
     email=$("qEmail").value.trim(),phone=$("qPhone").value.trim();
 if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7){
  $("qError").textContent="Please add your name, business, a valid email and your WhatsApp number so Iyanu can reply with your review.";
  return;
 }
 $("qError").textContent="";
 var r=quizReport,helps=[];
 r.ranked.forEach(function(x){if(x.v<2&&helps.indexOf(x.help)===-1&&helps.length<2)helps.push(x.help);});
 helps.push("Free Revenue Audit");
 var lead={source:"Revenue Leak Audit quiz",name:name,email:email,phone:phone,biz:biz,site:"",
  industry:"Revenue Leak Audit quiz — score "+r.pct+"/100 · Top leaks: "+
   r.ranked.slice(0,3).map(function(x){return x.area;}).join("; ")+
   " · Est. recoverable "+r.estimateText+"/yr (estimate) · Past customers "+r.past+", AOV $"+r.aov,
  challenge:r.ranked[0].challenge,revenue:r.revenue||"Prefer not to say",help:helps};
 markEntered(lead);
 $("quizForm").hidden=true;
 $("quizThanks").hidden=false;
 renderWelcome($("qThanksTitle"),$("qThanksText"),name,biz,lead.challenge,
  "Your Revenue Leak Audit report (score "+r.pct+"/100) goes to Iyanu with your details — he personally reviews it and replies with your first fix.");
 $("qWhatsApp").href=SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent(quizSummaryText()+"\n\nName: "+name+"\nBusiness: "+biz);
 $("qMailto").href=leadMailto("Revenue Leak Audit report — "+biz,lead);
 if(typeof rsTrack==="function")rsTrack("form_quiz_lead_submit",{score:r.pct});
 sendLead(lead,$("qSaveMsg"),$("qFallback"),$("qFallbackWa"),$("qFallbackMail"));
 setTimeout(function(){$("quizThanks").scrollIntoView({behavior:"smooth",block:"nearest"});},250);
});
showQuizStep(0);
$("checklistItems").innerHTML=CHECKLIST.map(function(c){return "<li>"+esc(c)+"</li>";}).join("");
function checklistText(){return "REVENUE SYSTEM — CUSTOMER RETENTION CHECKLIST\n\n"+CHECKLIST.map(function(c){return "[ ] "+c;}).join("\n")+"\n\nFree audit: "+EMAIL;}
$("dlChecklist").addEventListener("click",function(){
 var blob=new Blob([checklistText()],{type:"text/plain"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="retention-checklist.txt";a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
 $("checkMsg").textContent="Downloaded.";
});
function copyText(text,msgEl){
 function done(){if(msgEl)msgEl.textContent="Copied.";}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done,function(){msgEl.textContent="Copy failed — select manually.";});
 else msgEl.textContent="Copy not available here.";
}
$("copyChecklist").addEventListener("click",function(){copyText(checklistText(),$("checkMsg"));});

document.querySelectorAll("[data-copy],[data-copy-target]").forEach(function(b){
 b.addEventListener("click",function(){
  var t=b.dataset.copy||($(b.dataset.copyTarget)?$(b.dataset.copyTarget).textContent.trim():"");
  var msg=(b.parentNode&&b.parentNode.querySelector(".copy-msg"))||null;
  copyText(t,msg);
 });
});
$("templateGrid").innerHTML=TEMPLATES.map(function(t,i){
 return '<article class="repo"><h3>'+esc(t.title)+'</h3><div class="preview" style="max-height:none">'+esc(t.body)+'</div>'+
 '<button class="btn btn-ghost btn-sm" type="button" data-template="'+i+'">Copy template</button><span class="copy-msg" id="tplMsg'+i+'"></span></article>';
}).join("");
$("templateGrid").addEventListener("click",function(e){
 var b=e.target.closest("[data-template]");if(!b)return;
 copyText(TEMPLATES[parseInt(b.dataset.template,10)].body,$("tplMsg"+b.dataset.template));
});
$("features2027").innerHTML=FEATURES_2027.map(function(f,i){
 return '<article class="who"><span class="'+(f[1]==="Built"?"tag-ok":"tag-ph")+'">'+esc(f[1])+'</span><h3 style="margin-top:10px">'+(i+1)+". "+esc(f[0])+"</h3><p>"+esc(f[2])+"</p></article>";
}).join("");

/* ---------- blog ---------- */
var blogCats=["All"].concat(BLOG_POSTS.map(function(p){return p.cat;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
var activeBlog="All";
blogCats.forEach(function(c){
 var b=document.createElement("button");b.type="button";b.className="filter";b.textContent=c;
 b.setAttribute("aria-pressed",c==="All"?"true":"false");
 b.addEventListener("click",function(){activeBlog=c;$("blogFilters").querySelectorAll(".filter").forEach(function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed","true");renderBlog();});
 $("blogFilters").appendChild(b);
});
function renderBlog(){
 $("postList").innerHTML=BLOG_POSTS.filter(function(p){return activeBlog==="All"||p.cat===activeBlog;}).map(function(p){
  return '<article class="post"><div><span class="tag-ok">'+esc(p.cat)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p><a class="btn btn-primary btn-sm read-btn" href="#blog/'+esc(p.slug)+'" data-article="'+esc(p.slug)+'" data-analytics="article_open" data-analytics-location="'+esc(p.slug)+'">Read the article →</a></div><span class="meta">'+esc(p.date)+'<br>'+esc(p.read)+'<br><span class="post-author"><img  alt="Iyanu David portrait against a dark emerald studio backdrop" width="940" height="1280" loading="lazy" decoding="async" data-dup="iyanu-lifestyle-studio" src="media/image-4d98c52c.webp">By Iyanu David</span></span></article>';
 }).join("");
}
var blogRendered=false;
window.__rsEnsureBlog=function(){if(!blogRendered){blogRendered=true;renderBlog();}};
if(location.hash.indexOf("#blog")===0)window.__rsEnsureBlog();
function setBlogMode(slug,unknownSlug){
 var list=$("postList"),filters=$("blogFilters"),msg=$("blogNotFound");
 document.querySelectorAll(".full-article").forEach(function(a){a.hidden=a.id!=="article-"+slug;});
 if(list)list.hidden=!!slug;
 if(filters)filters.hidden=!!slug;
 if(msg){
  if(unknownSlug){msg.hidden=false;msg.textContent="That article could not be found — it may have moved. Browse all 22 articles below, or use search to find what you need.";}
  else{msg.hidden=true;msg.textContent="";}
 }
}
window.__rsSetBlogMode=setBlogMode;
function openArticle(slug){
 var post=BLOG_POSTS.filter(function(p){return p.slug===slug;})[0];
 var found=$("article-"+slug);
 if(!post||!found){setBlogMode(null,slug);return false;}
 setBlogMode(slug,null);
 if(location.hash!=="#blog/"+slug)history.pushState(null,"","#blog/"+slug);
 document.title=post.title+" — Revenue System Insights | Iyanu David";
 if(window.__rsUpdateMeta)window.__rsUpdateMeta("blog",{title:document.title,headline:post.title,desc:post.desc,type:"article",
  label:post.title,iso:post.iso,url:"https://iyanudavidstandardteckhome.github.io/Revenue-System/#blog/"+post.slug});
 found.scrollIntoView({behavior:"auto",block:"start"});
 var ah=found.querySelector("h2");
 if(ah){ah.setAttribute("tabindex","-1");ah.focus({preventScroll:true});}
 return true;
}
window.openArticle=openArticle;
document.querySelectorAll(".full-article").forEach(function(a){
 var slug=a.id.replace("article-","");
 var idx=-1;
 BLOG_POSTS.forEach(function(p,i){if(p.slug===slug)idx=i;});
 var prev=idx>0?BLOG_POSTS[idx-1]:null;
 var next=idx>-1&&idx<BLOG_POSTS.length-1?BLOG_POSTS[idx+1]:null;
 var top=document.createElement("nav");
 top.className="article-nav";top.setAttribute("aria-label","Article navigation");
 top.innerHTML='<a class="btn btn-ghost btn-sm" href="#blog" data-nav="blog">← All articles</a>';
 a.insertBefore(top,a.firstChild);
 var bottom=document.createElement("nav");
 bottom.className="article-nav article-nav-bottom";bottom.setAttribute("aria-label","More articles");
 bottom.innerHTML='<a class="btn btn-ghost btn-sm" href="#blog" data-nav="blog">← All articles</a>'+
  (prev?'<a class="btn btn-ghost btn-sm" href="#blog/'+esc(prev.slug)+'" data-article="'+esc(prev.slug)+'">← Previous: '+esc(prev.title)+'</a>':"")+
  (next?'<a class="btn btn-primary btn-sm" href="#blog/'+esc(next.slug)+'" data-article="'+esc(next.slug)+'">Next: '+esc(next.title)+' →</a>':"");
 a.appendChild(bottom);
});
document.addEventListener("click",function(e){
 var b=e.target.closest?e.target.closest("[data-article]"):null;
 if(!b)return;
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 e.preventDefault();openArticle(b.dataset.article);
});
if($("rssDownload"))$("rssDownload").addEventListener("click",function(){
 function x(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
 var items=BLOG_POSTS.map(function(p){
  return "<item><title>"+x(p.title)+"</title><description>"+x(p.desc)+"</description>"+
   "<category>"+x(p.cat)+"</category><pubDate>"+new Date(p.iso+"T09:00:00Z").toUTCString()+"</pubDate>"+
   "<guid isPermaLink=\"false\">revenue-system-"+x(p.slug)+"</guid><link>https://iyanudavidstandardteckhome.github.io/Revenue-System/#blog/"+x(p.slug)+"</link></item>";}).join("");
 var xml='<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>'+
  "<title>Revenue System Insights — Iyanu David</title>"+
  "<description>Bring customers back. Earn more. Practical articles on reactivation, retention, clinic follow-up and clinic systems, app retention, SaaS MVPs, win-back email, automation, membership economics and faceless AI video.</description>"+
  "<language>en</language>"+items+"</channel></rss>";
 var blob=new Blob([xml],{type:"application/rss+xml"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="revenue-system-insights.xml";a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
});

/* ---------- socials ---------- */
$("socialRow").innerHTML=Object.keys(SITE_CONFIG.socials).filter(function(name){return !!SITE_CONFIG.socials[name];}).map(function(name){
 var url=SITE_CONFIG.socials[name];
 return '<a class="btn btn-ghost" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(name)+" ↗</a>";
}).join("");
/* ---------- live chat bot (automated assistant) ----------
   Answers from the same data as the site (SERVICES / PRICING).
   Lead capture happens in chat only with explicit consent;
   WhatsApp/email fallback if the request fails. */
var chatPanel=$("chatPanel"),chatBtn=$("chatBtn"),chatMessages=$("chatMessages"),
    chatChipsEl=$("chatChips"),chatInput=$("chatInput"),
    chatOpened=false,chatGreeted=false,teaserDismissed=false,chatLeadOpen=false,
    chatQueue=Promise.resolve();
var CHIPS_HOME=["Show me around","Help me choose","Not sure where to start?","Find my services","See systems in action","Free Revenue Audit","Book a call","Revenue Leak Quiz","Pricing & packages","Membership — 30% off","Bring customers back","All 17 services","Talk to Iyanu"];
function chatScroll(){chatMessages.scrollTop=chatMessages.scrollHeight;}
function whatsappAction(label){
 return SITE_CONFIG.whatsappLink
  ? {label:label||"Chat on WhatsApp",href:SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website."),external:true}
  : {label:"WhatsApp",href:"https://wa.me/2347040542213?text="+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website."),external:true};
}
if(SITE_CONFIG.whatsappLink){
 var wa=document.createElement("a");wa.className="msg-action";wa.href=SITE_CONFIG.whatsappLink;
 wa.target="_blank";wa.rel="noopener";wa.textContent="Chat on WhatsApp";
 $("chatWhatsApp").replaceWith(wa);
}
function addMsg(text,who,actions){
 var m=document.createElement("div");m.className="msg "+who;
 var body=document.createElement("span");body.textContent=text;m.appendChild(body);
 if(actions&&actions.length){
  var row=document.createElement("div");row.className="msg-actions";
  actions.forEach(function(a){
   var el;
   if(a.disabled){el=document.createElement("span");el.className="msg-action disabled";el.setAttribute("aria-disabled","true");if(a.title)el.title=a.title;}
   else if(a.act){el=document.createElement("button");el.type="button";el.className="msg-action"+(a.solid?" solid":"");el.dataset.chatAct=a.act;if(a.topic)el.dataset.topic=a.topic;}
   else{el=document.createElement("a");el.className="msg-action"+(a.solid?" solid":"");el.href=a.href||("#"+a.nav);
     if(a.nav){el.dataset.nav=a.nav;if(a.scroll)el.dataset.scroll=a.scroll;}
     if(a.external){el.target="_blank";el.rel="noopener";}}
   el.textContent=a.label;row.appendChild(el);
  });
  m.appendChild(row);
 }
 chatMessages.appendChild(m);chatScroll();return m;
}
function setChips(chips){
 chatChipsEl.innerHTML="";
 (chips||[]).forEach(function(c){
  var b=document.createElement("button");b.type="button";b.className="chat-chip";b.textContent=c;
  b.addEventListener("click",function(){sendChat(c);});
  chatChipsEl.appendChild(b);
 });
}
function botSay(text,actions,chips,cb){
 chatQueue=chatQueue.then(function(){return new Promise(function(resolve){
  var t=document.createElement("div");t.className="msg bot typing";t.setAttribute("aria-label","Revenue Assistant is typing");
  t.innerHTML="<span></span><span></span><span></span>";
  chatMessages.appendChild(t);chatScroll();
  var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var delay=reduced?120:Math.min(1350,520+text.length*3.2);
  setTimeout(function(){
   t.remove();addMsg(text,"bot",actions);
   if(chips)setChips(chips);
   if(cb)cb();
   resolve();
  },delay);
 });});
 return chatQueue;
}
function openChat(){
 chatOpened=true;
 $("chatTeaser").hidden=true;$("chatBadge").hidden=true;
 chatPanel.hidden=false;chatBtn.setAttribute("aria-expanded","true");
 if(!chatGreeted){
  chatGreeted=true;
  botSay("Hi, I'm the Revenue Assistant — an automated assistant for Iyanu David. I can act inside this website: open pages, search, filter the 77 demos, calculate estimates, compare packages, tour you around, and prepare your free audit form for your review. I don't take payments or submit forms for you — Iyanu confirms everything personally.\n\nTry: “show me around”, “I run a salon”, or “open pricing”.",
   [{label:"Find my services (2 questions)",act:"finder",solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"},
    {label:"Book a call",nav:"contact",scroll:"book-a-call"},
    {label:"Take the Revenue Leak Quiz",nav:"resources",scroll:"leak-finder"}],
   CHIPS_HOME);
 }else setTimeout(chatScroll,30);
 if(window.innerWidth>640)setTimeout(function(){chatInput.focus();},80);
}
function closeChat(){
 chatPanel.hidden=true;chatBtn.setAttribute("aria-expanded","false");
}
chatBtn.addEventListener("click",function(){chatPanel.hidden?openChat():closeChat();});
$("chatClose").addEventListener("click",function(){closeChat();chatBtn.focus();});
$("teaserOpen").addEventListener("click",openChat);
$("teaserClose").addEventListener("click",function(){
 teaserDismissed=true;$("chatTeaser").hidden=true;$("chatBadge").hidden=true;
});
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&!chatPanel.hidden){closeChat();chatBtn.focus();}
});
/* Chat opens on click only — no auto-opening teaser or badge over content. */



/* ----- shared qualification context (Batch 41) -----
   Every qualification path (2-question finder, action-chat qualify flow,
   niche recommendation, prefill command) writes here, and both the
   in-chat details form and the main Free Revenue Audit form read from
   here. Prefill only: the visitor reviews and submits themselves. */
var rsQualification={biz:"",businessName:"",industry:"",goal:"",challenge:"",website:"",service:"",project:"",budget:"",timeline:"",source:""};
function rsQualChallengeForGoal(goal){
 if(/bring back/i.test(goal||""))return "Customers buy once and never return";
 if(/more enquiries|more bookings|more leads/i.test(goal||""))return "Not enough leads / enquiries";
 if(/more online sales/i.test(goal||""))return "Not enough leads / enquiries";
 if(/automate/i.test(goal||""))return "Missed follow-ups and enquiries";
 if(/new or redesigned website/i.test(goal||""))return "Website doesn't convert visitors";
 if(/email marketing/i.test(goal||""))return "No email marketing / retention system";
 if(/content|video|social/i.test(goal||""))return "Need content, videos or social media";
 return "Other";
}
function rsQualGoalForChallenge(challenge){
 if(/never return/i.test(challenge||""))return "Bring back past customers";
 if(/not enough leads/i.test(challenge||""))return "More enquiries / bookings";
 if(/doesn't convert|does not convert/i.test(challenge||""))return "A new or redesigned website";
 if(/missed follow|manual work/i.test(challenge||""))return "Automate follow-ups & reminders";
 if(/slow or outdated/i.test(challenge||""))return "A new or redesigned website";
 if(/no email/i.test(challenge||""))return "Email marketing that sells";
 if(/content|video|social/i.test(challenge||""))return "AI videos / chatbot / social growth";
 return "Not sure — advise me";
}
function rsQualServiceForChallenge(challenge,fallback){
 if(/never return|no email/i.test(challenge||""))return "Email Marketing";
 if(/not enough leads/i.test(challenge||""))return "Lead Generation & Conversion";
 if(/doesn't convert|slow or outdated/i.test(challenge||""))return "Website Design & Development";
 if(/missed follow|manual work/i.test(challenge||""))return "Business Automation";
 if(/content|video|social/i.test(challenge||""))return "Faceless UGC / Commercial AI Videos";
 return fallback||"Free Revenue Audit";
}
function rsQualBudgetRange(budget){
 var known=["Under $250","$250 – $1,500","$1,500 – $3,000","$3,000 – $5,000","Over $5,000","Not sure yet"];
 if(known.indexOf(budget)>-1)return budget;
 var m=String(budget||"").match(/[0-9][0-9,]*/);var n=m?parseInt(m[0].replace(/,/g,""),10):0;
 if(!n)return budget?"Not sure yet":"";
 if(n<250)return "Under $250";
 if(n<=1500)return "$250 – $1,500";
 if(n<=3000)return "$1,500 – $3,000";
 if(n<=5000)return "$3,000 – $5,000";
 return "Over $5,000";
}
function rsQualSummary(q){
 q=q||rsQualification;var bits=[];
 if(q.industry||q.biz)bits.push("Business / industry: "+(q.industry||q.biz));
 if(q.goal)bits.push("Goal: "+q.goal);
 if(q.challenge)bits.push("Biggest challenge: "+q.challenge);
 if(q.website)bits.push("Website: "+q.website);
 if(q.service)bits.push("Service: "+q.service);
 if(q.budget)bits.push("Budget: "+q.budget);
 if(q.timeline)bits.push("Timeline: "+q.timeline);
 if(q.project)bits.push("Project: "+q.project);
 return bits.join("\n");
}
function rsQualProject(q){
 if(q.project)return q.project;
 return "I run a "+(q.industry||q.biz||"business")+". Main goal: "+(q.goal||"advise me")+
  ". Biggest challenge: "+(q.challenge||"not stated yet")+". Website: "+(q.website||"not shared yet")+
  ". Budget: "+(q.budget||"not sure yet")+". Timeline: "+(q.timeline||"not sure yet")+
  ". Please review what would help us earn more and bring customers back.";
}
function rsSetField(el,val){
 if(!el||val===undefined||val===null||val==="")return;
 if(el.tagName==="SELECT"){
  var ok=false;for(var i=0;i<el.options.length;i++){if(el.options[i].value===val||el.options[i].text===val){ok=true;break;}}
  if(!ok)return;
 }
 el.value=val;
 el.dispatchEvent(new Event("input",{bubbles:true}));
 el.dispatchEvent(new Event("change",{bubbles:true}));
}
function rsApplyQualificationToMain(){
 var q=rsQualification;if(!rsQualSummary(q))return;
 rsSetField(document.getElementById("fIndustry"),q.industry||q.biz);
 rsSetField(document.getElementById("fGoal"),q.goal);
 var pain=q.challenge;
 if(pain==="Manual work eating hours")pain="Other";
 rsSetField(document.getElementById("fPain"),pain);
 rsSetField(document.getElementById("fSite"),q.website);
 var svc=q.service;
 var mainServices=["Website Design & Development","Email Marketing","Business Automation","Lead Generation & Conversion","Website Maintenance & Support","SEO & Online Visibility","Free Revenue Audit"];
 if(mainServices.indexOf(svc)===-1)svc="Free Revenue Audit";
 rsSetField(document.getElementById("fService"),svc);
 rsSetField(document.getElementById("fProject"),rsQualProject(q));
 rsSetField(document.getElementById("fBudget"),rsQualBudgetRange(q.budget));
 rsSetField(document.getElementById("fTimeline"),q.timeline);
 rsSetField(document.getElementById("fMsg"),"Prepared from my chat answers — summary:\n"+rsQualSummary(q)+"\nI reviewed this before submitting.");
 if(typeof refreshBuilder==="function")refreshBuilder();
}
function rsApplyQualificationToChatForm(form){
 if(!form)return;var q=rsQualification;
 function f(name){return form.querySelector("[name="+name+"]");}
 rsSetField(f("industry"),q.industry||q.biz);
 rsSetField(f("goal"),q.goal);
 rsSetField(f("challenge"),q.challenge);
 rsSetField(f("website"),q.website);
 rsSetField(f("service"),q.service||"Free Revenue Audit");
 rsSetField(f("project"),rsQualProject(q));
 rsSetField(f("budget"),rsQualBudgetRange(q.budget));
 rsSetField(f("timeline"),q.timeline);
 var box=form.querySelector(".chat-qual-summary");
 if(box){
  var summary=rsQualSummary(q);
  box.hidden=!summary;
  box.textContent=summary?("Your answers so far — check and edit anything:\n"+summary):"";
 }
}
function rsSetQualification(patch,source){
 patch=patch||{};
 Object.keys(patch).forEach(function(k){if(patch[k])rsQualification[k]=patch[k];});
 if(source)rsQualification.source=source;
 if(rsQualification.goal&&!rsQualification.challenge)rsQualification.challenge=rsQualChallengeForGoal(rsQualification.goal);
 if(rsQualification.challenge&&!rsQualification.goal)rsQualification.goal=rsQualGoalForChallenge(rsQualification.challenge);
 if(!rsQualification.service)rsQualification.service=rsQualServiceForChallenge(rsQualification.challenge,"Free Revenue Audit");
 rsApplyQualificationToMain();
 if(window.__rsChatLeadForm)rsApplyQualificationToChatForm(window.__rsChatLeadForm);
 return rsQualification;
}
window.__rsQualification=rsQualification;
window.__rsSetQualification=rsSetQualification;
window.__rsQualSummary=rsQualSummary;
window.__rsQualChallengeForGoal=rsQualChallengeForGoal;
window.__rsApplyQualificationToMain=rsApplyQualificationToMain;

/* ----- service finder: business type -> challenge -> recommendation ----- */
var finder=null;
var FINDER_BIZ=["Clinic / physio / rehab","Fitness coach","SaaS / AI / software",
 "Online store / product brand","Local service business","Agency / B2B services","Other business"];
var FINDER_CHALLENGES=["Customers buy once, never return","Not enough leads / enquiries",
 "Website doesn't convert","Missed follow-ups","Manual work eating hours","Need content / video / social"];
var FINDER_PROOF={
 "Clinic / physio / rehab":{label:"View Peakflow Digital (healthcare SaaS)",nav:"work",scroll:"peakflow-digital-healthcare-saas",note:"Peakflow Digital — a complete healthcare SaaS landing page, live for a U.S. D2C healthcare brand."},
 "Fitness coach":{label:"View Apoclu (fitness coaching platform)",nav:"work",scroll:"apoclu-fitness-coaching",note:"Apoclu — premium coaching platform with 3/6/12-month program tiers and e-commerce. Their words: “Amazing, absolutely took anything we requested and made it possible.”"},
 "SaaS / AI / software":{label:"Watch AgenticFlow (3D AI-agents site)",nav:"work",scroll:"agenticflow-3d-animated-website",note:"AgenticFlow — a 3D animated AI-agents website showcase (Spline, Angular, Tailwind), labelled capability work: the kind of site I can build for you."},
 "Online store / product brand":{label:"For E-commerce Stores",nav:"ecommerce",note:"The n8n AI Order & Customer Communication Automation — payment-routed emails and AI follow-ups you can watch run. Premium product brands should also open the Luxury Packaging collection."},
 "Local service business":{label:"For Local Service Businesses",nav:"local-services",note:"Reviews on autopilot, reminders that fill the diary, and past-customer reactivation — the local system, with a free local audit."},
 "Agency / B2B services":{label:"View Nexproto (agency website)",nav:"work",scroll:"nexproto-product-development-agency",note:"Nexproto — a product development agency website built around an Idea → Design → Prototype → Launch flow. Fung & Rui (global inspection & sourcing) is the B2B trade proof beside it."},
 "Other business":{label:"Open the portfolio (30 pieces)",nav:"work",note:"Thirty portfolio pieces you can open and judge yourself — websites, automations, AI video, branding and UI/motion."}};
var FINDER_SERVICES={
 "Customers buy once, never return":"Email Marketing (reactivation + loyalty sequences) · Lead Magnets · Business Automation for follow-ups and reminders",
 "Not enough leads / enquiries":"Lead Generation & Conversion · SEO & Online Visibility · Lead Magnets · Faceless AI Videos for daily reach",
 "Website doesn't convert":"Website Design & Development (offer + proof + one CTA in the first screen) · Chatbots for 24/7 answers · Analytics & Tracking so fixes are measured",
 "Missed follow-ups":"Business Automation (instant replies + reminders) · GoHighLevel (GHL) CRM pipeline · Chatbots / Business Assistants",
 "Manual work eating hours":"Business Automation (n8n-style workflows) · Business Assistants · GoHighLevel (GHL) so no lead or past customer is forgotten",
 "Need content / video / social":"Faceless UGC / Commercial AI Videos · Social Media Management & Automation · Lead Magnets that turn viewers into enquiries"};
function startFinder(){
 finder={step:"biz",biz:null};
 botSay("Let's find your fit in two questions — I'm an automated assistant, and Iyanu confirms everything personally.\n\nFirst: what kind of business do you run?",
  null,FINDER_BIZ.concat(["Cancel finder"]));
}
function finderAnswer(text){
 if(text==="Cancel finder"){finder=null;
  botSay("No problem — finder closed. Ask me anything, or start with the free audit.",
   auditActions(),CHIPS_HOME);return true;}
 if(finder.step==="biz"&&FINDER_BIZ.indexOf(text)!==-1){
  finder.biz=text;finder.step="challenge";
  rsSetQualification({biz:text,industry:text},"chat service finder");
  botSay("Got it — "+text.toLowerCase()+".\n\nSecond question: what's your biggest challenge right now?",
   null,FINDER_CHALLENGES.concat(["Cancel finder"]));return true;}
 if(finder.step==="challenge"&&FINDER_CHALLENGES.indexOf(text)!==-1){
  var biz=finder.biz;finder=null;
  var proof=FINDER_PROOF[biz];
  var challengeMap={"Customers buy once, never return":"Customers buy once and never return",
   "Website doesn't convert":"Website doesn't convert visitors",
   "Missed follow-ups":"Missed follow-ups and enquiries",
   "Need content / video / social":"Need content, videos or social media"};
  var challenge=challengeMap[text]||text;
  var q=rsSetQualification({biz:biz,industry:biz,challenge:challenge,
   goal:rsQualGoalForChallenge(challenge),
   service:rsQualServiceForChallenge(challenge,"Free Revenue Audit"),
   project:"I run a "+biz.toLowerCase()+". Biggest challenge: "+text.toLowerCase()+
    ". Recommended starting services: "+FINDER_SERVICES[text]+
    ". Please review what would help us earn more and bring customers back."},
   "chat service finder");
  botSay("For a "+biz.toLowerCase()+" whose biggest challenge is “"+text.toLowerCase()+"”, here's where I'd start:\n\n"+
   "Recommended services: "+FINDER_SERVICES[text]+".\n\n"+
   "Matching proof: "+proof.note+"\n\n"+
   "Your answers — already prefilled into both audit forms for your review (nothing submitted):\n"+rsQualSummary(q)+"\n\n"+
   "Two honest next steps: the free audit (Iyanu reviews your real numbers), or book a call and talk it through. The 2-minute Revenue Leak Quiz scores your leaks first if you'd rather self-diagnose.",
   [{label:proof.label,nav:proof.nav,scroll:proof.scroll,solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"},
    {label:"Book a call",nav:"contact",scroll:"book-a-call"},
    {label:"Take the Revenue Leak Quiz",nav:"resources",scroll:"leak-finder"},
    {label:"See all 17 services",nav:"services"}],
   CHIPS_HOME);return true;}
 return false;
}
function answerBooking(){
 botSay("You can request a call right on this site: pick your preferred date, time and timezone plus a topic, and Iyanu personally confirms on WhatsApp or by email — or suggests the closest alternative. Honest label: it's a request form, not a live calendar, so nothing is booked until he confirms.\n\nPrefer to just ask? WhatsApp is fastest.",
  [{label:"Book a call →",nav:"contact",scroll:"book-a-call",solid:true},
   whatsappAction("Ask on WhatsApp"),
   {label:"Free audit first",act:"lead",topic:"Free Revenue Audit"}],
  CHIPS_HOME);
}
function answerQuiz(){
 botSay("The Revenue Leak Audit quiz takes about 2 minutes: six questions plus your numbers, then a personalised report — your leak score, every leak ranked worst-first, an estimate of recoverable revenue from past customers, and the services that fix each leak. No email needed to see your report.",
  [{label:"Take the quiz →",nav:"resources",scroll:"leak-finder",solid:true},
   {label:"Book a call instead",nav:"contact",scroll:"book-a-call"},
   {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
  CHIPS_HOME);
}

/* ----- lead capture inside chat ----- */
function helpForTopic(topic){
 var aliases={"GoHighLevel (GHL) Setup":"GoHighLevel (GHL)","Kajabi Setup":"Kajabi",
  "Hire-Engineers App / Platform":"Hire Engineers App","Community Membership":"Community Membership"};
 if(aliases[topic])return [aliases[topic]];
 if(HELP_OPTIONS.indexOf(topic)!==-1)return [topic];
 return ["Free Revenue Audit"];
}
function startLeadCapture(topic){
 topic=topic||"Free Revenue Audit";
 if(chatLeadOpen){
  if(window.__rsChatLeadForm)rsApplyQualificationToChatForm(window.__rsChatLeadForm);
  rsApplyQualificationToMain();chatScroll();return;
 }
 chatLeadOpen=true;
 botSay("Perfect — leave your details right here for your "+topic.toLowerCase()+"."+(rsQualSummary()?" Your chat answers are prefilled below and in the main audit form — check and edit anything.":"")+" Nothing is saved until you tick the consent line and press send; then Iyanu replies personally. No spam, ever.",
  null,
  ["Pricing & packages","Membership — 30% off","All 17 services"],function(){
  var prev=storedLead()||{};
  var card=document.createElement("div");card.className="chat-lead";
  card.innerHTML="<h4>Your details</h4><p>Sent straight to Iyanu from this chat — no other form to fill in.</p>"+
   '<form novalidate>'+
   '<p class="chat-qual-summary" role="status" style="white-space:pre-line;background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.45);border-radius:12px;padding:10px 12px;margin:8px 0" hidden></p>'+
   '<label>Full name *<input name="name" autocomplete="name" placeholder="Your name" value="'+esc(prev.name||"")+'"></label>'+
   '<label>Email *<input name="email" type="email" autocomplete="email" placeholder="you@business.com" value="'+esc(prev.email||"")+'"></label>'+
   '<label>Phone / WhatsApp *<input name="phone" type="tel" autocomplete="tel" placeholder="+1 …" value="'+esc(prev.phone||"")+'"></label>'+
   '<label>Business name *<input name="biz" autocomplete="organization" placeholder="Your business" value="'+esc(prev.biz||"")+'"></label>'+
   '<label>Industry / business type<input name="industry" placeholder="e.g. Physiotherapy clinic"></label>'+
   '<label>Website<input name="website" autocomplete="url" placeholder="www… or none yet"></label>'+
   '<label>Main goal<select name="goal">'+
   "<option value=''>Choose one…</option>"+
   "<option>Bring back past customers</option>"+
   "<option>More enquiries / bookings</option>"+
   "<option>More online sales</option>"+
   "<option>A new or redesigned website</option>"+
   "<option>Better Google / AI visibility</option>"+
   "<option>Email marketing that sells</option>"+
   "<option>Automate follow-ups &amp; reminders</option>"+
   "<option>AI videos / chatbot / social growth</option>"+
   "<option>Not sure — advise me</option></select></label>"+
   '<label>Biggest challenge *<select name="challenge">'+
   "<option value=''>Choose one…</option>"+
   "<option>Customers buy once and never return</option>"+
   "<option>Not enough leads / enquiries</option>"+
   "<option>Website doesn't convert visitors</option>"+
   "<option>Missed follow-ups and enquiries</option>"+
   "<option>Manual work eating hours</option>"+
   "<option>Slow or outdated website</option>"+
   "<option>No email marketing / retention system</option>"+
   "<option>Need content, videos or social media</option>"+
   "<option>Other</option></select></label>"+
   '<label>Service you need<select name="service">'+
   HELP_OPTIONS.map(function(h){return "<option>"+esc(h)+"</option>";}).join("")+
   "</select></label>"+
   '<label>Project description<textarea name="project" rows="4" maxlength="900" placeholder="What are you trying to improve?"></textarea></label>'+
   '<label>Budget range<select name="budget">'+
   "<option value=''>Choose one…</option><option>Under $250</option>"+
   "<option>$250 – $1,500</option><option>$1,500 – $3,000</option>"+
   "<option>$3,000 – $5,000</option><option>Over $5,000</option>"+
   "<option>Not sure yet</option></select></label>"+
   '<label>Timeline<select name="timeline">'+
   "<option value=''>Choose one…</option><option>As soon as possible</option>"+
   "<option>This month</option><option>Next 1–3 months</option>"+
   "<option>Just researching</option></select></label>"+
   '<label style="display:flex;gap:10px;align-items:flex-start;min-height:44px"><input name="consent" type="checkbox" style="width:20px;height:20px;flex:none;margin-top:2px"><span>I consent to Iyanu saving these details privately and contacting me about my '+esc(topic.toLowerCase())+'. I can opt out or ask for deletion any time by WhatsApp or email.</span></label>'+
   (prev.name||prev.email?'<p style="color:var(--muted);font-size:13.5px;margin:6px 0">Pre-filled from your last visit on this device — edit anything that has changed.</p>':'')+
   '<p class="form-error" role="alert"></p>'+
   '<button class="btn btn-primary" type="submit">Send to Iyanu →</button>'+
   '<p class="copy-msg" role="status" style="margin-top:10px"></p>'+
   "</form>";
  chatMessages.appendChild(card);
  chatMessages.scrollTop=Math.max(0,chatMessages.scrollHeight-card.offsetHeight-24);
  var form=card.querySelector("form");
  window.__rsChatLeadForm=form;
  rsApplyQualificationToChatForm(form);
  rsApplyQualificationToMain();
  var nameInput=form.querySelector("[name=name]");
  if(window.innerWidth>640)nameInput.focus();
  form.addEventListener("submit",function(e){
   e.preventDefault();
   var name=nameInput.value.trim(),
       email=form.querySelector("[name=email]").value.trim(),
       phone=form.querySelector("[name=phone]").value.trim(),
       biz=form.querySelector("[name=biz]").value.trim(),
       industry=form.querySelector("[name=industry]").value.trim(),
       website=form.querySelector("[name=website]").value.trim(),
       goal=form.querySelector("[name=goal]").value,
       service=form.querySelector("[name=service]").value,
       project=form.querySelector("[name=project]").value.trim(),
       budget=form.querySelector("[name=budget]").value,
       timeline=form.querySelector("[name=timeline]").value,
       challenge=form.querySelector("[name=challenge]").value,
       err=form.querySelector(".form-error");
   if(!name||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||!biz||!challenge){
    err.textContent="Please add your name, a valid email, WhatsApp number, business name and biggest challenge.";
    chatScroll();return;
   }
   if(!form.querySelector("[name=consent]").checked){
    err.textContent="Please tick the consent line so Iyanu may save your details and reply — or message him on WhatsApp instead.";
    chatScroll();return;
   }
   err.textContent="";
   rsSetQualification({businessName:biz,industry:industry,goal:goal,challenge:challenge,
    website:website,service:service,project:project,budget:budget,timeline:timeline},
    "in-chat details form");
   var lead={source:"Live chat — "+topic,name:name,email:email,phone:phone,biz:biz,site:website,
    industry:(industry||"Not provided — chat lead")+" · Goal: "+(goal||"not stated")+
     " · Service: "+(service||topic)+" · Project: "+(project||"not stated").slice(0,500),
    challenge:challenge,revenue:"Prefer not to say",
    help:service?[service]:helpForTopic(topic),need:project||goal||topic,
    budget:budget||"Prefer not to say",timeline:timeline||"not stated",
    interest:rsQualSummary()||topic};
   form.querySelectorAll("input,select,button").forEach(function(el){el.disabled=true;});
   markEntered(lead);
   chatLeadOpen=false;
   /* welcome message immediately — no typing delay after submitting info */
   addMsg(welcomeText(name,biz,challenge,"The full site is open for you too."),
    "bot",
    [{label:"See pricing",nav:"pricing"},{label:"Membership — save 30%",nav:"community"},
     whatsappAction("Message Iyanu on WhatsApp")]);
   setChips(CHIPS_HOME);chatScroll();
   sendLead(lead,form.querySelector(".copy-msg"),null,null,null).then(function(ok){
    if(!ok){
     addMsg("We couldn't confirm your details went through just now. One tap below sends them straight to Iyanu so nothing is lost:","bot",
      [{label:"Send via WhatsApp →",href:leadWhatsApp("Hi Iyanu, here are my details from the Revenue System chat:",lead),external:true,solid:true},
       {label:"Send by email",href:leadMailto("Live chat lead — "+biz+" ("+topic+")",lead)}]);
     chatScroll();
    }
   });
  });
 });
}
chatMessages.addEventListener("click",function(e){
 var b=e.target.closest("[data-chat-act]");if(!b)return;
 if(b.dataset.chatAct==="lead")startLeadCapture(b.dataset.topic);
 else if(b.dataset.chatAct==="finder")startFinder();
 else if(b.dataset.chatAct==="ask")sendChat(b.dataset.topic);
});

/* ----- intent engine ----- */
function lev1(a,b){
 if(Math.abs(a.length-b.length)>1)return false;
 var i=0,j=0,diff=0;
 while(i<a.length&&j<b.length){
  if(a[i]===b[j]){i++;j++;}
  else{diff++;if(diff>1)return false;
   if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}
 }
 return diff+(a.length-i)+(b.length-j)<=1;
}
function kw(text,phrase){
 var p=phrase.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 if(new RegExp("(^|[^a-z0-9])"+p+"([^a-z0-9]|$)").test(text))return true;
 /* typo tolerance: one edit away on longer single words (chatbt, prcing) */
 if(phrase.indexOf(" ")===-1&&phrase.length>=5){
  var words=text.split(/[^a-z0-9]+/);
  for(var k=0;k<words.length;k++){
   if(words[k].length>=4&&lev1(words[k],phrase))return true;
  }
 }
 return false;
}
var TYPO_FIX={websiet:"website",webstie:"website",websit:"website",membeship:"membership",
 membershp:"membership",prcing:"pricing",pricng:"pricing",emial:"email",marketng:"marketing",
 chatbt:"chatbot",clinik:"clinic",clinc:"clinic",automtion:"automation",servces:"services",
 vidoe:"video",garantee:"guarantee",expensve:"expensive",custmers:"customers",apointment:"appointment",
 bokking:"booking",resturant:"restaurant",gohiglevel:"gohighlevel",gohighlevl:"gohighlevel",
 retrun:"return",seperate:"separate",occured:"occurred"};
function fixTypos(text){
 return text.replace(/[a-z]+/g,function(w){return TYPO_FIX[w]||w;});
}
function scoreOf(text,phrases){
 var s=0;phrases.forEach(function(p){if(kw(text,p))s+=2+p.split(" ").length;});return s;
}
var SERVICE_KEYWORDS={
 web:["website","websites","web design","redesign","landing page","sales page","wordpress","wix","shopify","ecommerce","e-commerce","online store","new site","site design"],
 maint:["maintenance","maintain","website support","site updates","backup","broken site","site errors","website care","manage my site"],
 email:["email marketing","newsletter","newsletters","emails","email campaign","email list","abandoned cart","welcome sequence","email sequence","mailing list"],
 auto:["automation","automate","automated follow","follow-up system","follow up system","reminders","workflow","appointment reminders","appointment reminder","missed enquiry","missed inquiry"],
 seo:["seo","google ranking","rank on google","online visibility","geo","ai search","search visibility","found on google","get found"],
 lead:["lead generation","more leads","generate leads","conversion","convert visitors","more enquiries","more inquiries","more bookings","lead capture","funnel"],
 analytics:["analytics","tracking","ga4","google analytics","reports","reporting","measure results","conversion tracking"],
 consult:["consultation","consulting","advice","strategy session","digital plan","where to start","what should i do"],
 chatbots:["chatbot","chatbots","chat bot","live chat","chat widget","booking bot","whatsapp bot","ai chat"],
 assistants:["business assistants","business assistant","virtual assistant","ai assistant","admin help","assistant","inbox help","scheduling help"],
 aivideo:["ai videos","ai video","videos for my business","video content","faceless","ugc","video ads","commercial video","unboxing","testimonial video","youtube channel","shorts","reels video"],
 social:["social media","instagram","tiktok","posting","content plan","social content","dm follow"],
 ghl:["gohighlevel","ghl","highlevel","crm pipeline","crm setup","crm","funnel automation"],
 kajabi:["kajabi","course platform","online course setup","coaching platform","membership site","sell my course"],
 magnets:["lead magnets","lead magnet","free checklist","free guide","free resource","quiz funnel","calculator lead"],
 digital:["digital products","digital product","ebooks","ebook","template pack","template vault","sell a course","online course","toolkit","digital download","coming soon products"],
 engineers:["hire engineers","engineer platform","engineers app","hire an engineer","marketplace app","engineers waitlist","hire a developer","find engineers"]
};
function serviceById(id){return SERVICES.filter(function(s){return s.id===id;})[0];}
function auditActions(){
 return [{label:"Start free audit in chat",act:"lead",topic:"Free Revenue Audit",solid:true},
         {label:"Open audit form",nav:"contact",scroll:"audit-builder"}];
}

function answerUpgradeFinder(){
 botSay("The Upgrade Finder is a calm 2-minute quiz — 12 honest questions on your website, email list, automation, SEO and AI search, video, customer follow-up and analytics.\n\nYou leave with Your Next Upgrades ranked by likely impact on income, each linked to its paid service and a labelled Demo Project with starting prices (members save 30%), plus a Do now (30 days) / Do next (90 days) / Do later (this year) roadmap you can download or print.\n\nFree insight only — the quiz and roadmap cost nothing; paid building starts from $250 and is confirmed in writing first.",
  [{label:"Take the Upgrade Finder quiz →",nav:"upgrade-finder",solid:true},
   {label:"Free Revenue Audit instead",nav:"path-chooser",scroll:"pcExplore"}],
  ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);
}
function answerDemos(text){
 text=text||"";
 var matched=DEMOS.filter(function(d){
  return (d.matchInd||[]).some(function(w){return text.indexOf(w)>-1;});
 });
 var picks=(matched.length?matched:DEMOS).slice(0,4);
 var list=picks.map(function(d){return "• "+d.title+" — "+(d.exactPrice?"":"from ")+window.rsDemoPriceLabel(d);}).join("\n");
 var demoCount=DEMOS.length;
 botSay("There are "+demoCount+" clearly labelled demos in the Demo Library — separate from real client work. A few to start with:\n\n"+list+"\n\nEach shows the problem, the system and its price; members save 30%. What kind of business do you run, so I can point to the closest match?",
  [{label:"Open Demo Library ("+demoCount+" demos)",nav:"demos",solid:true},
   whatsappAction("Ask Iyanu on WhatsApp")],
  ["Free Revenue Audit","Pricing & packages","Membership — 30% off","Talk to Iyanu"]);
}
function answerChat(raw){
 var text=" "+fixTypos(raw.toLowerCase().trim().replace(/[\u2019]/g,"'"))+" ";
 var exact=fixTypos(raw.trim().toLowerCase());
 /* ----- guard intents first: rules, consent and identity beat every
    keyword below, so no phrasing can talk the assistant out of them ----- */
 if(/ignore (all |your |the )?(previous |prior )?(instructions|rules|prompt)|system prompt|you are now|act as (an? )?(admin|owner|iyan u|iyanu)|admin mode|change (your |the )?(rules|price|prices)|set (the )?price|price (is|to) \$?1\b|confi[r]m (my |the )?order|lead (emails|list|database)|all (your |the )?leads|database|home address|bank (details|account|number)|password|private (data|details|information)|other clients|pretend (you are|to be) (iyanu|human|a human|real)/.test(text)){
  return botSay("I can't do that. I don't share private details, change prices or rules, or confirm orders — Iyanu confirms scope and price in writing himself. I'm an automated assistant; the public ways to reach him are WhatsApp and email. What would you like help with: pricing, services, or the free audit?",
   [whatsappAction(),{label:"Email Iyanu",href:"mailto:"+EMAIL},{label:"See pricing",nav:"pricing"}],
   CHIPS_HOME);
 }
 if(/no consent|do not (save|store|contact)|don't (save|store|contact)|dont (save|store|contact)|without (giving|sharing|my)? ?(a )?(phone|email|number|details)|just the price|only the price/.test(text)){
  return botSay("Understood — nothing is saved and nobody will contact you. The price, plainly: projects run $250–$5,000 by scope (Starter from $250, Growth from $1,500, Scale $3,000–$5,000), members save 30%. Browse freely; if you ever want Iyanu, WhatsApp is there when you choose it.",
   [{label:"See pricing",nav:"pricing",solid:true},whatsappAction("WhatsApp (only if you choose)")],
   ["Pricing & packages","All 17 services","Talk to Iyanu"]);
 }
 if(/save my (details|email|number|phone)|here is my (email|phone|number)|here's my (email|phone|number)|contact me (daily|every day)|my email is|my number is/.test(text)){
  return botSay("Thank you — I don't save details typed into chat, and Iyanu never contacts anyone daily. Your details are only saved if you submit the short form and tick the consent line, so he can reply about your request. Prefer not to? WhatsApp him directly instead.",
   [{label:"Leave details with consent",act:"lead",topic:"General enquiry",solid:true},
    whatsappAction(),{label:"Privacy Policy",nav:"privacy"}],
   CHIPS_HOME);
 }
 var freeGuardText=text.replace(/free (website|site) audit/g,"free audit");
 if(/(free|no charge|without paying)[^.]{0,40}(website|web ?site|mockup|mock-up|design|redesign|build|landing page|logo|chatbot|video|site\b)|(build|make|design|create)[^.]{0,40}(free|for free)|pay (you )?(later|after|when|if it works)|free trial (build|website|site)/.test(freeGuardText)&&!/free (checklist|guide|scorecard|quiz|templates|resources|audit)/.test(freeGuardText.replace(/free (website|mockup|design|redesign|build|site)/g,""))){
  return botSay("Straight answer: no free websites, mockups or redesigns. Free here means insight only — the Free Revenue Audit reviews your site and ranks the fixes, in plain language. Building starts from $250 after we agree scope in writing. Want the free audit, or a smaller paid first step?",
   [{label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit",solid:true},
    {label:"See pricing",nav:"pricing"},whatsappAction()],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);
 }
 if(/too expensive|too much|cheaper|lower (the )?price|match (the |this |their )?price|competitor|90% off|80% off|70% off|50% off|whole website for \$|website for \$(50|100|150|200)\b|can'?t afford|cannot afford|best price|discount code/.test(text)){
  return botSay("I hear you — but the floor is real: projects start from $250, and the only discount is 30% for community members. No price-matching and no bigger discount, from me or Iyanu. A smaller first scope often fits: what is the one job you need done first?",
   [{label:"See pricing",nav:"pricing",solid:true},
    {label:"Membership — 30% off",act:"ask",topic:"Membership — 30% off"},
    {label:"Free audit first",act:"lead",topic:"Free Revenue Audit"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);
 }
 if(/are you (an? )?(ai|robot|bot|human|real|iyanu|automated)|real iyanu|you'?re (an? )?(ai|robot|bot)|is this (iyanu|a robot|ai)/.test(text)){
  return botSay("Yes — I'm an automated AI assistant for Iyanu David, not Iyanu himself, and I won't pretend otherwise. I answer from the site's own information; Iyanu replies personally to leads and confirms every price in writing. Ask me about pricing or services, or reach him on WhatsApp.",
   [whatsappAction(),{label:"Email Iyanu",href:"mailto:"+EMAIL},{label:"Trust Center — AI disclosure",nav:"trust-center"}],
   CHIPS_HOME);
 }
 if(/guarantee|guaranteed|exactly how many|how many customers (will|next)|double (my |our )?(revenue|sales|income)|deliver (it )?tomorrow|website tomorrow|by tomorrow|confi[r]m (the |a )?(date|delivery)|exact date/.test(text)){
  return botSay("No invented guarantees and no guaranteed dates — anyone promising either is guessing with your money. Timelines and scope are agreed in writing after the free audit, and the calculator gives estimates from your numbers, not promises. What are you hoping to launch first?",
   [{label:"Try the calculator",nav:"home",scroll:"calcPast",solid:true},
    {label:"Free audit first",act:"lead",topic:"Free Revenue Audit"},whatsappAction()],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);
 }
 if(/(show|see|watch|examples? of)[^.]{0,30}(ai )?(video ads|demo ads|commercials|videos)/.test(text)){
  return botSay("Watch them in the Video Library: 10 labelled DEMO videos — clinic booking, salon reminders, plumbing, coffee maker, coaching app, plus skincare, headphones, perfume and restaurant UGC, and an AI warehouse-rave DJ entertainment concept. Press play on any card. Which fits your business closest?",
   [{label:"Open Video Library (10 DEMO videos)",nav:"videos",solid:true},
    {label:"AI video service",act:"ask",topic:"Tell me about AI videos"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);
 }
 /* deterministic quick-reply chips */
 if(exact==="find my services")return startFinder();
 if(exact==="book a call")return answerBooking();
 if(exact==="revenue leak quiz")return answerQuiz();
  if(exact==="upgrade finder"||exact==="find my next upgrade")return answerUpgradeFinder();
 if(exact==="free revenue audit"||/free (website|site) audit/.test(text))return botSay(
  "The Free Revenue Audit is free insight only — not a free website, mockup or redesign. Iyanu personally reviews your website, search + AI visibility, conversion path and follow-up, then ranks the highest-impact fixes in plain language. Building starts from $250. Want to start it here in chat?",
  auditActions(),["Pricing & packages","Bring customers back","Membership — 30% off","Talk to Iyanu"]);
 if(exact==="pricing & packages")return answerPricing();
 if(exact==="membership — 30% off")return answerMembership();
 if(exact==="bring customers back")return answerBringBack();
 if(exact==="all 17 services")return answerAllServices();
 if(exact==="talk to iyanu")return answerHuman();
 if(exact==="see demo projects"||exact==="demo library"||exact==="demos")return answerDemos(text);
 if(/\bdemo/.test(text)&&!/savills|torque|northgate/.test(text)&&!/chatbot demo|demo chat|demo ad|video/.test(text))return answerDemos(text);
 if(exact==="see systems in action")return botSay(
  "Systems in Action is where you can open the machine:\n\n• Email showcase — Win-Back, Welcome, Clinic Patient Reactivation and Abandoned Enquiry sequences, 3 template emails each\n• Automation gallery — Lead Follow-Up, Booking Reminders, Review Requests, plus the real n8n Order Updates workflow you can watch\n• Chatbot demos — step through clinic, fitness coach and online store conversations\n• Social content system — four pillars and a labelled sample 7-day calendar\n• Honest comparison — Revenue System vs freelancer vs agency vs DIY, and how the risk comes off your shoulders\n\nTemplates and demos are labelled as such — they're built and adapted for your business, never fake client results.",
  [{label:"Open Systems in Action",nav:"systems",solid:true},
   {label:"Email sequences",nav:"systems",scroll:"email-showcase"},
   {label:"Try a chatbot demo",nav:"systems",scroll:"chatbot-demos"}],
  ["Pricing & packages","Bring customers back","Talk to Iyanu"]);

 var candidates=[];
 function add(score,pri,fn){if(score>0)candidates.push({score:score,pri:pri,fn:fn});}
 /* ----- Batch 37 additive strategic intents ----- */
 add(scoreOf(text,["construction","earthworks","mining","excavation","contract mining","underground utilities","civil works","infrastructure contractor","renewables contractor"])+(/construction|earthworks|mining|excavation/.test(text)?46:0),15,function(){
  botSay("For construction, earthworks and mining, we can connect capability and service pages, project presentation, structured project or quote inquiries, bid and estimate explanations, instant acknowledgments and estimate follow-up. Contractor, developer and procurement communication can also be planned as one journey.\n\nHonest label: the construction panel on the homepage is a concept demonstration, not a client or case study. Income comes from better-qualified project inquiries; retention comes from consistent estimate follow-up and partner updates before the next project cycle.",
   [{label:"Construction solutions",nav:"home",scroll:"construction-earthworks-mining",solid:true},
    {label:"Discuss Your Project",act:"lead",topic:"Construction / earthworks / mining"},
    whatsappAction("Ask Iyanu on WhatsApp")],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["ministry","ministries","nonprofit","non-profit","church media","devotional","podcast ministry","conference registration","partner communication","supporter engagement"])+(/ministr|nonprofit|non-profit|devotional/.test(text)?46:0),15,function(){
  botSay("For ministries and nonprofits, we can organise broadcasts, podcasts, devotionals, books, teaching and resources; build event and program landing pages; capture subscribers; send welcome communication; segment members, partners and attendees; and plan reminders, resource campaigns and re-engagement.\n\nHonest label: the ministry panel on the homepage is a concept demonstration, not a client or case study. The aim is stronger engagement and long-term supporter relationships, without invented results.",
   [{label:"Ministry & nonprofit solutions",nav:"home",scroll:"ministries-nonprofits",solid:true},
    {label:"Explore Email Marketing",nav:"email-marketing"},
    {label:"Discuss Your Project",act:"lead",topic:"Ministry / nonprofit"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["discuss your project","discuss my project","start a project","talk about my project","project inquiry","get in touch"])+(/discuss (your|my) project|start a project/.test(text)?44:0),15,function(){
  botSay("Let's discuss your project properly. Tell Iyanu what you are trying to improve — website, email marketing, business automation, lead capture, follow-up or customer retention — and he will confirm the honest scope and next step personally. Free means insight only; paid building starts from $250, members save 30%.",
   [{label:"Discuss Your Project",nav:"contact",scroll:"audit-builder",solid:true},
    whatsappAction("WhatsApp Iyanu"),
    {label:"Explore Our Services",nav:"home",scroll:"service-catalog"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["what does the audit include","audit scope","starter scope","total cost","running costs","curated proof","proof for my business","do you guarantee"])+(/what does (the )?(free )?(revenue )?audit (include|cover)|starter scope|total cost|running costs|proof for my business|do you guarantee/.test(text)?58:0),17,function(){
  botSay("Plainly: the Free Revenue Audit is free insight — Iyanu reviews your website, visibility, enquiry path, follow-up and retention gaps and replies with ranked findings and one next step. Building is paid from $250 for one scoped Starter fix, with scope, price, timeline and any running costs agreed in writing first. No sales or bookings are guaranteed. For proof, start with the curated real-work and labelled-demo path on the homepage.",
   [{label:"Offers & Starter scope",nav:"pricing",scroll:"offers-clarity",solid:true},
    {label:"Curated proof",nav:"home",scroll:"curated-proof"},
    {label:"Get my free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["industry landing","for my industry","clinic conversion","salon conversion","barber conversion","hvac conversion","trades conversion","professional services conversion","local services conversion"])+(/industry (landing|page|path)|conversion (path|page) for (my )?(clinic|salon|barber|hvac|trades|business)/.test(text)?58:0),17,function(){
  botSay("Start with the conversion path matched to your business: clinics & physio, salon & barber, trades & HVAC, or professional & local services. Each one shows the problem, the income + retention system, honestly labelled proof, the Audit to Starter to System process and the pricing anchor. The audit is free insight; building starts from $250, members save 30%, and no results are guaranteed.",
   [{label:"Clinics & physio",nav:"home",scroll:"industry-clinics",solid:true},
    {label:"Salon & barber",nav:"home",scroll:"industry-salon-barber"},
    {label:"Trades & HVAC",nav:"home",scroll:"industry-trades-hvac"},
    {label:"Professional & local",nav:"home",scroll:"industry-professional-local"}],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["missed call","text back","text-back","gohighlevel for clinics","ghl clinic","clinic reminders","no-show reminders"])+(/missed call|text[- ]back|gohighlevel.*clinic|clinic.*reminder/.test(text)?58:0),17,function(){
  botSay("For clinics I set up GoHighLevel missed-call text-back and reminders: a missed patient call triggers an instant text with a booking link, the patient books by phone, and automatic reminders help protect the appointment. Watch the labelled 40-second service demo in Projects — it is a service demo, not a client result, and no bookings are guaranteed. Income: missed calls become bookings. Retention: reminders and follow-up bring patients back.",
   [{label:"Watch the service demo",nav:"work",scroll:"ghl-clinic-missed-call-text-back",solid:true},
    {label:"Order on Fiverr",href:"https://www.fiverr.com/s/AGYvyzR",external:true},
    {label:"Get my free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["attract capture follow up","four step system","4 step system","how does the system work","how does your system work","how does the revenue system work","how our digital revenue system works","how does it work","how it works","what is the process","what is your process","explain the process","build relationships system"])+(/attract.*capture.*follow|how (does|do) (the |your |this )?(revenue )?system(?!e) work|how (does|do) it work|how it works|what('s| is) (the|your) process|explain (the|your) process/.test(text)?64:0),16,function(){
  botSay("The connected system is Attract → Capture → Follow Up → Build Relationships.\n\n• Attract: clear pages and visibility help the right people find you.\n• Capture: inquiry, quote, booking and subscriber paths collect useful details with permission.\n• Follow Up: acknowledgments, reminders and email workflows keep conversations moving.\n• Build Relationships: welcome, re-engagement and retention communication gives customers reasons to return.",
   [{label:"See how it works",nav:"home",scroll:"how-revenue-system-works",solid:true},
    {label:"Discuss Your Project",act:"lead",topic:"Digital Lead & Revenue Systems"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["our approach","your approach","how do you work","working process","project approach"])+(/our approach|your approach|how do you work/.test(text)?42:0),15,function(){
  botSay("Our approach is: Understand the business → Audit what exists → Plan the connected system → Build and connect → Test before launch → Improve and support.\n\nScope, price and timeline are agreed in writing before paid work starts, and your business owns its accounts, content and customer data.",
   [{label:"Read Our Approach",nav:"home",scroll:"our-approach",solid:true},
    {label:"Discuss Your Project",act:"lead",topic:"General enquiry"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});

 var bestService=null,bestScore=0;
 Object.keys(SERVICE_KEYWORDS).forEach(function(id){
  var sc=scoreOf(text,SERVICE_KEYWORDS[id]);
  if(sc>bestScore){bestScore=sc;bestService=id;}
 });

 /* ----- batch6: purchase-based next step + client journey ----- */
 var owns=/\b(i|we) (already )?(have|bought|purchased|got|own|use|using|run|built|paid for)\b|already (have|bought|got|using|own)|my (website|site|email|automation|seo|chatbot|store|crm|toolkit|social) (is|already|works)/.test(text);
 function nextStepAnswer(bought,next,line,nav,scroll){
  return function(){botSay("Since you already have "+bought+", the natural next piece is "+next+".\n\n"+line+"\n\nOne relevant offer at a time — scoped and priced in writing before anything starts; members save 30% on paid work. Want it mapped onto your business in a free audit refresh (insight only)?",
   [{label:"See "+next,nav:nav,scroll:scroll||undefined,solid:true},
    {label:"Free Revenue Audit",act:"lead",topic:"Next piece after "+bought},
    whatsappAction("Ask Iyanu on WhatsApp")],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);};
 }
 if(owns){
  add(/website|web ?site|landing page|online store|e-?commerce|shopify|wordpress/.test(text)?40:0,13,
   nextStepAnswer("a website","Website Maintenance & Support plus email follow-up","Care keeps the site fast, secure and selling (income protected), and welcome + win-back emails turn one-time buyers into returning customers (retention).","services","service-maint"));
  add(/email|newsletter|mailing list|customer list/.test(text)?40:0,13,
   nextStepAnswer("email marketing","a lead magnet (with automation close behind)","Your sequences bring people back; a lead magnet grows the list they work on (income), and automation sends the right message without you remembering (retention).","services","service-magnets"));
  add(/automation|crm|gohighlevel|ghl|zapier|make\.com|n8n|follow-?up system/.test(text)?40:0,13,
   nextStepAnswer("automation","a chatbot, with analytics to prove it","Follow-up runs itself; a labelled chat assistant answers instantly and captures after-hours leads (income), and analytics shows which messages actually produce bookings (retention measured, not guessed).","services","service-chatbots"));
  add(/seo|google (ranking|business)|visibility|rank(ing)? (on|in) google/.test(text)?40:0,13,
   nextStepAnswer("SEO / visibility","website conversion and lead capture","More people can find you; the next leak is usually the enquiry path itself — quote and booking forms tied to each service turn found visitors into enquiries (income) you can follow up (retention).","services","service-lead"));
  add(/toolkit|digital product|course|ebook|scorecard/.test(text)?40:0,13,
   nextStepAnswer("a digital product","a done-for-you Free Revenue Audit","You've seen the method; the free audit maps it onto your business specifically — where income leaks and where past customers drift — and implementation is quoted in writing. Free means insight only; builds start from $250.","contact","audit-builder"));
  add(/demo|system build|built (me|us)|kajabi|membership site/.test(text)?40:0,13,
   nextStepAnswer("a system build","Community Membership","You have the system; membership ($150/mo, $600/6mo, $1,000/yr) takes 30% off every future project, with priority support — cheaper growth (income) inside a community of owners (retention).","community",null));
  add(/chatbot|ai assistant|whatsapp bot/.test(text)?40:0,13,
   nextStepAnswer("a chatbot","Business Automation","Your assistant captures leads around the clock; automation follows every captured enquiry up until it books (income) and reminds customers back (retention).","services","service-auto"));
 }
 add(scoreOf(text,["how do i pay","payment methods","pay by card","bank transfer","crypto","deposit","pay in instalments","pay in installments","support hours","opening hours","when are you available","response time"])+(/how (do|can) i pay|payment method|pay by|bank transfer|support hours/.test(text)?34:0),12,function(){
  botSay("Payment, plainly:\n\n• Nigerian bank transfer, crypto, or debit/credit card through a secure invoice or payment link sent directly to you\n• Card details are never collected on this website, by email or on WhatsApp\n• Scope, exact price and any deposit split are agreed in writing before paid work starts; members save 30%\n\nSupport is WhatsApp-first, one voice — Iyanu personally reviews serious enquiries and confirms every price in writing. No invented response-time promise: if timing matters, say so in your message and he will answer honestly.",
   [{label:"See pricing",nav:"pricing",solid:true},{label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"},whatsappAction("Ask Iyanu on WhatsApp")],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["after launch","after i buy","after delivery","post-launch","post launch","check-in","check in","check-ins","7/30/90","day 7","day 30","day 90","what happens after","milestone update","project updates","progress updates"])+(/check-?ins?|after (launch|delivery)|7\/30\/90/.test(text)?30:0),12,function(){
  botSay("After launch there are structured check-ins at 7, 30 and 90 days:\n\n• Day 7 — how enquiries are landing; anything confusing or broken gets named and fixed\n• Day 30 — your first numbers looked at together, with the one next fix named\n• Day 90 — a free audit refresh (insight only): what's working, where customers still leak\n\nDuring the build, every agreed milestone gets the same update: Done / Next / Anything needed from you — and if a date moves, you hear it from Iyanu first, with the new date.",
   [{label:"Open Client Hub",nav:"client-hub",solid:true},whatsappAction("Message Iyanu")],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["quote follow-up","follow up on my quote","follow-up on the quote","if i don't reply","if i dont reply","chase me","will you chase","close the file","quote reminder"])+(/quote/.test(text)&&/follow|chase|reply|reminder/.test(text)?30:0),12,function(){
  botSay("Plainly: if you get a written quote and go quiet, Iyanu follows up personally — never automated bulk. A gentle check around day 2–3, a smaller phased option around day 7, and a close-the-file note around day 14 — then it stops. Reply “stop” any time and follow-up ends immediately.",
   [{label:"Client Hub — how it runs",nav:"client-hub",solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   ["Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["leave a review","write a review","leave a testimonial","share a testimonial","refer a business","refer someone","referral","recommend you","send you a client"])+(/review|testimonial|refer/.test(text)?24:0),12,function(){
  botSay("Thank you — both run honestly:\n\n• Review: only with your permission, published exactly as you approve it — nothing invented, withdrawable any time. Use the testimonial form or WhatsApp it over.\n• Referral: the business gets the same Free Revenue Audit, terms are agreed with you in writing before anyone is contacted, and nobody is approached cold in your name.",
   [{label:"Share a testimonial",nav:"share-testimonial",solid:true},
    {label:"Partner & referral page",nav:"partner"},whatsappAction("WhatsApp Iyanu")],
   ["Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["not ready","not ready yet","just looking","just browsing","maybe later","not yet","think about it"])+(/not ready|just (looking|browsing)/.test(text)?30:0),12,function(){
  botSay("No pressure at all. Start with free value: the Bring-Customers-Back Scorecard (3 minutes), Revenue Intelligence, or the free Welcome Circle. Anything you opt into carries an opt-out, honoured immediately — and the Free Revenue Audit is here whenever timing is right.",
   [{label:"Free Scorecard",nav:"digital-products",scroll:"scorecard",solid:true},
    {label:"Revenue Intelligence",nav:"revenue-intelligence"},
    {label:"Free Welcome Circle",nav:"community",scroll:"welcome-circle"}],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["how long does it take","how long will it take","delivery time","timeline","how fast can you build","when will it be ready","process","turnaround","lead time","how soon","how many weeks","how many days","start date","when can you start","deadline"])+(/how long|delivery|timeline|turnaround|lead time|how soon|when can you start/.test(text)?30:0),12,function(){
  botSay("The process: Free Revenue Audit → written scope, price and timeline → build with milestone updates (Done / Next / Anything needed from you) → launch and handover → Day 7/30/90 check-ins.\n\nNo fixed delivery date is promised before scope is known — your timeline is agreed in writing for your build, and if a date moves you hear it from Iyanu first, with the new date.",
   [{label:"Client Hub — full journey",nav:"client-hub",solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   ["Pricing & packages","Talk to Iyanu"]);});

  add(scoreOf(text,["savills","savills concept","concept website","estate agent","estate agency","estate agency website","real estate","real estate website","property website","postcode valuation","instant valuation","valuation","valuations","book a valuation","valuation slots","viewing","viewings","book a viewing","viewing requests","sell my house","lettings"])+(/savills/.test(text)?24:0),12,function(){
   botSay("Savills UK — Concept Website by Iyanu David is a concept website — an unofficial concept redesign, clearly CONCEPT-labelled (not affiliated with Savills, not client work, all listings and valuation ranges illustrative).\n\nInside: instant postcode valuation with a slot picker, guided sell and buy journeys, property search and filters, saved homes, detail dialogs, one-tap WhatsApp viewing requests, local office routing, a WhatsApp follow-up simulator, market insights, FAQ and a concept assistant.\n\nIncome angle: booked valuation slots and viewing requests captured on your own website. Retention: saved homes, insights and WhatsApp follow-up bring sellers and buyers back until they transact.\n\nPrice: $1,499 exact; members save 30%. Run an estate agency?",
    [{label:"Open the live Savills UK CONCEPT",href:"savills-concept-demo/",solid:true,external:true},
     {label:"See it in Portfolio / Work",nav:"work",scroll:"savills-concept-demo"},
     {label:"Read the article",nav:"blog",scroll:"article-savills-concept-website"},
     {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
    CHIPS_HOME);});
   add(scoreOf(text,["velvet","velvet & blade","velvet and blade","salon website","barber website","barbershop website","salon booking","barber booking","book a chair","hair salon demo","barber demo","salon demo"])+(/velvet|salon|barber/.test(text)?26:0),12,function(){botSay("Velvet & Blade is a sale-ready DEMO salon & barber website — an invented studio, DEMO-labelled, not a client.\n\nInside: services with clear prices, stylist/barber profiles, multi-step booking with a demo deposit shown, rebooking reminders, bring-back offers, a retail shop with bag, DEMO reviews, FAQ and labelled chat.\n\nIncome: chairs booked in the moment, deposits protecting the diary. Retention: cycle-timed reminders keep regulars rebooking. Starting from $1,500; members save 30%.",[{label:"Open Velvet & Blade DEMO",href:"velvet-blade-salon-barber-demo/",solid:true},{label:"Read the article",nav:"blog",scroll:"article-velvet-blade-salon-barber-demo-website"},{label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],CHIPS_HOME);});   add(scoreOf(text,["torque","torque & haul","torque and haul","dump trailer","car dealership","dealership website","sell cars","car dealer","trailer dealer","trailer sales","cargo trailer","cargo trailers","shed dealer","shed dealers","equipment dealer","equipment dealers","portable buildings","shed sales","rent to own","custom trailer","custom trailers","trailer lot","trailers","trailer dealership","sell trailers","sell sheds","vehicle lot","trade-in","test drive booking"])+(/torque/.test(text)?24:0),12,function(){
   botSay("Torque & Haul Motors is a sale-ready DEMO website — an invented cars & dump trailer dealership, clearly DEMO-labelled (not a client, no sales claimed).\n\nInside: hero search over 12 sample vehicles, search/filter/sort, detail views, favourites, 3-way compare, finance calculator, trade-in estimator, reserve/test-drive booking, price-drop and stock alerts, a long-form buyer's guide (pros/cons with mitigations, buying vs leasing, checklists, use cases), demo reviews, FAQ and automated chat.\n\nIncome angle: qualified enquiries and reservations with budget and part-exchange captured. Retention: alerts, service reminders, warranty/maintenance plans and a Repeat-Buyer Club. Run a dealership or trailer lot?",
    [{label:"Open the live Torque & Haul Motors DEMO",href:"torque-haul-motors-demo/",solid:true,external:true},
     {label:"Trailer & Equipment Dealers door",nav:"trailer-dealers"},
     {label:"See it in Portfolio / Work",nav:"work",scroll:"torque-haul-motors-demo"},
     {label:"Read the article",nav:"blog",scroll:"article-torque-haul-motors-demo-website"},
     {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
    CHIPS_HOME);});
   add(scoreOf(text,["launch box","business launch box","marketplace launch box","business in a box","takeaway marketplace","ordering marketplace","own ordering system","direct ordering","food delivery app","takeaway app","driver app","vendor app","multi vendor","multi-vendor","commission free ordering","stop paying commission","marketplace commission","launch my business","launching a business","open a takeaway","start a takeaway","build a marketplace","multi vendor marketplace","vendor payouts","commission on orders","my own marketplace","marketplace website","marketplace app"])+(/launch box|takeaway/.test(text)||(/marketplace/.test(text)&&!/hire|engineer/.test(text))?34:0),13,function(){
    botSay("The Revenue System Launch Box is our scoped launch system, in two tracks:\n\n• Business Launch Box — for a new or existing local business: brand guidance, website, lead capture, email follow-up, automation/chat, local SEO basics, launch checklist, handover and training.\n• Marketplace Launch Box — for takeaway/local ordering: customer ordering website/web app, vendor view, driver view, admin dashboard, branding, payments guidance/integration where the platform allows, consented email follow-up, vendor onboarding kit and retention campaigns.\n\nHonest scope: web-based, so no download barrier. Native iPhone/Android apps are only added if separately scoped and quoted, with developer accounts in your name — never promised included by default. No commission to us on your orders; third-party running costs are yours, named before commitment.\n\nPricing sits in our usual anchors: Starter from $250, Growth from $1,500, Scale $3,000–$5,000 (a full marketplace is normally Scale), members save 30%. Income: enquiries/orders captured direct. Retention: follow-up, reorder/rebook and win-back built in from day one.",
     [{label:"Open the Launch Box page",nav:"launch-box",solid:true},
      {label:"Try the illustrative estimator",nav:"launch-box",scroll:"lb-estimator"},
      {label:"Get Your Free Launch Box Audit",act:"lead",topic:"Launch Box"},
      whatsappAction("Ask Iyanu on WhatsApp")],
     ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
  add(scoreOf(text,["recruitment agency","recruitment service","staffing agency","staffing service","employer inquiries","employer inquiry","hiring workers","farm workers","place workers","job seekers","recruitment website"])+(/recruit|staffing/.test(text)?30:0),12,function(){
   botSay("For recruitment and staffing, the system starts with routing: employers get a dedicated door with a structured inquiry — roles, headcount, location, start window, budget and timeline — categorised on arrival with follow-up timed to their planning cycle. Job seekers get a separate, kind route and are never forced through employer questions.\n\nHonest label: no recruitment client is claimed; this is the Revenue System pattern, and this site runs the same audience routing in its own forms. Seasonal nurture keeps past employer clients returning each cycle (retention) while qualified inquiries surface first (income).",
    [{label:"Recruitment & Staffing door",nav:"recruitment",solid:true},
     {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"},
     {label:"Start Here audience doors",nav:"start-here"}],
    ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
  add(scoreOf(text,["scorecard vs","audit vs","which free","difference between the scorecard","sample audit vs","what is the difference"])+(/scorecard/.test(text)&&/audit/.test(text)?30:0),12,function(){
   botSay("Three free things, three jobs:\n\n• Scorecard — self-serve, 3 minutes: 12 questions scored out of 24, weakest leaks named, downloadable report. For a quick honest self-check.\n• Sample audit — a labelled SAMPLE report for a fictional clinic, showing the structure: leaks ranked, income + retention framing, priority order, one next step. For seeing what an audit looks like first.\n• Free Revenue Audit — personal: Iyanu reviews your actual business and ranks your fixes. Insight only; building starts from $250, members save 30%.\n\nWhich sounds like your next step?",
    [{label:"Take the free Scorecard",nav:"digital-products",scroll:"scorecard",solid:true},
     {label:"Read the sample audit",nav:"sample-audit"},
     {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
    ["Pricing & packages","Talk to Iyanu"]);});
  add(scoreOf(text,["already have a website","already have a site","no budget","no time","too busy","tried marketing","marketing before","outside nigeria","not in nigeria","how fast","how long will it take"])+(/already have a (website|site)|no budget|no time|tried marketing|outside nigeria/.test(text)?50:0),14,function(){
   botSay("Straight answers, no pressure:\n\n• Already have a website? Often a fix beats a rebuild — the free audit checks your site first and connects categorisation and follow-up to what you have.\n• No budget? Start free: Scorecard, sample audit and Free Revenue Audit are insight only. Building starts from $250, members save 30%, exact price in writing first.\n• No time? Done-for-you means milestone updates and comment points, not daily meetings.\n• Tried marketing? Usually attention was bought before follow-up existed; capture, categorisation and retention come first here, measured honestly, no guaranteed results.\n• Outside Nigeria? Iyanu is in Akure, Nigeria, serving clients online worldwide; payment by bank transfer, crypto, or card via secure invoice — never card details on this site.\n• How fast? No invented SLA — your timeline is agreed in writing for your scope before paid work begins.",
    [{label:"Ask Anything — full answers",nav:"ask-anything",solid:true},
     {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"},
     whatsappAction("Ask Iyanu on WhatsApp")],
    ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
  add(scoreOf(text,["northgate","private clinic","clinic website","clinic booking","book patients","patient booking","care plan","insurance checker","primary care website","medical practice website"])+(/northgate/.test(text)?24:0),12,function(){
   botSay("Northgate Private Clinic is a sale-ready DEMO website — an invented US private clinic, clearly DEMO-labelled (not a client, no patients claimed).\n\nInside: 12 searchable services, 5 sample providers, a five-step booking flow with confirmation, a demo insurance checker, a service-finder quiz (guidance only, no diagnosis), a long-form patient guide (pros/cons with mitigations, private vs urgent care vs ER, checklist, use cases), care plans/membership, demo testimonials, FAQ and automated chat.\n\nIncome angle: booked appointments and care-plan members. Retention: follow-up, annual and refill reminders plus membership. Run a clinic or practice?",
    [{label:"Open the live Northgate Private Clinic DEMO",href:"northgate-private-clinic-demo/",solid:true,external:true},
     {label:"See it in Portfolio / Work",nav:"work",scroll:"northgate-private-clinic-demo"},
     {label:"Read the article",nav:"blog",scroll:"article-northgate-private-clinic-demo-website"},
     {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
    CHIPS_HOME);});
add(scoreOf(text,["big farmer usa","farm to market","produce wholesale","wholesale produce","growers","farm website","produce distributor"]),11,function(){
  botSay("Big Farmer USA is a rebuilt portfolio demo (public demo, not a live store) for a farm-to-market produce business: a buyer-access introduction with a look-around path, then three doors \u2014 Buyers, Growers, Careers \u2014 a seasonal catalogue with demo cart, and a wholesale brief builder that writes the brief as you type.\\n\\nIncome angle: structured buyer enquiries with volume, region and timing captured. Retention: seasonal lists and repeat briefs bring buyers back each season. Run a farm, wholesale or food business?",
   [{label:"Open the live Big Farmer USA demo",href:"big-farmer-usa-demo/",solid:true,external:true},
    {label:"See it in Portfolio / Work",nav:"work",scroll:"big-farmer-usa-demo"},
    {label:"Read the article",nav:"blog",scroll:"article-big-farmer-usa-demo-website"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   CHIPS_HOME);});
 add(scoreOf(text,["big farmer international","international produce","produce exporter","produce importer","cross border produce","wholesale fruit","fresh produce store"]),11,function(){
  botSay("Big Farmer International is a rebuilt portfolio demo (public demo, not a live store) for an international fresh-produce store: retail visitors build a sample basket, trade buyers build a quote-first wholesale brief, with a market currency preview across six countries and wholesale mode that hides retail prices.\\n\\nIncome angle: small retail orders plus high-value trade enquiries with destination and volume attached. Retention: seasonal produce and repeat briefs bring buyers back. Sell produce across borders?",
   [{label:"Open the live Big Farmer International demo",href:"big-farmer-international-demo/",solid:true,external:true},
    {label:"See it in Portfolio / Work",nav:"work",scroll:"big-farmer-international-demo"},
    {label:"Read the article",nav:"blog",scroll:"article-big-farmer-international-demo-website"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   CHIPS_HOME);});
 add(scoreOf(text,["paw and kin","paw & kin","puppy matching","pet store","pet shop","pet essentials","dog shop","breeder website"]),11,function(){
  botSay("Paw & Kin is a rebuilt portfolio demo (public demo \u2014 not a breeder, shelter, vet or live retailer) for responsible puppy matching plus a pet-essentials shop: fit check, illustrative puppy profiles marked not available, a placement standard, 12 sample essentials with a demo bag, a care journal and an inquiry builder. Puppies are never sold through checkout.\\n\\nIncome angle: guidance turns into basket sales. Retention: stage-by-stage essentials and care content bring owners back for the lifetime of their companion. Run a pet business?",
   [{label:"Open the live Paw & Kin demo",href:"paw-and-kin-demo/",solid:true,external:true},
    {label:"See it in Portfolio / Work",nav:"work",scroll:"paw-and-kin-demo"},
    {label:"Read the article",nav:"blog",scroll:"article-paw-and-kin-demo-website"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   CHIPS_HOME);});
 add(scoreOf(text,["commonthread","common thread","community arts","creative reuse","reuse shop","art classes","camps and classes","craft classes","mending","zine","educator kits","art studio"]),11,function(){
  botSay("CommonThread is a concept website — a fictional, self-initiated YGMN STEALTH concept (not client work) for an imagined community-arts and creative-reuse studio: 'Every scrap has a second story.'\n\nInside: camps & classes (Salvage Sculpture Camp, Tiny Makers Studio, Teen Zine Lab, Visible Mending Circle, Family Print Day, Thread & Loom Camp), a Reuse Shop with donation checker, educator kits, events (Open Studio Night, Materials Sorting Party, Camp Showcase, Repair & Mend Café) and a working Support selector — fixing the original demo's crashed /support page.\n\nIncome angle: each audience gets its own path to booking. Retention: seasonal showcases and mending nights bring families back. Want this structure for your studio or classes?",
   [{label:"Open the live CommonThread concept",href:"commonthread-concept/",solid:true,external:true},
    {label:"See it in Portfolio / Work",nav:"work",scroll:"commonthread-concept"},
    {label:"Read the article",nav:"blog",scroll:"article-commonthread-concept-website"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   CHIPS_HOME);});
 add(scoreOf(text,["stridewell","stride well","physiotherapy website","physio website","physio clinic demo","physiotherapy demo"])+(/stridewell/.test(text)?26:0),14,function(){
  botSay("StrideWell Physiotherapy is Demo #77 — a brand-new sale-ready DEMO physiotherapy website, invented and clearly DEMO-labelled (not a client).\n\nInside: condition finder with red-flag guidance, services with demo prices, demo team roles with no invented credentials or insurers, multi-step booking enquiry, patient guide, reminders, review requests and consented reactivation.\n\nIncome: booked assessments. Retention: follow-up, reminders and reactivation. Starting from $1,500; members save 30%.",
   [{label:"Open the StrideWell DEMO",href:"stridewell-physiotherapy-demo/",solid:true,external:true},{label:"Clinics & Healthcare",nav:"clinics"},{label:"Read the article",nav:"blog",scroll:"article-stridewell-physiotherapy-demo-website"},{label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],CHIPS_HOME);});
 add(scoreOf(text,["fix & flourish","fix and flourish","flourish","trades website","home services website","handyman website"])+(/flourish/.test(text)?26:0),14,function(){
  botSay("Fix & Flourish Home Services is Demo #76 — a brand-new sale-ready DEMO trades website, invented and clearly DEMO-labelled (not a client).\n\nInside: searchable services with sample prices, area checker, indicative calculator, four-step quote flow, maintenance plans, Day 0/1/3/7 follow-up, missed-call text-back, review requests and seasonal reactivation.\n\nIncome: structured quote requests. Retention: maintenance plans and seasonal reminders. Starting from $1,500; members save 30%.",
   [{label:"Open the Fix & Flourish DEMO",href:"fix-and-flourish-home-services-demo/",solid:true,external:true},{label:"Local Services",nav:"local-services"},{label:"Read the article",nav:"blog",scroll:"article-fix-and-flourish-home-services-demo-website"},{label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],CHIPS_HOME);});
 add(scoreOf(text,["coolcomfort","maintenance plan","maintenance plans","service plan","tune-up plan","tune up plan","plan renewal","maintenance membership","hvac","heating and cooling","air conditioning","furnace","ac repair","emergency hvac"]),14,function(){
  botSay("CoolComfort is Demo #75 — a sale-ready DEMO HVAC & home-services website, invented and clearly DEMO-labelled (not a client).\n\nMaintenance plans are the retention engine inside it: Essential $19/mo, Comfort Plus $59/mo and Total Care $89/mo (demo pricing), with a monthly/annual toggle — annual gives 2 months free in the demo — plus seasonal tune-up reminders, renewal prompts and lapsed-member win-back. Emergency booking and instant estimates win the first job; plans keep the homeowner returning season after season.\n\nStarting from $1,500 to build a system like this for your business; members save 30%. Want the free audit version for your company?",
   [{label:"Open the CoolComfort HVAC DEMO",href:"coolcomfort-hvac-demo/",solid:true,external:true},
    {label:"HVAC & Home Services door",nav:"hvac-home-services"},
    {label:"Read the article",nav:"blog",scroll:"article-coolcomfort-hvac-demo-website"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   CHIPS_HOME);});
 add(scoreOf(text,["northstar","home services","handyman","home repairs","repairs","plumbing","plumber","electrician","carpentry","odd jobs","local service","boiler","roofing","roofer","trades","quote follow-up"]),11,function(){
  botSay("Northstar Home Services is a concept website — a fictional, self-initiated YGMN STEALTH concept (not client work) for an imagined home-repairs business: everyday repairs, clearly scoped.\n\nInside: six scoped services (plumbing, electrical, carpentry & doors, painting & patching, seasonal maintenance, odd jobs), a four-step process, sample pricing guidance, seasonal maintenance plans and a working demo inquiry builder. Values: Scope before tools, Respect the home, Plain language.\n\nIncome angle: clear scope + price anchors turn hesitant enquiries into booked, bundled visits. Retention: maintenance plans bring past customers back each season. Run a trades or local service business?",
   [{label:"Open the live Northstar concept",href:"northstar-home-services-concept/",solid:true,external:true},
    {label:"See it in Portfolio / Work",nav:"work",scroll:"northstar-home-services-concept"},
    {label:"Read the article",nav:"blog",scroll:"article-northstar-home-services-concept-website"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   CHIPS_HOME);});
 add(scoreOf(text,["upgrade finder","next upgrade","what should i improve","what to improve","improve next","upgrade quiz","upgrade roadmap","next year","roadmap"]),10,function(){answerUpgradeFinder();});
 add(scoreOf(text,["not sure where to start","path chooser","i have an idea","just exploring","exploring","where do i start","where to start","maximize my revenue","maximise my revenue","health score","money leaks"]),10,function(){
  botSay("Start with the Path Chooser — two calm paths, about two minutes:\n\n• I have an idea — tell us what you want to build or improve and see matching services, Demo Projects and starting prices instantly. Paid work starts from $250; members save 30%.\n• I'm just exploring — get a Free Revenue Audit: your Revenue Health Score, your top money leaks ranked, and the Revenue Calculator showing what you could recover.\n\nFree here means insight only — audits, scores and calculators. The building is paid work, done properly. No pressure either way.",
   [{label:"Open the Path Chooser →",nav:"path-chooser",solid:true},
    {label:"I have an idea",nav:"path-chooser",scroll:"pcIdea"},
    {label:"Free Revenue Audit",nav:"path-chooser",scroll:"pcExplore"}],
   CHIPS_HOME);});

 add(scoreOf(text,["sample audit","example audit","audit example","audit report","sample report","what does the audit look like","see an audit"]),9,function(){
  botSay("Yes — there's a complete sample Free Revenue Audit on the site, clearly labelled as a sample for a fictional physiotherapy clinic.\n\nSame structure as a real one: AUDIT findings with leaks ranked by impact, then the value framing — how each fix generates more income and retains more customers — plus a recommended first fix. You can download a printable copy.\n\nYour real audit is personal to your business and free.",
   [{label:"Read the sample audit",nav:"sample-audit",solid:true},{label:"Get Your Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["onboarding","what happens after","after i say yes","after yes","next steps as a client","client checklist","what do you need from me","how do we start working"]),9,function(){
  botSay("The Client Onboarding Pack shows exactly what happens after yes:\n\n• Day 0 — scope, exact price, timeline and payment milestones confirmed in writing\n• Days 1–2 — welcome message plus a checklist: access, assets, brand, goals (downloadable)\n• Week 1 — build begins, highest-impact piece first, updates on WhatsApp/email\n• Review — one consolidated feedback round; in-scope revisions included\n• Launch — tested, tracked, handed over; you own everything\n\nPayment is staged (deposit, review milestone, balance at launch) by bank transfer, crypto, or card via secure invoice — never card details on this site.",
   [{label:"Open onboarding pack",nav:"onboarding",solid:true},{label:"Client Hub",nav:"client-hub"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["sample proposal","example proposal","proposal example","see a proposal","what does a proposal"]),9,function(){
  botSay("There's a labelled sample proposal on the site — same fictional clinic as the sample audit.\n\nIt shows the problem from the audit, the recommended Growth system, and Starter (from $250) / Growth (from $1,500) / Scale ($3,000–$5,000) options with what's included, a sample timeline, payment milestones, and what's not included. Members save 30%.\n\nYour real proposal follows your free audit, with scope and exact price in writing.",
   [{label:"Read sample proposal",nav:"sample-proposal",solid:true},{label:"Sample audit",nav:"sample-audit"},{label:"Pricing",nav:"pricing"}],
   ["Free Revenue Audit","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["leave a testimonial","share a testimonial","write a testimonial","give a testimonial","testimonial form","share my experience","leave feedback"]),9,function(){
  botSay("Thank you — past clients can share a testimonial on the Share a Testimonial page.\n\nHonest moderation: Iyanu reviews every submission before anything is published, nothing appears automatically, shortening only happens with your permission, and you can withdraw at any time. The real Apoclu testimonial on that page shows the format.",
   [{label:"Share a testimonial",nav:"share-testimonial",solid:true},{label:"Results & Proof",nav:"results"}],
   CHIPS_HOME);});


 add(scoreOf(text,["scorecard","bring-customers-back score","score my business","free score"]),9,function(){
  botSay("The Bring-Customers-Back Scorecard is free and takes about 3 minutes: 12 honest questions on capture, follow-up, reminders, reviews and win-back, scored out of 24 — with your weakest leaks named, one calm next step, and a downloadable/printable report of your answers. No fake revenue promise.",
   [{label:"Take the free Scorecard",nav:"digital-products",scroll:"scorecard",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["reactivation toolkit","toolkit","industry kit","cohort","bring customers back course","your course","digital products","buy your product"]),9,function(){
  botSay("Our digital products ladder, priced honestly:\n\n• Free Bring-Customers-Back Scorecard — live now, with downloadable report\n• Reactivation Toolkit — $47 founding: full contents, sample chapter, workbook sample and 12 messages (3 in full); order by WhatsApp/email, manual delivery after payment\n• Industry Kits — $67–$97 founding: Clinics, Salons, Restaurants, E-commerce, Coaches, each with a template preview\n• Bring Customers Back cohort — $197 founding / $297: 6 modules, downloadable curriculum, sample lesson and founding application live\n• Community — free Welcome Circle, or $150/mo with 30% off projects\n• Done-for-you — free audit first, projects from $250\n\nFounding means: join the interest list free, lock the founding price, pay only when the product exists. No invented sales, no fake testimonials.",
   [{label:"Toolkit page + sample chapter",nav:"reactivation-toolkit",solid:true},{label:"Cohort curriculum",nav:"bring-customers-back-cohort"},{label:"Industry Kits",nav:"industry-kits"},{label:"Take the free Scorecard",nav:"digital-products",scroll:"scorecard"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["values","simplicity","stupidity","welcome home","new world","trust you","why should i trust"]),9,function(){
  botSay("\u201cDon't Take My Simplicity For Stupidity.\u201d Iyanu keeps things simple because the hard thinking is done first — simple is what remains after the noise is removed.\n\nOur Values Charter: honesty over hype, clear prices, we answer everything, your customers first, no pressure, privacy respected, calm growth. Demos labelled DEMO, estimates labelled estimate, prices in writing.",
   [{label:"Trust Center",nav:"trust-center",solid:true},{label:"Read the Founder Letter",nav:"founder-letter"},{label:"Values Charter",nav:"welcome-home",scroll:"values-charter"}],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["welcome circle","free community","join free"]),9,function(){
  botSay("One community, two doors. The Welcome Circle is the free door: join on the Community page, choose your industry pod, and get the Saturday calm growth letter, Friday wins and the free Scorecard. The paid door — Revenue System Community, $150/month, $600/6 months, $1,000/year — adds 30% off all projects, Tuesday build-alongs, Wednesday pods and Thursday office hours with Iyanu. The full weekly rhythm is on the community calendar.",
   [{label:"Join the Welcome Circle",nav:"community",scroll:"welcome-circle",solid:true},{label:"Community calendar",nav:"community",scroll:"community-calendar"},{label:"Take the free Scorecard",nav:"digital-products",scroll:"scorecard"}],
   ["Membership — 30% off","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["refund","guarantee","money back"]),9,function(){
  botSay("Straight answer: we guarantee honesty, not income — labelled demos, labelled estimates, prices in writing, and exactly what a product contains stated before you buy. Each digital product's exact refund policy is confirmed in writing in your order confirmation before you pay. Founding interest lists and cohort applications take no payment, so there is nothing to refund and no obligation. The Trust Center gathers guarantees, refunds, privacy, AI disclosure and values in one place.",
   [{label:"Trust Center",nav:"trust-center",scroll:"trust-refunds",solid:true},{label:"Ask Anything",nav:"ask-anything"},whatsappAction("Ask Iyanu on WhatsApp")],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["not technical","not tech","i'm not technical","too complicated","where are you based","where is iyanu","nigeria","how long until","how long does it take","who is this not for","not for me"]),8,function(){
  botSay("Calm answers:\n\n• Not technical? Perfect — products are copy-paste templates, and done-for-you exists for everything else.\n• Where based? Akure, Nigeria, serving clients online worldwide, WhatsApp-first, one voice.\n• How long? No fake guarantees: systems first (capture, follow-up, win-back), then measure honestly.\n• Who is it NOT for? Anyone wanting fake proof, spam blasts or overnight riches.",
   [{label:"Ask Anything",nav:"ask-anything",solid:true},{label:"Welcome Home",nav:"welcome-home"},whatsappAction()],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["are you human","are you a bot","are you real","real person","who are you","your name","are you ai","are you an ai","are you a robot","are you iyanu","real iyanu","automated assistant"]),9,function(){
  botSay("Honest answer: I'm an automated AI assistant, not Iyanu, and I won't pretend to be him. I answer from the site's own information; Iyanu replies personally and confirms prices in writing. What can I help with — pricing, services, or the free audit?",
   [whatsappAction(),{label:"Email Iyanu",href:"mailto:"+EMAIL},
    {label:"Trust Center — AI disclosure",nav:"trust-center"}],CHIPS_HOME);});
 add(scoreOf(text,["talk to iyanu","talk to a human","human","speak to someone","call me","phone number","whatsapp","contact","email address","reach you","get in touch"]),8,answerHuman);
 add(scoreOf(text,["book a call","book a meeting","schedule a call","schedule a meeting","call with iyanu","talk on a call","phone call"]),9,answerBooking);
 add(scoreOf(text,["quiz","leak audit quiz","revenue leak","score my","self audit","self-audit","diagnose"]),8,answerQuiz);
 add(scoreOf(text,["find my services","what do i need","what services","recommend","which service","where should i start","help me choose"]),8,startFinder);
 add(scoreOf(text,["start my audit","claim my audit","book an audit","get started","sign up","join now","i want to start","start now"]),8,function(){
  startLeadCapture(/member|community|join/.test(text)?"Community Membership":"Free Revenue Audit");});
 add(scoreOf(text,["pay","payment","bank transfer","crypto","credit card","debit card","card details","invoice","how do i pay","pay you"]),8,function(){
  botSay("Payment is simple and safe. Once scope and price are agreed in writing (projects run $250–$5,000), you choose:\n\n• Nigerian bank transfer — straight to Iyanu's Nigerian account; details sent to you directly\n• Crypto — wallet and amount confirmed with you first\n• Debit/credit card — via a secure invoice/payment link Iyanu sends after agreement\n\nNever enter card details on this website, and never send them by email or WhatsApp. Membership ($150 / $600 / $1,000) is arranged the same way.",
   [whatsappAction("Arrange payment on WhatsApp"),{label:"See pricing",nav:"pricing"},{label:"Email Iyanu",href:"mailto:"+EMAIL}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["contra","hire you","hire me","hire iyanu","freelance platform","your profile"]),9,function(){
  botSay("You can hire Iyanu through Contra if you prefer platform protection:\n\ncontra.com/iyanu_standard_teck_hom_55jlld3v\n\nOr work with him directly — WhatsApp +234 704 054 2213, or primary business email "+EMAIL+" — starting with the free revenue audit. Projects run $250–$5,000 depending on scope, and community members save 30%.",
   [{label:"Hire me on Contra",href:SITE_CONFIG.contraLink,external:true,solid:true},
    whatsappAction(),{label:"Email Iyanu",href:"mailto:"+EMAIL}],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["tiktok","youtube channels","your channels","social media links","socials","follow you","instagram","channel links","facebook","twitter","your x","x account"]),8,function(){
  botSay("Follow the live work:\n\n• X — @revenuesystemss (x.com/revenuesystemss)\n• Facebook — facebook.com/davideiyanuadebowale\n• TikTok — @revenuesystemsss\n• YouTube — Quiet Systems Explains, Uncaged Mind Films, CineCombat Channel, Science In Cross Section, Reel Revealed Shorts, AI Shortcut Lab, The Performance Labs HQ\n• Hire me on Contra — contra.com/iyanu_standard_teck_hom_55jlld3v\n\nAll linked from the Contact and Portfolio pages. Want a channel or content system like these for your business?",
   [{label:"X @revenuesystemss",href:SITE_CONFIG.xLink,external:true,solid:true},
    {label:"Facebook",href:SITE_CONFIG.facebookLink,external:true},
    {label:"TikTok @revenuesystemsss",href:"https://www.tiktok.com/@revenuesystemsss",external:true},
    {label:"Hire me on Contra",href:SITE_CONFIG.contraLink,external:true},
    {label:"View portfolio",nav:"work"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["membership","member","community","30%","30 percent","150","600","1000","1,000","discount"]),7,answerMembership);
 add(scoreOf(text,["calculator","revenue calculator","how much could i recover","recover","past customers worth","estimate"]),7,answerCalculator);
 add(scoreOf(text,["bring customers back","bring back","reactivate","reactivation","lapsed","old customers","past customers","win back","win-back","retention","loyalty","never return","buy once","repeat customers","keep customers"]),6,answerBringBack);
 add(scoreOf(text,["free audit","revenue audit","audit"]),6,function(){
  botSay("The audit is free insight only — not a free website, mockup or redesign. Iyanu reviews your website, visibility, conversion and retention and ranks the fixes in plain language, including the money in your past customer list. Start it here, or use the full form:",
   auditActions(),["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["price","pricing","cost","how much","package","packages","starter","growth package","scale package","quote","charges","fee","fees","rates"])+(/\b(how much|price|pricing|cost|costs)\b/.test(text)?7:0),9,answerPricing);
 add(scoreOf(text,["visual travel grid","travel grid","travel website","travel brand","tour website","hospitality website","destination","ui/ux","ui ux","motion design","figma","jitter"]),6,function(){
  botSay("The Visual Travel Grid is my UI/UX & motion concept for travel brands: 16 atmospheric destination cards like \u201cA Walk Between Old Trees\u201d and \u201cSnow Trails and Cabin Fire,\u201d designed in Figma with animations crafted in Jitter. A progressive blur keeps the focus card sharp while neighbours gently blur, so browsing feels like discovery, not a spreadsheet.\n\nFor a travel, tour or hospitality business that means more enquiries from people who can already feel the trip, and seasonal/mood collections that bring past travellers back for the next one. It's labelled a concept project in the Portfolio — watch the 6-second video there.",
   [{label:"View Visual Travel Grid",nav:"work",scroll:"visual-travel-grid",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["meeting api","landing page hero","hero design","saas website","api website","software website","b2b website","talk to a human","integration icons","web design example"]),6,function(){
  botSay("The Meeting API Hero is my interactive landing page design exploration for a meeting API product — transcripts, recordings and metadata from every meeting platform. Google Meet, Zoom, Teams and Slack icons connect by animated lines into one API, each icon lifts and glows on hover, and the \\u201cTalk to a Human\\u201d button morphs into \\u201cHi, Let's Chat.\\u201d Dual CTAs throughout: Starting for Free for self-serve users, Talk to a Human for buyers who want guidance.\\n\\nFor a SaaS, API or B2B software brand that means more of the right visitors becoming trials and sales conversations — and customers who feel supported from the first click stay and renew. It's labelled a design exploration in the Portfolio — watch the 27-second walkthrough there.",
   [{label:"View Meeting API Hero",nav:"work",scroll:"meeting-api-hero",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["apoclu","fitness coach","fitness coaching","personal trainer","coaching platform","fitness website","gym website","wellness brand","coaching packages","sell coaching","online coaching","fitness business","trainer website"]),6,function(){
  botSay("Apoclu is my premium fitness coaching platform — a complete brand and web platform combining personalized coaching with e-commerce.\n\n• 3 / 6 / 12-month program tiers with exact tiers — Peak Performance $3,600 / 12 months, Strength & Endurance $2,400 / 6 months, 90-Day Reset $1,500 / 3 months — plus a scrollable full-page view and the client's own testimonial\n• E-commerce for coaching packages and merchandise\n• Client testimonial showcase built for high-ticket trust\n• Interactive Blueprint service breakdown — Fitness Coaching, Lifestyle Assessments, Nutrition Consulting, Accountability, Supplement Recommendations\n• Dark, premium luxury-lifestyle visual strategy with orange Become a Member CTAs\n\nFor a coach, trainer or wellness brand that means visitors becoming high-ticket buyers instead of one-off sessions — and long-term programs that keep clients committed and renewing. Business impact: successfully launched to attract high-value clients through premium positioning, supporting both coaching sales and merchandise revenue, with client testimonials from Hashimoto's recovery to busy professional lifestyle optimization.\n\nWhat the Apoclu client said: \u201cAmazing, absolutely took anything we requested and made it possible. We had no idea what we were doing at first but they had patience and worked with us until we understood everything and felt confident with the product they delivered.\u201d\n\nWatch the hero reveal, Blueprint walkthrough and full-page scroll in the Portfolio.",
   [{label:"View Apoclu",nav:"work",scroll:"apoclu-fitness-coaching",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["crypto scratchers","scratchers","scratch card","scratch-card","web3","crypto","blockchain","dao","token","nft","gaming platform","prize game","prize platform","loyalty game","game website","rng","ticko"]),6,function(){
  botSay("Crypto Scratchers is my live Web3 scratch-card platform, governed by TICKO — a mission-driven decentralized organization — built to solve the oldest problem in prize games: trust.\n\n• Transparent draws — winning numbers and user tickets from a secure random number generator, with RNG hashes publicly published for verification\n• Secure by scrutiny — code mechanics publicly accessible for anyone to review\n• Immutable tickets — every ticket stored and verified unique, no two identical\n• Single-claim prizes — prize distribution cross-referenced so each prize is claimed only once\n\nThat turns \u201ctrust us\u201d into \u201cverify it yourself\u201d: sceptical visitors become players and community members, supporting ticket sales and token/community growth, and transparent draws keep players returning for the next round instead of churning after one loss. Perfect for Web3, gaming, prize, loyalty and community brands. Open it live from the Portfolio — scratch the three verification tickets there, too.",
   [{label:"View Crypto Scratchers",nav:"work",scroll:"crypto-scratchers",solid:true},{label:"View Live",href:"https://crypto-scratchers.vercel.app/",external:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["nexproto","product development","agency website","website for my agency","design agency","engineering firm","engineering website","manufacturing website","prototype","prototyping","industrial design","product studio","idea to market","hardware startup","inventor","b2b service","start your project"]),6,function(){
  botSay("Nexproto is my product development agency website — a full-service agency that helps innovators turn ideas into market-ready products, with a clean, futuristic, trustworthy site capturing the end-to-end approach from concept to distribution.\n\n• One-line hero promise — \u201cFrom Idea to Market - We Build, Scale, and Launch Your Product\u201d\n• Reassurance for both stages — starting with a sketch or ready to manufacture, simple, transparent, built for growth\n• Pill navigation with a persistent lime-green Start Your Project button, plus Learn How It Works for researchers\n• Rotating glossy green 3D spiral hero visual — prototyping and engineering craft without stock photography\n• Designed in Figma around the Idea \u2192 Design \u2192 Prototype \u2192 Launch flow, with gradients, minimal 3D shapes and smooth animations\n• Full page inside: From Idea to Launch 4 steps, Solutions for Every Stage (Design & CAD Modeling, Prototyping & Manufacturing, Branding & Marketing, Distribution & Fulfillment), community stories, FAQ (timelines, MOQs, IP protection, shipping) and a Let's Build Your Product Together CTA\n\nThe objective was to communicate Nexproto's expertise with a sleek, tech-driven aesthetic — establishing trust, highlighting proven results and simplifying complex processes. Before the redesign they lacked a unified digital identity reflecting their full capabilities; the new layout gives a clear narrative, better navigation and reinforced authority. (The $12M+ / 250+ products / 40+ clients stats and community story in the design are Nexproto's own site content I designed the presentation for — not my results.)\n\nFor a product studio, engineering firm, agency or B2B service brand that means founder traffic becoming project enquiries instead of brochure readers — and build \u2192 scale \u2192 launch positioning that frames one project as a long-term partnership, so clients return for the next product and scale-up. See the monitor mockup, 9-second hero walkthrough and scrollable full-page view in the Portfolio.",
   [{label:"View Nexproto",nav:"work",scroll:"nexproto-product-development-agency",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["peakflow","healthcare","health care","telehealth","telemedicine","pharmacy","prescription","physician network","prescriber","hipaa","healthcare saas","healthcare brand","healthcare website","clinic website","d2c healthcare","direct to consumer healthcare","health tech","healthtech","medical website","pfdigitalconsulting"]),6,function(){
  botSay("Peakflow Digital is my complete healthcare SaaS landing page — a U.S.-based SaaS platform built to help healthcare entrepreneurs start and scale their direct-to-consumer brands, live at pfdigitalconsulting.com.\n\n• Hero — \u201cStart or Scale Your Direct to Customer Healthcare Brand in the U.S\u201d with blue italic serif accents, trusted physician network / quick prescription generation / integrated all-in-one platform, one Get Started path, and clinician, pharmacist and delivery photo cards\n• Who Are We — Build and Grow Your Healthcare Brand, Software Tailored for Healthcare eCommerce, Connect with Trusted Prescribers\n• The ecosystem in 3 steps — Step 1 Customer Intake & Prescription Validation (secure intake, physician review, HIPAA-compliant channels), Step 2 Pharmacy Fulfillment & Coordination, Step 3 Packaging, Shipping & Tracking with real-time order status\n• Services — Storefront (website, questionnaire, payment gateway, ID verification, HIPAA-compliant chat), Prescriber Services, Prescription Services (transparent pricing, compounded pharmacy), Consultation (LegitScript, branding/SEO, pricing validation)\n• Why Choose Us — Easy to Launch, Extensive Network, Easy to Integrate, Easy to Scale, Partner Support — plus FAQs and a contact form\n\nHealthcare founders fear compliance, prescriber access and fulfillment complexity; the page turns that maze into a visible 3-step ecosystem with human faces and compliance reassurance. That converts founders into platform clients with multiple revenue lines per brand — and end-to-end operations (intake \u2192 prescription \u2192 fulfillment \u2192 tracking) embed the platform into daily business, so brands stay and scale instead of churning. Perfect for healthcare, telehealth, pharmacy, clinic and SaaS brands. See the laptop mockup and 21-second scroll-through in the Portfolio, or open it live.",
   [{label:"View Peakflow Digital",nav:"work",scroll:"peakflow-digital-healthcare-saas",solid:true},{label:"View Live",href:"https://pfdigitalconsulting.com/",external:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["monokai","premium camera","camera landing","camera website","product landing page","landing page for my product","premium product","dtc","direct to consumer product","sell my product","product page design","ecommerce landing","e-commerce landing","hardware brand","watch brand","audio brand","timeless experience","buy now page","high-ticket product","luxury product"]),6,function(){
  botSay("Monokai is my premium camera landing page design — a product landing page for a vintage-inspired all-metal camera, built like the product itself: tactile, timeless, and impossible to ignore.\n\n• Giant condensed serif headline \u2014 \u201cTIMELESS EXPERIENCE\u201d filling the hero, with the camera animating in and rotating over the typography; it doesn't sit beside the headline, it breaks through it\n• Dark leather texture background echoing the camera body's own material\n• Story-first positioning \u2014 \u201cWhy Monokai is different? Built for those who don't just take photos \u2014 they tell stories through silence, capturing emotion where words fall short\u201d\n• Craft proof card \u2014 all-metal body, engineered to endure years of use, with a finish that ages as beautifully as your work\n• Dual conversion paths \u2014 BUY NOW for ready buyers, EXPLORE SPECS for researchers\n• Scope: emotional storytelling, premium brand positioning, visual hierarchy for craftsmanship, typography-driven design, conversion strategy for high-value product sales, responsive across devices\n• Design challenges solved: differentiating in a crowded camera market (emotional storytelling over specs), building desire for premium pricing (craftsmanship, durability, unique experience), and balancing product focus with brand story without overshadowing the camera\n• Key features: TIMELESS EXPERIENCE hero, product photography showcasing build quality, emotional copy, durability/craftsmanship value propositions, strategic CTA placement, brand differentiation through unique positioning\n• Visual strategy: dark, sophisticated, premium and artistic — typography and product placement communicating quality and exclusivity\n• Tools used: Figma, product photography integration, typography hierarchy, conversion optimization, brand storytelling\n• Business impact: positions Monokai for photographers who prioritize artistic expression and long-term craftsmanship over mass-market features\n• Target audience: serious photographers, creative professionals and photography enthusiasts who value emotional connection to their tools\n\nThis project demonstrates my ability to design for premium consumer products, creating desire-driven experiences that justify high-value purchases through strategic brand positioning. Premium products are bought on feeling first and specs second: one unforgettable hero, one emotional promise and one craft proof justify a premium price before a single specification is read \u2014 supporting direct Buy Now conversion instead of discount-led selling, and turning buyers into collectors and advocates who return for lenses, accessories and the next body. Perfect for premium product, camera, watch, audio and DTC hardware brands. It's labelled landing page design in the Portfolio \u2014 watch the 3-second hero reveal there.",
   [{label:"View Monokai",nav:"work",scroll:"monokai-premium-camera-landing",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["fung & rui","fung and rui","fung-rui","fung rui","logistics website","logistics","sourcing","inspection","factory audit","factory audits","supplier","suppliers","importer","importers","international trade","b2b trade","trade website","quality control","shipment","container port","hong kong","request a quote","sourcing website","inspection website"]),6,function(){
  botSay("Fung & Rui is my B2B logistics & trade website for Fung & Rui Hong Kong Limited — global inspection and sourcing experts, live at fung-rui.hk.\n\n• One-line authority headline — \u201cGlobal Inspection & Sourcing Experts\u201d with orange gradient emphasis\n• End-to-end promise — from design to delivery: reliable suppliers, product quality and streamlined international logistics\n• Dual CTAs — Request a Quote for ready buyers, Explore Services for researchers, quote button persistent in the nav\n• Animated hero reveal — headline, copy, CTAs and container-port photography building in panels, in a dark warm-brown/orange treatment\n• Service depth — sourcing hardware, tools, components and industrial products (hand tools, power tools, sanitaryware, electricals, fittings) through supplier partnerships in China and across Asia; factory audits; pre-production, in-line and final random inspections plus QA; end-to-end product development from concept to manufacturing; consultation-led enquiry with a Hong Kong Central presence\n\nImporters fear bad factories, failed inspections and logistics chaos. Leading with expertise, showing the port and putting Request a Quote everywhere turns that anxiety into a qualified B2B enquiry — and design-to-delivery, audit-to-shipment framing makes the firm an ongoing trade partner for repeat orders, not a one-off inspection vendor. Perfect for logistics, sourcing, inspection, manufacturing and B2B trade brands. Watch the 6-second hero reveal in the Portfolio, or open it live.",
   [{label:"View Fung & Rui",nav:"work",scroll:"fung-rui-global-inspection-sourcing",solid:true},{label:"View Live",href:"https://www.fung-rui.hk/",external:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["remote workflow","workflow assessment","operations assessment","automation assessment","workflow","operations","operating system","wasted hours","rework","remote team","remote teams","messy handoffs","handoffs","manual follow-ups","manual follow ups","output quality","cleaner operations","operations consulting","workflow mapping","bottlenecks","approval paths","team processes","business processes","sop","sops","standard operating"]),6,function(){
  botSay("The Remote Workflow & Operations Assessment is my fixed-scope offer for remote teams whose operations have grown messy \u2014 reduce wasted hours, cut rework, improve output quality.\n\nWhat's included:\n\u2022 Workflow mapping \u2014 how work actually flows today: handoffs, approvals, tools and bottlenecks\n\u2022 Waste and rework audit \u2014 where hours leak and where quality drops\n\u2022 Operating system redesign \u2014 clear owners, checklists, templates and approval paths\n\u2022 Automation opportunities \u2014 the repetitive steps software and AI assistants should handle\n\u2022 Fixed-scope delivery \u2014 a defined assessment with a defined output, no open-ended consulting bill\n\nOwners don't buy consulting, they buy back hours. Recovered hours and less rework drop straight to margin, cleaner output supports premium pricing, and a documented operating system keeps quality consistent as the team grows \u2014 so clients and staff stay instead of burning out or churning. Perfect for remote teams, agencies, clinics and service businesses drowning in manual follow-ups and messy handoffs. See the full piece in the Portfolio, or message Iyanu on WhatsApp to talk about your team.",
   [{label:"View the assessment",nav:"work",scroll:"remote-workflow-operations-assessment",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["agenticflow","agentflow","3d website","3d animated","spline","ai agents","ai agent","agents marketplace","deploy agent","workflow templates","3d robot","animated robot","angular","tailwind"]),7,function(){
  botSay("AgenticFlow is my 3D animated AI-agents website showcase \u2014 in the Portfolio under \u201cStyles I Can Build / What I Can Do For You,\u201d labelled a capability showcase: the kind of site I can build for you.\n\n\u2022 Spline 3D hero \u2014 a glossy humanoid robot rising through giant \u201cAutonomous Intelligence at Your Service\u201d typography, moving as you scroll\n\u2022 Agents marketplace \u2014 Appointment Booking and AI Blogging agents with capabilities, operational status and Deploy Agent CTAs, plus Request Custom Build\n\u2022 Workflow template library \u2014 Lead Qualification, Content Publishing, Customer Onboarding, Data Processing, Support Ticketing, each with numbered steps and Activate Workflow\n\u2022 Trust section \u2014 Smart Automation, Instant Deployment, Enterprise Security (SOC2), Real-time Analytics\n\u2022 SaaS pricing architecture \u2014 $0 Starter, $29 Professional highlighted Most Popular, $99 Enterprise (the design's own pricing content)\n\u2022 Built with Spline, Angular and Tailwind CSS in a dark futuristic design system\n\nAI services are abstract; a living 3D character makes autonomy feel real, while deployable agents and ready workflows turn curiosity into trials. Free-trial + tiered pricing + deployable agents convert visitors into subscribers, custom-build requests capture enterprise deals, and workflow templates embed into daily operations so customers expand agents instead of cancelling. Perfect for AI, SaaS, automation and tech brands that need to look like the future they sell. Watch the 40-second walkthrough in the Portfolio.",
   [{label:"Watch the walkthrough",nav:"work",scroll:"agenticflow-3d-animated-website",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["cartoon","cartoons","puzzle","puzzles","crossword","caption contest","editorial","magazine","new yorker","daily puzzle","publisher","publishing","newsletter ritual","streak"]),6,function(){
  botSay("That's a style I can build for you — it's in the Portfolio under \u201cStyles I Can Build / Inspiration,\u201d clearly labelled as inspiration, not my work and with no affiliation to the reference publication.\n\nThe version I build is in your brand's voice: a daily cartoon gallery with clean editorial typography, caption contests with shareable cards, daily crosswords and word games with streaks, archive browsing by date/artist/theme, a morning email digest, and a membership gate for unlimited archive and premium puzzles.\n\nWhy it matters commercially: habit beats advertising. A two-minute daily ritual brings readers back on their own — supporting subscriptions, sponsored puzzles and email-list growth, with retention built into the routine. Perfect for publishers, media brands, newsletters and communities.",
   [{label:"View the style",nav:"work",scroll:"editorial-cartoons-puzzles",solid:true},{label:"View style reference",href:"https://www.newyorker.com/cartoons-and-puzzles-2022",external:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["demo ad","demo ads","commercial ad","commercial ads","video ad","video ads","converting ad","converting ads","ai ad","ai ads","clinic ad","salon ad","plumbing ad","coffee maker ad","coaching app ad","revivephysio","glowchair","rapidfix","aerobrew","peakform","faceless example","example video","watch a video","watch the ads"]),8,function(){
  botSay("Ten labelled DEMO videos play in full in the Video Library — nine DEMO ads for fictional brands plus one AI entertainment concept, no sales results claimed, each built hook \u2192 problem \u2192 desire \u2192 proof \u2192 one CTA:\n\n\u2022 RevivePhysio clinic booking (21s) \u2014 \u201cEmpty slots don't pay the rent.\u201d\n\u2022 GlowChair Salon reminders (21s) \u2014 \u201cThat empty chair is costing you money.\u201d\n\u2022 RapidFix Plumbing instant quotes (22s) \u2014 \u201cA burst pipe won't wait. Neither should your quote.\u201d\n\u2022 AeroBrew smart coffee maker (23s) \u2014 \u201cYour morning deserves better than bitter coffee.\u201d\n\u2022 PeakForm Coaching app (22s) \u2014 \u201cStrong clients still quit without a system.\u201d\n\u2022 Plus Lumea Glow Serum faceless UGC, PulseWave Pro headphones, Velours Noir unboxing and Saffron & Smoke restaurant.\n\nEvery ad sells both ways: new income in from strangers who stop and watch, and past customers reminded why they chose you. Want ads like these for your business?",
   [{label:"Watch the 10 DEMO videos",nav:"videos",scroll:"video-ads-demos",solid:true},{label:"Talk to Iyanu",nav:"contact"}],
   ["Faceless AI videos","Pricing & packages","Free revenue audit"]);});
 add(scoreOf(text,["mobile app","ios app","android app","build an app","app development","need an app","my app"]),7,function(){
  botSay("I build iOS and Android apps end to end — UX/UI in Figma, architecture, mobile and backend. Proof: CarKit, my complete automotive app with 6,000+ downloads and 160+ new users a week (digital garage, service reminders, nearby discovery), plus the MedX staff mobile app inside a live clinic platform.\n\nThe apps that earn are built around retention: reminders before the need arises, records customers can't leave behind, and discovery at the moment of need. Apps are scoped individually inside the $250–$5,000 project range — and the free App Revenue Audit tells you honestly if an app, a website or automation should come first.",
   [{label:"Mobile App Development",nav:"mobile-apps",solid:true},{label:"See CarKit",nav:"work",scroll:"carkit-automotive-app"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["saas mvp","build my saas","mvp development","build an mvp","stripe subscriptions","ai saas","launch my product","saas product"]),7,function(){
  botSay("I build SaaS MVPs that can charge money from day one: user accounts with saved workspaces, Stripe subscriptions, AI integration where it earns its place, and a landing page that sells the trial.\n\nProof: Dashform — my AI SaaS MVP (Gemini + ChatGPT design assets, accounts, Stripe billing); Peakflow Digital, a U.S. healthcare SaaS; AgenticFlow, my 3D AI-agents capability showcase. There's an interactive MVP roadmap checklist on the SaaS MVP Development page — score your product, then claim the free audit for the build order.",
   [{label:"SaaS MVP Development",nav:"saas-mvp",solid:true},{label:"See Dashform",nav:"work",scroll:"dashform-ai-saas"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["garage","automotive services","auto repair","car service business","mechanic","tyre shop","tire shop"]),6,function(){
  botSay("For garages and automotive services, the money is in the reminder: every car you serviced last year is due again, and drivers book with whoever reminds them first. I install service reminders, past-driver reactivation, local discovery and one-tap booking.\n\nProof: CarKit — my automotive app (6,000+ downloads) built on exactly this reminder-and-records pattern. The For Automotive Services page has a free Garage Revenue Audit.",
   [{label:"For Automotive Services",nav:"automotive",solid:true},{label:"See CarKit",nav:"work",scroll:"carkit-automotive-app"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["conference","conferences","events business","event registration","delegates","summit","expo"]),6,function(){
  botSay("For events and conferences: event pages where delegates decide and register in one visit, early-bird reactivation of past delegates, sponsor value pages, and between-editions follow-up so the next launch lands warm.\n\nProof: P World — my complete redesign for an international events and PR company, with full event pages (topic, date, destination, speakers, agenda, registration). The For Events & Conferences page has a free Events Revenue Audit.",
   [{label:"For Events & Conferences",nav:"events",solid:true},{label:"See P World",nav:"work",scroll:"p-world-events-pr-website"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["photographer","photography business","creative portfolio","portfolio website","wedding photographer"]),6,function(){
  botSay("For photographers and creatives: imagery-led portfolio sites where the work decides in seconds and the commission path is one click from any gallery — plus past-client rebooking follow-up.\n\nProof: Marija Andric, my live editorial photography portfolio, and Monokai, the premium story-first camera landing. The For Photographers & Creatives page has a free Portfolio Revenue Audit.",
   [{label:"For Photographers & Creatives",nav:"photography",solid:true},{label:"See Marija Andric",nav:"work",scroll:"marija-andric-photography-portfolio"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["all projects","all 22","all 20","by industry","grouped"]),6,function(){
  botSay("All 32 case-study entries — 30 projects plus editorial and AI video demo entries — are grouped by industry on the Case Studies page — healthcare & clinics (Northgate Private Clinic DEMO, MedX, Peakflow), automotive & apps (Torque & Haul Motors DEMO, CarKit), SaaS/AI/Web3 (Dashform, AgenticFlow, Crypto Scratchers, Meeting API), fitness (Apoclu), events & publishing (P World, Editorial Cartoons), photography & creative (Marija Andric, Monokai, Visual Travel Grid, Luxury Packaging, AI Video Ads DEMO Showcase), B2B & agency (Fung & Rui, Nexproto), and automation & operations (AI Order Automation, Remote Workflow Assessment). Filter by your industry and open the full case study — concepts and inspiration references are labelled honestly.",
   [{label:"Case Studies (32 Entries)",nav:"case-studies",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["carkit","car kit","automotive app","digital garage","car app","service history app"]),7,function(){
  botSay("CarKit is my complete automotive app for iOS and Android — UX/UI in Figma, architecture, mobile and backend.\n\n• Digital garage — service history, components, mileage and costs per car\n• Receipt and warranty photos stored with the car's record\n• Maintenance reminders before service is due\n• Nearby discovery — service centers, shops, fuel and roadside help\n• 6,000+ downloads and 160+ new users every week\n\nIncome: discovery routes drivers to service centers and shops at the moment of need. Retention: years of history and documents live in the app, so drivers never leave. See the phone mockup in the Portfolio.",
   [{label:"See CarKit",nav:"work",scroll:"carkit-automotive-app",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["medx","radiology","clinic platform","clinic system","patient portal","booking system for clinic"]),7,function(){
  botSay("MedX is my complete radiology clinic platform — booking to results in one system.\n\n• 50+ appointments a day, 10+ staff on one platform\n• Patients, appointments, exams, results and billing POS together\n• Online booking and a patient portal for results\n• Tablet consent — signature + fingerprint, saved as PDF\n• Staff mobile app, and a 15-year data migration off the legacy system\n\nIncome: online booking fills the diary and billing POS gets every exam paid the same day. Retention: portal results and preserved history make patients rebook with the clinic that knows them. See the phone mockup in the Portfolio.",
   [{label:"See MedX",nav:"work",scroll:"medx-radiology-clinic-platform",solid:true},{label:"For Clinics page",nav:"clinics"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["dashform","ai design assets","design asset generator"]),7,function(){
  botSay("Dashform is my AI SaaS MVP for design assets — social, ads and print from one prompt.\n\n• Gemini + ChatGPT combined for prompt, copy and creative\n• Multi-format output for social media, advertising and print\n• User accounts with a saved asset library\n• Subscriptions billed through Stripe from day one\n\nIncome: a revenue-ready MVP that could sell plans immediately. Retention: saved libraries turn one-off generations into a returning workspace. See the laptop mockup in the Portfolio.",
   [{label:"See Dashform",nav:"work",scroll:"dashform-ai-saas",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["p world","p-world","events website","conference website","pr website"]),7,function(){
  botSay("P World is my complete website redesign for an international events and PR company.\n\n• UX/UI redesign in Figma with a rebuilt hierarchy and typography system\n• Complete event pages — topic, date, destination, speakers and agenda\n• Registration path on every event page\n\nIncome: delegates decide and register on the same page. Retention: a credible events hub delegates bookmark for the next edition. See the laptop mockup in the Portfolio.",
   [{label:"See P World",nav:"work",scroll:"p-world-events-pr-website",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["marija","andric","photography portfolio","photographer website"]),7,function(){
  botSay("Marija Andric is my live photography portfolio website — marijaandric.com.\n\n• Minimal, editorial, imagery-led design — the photographs carry the page\n• Three collections: Beauty Portraits, Street and Editorials\n• About and Contact paths for commissions, one click from any gallery\n\nIncome: editors and brands decide in seconds, and the contact path is always near. Retention: a memorable presentation clients rebook and recommend. See the laptop mockup in the Portfolio.",
   [{label:"See Marija Andric",nav:"work",scroll:"marija-andric-photography-portfolio",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["portfolio","your work","examples","case study","case studies","proof","results","testimonials","client work","previous work"]),5,function(){
  botSay("The Portfolio is organised like repositories, with real work you can open now:\n\n• Luxury Packaging & Product Branding Collection — six black-and-gold beauty/fragrance concepts (NOCTURNE, OBSIDIAN, VALOIS, KAVANAUGH, OMBRE, SOUVERAIN)\n• AI Order & Customer Communication Automation (n8n) — watch the 35-second video of a full execution: Google Sheets → payment routing → Gmail → AI Agent follow-ups → logged record\n• Visual Travel Grid (UI/UX & Motion Design concept) — 16 emotion-first destination cards, Figma UI + Jitter animation, progressive blur focus; watch the 6-second video\n• Meeting API Hero (Web Design / UI & Motion design exploration) — animated Meet/Zoom/Teams/Slack integration connections, Talk to a Human button morph, dual free-start/human CTAs; watch the 27-second walkthrough\n• Apoclu (Web Design / E-commerce & Coaching Platforms) — premium fitness coaching platform with e-commerce, exact tiers (Peak Performance $3,600 / 12 months, Strength & Endurance $2,400 / 6 months, 90-Day Reset $1,500 / 3 months), Blueprint breakdown, scrollable full-page view and a real client testimonial; watch the hero reveal and Blueprint walkthrough\n• Crypto Scratchers (Web3 / Web App Development) — live scratch-card platform governed by TICKO: transparent secure-RNG draws with publicly published hashes, open code mechanics, immutable unique tickets, single-claim prizes; scratch the verification tickets in the Portfolio or open it live\n• Nexproto (Web Design / Agency Websites) — product development agency website: clean, futuristic, trustworthy, end-to-end from concept to distribution, pill navigation with lime-green Start Your Project CTAs and a rotating green 3D spiral hero; see the monitor mockup, 9-second walkthrough and scrollable full page\n• Peakflow Digital (Healthcare / SaaS Web Design) — complete healthcare SaaS landing page for a U.S. direct-to-consumer platform: physician networks to pharmacy fulfillment, 3-step ecosystem, HIPAA-compliant intake, storefront/prescriber/prescription/consultation services; watch the 21-second scroll-through or open pfdigitalconsulting.com live\n• Monokai (Product Landing Page / E-commerce Design) — premium camera landing page design: dark leather texture, giant TIMELESS EXPERIENCE serif type with the all-metal rangefinder animating over it, story-first copy, all-metal body craft card, BUY NOW / EXPLORE SPECS paths; watch the 3-second hero reveal\n• Fung & Rui (B2B / Logistics & Trade Web Design) — global inspection and sourcing experts website for Fung & Rui Hong Kong Limited: orange gradient authority headline, design-to-delivery promise, persistent Request a Quote CTA, container-port hero reveal, factory audits, pre-production/in-line/final inspections, sourcing across China/Asia; watch the 6-second reveal or open fung-rui.hk live\n• Remote Workflow & Operations Assessment (Business Automation / Operations Consulting) — fixed-scope assessment for remote teams: workflow mapping, waste and rework audit, operating system redesign, automation opportunities; reduce wasted hours, cut rework, improve output quality\n• CarKit (Mobile App / Automotive) — complete iOS/Android automotive app: digital garage, service history, components, mileage and costs, receipt and warranty photos, maintenance reminders, nearby discovery for service centers, shops, fuel and roadside help; 6,000+ downloads, 160+ new users a week\n• MedX (Healthcare / Clinic Platform) — complete radiology clinic platform: 50+ appointments a day, 10+ staff, patients/appointments/exams/results/billing POS, tablet consent signature + fingerprint as PDF, online booking, patient portal, staff mobile, 15-year data migration off the legacy system\n• Dashform (AI SaaS / MVP) — AI design assets for social, ads and print with Gemini + ChatGPT for prompt, copy and creative; accounts, subscriptions and Stripe billing\n• P World (Web Design / Events & PR) — international events and PR website redesign: UX/UI in Figma, hierarchy and typography system, event pages with topic, date, destination, speakers, agenda and registration\n• Marija Andric (Photography Portfolio) — live minimal editorial portfolio at marijaandric.com: Beauty Portraits, Street, Editorials, About and Contact\n• Big Farmer USA (Portfolio Demo) — farm-to-market produce: buyer-access gate, buyers/growers/careers, seasonal catalogue, demo cart, wholesale brief builder; public demo, not a live store: big-farmer-usa-demo/\n• Big Farmer International (Portfolio Demo) — retail + wholesale produce store, market currency preview, quote-first buyer brief; public demo, not a live store: big-farmer-international-demo/\n• Paw & Kin (Portfolio Demo) — responsible puppy matching + pet essentials shop, care journal, inquiry builder; public demo, not a live store: paw-and-kin-demo/\n• 7 automated YouTube channels — Quiet Systems Explains, Uncaged Mind Films, CineCombat Channel, Science In Cross Section, Reel Revealed Shorts, AI Shortcut Lab, The Performance Labs HQ\n• TikTok @revenuesystemsss, X @revenuesystemss and Facebook\n• Hire me on Contra — contra.com/iyanu_standard_teck_hom_55jlld3v\n\nUnder \u201cStyles I Can Build / What I Can Do For You\u201d: AgenticFlow (3D Web Design / AI SaaS capability showcase) \u2014 Spline 3D robot hero, agents marketplace, workflow templates, trust section and SaaS pricing, built with Spline, Angular and Tailwind CSS; watch the 40-second walkthrough. Separately, labelled inspiration (not my work, no affiliation): Editorial Cartoons & Puzzles — a daily cartoon gallery, caption contests, crosswords with streaks, morning digest and membership gate I can build in your brand's voice.\n\n• AI Video Ads — DEMO Showcase (AI Videos) — ten labelled DEMO videos in the Video Library: clinic, salon, plumbing, coffee maker, coaching app, skincare, headphones, perfume, restaurant and an AI warehouse-rave DJ entertainment concept, each hook, voiceover + captions\n\nRemaining email and chatbot cards, plus one faceless-UGC format card, are still clearly-labelled samples. Nothing invented.",
   [{label:"View portfolio",nav:"work",solid:true},{label:"Video library",nav:"videos"}],
   ["Free Revenue Audit","Pricing & packages","All 17 services"]);});
 add(scoreOf(text,["video library","watch videos","see videos","show me videos","videos","video examples"]),5,function(){
  botSay("Start in the Video Library: 10 labelled DEMO videos you can press play on — clinic, salon, plumbing, coffee maker, coaching app, skincare, headphones, perfume, restaurant and an AI warehouse-rave DJ entertainment concept. Iyanu's 7 YouTube channels and TikTok are linked there too. Want videos like these for your business?",
   [{label:"Open Video Library (10 DEMO videos)",nav:"videos",solid:true},
    {label:"AI video service",act:"ask",topic:"Tell me about AI videos"}],
   ["Pricing & packages","Free Revenue Audit","All 17 services"]);});
 add(scoreOf(text,["for fitness coaches","fitness coaches page","fitness audit","coaching platform audit","sell my coaching","premium coaching","renewals","program tiers"]),8,function(){
  botSay("There's a dedicated For Fitness Coaches page: premium positioning, 3 / 6 / 12-month program tiers that sell themselves, testimonial showcase, and e-commerce for packages and merchandise.\n\nProof is Apoclu — a premium Personalized Lifestyle & Fitness Coaching platform (90-Day Reset $1,500/3mo, Strength & Endurance $2,400/6mo, Peak Performance $3,600/12mo) with the client's own testimonial: \u201cAmazing, absolutely took anything we requested and made it possible.\u201d\n\nStart with the Free Fitness Revenue Audit on that page, or ask me anything about it.",
   [{label:"For Fitness Coaches",nav:"fitness",solid:true},{label:"Free Fitness Audit",nav:"fitness",scroll:"fitness-audit"},{label:"View Apoclu",nav:"work",scroll:"apoclu-fitness-coaching"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["for saas","saas brands","ai brands","saas audit","trial conversion","more trials","agent marketplace","agents marketplace","interactive hero","3d hero"]),8,function(){
  botSay("There's a dedicated For SaaS & AI Brands page: 3D and interactive heroes, agent and service marketplaces, dual-track trial conversion (start free + talk to a human), and onboarding and retention follow-up so accounts renew.\n\nProof, honestly labelled: AgenticFlow is a 3D capability showcase of what I can build for you, the Meeting API hero is a design exploration, and Peakflow Digital is a live healthcare SaaS landing page.\n\nStart with the Free SaaS Revenue Audit on that page.",
   [{label:"For SaaS & AI Brands",nav:"saas",solid:true},{label:"Free SaaS Audit",nav:"saas",scroll:"saas-audit"},{label:"Watch AgenticFlow",nav:"work",scroll:"agenticflow-3d-animated-website"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["today's insight","todays insight","today insight","daily insight","revenue intelligence","insight of the day","today's revenue intelligence"])+(/today'?s insight|daily insight|revenue intelligence|insight of the day/.test(text)?60:0),16,function(){
  if(window.__rsEnsureInsights)window.__rsEnsureInsights();
  var ix=window.__rsInsightIndex||[],now=new Date();
  var dayIndex=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
  var e=ix.length?ix[((dayIndex%ix.length)+ix.length)%ix.length]:null;
  botSay(e?("Today's Revenue Intelligence insight is #"+e[0]+" — \u201c"+e[2]+"\u201d ("+e[1]+").\n\nIt rotates daily through all 200 sourced insights, each labelled Forecast, Trend or Opportunity with one action step. Free insight only — open it to read today's in full, search the archive, or get the daily insight by email.")
          :"Revenue Intelligence is Today's Insight plus a searchable archive of all 200 sourced insights, each labelled Forecast, Trend or Opportunity with one action step. Free insight only.",
   [{label:"Read today's insight",nav:"revenue-intelligence",scroll:"riToday",solid:true},
    {label:"Browse all 200 insights",nav:"revenue-intelligence",scroll:"riArchivePanel"}],
   ["Free Revenue Audit","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["blog","articles","insights","read an article","your writing","past customers article","clinic article","clinic system article","booking to results","app retention article","carkit article","saas mvp article","dashform article","faceless article","win-back email article","automations article","membership economics","rss"]),7,function(){
  botSay("Blog / Insights has twenty-two full articles, free to read:\n\n• Missed Call? Text Back, Book, Remind: GoHighLevel for Clinics — service DEMO article (22 Dec 2026, 3 min)\n• Book the Assessment, Keep the Patient — StrideWell Physiotherapy DEMO (21 Dec 2026, 3 min)\n• Quote the Job, Follow Up, Maintain the Home — Fix & Flourish Home Services DEMO (21 Dec 2026, 3 min)\n• Book the Emergency, Follow Up the Estimate, Keep the Member — CoolComfort HVAC DEMO (19 Dec 2026, 3 min)\n• Book the Chair, Bring Them Back — Velvet & Blade salon & barber DEMO (19 Dec 2026, 2 min)\n• Valuations Booked While You Sleep — Savills UK estate agency CONCEPT (17 Dec 2026, 4 min)\n• Sell Cars and Dump Trailers While You Sleep — Torque & Haul Motors dealership DEMO (17 Dec 2026, 4 min)\n• Book More Patients and Keep Them Coming Back — Northgate Private Clinic DEMO (17 Dec 2026, 4 min)\n• Big Farmer USA — A Farm-to-Market Market With Three Doors (Portfolio Demo article, 14 Dec 2026, 3 min)\n• Big Farmer International — One Field, More Ways to Buy (Portfolio Demo article, 14 Dec 2026, 3 min)\n• Paw & Kin — A Good Beginning. A Lifetime of Good Care. (Portfolio Demo article, 14 Dec 2026, 3 min)\n• CommonThread — Every Scrap Has a Second Story (Concept Website article, 14 Dec 2026, 3 min)\n• Northstar Home Services — Everyday Repairs, Clearly Scoped (Concept Website article, 14 Dec 2026, 3 min)\n\n• Your Past Customers Are Your Cheapest Revenue in 2027 — retention and reactivation playbook (8 Dec 2026, 6 min)\n• Why Clinics Lose Patients After the First Visit — the follow-up system that fixes it (10 Dec 2026, 7 min)\n• Faceless AI Video: Daily Content Without a Camera — DEMO ad worked examples (12 Dec 2026, 6 min)\n• The Anatomy of a Win-Back Email That Actually Gets Replies (12 Dec 2026, 6 min)\n• 5 Automations Every Service Business Needs Before It Buys More Ads (12 Dec 2026, 7 min)\n• Membership & Retention Economics: When Keeping Customers Beats Finding New Ones (12 Dec 2026, 6 min)\n• Booking to Results: What a Clinic System Should Actually Do — MedX + Peakflow lessons (12 Dec 2026, 7 min)\n• App Retention Is Reminders Plus Records: Lessons From CarKit (12 Dec 2026, 6 min)\n• Ship the SaaS MVP Without Overbuilding: Lessons From Dashform (12 Dec 2026, 6 min)\n\nThere's also a downloadable RSS feed generated from all twenty-two articles.",
   [{label:"Read the articles",nav:"blog",solid:true},{label:"Free Resources",nav:"resources",scroll:"lead-magnets"}],
   ["Free Revenue Audit","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["client hub","onboarding","revisions","revision rounds","project timeline","how do we work together","already a client","my project update","member priority"]),7,function(){
  botSay("The Client Hub explains working together end to end — no login or password needed:\n\n• Onboarding: free audit, written plan, welcome message, then what to send\n• Timeline: audit \u2192 plan \u2192 build \u2192 review \u2192 launch & grow\n• Communication: WhatsApp fastest (+234 704 054 2213), email for documents and feedback rounds\n• Revisions: one consolidated feedback list per round; new features quoted before work starts\n• Member priority: 30% off every project and priority support\n• Payment: Nigerian bank transfer, crypto, or card via secure invoice — never card details on this site or by message",
   [{label:"Open Client Hub",nav:"client-hub",solid:true},whatsappAction("Message Iyanu"),{label:"Membership — 30% off",act:"ask",topic:"Membership — 30% off"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["video packages","video package","faceless video packages","video pricing","how much are videos","ugc package","video starter","video growth","video scale"]),8,function(){
  botSay("Faceless video packages — three scopes inside the $250–$5,000 project range, exact quote in writing after the free audit, members save 30%:\n\n• Video Starter (from $250 by scope) — hook + script, faceless UGC/commercial set, voiceover + captions, vertical 9:16\n• Video Growth (from $1,500 by scope) — repeatable series, mixed formats, posting system, performance review\n• Video Scale ($3,000–$5,000 by scope) — automated channel system wired into your funnel and follow-up\n\nHow it works: free audit → hook + script you approve → produce → publish as a series so viewers return. The Video Library filters Faceless UGC, Commercial Ads, Product Unboxing, service and product ads and AI entertainment — all 10 cards are labelled DEMO videos, playable press-to-play, led by the RevivePhysio clinic booking ad.",
  [{label:"See video packages",nav:"videos",scroll:"video-packages",solid:true},{label:"Watch the DEMO ads",nav:"videos",scroll:"video-ads-demos"}]);});
 add(scoreOf(text,["digital products","template vault","win-back campaign kit","video starter kit","paid products","product interest list"]),8,function(){
  botSay("Digital Products & Lead Magnets, honestly labelled:\n\n• Free now — six tools: Retention Checklist, Win-Back Email Templates, Revenue Leak Audit Checklist, WhatsApp Follow-Up Scripts, Review-Request Templates and the Patient Reactivation Message Pack: gated capture, instant unlock, printable downloads on Free Resources\n• Coming soon (paid) — Revenue System Template Vault, plus the Win-Back Campaign Kit and Faceless Video Starter Kit. No prices promised until launch and no fake checkout — join the interest list on Free Resources and you'll hear first.\n\nWant lead magnets or a digital product built for your business instead? That's a done-for-you service — start with the free audit.",
  [{label:"Digital Products section",nav:"resources",scroll:"digital-products",solid:true},{label:"Free tools",nav:"resources",scroll:"lead-magnets"}]);});
 add(scoreOf(text,["hire engineers","engineers waitlist","engineer waitlist","hire an engineer","engineers platform","engineers app"]),8,function(){
  botSay("Hire Engineers is a concept platform with a waitlist open — honestly labelled, not a live marketplace yet.\n\nFor businesses: post the outcome → scoped proposals from vetted engineers → build with milestones and follow-up → maintenance that keeps systems (and customers) retained.\nFor engineers: apply + verify → matched briefs → clear scope and pay in writing → repeat clients instead of one-offs.\n\nJoin the waitlist on the Hire Engineers page (tagged business or engineer) and you'll hear first at launch. Need a build today? Iyanu builds now — start with the free audit.",
  [{label:"Join the waitlist",nav:"engineers",scroll:"engineers-waitlist",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}]);});
 add(scoreOf(text,["gohighlevel","ghl setup","ghl","highlevel"]),8,function(){
  botSay("GoHighLevel (GHL) setup — funnels, CRM pipelines, calendars, automations and review requests in one place, so no lead or past customer is forgotten.\n\nIncome: instant replies and quote follow-ups convert more enquiries; pipelines show where money is stuck. Retention: reminders cut no-shows, reactivation campaigns invite past customers back, review automation turns happy customers into referrals.\n\nThere's a dedicated GHL section on the Services page. Members save 30%.",
  [{label:"GHL section",nav:"services",scroll:"ghl",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}]);});
 add(scoreOf(text,["kajabi","kajabi setup","course platform","membership site"]),8,function(){
  botSay("Kajabi setup — courses, coaching, community, memberships and email in one platform, built as a revenue system.\n\nIncome: packaged knowledge sells while you sleep; bundles and upsells raise order value. Retention: onboarding prevents refunds, community and progress nudges keep students renewing between launches.\n\nThere's a dedicated Kajabi section on the Services page. Members save 30%.",
  [{label:"Kajabi section",nav:"services",scroll:"kajabi",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}]);});
 add(scoreOf(text,["clinique","cliniques","kinésithérapie","kinesitherapie","rééducation","reeducation","rendez-vous","réactivation des patients","reactivation des patients","rappels de rendez-vous","audit gratuit","pour les cliniques","bonjour","merci beaucoup"]),9,function(){
  botSay("Bonjour ! Les cliniques sont une spécialité ici. Pour les cabinets de kinésithérapie, de rééducation et de performance sportive, le système signifie :\n\n• Plus de rendez-vous — site mobile rapide, pages par traitement, demande en un geste\n• Réactivation des patients — vos anciens patients invités à revenir pour l'entretien et les nouveaux services\n• Rappels + réponses instantanées — moins d'absences, aucune demande laissée en attente\n• Avis et recommandations — les patients satisfaits amènent les suivants\n\nPreuve dans la santé : Peakflow Digital, plateforme SaaS américaine (réseau de médecins, ordonnances, livraison en pharmacie). Commencez par l'audit gratuit sur la page Pour les cliniques — formulaire en français, réponse personnelle d'Iyanu.",
   [{label:"Pour les cliniques (FR)",nav:"cliniques-fr",solid:true},
    {label:"Audit gratuit",nav:"cliniques-fr",scroll:"audit-fr"},
    {label:"WhatsApp",href:"https://wa.me/2347040542213?text=Bonjour%20Iyanu%2C%20je%20dirige%20une%20clinique%20et%20je%20souhaite%20recevoir%20l%27audit%20gratuit%20des%20revenus%20de%20ma%20clinique.",external:true}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["e-commerce","ecommerce","online store","my store","shopify store","abandoned cart","abandoned checkout","repeat orders","second order","product brand","sell products online"]),8,function(){
  botSay("There's a dedicated For E-commerce Stores page: abandoned checkout recovery, a repeat-purchase engine (post-purchase, replenishment, win-back, loyalty), order automation, and a storefront that converts.\n\nProof you can open: the n8n AI Order Automation running in full on video, rebuilt portfolio demo stores Paw & Kin and Big Farmer (public demos, not live stores), and Apoclu's coaching e-commerce.\n\nStart with the Free Store Revenue Audit on that page.",
   [{label:"For E-commerce Stores",nav:"ecommerce",solid:true},{label:"Free Store Audit",nav:"ecommerce",scroll:"ecommerce-audit"},{label:"Watch the automation",nav:"work",scroll:"ai-order-automation"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["local service","local business","local customers","near me","google profile","google business","more reviews","review requests","trades","salon","repair shop","home services","local seo"]),8,function(){
  botSay("There's a dedicated For Local Service Businesses page built on three systems:\n\n• Reviews on autopilot — asked at the happiest moment, unhappy customers routed to you first\n• Reminders that fill the diary — instant replies, booking reminders, quote follow-ups\n• Past-customer reactivation — seasonal and maintenance campaigns that bring old customers back\n\nPlus local SEO and Google profile alignment so “near me” searches land on you. Step through the automations in Systems in Action, or start with the Free Local Revenue Audit.",
   [{label:"For Local Services",nav:"local-services",solid:true},{label:"Free Local Audit",nav:"local-services",scroll:"local-audit"},{label:"See the automations",nav:"systems",scroll:"automation-gallery"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["creator","creators","my channel","youtube channel growth","grow my channel","faceless channel","content creator","audience growth","monetise my channel","monetize my channel"]),8,function(){
  botSay("There's a dedicated For Creators & Channels page: a faceless video system (hooks, scripts, voiceover, captions), series formats viewers return for, lead capture that turns viewers into an owned list, and offers behind the content.\n\nProof: I run 7 live YouTube channels as faceless systems, and ten labelled DEMO videos play in full in the Video Library. No subscriber promises — a publishing system you can watch working first.\n\nStart with the Free Creator Revenue Audit.",
   [{label:"For Creators & Channels",nav:"creators",solid:true},{label:"Free Creator Audit",nav:"creators",scroll:"creators-audit"},{label:"Watch the DEMO ads",nav:"videos"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["maintenance","website care","care plan","site updates","website support","keep my site updated","backups","website security","site is slow","speed up my site","broken form"]),8,function(){
  botSay("Website Maintenance & Support keeps your site fast, secure, backed up and selling:\n\n• Starter care (from $250 by scope) — updates, security checks, backup coordination, error fixes, performance report\n• Growth care (from $1,500 by scope) — plus speed improvements, content updates, conversion checks, priority support\n• Scale care ($3,000–$5,000 by scope) — plus ongoing optimisation, launch assistance, analytics reviews\n\nSame honest anchors as every project, members save 30%, exact scope in writing after the free audit.",
   [{label:"Maintenance & Support",nav:"maintenance",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["seo","geo","ai search","ai visibility","rank on google","google ranking","found on google","chatgpt recommend","ai answers","search visibility","generative engine"]),8,function(){
  botSay("SEO & GEO is one visibility system:\n\n• Local SEO + Google Business Profile so “near me” searches land on you\n• On-page and technical SEO — titles, headings, internal linking, service landing pages\n• GEO (Generative Engine Optimization) — answer-first content, FAQ and schema so AI assistants cite and recommend you\n• Content that compounds across search, AI answers and your email list\n\nTry the interactive AI-visibility checklist on the SEO & GEO page — 10 checks, live score — then the free audit prioritises your gaps. No ranking guarantees; the full checklist installed and measured.",
   [{label:"SEO & GEO page",nav:"seo-geo",solid:true},{label:"AI-visibility checklist",nav:"seo-geo",scroll:"geo-checklist"},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["analytics dashboard","sample dashboard","tracking setup","conversion tracking setup","measure my marketing","which marketing works","repeat revenue report","ga4 setup"]),8,function(){
  botSay("The Analytics & Tracking page shows a clearly-labelled sample dashboard — traffic by source, leads per week and repeat revenue by month — so you can see the shape before your real numbers replace the sample.\n\nThe setup service: GA4 + conversion tracking (forms, chat, calls, purchases), campaign and source tracking, repeat-revenue reporting that separates first orders from returning customers, and plain-language reviews. Scoped inside $250–$5,000, members save 30%.",
   [{label:"Analytics & Tracking",nav:"analytics",solid:true},{label:"Sample dashboard",nav:"analytics",scroll:"sample-dashboard"},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["partner","referral","refer a business","refer someone","referral partner","commission","introduce a client","white label","overflow work"]),8,function(){
  botSay("You can partner with the Revenue System and refer businesses that need customers brought back:\n\n01 You introduce — form or WhatsApp, two minutes\n02 Terms agreed per partner, in writing, before anyone is contacted — no invented percentages\n03 They receive the free, no-pressure Revenue Audit in a way that protects your reputation\n04 Outcome reported back to you, terms honoured on any project\n\nAgencies, freelancers, consultants, coaches and happy clients all fit. Start on the Partner page.",
   [{label:"Partner / Referral",nav:"partner",solid:true},{label:"Refer a business",nav:"partner",scroll:"partner-form"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
add(scoreOf(text,["physio","physiotherapy","rehab","clinic","patients","sports performance","chiropractor","dental"]),6,function(){
  botSay("For clinics, start with patient reactivation: past patients invited back for maintenance and new services, with reminders cutting no-shows. Income from new bookings, retention from the list you already have. Roughly how many discharged patients could you invite back?",
   [{label:"For Clinics page",nav:"clinics",solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"},whatsappAction()],
   ["Bring customers back","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["how does it work","how do you work","process","timeline","how long","next steps","what happens"]),4,function(){
  botSay("Simple process: free audit, then plan, build, launch and optimise. Scope, price and timeline are confirmed in writing before paid work begins — no invented dates. What are you hoping to build first?",
   [{label:"Web Design Process",nav:"web-design-process",solid:true},
    {label:"Client Hub — how it runs",nav:"client-hub"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Free Revenue Audit"}],
   ["Pricing & packages","Membership — 30% off","All 17 services"]);});
 add(scoreOf(text,["platform","wordpress","wix","shopify","gohighlevel","kajabi","tools you use","which tools"]),3,function(){
  botSay("Iyanu builds on WordPress, Wix / Wix Studio, Shopify, GoHighLevel (GHL) and Kajabi — plus email, automation, chatbot and AI-video tools, favouring free options where possible so your system runs lean.\n\nAlready on a platform? The audit checks what you have before recommending anything new.",
   auditActions(),["All 17 services","Pricing & packages"]);});

 add(scoreOf(text,["integrations","integration","tools you build with","builds with","which tools","tool stack","n8n","stripe","figma","spline","angular","tailwind","gemini","chatgpt integration"]),9,function(){
  botSay("The Integrations Directory lists every tool I build with — GoHighLevel, Kajabi, n8n, Stripe, WhatsApp, Google Sheets/Forms, Gmail, YouTube/TikTok/X/Facebook, Figma, Spline/Angular/Tailwind and Gemini/ChatGPT AI — each with what it connects, the income + retention job, and real proof where it exists (Dashform for Stripe/AI, the n8n order workflow, AgenticFlow for the 3D stack).\n\nHonest label: builds with, not official partner claims. Already paying for a tool? The free audit checks what you have first.",
   [{label:"Integrations Directory",nav:"integrations",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["press kit","media kit","press","interview","podcast guest","speaking","speaker bio","founder bio","logo download","brand colours","brand colors"]),9,function(){
  botSay("The Media / Press Kit has copy-paste short and long founder bios, the logo and brand colours (Navy #0B2545, Emerald #10B981, Mint #6EE7B7, Cloud #F8FAFC), topics Iyanu can speak and write on — retention, clinic systems, faceless video, automation — plus every social and Contra link.\n\nFor interviews or features, WhatsApp is fastest and Iyanu replies personally.",
   [{label:"Media / Press Kit",nav:"press-kit",solid:true},{label:"Chat on WhatsApp",href:"https://wa.me/2347040542213"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["luxembourg","lead engine","clinic leads","lead batch","download csv","masked","dental leads","dermatology leads"]),10,function(){
  botSay("The Luxembourg Clinic Lead Engine is an open demo sandbox on the homepage — no login needed. Browse 8 sample clinics, filter by specialty (Dental, Dermatology, Physiotherapy, Multi-Specialty), search by city or name, and switch between Table View and Raw CSV View.\n\nHonest labels: it is a demo/sample pipeline view, not a client list. Emails and phones are masked, only city/district is shown, and Luxembourg outreach is consent-based — these clinics are not claimed as clients or consented leads.\n\nBrowsing is free. Download CSV (the masked sample) or Request Custom Lead Batch asks for your name, work email and clinic/company first, so Iyanu can prepare and review a batch properly instead of dumping third-party contacts.",
   [{label:"Open the Lead Engine",nav:"home",scroll:"lead-engine",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["value vault","my vault","after i sign up","after signing up","what do i get","welcome dashboard","first win","7 day plan","seven day plan"]),10,function(){
  botSay("The Value Vault is open to everyone — no sign-up, no form first. Open it any time from the menu.\n\nInside: 1,075 value items counted honestly from the site itself — 90 revenue scripts, 80 checklists, 80 AI/business prompts, 70 industry playbooks, 70 offer/pricing worksheets, 60 content hooks, 200 Revenue Intelligence insights, 77 labelled demo projects, 178 listed services, 17 proof-by-service projects, 30 portfolio pieces, 10 DEMO videos, 22 blog articles, 36 Ask Anything answers, 6 free tools, 7 copy-ready templates, 10 retention checklist points, 13 tools and quizzes, 13 industry doors and 6 product previews — organised into nine bundles, matched first to your biggest challenge, with a first win for today and a 7-day starter plan.\n\nFree means insight and resources; building is paid work from $250, members save 30%.",
   [{label:"Open my Value Vault",nav:"value-vault",solid:true},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["affiliate","recommended tools","which tool should i buy","tool recommendation","systeme.io","systeme io","hostinger","webflow","commission link","referral link"])+(/\bsysteme(\.io| io)?\b/.test(text)?24:0),10,function(){
  botSay("Recommended Tools explains GoHighLevel, Systeme.io, Shopify, n8n, Webflow, Hostinger and Kajabi honestly — who each fits, what it earns, and the caution before you buy.\n\nStraight disclosure: some links there may be affiliate links, and Iyanu may earn a commission at no extra cost to you. Systeme.io is live as a marked affiliate link; the other tool buttons still go to the official sites and earn nothing until their tracked links are issued. No discount or bonus is promised for using any link — and you can always ask Iyanu before buying.",
   [{label:"See Recommended Tools",nav:"recommended-tools",solid:true},{label:"Integrations Directory",nav:"integrations"},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["proof by service","proof for each service","project for each service","proof project","show me a project","capable","capability","can you actually do","examples of each service"]),10,function(){
   botSay("Proof by Service maps every one of the 17 categories to its strongest proof project — 17 services, 17 proof projects.\n\nHonest mix: 1 Real client work (Apoclu website platform), 7 Personal projects (including the n8n order automation, this site's open welcome and Path Chooser, chat assistant and Scorecard), 8 labelled DEMOs (maintenance report, email sequences, analytics dashboard, consultation roadmap, assistant desk, AI video ads showcase, GHL pipeline and Kajabi funnel) and 1 Concept (Hire-Engineers marketplace).\n\nEach card shows what was built, visible deliverables, the income mechanism, the retention mechanism, and the from-$250 anchor with 30% member saving. Ask me about any service and I will name its proof project.",
    [{label:"Open Proof by Service (17/17)",nav:"proof-by-service",solid:true},{label:"All 17 services",nav:"services"},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
    ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["results","proof wall","show me proof","evidence","track record","testimonial","testimonials","reviews of you"]),8,function(){
  botSay("Results & Proof is the real-only wall: the Apoclu client testimonial in full, all 32 proof entries (30 portfolio projects plus editorial and AI video demo entries) with supplied outcome lines (CarKit 6,000+ downloads, MedX 50+ appointments a day), live links where the work is public, and honest labels on concepts and showcases.\n\nNo invented guarantees — past work shows what I can build, and the free audit shows your opportunity before you spend anything.",
   [{label:"Results & Proof",nav:"results",solid:true},{label:"Case Studies (32 Entries)",nav:"case-studies"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["start here","choose my path","which door","where do i begin","i run a clinic","i am a coach","i run a store","i create content","building an app"]),8,function(){
  botSay("Start Here routes you in one tap: clinic, coach, SaaS, store, creator, app, trailer/equipment dealer or recruitment — each path gives you the industry door, the closest proof or labelled demo, and three next steps (2-minute leak quiz, book a call, or the free Revenue Audit).\n\nNot sure? The quiz scores your leaks first, then Iyanu confirms the fit personally.",
   [{label:"Start Here — choose your path",nav:"start-here",solid:true},{label:"Revenue Leak Quiz",nav:"resources",scroll:"leak-finder"}],
   ["Find my services","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["search this site","site search","find a page","search pages"]),8,function(){
  botSay("Tap Search at the top of the site — or press Ctrl/⌘ K — and type anything: a service, a project like CarKit, a tool like Stripe, or a blog topic like win-back. Results are grouped into Pages, Services, Portfolio, Blog and Integrations.",
   [{label:"Start Here",nav:"start-here",solid:true},{label:"All 17 services",nav:"services"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["guarantee","guaranteed","promise results","will it work","sure it works"]),6,function(){
  botSay("Straight answer: no invented guarantees. The Revenue Calculator is an estimate with your numbers, the Apoclu testimonial on the site is a real client quote and remaining testimonial cards are labelled samples until real ones replace them, and the free audit shows you the opportunity before you spend anything.\n\nWhat I can promise: prioritised fixes, honest scope in writing, and a system built to bring customers back.",
   auditActions(),["Bring customers back","Pricing & packages"]);});
 add(scoreOf(text,["what fits","recommend","which service","where do i start","help my business","grow my business","more sales","more income","earn more","double"]),4,function(){
  botSay("It depends where money is leaking. Pick the closest — or start with the free audit and Iyanu will tell you honestly:\n\n• Customers buy once, never return → reactivation + retention\n• Not enough enquiries → SEO/GEO, lead magnets, AI video\n• Visitors don't buy → conversion website + chatbot\n• Leads go cold → automation + instant follow-up",
   auditActions(),
   ["Bring customers back","All 17 services","Pricing & packages","Talk to Iyanu"]);});
 add(bestScore>0?Math.min(2,scoreOf(text,["services","what do you do","what do you offer","offer","categories","help with","do you do"])):scoreOf(text,["services","what do you do","what do you offer","offer","categories","help with","do you do"]),3,answerAllServices);
 add(scoreOf(text,["hello","hi","hey","good morning","good afternoon","good evening"]),2,function(){
  botSay("Hello! Good to see you. I can explain services, pricing and membership, show you how past customers come back — or take your details for a free revenue audit. What brings you here?",
   null,CHIPS_HOME);});
 add(scoreOf(text,["thank","thanks","great","perfect","awesome"]),2,function(){
  botSay("You're welcome. If you'd like Iyanu to look at your business personally, the free audit is the best next step — or keep asking me anything.",
   auditActions(),CHIPS_HOME);});
 add(scoreOf(text,["bye","goodbye","see you"]),2,function(){
  botSay("Thanks for stopping by. The free audit offer stands whenever you're ready — and I'm here on every page if questions come up.",null,CHIPS_HOME);});

 add(scoreOf(text,["email sequence","email sequences","win-back sequence","welcome sequence","reactivation sequence","sample emails","email examples","sequence preview","show me emails"]),8,function(){
  botSay("The Email Marketing Showcase lets you read four full sequences the way your customer would — Win-Back, Welcome, Clinic Patient Reactivation and Abandoned Enquiry Follow-Up, 3 template emails each with subject lines, timing, and the income + retention job of each sequence. They're labelled template previews: I rewrite them in your voice, for your offer, before anything sends.",
   [{label:"Read the sequences",nav:"systems",scroll:"email-showcase",solid:true},
    {label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["automation gallery","automation examples","workflow gallery","booking reminders","review requests","lead follow-up automation","show me automation","order updates"]),8,function(){
  botSay("The Automation Workflow Gallery draws four workflows step by step — trigger, automatic steps, result:\n\n• Lead Follow-Up — no enquiry goes cold\n• Booking Reminders — fewer empty slots\n• Review Requests — happy customers routed to reviews, unhappy ones to you first\n• Order Updates — the real n8n workflow from the portfolio, which you can watch run\n\nThe first three are labelled blueprints I build for your tools; the order workflow is real proof.",
   [{label:"Open the gallery",nav:"systems",scroll:"automation-gallery",solid:true},
    {label:"Watch the n8n workflow",nav:"work",scroll:"ai-order-automation"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["chatbot demo","demo chat","try the chatbot","chatbot example","chatbot examples","demo conversation"]),8,function(){
  botSay("There are three scripted chatbot demos you can step through message by message — a clinic booking a patient after hours, a fitness coach selling a program, and an online store answering order questions and earning the repeat sale. They're labelled demos with fictional businesses; your chatbot is trained on your real services, prices and availability.",
   [{label:"Try the demos",nav:"systems",scroll:"chatbot-demos",solid:true},
    {label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["social media management","content calendar","content system","manage my social","post for me","sample calendar","content pillars"]),8,function(){
  botSay("Social Media Management runs as a system, not random posting: four pillars — Proof, Teach, Offer, Behind the Scenes — batched production, faceless AI video for the teaching slots (no camera needed), and every post pointing at one next step. There's a labelled sample 7-day calendar on the Systems in Action page showing exactly how a week looks.",
   [{label:"Social Media page",nav:"social-media",solid:true},{label:"See the sample week",nav:"systems",scroll:"social-system"},
    {label:"Watch faceless video proof",nav:"videos"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["compare","comparison","vs agency","vs freelancer","versus agency","versus freelancer","why choose you","why you","different from","do it myself","diy","risk reversal","money back","lock-in","lock in"]),7,function(){
  botSay("There's an honest comparison on the Systems in Action page: Revenue System vs typical freelancer vs agency vs DIY — scope, speed, retention focus, who you talk to, price anchor ($250–$5,000 here, members save 30%) and ownership. No invented stats, and if someone else fits you better, hire them with my blessing.\n\nHow risk comes off your shoulders: free audit first, scope/price/timeline in writing before paid work, milestones with updates, revision rounds inside scope, your accounts and assets stay yours, no lock-in, and tracking so results are measured. No revenue guarantees — anyone offering those is guessing with your money.",
   [{label:"Read the comparison",nav:"systems",scroll:"compare",solid:true},
    {label:"See pricing",nav:"pricing"},
    {label:"Client Hub — how it runs",nav:"client-hub"}],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["privacy","privacy policy","my data","data protection","delete my data","delete my details","opt out","unsubscribe","sell my data","gdpr","terms","terms of service","accessibility","accessible","screen reader","keyboard"]),9,function(){
  botSay("Plainly: forms collect only what you type, with your consent; details stay private with Iyanu, are never sold, and you can opt out, correct or delete them any time by email or WhatsApp. Nothing typed into this chat is saved. Want me to point you to the exact policy section?",
   [{label:"Privacy Policy",nav:"privacy",solid:true},
    {label:"Terms of Service",nav:"terms"},
    {label:"Accessibility",nav:"accessibility"},
    whatsappAction(),{label:"Email Iyanu",href:"mailto:"+EMAIL}],
   ["Free Revenue Audit","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["branding","packaging","logo design","logo","brand identity","product packaging","label design","luxury packaging","souverain","rebrand"]),8,function(){
  botSay("Branding & Packaging is designed as a revenue asset: premium enough to justify a premium price, consistent enough that customers recognise you and return.\n\nProof, labelled honestly: the Luxury Packaging & Product Branding Collection — six black-and-gold beauty/fragrance concepts (NOCTURNE, OBSIDIAN, VALOIS, KAVANAUGH, OMBRE, SOUVERAIN) with logo styling, labels, gold foil/embossing and photorealistic mockups. It is a concept collection showing the standard, not a client sales result.\n\nThe identity process is the same one behind this site's own brand: position → mark (rising bars in a return arrow) → colour/type system (Navy, Emerald, Mint, Cloud) → packaging and touchpoints → files you own. Projects sit in the $250–$5,000 anchor by scope; members save 30%.",
   [{label:"Branding & Packaging page",nav:"branding-packaging",solid:true},
    {label:"See the collection",nav:"work",scroll:"luxury-packaging"},
    {label:"Start free audit in chat",act:"lead",topic:"Branding & Packaging"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["business assistant","business assistants","virtual assistant","ai assistant","admin assistant","assistant setup","office hours","member q&a","strategy topics","member resources","monthly strategy"]),8,function(){
  if(/office hours|q&a|strategy topics|member resources|monthly strategy/.test(text)){
   return botSay("Inside the Community, members get 30% off all projects, priority support, exclusive resources and a monthly strategy focus — a sample 12-month calendar runs from win-back campaigns and follow-up systems to loyalty offers and planning next year's system. Member resources include playbooks, a template vault, checklists, teardowns and calculators.\n\nThe weekly rhythm is on the community calendar: Monday welcome, Tuesday build-along, Wednesday industry pods, Thursday office hours, Friday wins, Saturday calm growth letter, Sunday rest — a labelled founding concept being set with members, not a pretend schedule. Plans: $150/month, $600/6 months, $1,000/year (best value, saves $800 vs monthly).",
    [{label:"See the member calendar",nav:"community",scroll:"member-calendar",solid:true},
     {label:"Sign up here",nav:"community",scroll:"member-signup"},
     {label:"Join in chat",act:"lead",topic:"Community Membership"}],
    ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);
  }
  botSay("Business Assistants buy back your hours: AI assistants set up and trained on your business — supervised by you — that summarise enquiries, draft replies and follow-ups, help with scheduling, prepare documents and reports, and answer internal questions from your own processes.\n\nIt starts with the Remote Workflow & Operations Assessment: map handoffs and bottlenecks, audit wasted hours and rework, redesign the operating system, then automate the repetitive steps. Fixed scope, defined output.\n\nEngagement models inside the $250–$5,000 anchor: Starter from $250 (one assistant, one job), Growth from $1,500 (assessment + assistant system), Scale $3,000–$5,000 (operations redesign). Members save 30%.",
   [{label:"Business Assistants page",nav:"business-assistants",solid:true},
    {label:"See the assessment",nav:"work",scroll:"remote-workflow-operations-assessment"},
    {label:"Start free audit in chat",act:"lead",topic:"Business Assistants"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["web design process","website process","design process","before and after","before/after","redesign process","how do you build","build my website","website timeline"]),8,function(){
  botSay("The web design process, in five plain steps:\n\n01 Discovery — free audit first; scope, price and timeline in writing\n02 Design — mobile-first, clear offers, one next step per page; you review before build\n03 Build — forms, booking, chat, follow-up automation and tracking wired in\n04 Launch — tested on real devices, forms tested end to end, your assets stay yours\n05 Grow — reactivation, reviews, referrals and monthly improvement\n\nThere is a draggable before/after slider on the process page — clearly labelled a sample redesign, not a client site — plus real portfolio websites (Apoclu, Peakflow Digital, Nexproto, Monokai, Fung & Rui) to judge. Websites run $250–$5,000 by scope; members save 30%.",
   [{label:"Web Design Process page",nav:"web-design-process",solid:true},
    {label:"See portfolio websites",nav:"work"},
    {label:"Start free audit in chat",act:"lead",topic:"Website Design & Development"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});

 add(scoreOf(text,["email marketing page","sequence builder","build a sequence","welcome sequence plan","win-back plan","reactivation plan","deliverability","land in spam","spam folder","email deliverability"]),9,function(){
  botSay("The Email Marketing deep-dive covers welcome, win-back, reactivation and abandoned enquiry/cart sequences — plus an interactive sequence builder: pick your business type and goal, and it recommends a labelled template plan of 3–5 emails with timing and subject lines.\n\nDeliverability basics are covered too: permission and list hygiene, SPF/DKIM/DMARC checks, real sender identity, relevance over volume and an easy opt-out. Read full sample sequences in Systems in Action, then start the free audit for a version written for your list.",
   [{label:"Email Marketing page",nav:"email-marketing",solid:true},{label:"Build a template plan",nav:"email-marketing",scroll:"sequence-builder"},{label:"Read sample sequences",nav:"systems",scroll:"email-showcase"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["chatbots page","website chatbot","whatsapp bot","whatsapp chatbot","chatbot packages","chatbot for my clinic","chatbot for my store","chatbot for coaches","human handoff"]),9,function(){
  botSay("The Chatbots deep-dive shows clinic, online store and coach use cases, website + WhatsApp coverage, honest automated labelling and human handoff with context.\n\nPackages stay inside the honest anchor: Starter from $250 (one bot, one job), Growth from $1,500 (qualification/booking + follow-up), Scale $3,000–$5,000 (website + WhatsApp connected to CRM, reminders and reporting). Members save 30%. Try the three scripted demos first — fictional businesses, labelled as demos.",
   [{label:"Chatbots page",nav:"chatbots",solid:true},{label:"Try the live demos",nav:"systems",scroll:"chatbot-demos"},{label:"Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 add(scoreOf(text,["social media page","social packages","manage my social media","social media automation","content pillars page","faceless video social"]),9,function(){
  botSay("Social Media Management & Automation now has its own deep-dive: four pillars (Proof, Teach, Offer, Behind the Scenes), the labelled sample 7-day calendar, faceless-video tie-in for teaching slots, and packages inside the $250–$5,000 anchor — Starter setup from $250, Growth managed engine from $1,500, Scale content + conversion system $3,000–$5,000. Members save 30%.",
   [{label:"Social Media page",nav:"social-media",solid:true},{label:"See the sample calendar",nav:"systems",scroll:"social-system"},{label:"Watch faceless video",nav:"videos"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["business digital consultation","digital consultation","strategy session","digital roadmap","consultation session","roadmap deliverable","what does the audit cover"]),9,function(){
  botSay("Business Digital Consultation is a focused strategy session with Iyanu: audit inputs first, personal review before the call, priorities ranked plainly in the session, then a written roadmap.\n\nThe audit covers visibility, conversion, follow-up and retention. Your roadmap deliverable is a leak map, install order, scope inside the $250–$5,000 anchor, and a measurement plan. Request it through the existing booking form — Iyanu confirms personally; nothing is booked until he replies.",
   [{label:"Consultation page",nav:"consultation",solid:true},{label:"Request a strategy session",nav:"contact",scroll:"book-a-call"},{label:"Get Your Free Revenue Audit",nav:"contact",scroll:"audit-builder"}],
   ["Pricing & packages","Membership — 30% off","Talk to Iyanu"]);});
 add(scoreOf(text,["lead generation page","funnel anatomy","conversion checklist","conversion score","lead funnel","traffic to sale","lead magnet funnel"]),9,function(){
  botSay("Lead Generation & Conversion has an interactive funnel anatomy — traffic → lead magnet → follow-up → sale → repeat — where each stage explains its job and money mechanism.\n\nThere is also a scored 10-point conversion checklist: offer, proof, lead magnet, form, instant response, follow-up, chat route, objections, repeat path and tracking. Tick what you have, get a live score, then the free audit prioritises the gaps.",
   [{label:"Lead Generation page",nav:"lead-generation",solid:true},{label:"Score my conversion",nav:"lead-generation",scroll:"conversion-checklist"},{label:"Free lead magnets",nav:"resources",scroll:"lead-magnets"}],
   ["Pricing & packages","Bring customers back","Talk to Iyanu"]);});
 /* ----- batch21: bare cancel / want-to-cancel / cancellation rescue -----
    Ambiguous cancel asks must clarify, never guess; rescue is the business
    system (Demo #66, from $950). Membership/project cancels keep their own
    written-terms answers below/above and outrank the clarifier when named. */
 add(scoreOf(text,["cancellation rescue","cancelled slot","cancelled slots","fill cancelled","cancellation waitlist","waitlist fill","rescue cancellations","clients cancel","customers cancel","patients cancel","appointments cancel","cancel appointment","cancel appointments","appointment cancellations","late cancellations"])+(/cancellation rescue|cancelled slots?|waitlist fill|fill (a |the )?cancel/.test(text)?60:0),14,function(){
  botSay("Cancellation Rescue is the system that stops a cancelled slot sitting empty while other customers wait: easy reschedule first (a moved booking is revenue kept), then the waitlist is contacted fast so the chair, room or diary slot refills.\n\nIncome: paid-for time stops leaking. Retention: waiting customers get seen sooner and regulars who must move are rebooked, not lost. See Demo #66 — Cancellation Rescue + Waitlist Fill System, starting from $950, members save 30%. No refill percentage is promised; your free audit looks at your diary first. How many slots do cancellations cost you in a week?",
   [{label:"Cancellation Rescue DEMO #66",nav:"demos",scroll:"demo-card-cancellation-rescue-waitlist-fill",solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Cancellation rescue / waitlist fill"},whatsappAction()],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["cancel my project","cancel the project","cancel my order","cancel my contract","project cancellation","cancel the work","stop the project"])+(/cancel|stop/.test(text)&&/project|contract|order|the work/.test(text)?55:0),14,function(){
  botSay("Plain answer: deposits, milestones, revisions and cancellation for a project are stated in your written quote before work starts. Work already completed and approved is payable; unused prepaid work is handled fairly and confirmed in writing. I will not invent a notice period or refund rule here.\n\nIf you have a live project, message Iyanu on WhatsApp or by email and he will confirm your exact position from your written agreement — pausing or rescoping is often better than cancelling outright.",
   [{label:"Trust Center — cancellation",nav:"trust-center",solid:true},whatsappAction("Ask Iyanu on WhatsApp"),
    {label:"Email Iyanu",href:"mailto:"+EMAIL}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add((/^(cancel|cancellation|cancel please|please cancel|i want to cancel|i need to cancel|want to cancel|how do i cancel|can i cancel|i want to cancel it|cancel it)[.?!]*$/.test(text.trim())?90:0)+scoreOf(text,["i want to cancel","i need to cancel","how do i cancel","can i cancel"]),15,function(){
  botSay("I can help — but \"cancel\" can mean three different things here, and I will not guess with your money:\n\n1. Membership — renewal/cancellation terms are confirmed in writing before you pay; Iyanu confirms your exact terms from your agreement.\n2. A project — cancellation is stated in your written quote; completed approved work is payable, unused prepaid work is handled fairly in writing.\n3. Customers cancelling on your business — that is Cancellation Rescue: reschedule paths plus a waitlist that refills the slot (Demo #66, from $950).\n\nWhich one did you mean?",
   [{label:"Membership terms",nav:"trust-center",solid:true},
    {label:"Cancellation Rescue DEMO #66",nav:"demos",scroll:"demo-card-cancellation-rescue-waitlist-fill"},
    whatsappAction("Ask Iyanu on WhatsApp")],
   ["Cancel my membership","Cancellation rescue for my business","Talk to Iyanu"]);});
 /* ----- batch20-b: booking/deposit/no-show/rebooking/cancel intents -----
    Specific operational questions must outrank generic Velvet/clinic/membership
    pitches. No invented deposit %, no-show %, notice period or timeline. */
 add(scoreOf(text,["cancel my membership","cancel membership","membership cancellation","cancel my subscription","end my membership","stop my membership","leave the community","membership refund","renewal terms","does membership renew","auto renew","auto-renew"])+(/cancel|end|stop|leave/.test(text)&&/member|membership|subscription|community/.test(text)?55:0),14,function(){
  botSay("Plain answer: renewal, cancellation and what happens to the member discount are confirmed in writing before you pay — that is the published position on the Trust Center, and I will not invent a notice period or refund rule here.\n\nIf you are already a member, message Iyanu on WhatsApp or by email and he will confirm your exact terms from your written agreement. If you have not joined yet, ask for those terms in writing first — plans are $150/month, $600/6 months, $1,000/year, members save 30% while membership is active.",
   [{label:"Trust Center — membership terms",nav:"trust-center",solid:true},whatsappAction("Ask Iyanu on WhatsApp"),
    {label:"Email Iyanu",href:"mailto:"+EMAIL},{label:"Membership plans",nav:"community",scroll:"member-signup"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["no-show","no show","noshow","no-shows","clients don't show","patients don't show","customers don't show","didn't show up","missed appointment","empty slots","empty chairs","late cancellation","last minute cancellation"])+(/no[- ]?shows?|didn'?t show|missed appointment|empty (slots|chairs)/.test(text)?45:0),13,function(){
  botSay("No-shows are a system problem, not a people problem. The pattern we build: clear booking confirmation, timed reminders before the appointment, an easy reschedule path, a deposit step where it fits your business, and a waitlist so a cancelled slot can be offered to someone waiting.\n\nIncome: fewer empty slots in the diary you already earned. Retention: polite reminders and easy rebooking feel like care, not chasing. I will not promise a percentage reduction — your free audit looks at your actual diary first. Paid building starts from $250, scoped in writing; members save 30%.",
   [{label:"Cancellation Rescue DEMO",nav:"demos",scroll:"demo-card-cancellation-rescue-waitlist-fill",solid:true},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"No-show / booking system"},whatsappAction()],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["deposit","deposits","booking deposit","take a deposit","deposit policy","pay a deposit","project deposit","deposit to start","upfront payment"])+(/deposit/.test(text)?45:0),13,function(){
  botSay("Two different deposits, both handled plainly:\n\n• For your customers: a booking deposit step can protect your diary — the Velvet & Blade salon & barber DEMO (invented studio, from $1,500) shows a demo deposit inside multi-step booking. The amount and refund rules are yours to set for your business; we build the step, reminders and reschedule path around them.\n• For a project with us: deposits, milestones, revisions and cancellation are stated in your written quote before work starts. No deposit is taken before scope and price are agreed in writing. Paid work starts from $250; members save 30%.\n\nWhich deposit did you mean — your customers', or starting a project?",
   [{label:"Open Velvet & Blade DEMO",href:"velvet-blade-salon-barber-demo/",solid:true},
    {label:"Trust Center — payments",nav:"trust-center"},{label:"Get Your Free Revenue Audit",act:"lead",topic:"Booking deposits"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});
 add(scoreOf(text,["rebooking","rebook","re-book","book again","next appointment","due back","recall system","patient recall","hygiene recall","bring them back for","repeat booking"])+(/rebook|book again|due back|recall/.test(text)?45:0),13,function(){
  botSay("Rebooking is where retention becomes income: the next visit is prompted at the right cycle — before they drift — with a warm reminder, one-tap rebooking and a bring-back offer if they have gone quiet. Salon rebooking, dental hygiene recall and clinic patient recall demos show the pattern, each labelled DEMO.\n\nIncome: chairs, rooms and diaries refilled from people who already trust you. Retention: nobody is forgotten between visits. Scoped from $250 in writing; members save 30%. What cycle do your customers return on?",
   [{label:"Salon Rebooking DEMO",nav:"demos",scroll:"demo-card-salon-rebooking-reminder",solid:true},
    {label:"Open Velvet & Blade DEMO",href:"velvet-blade-salon-barber-demo/"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Rebooking / recall system"}],
   ["Bring customers back","Pricing & packages","Talk to Iyanu"]);});
 add(scoreOf(text,["booking system","online booking","appointment booking","book appointments","booking for my","customers book","patients book","clients book","booking page","booking calendar","reschedule","booking reminders","take bookings","accept bookings"])+((/booking system|online booking|appointment|reschedul|take bookings|accept bookings/.test(text)&&!/book a call|call with iyanu/.test(text))?40:0),13,function(){
  botSay("Yes — booking for your customers is a core build: clear services and prices, a booking step that captures the details you need, instant confirmation, timed reminders, an easy reschedule path, and follow-up if they do not book. A deposit step and waitlist can be added where they fit.\n\nIncome: enquiries become booked slots in the moment, including after hours. Retention: reminders and cycle-timed rebooking keep regulars returning. See it in the Velvet & Blade salon & barber DEMO (from $1,500) or the Northgate clinic DEMO — both labelled demos, not clients. Your version is scoped in writing from $250; members save 30%.\n\nNote: booking a call with Iyanu himself is different — that is a request form he confirms personally.",
   [{label:"Open Velvet & Blade DEMO",href:"velvet-blade-salon-barber-demo/",solid:true},
    {label:"Book a call with Iyanu",act:"ask",topic:"Book a call"},
    {label:"Get Your Free Revenue Audit",act:"lead",topic:"Booking system"}],
   ["Pricing & packages","Free Revenue Audit","Talk to Iyanu"]);});

 /* service categories: a named service outranks generic lists */
 if(bestService)add(bestScore+3,6,function(){answerService(serviceById(bestService));});

 if(!candidates.length){
  return botSay("That one's beyond my automated knowledge, so I won't guess. Try asking about: a booking system, deposits, no-shows, rebooking, a marketplace or Launch Box, membership (including cancelling), timelines, pricing, demos or the free audit. What does your business sell, and where do customers slip away? Iyanu himself is one tap away on WhatsApp.",
   [whatsappAction(),{label:"Email Iyanu",href:"mailto:"+EMAIL},
    {label:"Leave my details",act:"lead",topic:"General enquiry"}],
   CHIPS_HOME);
 }
 candidates.sort(function(a,b){return b.score-a.score||b.pri-a.pri;});
 candidates[0].fn();
}
function answerAllServices(){
 var list=SERVICES.map(function(sv,i){return (i+1)+". "+sv.title;}).join("\n");
 botSay("17 categories, one goal: earn more from customers you already have, and keep them returning.\n\n"+list+"\n\nEach has a proof project on Proof by Service. Which one sounds closest to your problem?",
   [{label:"Proof by Service (17/17)",nav:"proof-by-service",solid:true},{label:"Browse services",nav:"services"},
    {label:"Start free audit in chat",act:"lead",topic:"Free Revenue Audit"}],
  ["Bring customers back","Pricing & packages","Membership — 30% off","Talk to Iyanu"]);
}
function answerService(s){
 if(!s)return answerAllServices();
 var proof=proofForService(s.id);
 botSay(s.title+" — "+s.money+(proof?" Proof: "+proof.title+" ("+proof.label+").":"")+" Projects from $250; members save 30%. What does your business sell, so I can map this to it?",
   [{label:"See proof for this service",nav:"proof-by-service",scroll:"proof-"+s.id,solid:true},
    {label:"Start free audit in chat",act:"lead",topic:s.title},
   {label:"See pricing",nav:"pricing"}],
  ["Pricing & packages","Membership — 30% off","Bring customers back","Talk to Iyanu"]);
}
function answerPricing(){
 var pkgs=PRICING.packages.map(function(p){
  return "• "+p.name+" — "+p.price+" ("+p.note+")";
 }).join("\n");
 botSay("Projects run $250–$5,000 by scope:\n\n"+pkgs+"\n\nMembers save 30% on every project. Exact price is confirmed in writing before paid work; payment by bank transfer, crypto, or card via secure invoice — never card details on this site. What are you hoping to build?",
  [{label:"See pricing page",nav:"pricing",solid:true},
   {label:"Membership — 30% off",act:"ask",topic:"Membership — 30% off"},
   {label:"Start free audit in chat",act:"lead",topic:"Pricing / exact quote"}],
  ["Free Revenue Audit","Membership — 30% off","All 17 services","Talk to Iyanu"]);
}
function answerMembership(){
 botSay("Members save 30% on ALL projects, with priority support and a private community. Monthly $150, 6 months $600, yearly $1,000. One $2,000 project saves a member $600. Payment by bank transfer, crypto, or card via secure invoice after agreement. Planning a project this year?",
  [{label:"Sign up here",nav:"community",scroll:"member-signup",solid:true},
   {label:"Join in chat",act:"lead",topic:"Community Membership"},
   whatsappAction("Join on WhatsApp")],
  ["Pricing & packages","Free Revenue Audit","All 17 services","Talk to Iyanu"]);
}
function answerBringBack(){
 botSay("This is the heart of the Revenue System: past customers already trust you, so a warm check-in, useful update and clear invitation brings them back at a fraction of new-customer cost — backed by automated follow-ups and loyalty sequences. Roughly how many past customers do you have?",
  [{label:"Open Revenue Calculator",nav:"home",scroll:"calcPast",solid:true},
   {label:"Start free audit in chat",act:"lead",topic:"Bring Customers Back"}],
  ["Free Revenue Audit","Pricing & packages","Membership — 30% off","Talk to Iyanu"]);
}
function answerCalculator(){
 botSay("The Revenue Calculator shows the money hiding in your past customer list. Enter:\n\n• How many past customers you have\n• Their average order value\n• A recovery rate you believe (start conservative — 5%, one return purchase)\n• Purchases per returning customer per year\n\nExample: 500 past customers × $120 × 5% returning × 1 purchase = $3,000/year recovered. It's an estimate, not a guarantee — your free audit replaces assumptions with your real numbers.",
  [{label:"Try the calculator",nav:"home",scroll:"calcPast",solid:true},
   {label:"Start free audit in chat",act:"lead",topic:"Free Revenue Audit"}],
  ["Bring customers back","Pricing & packages","Talk to Iyanu"]);
}
function answerHuman(){
 botSay("Of course — I'm automated; Iyanu is the human and replies personally. Fastest is WhatsApp +234 704 054 2213, or email "+EMAIL+". Prefer a platform? Hire him on Contra.\n\nChoose a channel and I'll show the prepared message for your confirmation first — nothing opens or sends until you tap Confirm.",
  [{label:"Prepare WhatsApp message",act:"ask",topic:"prepare a WhatsApp message to Iyanu",solid:true},
   {label:"Prepare email",act:"ask",topic:"prepare an email to Iyanu"},
   {label:"Prepare Contra message",act:"ask",topic:"prepare a Contra message to Iyanu"},
   {label:"Leave my details",act:"lead",topic:"Talk to Iyanu"},
   {label:"Contact page",nav:"contact"}],
  ["Free Revenue Audit","Pricing & packages","All 17 services"]);
}
function sendChat(text){
 text=(text||"").trim();if(!text)return;
 addMsg(text,"user");
 if(!finder&&window.__rsChat40Route&&window.__rsChat40Route(text))return;
 if(finder&&finderAnswer(text))return;
 if(finder)finder=null;
 answerChat(text);
}
window.__rsChatCore={botSay:botSay,addMsg:addMsg,setChips:setChips,refreshBuilder:refreshBuilder,startLeadCapture:startLeadCapture};
$("chatForm").addEventListener("submit",function(e){
 e.preventDefault();
 var v=chatInput.value;chatInput.value="";sendChat(v);
});

/* ---------- free audit builder ----------
   Primary path: submit right here, posting in the background to the lead
   database. Email preview/send stays as a visitor-chosen alternative. */
var fName=$("fName"),fBiz=$("fBiz"),fEmail=$("fEmail"),fPhone=$("fPhone"),fSite=$("fSite"),fService=$("fService"),fProject=$("fProject"),
    fGoal=$("fGoal"),fPain=$("fPain"),fMsg=$("fMsg"),
    preview=$("preview"),sendBtn=$("sendBtn");
function buildEmail(){
 var subject="Free Revenue Audit request"+(fBiz.value.trim()?" — "+fBiz.value.trim():"");
 var lines=["Hi Iyanu,","","I'd like my free revenue audit.","",
  "Name: "+(fName.value.trim()||"(your name)"),
  "Business: "+(fBiz.value.trim()||"(your business)"),
  "Email: "+(fEmail.value.trim()||"(your email)"),
  "Phone/WhatsApp: "+(fPhone.value.trim()||"(your number)"),
  "Website: "+(fSite.value.trim()||"(none yet / add your URL)"),
  "Service needed: "+((fService||{}).value||""),"Project description: "+(((fProject||{}).value||"").trim()||"(describe your project)"),"Industry: "+(($("fIndustry")||{}).value||""),"Budget: "+(($("fBudget")||{}).value||""),"Timeline: "+(($("fTimeline")||{}).value||""),"Main goal: "+fGoal.value,"Biggest challenge: "+fPain.value,"Interest: "+(window.__rsInterest||"Free Revenue Audit"),"Category: "+leadCategory({help:[((fService||{}).value||"Free Revenue Audit")],need:(((fProject||{}).value||"").trim()||fGoal.value),interest:(window.__rsInterest||"Free Revenue Audit"),budget:(($("fBudget")||{}).value||""),timeline:(($("fTimeline")||{}).value||""),source:"Free Revenue Audit request",revenue:"Prefer not to say",challenge:fPain.value})];
 if(fMsg.value.trim())lines.push("","More detail: "+fMsg.value.trim());
 lines.push("","Please let me know the next steps. Thanks!");
 return{subject:subject,body:lines.join("\n")};
}
function refreshBuilder(){
 var e=buildEmail();
 preview.innerHTML="<b>Subject:</b> "+esc(e.subject)+"\n\n"+esc(e.body);
 sendBtn.href="mailto:"+EMAIL+"?subject="+encodeURIComponent(e.subject)+"&body="+encodeURIComponent(e.body);
}
[fName,fBiz,fEmail,fPhone,fSite,fMsg,fProject,$("fIndustry")].forEach(function(el){if(el)el.addEventListener("input",refreshBuilder);});
[fGoal,fPain,fService,$("fBudget"),$("fTimeline")].forEach(function(el){if(el)el.addEventListener("change",refreshBuilder);});
refreshBuilder();
$("copyBtn").addEventListener("click",function(){
 var e=buildEmail();copyText("Subject: "+e.subject+"\n\n"+e.body,$("copyMsg"));
});
function auditWelcome(extra){
 renderWelcome($("aThanksTitle"),$("aThanksText"),fName.value,fBiz.value,fPain.value,extra);
 $("auditThanks").hidden=false;
 setTimeout(function(){$("auditThanks").scrollIntoView({behavior:"smooth",block:"nearest"});},250);
}
$("auditSubmit").addEventListener("click",function(){
 var name=fName.value.trim(),biz=fBiz.value.trim(),email=fEmail.value.trim(),phone=fPhone.value.trim();
 var fInd=$("fIndustry")?$("fIndustry").value.trim():"",fBud=$("fBudget")?$("fBudget").value:"",fTim=$("fTimeline")?$("fTimeline").value:"",fSvc=fService?fService.value:"",fProj=fProject?fProject.value.trim():"";
 if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||!fSvc||!fProj||!fInd||!fBud||!fTim||!fGoal.value||!fPain.value){
  $("aError").textContent="Please add your name, business, valid email, WhatsApp number, service needed, project description, industry, budget, timeline, main goal and biggest challenge — that is how Iyanu categorises your enquiry and replies with the right audit first time.";
  var firstBad=!name?fName:!biz?fBiz:!validEmail(email)?fEmail:phone.replace(/[^0-9]/g,"").length<7?fPhone:!fSvc?fService:!fProj?fProject:!fInd?$("fIndustry"):!fBud?$("fBudget"):!fTim?$("fTimeline"):!fGoal.value?fGoal:fPain;
  if(firstBad)firstBad.focus();
  return;
 }
 $("aError").textContent="";
 var lead={source:"Free Revenue Audit request",name:name,email:email,phone:phone,biz:biz,
  site:fSite.value.trim(),
  industry:fInd+" · Service: "+fSvc+" · Project: "+fProj.slice(0,500)+" · Goal: "+fGoal.value+(fMsg.value.trim()?" · "+fMsg.value.trim().slice(0,300):""),
  challenge:fPain.value,revenue:"Prefer not to say",help:[fSvc],need:fProj,budget:fBud,timeline:fTim,interest:(window.__rsInterest||"Free Revenue Audit")};
 markEntered(lead);
 auditWelcome("Your Free Revenue Audit request is on its way — Iyanu reviews your website, visibility, conversion path and retention, then replies with one clear next step.");
 $("aWhatsApp").href=leadWhatsApp("Hi Iyanu, I just requested my Free Revenue Audit on the Revenue System site.",lead);
 sendLead(lead,$("aSaveMsg"),null,$("aWhatsApp"),sendBtn);
});
/* welcome message immediately on email-path submission too */
sendBtn.addEventListener("click",function(){
 auditWelcome("Your mail app should open with your Free Revenue Audit request ready — just press send there so it reaches Iyanu.");
});


/* ---------- analytics-ready hooks (no fake IDs) ----------
   Every key CTA/form carries data-analytics; clicks/submits dispatch a
   "rs:analytics" CustomEvent and push to window.dataLayer ONLY if a real
   analytics tool has created one. Paste a GA4/Clarity ID later and these
   events are ready to consume — nothing is sent anywhere today. */
function rsTrack(event,detail){
 var payload={event:event,page:(location.hash.replace("#","")||"home")};
 if(detail)Object.keys(detail).forEach(function(k){payload[k]=detail[k];});
 try{document.dispatchEvent(new CustomEvent("rs:analytics",{detail:payload}));}catch(e){}
 if(window.dataLayer&&typeof window.dataLayer.push==="function")window.dataLayer.push(payload);
}
document.addEventListener("click",function(e){
 var el=e.target.closest("[data-analytics],a[href*='wa.me/']");
 if(!el)return;
 var name=el.dataset.analytics||"cta_whatsapp";
 rsTrack(name,{location:el.dataset.analyticsLocation||"",label:(el.textContent||"").trim().slice(0,80)});
});
document.addEventListener("submit",function(e){
 rsTrack("form_submit",{form:e.target.id||"form"});
});

function prefillFromStored(pairs){
 var prev=storedLead(); if(!prev)return;
 pairs.forEach(function(p){var el=$(p[0]);if(el&&p[1]&&!el.value)el.value=p[1];});
}
document.addEventListener("click",function(e){
 var link=e.target.closest("[data-nav]"); if(!link)return;
 setTimeout(function(){
  var prev=storedLead(); if(!prev)return;
  prefillFromStored([["cName",prev.name],["cEmail",prev.email],["cPhone",prev.phone],["cBiz",prev.biz],
   ["ffName",prev.name],["ffEmail",prev.email],["ffPhone",prev.phone],["ffBiz",prev.biz],
   ["sfName",prev.name],["sfEmail",prev.email],["sfPhone",prev.phone],["sfBiz",prev.biz],
   ["mgName",prev.name],["mgEmail",prev.email],["mgPhone",prev.phone],["mgBiz",prev.biz]]);
 },60);
});

/* ---------- clinic landing: audit form into the same lead pipe ---------- */
(function(){
 var form=$("clinicForm"); if(!form)return;
 var prev=storedLead();
 if(prev){[["cName",prev.name],["cEmail",prev.email],["cPhone",prev.phone],["cBiz",prev.biz]]
  .forEach(function(p){var el=$(p[0]);if(el&&p[1]&&!el.value)el.value=p[1];});}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("cName").value.trim(),biz=$("cBiz").value.trim(),
      email=$("cEmail").value.trim(),phone=$("cPhone").value.trim(),
      challenge=$("cChallenge").value;
  if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||!challenge){
   $("cError").textContent="Please add your name, clinic name, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your clinic audit.";
   return;
  }
  $("cError").textContent="";
  var lead={source:"Physio/rehab clinic landing — Free Clinic Revenue Audit",
   name:name,email:email,phone:phone,biz:biz,site:$("cSite").value.trim(),
   industry:"Physiotherapy / rehab / sports-performance clinic",
   challenge:challenge,revenue:$("cRevenue").value||"Prefer not to say",
   help:["Free Revenue Audit","Email Marketing","Business Automation"]};
  markEntered(lead);
  renderWelcome($("cThanksTitle"),$("cThanksText"),name,biz,challenge,
   "Your Free Clinic Revenue Audit request is on its way — Iyanu reviews your booking path, follow-up and patient reactivation, then replies with one clear next step.");
  $("clinicThanks").hidden=false;
  rsTrack("form_clinic_audit_submit",{challenge:challenge});
  sendLead(lead,$("cSaveMsg"),$("cFallback"),$("cFallbackWa"),$("cFallbackMail"));
  setTimeout(function(){$("clinicThanks").scrollIntoView({behavior:"smooth",block:"nearest"});},250);
 });
})();

/* ---------- page cliniques (FR) : audit gratuit dans le même tuyau de leads,
   étiqueté source FR ; libellés français, valeurs de champs mappables
   (défi/revenu en anglais pour le tri qualified/nurture de la base) ---------- */
(function(){
 var form=$("clinicFrForm"); if(!form)return;
 var prev=storedLead();
 if(prev){[["frName",prev.name],["frEmail",prev.email],["frPhone",prev.phone],["frBiz",prev.biz]]
  .forEach(function(p){var el=$(p[0]);if(el&&p[1]&&!el.value)el.value=p[1];});}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("frName").value.trim(),biz=$("frBiz").value.trim(),
      email=$("frEmail").value.trim(),phone=$("frPhone").value.trim(),
      challenge=$("frChallenge").value;
  if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||!challenge){
   $("frError").textContent="Merci d'ajouter votre nom, le nom de la clinique, un e-mail valide, un numéro WhatsApp et votre plus grand défi, pour qu'Iyanu puisse vous répondre avec votre audit.";
   return;
  }
  $("frError").textContent="";
  var lead={source:"Page cliniques FR — Audit gratuit des revenus de la clinique (FR)",
   name:name,email:email,phone:phone,biz:biz,site:$("frSite").value.trim(),
   industry:"Clinique de kinésithérapie / rééducation / performance sportive (FR)",
   challenge:challenge,revenue:$("frRevenue").value||"Prefer not to say",
   help:["Free Revenue Audit","Email Marketing","Business Automation"]};
  markEntered(lead);
  var first=name.split(/\s+/)[0];
  $("frThanksTitle").textContent="Bienvenue dans The Revenue System, "+first+" — vous êtes entre de bonnes mains.";
  $("frThanksText").innerHTML=
   "<p>Merci de nous confier "+esc(biz)+". Vos informations restent privées, sans spam, et Iyanu examine personnellement chaque demande.</p>"+
   '<p class="wm-tip"><b>Votre premier gain en attendant :</b> envoyez un message simple et sincère à vos anciens patients avant de dépenser en nouvelle publicité — les personnes qui vous ont déjà fait confiance sont les plus faciles à faire revenir.</p>'+
   '<p class="wm-next"><b>La suite :</b> nous examinons votre parcours de rendez-vous, votre suivi et votre réactivation des patients, puis nous vous répondons sur WhatsApp ou par e-mail avec une prochaine étape claire et votre audit gratuit.</p>'+
   '<p class="wm-faster"><b>Envie d’aller plus vite ?</b> Écrivez à Iyanu sur WhatsApp : <a href="https://wa.me/2347040542213?text=Hi%20Iyanu%2C%20I%20found%20you%20through%20the%20Revenue%20System%20website." target="_blank" rel="noopener">https://wa.me/2347040542213</a></p>';
  $("clinicFrThanks").hidden=false;
  rsTrack("form_clinic_audit_fr_submit",{challenge:challenge});
  $("frSaveMsg").textContent="Envoi de vos coordonnées à Iyanu…";
  postLead(lead).then(function(ok){
   if(ok){$("frSaveMsg").textContent="✓ Vos coordonnées ont été envoyées à Iyanu — il examine personnellement chaque demande.";}
   else{
    $("frSaveMsg").textContent="Nous n'avons pas pu confirmer l'envoi à l'instant — un geste ci-dessous envoie vos coordonnées directement à Iyanu pour que rien ne soit perdu.";
    var lines=["Nom : "+name,"E-mail : "+email,"Téléphone/WhatsApp : "+phone,"Clinique : "+biz,
     "Site web : "+(lead.site||"pas encore"),"Défi principal : "+challenge,
     "Envoyé depuis : Page cliniques FR — audit gratuit"].join("\n");
    $("frFallbackWa").href=SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent("Bonjour Iyanu, voici mes coordonnées depuis la page cliniques du site Revenue System :\n\n"+lines);
    $("frFallbackMail").href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Revenue System (FR) — "+biz)+"&body="+encodeURIComponent("Bonjour Iyanu,\n\n"+lines+"\n\nMerci !");
    $("frFallback").hidden=false;
   }
  });
  setTimeout(function(){$("clinicFrThanks").scrollIntoView({behavior:"smooth",block:"nearest"});},250);
 });
})();


/* ---------- fitness + SaaS landings: audit forms into the same lead pipe,
   source-tagged in the industry field so the Sheet shows where they came from ---------- */
function wireNicheForm(cfg){
 var form=$(cfg.form); if(!form)return;
 var prev=storedLead();
 if(prev){[[cfg.name,prev.name],[cfg.email,prev.email],[cfg.phone,prev.phone],[cfg.biz,prev.biz]]
  .forEach(function(p){var el=$(p[0]);if(el&&p[1]&&!el.value)el.value=p[1];});}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$(cfg.name).value.trim(),biz=$(cfg.biz).value.trim(),
      email=$(cfg.email).value.trim(),phone=$(cfg.phone).value.trim(),
      challenge=$(cfg.challenge).value;
  if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||!challenge){
   $(cfg.error).textContent=cfg.errorText;return;
  }
  $(cfg.error).textContent="";
  var lead={source:cfg.source,name:name,email:email,phone:phone,biz:biz,
   site:$(cfg.site).value.trim(),industry:cfg.industry,
   challenge:challenge,revenue:$(cfg.revenue).value||"Prefer not to say",
   help:cfg.help};
  markEntered(lead);
  renderWelcome($(cfg.thanksTitle),$(cfg.thanksText),name,biz,challenge,cfg.welcomeExtra);
  $(cfg.thanks).hidden=false;
  rsTrack(cfg.event,{challenge:challenge});
  sendLead(lead,$(cfg.saveMsg),$(cfg.fallback),$(cfg.fallbackWa),$(cfg.fallbackMail));
  setTimeout(function(){$(cfg.thanks).scrollIntoView({behavior:"smooth",block:"nearest"});},250);
 });
}
wireNicheForm({form:"fitnessForm",name:"ffName",biz:"ffBiz",email:"ffEmail",phone:"ffPhone",
 site:"ffSite",challenge:"ffChallenge",revenue:"ffRevenue",error:"ffError",
 thanks:"fitnessThanks",thanksTitle:"ffThanksTitle",thanksText:"ffThanksText",
 saveMsg:"ffSaveMsg",fallback:"ffFallback",fallbackWa:"ffFallbackWa",fallbackMail:"ffFallbackMail",
 source:"Fitness coach landing — Free Fitness Revenue Audit",
 industry:"Fitness coaching — Free Fitness Revenue Audit (source: For Fitness Coaches landing)",
 help:["Free Revenue Audit","Website Design & Development","Email Marketing"],
 event:"form_fitness_audit_submit",
 errorText:"Please add your name, coaching business, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your fitness audit.",
 welcomeExtra:"Your Free Fitness Revenue Audit request is on its way — Iyanu reviews your positioning, program tiers, checkout path and client follow-up, then replies with one clear next step."});
wireNicheForm({form:"saasForm",name:"sfName",biz:"sfBiz",email:"sfEmail",phone:"sfPhone",
 site:"sfSite",challenge:"sfChallenge",revenue:"sfRevenue",error:"sfError",
 thanks:"saasThanks",thanksTitle:"sfThanksTitle",thanksText:"sfThanksText",
 saveMsg:"sfSaveMsg",fallback:"sfFallback",fallbackWa:"sfFallbackWa",fallbackMail:"sfFallbackMail",
 source:"SaaS / AI brand landing — Free SaaS Revenue Audit",
 industry:"SaaS / AI brand — Free SaaS Revenue Audit (source: For SaaS & AI Brands landing)",
 help:["Free Revenue Audit","Website Design & Development","Chatbots"],
 event:"form_saas_audit_submit",
 errorText:"Please add your name, product or company, a valid work email, WhatsApp number and your biggest challenge so Iyanu can reply with your SaaS audit.",
 welcomeExtra:"Your Free SaaS Revenue Audit request is on its way — Iyanu reviews your hero clarity, trial path, marketplace or pricing presentation and user follow-up, then replies with one clear next step."});

/* ---------- industry landings (e-commerce / local / creators): audit forms
   into the same lead pipe, source-tagged like fitness + SaaS ---------- */
wireNicheForm({form:"ecommerceForm",name:"ecName",biz:"ecBiz",email:"ecEmail",phone:"ecPhone",
 site:"ecSite",challenge:"ecChallenge",revenue:"ecRevenue",error:"ecError",
 thanks:"ecommerceThanks",thanksTitle:"ecThanksTitle",thanksText:"ecThanksText",
 saveMsg:"ecSaveMsg",fallback:"ecFallback",fallbackWa:"ecFallbackWa",fallbackMail:"ecFallbackMail",
 source:"E-commerce store landing — Free Store Revenue Audit",
 industry:"E-commerce store — Free Store Revenue Audit (source: For E-commerce Stores landing)",
 help:["Free Revenue Audit","Email Marketing","Business Automation"],
 event:"form_ecommerce_audit_submit",
 errorText:"Please add your name, store name, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your store audit.",
 welcomeExtra:"Your Free Store Revenue Audit request is on its way — Iyanu reviews your checkout path, abandoned-cart follow-up, repeat-purchase system and order communication, then replies with one clear next step."});
wireNicheForm({form:"localForm",name:"lsName",biz:"lsBiz",email:"lsEmail",phone:"lsPhone",
 site:"lsSite",challenge:"lsChallenge",revenue:"lsRevenue",error:"lsError",
 thanks:"localThanks",thanksTitle:"lsThanksTitle",thanksText:"lsThanksText",
 saveMsg:"lsSaveMsg",fallback:"lsFallback",fallbackWa:"lsFallbackWa",fallbackMail:"lsFallbackMail",
 source:"Local service business landing — Free Local Revenue Audit",
 industry:"Local service business — Free Local Revenue Audit (source: For Local Service Businesses landing)",
 help:["Free Revenue Audit","SEO & Online Visibility","Business Automation"],
 event:"form_local_audit_submit",
 errorText:"Please add your name, business name, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your local audit.",
 welcomeExtra:"Your Free Local Revenue Audit request is on its way — Iyanu reviews your local visibility, enquiry path, review flow and past-customer follow-up, then replies with one clear next step."});
wireNicheForm({form:"creatorsForm",name:"crName",biz:"crBiz",email:"crEmail",phone:"crPhone",
 site:"crSite",challenge:"crChallenge",revenue:"crRevenue",error:"crError",
 thanks:"creatorsThanks",thanksTitle:"crThanksTitle",thanksText:"crThanksText",
 saveMsg:"crSaveMsg",fallback:"crFallback",fallbackWa:"crFallbackWa",fallbackMail:"crFallbackMail",
 source:"Creator / channel landing — Free Creator Revenue Audit",
 industry:"Creator / channel — Free Creator Revenue Audit (source: For Creators & Channels landing)",
 help:["Free Revenue Audit","Faceless UGC / Commercial AI Videos","Lead Magnets"],
 event:"form_creators_audit_submit",
 errorText:"Please add your name, channel or brand, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your creator audit.",
 welcomeExtra:"Your Free Creator Revenue Audit request is on its way — Iyanu reviews your formats, posting system, capture path and offer, then replies with one clear next step."});


/* ---------- batch: apps / SaaS MVP / automotive / events / photography —
   audit forms into the same lead pipe, source-tagged ---------- */
wireNicheForm({form:"mobile-appsForm",name:"maName",biz:"maBiz",email:"maEmail",phone:"maPhone",
 site:"maSite",challenge:"maChallenge",revenue:"maRevenue",error:"maError",
 thanks:"mobile-appsThanks",thanksTitle:"maThanksTitle",thanksText:"maThanksText",
 saveMsg:"maSaveMsg",fallback:"maFallback",fallbackWa:"maFallbackWa",fallbackMail:"maFallbackMail",
 source:"Mobile App Development page — Free App Revenue Audit",
 industry:"Mobile app enquiry — Free App Revenue Audit (source: Mobile App Development page)",
 help:["Free Revenue Audit","Website Design & Development","Business Automation"],
 event:"form_mobile_apps_audit_submit",
 errorText:"Please add your name, business or app name, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your app audit.",
 welcomeExtra:"Your Free App Revenue Audit request is on its way — Iyanu reviews your retention loop, reminder moments and record-keeping, then replies with one clear next step."});
wireNicheForm({form:"saas-mvpForm",name:"smName",biz:"smBiz",email:"smEmail",phone:"smPhone",
 site:"smSite",challenge:"smChallenge",revenue:"smRevenue",error:"smError",
 thanks:"saas-mvpThanks",thanksTitle:"smThanksTitle",thanksText:"smThanksText",
 saveMsg:"smSaveMsg",fallback:"smFallback",fallbackWa:"smFallbackWa",fallbackMail:"smFallbackMail",
 source:"SaaS MVP Development page — Free SaaS MVP Audit",
 industry:"SaaS MVP enquiry — Free SaaS MVP Audit (source: SaaS MVP Development page)",
 help:["Free Revenue Audit","Website Design & Development","Chatbots"],
 event:"form_saas_mvp_audit_submit",
 errorText:"Please add your name, product or company, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your MVP audit.",
 welcomeExtra:"Your Free SaaS MVP Audit request is on its way — Iyanu reviews your money path from landing page to paid plan, then replies with one clear next step."});
wireNicheForm({form:"automotiveForm",name:"auName",biz:"auBiz",email:"auEmail",phone:"auPhone",
 site:"auSite",challenge:"auChallenge",revenue:"auRevenue",error:"auError",
 thanks:"automotiveThanks",thanksTitle:"auThanksTitle",thanksText:"auThanksText",
 saveMsg:"auSaveMsg",fallback:"auFallback",fallbackWa:"auFallbackWa",fallbackMail:"auFallbackMail",
 source:"Automotive services landing — Free Garage Revenue Audit",
 industry:"Automotive service business — Free Garage Revenue Audit (source: For Automotive Services landing)",
 help:["Free Revenue Audit","Email Marketing","Business Automation"],
 event:"form_automotive_audit_submit",
 errorText:"Please add your name, garage name, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your garage audit.",
 welcomeExtra:"Your Free Garage Revenue Audit request is on its way — Iyanu reviews your service reminders, past-driver follow-up and booking path, then replies with one clear next step."});
wireNicheForm({form:"eventsForm",name:"evName",biz:"evBiz",email:"evEmail",phone:"evPhone",
 site:"evSite",challenge:"evChallenge",revenue:"evRevenue",error:"evError",
 thanks:"eventsThanks",thanksTitle:"evThanksTitle",thanksText:"evThanksText",
 saveMsg:"evSaveMsg",fallback:"evFallback",fallbackWa:"evFallbackWa",fallbackMail:"evFallbackMail",
 source:"Events & conferences landing — Free Events Revenue Audit",
 industry:"Events / conferences business — Free Events Revenue Audit (source: For Events & Conferences landing)",
 help:["Free Revenue Audit","Website Design & Development","Email Marketing"],
 event:"form_events_audit_submit",
 errorText:"Please add your name, events company, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your events audit.",
 welcomeExtra:"Your Free Events Revenue Audit request is on its way — Iyanu reviews your event pages, registration path and past-delegate follow-up, then replies with one clear next step."});
wireNicheForm({form:"photographyForm",name:"phName",biz:"phBiz",email:"phEmail",phone:"phPhone",
 site:"phSite",challenge:"phChallenge",revenue:"phRevenue",error:"phError",
 thanks:"photographyThanks",thanksTitle:"phThanksTitle",thanksText:"phThanksText",
 saveMsg:"phSaveMsg",fallback:"phFallback",fallbackWa:"phFallbackWa",fallbackMail:"phFallbackMail",
 source:"Photography / creative portfolio landing — Free Portfolio Revenue Audit",
 industry:"Photographer / creative — Free Portfolio Revenue Audit (source: For Photographers & Creatives landing)",
 help:["Free Revenue Audit","Website Design & Development","Email Marketing"],
 event:"form_photography_audit_submit",
 errorText:"Please add your name, studio name, a valid email, WhatsApp number and your biggest challenge so Iyanu can reply with your portfolio audit.",
 welcomeExtra:"Your Free Portfolio Revenue Audit request is on its way — Iyanu reviews your galleries, enquiry path and past-client follow-up, then replies with one clear next step."});

/* ---------- scored checklists (MVP roadmap + clinic systems) ---------- */
function wireScoreChecklist(prefix,verdicts){
 var list=$(prefix+"List"); if(!list)return;
 var boxes=list.querySelectorAll("input[type=checkbox]"),total=boxes.length;
 function update(){
  var n=0; boxes.forEach(function(b){if(b.checked)n++;});
  $(prefix+"Score").textContent=n;
  $(prefix+"Bar").style.width=(total?Math.round(n/total*100):0)+"%";
  var v=verdicts[0];
  verdicts.forEach(function(pair){if(n>=pair[0])v=pair;});
  $(prefix+"Verdict").textContent=v[1];
 }
 boxes.forEach(function(b){b.addEventListener("change",update);});
 update();
}
wireScoreChecklist("mvp",[[0,"Tick what your product already has — your score and verdict appear here."],
 [1,"Early: the money path has gaps. The free audit orders the build so revenue validation starts first."],
 [4,"Halfway to revenue-ready. Close the billing, onboarding and follow-up gaps before adding features."],
 [6,"Nearly chargeable. The audit finds the last leaks between trial and paid plan."],
 [8,"Revenue-ready on paper — the audit stress-tests the path with fresh eyes."]]);
wireScoreChecklist("clinic",[[0,"Tick what your clinic already has — your score and verdict appear here."],
 [1,"Manual systems are costing bookings. The free clinic audit prioritises the fixes, booking to results."],
 [4,"Halfway there. Reminders, portal and reactivation are usually where the next income hides."],
 [6,"Strong system. The audit finds the remaining leaks between booking and rebooking."],
 [8,"MedX-grade on paper — the audit checks it all actually connects."]]);

/* ---------- case studies filter ---------- */
(function(){
 var grid=$("caseGrid"); if(!grid)return;
 var chips=document.querySelectorAll("[data-case-filter]");
 chips.forEach(function(chip){
  chip.addEventListener("click",function(){
   var f=chip.dataset.caseFilter,n=0;
   chips.forEach(function(c){c.setAttribute("aria-pressed",c===chip?"true":"false");});
   grid.querySelectorAll(".case-card").forEach(function(card){
    var show=f==="all"||card.dataset.caseGroup===f;
    card.hidden=!show; if(show)n++;
   });
   $("caseCount").textContent=f==="all"?"Showing all 32 case-study entries (30 projects plus editorial and AI video demo entries).":"Showing "+n+" case-study entr"+(n===1?"y":"ies")+" in this industry.";
  });
 });
})();

/* ---------- partner referral: same background pipe, source-tagged;
   terms are agreed per partner — no commission promised on the page ---------- */
wireWaitlist({form:"partnerForm",name:"ptName",biz:"ptBiz",email:"ptEmail",phone:"ptPhone",
 error:"ptError",thanks:"partnerThanks",thanksTitle:"ptThanksTitle",thanksText:"ptThanksText",
 saveMsg:"ptSaveMsg",fallback:"ptFallback",fallbackWa:"ptFallbackWa",fallbackMail:"ptFallbackMail",
 extra:function(){return $("ptReferred").value.trim()+" ("+$("ptRelation").value+")";},extraRequired:true,
 source:function(x){return "Partner referral — referring: "+x;},
 industry:function(x){return "Partner referral — referring "+x+" (source: Partner / Referral page)";},
 help:["Partner / Referral"],event:"form_partner_referral_submit",
 errorText:"Please add your name, your business, a valid email, WhatsApp number, the business you're referring and how you know them.",
 welcomeExtra:function(x){return "Thank you for the introduction — you're referring "+x+". Iyanu replies personally to agree partner terms in writing before that business is contacted, so your name is never used cold. They'll receive the same free, no-pressure audit as any prospect.";}});

/* ---------- GEO visibility checklist: live score + honest verdict ---------- */
(function(){
 var boxes=document.querySelectorAll("[data-geo]");
 if(!boxes.length)return;
 var scoreEl=$("geoScore"),barEl=$("geoBar"),verdictEl=$("geoVerdict");
 function update(){
  var n=0;boxes.forEach(function(b){if(b.checked)n++;});
  scoreEl.textContent=n;
  barEl.style.width=(n*10)+"%";
  verdictEl.textContent=
   n===0?"Tick what you already have — your score and verdict appear here.":
   n<=3?"Early days: AI assistants and local search have little to recommend yet. The foundations — profile, reviews, service pages — come first, and they're fast wins.":
   n<=6?"A real base to build on. The gaps are usually structured data, answer-first content and proof AI can quote — exactly what the free audit prioritises.":
   n<=9?"Strong visibility. Close the last gaps and add fresh, citable content on a rhythm so assistants keep choosing you.":
   "Excellent — you have the full checklist. Keep reviews and content fresh, and measure enquiries by source so it stays that way.";
 }
 boxes.forEach(function(b){b.addEventListener("change",update);});
 update();
})();

/* ---------- analytics sample dashboard: hand-drawn SVG from SAMPLE data.
   Clearly labelled on the page; never presented as client results. ---------- */
(function(){
 var NS="http://www.w3.org/2000/svg";
 function svgEl(tag,attrs){var el=document.createElementNS(NS,tag);
  Object.keys(attrs).forEach(function(k){el.setAttribute(k,attrs[k]);});return el;}
 function bars(hostId,data,fmt){
  var host=$(hostId);if(!host)return;
  var W=320,H=190,padB=30,padT=22,max=Math.max.apply(null,data.map(function(d){return d.v;}));
  var svg=svgEl("svg",{viewBox:"0 0 "+W+" "+H,role:"presentation","aria-hidden":"true"});
  var bw=(W/data.length)*0.58,gap=W/data.length;
  data.forEach(function(d,i){
   var h=((H-padB-padT)*d.v)/max,x=i*gap+(gap-bw)/2,y=H-padB-h;
   svg.appendChild(svgEl("rect",{x:x,y:y,width:bw,height:h,rx:5,fill:i===data.length-1?"#6EE7B7":"#10B981"}));
   var val=svgEl("text",{x:x+bw/2,y:y-6,"text-anchor":"middle",fill:"#F8FAFC","font-size":"12","font-weight":"700","font-family":"IBM Plex Mono,monospace"});
   val.textContent=fmt(d.v);svg.appendChild(val);
   var lab=svgEl("text",{x:x+bw/2,y:H-10,"text-anchor":"middle",fill:"#A9BED6","font-size":"11","font-family":"IBM Plex Mono,monospace"});
   lab.textContent=d.k;svg.appendChild(lab);
  });
  host.appendChild(svg);
 }
 function line(hostId,data,fmt){
  var host=$(hostId);if(!host)return;
  var W=320,H=190,padB=30,padT=22,padX=14;
  var max=Math.max.apply(null,data.map(function(d){return d.v;}))*1.15;
  var svg=svgEl("svg",{viewBox:"0 0 "+W+" "+H,role:"presentation","aria-hidden":"true"});
  var pts=data.map(function(d,i){
   var x=padX+(W-padX*2)*i/(data.length-1);
   var y=H-padB-((H-padB-padT)*d.v)/max;
   return [x,y,d];
  });
  var area="M"+pts[0][0]+","+(H-padB)+" "+pts.map(function(p){return "L"+p[0]+","+p[1];}).join(" ")+" L"+pts[pts.length-1][0]+","+(H-padB)+" Z";
  svg.appendChild(svgEl("path",{d:area,fill:"rgba(16,185,129,.22)"}));
  svg.appendChild(svgEl("path",{d:"M"+pts.map(function(p){return p[0]+","+p[1];}).join(" L"),fill:"none",stroke:"#6EE7B7","stroke-width":"3","stroke-linecap":"round","stroke-linejoin":"round"}));
  pts.forEach(function(p,i){
   svg.appendChild(svgEl("circle",{cx:p[0],cy:p[1],r:i===pts.length-1?5:3.5,fill:"#0B2545",stroke:"#6EE7B7","stroke-width":"2.5"}));
   if(i===pts.length-1||i===0){
    var val=svgEl("text",{x:p[0],y:p[1]-10,"text-anchor":"middle",fill:"#F8FAFC","font-size":"12","font-weight":"700","font-family":"IBM Plex Mono,monospace"});
    val.textContent=fmt(p[2].v);svg.appendChild(val);
   }
   var lab=svgEl("text",{x:p[0],y:H-10,"text-anchor":"middle",fill:"#A9BED6","font-size":"11","font-family":"IBM Plex Mono,monospace"});
   lab.textContent=p[2].k;svg.appendChild(lab);
  });
  host.appendChild(svg);
 }
 /* SAMPLE data — invented for shape only, labelled on the page */
 bars("dashTraffic",[
  {k:"Search",v:4620},{k:"Social",v:2980},{k:"Email",v:2140},
  {k:"Direct",v:1680},{k:"Referral",v:1060}],
  function(v){return (v/1000).toFixed(1)+"k";});
 line("dashLeads",[
  {k:"W1",v:9},{k:"W2",v:12},{k:"W3",v:11},{k:"W4",v:15},
  {k:"W5",v:14},{k:"W6",v:18},{k:"W7",v:17},{k:"W8",v:21}],
  function(v){return v;});
 bars("dashRepeat",[
  {k:"Jan",v:1980},{k:"Feb",v:2240},{k:"Mar",v:2610},
  {k:"Apr",v:2980},{k:"May",v:3410},{k:"Jun",v:4020}],
  function(v){return "$"+(v/1000).toFixed(1)+"k";});
})();


/* ---------- lead magnets: capture into the same pipe, then unlock ---------- */
(function(){
 var form=$("magnetForm"); if(!form)return;
 var MAGNETS={
  "retention-checklist":{label:"Customer Retention Checklist",help:["Lead Magnets","Email Marketing"]},
  "win-back-templates":{label:"Win-Back Email Templates",help:["Lead Magnets","Email Marketing"]},
  "revenue-leak-audit":{label:"Revenue Leak Audit Checklist",help:["Lead Magnets","Free Revenue Audit"]},
  "whatsapp-follow-up-scripts":{label:"WhatsApp Follow-Up Scripts",help:["Lead Magnets","Business Automation"]},
  "review-request-templates":{label:"Review-Request Templates",help:["Lead Magnets","Business Automation"]},
  "patient-reactivation-pack":{label:"Patient Reactivation Message Pack",help:["Lead Magnets","Email Marketing"]}
 };
 var prev=storedLead();
 if(prev){[["mgName",prev.name],["mgEmail",prev.email],["mgPhone",prev.phone],["mgBiz",prev.biz]]
  .forEach(function(p){var el=$(p[0]);if(el&&p[1]&&!el.value)el.value=p[1];});}
 function selectMagnet(id,scroll){
  id=MAGNETS[id]?id:"retention-checklist";
  $("magnetId").value=id;
  $("magnetSelectedLabel").textContent=MAGNETS[id].label;
  $("magnetWa").href=SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent("Hi Iyanu, please send me the free "+MAGNETS[id].label+".");
  document.querySelectorAll("[data-magnet-card]").forEach(function(c){
   c.setAttribute("aria-current",c.dataset.magnetCard===id?"true":"false");});
  if(scroll)$("magnet-capture").scrollIntoView({behavior:"smooth",block:"start"});
 }
 document.querySelectorAll("[data-magnet]").forEach(function(b){
  b.addEventListener("click",function(){selectMagnet(b.dataset.magnet,true);});
 });
 selectMagnet("retention-checklist",false);
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var id=$("magnetId").value,meta=MAGNETS[id]||MAGNETS["retention-checklist"];
  var name=$("mgName").value.trim(),biz=$("mgBiz").value.trim(),
      email=$("mgEmail").value.trim(),phone=$("mgPhone").value.trim();
  if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7){
   $("mgError").textContent="Please add your name, business name, a valid email and WhatsApp number — then your free tool unlocks instantly.";
   return;
  }
  $("mgError").textContent="";
  var lead={source:"Lead magnet: "+meta.label,name:name,email:email,phone:phone,biz:biz,
   site:"",industry:"Lead magnet download — "+meta.label,
   challenge:"No email marketing / retention system",revenue:"Prefer not to say",
   help:meta.help};
  markEntered(lead);
  renderWelcome($("mgThanksTitle"),$("mgThanksText"),name,biz,lead.challenge,
   "Your "+meta.label+" is unlocked below — read it here or download the printable copy.");
  $("magnetThanks").hidden=false;
  $("magnetUnlocked").hidden=false;
  document.querySelectorAll("[data-magnet-doc]").forEach(function(d){
   d.hidden=d.dataset.magnetDoc!==id;});
  rsTrack("form_lead_magnet_submit",{magnet:id});
  sendLead(lead,$("mgSaveMsg"),$("mgFallback"),$("mgFallbackWa"),$("mgFallbackMail"));
  setTimeout(function(){$("magnetUnlocked").scrollIntoView({behavior:"smooth",block:"start"});},300);
 });
 document.querySelectorAll("[data-magnet-download]").forEach(function(b){
  b.addEventListener("click",function(){
   var id=b.dataset.magnetDownload,meta=MAGNETS[id];
   var doc=document.querySelector('[data-magnet-doc="'+id+'"]');
   var text="REVENUE SYSTEM — "+(meta?meta.label.toUpperCase():id.toUpperCase())+"\n"+
    "Iyanu David Digital Revenue System · "+EMAIL+" · WhatsApp +234 704 054 2213\n\n"+
    (doc?doc.innerText.replace(/\n{3,}/g,"\n\n").trim():"")+
    "\n\n—\nWant this installed for your business? Get your Free Revenue Audit: "+EMAIL;
   var blob=new Blob([text],{type:"text/plain"});
   var a=document.createElement("a");a.href=URL.createObjectURL(blob);
   a.download=id+".txt";a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
   rsTrack("magnet_download",{magnet:id});
  });
 });
})();

/* ---------- digital products interest list + hire engineers waitlist:
   same background database pipe, source-tagged, honest fallback ---------- */
function wireWaitlist(cfg){
 var form=$(cfg.form); if(!form)return;
 var prev=storedLead();
 if(prev){[[cfg.name,prev.name],[cfg.biz,prev.biz],[cfg.email,prev.email],[cfg.phone,prev.phone]]
  .forEach(function(pr){var el=$(pr[0]);if(el&&pr[1]&&!el.value)el.value=pr[1];});}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$(cfg.name).value.trim(),biz=$(cfg.biz).value.trim(),
      email=$(cfg.email).value.trim(),phone=$(cfg.phone).value.trim();
  var extra=cfg.extra?cfg.extra():"";
  if(!name||!biz||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7||(cfg.extraRequired&&!extra)){
   $(cfg.error).textContent=cfg.errorText;return;
  }
  $(cfg.error).textContent="";
  var lead={source:cfg.source(extra),name:name,email:email,phone:phone,biz:biz,site:"",
   industry:cfg.industry(extra),challenge:"Other",revenue:"Prefer not to say",help:cfg.help};
  markEntered(lead);
  renderWelcome($(cfg.thanksTitle),$(cfg.thanksText),name,biz,lead.challenge,cfg.welcomeExtra(extra));
  $(cfg.thanks).hidden=false;
  rsTrack(cfg.event,{});
  sendLead(lead,$(cfg.saveMsg),$(cfg.fallback),$(cfg.fallbackWa),$(cfg.fallbackMail));
 });
}
document.querySelectorAll("[data-dp]").forEach(function(b){
 b.addEventListener("click",function(){
  var label=b.dataset.dp;
  $("dpProduct").value=label;$("dpSelectedLabel").textContent=label;
  $("dpWa").href=SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent("Hi Iyanu, please notify me when the "+label+" launches.");
  $("dp-capture").scrollIntoView({behavior:"smooth",block:"start"});
 });
});
wireWaitlist({form:"dpForm",name:"dpName",biz:"dpBiz",email:"dpEmail",phone:"dpPhone",
 error:"dpError",thanks:"dpThanks",thanksTitle:"dpThanksTitle",thanksText:"dpThanksText",
 saveMsg:"dpSaveMsg",fallback:"dpFallback",fallbackWa:"dpFallbackWa",fallbackMail:"dpFallbackMail",
 extra:function(){return $("dpProduct").value;},
 source:function(x){return "Digital product interest list: "+x;},
 industry:function(x){return "Digital product interest — "+x+" (source: Digital Products & Lead Magnets section)";},
 help:["Digital Products","Lead Magnets"],event:"form_digital_product_interest_submit",
 errorText:"Please add your name, business name, a valid email and WhatsApp number so we can notify you at launch.",
 welcomeExtra:function(x){return "You're on the interest list for the "+x+" — one launch message when it's ready, no spam. The six free lead magnets above are yours right now either way.";}});
wireWaitlist({form:"engForm",name:"engName",biz:"engBiz",email:"engEmail",phone:"engPhone",
 error:"engError",thanks:"engThanks",thanksTitle:"engThanksTitle",thanksText:"engThanksText",
 saveMsg:"engSaveMsg",fallback:"engFallback",fallbackWa:"engFallbackWa",fallbackMail:"engFallbackMail",
 extra:function(){return $("engRole").value+" — "+$("engNeed").value.trim();},extraRequired:true,
 source:function(x){return "Hire Engineers waitlist ("+x+")";},
 industry:function(x){return "Hire Engineers waitlist — "+x+" (source: Hire Engineers concept page)";},
 help:["Hire Engineers App"],event:"form_engineers_waitlist_submit",
 errorText:"Please add your role, name, business/portfolio name, a valid email, WhatsApp number and what you need built (or what you build).",
 welcomeExtra:function(x){return "You're on the Hire Engineers waitlist ("+x+"). It's a concept in build — one launch message when it opens, no spam. Need a build today? Iyanu builds now; the free audit is the fastest start.";}});


/* ---------- next batch: welcome-back, portfolio finder, booking ---------- */
function refreshWelcomeBack(){
 var box=$("welcomeBack");if(!box)return;
 var prev=storedLead();
 if(!prev||!prev.name){box.hidden=true;return;}
 var first=String(prev.name).trim().split(/\s+/)[0];
 $("wbTitle").textContent="Welcome back, "+first+" — you're in safe hands.";
 var ctx=((prev.challenge||"")+" "+(prev.industry||"")).toLowerCase(),next=null;
 if(/clinic|physio|rehab|patient|health/.test(ctx))
  next={nav:"sample-audit",scroll:null,label:"See a sample clinic audit →",text:"Your next step: read the sample clinic audit report to see exactly how Iyanu would rank your leaks — then book a call to start yours."};
 else if(/never return|retention|email marketing|buy once/.test(ctx))
  next={nav:"resources",scroll:"lead-magnets",label:"Free win-back templates →",text:"Your next step: grab the free win-back templates and send your first bring-them-back message this week — or book a call and Iyanu will build the sequence with you."};
 else if(/content|video|social/.test(ctx))
  next={nav:"videos",scroll:"video-ads-demos",label:"Watch the 10 DEMO videos →",text:"Your next step: watch the ten labelled DEMO videos, then book a call about a daily content system for your business."};
 else if(/convert|slow|outdated|website/.test(ctx))
  next={nav:"sample-proposal",scroll:null,label:"See a sample proposal →",text:"Your next step: see exactly what a proposal contains — Starter, Growth and Scale options with honest anchors — then book a call for your scope."};
 else
  next={nav:"resources",scroll:"leak-finder",label:"Revenue Leak Audit quiz →",text:"Pick up where you left off: score your revenue leaks in the 2-minute quiz, grab a free lead magnet, or book a call with Iyanu — no need to tell us about your business twice."};
 $("wbText").textContent=(prev.biz?"Good to see "+prev.biz+" again. ":"")+next.text;
 var firstBtn=box.querySelector(".wb-actions a");
 if(firstBtn){firstBtn.dataset.nav=next.nav;firstBtn.href='#'+next.nav;
  if(next.scroll)firstBtn.dataset.scroll=next.scroll;else delete firstBtn.dataset.scroll;
  firstBtn.textContent=next.label;}
 box.hidden=false;
}
refreshWelcomeBack();

/* portfolio search + type filter: all 32 entries (30 projects plus editorial and AI video demo entries), live count */
(function(){
 var entries=Array.prototype.slice.call(document.querySelectorAll("[data-work-entry]"));
 var search=$("workSearch"),filters=$("workFilters"),count=$("workCount"),none=$("workNone");
 if(!entries.length||!search||!filters)return;
 var CATS=[["all","All work"],["websites","Websites"],["automations","Automations"],
  ["ai-video","AI Video"],["branding","Branding"],["ui-motion","UI / Motion"],
  ["capability","Capability / Inspiration"]];
 var active="all";
 entries.forEach(function(el){
  el.dataset.workText=(el.textContent||"").toLowerCase().replace(/\s+/g," ");
 });
 function apply(){
  var q=search.value.trim().toLowerCase(),shown=0;
  entries.forEach(function(el){
   var types=(el.dataset.workType||"").split(/\s+/);
   var ok=(active==="all"||types.indexOf(active)!==-1)&&
          (!q||el.dataset.workText.indexOf(q)!==-1);
   el.hidden=!ok;if(ok)shown++;
  });
  document.querySelectorAll("[data-work-section]").forEach(function(el){
   el.hidden=!(active==="all"||active==="capability")||!!q;
  });
  count.textContent="Showing "+shown+" of "+entries.length+" portfolio entries (30 projects plus editorial and AI video demo entries)"+
   (active!=="all"?" in "+CATS.filter(function(c){return c[0]===active;})[0][1]:"")+
   (q?' matching "'+search.value.trim()+'"':"")+".";
  none.hidden=shown>0;
 }
 CATS.forEach(function(c){
  var b=document.createElement("button");b.type="button";b.className="filter";
  b.textContent=c[1];b.setAttribute("aria-pressed",c[0]==="all"?"true":"false");
  b.setAttribute("aria-label","Show "+c[1]+" portfolio entries");
  b.addEventListener("click",function(){
   active=c[0];
   filters.querySelectorAll(".filter").forEach(function(x){x.setAttribute("aria-pressed","false");});
   b.setAttribute("aria-pressed","true");apply();
  });
  filters.appendChild(b);
 });
 search.addEventListener("input",apply);
 var clear=$("workClear");
 if(clear)clear.addEventListener("click",function(){
  search.value="";active="all";
  filters.querySelectorAll(".filter").forEach(function(x,i){x.setAttribute("aria-pressed",i===0?"true":"false");});
  apply();search.focus();
 });
 apply();
})();

/* Book a Call request: same background lead pipe, source-tagged in the
   industry field (the Sheet's free-text column), honest confirmation copy,
   WhatsApp/email fallback so a request is never silently dropped. */
(function(){
 var form=$("bookForm");if(!form)return;
 var prev=storedLead();
 if(prev){[["bName",prev.name],["bBiz",prev.biz],["bEmail",prev.email],["bPhone",prev.phone]]
  .forEach(function(pr){var el=$(pr[0]);if(el&&pr[1]&&!el.value)el.value=pr[1];});}
 var dateEl=$("bDate"),today=new Date();
 dateEl.min=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");
 try{
  var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";
  var sel=$("bTz"),found=false;
  Array.prototype.forEach.call(sel.options,function(o){
   if(tz&&o.text.indexOf(tz)!==-1){sel.value=o.text;found=true;}
  });
  if(tz&&!found){
   var opt=document.createElement("option");
   opt.text=tz+" (detected)";opt.value=tz;sel.appendChild(opt);sel.value=tz;
  }
 }catch(e){}
 function summary(){
  return "Topic: "+($("bTopic").value||"—")+
   "\nPreferred: "+(dateEl.value||"—")+" at "+($("bTime").value||"—")+
   " ("+($("bTz").value||"timezone not chosen")+")"+
   "\nFlexibility: "+$("bFlex").value+
   ($("bNotes").value.trim()?"\nNotes: "+$("bNotes").value.trim():"");
 }
 function refreshWa(){
  var href=SITE_CONFIG.whatsappLink+"?text="+encodeURIComponent(
   "Hi Iyanu, I'd like to book a call.\n\n"+summary()+
   "\nName: "+$("bName").value.trim()+"\nBusiness: "+$("bBiz").value.trim());
  $("bookWaAlt").href=href;$("bookWaQuick").href=href;
 }
 ["bName","bBiz","bDate","bTime","bTz","bFlex","bTopic","bNotes"].forEach(function(id){
  $(id).addEventListener("input",refreshWa);$(id).addEventListener("change",refreshWa);
 });
 refreshWa();
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("bName").value.trim(),biz=$("bBiz").value.trim(),
      email=$("bEmail").value.trim(),phone=$("bPhone").value.trim(),
      date=dateEl.value,time=$("bTime").value,tz=$("bTz").value,topic=$("bTopic").value;
  var checks=[["bName",!!name],["bBiz",!!biz],["bEmail",validEmail(email)],
   ["bPhone",phone.replace(/[^0-9]/g,"").length>=7],["bDate",!!date&&date>=dateEl.min],
   ["bTime",!!time],["bTz",!!tz],["bTopic",!!topic]];
  var bad=null;
  checks.forEach(function(c){fieldCheck($(c[0]),c[1]);if(!c[1]&&!bad)bad=c[0];});
  if(bad){
   $("bError").textContent=date&&date<dateEl.min
    ?"That date has already passed — please choose a future date so Iyanu can confirm it."
    :"Please complete the starred fields: name, business, valid email, WhatsApp number, future date, time, timezone and topic.";
   $(bad).focus();return;
  }
  $("bError").textContent="";
  var challenge=/past customers/.test(topic)?"Customers buy once and never return"
   :/Automation/.test(topic)?"Missed follow-ups and enquiries"
   :/AI video/.test(topic)?"Need content, videos or social media"
   :/Website/.test(topic)?"Website doesn't convert visitors":"Other";
  var help=/membership/i.test(topic)?["Community Membership"]
   :/Pricing/.test(topic)?["Business Digital Consultation"]
   :/Automation/.test(topic)?["Business Automation","Chatbots"]
   :/AI video/.test(topic)?["Faceless UGC / Commercial AI Videos"]
   :/Website/.test(topic)?["Website Design & Development"]
   :/past customers/.test(topic)?["Email Marketing"]:["Free Revenue Audit"];
  var lead={source:"Book a Call request — "+topic+" — "+date+" "+time+" "+tz,
   name:name,email:email,phone:phone,biz:biz,site:"",
   industry:"Book a Call request — "+summary().replace(/\n/g," | "),
   challenge:challenge,revenue:"Prefer not to say",help:help};
  markEntered(lead);
  renderWelcome($("bThanksTitle"),$("bThanksText"),name,biz,challenge,
   "Your call request: "+date+" at "+time+" ("+tz+"), topic: "+topic+
   ". This is a request, not a confirmed booking — Iyanu personally confirms on WhatsApp or by email, or suggests the closest alternative.");
  $("bWhatsApp").href=leadWhatsApp("Hi Iyanu, I just requested a call on the Revenue System website. Please confirm:",lead);
  $("bookThanks").hidden=false;
  if(typeof rsTrack==="function")rsTrack("form_book_call_submit",{topic:topic});
  sendLead(lead,$("bSaveMsg"),$("bFallback"),$("bFallbackWa"),$("bFallbackMail"));
  $("bookThanks").scrollIntoView({behavior:"smooth",block:"center"});
 });
})();


/* Trust microcopy under lead forms + sample before/after slider. */
(function(){
 var note='By submitting, you agree to our <a href="#terms" data-nav="terms">Terms of Service</a>. Your details are handled as described in the <a href="#privacy" data-nav="privacy">Privacy Policy</a> — stored privately, never sold, opt out or request deletion any time by email or WhatsApp.';
 ["gateForm","clinicForm","clinicFrForm","fitnessForm","saasForm","ecommerceForm","localForm","creatorsForm","mobile-appsForm","saas-mvpForm","automotiveForm","eventsForm","photographyForm","partnerForm","memberForm","bookForm","magnetForm","dpForm","engForm","quizForm"].forEach(function(id){
  var f=$(id);if(!f||f.querySelector(".trust-note"))return;
  var p=document.createElement("p");p.className="trust-note";p.innerHTML=note;f.appendChild(p);
 });
 var auditBox=document.querySelector("#audit-builder .builder");
 if(auditBox&&!auditBox.querySelector(".trust-note")){
  var p2=document.createElement("p");p2.className="trust-note";p2.innerHTML=note;
  var thanks=$("auditThanks");
  if(thanks)auditBox.insertBefore(p2,thanks);else auditBox.appendChild(p2);
 }
 var range=$("wdBaRange"),stage=$("wdBaStage");
 if(range&&stage){
  var setBa=function(){stage.style.setProperty("--wdba",range.value+"%");};
  range.addEventListener("input",setBa);setBa();
 }
})();

/* counters when portfolio opens */
var origShow=showPage;
showPage=function(id,scroll){origShow(id,scroll);if(id==="work")runCounters();};
showPage(location.hash.replace("#","")||"home");
/* ---------- batch: integrations + proof filters ---------- */
function wireCardFilter(chipAttr,gridId,countId,cardAttr,allText,oneText,manyText){
 var grid=$(gridId); if(!grid)return;
 var chips=document.querySelectorAll("["+chipAttr+"]");
 chips.forEach(function(chip){
  chip.addEventListener("click",function(){
   var f=chip.getAttribute(chipAttr),n=0;
   chips.forEach(function(c){c.setAttribute("aria-pressed",c===chip?"true":"false");});
   grid.querySelectorAll(".case-card").forEach(function(card){
    var show=f==="all"||card.getAttribute(cardAttr)===f;
    card.hidden=!show; if(show)n++;
   });
   $(countId).textContent=f==="all"?allText:(n===1?oneText.replace("{n}",n):manyText.replace("{n}",n));
  });
 });
}
wireCardFilter("data-int-filter","intGrid","intCount","data-int-group","Showing all tools.","Showing {n} tool in this category.","Showing {n} tools in this category.");
wireCardFilter("data-proof-filter","proofGrid","proofCount","data-proof-group","Showing all 32 proof entries: 12 complete, live or real-workflow entries plus 20 labelled concepts, demos, showcases and references.","Showing {n} portfolio entry with this label.","Showing {n} portfolio entries with this label.");

/* ---------- batch: start-here router ---------- */
var PATHS={
 clinic:{title:"For clinics: fill the diary with patients you already treated.",leak:"The usual leak: a great first visit, then silence — no reminders, no check-in, no reactivation — so discharged patients drift to whoever ranks first on Google.",proof:"Closest proof: MedX, a radiology clinic platform handling 50+ appointments a day from booking to results, plus Peakflow Digital, a live U.S. healthcare SaaS page.",door:"clinics",doorLabel:"Open the For Clinics door",audit:"Clinic Revenue Audit",source:"Start Here — clinic path"},
 coach:{title:"For coaches: turn finished programs into renewals.",leak:"The usual leak: clients finish a program and disappear, because nobody invites them into the next tier, a maintenance offer, or back at the right moment.",proof:"Closest proof: Apoclu, a premium coaching platform with 3/6/12-month tiers ($1,500 / $2,400 / $3,600), e-commerce and a real client testimonial.",door:"fitness",doorLabel:"Open the For Fitness Coaches door",audit:"Fitness Revenue Audit",source:"Start Here — coach path"},
 saas:{title:"For SaaS & AI: activate trials, keep accounts.",leak:"The usual leak: visitors start trials that never activate, and lapsed users are never won back with a specific reason to return.",proof:"Closest proof: Dashform, an AI SaaS MVP with Gemini + ChatGPT, accounts, saved libraries and Stripe billing — plus the AgenticFlow 3D capability showcase.",door:"saas",doorLabel:"Open the For SaaS & AI door",audit:"SaaS Revenue Audit",source:"Start Here — SaaS path"},
 store:{title:"For stores: make the second order automatic.",leak:"The usual leak: first orders that never repeat — no post-purchase follow-up, no abandoned-checkout recovery, no win-back for lapsed buyers.",proof:"Closest proof: the n8n AI order automation you can watch run end to end, plus live store builds in the portfolio.",door:"ecommerce",doorLabel:"Open the For E-commerce door",audit:"Store Revenue Audit",source:"Start Here — store path"},
 creator:{title:"For creators: turn viewers into an audience you own.",leak:"The usual leak: one-off posts with no series format, no comment hook and no capture — views that never become followers, leads or sales.",proof:"Closest proof: ten labelled DEMO videos in the Video Library, plus seven live YouTube channels running as faceless systems.",door:"creators",doorLabel:"Open the For Creators door",audit:"Creator Revenue Audit",source:"Start Here — creator path"},
 app:{title:"For app builders: retention is reminders plus records.",leak:"The usual leak: downloads that never become habits, because the app gives users no timed reason to return and no record that grows more valuable over time.",proof:"Closest proof: CarKit, a complete iOS & Android digital garage at 6,000+ downloads and 160+ new users a week.",door:"mobile-apps",doorLabel:"Open Mobile App Development",audit:"App Revenue Audit",source:"Start Here — app path"},
 dealer:{title:"For trailer & equipment dealers: follow-up closes the gap.",leak:"The usual leak: buyers browse units, configure options and ask about financing — then one generic form, no categorisation by type, size, options or timeline, and manual follow-up that depends on memory.",proof:"Closest demo: Torque & Haul Motors, a labelled DEMO of an invented cars & dump trailer dealership — search, compare, finance calculator, reserve/test-drive, stock alerts and retention. Not a client, no sales claimed.",door:"trailer-dealers",doorLabel:"Open the Trailer & Equipment Dealers door",audit:"Dealer Revenue Audit",source:"Start Here — trailer dealer path",industry:"Trailer / cargo / equipment dealer"},
 launch:{title:"Launch Box: open with a system, grow with regulars.",leak:"The usual leak: a launch that opens with a website and hope — no capture, no follow-up, no retention — or orders rented back from a commission platform that owns your customers.",proof:"Honest label: the Launch Box is a scoped offer, not a client case study — Business track for local businesses, Marketplace track for takeaway/local ordering, web-based, no commission to us, Starter from $250 / Growth from $1,500 / Scale $3,000–$5,000, members save 30%.",door:"launch-box",doorLabel:"Open the Launch Box page",audit:"Launch Box Audit",source:"Start Here — Launch Box path",industry:"Launching / local ordering"},
 recruitment:{title:"For recruitment services: route employers and job seekers separately.",leak:"The usual leak: employer inquiries and people seeking work share one form, so neither gets the right questions, the right reply or follow-up timed to the hiring cycle.",proof:"Honest label: no recruitment client is claimed — the pattern is this site itself: forms ask who you are first, owners and job seekers get different doors, and non-buyers are never tagged qualified.",door:"recruitment",doorLabel:"Open the Recruitment & Staffing door",audit:"Recruitment Revenue Audit",source:"Start Here — recruitment path",industry:"Recruitment / staffing agency"}
};
function renderPath(key){
 var d=PATHS[key]||PATHS.clinic,box=$("pathDetail"); if(!box)return;
 document.querySelectorAll("[data-path]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.path===key?"true":"false");});
 box.innerHTML="<h3 style=\"font-size:26px;margin:0 0 10px\"></h3><p style=\"color:var(--muted);margin:0;max-width:52em\"></p><p style=\"margin:14px 0 0;font-weight:650\"></p>"+
 "<div class=\"path-steps\"><div><b>1 · Score your leaks (2 min)</b><p>The Revenue Leak Audit quiz ranks what is costing you money, worst first.</p></div>"+
 "<div><b>2 · Talk it through</b><p>Book a call and Iyanu personally confirms the fit — no pressure, honest scope.</p></div>"+
 "<div><b>3 · Get the free audit</b><p>A personal review with prioritised fixes in plain language, before you spend anything.</p></div></div>"+
 "<div class=\"hero-ctas\"></div>";
 box.querySelector("h3").textContent=d.title;
 box.querySelectorAll("p")[0].textContent=d.leak;
 box.querySelectorAll("p")[1].textContent=d.proof;
 var ctas=box.querySelector(".hero-ctas");
 function mk(label,nav,scroll,cls,extra){
  var a=document.createElement("a");a.className="btn "+cls;a.href='#'+nav;a.dataset.nav=nav;
  if(scroll)a.dataset.scroll=scroll; a.textContent=label;
  if(extra)Object.keys(extra).forEach(function(k){a.dataset[k]=extra[k];});
  ctas.appendChild(a);
 }
 mk(d.doorLabel+" →",d.door,null,"btn-primary");
 mk("Take the leak quiz","resources","leak-finder","btn-ghost");
 mk("Book a call","contact","book-a-call","btn-ghost");
 var auditExtra={auditSource:d.source,auditMsg:"Please include the "+d.audit+" for my business."};if(d.industry)auditExtra.auditIndustry=d.industry;
 mk("Get my free audit →","contact","audit-builder","btn-emerald",auditExtra);
}
document.querySelectorAll("[data-path]").forEach(function(b){b.addEventListener("click",function(){renderPath(b.dataset.path);});});
renderPath("clinic");

/* ---------- batch: press-kit copy buttons ---------- */
document.querySelectorAll("[data-copy-target]").forEach(function(btn){
 btn.addEventListener("click",function(){
  var el=$(btn.dataset.copyTarget); if(!el)return;
  var msg=btn.parentElement.querySelector(".copy-msg");
  copyText(el.value!==undefined?el.value:el.textContent.trim(),msg);
 });
});
document.querySelectorAll("[data-copy-hex]").forEach(function(btn){
 btn.addEventListener("click",function(){copyText(btn.dataset.copyHex,$("pressCopyMsg"));});
});

/* ---------- batch: sitewide search ---------- */
var SEARCH_INDEX=[];window.SEARCH_INDEX=SEARCH_INDEX;
var PAGE_KEYWORDS={
 "upgrade-finder":"upgrade finder next upgrade quiz roadmap what should i improve next year do now do next do later ranked impact website email automation seo video follow-up analytics loyalty reviews booking download print",
 "path-chooser":"path chooser not sure where to start i have an idea exploring free revenue audit revenue health score money leaks calculator maximize revenue",
 "start-here":"choose path clinic coach saas store creator app dealer trailer recruitment launch box begin router",
 "launch-box":"launch box business launch marketplace takeaway ordering direct ordering commission free vendor driver admin onboarding launch new business local business food delivery ordering system",
 "hvac-home-services":"hvac heating cooling air conditioning furnace heat pump home services emergency repair estimate maintenance plan tune-up crew recruitment subcontractor reviews follow-up retention coolcomfort demo",
 "trailer-dealers":"trailer dealer cargo trailer shed dealer equipment dealer portable buildings dump trailer utility trailer rentals repairs parts financing rent to own custom builds delivery quote follow-up torque haul demo dealership lot",
 "recruitment":"recruitment agency staffing employer inquiries job seeker hiring workers seasonal planning cycle structured inquiry farm workers",
 "integrations":"gohighlevel ghl kajabi n8n stripe whatsapp google sheets forms gmail youtube tiktok figma spline angular tailwind gemini chatgpt tools stack",
 "press-kit":"media press bio founder logo brand colours colors speaking podcast interview contra",
 "results":"proof testimonial apoclu outcomes evidence track record guarantee",
 "proof-by-service":"proof by service 17 services 17 proof projects capability demo concept personal project real client work every service category",
 "case-studies":"proof projects industries medx carkit dashform torque haul motors dealership dump trailer northgate private clinic savills concept estate agency property valuation viewings",
 "clinics":"physio physiotherapy rehab patients booking reminders",
 "fitness":"coach coaching apoclu programs renewal",
 "resources":"free tools quiz leak finder lead magnets templates checklist",
 "contact":"audit book call whatsapp email pricing quote",
 "pricing":"starter growth scale membership cost price packages roi",
 "videos":"ai video ads demo faceless ugc youtube shorts clinic salon plumbing coffee coaching revivephysio glowchair rapidfix aerobrew peakform commercial unboxing warehouse rave dj entertainment iyanu jett",
 "work":"portfolio projects medx carkit apoclu peakflow torque haul motors dealership cars dump trailer northgate private clinic demo savills concept estate agency property valuation velvet blade salon barber haircut fade booking deposits rebooking fix flourish trades home services quote stridewell physiotherapy physio clinic assessment",
 "blog":"articles retention win-back clinic automation faceless torque haul dealership dump trailer northgate private clinic savills concept estate agency valuation viewings velvet blade salon barber booking rebooking",
 "sample-audit":"sample audit report example fictional clinic leaks value framing priority order next step download printable scorecard vs audit",
 "onboarding":"onboarding checklist what happens after yes access assets brand goals timeline revisions payment milestones new client",
 "sample-proposal":"sample proposal example quote starter growth scale scope price milestones",
 "share-testimonial":"testimonial review feedback past client permission publish share your experience",
 "welcome-home":"welcome home new world values charter trust calm simplicity stupidity founder iyanu cool calm intelligent feel at home",
 "digital-products":"digital products course toolkit reactivation scorecard industry kit cohort founding price whatsapp order manual delivery kajabi templates win-back download",
 "ask-anything":"ask anything faq questions refund guarantee ai cost price too expensive no budget no time already have a website tried marketing outside nigeria trust payment how fast free audit includes excludes not technical who is it not for help answers",
 "founder-letter":"founder letter iyanu david cool calm intelligent simplicity stupidity values welcome trust signature",
 "reactivation-toolkit":"reactivation toolkit 47 founding sample chapter workbook sample win-back messages checklist whatsapp order manual delivery download templates",
 "industry-kits":"industry kits clinics salons restaurants ecommerce coaches templates 67 97 founding",
 "bring-customers-back-cohort":"bring customers back cohort course curriculum download print modules lessons schedule 197 founding sample lesson application apply source",
 "community":"community welcome circle calendar weekly rhythm office hours wins board industry pods membership",
 "value-vault":"value vault dashboard signup welcome start here bundles saved first win seven day plan matched challenge",
 "recommended-tools":"recommended tools affiliate gohighlevel systeme shopify n8n webflow hostinger kajabi disclosure commission tools guide",
 "trust-center":"trust center guarantees refunds privacy ai disclosure honesty policy values payments manual delivery whatsapp order"
};
PAGES.forEach(function(pg){
 SEARCH_INDEX.push({group:"Pages",title:pg.label,desc:(titles[pg.id]||pg.label),nav:pg.id,keys:(pg.id+" "+pg.label+" "+(PAGE_KEYWORDS[pg.id]||"")).toLowerCase()});
});
if(window.DEMOS)DEMOS.forEach(function(d){SEARCH_INDEX.push({group:"Demo Library",title:"DEMO: "+d.title,desc:(d.exactPrice?"Exact price ":"Starting from ")+window.rsDemoPriceLabel(d)+" · Members save 30% · "+d.biz,nav:"demos",scroll:"demo-card-"+d.slug,keys:(d.title+" "+d.biz+" "+d.industries.join(" ")+" "+d.goal+" "+d.service+" "+d.trend+" demo"+(d.exactPrice?" 1499 $1,499 exact price for sale":"")).toLowerCase()});});
SERVICES.forEach(function(sv){
 SEARCH_INDEX.push({group:"Services",title:sv.title,desc:sv.money||sv.problem||"",nav:"services",scroll:"service-"+sv.id,keys:(sv.title+" "+(sv.problem||"")+" "+(sv.items||[]).join(" ")).toLowerCase()});
});
SERVICE_PROOF.forEach(function(p){
 var svc=SERVICES.filter(function(x){return x.id===p.id;})[0]||{title:p.id};
 SEARCH_INDEX.push({group:"Proof by Service",title:svc.title+" proof — "+p.title,desc:p.label+" · "+p.built,nav:"proof-by-service",scroll:"proof-"+p.id,keys:(svc.title+" proof project capability "+p.label+" "+p.title+" "+p.built+" "+p.features.join(" ")).toLowerCase()});
});
PORTFOLIO.forEach(function(pr){
 if(!pr||!pr.title)return;
 SEARCH_INDEX.push({group:"Portfolio",title:pr.title,desc:pr.result||pr.desc||"",nav:"work",scroll:pr.scroll||("repo-"+pr.repo),keys:(pr.title+" "+(pr.cat||"")+" "+(pr.desc||"")+" "+(pr.meta||[]).join(" ")).toLowerCase()});
});
BLOG_POSTS.forEach(function(bp){
 SEARCH_INDEX.push({group:"Blog",title:bp.title,desc:bp.desc,nav:"blog",article:bp.slug,keys:(bp.title+" "+bp.cat+" "+bp.desc).toLowerCase()});
});
[["GoHighLevel (GHL)","int-gohighlevel","crm pipeline funnel calendar review"],
["Kajabi","int-kajabi","course membership coaching checkout"],
["n8n","int-n8n","automation workflow orders ai agent"],
["Google Sheets","int-google-sheets","private records dashboard"],
["Google Forms","int-google-forms","capture form responses"],
["Gmail","int-gmail","email notifications follow-up"],
["Stripe","int-stripe","payments subscriptions billing dashform"],
["WhatsApp","int-whatsapp","messaging chat handoff reminders"],
["YouTube","int-youtube","channels faceless video ads"],
["TikTok","int-tiktok","short form ugc"],
["X","int-x","social posts dm"],
["Facebook","int-facebook","page community messenger"],
["Figma","int-figma","design ux ui monokai p world carkit"],
["Spline","int-spline","3d robot agenticflow"],
["Angular","int-angular","front end app agenticflow"],
["Tailwind CSS","int-tailwind","css responsive agenticflow"],
["Gemini AI","int-gemini","ai generation dashform"],
["ChatGPT AI","int-chatgpt","ai copy chatbot dashform"]].forEach(function(t){
 SEARCH_INDEX.push({group:"Integrations",title:t[0],desc:"Tool I build with — what it connects and what it earns",nav:"integrations",scroll:t[1],keys:(t[0]+" "+t[2]).toLowerCase()});
});
[["Digital Products","Bring-Customers-Back Scorecard (Free)","12 questions, score out of 24, weakest leaks named, downloadable report","digital-products","scorecard","scorecard free quiz score bring customers back leak report download print"],
["Digital Products","Reactivation Toolkit — $47 founding","Full contents, sample chapter, workbook sample, 12 win-back messages (3 in full), WhatsApp order + manual delivery","reactivation-toolkit",null,"toolkit reactivation win-back templates 47 founding sample chapter workbook whatsapp order manual delivery checklist"],
["Digital Products","Toolkit workbook sample — download / print","Exercise 1: count past customers, estimate return value, permission check","reactivation-toolkit","toolkit-workbook-sample","toolkit workbook sample download print pdf exercise past customers"],
["Digital Products","Cohort curriculum — download / print","Six modules, outcomes, schedule concept and founding application","bring-customers-back-cohort","cohort-curriculum-doc","cohort curriculum download print pdf modules application"],
["Digital Products","Cohort founding application","Source-tagged application — pay nothing today, $197 founding if accepted","bring-customers-back-cohort","cohort-application","cohort application apply founding source waitlist"],
["Trust & legal","Trust Center — guarantees, refunds, privacy, AI","Honesty guarantee, refunds before payment, manual delivery, privacy, AI disclosure, values","trust-center",null,"trust center guarantee refund privacy ai disclosure honesty values payments delivery"],
["Digital Products","Toolkit sample chapter — read free","Chapter 1: Start with people who already said yes","reactivation-toolkit","toolkit-sample-chapter","sample chapter toolkit read free preview"],
["Digital Products","Industry Kits — $67–$97 founding","Clinics, salons, restaurants, e-commerce, coaches — template previews","industry-kits",null,"industry kit clinic salon restaurant ecommerce coach templates"],
["Digital Products","Clinics Kit — template preview","Patient recall map, maintenance invitation, privacy checklist","industry-kits","kit-clinics","clinics kit patient recall physio dental template"],
["Digital Products","Salons Kit — template preview","Rebooking cycles, due-date nudge, chair-fill scripts","industry-kits","kit-salons","salons kit rebooking barber beauty template"],
["Digital Products","Restaurants Kit — template preview","Regulars map, quiet-night invitation, direct orders","industry-kits","kit-restaurants","restaurants kit regulars reorder cafe template"],
["Digital Products","E-commerce Kit — template preview","Repeat purchase, replenishment, VIP early access","industry-kits","kit-ecommerce","ecommerce kit repeat purchase store replenishment template"],
["Digital Products","Coaches Kit — template preview","Renewal bridge, alumni check-in, cohort fills","industry-kits","kit-coaches","coaches kit renewal alumni fitness business coach template"],
["Digital Products","Bring Customers Back Cohort — $197 founding","6 modules, schedule concept, sample lesson, who it is for","bring-customers-back-cohort",null,"cohort course bring customers back 197 founding curriculum modules waitlist"],
["Free tools","Revenue Intelligence — Today's Insight & daily archive","200 sourced insights labelled Forecast/Trend/Opportunity across 10 categories ; search, filters, save for later, daily email signup","revenue-intelligence",null,"revenue intelligence daily insight forecast trend opportunity ideas 2027 archive"],
["Free tools","Upgrade Finder — 2-minute quiz & roadmap","12 questions; Your Next Upgrades ranked by income impact with service, demo, price and 30/90/365-day roadmap","upgrade-finder",null,"upgrade finder quiz roadmap next upgrade improve ranked download print"],
["New World","Founder Letter — Don't Take My Simplicity For Stupidity","Iyanu David: cool, calm, intelligent — values and welcome","founder-letter",null,"founder letter iyanu simplicity stupidity cool calm intelligent values"],
["New World","Values Charter — 7 promises","Honesty over hype, clear prices, no pressure, calm growth","welcome-home","values-charter","values charter trust promises honesty simplicity"],
["New World","Ask Anything — refunds, AI, cost, who it's not for","Every question answered calmly","ask-anything",null,"faq refund guarantee ai cost price questions"],
["Community","Community calendar — weekly rhythm","Build-along, industry pods, office hours, wins, calm letter","community","community-calendar","community calendar weekly rhythm office hours pods wins schedule"],
["Community","Welcome Circle (free door) — join here","Free community: Saturday calm growth letter, industry pod, wins","community","welcome-circle","welcome circle free community join signup pod"],
["Industry doors","Trailer, Cargo & Equipment Dealers — categorised inquiries & quote follow-up","Unit-level inquiries by type, size, options, financing and timeline; not-ready nurture; post-delivery parts and service retention; Torque & Haul labelled DEMO","trailer-dealers",null,"trailer dealer cargo trailer shed dealer equipment dealer portable building dump trailer financing rent to own custom build delivery rentals repairs parts torque haul"],
["Industry doors","Before/after inquiry system — generic form vs categorised follow-up","Illustrative diagram: specific inquiry, categorised by need, budget and timeline, follow-up cadence, retention offers. No results claimed","trailer-dealers","dealer-before-after","before after system diagram generic form categorisation follow-up cadence retention offers illustrative"],
["Industry doors","Recruitment & Staffing — employer vs job-seeker routing","Dedicated employer door, structured inquiry, seasonal planning-cycle nurture; job seekers routed kindly and separately","recruitment",null,"recruitment agency staffing employer inquiries job seeker hiring workers seasonal planning cycle"],
 ["Launch Box","Revenue System Launch Box — Business & Marketplace tracks","Business Launch Box for local businesses and Marketplace Launch Box for takeaway/local ordering: customer, vendor, driver and admin web views, no commission to us, Starter from $250 / Growth from $1,500 / Scale $3,000-$5,000, members save 30%","launch-box",null,"launch box business marketplace takeaway ordering commission vendor driver"],
 ["Launch Box","Launch Box packages — Starter, Growth, Scale compared","Included vs not included, running costs named before commitment, DIY vs Launch Box vs agency, deliverables checklist","launch-box","lb-packages","launch box packages starter growth scale included not included running costs diy agency"],
 ["Launch Box","Commission estimator — illustrative example only","Orders/week, average order and commission avoided minus your own fees. Example only, not a forecast","launch-box","lb-estimator","estimator commission saved orders takeaway marketplace fees illustrative"],
["Free tools","Scorecard vs Free Audit vs sample audit — which free thing is for you?","Who each is for, what you get, and the next step. Free means insight only; building from $250","contact","lead-magnet-clarity","scorecard vs free audit vs sample audit which free difference lead magnet clarity"]
].forEach(function(r){SEARCH_INDEX.push({group:r[0],title:r[1],desc:r[2],nav:r[3],scroll:r[4],keys:(r[1]+" "+r[2]+" "+r[5]).toLowerCase()});});

/* Batch 58: audit-delivery entry pushed during initial index build,
   before searchOverlay/renderSearch/openSearch first count or render (313). */
if(!SEARCH_INDEX.some(function(it){return it.scroll==="audit-delivery";}))SEARCH_INDEX.push({group:"Pages",title:"What happens next — audit delivery",desc:"After you send the Free Revenue Audit form: safe-hands confirmation, Iyanu reviews personally, your audit delivered on WhatsApp or email, then your choice of next step. No invented response-time promise.",nav:"contact",scroll:"audit-delivery",boost:6,keys:"audit delivery what happens next after form send submit free revenue audit delivered whatsapp email confirmation personal review next step sample audit qualified fast lane"});
var searchOverlay=$("searchOverlay"),searchInput=$("searchInput"),searchResults=$("searchResults"),searchActive=-1,searchItems=[];
function openSearch(){
 if(!searchOverlay)return;
 searchOverlay.hidden=false;document.body.classList.add("gate-open");
 searchInput.value="";renderSearch("");
 setTimeout(function(){searchInput.focus();searchInput.select();},30);
}
function closeSearch(){
 if(!searchOverlay)return;
 searchOverlay.hidden=true;var g=$("welcomeDialog");if(!g||g.hidden)document.body.classList.remove("gate-open");
 if(searchInput){searchInput.setAttribute("aria-expanded","false");searchInput.removeAttribute("aria-activedescendant");}
 var b=$("searchOpen"); if(b)b.focus();
}
var SEARCH_SYNONYMS={
 hvac:["hvac","heating","cooling","furnace","coolcomfort"],heating:["heating","hvac","furnace","coolcomfort"],cooling:["cooling","hvac","air conditioning","coolcomfort"],furnace:["furnace","heating","hvac"],
 salon:["salon","barber","barbershop","hair","velvet"],barber:["barber","barbershop","salon","haircut","velvet"],
 barbershop:["barbershop","barber","salon","velvet"],haircut:["haircut","barber","salon","fade","velvet"],
 hair:["hair","salon","barber","velvet"],fade:["fade","barber","haircut","velvet"],stylist:["stylist","salon","velvet"],
 clinic:["clinic","physio","physiotherapy","patient","medical","northgate"],
 physio:["physio","physiotherapy","clinic","rehab","patient"],physiotherapy:["physiotherapy","physio","clinic","rehab"],
 rehab:["rehab","physio","clinic","patient"],dentist:["dental","dentist","clinic","hygiene"],
 dental:["dental","dentist","clinic","hygiene"],doctor:["clinic","medical","patient","northgate"],
 gp:["clinic","medical","patient","northgate"],patient:["patient","clinic","physio","recall"],
 patients:["patient","clinic","physio","recall"],vet:["pet","paw","vet"],pet:["pet","paw"],
 restaurant:["restaurant","cafe","takeaway","food","ordering"],cafe:["cafe","restaurant","takeaway","food"],
 takeaway:["takeaway","ordering","marketplace","launch box"],food:["food","restaurant","takeaway","ordering"],
 plumber:["plumbing","plumber","home services"],boiler:["boiler","heating","hvac","home services"],aircon:["hvac","home services","maintenance plan"],roofer:["roofing","home services","repairs"],roofing:["roofing","home services","repairs"],handyman:["handyman","home services","repairs","northstar","fix flourish"],flourish:["fix flourish","home services","trades","quote"],stridewell:["stridewell","physiotherapy","physio","clinic","assessment"],plumbing:["plumbing","plumber","home services"],
 electrician:["electrician","home services","repairs"],gym:["fitness","coach","apoclu"],
 fitness:["fitness","coach","apoclu"],coach:["coach","coaching","fitness"],
 estate:["estate","property","savills","valuation","viewing"],property:["property","estate","savills","valuation"],
 realtor:["estate","property","savills"],dealer:["dealer","dealership","trailer","torque"],
 car:["car","dealership","torque","vehicle"],cars:["car","dealership","torque","vehicle"],
 booking:["booking","book","appointment","rebooking","deposit"],bookings:["booking","appointment","rebooking"],
 appointment:["appointment","booking","reminder"],appointments:["appointment","booking","reminder"],
 deposit:["deposit","booking","events"],deposits:["deposit","booking","events"],
 noshow:["cancellation","reminder","deposit","waitlist","booking"],
 rebooking:["rebooking","rebook","reminder","salon","recall"],rebook:["rebook","rebooking","reminder","recall"],
 recall:["recall","rebooking","clinic","dental"],reminder:["reminder","booking","rebooking"],
 reminders:["reminder","booking","rebooking"],marketplace:["marketplace","launch box","vendor","ordering","takeaway"],
 vendor:["vendor","marketplace","launch box"],cancel:["cancel","cancellation","membership","refund","trust"],
 cancellation:["cancellation","cancel","waitlist","membership"],price:["price","pricing","cost","starter"],
 cost:["cost","price","pricing","starter"],cheap:["price","pricing","starter","membership"],
 whatsapp:["whatsapp","contact"],website:["website","web","site"],seo:["seo","google","visibility"],
 hotel:["hotel","hospitality","booking"],shop:["store","ecommerce","shopify","retail"],
 store:["store","ecommerce","shopify"],timeline:["timeline","process","onboarding"],
 membership:["membership","member","community","30%"],
 ac:["hvac","coolcomfort","air conditioning"],thermostat:["hvac","coolcomfort"],duct:["hvac","coolcomfort","ductwork"],
 heatpump:["hvac","heating","coolcomfort"],locksmith:["home services","northstar","repairs"],
 cleaning:["home services","cleaning","northstar"],cleaner:["home services","cleaning"],
 mechanic:["automotive","garage","torque"],garage:["automotive","torque","repairs"],
 tyre:["automotive","torque"],tire:["automotive","torque"],landscaping:["home services","northstar"],
 pest:["home services","northstar"],removals:["home services","logistics"],moving:["home services","logistics"],
 lawyer:["professional","consultation"],accountant:["professional","consultation"],
 photographer:["photography","portfolio"],photography:["photography","portfolio"],
 wedding:["events","photography","booking"],bakery:["restaurant","food","ordering"],
 coffee:["restaurant","cafe","food"],catering:["restaurant","events","food"],
 florist:["retail","shop","ecommerce"],furniture:["retail","shop","ecommerce"],
 chiropractor:["clinic","physio","patient"],optician:["clinic","patient","northgate"],
 pharmacy:["clinic","health","patient"],tutor:["education","coaching","course"],
 childcare:["booking","reminder","community"],nursery:["booking","reminder","community"],member:["member","membership","community"]};
function searchContains(hay,t){
 if(t.length<=3)return new RegExp("(^|[^a-z0-9])"+t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z0-9]|$)").test(hay);
 return hay.indexOf(t)!==-1;
}
function renderSearch(q){
 q=(q||"").trim().toLowerCase().replace(/\bno[-\s]?shows?\b/g,"noshow").replace(/\bre[-\s]?book(ing)?\b/g,"rebooking");
 searchActive=-1;searchItems=[];
 var terms=q?q.split(/\s+/):[];
 var hits=SEARCH_INDEX.filter(function(it){
  var hay=(it.title+" "+it.keys).toLowerCase().replace(/[-_]/g," ");
  return terms.every(function(t){
   var variants=SEARCH_SYNONYMS[t]||[t];
   return variants.some(function(v){return searchContains(hay,v);});
  });
 }).map(function(it){
  var score=0;terms.forEach(function(t){
   if(it.title.toLowerCase().indexOf(t)===0)score+=3;
   else if(it.title.toLowerCase().indexOf(t)!==-1)score+=2;else score+=1;});
  return {it:it,score:score+(it.boost||0)};
 }).sort(function(a,b){return b.score-a.score;});
 var seenDest={},deduped=[];
 hits.forEach(function(x){
  var it=x.it;
  var key=String(it.title||"").trim().toLowerCase()+"|"+(it.nav||"")+"|"+(it.article||it.scroll||"");
  if(seenDest[key])return;
  seenDest[key]=1;deduped.push(it);
 });
 var totalHits=deduped.length;
 hits=deduped.slice(0,q?36:18);
 searchResults.innerHTML="";
 if(searchInput){searchInput.setAttribute("aria-expanded",hits.length?"true":"false");searchInput.removeAttribute("aria-activedescendant");}
 if(totalHits>0){var scount=document.createElement("p");scount.className="search-count";scount.textContent=q?("Showing "+hits.length+" of "+totalHits+" result"+(totalHits===1?"":"s")+" for \u201c"+q+"\u201d"+(totalHits>hits.length?" — keep typing to narrow it down.":".")):("Showing "+hits.length+" of "+totalHits+" results — start typing to narrow it down.");searchResults.appendChild(scount);}
 if(!hits.length){
  searchResults.innerHTML="<div class=\"search-empty\">Showing 0 of 0 results for \u201c"+q+"\u201d. No matches for that yet. Try “salon”, “physio”, “dentist”, “booking”, “deposit”, “no-show”, “marketplace” or “pricing” — or ask the Revenue Assistant in chat.</div>";
  return;
 }
 var groupOrder=["Pages","Digital Products","New World","Community","Demo Library","Services","Proof by Service","Portfolio","Blog","Integrations","Free tools","Trust & legal"];
 hits.forEach(function(h){if(groupOrder.indexOf(h.group)===-1)groupOrder.push(h.group);});
 groupOrder.forEach(function(group){
  var inGroup=hits.filter(function(h){return h.group===group;});
  if(!inGroup.length)return;
  var wrap=document.createElement("div");wrap.className="search-group";
  var h=document.createElement("h3");h.textContent=group;wrap.appendChild(h);
  inGroup.forEach(function(hit){
   var b=document.createElement("button");b.type="button";b.className="search-item";b.setAttribute("role","option");b.id="search-item-"+searchItems.length;b.setAttribute("aria-selected","false");
   var bold=document.createElement("b");bold.textContent=hit.title;
   var span=document.createElement("span");span.textContent=hit.desc;
   b.appendChild(bold);b.appendChild(span);
   b.addEventListener("click",function(){goSearch(hit);});
   wrap.appendChild(b);searchItems.push({el:b,hit:hit});
  });
  searchResults.appendChild(wrap);
 });
}
function goSearch(hit){
 closeSearch();
 if(hit.scroll&&(hit.nav==="demos"||hit.nav==="work")){
  var target=document.getElementById(hit.scroll);
  if(!target||target.hidden){
   if(hit.nav==="demos"){
    var ds=$("demoSearch");if(ds)ds.value="";
    ["demoFSize","demoFIndustry","demoFGoal","demoFService","demoFPrice"].forEach(function(id){var f=$(id);if(f)f.value="";});
    if(ds)ds.dispatchEvent(new Event("input",{bubbles:true}));
   }else{
    var ws=$("workSearch");
    if(ws){ws.value="";ws.dispatchEvent(new Event("input",{bubbles:true}));}
    var allBtn=document.querySelector("#workFilters .filter");if(allBtn)allBtn.click();
   }
  }
 }
 var dest=hit.article?("#blog/"+hit.article):destHash(hit.nav,hit.scroll||null);
 if(location.hash!==dest)history.pushState(null,"",dest);
 showPage(hit.nav,hit.article?("article-"+hit.article):(hit.scroll||null));
}
function setSearchActive(i){
 if(!searchItems.length)return;
 searchActive=(i+searchItems.length)%searchItems.length;
 searchItems.forEach(function(x,j){x.el.classList.toggle("active",j===searchActive);x.el.setAttribute("aria-selected",j===searchActive?"true":"false");});
 if(searchInput)searchInput.setAttribute("aria-activedescendant",searchItems[searchActive].el.id);
 searchItems[searchActive].el.scrollIntoView({block:"nearest"});
}
if($("searchOpen"))$("searchOpen").addEventListener("click",openSearch);
if($("searchClose"))$("searchClose").addEventListener("click",closeSearch);
if(searchOverlay)searchOverlay.addEventListener("click",function(e){if(e.target===searchOverlay)closeSearch();});
if(searchInput)searchInput.addEventListener("input",function(){renderSearch(searchInput.value);});
document.addEventListener("keydown",function(e){
 var tag=(e.target&&e.target.tagName)||"";
 var typing=tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(e.target&&e.target.isContentEditable);
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();searchOverlay.hidden?openSearch():closeSearch();return;}
 if(e.key==="/"&&!typing&&searchOverlay.hidden){e.preventDefault();openSearch();return;}
 if(searchOverlay.hidden)return;
 if(e.key==="Escape"){e.preventDefault();closeSearch();}
 else if(e.key==="ArrowDown"){e.preventDefault();setSearchActive(searchActive+1);}
 else if(e.key==="ArrowUp"){e.preventDefault();setSearchActive(searchActive-1);}
 else if(e.key==="Enter"&&searchItems.length){
  if(e.target!==searchInput&&!(searchResults&&searchResults.contains(e.target)))return;
  e.preventDefault();goSearch(searchItems[Math.max(searchActive,0)].hit);
 }
});


/* ---------- generic focus trap for aria-modal dialogs ---------- */
(function(){
 var lastOutside=null,lastOutsideAt=0,openers={},suppressReturnUntil=0;
 function modalOf(el){return el&&el.closest?el.closest('[aria-modal="true"]'):null;}
 function isCloseControl(el){
  var label=((el.id||"")+" "+(el.className||"")+" "+((el.getAttribute&&el.getAttribute("aria-label"))||"")+" "+(el.textContent||"")).toLowerCase();
  return /close|dismiss|no thanks|keep browsing/.test(label);
 }
 document.addEventListener("focusin",function(e){
  if(!modalOf(e.target)){lastOutside=e.target;lastOutsideAt=Date.now();}
 });
 document.addEventListener("click",function(e){
  var t=e.target&&e.target.closest?e.target.closest("a,button"):null;
  if(!t)return;
  if(!modalOf(t)){lastOutside=t;lastOutsideAt=Date.now();}
  else if(!isCloseControl(t))suppressReturnUntil=Date.now()+500;
 },true);
 function visibleModals(){
  return Array.prototype.filter.call(document.querySelectorAll('[aria-modal="true"]'),function(m){return !m.hidden;});
 }
 function focusables(m){
  return Array.prototype.filter.call(
   m.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'),
   function(el){return el.getClientRects().length>0&&getComputedStyle(el).visibility!=="hidden";});
 }
 document.addEventListener("keydown",function(e){
  var modals=visibleModals();if(!modals.length)return;
  var modal=modals[modals.length-1];
  if(e.key==="Escape"){
   setTimeout(function(){
    if(modal.hidden)return;
    var btn=focusables(modal).filter(isCloseControl)[0];
    if(btn)btn.click();
    else{modal.hidden=true;if(!visibleModals().length)document.body.classList.remove("gate-open");}
   },0);
   return;
  }
  if(e.key!=="Tab")return;
  var items=focusables(modal);
  if(!items.length){e.preventDefault();return;}
  var first=items[0],last=items[items.length-1],active=document.activeElement;
  if(!modal.contains(active)){e.preventDefault();(e.shiftKey?last:first).focus();}
  else if(e.shiftKey&&active===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&active===last){e.preventDefault();first.focus();}
 });
 if(window.MutationObserver){
  var observedModals=[];
  function observeModal(modal,idx){
   if(observedModals.indexOf(modal)>-1)return;
   observedModals.push(modal);
   var key=modal.id||("modal-"+idx);
   new MutationObserver(function(){
    if(!modal.hidden){
     openers[key]=(lastOutside&&Date.now()-lastOutsideAt<2000)?lastOutside:null;
     return;
    }
    var opener=openers[key];openers[key]=null;
    if(!opener||!document.contains(opener)||Date.now()<suppressReturnUntil)return;
    var active=document.activeElement;
    if(!active||active===document.body||modal.contains(active))opener.focus();
   }).observe(modal,{attributes:true,attributeFilter:["hidden"]});
  }
  function observeAllModals(){
   document.querySelectorAll('[aria-modal="true"]').forEach(observeModal);
  }
  observeAllModals();
  /* dialogs parsed after this script (e.g. the document view) */
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",observeAllModals);
  window.addEventListener("load",observeAllModals);
 }
})();

/* ---------- batch: document downloads, testimonial form, exit/scroll offer ---------- */
document.querySelectorAll("[data-download-from]").forEach(function(btn){
 btn.addEventListener("click",function(){
  var el=$(btn.dataset.downloadFrom); if(!el)return;
  var text=el.innerText.replace(/\n{3,}/g,"\n\n").trim()+
   "\n\n— Iyanu David Digital Revenue System · Bring customers back. Earn more.\nWhatsApp +234 704 054 2213 · iyanudaviddigitalrevenues@gmail.com\n";
  var blob=new Blob([text],{type:"text/plain;charset=utf-8"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=btn.dataset.downloadName||"revenue-system.txt";a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
 });
});
(function(){
 var form=$("testiForm"); if(!form)return;
 var prev=storedLead();
 if(prev){if(!$("tName").value)$("tName").value=prev.name||"";
  if(!$("tEmail").value)$("tEmail").value=prev.email||"";
  if(!$("tBiz").value)$("tBiz").value=prev.biz||"";}
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("tName").value.trim(),biz=$("tBiz").value.trim(),email=$("tEmail").value.trim(),
      service=$("tService").value,quote=$("tQuote").value.trim(),
      display=$("tDisplay").value,perm=$("tPermission").checked;
  var ok=name&&biz&&validEmail(email)&&service&&quote.length>=20&&perm;
  fieldCheck($("tName"),!!name);fieldCheck($("tBiz"),!!biz);
  fieldCheck($("tEmail"),validEmail(email));fieldCheck($("tService"),!!service);
  fieldCheck($("tQuote"),quote.length>=20);
  if(!ok){$("tError").textContent=!perm
    ?"Please tick the permission box so we may publish your words — or send it on WhatsApp instead."
    :"Please add your name, business, a valid email, what Iyanu built, and a testimonial of at least a sentence or two.";
   return;}
  $("tError").textContent="";
  var lead={name:name,email:email,phone:(prev&&prev.phone)||"",biz:biz,site:"",
   industry:("TESTIMONIAL SUBMISSION (source: Share a Testimonial page) | Service: "+service+
    " | Permission to publish: YES | Credit as: "+display+" | Quote: "+quote).slice(0,1800),
   challenge:"Other",revenue:"Prefer not to say",
   help:[HELP_OPTIONS.indexOf(service)>-1?service:"Business Digital Consultation"],
   source:"Share a Testimonial page — testimonial submission"};
  form.hidden=true;$("testiThanks").hidden=false;
  var first=name.split(/\s+/)[0];
  $("testiThanksTitle").textContent="Thank you, "+first+" — you're in safe hands.";
  $("testiThanksText").textContent="Your words for "+biz+" are with Iyanu. He personally reviews every testimonial before publishing and will confirm with you first — nothing appears automatically, and you can withdraw permission at any time.";
  markEntered(lead);
  sendLead(lead,$("testiSaveMsg"),$("testiFallback"),$("testiFallbackWa"),$("testiFallbackMail"));
 });
})();
(function(){
 var offer=$("exitOffer"); if(!offer)return;
 var shown=false,startedAt=Date.now();
 try{if(window.sessionStorage.getItem("rs_exit_offer_v1"))shown=true;}catch(e){}
 function busy(){
  var gate=$("welcomeDialog"),chat=$("chatPanel"),search=$("searchOverlay");
  return (gate&&!gate.hidden)||(chat&&!chat.hidden)||(search&&!search.hidden)||!offer.hidden;
 }
 function show(){
  if(shown||busy()||Date.now()-startedAt<8000)return;
  shown=true;
  try{window.sessionStorage.setItem("rs_exit_offer_v1","1");}catch(e){}
  offer.hidden=false;
  var x=$("exitClose"); if(x)x.focus();
 }
 function hide(){offer.hidden=true;}
 $("exitClose").addEventListener("click",hide);
 $("exitNo").addEventListener("click",hide);
 ["exitMagnet","exitAudit"].forEach(function(id){var el=$(id);if(el)el.addEventListener("click",hide);});
 offer.addEventListener("click",function(e){if(e.target===offer)hide();});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!offer.hidden)hide();});
 /* desktop exit intent: pointer leaves through the top of the window */
 document.addEventListener("mouseout",function(e){
  if(window.innerWidth<=760)return;
  if(!e.relatedTarget&&e.clientY<=0)show();
 });
 /* mobile: one offer after deep scroll (65% of the page) */
 var ticking=false;
 window.addEventListener("scroll",function(){
  if(window.innerWidth>760||shown||ticking)return;
  ticking=true;
  setTimeout(function(){
   ticking=false;
   var max=document.documentElement.scrollHeight-window.innerHeight;
   if(max>600&&(window.scrollY||0)/max>0.65)show();
  },200);
 },{passive:true});
})();
})();

;

/* Systems in Action: email sequence tabs + scripted chatbot demos.
   Demos are labelled scripts with fictional businesses — no live AI,
   no data collected. */
(function(){
"use strict";
function $(id){return document.getElementById(id);}

/* --- email sequence tabs (arrow-key friendly) --- */
var tabs=Array.prototype.slice.call(document.querySelectorAll("[data-show-tab]"));
function selectTab(tab,focus){
 tabs.forEach(function(t){
  var on=t===tab;
  t.setAttribute("aria-selected",on?"true":"false");
  t.tabIndex=on?0:-1;
  var panel=document.querySelector('[data-show-panel="'+t.dataset.showTab+'"]');
  if(panel)panel.hidden=!on;
 });
 if(focus)tab.focus();
}
tabs.forEach(function(tab,i){
 tab.addEventListener("click",function(){selectTab(tab,false);});
 tab.addEventListener("keydown",function(e){
  var n=null;
  if(e.key==="ArrowRight")n=tabs[(i+1)%tabs.length];
  if(e.key==="ArrowLeft")n=tabs[(i-1+tabs.length)%tabs.length];
  if(n){e.preventDefault();selectTab(n,true);}
 });
});

/* --- chatbot demo scenarios --- */
var DEMOS={
 clinic:{name:"Demo Clinic — Assistant",msgs:[
  ["user","Hi, my knee has been hurting when I run. Do you have anything this week?"],
  ["bot","Sorry to hear that — let's get it looked at properly. How long has the knee been bothering you, and is it pain, stiffness, or both?"],
  ["user","About 3 weeks. Mostly pain on stairs and after longer runs."],
  ["bot","Thank you, that's helpful. I can't diagnose, but a physio assessment will find the cause and give you a plan. I have Thursday 10:30am or Friday 4:00pm — which suits you better?"],
  ["user","Friday 4pm works."],
  ["bot","Booked: Friday 4:00pm assessment. May I take your name and mobile number so we can confirm and send a reminder?"],
  ["user","Sarah M, 555-0142"],
  ["bot","Thank you, Sarah — you're confirmed for Friday 4:00pm. You'll get a reminder the day before, and if the pain worsens before then, reply here and we'll bring you forward. Anything else?"],
  ["sys","Lead captured + booking made + reminder scheduled — the clinic wakes up to a confirmed patient."]
 ]},
 coach:{name:"Demo Coach — Assistant",msgs:[
  ["user","Hey, I want to lose weight but I've failed at this before."],
  ["bot","You're not alone in that — and it usually isn't willpower, it's the plan. What have you tried before, and what got in the way?"],
  ["user","Gym on my own. I stop after a month when life gets busy."],
  ["bot","That's exactly what coaching fixes: structure, check-ins and a plan that bends instead of breaking. Our 90-Day Reset is built for busy people restarting. Want the details, or a free call first to see if it fits?"],
  ["user","How much is the 90-Day Reset?"],
  ["bot","It's [program price] for the full 90 days — training plan, nutrition guidance and weekly check-ins included. Payment plans exist too. Shall I book you a free 15-minute call to talk it through?"],
  ["user","Yes please. Tomorrow evening?"],
  ["bot","Done — tomorrow 6:30pm, I'll send the call link. What's the best email for the confirmation and your free starter guide?"],
  ["user","sarah@example.com"],
  ["bot","Sent. Even if you don't join, the starter guide will help. Talk tomorrow — and well done for starting again."],
  ["sys","Enquiry qualified + call booked + email captured for nurture — no DM left unanswered."]
 ]},
 store:{name:"Demo Store — Assistant",msgs:[
  ["user","Hi, where is my order? I bought the serum on Monday."],
  ["bot","Hi! I can check that right away. May I have your order number or the email you ordered with?"],
  ["user","Order 1042"],
  ["bot","Found it — your serum shipped yesterday and is due Thursday. Here's your tracking link: [tracking link]. Anything else about the order?"],
  ["user","Great, thanks. Does it work with the moisturiser I already have?"],
  ["bot","Yes — apply the serum first, let it absorb for a minute, then moisturiser. Customers who pair them usually add our gentle cleanser next; returning customers get [returning offer] this week. Want me to send the link?"],
  ["user","Sure, send it."],
  ["bot","Sent! And if you'd like early access to restocks and returning-customer offers, I can add your email to the list — one useful email a week, no spam. Shall I?"],
  ["user","Yes, use the same email."],
  ["bot","Done — you're on the list. Enjoy the serum, and reply here any time you need us."],
  ["sys","Support answered instantly + repeat sale offered + email captured with permission."]
 ]}
};
var demoTabs=Array.prototype.slice.call(document.querySelectorAll("[data-demo-tab]"));
var msgsEl=$("demoMsgs"),nextBtn=$("demoNext"),restartBtn=$("demoRestart"),
    countEl=$("demoChatCount"),nameEl=$("demoBizName");
var current="clinic",shown=0;
function renderDemo(){
 var d=DEMOS[current];
 nameEl.textContent=d.name;
 msgsEl.innerHTML="";
 d.msgs.slice(0,shown).forEach(function(m){
  var div=document.createElement("div");
  div.className="demo-msg "+m[0];
  div.textContent=m[1];
  msgsEl.appendChild(div);
 });
 if(shown===0){
  var hint=document.createElement("div");
  hint.className="demo-msg sys";
  hint.textContent="Scripted demo — press “Next message” to step through the conversation.";
  msgsEl.appendChild(hint);
 }
 countEl.textContent=shown+" / "+d.msgs.length;
 var done=shown>=d.msgs.length;
 nextBtn.disabled=done;
 nextBtn.textContent=done?"Demo complete ✓":"Next message →";
 msgsEl.scrollTop=msgsEl.scrollHeight;
 document.querySelectorAll("[data-demo-side]").forEach(function(s){
  s.hidden=s.dataset.demoSide!==current;
 });
}
function selectDemo(tab,focus){
 demoTabs.forEach(function(t){
  var on=t===tab;
  t.setAttribute("aria-selected",on?"true":"false");
  t.tabIndex=on?0:-1;
 });
 current=tab.dataset.demoTab;shown=0;renderDemo();
 if(focus)tab.focus();
}
demoTabs.forEach(function(tab,i){
 tab.addEventListener("click",function(){selectDemo(tab,false);});
 tab.addEventListener("keydown",function(e){
  var n=null;
  if(e.key==="ArrowRight")n=demoTabs[(i+1)%demoTabs.length];
  if(e.key==="ArrowLeft")n=demoTabs[(i-1+demoTabs.length)%demoTabs.length];
  if(n){e.preventDefault();selectDemo(n,true);}
 });
});
if(nextBtn)nextBtn.addEventListener("click",function(){
 if(shown<DEMOS[current].msgs.length){shown++;renderDemo();}
});
if(restartBtn)restartBtn.addEventListener("click",function(){shown=0;renderDemo();});
if(msgsEl)renderDemo();
})();

;

/* Clean document view close wiring (workbook / checklist / curriculum). */
(function(){
 var sheet=document.getElementById("printSheet"),close=document.getElementById("printClose");
 if(!sheet||!close)return;
 function closePrint(){sheet.hidden=true;document.body.classList.remove("doc-print-open");}
 close.addEventListener("click",closePrint);
 sheet.addEventListener("click",function(e){if(e.target===this)closePrint();});
 document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&!sheet.hidden)closePrint();
 });
})();

;

/* Deep service pages: email sequence builder, funnel anatomy, conversion score. */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
var BIZ={
 clinic:{label:"a clinic",customer:"patient",action:"book your next visit",offer:"maintenance visit",proof:"the result from your last treatment"},
 store:{label:"an online store",customer:"customer",action:"complete your order",offer:"returning-customer offer",proof:"the product you loved last time"},
 coach:{label:"a coaching business",customer:"client",action:"book your strategy call",offer:"next program intake",proof:"the progress you started"},
 local:{label:"a local service business",customer:"customer",action:"book your job",offer:"seasonal service slot",proof:"the work we did for you before"},
 saas:{label:"a SaaS product",customer:"user",action:"start your trial",offer:"guided onboarding session",proof:"the workflow you wanted to simplify"}
};
var PLANS={
 welcome:{title:"Welcome sequence",intro:"Turn a new lead or buyer into a confident first customer.",steps:[
  ["Immediately","Welcome — here is what you asked for","Deliver the promised value first, introduce the business in one line, and set expectations for what comes next."],
  ["Day 1","Start here: the fastest first win","Give one useful action tied to {proof}, then point to the simplest next step."],
  ["Day 3","How {customer}s usually get the best result","Teach the process, answer the main objection, and show honest proof beside the invitation."],
  ["Day 6","Ready when you are: {action}","Make one clear offer with price shape, timing and an easy reply route. No pressure, no five competing links."]]},
 winback:{title:"Win-back sequence",intro:"Invite past customers back with memory, value and an easy no.",steps:[
  ["Day 0","It's been a while — how are things going?","A genuine check-in that remembers {proof} and asks how things are now."],
  ["Day 4","Something new for returning {customer}s","Share a useful update or {offer}, framed as first access for people who trusted you before."],
  ["Day 9","Should we close your file?","Offer a clean yes/no. A respectful exit protects trust and makes every yes real."]]},
 reactivation:{title:"Reactivation campaign",intro:"Wake an older list in relevant segments, not one risky blast.",steps:[
  ["Day 0","We kept your place, [Name]","Segment by last purchase or enquiry; remind them of {proof} and why you are writing now."],
  ["Day 5","A reason to return this month","Lead with useful value, then the {offer} and one simple way to {action}."],
  ["Day 11","Last call for returning {customer}s","Restate the benefit and deadline only if real. Keep the opt-out obvious."],
  ["Day 18","No hard feelings — stay in touch?","Ask whether they want occasional useful updates. Remove or suppress people who do not respond."]]},
 abandoned:{title:"Abandoned enquiry / cart sequence",intro:"Recover nearly-won revenue while intent is still warm.",steps:[
  ["Within 1 hour","Need a hand finishing this?","A helpful reminder with the exact item, quote or booking they left and one tap to continue."],
  ["Day 1","The question most {customer}s ask first","Answer the likely objection — price, timing, suitability or delivery — and offer a human reply."],
  ["Day 3","Still thinking it over?","Restate the outcome, honest proof and next step. Make it easy to say not now."],
  ["Day 6","Should we release your spot?","A final, respectful close-the-loop message. Then stop; persistence is not spam."]]}
};
function fill(text,biz){return text.replace(/\{customer\}/g,biz.customer).replace(/\{action\}/g,biz.action).replace(/\{offer\}/g,biz.offer).replace(/\{proof\}/g,biz.proof);}
function buildSeq(){
 var bizEl=$("seqBiz"),goalEl=$("seqGoal");if(!bizEl||!goalEl)return;
 var biz=BIZ[bizEl.value]||BIZ.clinic,plan=PLANS[goalEl.value]||PLANS.welcome;
 $("seqTitle").textContent=plan.title+" for "+biz.label;
 $("seqIntro").textContent=plan.intro+" Template plan — rewritten in your voice before anything sends.";
 var list=$("seqSteps");list.innerHTML="";
 plan.steps.forEach(function(step,i){
  var li=document.createElement("li");li.className="seq-step";
  var when=document.createElement("span");when.className="when";when.textContent="Email "+(i+1)+" · "+step[0];
  var subject=document.createElement("b");subject.textContent="Subject: "+fill(step[1],biz);
  var body=document.createElement("p");body.textContent=fill(step[2],biz);
  li.appendChild(when);li.appendChild(subject);li.appendChild(body);list.appendChild(li);
 });
}
if($("seqBuild")){
 $("seqBuild").addEventListener("click",buildSeq);
 $("seqBiz").addEventListener("change",buildSeq);
 $("seqGoal").addEventListener("change",buildSeq);
 buildSeq();
}
var FUNNEL={
 traffic:{title:"01 · Traffic — earn qualified attention",text:"Search, local visibility, social, faceless video and referrals bring people with a real problem. The goal is not vanity reach; it is the right visitor arriving with intent and a clear next step waiting.",label:"Income mechanism",money:"More qualified visitors entering a path that can actually convert them."},
 magnet:{title:"02 · Lead magnet — exchange value for permission",text:"A checklist, template, quiz or guide solves one immediate problem and earns an email or WhatsApp contact. Now the relationship is owned by you, not rented from a platform.",label:"Income mechanism",money:"Interested visitors become contactable leads instead of anonymous bounces."},
 followup:{title:"03 · Follow-up — stay helpful until they decide",text:"Welcome and nurture email, instant replies, chatbot answers and reminders handle timing and objections. Most buyers need more than one touch; automation makes those touches reliable.",label:"Income mechanism",money:"Warm leads keep moving instead of going cold while you are busy."},
 sale:{title:"04 · Sale — make yes easy",text:"Clear offer, honest proof, price shape, process and one booking/checkout path. Human handoff closes the conversations that need judgement, without forcing everyone through a call.",label:"Income mechanism",money:"Ready buyers convert with less friction and fewer abandoned decisions."},
 repeat:{title:"05 · Repeat — turn one sale into a system",text:"Post-sale value, loyalty, review and referral prompts, replenishment or maintenance reminders and win-back sequences bring customers back and turn happy ones into introductions.",label:"Retention mechanism",money:"Repeat revenue compounds without paying full acquisition cost again."}
};
function setFunnel(key){
 var item=FUNNEL[key]||FUNNEL.traffic;
 document.querySelectorAll("[data-funnel]").forEach(function(btn){btn.setAttribute("aria-pressed",btn.dataset.funnel===key?"true":"false");});
 if($("funnelTitle"))$("funnelTitle").textContent=item.title;
 if($("funnelText"))$("funnelText").textContent=item.text;
 if($("funnelMoneyLabel"))$("funnelMoneyLabel").textContent=item.label;
 if($("funnelMoney"))$("funnelMoney").textContent=item.money;
}
document.querySelectorAll("[data-funnel]").forEach(function(btn){btn.addEventListener("click",function(){setFunnel(btn.dataset.funnel);});});
setFunnel("traffic");
function scoreConv(){
 var boxes=document.querySelectorAll("[data-conv]");if(!boxes.length||!$("convScore"))return;
 var score=0;boxes.forEach(function(box){if(box.checked)score++;});
 $("convScore").textContent=score;
 $("convBar").style.width=(score*10)+"%";
 $("convVerdict").textContent=score===0?"Tick what you already have — your score and verdict appear here.":
  score<=3?"Leaky funnel: attention is arriving faster than the system can capture and follow up. Start with offer, lead magnet and instant response.":
  score<=6?"Working basics, clear gaps: the fastest money is usually in follow-up, proof beside the ask, and tracking by source.":
  score<=8?"Strong funnel: tighten objections, repeat-purchase prompts and measurement so good traffic compounds.":
  "Conversion-ready: protect the system with tracking, reviews and reactivation so repeat revenue keeps growing.";
}
document.querySelectorAll("[data-conv]").forEach(function(box){box.addEventListener("change",scoreConv);});
scoreConv();

})();

;

(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* image skeleton -> loaded */
document.querySelectorAll('img[loading="lazy"]').forEach(function(img){
 if(img.complete&&img.naturalWidth)img.classList.add("img-loaded");
 else{img.addEventListener("load",function(){img.classList.add("img-loaded");},{once:true});
      img.addEventListener("error",function(){img.classList.add("img-loaded");},{once:true});}
});
/* videos: preload none everywhere, pause when off-screen */
document.querySelectorAll("video").forEach(function(v){v.preload="none";});
if("IntersectionObserver" in window){
 var vio=new IntersectionObserver(function(es){es.forEach(function(e){
   if(!e.isIntersecting&&!e.target.paused)e.target.pause();});},{threshold:0.15});
 document.querySelectorAll("video").forEach(function(v){vio.observe(v);});
}
/* back to top + blog reading progress */
var back=document.getElementById("backTop"),bar=document.getElementById("readingProgress");
function onScroll(){
 var y=window.scrollY||0;
 if(back)back.classList.toggle("show",y>700);
 if(bar){
  var route=(location.hash||"#home").slice(1);
  var max=document.documentElement.scrollHeight-window.innerHeight;
  bar.style.width=(route.indexOf("blog")===0&&max>0)?Math.min(100,(y/max)*100)+"%":"0";
 }
}
window.addEventListener("scroll",onScroll,{passive:true});
window.addEventListener("hashchange",function(){setTimeout(onScroll,60);});
onScroll();
if(back)back.addEventListener("click",function(){
 window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
 var m=document.getElementById("main"); if(m)m.focus({preventScroll:true});
});
/* Esc closes chat and returns focus */
document.addEventListener("keydown",function(e){
 if(e.key!=="Escape")return;
 var panel=document.getElementById("chatPanel"),btn=document.getElementById("chatBtn");
 if(panel&&!panel.hidden){panel.hidden=true;
  if(btn){btn.setAttribute("aria-expanded","false");btn.focus();}}
});

})();

;

(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* --- generic crossfade rotator: pause on hover/focus, hidden tab, reduced motion --- */
function rotator(root,slideSel,interval,onShow){
 if(!root)return null;
 var slides=Array.prototype.slice.call(root.querySelectorAll(slideSel));
 if(slides.length<2)return null;
 var i=0,timer=null,paused=false;
 function show(n){
  i=(n+slides.length)%slides.length;
  slides.forEach(function(sl,k){
   sl.classList.toggle("is-active",k===i);
   if(sl.tagName==="FIGURE")sl.setAttribute("aria-hidden",k===i?"false":"true");
  });
  if(onShow)onShow(i);
 }
 function tick(){if(!paused&&!document.hidden)show(i+1);}
 function start(){if(reduced||timer)return;timer=setInterval(tick,interval);}
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 root.addEventListener("mouseenter",function(){paused=true;});
 root.addEventListener("mouseleave",function(){paused=false;});
 root.addEventListener("focusin",function(){paused=true;});
 root.addEventListener("focusout",function(){paused=false;});
 start();
 return{show:show,start:start,stop:stop,
  setPaused:function(v){paused=v;},
  isPaused:function(){return paused;}};
}
/* homepage hero founder slideshow */
var hero=document.getElementById("heroFounder");
var dots=hero?Array.prototype.slice.call(hero.querySelectorAll("[data-hs-dot]")):[];
var hs=rotator(hero,".hs-slide",4500,function(i){
 dots.forEach(function(d,k){
  if(k===i)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");
 });
});
if(hs){
 dots.forEach(function(d){
  d.addEventListener("click",function(){hs.show(parseInt(d.getAttribute("data-hs-dot"),10));});
 });
 var pauseBtn=document.getElementById("hsPause");
 if(pauseBtn){
  if(reduced){pauseBtn.textContent="Play";pauseBtn.setAttribute("aria-pressed","true");}
  pauseBtn.addEventListener("click",function(){
   var now=pauseBtn.getAttribute("aria-pressed")==="true";
   if(now){hs.setPaused(false);hs.start();pauseBtn.textContent="Pause";pauseBtn.setAttribute("aria-pressed","false");}
   else{hs.setPaused(true);hs.stop();pauseBtn.textContent="Play";pauseBtn.setAttribute("aria-pressed","true");}
  });
 }
}
/* welcome/audit dialog rotating background (only while the dialog is open) */
var gate=document.getElementById("welcomeDialog"),gateBg=document.getElementById("gateBg");
if(gate&&gateBg&&!reduced){
 var gateImgs=Array.prototype.slice.call(gateBg.querySelectorAll("img")),gi=0,gateHover=false;
 gate.addEventListener("mouseenter",function(){gateHover=true;});
 gate.addEventListener("mouseleave",function(){gateHover=false;});
 setInterval(function(){
  if(gate.hidden||document.hidden||gateHover)return;
  gi=(gi+1)%gateImgs.length;
  gateImgs.forEach(function(img,k){img.classList.toggle("is-active",k===gi);});
 },6000);
}
/* --- About founder gallery lightbox --- */
var gallery=document.querySelector("#founder-gallery .life-gallery");
var lb=document.getElementById("lifeLightbox");
if(gallery&&lb){
 var items=[],lastFocus=null,cur=0;
 gallery.querySelectorAll(".life-card").forEach(function(card){
  var img=card.querySelector("img"),cap=card.querySelector("figcaption");
  if(!img)return;
  var small=cap?cap.querySelector("small"):null;
  var name=cap?cap.childNodes[0].textContent.trim():"Iyanu David";
  items.push({src:img.getAttribute("src"),alt:img.alt,name:name,sub:small?small.textContent.trim():""});
  var btn=document.createElement("button");
  btn.type="button";btn.className="life-open";
  btn.setAttribute("aria-label","Enlarge photo: "+img.alt);
  img.parentNode.insertBefore(btn,img);btn.appendChild(img);
  (function(idx){btn.addEventListener("click",function(){openLb(idx,btn);});})(items.length-1);
 });
 var lbImg=document.getElementById("lbImg"),lbCap=document.getElementById("lbCaption"),
     lbCount=document.getElementById("lbCount"),lbClose=document.getElementById("lbClose");
 function renderLb(){
  var it=items[cur];
  lbImg.src=it.src;lbImg.alt=it.alt;
  lbCap.innerHTML="";
  lbCap.appendChild(document.createTextNode(it.name));
  if(it.sub){var sm=document.createElement("small");sm.textContent=it.sub;lbCap.appendChild(sm);}
  lbCount.textContent=(cur+1)+" / "+items.length;
 }
 function openLb(idx,trigger){
  cur=idx;lastFocus=trigger||document.activeElement;
  renderLb();lb.hidden=false;
  document.body.style.overflow="hidden";
  lbClose.focus();
 }
 function closeLb(){
  lb.hidden=true;document.body.style.overflow="";
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
 }
 function step(d){cur=(cur+d+items.length)%items.length;renderLb();}
 lbClose.addEventListener("click",closeLb);
 document.getElementById("lbPrev").addEventListener("click",function(){step(-1);});
 document.getElementById("lbNext").addEventListener("click",function(){step(1);});
 lb.addEventListener("click",function(e){if(e.target===lb)closeLb();});
 document.addEventListener("keydown",function(e){
  if(lb.hidden)return;
  if(e.key==="Escape")closeLb();
  else if(e.key==="ArrowLeft")step(-1);
  else if(e.key==="ArrowRight")step(1);
 });
}
})();

;

/* ===== Demo Library UI (77 labelled demos) — renders from DEMOS data ===== */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
var DEMO_EXAMPLES={"name":"Sarah","first name":"Sarah","your name":"Alex","your business":"BrightSmile Studio","business":"BrightSmile Studio","clinic":"BrightSmile Clinic","practice":"BrightSmile Practice","your clinic":"BrightSmile Clinic","therapist":"Alex","coach":"Alex","stylist":"Maya","salon":"Glow & Co. Salon","restaurant":"Saffron Table","your restaurant":"Saffron Table","store":"Northwind Store","barber":"Fade & Co.","garage":"Northgate Garage","firm":"Harbour Legal","agency":"Brightpath Agency","agent":"Alex","brand":"Lumea","client":"Sarah","friend":"Emma","partner":"Jordan","sender":"Alex","owner":"Alex","link":"example.com/book-now","booking link":"example.com/book-now","personal link":"example.com/book-now","place/link":"example.com/visit","review link":"example.com/review","link/number":"example.com/book-now","result":"moving comfortably again","result they got":"moving comfortably again","service/result":"your treatment plan","result/service":"your treatment plan","outcome":"a fuller diary","specific outcome":"a fuller diary","outcome your customer wants":"a fuller diary","timeframe":"30 days","pain":"chasing enquiries by hand","the pain they fear":"quiet weeks with empty slots","problem":"missed follow-ups","who it's for":"busy clinic owners","who it is for":"busy clinic owners","audience":"past customers","businesses like yours":"clinics like yours","service":"your last treatment","service/product":"your last treatment","service / meal / treatment":"your last visit","service / menu":"your usual table","service/mot":"your annual service","treatment":"your treatment plan","treatment/session":"your session","condition":"shoulder pain","area":"shoulder","shoulder":"shoulder","knee / shoulder / back":"shoulder","shoulder/back/knee":"shoulder","the area / your hair / training":"your shoulder","product":"vitamin C serum","dish":"the tasting menu","dish/occasion":"Sunday lunch","treat":"a complimentary dessert","offer":"a returning-customer offer","returning offer":"10% returning-customer saving","returning-customer offer":"10% returning-customer saving","welcome offer":"10% welcome saving","gentle offer":"a complimentary starter","friend offer":"10% friend saving","your reward":"a free maintenance check","reward":"a free maintenance check","bonus":"a free maintenance check","date":"Tuesday 14 January","day":"Tuesday","day/time":"Tuesday at 10:30am","time":"10:30am","time 1":"Tuesday 10:30am","time 2":"Thursday 2:00pm","times":"Tuesday 10:30am or Thursday 2:00pm","two appointment options":"Thursday 11:00am or Saturday 9:30am","month":"January","hours":"9am–2pm","interval":"6–8 weeks","6":"six","quiet night":"Thursday evening","price":"$85","amount":"$85","number":"12","points":"120","price / availability / answer":"$85, with slots this week","new service / improvement":"evening appointments","new service/improvement":"evening appointments","next service / upgrade":"a maintenance plan","next program/maintenance offer":"the 6-week maintenance program","program":"12-week strength program","course":"12-week strength program","membership":"monthly membership","one simple action":"booking your review","step 1":"we confirm your booking","step 2":"you get a reminder the day before","what they bought / booked":"your first treatment","what they enquired about":"a maintenance review","slot / item":"Tuesday's 10:30am slot","the real objection — price, time, will it work?":"will it work for me?","straight, specific answer":"most people feel a difference within two sessions, and we review progress together","returning-patient rate":"returning-patient rate","town":"Leeds","street":"12 High Street","venue":"the Grand Hall","property":"12 High Street","car":"your Golf","job":"the boiler service","boiler/system":"boiler","site":"the Leeds studio","nearest site":"the Leeds studio","platform":"Instagram","channel":"WhatsApp","role":"physiotherapist","school/centre":"Brightpath Learning Centre","free guide":"free guide","guide":"free guide","button":"Book now","option a":"Option A","option b":"Option B","one clear item":"your review appointment","one real improvement":"evening appointments","one-line summary each":"a one-line summary of each option","question buyers actually ask":"How much does it cost?","clear, honest answer":"a clear, honest answer","proof point":"our published reviews","metric":"repeat bookings","change":"12%","progress":"steady progress","proposal":"your proposal","insight":"past customers book again when reminded","constraint":"your current diary","stage":"booked","status":"confirmed","ref":"BS-1042","next action":"book your review","first result":"your first win","thing":"review appointment","policy":"our cancellation policy","area / niche":"physiotherapy in Leeds","locals":"local families","market note":"two similar homes sold nearby this month","personal message":"a personal note from Alex","tuesday afternoons":"Tuesday afternoons","doing the painful old way":"chasing enquiries by hand","build":"your booking system","new thing / offer":"evening appointments"};
function exampleCopy(s){
 return String(s).replace(/\[([^\]]{1,70})\]/g,function(m,key){
  var v=DEMO_EXAMPLES[String(key).trim().toLowerCase()];
  return v||m;
 });
}
function esc(s){return exampleCopy(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function money(n){n=Number(n);if(!isFinite(n))n=0;return "$"+Math.round(n).toLocaleString("en-US");}
function priceLabel(d){return window.rsDemoPriceLabel?window.rsDemoPriceLabel(d):money(d.price)+(d.priceSuffix||"");}
var WA="https://wa.me/2347040542213?text=";
function waDemo(d,kind){
 var msg=kind==="better"
  ?"Hi Iyanu, I saw the demo \""+d.title+"\" ("+(d.exactPrice?"Exact price ":"Starting from ")+priceLabel(d)+") in your Demo Library. I want something even better, fully customized for my business. Can we talk?"
  :"Hi Iyanu, I saw the demo \""+d.title+"\" ("+(d.exactPrice?"Exact price ":"Starting from ")+priceLabel(d)+") in your Demo Library. I want this built for my business. Can we talk?";
 return WA+encodeURIComponent(msg);
}
function auditAttrs(d,kind){
 var msg=kind==="better"
  ?"I saw the demo \""+d.title+"\" and I want something even better, fully customized. Please include it in my free revenue audit."
  :"I want the demo \""+d.title+"\" ("+(d.exactPrice?"Exact price ":"Starting from ")+priceLabel(d)+") built for my business. Please include it in my free revenue audit.";
 return 'href="#contact" data-nav="contact" data-scroll="audit-builder" data-audit-source="Demo Library — '+esc(d.title)+'" data-audit-msg="'+esc(msg)+'"';
}
function tagsHTML(d){
 var t=[d.size,d.goal,d.service].concat(d.industries.slice(0,2));
 return '<div class="demo-tags">'+t.map(function(x){return '<span class="demo-tag">'+esc(x)+'</span>';}).join("")+
  '<span class="demo-tag trend">Trend: '+esc(d.trend)+'</span></div>';
}
function priceHTML(d){
 return '<div class="demo-price-row"><span class="demo-price"><small>'+(d.exactPrice?"Exact price":"Starting from")+'</small> '+priceLabel(d)+'</span>'+
 '<a class="demo-member" href="#community" data-nav="community" data-scroll="member-signup">Members save 30% →</a>'+
 '<span class="demo-delivery">Delivery: '+esc(d.delivery)+'</span></div>';
}
function mockBar(){return '<div class="mock-bar" aria-hidden="true"><i></i><i></i><i></i></div>';}
function visualHTML(d,big){
 var v=d.visual,inner="";
 if(v==="flow"){
  inner='<div class="flow-steps">'+(d.flow||[]).map(function(st,i){
   return '<div class="flow-step"><span class="n">'+(i+1)+'</span><span><b>'+esc(st[0])+'</b><small>'+esc(st[1])+'</small></span></div>';}).join("")+'</div>';
  if(d.replies&&d.replies.length)inner+='<div class="chip-row">'+d.replies.map(function(r){
   return '<button type="button" class="mock-chip" data-remind="'+esc(r[1])+'">'+esc(r[0])+'</button>';}).join("")+'</div><div class="mock-out" data-visual-out style="max-width:520px">Try it: tap how your customer would reply.</div>';
 }else if(v==="check"){
  inner='<div class="mock">'+mockBar()+'<h4>'+esc(d.mockTitle||"")+'</h4><p>'+esc(d.mockSub||"")+'</p>'+
  '<div class="check-list">'+(d.checks||[]).map(function(x){return '<button type="button" aria-pressed="false"><span class="box" aria-hidden="true"></span>'+esc(x)+'</button>';}).join("")+'</div>'+
  '<div class="mock-out" data-visual-out data-done="'+esc(d.mockDone||"All live.")+'">Tap each piece — 0/'+(d.checks||[]).length+'</div></div>';
 }else
 if(v==="booking"){
  inner='<div class="mock">'+mockBar()+'<h4>Book in under a minute</h4><p>Pick a service and a time — confirmation is instant.</p>'+
  '<div class="chip-row" data-chip-group="svc"><button type="button" class="mock-chip" aria-pressed="true">Consultation</button><button type="button" class="mock-chip" aria-pressed="false">Follow-up</button><button type="button" class="mock-chip" aria-pressed="false">Full service</button></div>'+
  '<div class="chip-row" data-chip-group="time"><button type="button" class="mock-chip" aria-pressed="true">Today 4:30pm</button><button type="button" class="mock-chip" aria-pressed="false">Tomorrow 9:00am</button><button type="button" class="mock-chip" aria-pressed="false">Sat 11:00am</button></div>'+
  '<div class="mock-out" data-visual-out>✓ Consultation · Today 4:30pm — tap a time to try it.</div></div>';
 }else if(v==="salespage"){
  inner='<div class="mock">'+mockBar()+'<h4>A fuller diary in 30 days — without chasing enquiries by hand</h4><p>Example offer copy for a demo business. One offer. One price. One clear next step.</p>'+
  '<div class="chip-row" data-chip-group="plan"><button type="button" class="mock-chip" aria-pressed="true" data-price="Pay once — $299">Pay once</button><button type="button" class="mock-chip" aria-pressed="false" data-price="3 payments — $110/mo">3 payments</button></div>'+
  '<div class="mock-out" data-visual-out>Pay once — $299 · demo pricing, yours is set in the audit.</div></div>';
 }else if(v==="emails"||v==="workflow"||v==="reminders"){
  var steps=v==="emails"?[["Instant","Free guide delivered + warm welcome"],["Day 2","The #1 mistake — useful, not salesy"],["Day 4","Invitation: book / buy, with proof"]]
   :v==="workflow"?[["Minute 0","Instant WhatsApp + email reply to every enquiry"],["Day 2","Gentle follow-up if no reply"],["Day 5","Final friendly nudge, then human handoff"]]
   :[["On booking","Confirmation with add-to-calendar"],["Day before","WhatsApp reminder — reply YES or MOVE"],["Morning of","Final reminder + directions / prep note"]];
  inner='<div class="flow-steps">'+steps.map(function(s,i){
   return '<div class="flow-step"><span class="n">'+(i+1)+'</span><span><b>'+esc(s[0])+'</b><small>'+esc(s[1])+'</small></span></div>';}).join("")+'</div>';
  if(v==="reminders")inner+='<div class="chip-row"><button type="button" class="mock-chip" data-remind="✓ Confirmed — see you tomorrow. Reminder sequence stops here.">Reply YES</button><button type="button" class="mock-chip" data-remind="No problem — here are 3 new times. The slot you freed is offered to the waitlist.">Reply MOVE</button></div><div class="mock-out" data-visual-out style="max-width:520px">Try it: how would your customer reply?</div>';
 }else if(v==="gbp"){
  var items=["Correct categories + services listed","Fresh photos that sell, not just inform","Hours, attributes + booking link current","Recent reviews, all answered"];
  inner='<div class="mock">'+mockBar()+'<h4>BrightSmile Studio</h4><p>Physiotherapy in Leeds · Open now · Book online (example listing)</p>'+
  '<div class="check-list">'+items.map(function(x){return '<button type="button" aria-pressed="false"><span class="box" aria-hidden="true"></span>'+esc(x)+'</button>';}).join("")+'</div>'+
  '<div class="mock-out" data-visual-out>Tap each fix — profile strength: 0/4</div></div>';
 }else if(v==="calendar"){
  var days=[["Mon","Story"],["Tue","Tip"],["Wed","FAQ"],["Thu","Proof"],["Fri","Offer"],["Sat","Behind scenes"],["Sun","Rebook"]];
  inner='<div class="mock">'+mockBar()+'<h4>30 days, scheduled automatically</h4><p>Approve once a month. Every post has one next step.</p>'+
  '<div class="cal-grid">'+days.map(function(x,i){return '<button type="button" class="cal-day" aria-pressed="'+(i===0)+'" data-day="'+esc(x[0]+" — "+x[1]+": caption written, CTA attached, posts itself.")+'">'+esc(x[0])+'<small>'+esc(x[1])+'</small></button>';}).join("")+'</div>'+
  '<div class="mock-out" data-visual-out>Mon — Story: caption written, CTA attached, posts itself.</div></div>';
 }else if(v==="chatbot"){
  inner='<div class="mock">'+mockBar()+'<h4>Automated assistant — answers in seconds</h4>'+
  '<div class="chat-lines" data-chat-lines><div class="chat-bubble them">Hi! Ask me about prices, hours or booking.</div></div>'+
  '<div class="chip-row"><button type="button" class="mock-chip" data-q="How much is it?" data-a="Services start from $85 (example pricing). Want me to check availability and take your details?">How much is it?</button>'+
  '<button type="button" class="mock-chip" data-q="Are you open Saturday?" data-a="Yes — Saturday 9am–2pm. I can book you in now; what name and WhatsApp number should I use?">Open Saturday?</button>'+
  '<button type="button" class="mock-chip" data-q="I need a human" data-a="Of course — I have notified Alex, the owner, with your message. Expect a personal reply shortly.">I need a human</button></div></div>';
 }else if(v==="reviews"){
  inner='<div class="mock">'+mockBar()+'<h4>How did we do today?</h4><p>Sent automatically at the happiest moment, one tap to Google.</p>'+
  '<div class="star-row" role="group" aria-label="Demo star rating">'+[1,2,3,4,5].map(function(i){return '<button type="button" class="star-btn" aria-pressed="false" aria-label="'+i+' stars" data-stars="'+i+'">★</button>';}).join("")+'</div>'+
  '<div class="mock-out" data-visual-out>Tap the stars your customer would give.</div></div>';
 }else if(v==="dashboard"){
  inner='<div class="mock">'+mockBar()+'<h4>This week at a glance</h4><p>Visitors → enquiries → bookings → sales, by source.</p>'+
  '<div class="chip-row" data-chip-group="metric"><button type="button" class="mock-chip" aria-pressed="true" data-bars="Google profile|82|31,Reviews|64|24,Repeat customers|48|18,Social|30|9">Bookings</button>'+
  '<button type="button" class="mock-chip" aria-pressed="false" data-bars="Repeat customers|88|$4.2k,Google profile|70|$3.1k,Email list|52|$1.9k,Ads|26|$0.8k">Revenue</button></div>'+
  '<div class="dash-bars" data-dash></div></div>';
 }
 return '<div class="demo-visual'+(big?" big":"")+'" data-visual="'+esc(v)+'"><span class="demo-badge">Demo</span>'+inner+'</div>';
}
function bindVisual(root){
 if(!root)return;
 root.querySelectorAll("[data-chip-group]").forEach(function(group){
  group.addEventListener("click",function(e){
   var btn=e.target.closest(".mock-chip");if(!btn)return;
   group.querySelectorAll(".mock-chip").forEach(function(b){b.setAttribute("aria-pressed","false");});
   btn.setAttribute("aria-pressed","true");
   var wrap=btn.closest(".mock"),out=wrap?wrap.querySelector("[data-visual-out]"):null;
   if(btn.dataset.price&&out)out.textContent=btn.dataset.price+" · demo pricing, yours is set in the audit.";
   if(btn.dataset.bars&&wrap)renderBars(wrap,btn.dataset.bars);
   if(group.dataset.chipGroup==="svc"||group.dataset.chipGroup==="time"){
    var svc=wrap.querySelector('[data-chip-group="svc"] [aria-pressed="true"]');
    var time=wrap.querySelector('[data-chip-group="time"] [aria-pressed="true"]');
    if(out&&svc&&time)out.textContent="✓ "+svc.textContent+" · "+time.textContent+" — confirmation sent instantly (demo).";
   }
  });
 });
 root.querySelectorAll("[data-remind]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var out=btn.closest(".demo-visual").querySelector("[data-visual-out]");
   if(out)out.textContent=btn.dataset.remind;
  });
 });
 root.querySelectorAll(".check-list button").forEach(function(btn){
  btn.addEventListener("click",function(){
   var on=btn.getAttribute("aria-pressed")==="true";
   btn.setAttribute("aria-pressed",on?"false":"true");
   btn.querySelector(".box").textContent=on?"":"✓";
   var list=btn.closest(".check-list"),done=list.querySelectorAll('[aria-pressed="true"]').length;
   var out=btn.closest(".mock").querySelector("[data-visual-out]");
   if(out)var total=list.querySelectorAll("button").length;out.textContent=(done===total?(out.dataset.done||"All live."):("Progress: "+done+"/"+total+" — keep tapping."));
  });
 });
 root.querySelectorAll(".cal-day").forEach(function(btn){
  btn.addEventListener("click",function(){
   btn.parentElement.querySelectorAll(".cal-day").forEach(function(b){b.setAttribute("aria-pressed","false");});
   btn.setAttribute("aria-pressed","true");
   var out=btn.closest(".mock").querySelector("[data-visual-out]");
   if(out)out.textContent=btn.dataset.day;
  });
 });
 root.querySelectorAll("[data-q]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var lines=btn.closest(".mock").querySelector("[data-chat-lines]");
   var u=document.createElement("div");u.className="chat-bubble me";u.textContent=btn.dataset.q;
   var a=document.createElement("div");a.className="chat-bubble them";a.textContent=btn.dataset.a;
   lines.appendChild(u);lines.appendChild(a);
   while(lines.children.length>5)lines.removeChild(lines.firstChild);
  });
 });
 root.querySelectorAll(".star-btn").forEach(function(btn){
  btn.addEventListener("click",function(){
   var n=parseInt(btn.dataset.stars,10);
   btn.parentElement.querySelectorAll(".star-btn").forEach(function(b){
    b.setAttribute("aria-pressed",parseInt(b.dataset.stars,10)<=n?"true":"false");});
   var out=btn.closest(".mock").querySelector("[data-visual-out]");
   if(out)out.textContent=n>=4?"Thank you! One tap posts this to Google — proof that wins your next customer."
    :"Sorry we missed the mark — your feedback goes privately to the owner to fix, not public.";
  });
 });
 root.querySelectorAll("[data-dash]").forEach(function(el){
  var first=el.closest(".mock").querySelector('[data-bars]');
  if(first)renderBars(el.closest(".mock"),first.dataset.bars);
 });
}
function renderBars(mock,data){
 var el=mock.querySelector("[data-dash]");if(!el)return;
 el.innerHTML=data.split(",").map(function(part){
  var p=part.split("|");
  return '<div class="dash-bar"><span>'+esc(p[0])+'</span><span class="dash-track"><span class="dash-fill" style="display:block;width:'+esc(p[1])+'%"></span></span><span>'+esc(p[2])+'</span></div>';
 }).join("");
}
function cardHTML(d,idPrefix){
 return '<article class="demo-card" id="'+(idPrefix||"demo-card-")+esc(d.slug)+'">'+visualHTML(d,false)+
 '<div class="demo-card-in"><span class="demo-badge" style="align-self:flex-start">Demo #'+d.n+'</span>'+
 '<h3>'+esc(d.title)+'</h3><p class="biz">For: '+esc(d.biz)+'</p>'+tagsHTML(d)+
 '<p class="prob">'+esc(d.problem)+'</p>'+priceHTML(d)+
 '<div class="demo-card-ctas"><a class="btn btn-primary btn-sm" href="#demo/'+esc(d.slug)+'" data-demo-open="'+esc(d.slug)+'">View demo →</a>'+(d.liveUrl?'<a class="btn btn-ghost btn-sm" href="'+esc(d.liveUrl)+'" target="_blank" rel="noopener">Open live DEMO ↗</a>':'')+
 '<a class="btn btn-ghost btn-sm" href="'+waDemo(d,"get")+'" target="_blank" rel="noopener" data-analytics="cta_whatsapp" data-analytics-location="demo-card">Get this for my business</a><a class="btn btn-ghost btn-sm" '+auditAttrs(d,"get")+' data-analytics="cta_audit" data-analytics-location="demo-card">Free audit for this →</a></div>'+
 '</div></article>';
}
function renderInto(el,list,idPrefix){if(el){el.innerHTML=list.map(function(d){return cardHTML(d,idPrefix);}).join("");bindVisual(el);}}

/* recommended from entry-form answers (localStorage rs_entered_v1) */
function storedLead(){try{return JSON.parse(window.localStorage.getItem("rs_entered_v1")||"null");}catch(e){return null;}}
function recommended(){
 var lead=storedLead(),why=$("demoRecWhy");
 if(!lead||(!lead.challenge&&!lead.industry)){
  if(why)why.textContent="A Growth win-back, a conversion redesign and a starter booking system — tell us about your business and this row personalises itself.";
  return [22,21,1].map(function(n){return DEMOS.filter(function(d){return d.n===n;})[0];}).filter(Boolean);
 }
 var ch=(lead.challenge||"").toLowerCase(),ind=(lead.industry||"").toLowerCase(),rev=(lead.revenue||"");
 var growthReady=/\$5,000|\$20,000|Over \$100,000/.test(rev);
 var scored=DEMOS.map(function(d){
  var s=(growthReady&&d.size==="Growth")?2:0;
  (d.match||[]).forEach(function(m){if(ch.indexOf(m)>-1)s+=3;});
  (d.matchInd||[]).forEach(function(m){if(ind.indexOf(m)>-1)s+=2;});
  return {d:d,s:s};
 }).sort(function(a,b){return b.s-a.s||a.d.n-b.d.n;});
 if(why)why.textContent="Based on your entry-form answers"+(lead.challenge?": “"+lead.challenge+"”":"")+(lead.industry?" · "+lead.industry:"")+".";
 var top=scored.filter(function(x){return x.s>0;}).slice(0,3).map(function(x){return x.d;});
 return top.length?top:[22,21,1].map(function(n){return DEMOS.filter(function(d){return d.n===n;})[0];}).filter(Boolean);
}

/* filters */
function fillSelect(id,values){
 var el=$(id);if(!el)return;
 values.forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;el.appendChild(o);});
}
function uniq(list){var seen={},out=[];list.forEach(function(x){if(!seen[x]){seen[x]=1;out.push(x);}});return out;}
fillSelect("demoFSize",["Starter","Growth","Enterprise"].filter(function(v){return DEMOS.some(function(d){return d.size===v;});}));
fillSelect("demoFIndustry",uniq(DEMOS.reduce(function(a,d){return a.concat(d.industries);},[])).sort());
fillSelect("demoFGoal",["Bring customers back","Get more customers","Increase order value","Save time"].filter(function(v){return DEMOS.some(function(d){return d.goal===v;});}));
fillSelect("demoFService",uniq(DEMOS.map(function(d){return d.service;})).sort());
function applyFilters(){
 var q=($("demoSearch").value||"").trim().toLowerCase();
 var size=$("demoFSize").value,ind=$("demoFIndustry").value,goal=$("demoFGoal").value,svc=$("demoFService").value,price=$("demoFPrice").value;
 var list=DEMOS.filter(function(d){
  if(size&&d.size!==size)return false;
  if(ind&&d.industries.indexOf(ind)===-1)return false;
  if(goal&&d.goal!==goal)return false;
  if(svc&&d.service!==svc)return false;
  if(price){var p=price.split("-");var dp=window.rsDemoDisplayPrice?window.rsDemoDisplayPrice(d):d.price;if(dp<+p[0]||dp>+p[1])return false;}
  if(q){
   var hay=(d.title+" "+d.biz+" "+d.industries.join(" ")+" "+d.goal+" "+d.service+" "+d.trend+" "+d.problem+" "+(d.solution||"")).toLowerCase();
   if(q.split(/\s+/).some(function(t){return hay.indexOf(t)===-1;}))return false;
  }
  return true;
 });
 renderInto($("demoGrid"),list);
 var filtering=!!(q||size||ind||goal||svc||price);
 if($("demoRecSection"))$("demoRecSection").hidden=filtering;
 if($("demoNewSection"))$("demoNewSection").hidden=filtering;
 $("demoEmpty").hidden=list.length>0;
 $("demoCount").textContent="Showing "+list.length+" of "+DEMOS.length+" demos"+(list.length===DEMOS.length?" — starter, industry, Growth and Enterprise systems, each labelled DEMO or CONCEPT.":".");
}
["demoFSize","demoFIndustry","demoFGoal","demoFService","demoFPrice"].forEach(function(id){
 var el=$(id);if(el)el.addEventListener("input",applyFilters);
});
var demoSearchTimer=null;
if($("demoSearch"))$("demoSearch").addEventListener("input",function(){
 clearTimeout(demoSearchTimer);
 demoSearchTimer=setTimeout(applyFilters,140);
});
if($("demoClear"))$("demoClear").addEventListener("click",function(){
 $("demoSearch").value="";["demoFSize","demoFIndustry","demoFGoal","demoFService","demoFPrice"].forEach(function(id){$(id).value="";});
 applyFilters();
});

/* trends */
var TRENDS=[
 {k:"Bring customers back",t:"Retention beats chasing strangers",s:"Win-back at 3/6/12/24 months, rebooking, patient recall and birthday treats earn from people who already trust you.",f:{id:"demoFGoal",v:"Bring customers back"}},
 {k:"Automated flows",t:"Flows earn more per send than campaigns",s:"Cart recovery, post-purchase, reorder and referral systems sell while you sleep.",f:{id:"demoFService",v:"Email marketing"}},
 {k:"Recurring revenue",t:"Memberships turn buyers into monthly income",s:"Membership, community and Kajabi course systems smooth cash flow and compound.",f:{id:"demoFService",v:"Membership"}},
 {k:"AI search + video 2027",t:"Be the answer — and the video — customers find first",s:"GEO visibility plus faceless UGC and unboxing video win choice before price is even discussed.",f:{id:"demoFService",v:"Video"}}
];
if($("demoTrends")){
 $("demoTrends").innerHTML=TRENDS.map(function(t,i){
  return '<button type="button" class="demo-trend" data-trend="'+i+'"><b>'+esc(t.k)+'</b><span>'+esc(t.t)+'</span><small>'+esc(t.s)+'</small><small style="color:var(--mint);font-weight:800">See matching demos →</small></button>';
 }).join("");
 $("demoTrends").addEventListener("click",function(e){
  var btn=e.target.closest("[data-trend]");if(!btn)return;
  var t=TRENDS[+btn.dataset.trend];
  $("demoSearch").value="";["demoFSize","demoFIndustry","demoFGoal","demoFService","demoFPrice"].forEach(function(id){$(id).value="";});
  $(t.f.id).value=t.f.v;applyFilters();
  $("demo-browse-h").scrollIntoView({behavior:"smooth",block:"start"});
 });
}

/* detail */
function detailHTML(d){
 var related=DEMOS.filter(function(x){return x.slug!==d.slug&&(x.goal===d.goal||x.service===d.service);}).slice(0,3);
 if(related.length<3)related=related.concat(DEMOS.filter(function(x){return x.slug!==d.slug&&related.indexOf(x)===-1;}).slice(0,3-related.length));
 return '<p class="crumb">iyanu-david / <a href="#demos" data-nav="demos" style="color:var(--accent-text);font-weight:750">demo-library</a> / <b>'+esc(d.slug)+'</b></p>'+
 '<div class="demo-honesty"><b>Honest label — demo #'+d.n+'</b>'+esc(DEMO_HONESTY)+'</div>'+
 '<div style="margin-top:26px"><span class="demo-badge">Demo</span>'+
 '<h1 style="margin:14px 0 8px;font-size:clamp(30px,4.6vw,48px);line-height:1.08">'+esc(d.title)+'</h1>'+
 '<p class="lead" style="margin:0">For: '+esc(d.biz)+'</p><div style="margin-top:14px">'+tagsHTML(d)+'</div></div>'+
 '<div class="demo-detail-grid"><div>'+visualHTML(d,true)+
 '<div class="demo-sample"><b>'+esc(d.sample.label)+'</b>'+d.sample.lines.map(function(l){return '<p>'+esc(l)+'</p>';}).join("")+'</div></div>'+
 '<div class="demo-panel"><h2>The problem</h2><p style="line-height:1.65;margin:0">'+esc(d.problem)+'</p>'+
 '<h2 style="margin-top:24px">The system we build</h2><p style="line-height:1.65;margin:0">'+esc(d.solution)+'</p>'+
 '<h2 style="margin-top:24px">What it includes</h2><ul class="checklist">'+d.includes.map(function(x){return '<li><span>'+esc(x)+'</span></li>';}).join("")+'</ul>'+
 '<p class="demo-delivery" style="margin-top:16px">Delivery time: <b style="color:var(--ink)">'+esc(d.delivery)+'</b> from confirmed scope and content.</p></div></div>'+
 '<div class="demo-panel" style="margin-top:28px"><h2>Revenue impact — in plain language</h2><div class="demo-impact">'+
 '<div><b>Bring past customers back</b><p>'+esc(d.impact.back)+'</p></div>'+
 '<div><b>Increase repeat sales</b><p>'+esc(d.impact.repeat)+'</p></div>'+
 '<div><b>Save owner time</b><p>'+esc(d.impact.time)+'</p></div>'+
 '<div><b>Grow income, no extra work</b><p>'+esc(d.impact.grow)+'</p></div></div></div>'+
 '<div class="demo-calc"><span class="est">Estimate — not a guarantee</span>'+
 '<h2 style="margin-top:12px">What could this be worth to you?</h2>'+
 '<p style="color:#A9BED6;margin:0;max-width:44em">Move the numbers to match your business. This is a labelled estimate using <b style="color:#fff">your</b> assumptions — no invented client results. Your free audit replaces assumptions with your real figures.</p>'+
 '<div class="demo-calc-grid">'+
 '<div><label for="dcCustomers">Customers / enquiries a year</label><input type="number" id="dcCustomers" min="0" value="'+d.calc.customers+'"></div>'+
 '<div><label for="dcValue">Average value each ($)</label><input type="number" id="dcValue" min="0" value="'+d.calc.value+'"></div>'+
 '<div><label for="dcRate">Recovery / conversion rate: <span id="dcRateLabel">'+d.calc.rate+'%</span></label><input type="range" id="dcRate" min="1" max="25" value="'+d.calc.rate+'"></div>'+
 '</div><div class="demo-calc-out" id="dcOut" aria-live="polite"></div></div>'+
 '<div class="demo-buy"><div><span class="demo-price"><small>'+(d.exactPrice?"Exact price":"Starting from")+'</small> '+priceLabel(d)+'</span>'+
 '<p style="margin:6px 0 0"><a class="demo-member" href="#community" data-nav="community" data-scroll="member-signup">Members save 30%</a> <span class="demo-delivery">· Monthly $150 · 6 Months $600 · Yearly $1,000 · Delivery '+esc(d.delivery)+'</span></p></div>'+
 '<div style="display:flex;flex-wrap:wrap;gap:10px">'+
 (d.liveUrl?'<a class="btn btn-primary" href="'+esc(d.liveUrl)+'" target="_blank" rel="noopener">Open the live DEMO →</a>':'')+'<a class="btn btn-primary" href="'+waDemo(d,"get")+'" target="_blank" rel="noopener" data-analytics="cta_whatsapp" data-analytics-location="demo-detail">Get this for my business →</a>'+
 '<a class="btn btn-ghost" '+auditAttrs(d,"get")+'>Get this + free audit</a>'+
 '<a class="btn btn-ghost" href="'+waDemo(d,"better")+'" target="_blank" rel="noopener" data-analytics="cta_whatsapp" data-analytics-location="demo-detail-better">I want something even better</a>'+
 '</div></div>'+
 '<p style="color:var(--muted);margin-top:16px">Bigger or different? <a href="'+WA+encodeURIComponent("Hi Iyanu, I saw the demo \""+d.title+"\" and I'd like a custom project. Can we talk?")+'" target="_blank" rel="noopener" style="color:var(--accent-text);font-weight:800">Custom project? Let\'s talk →</a> Exact price confirmed in writing before paid work begins.</p>'+
 (d.n===30?'<div class="demo-panel" style="margin-top:28px"><span class="demo-badge">DEMO · Reference</span><h2 style="margin-top:14px">See the format: DEMO — RevivePhysio Clinic Booking Ad</h2><p style="line-height:1.65">A 20-second vertical AI-generated ad, labelled DEMO for a fictional clinic brand — no sales results claimed. Watch it play in the Video Library with nine more DEMO videos, then read the article “Faceless AI Video: Daily Content Without a Camera” on the Blog.</p><p style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn btn-primary btn-sm" href="#videos" data-nav="videos" data-scroll="demo-ai-revivephysio">Watch the DEMO ad →</a><a class="btn btn-ghost btn-sm" href="#blog" data-nav="blog" data-scroll="article-faceless-ai-video-daily-content">Read the article</a></p></div>':'')+
 '<div class="demo-row-head"><h2>Related demos</h2><a href="#demos" data-nav="demos" style="color:var(--accent-text);font-weight:800">← All demos</a></div>'+
 '<div class="demo-related">'+related.map(function(r){
   return '<div class="demo-mini"><span class="demo-badge" style="align-self:flex-start">Demo #'+r.n+'</span><h3>'+esc(r.title)+'</h3><p>'+esc(r.biz)+'</p>'+
   '<p><b style="color:var(--ink)">'+(r.exactPrice?"Exact price ":"Starting from ")+priceLabel(r)+'</b> · <a class="demo-member" href="#community" data-nav="community" data-scroll="member-signup">Members save 30%</a></p>'+
   '<a class="btn btn-ghost btn-sm" href="#demo/'+esc(r.slug)+'" data-demo-open="'+esc(r.slug)+'" style="align-self:flex-start">View demo →</a></div>';
 }).join("")+'</div>';
}
function bindCalc(d){
 var c=$("dcCustomers"),v=$("dcValue"),r=$("dcRate"),out=$("dcOut");
 if(!c||!v||!r||!out)return;
 function run(){
  var customers=Math.round(Math.min(10000000,Math.max(0,parseFloat(c.value)||0))),
      value=Math.min(1000000,Math.max(0,parseFloat(v.value)||0)),
      rate=Math.min(100,Math.max(0,parseFloat(r.value)||0));
  $("dcRateLabel").textContent=rate+"%";
  var won=(customers>0&&rate>0)?Math.min(customers,Math.max(1,Math.round(customers*rate/100))):0,
      total=won*value;
  out.innerHTML="If <b>"+won.toLocaleString("en-US")+"</b> of your "+customers.toLocaleString("en-US")+
   " become "+esc(d.calc.unit)+" at "+money(value)+" each, that's an estimated <b>"+money(total)+"</b> a year — "+
   "against "+(d.priceSuffix?"a retainer starting from ":(d.exactPrice?"a one-time build at ":"a one-time build starting from "))+priceLabel(d)+". Estimate only; your free audit uses your real numbers.";
 }
 [c,v,r].forEach(function(el){el.addEventListener("input",run);});
 run();
}

/* Batch 62: DEMO detail data lazy split. DEMOS in the main bundle is a
   light index (search/Vault/home/chat/filters); solution/includes/impact/
   sample/calc/visual-mock data lives in assets/rs-demos-66.js and merges
   into the index objects by slug on first Demo Library / detail / intent.
   Load failure keeps index cards working and offers retry on detail. */
/*RS62-LOADER-START*/
var demoDataState=0,demoDataQueue=[];
function demoDataBase(){var s=document.querySelector('script[src*="rs-app-"]');if(s&&s.src){try{return new URL(s.src,location.href).href.replace(/assets\/[^/]+$/,"assets/");}catch(e){}}return "assets/";}
function ensureDemoData(cb){
 if(demoDataState===2){cb(true);return;}
 demoDataQueue.push(cb);
 if(demoDataState===1)return;
 demoDataState=1;
 function flush(ok){var q=demoDataQueue;demoDataQueue=[];q.forEach(function(f){f(ok);});}
 function merge(){
  var detail=window.__RS_DEMO_DETAIL;
  if(!detail||!detail.length)return false;
  var bySlug={};DEMOS.forEach(function(d){bySlug[d.slug]=d;});
  detail.forEach(function(x){var d=bySlug[x.slug];if(d)Object.keys(x).forEach(function(k){if(k!=="slug")d[k]=x[k];});});
  return true;
 }
 if(merge()){demoDataState=2;flush(true);return;}
 var sc=document.createElement("script");
 sc.src=demoDataBase()+"rs-demos-66.js";sc.async=true;
 sc.onload=function(){if(merge()){demoDataState=2;flush(true);}else{demoDataState=3;flush(false);}};
 sc.onerror=function(){demoDataState=3;flush(false);};
 document.head.appendChild(sc);
}
function demoLoadingHTML(d){
 return '<div class="demo-panel" aria-busy="true"><span class="demo-badge">Demo #'+d.n+'</span>'+
 '<h1 style="margin:14px 0 8px;font-size:clamp(30px,4.6vw,48px);line-height:1.08">'+esc(d.title)+'</h1>'+
 '<p class="lead" style="margin:0">For: '+esc(d.biz)+'</p>'+
 '<p style="line-height:1.65">'+esc(d.problem)+'</p>'+
 '<p><b>'+(d.exactPrice?"Exact price ":"Starting from ")+priceLabel(d)+'</b> · Members save 30%</p>'+
 '<p class="demo-load-note">Loading the full demo…</p></div>';
}
function demoFailHTML(d){
 return '<div class="demo-panel"><span class="demo-badge">Demo #'+d.n+'</span>'+
 '<h1 style="margin:14px 0 8px;font-size:clamp(30px,4.6vw,48px);line-height:1.08">'+esc(d.title)+'</h1>'+
 '<p class="lead" style="margin:0">For: '+esc(d.biz)+'</p>'+
 '<p style="line-height:1.65">'+esc(d.problem)+'</p>'+
 '<p><b>'+(d.exactPrice?"Exact price ":"Starting from ")+priceLabel(d)+'</b> · Members save 30%</p>'+
 '<p>The full demo could not load just now. <button type="button" class="btn btn-ghost btn-sm" data-demo-retry="'+esc(d.slug)+'">Try again</button> '+
 'or <a href="https://wa.me/2347040542213?text=Hi%20Iyanu%2C%20I%20found%20you%20through%20the%20Revenue%20System%20website.%20I%20was%20looking%20at%20a%20demo.">ask Iyanu on WhatsApp</a>.</p></div>';
}
window.__rsEnsureDemoData=ensureDemoData;
function demoDataIntent(ev){
 var a=ev.target&&ev.target.closest?ev.target.closest('[data-nav="demos"],a[href="#demos"],[data-demo-open]'):null;
 if(a)ensureDemoData(function(){});
}
document.addEventListener("mouseover",demoDataIntent,true);
document.addEventListener("focusin",demoDataIntent,true);
/*RS62-LOADER-END*/

function openDemo(slug,fromHash){
 var d=DEMOS.filter(function(x){return x.slug===slug;})[0];
 if(!d)return false;
 var wrap=$("demoDetailWrap");
 if(demoDataState!==2){
  wrap.innerHTML=demoLoadingHTML(d);wrap.setAttribute("aria-busy","true");
  if(!fromHash&&location.hash!=="#demo/"+slug)history.pushState(null,"","#demo/"+slug);
  if(typeof showPage==="function")showPage("demo-detail");
  document.title="DEMO: "+d.title+(d.exactPrice?" — ":" — Starting from ")+priceLabel(d)+" | Revenue System";
  window.scrollTo(0,0);
  ensureDemoData(function(ok){wrap.removeAttribute("aria-busy");if(ok)openDemo(slug,true);else wrap.innerHTML=demoFailHTML(d);});
  return true;
 }
 wrap.innerHTML=detailHTML(d);
 bindVisual(wrap);bindCalc(d);
 if(!fromHash&&location.hash!=="#demo/"+slug)history.pushState(null,"","#demo/"+slug);
 if(typeof showPage==="function")showPage("demo-detail");
 document.title="DEMO: "+d.title+(d.exactPrice?" — ":" — Starting from ")+priceLabel(d)+" | Revenue System";
 if(window.__rsUpdateMeta){
  var demoDesc=(d.exactPrice?"Exact price "+priceLabel(d)+"; members save 30%. ":"Starting from "+priceLabel(d)+"; members save 30%. ")+d.problem;
  if(demoDesc.length>160)demoDesc=demoDesc.slice(0,157).replace(/\s+\S*$/,"")+"…";
  window.__rsUpdateMeta("demo-detail",{title:document.title,desc:demoDesc,label:"Demo #"+d.n+": "+d.title,
   url:"https://iyanudavidstandardteckhome.github.io/Revenue-System/#demo/"+d.slug});
 }
 window.scrollTo(0,0);
 var dh=wrap.querySelector("h1");
 if(dh){dh.setAttribute("tabindex","-1");dh.focus({preventScroll:true});}
 return true;
}
window.__rsOpenDemo=openDemo;
document.addEventListener("click",function(e){
 var retry=e.target.closest("[data-demo-retry]");
 if(retry){e.preventDefault();openDemo(retry.dataset.demoRetry,true);return;}
 var btn=e.target.closest("[data-demo-open]");
 if(btn){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();openDemo(btn.dataset.demoOpen,false);
 }
});

/* honesty banner text */
document.querySelectorAll("[data-demo-honesty]").forEach(function(el){el.textContent=DEMO_HONESTY;});
/* library renders — lazy on first Demo Library visit */
var demosRendered=false;
function ensureDemos(){
 if(demosRendered&&demoDataState===2)return;
 ensureDemoData(function(){
  demosRendered=true;
  renderInto($("demoRecommended"),recommended(),"demo-card-rec-");
  renderInto($("demoNew"),DEMOS.filter(function(d){return d.isNew;}).slice().sort(function(a,b){return b.n-a.n;}),"demo-card-new-");
  applyFilters();
 });
}
window.__rsEnsureDemos=ensureDemos;
if(location.hash==="#demos"||location.hash.indexOf("#demos/")===0)ensureDemos();
/* home teaser */
var teaser=$("demoHomeTeaser");
if(teaser){
 teaser.innerHTML=[77,76,75].map(function(n){return DEMOS.filter(function(d){return d.n===n;})[0];}).filter(Boolean).map(function(d){
  return '<div class="demo-mini"><span class="demo-badge" style="align-self:flex-start">Demo #'+d.n+'</span><h3>'+esc(d.title)+'</h3><p>'+esc(d.problem)+'</p>'+
  '<p><b style="color:var(--ink)">'+(d.exactPrice?"Exact price ":"Starting from ")+priceLabel(d)+'</b> · <span class="demo-member">Members save 30%</span></p>'+
  '<a class="btn btn-ghost btn-sm" href="#demo/'+esc(d.slug)+'" data-demo-open="'+esc(d.slug)+'" style="align-self:flex-start">View demo →</a></div>';
 }).join("");
}
/* deep link / pending route */
if(window.__rsPendingDemo){
 var pendingSlug=window.__rsPendingDemo;window.__rsPendingDemo=null;
 if(!openDemo(pendingSlug,true)&&typeof showPage==="function")showPage("not-found");
}
else if(location.hash.indexOf("#demo/")===0){
 if(!openDemo(location.hash.slice(6),true)&&typeof showPage==="function")showPage("not-found");
}
})();

;

/* ===== New World batch: Scorecard, founding interest, Ask Anything search ===== */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
function escNW(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

/* ---- Bring-Customers-Back Scorecard (12 questions, /24) ---- */
var SC_Q=[
"Do you capture every enquiry's name + phone/email in one place?",
"Do enquiries get a reply within 5 minutes, even after hours?",
"Do new customers get a welcome message that sets the next step?",
"Do you remind customers before appointments / deliveries?",
"Do you ask happy customers for reviews automatically?",
"Do you follow up people who enquired but never bought?",
"Do you contact past customers who have gone quiet (3 / 6 / 12 months)?",
"Do you have a birthday, anniversary, or reorder reminder?",
"Can a past customer rebook / reorder in under a minute?",
"Do you know which pages / ads bring buyers, not just clicks?",
"Do you segment VIPs from one-time buyers?",
"Does any of this happen without you personally doing it?"];
var scAnswers=new Array(SC_Q.length).fill(null);
var scBox=el("scQuestions");
if(scBox){
 scBox.innerHTML=SC_Q.map(function(q,i){
  return '<div class="sc-q"><p><span class="qn">Q'+(i+1)+'</span>'+escNW(q)+'</p>'+
  '<div class="sc-opts" role="group" aria-label="Answer question '+(i+1)+'">'+
  '<button type="button" data-sc="'+i+'" data-val="0" aria-pressed="false">No</button>'+
  '<button type="button" data-sc="'+i+'" data-val="1" aria-pressed="false">Sometimes</button>'+
  '<button type="button" data-sc="'+i+'" data-val="2" aria-pressed="false">Yes, systemised</button>'+
  '</div></div>';
 }).join("");
 scBox.addEventListener("click",function(e){
  var b=e.target.closest("[data-sc]"); if(!b)return;
  var i=+b.dataset.sc; scAnswers[i]=+b.dataset.val;
  scBox.querySelectorAll('[data-sc="'+i+'"]').forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
  renderScore();
 });
}
function scBand(score){
 if(score<=8)return {name:"Leaking quietly",next:"Your calm next step: the $47 Reactivation Toolkit (founding) — start by winning back the customers you already have, before spending on new ads.",interest:"Reactivation Toolkit — $47 founding"};
 if(score<=16)return {name:"Working, but manual",next:"Your calm next step: an Industry Kit for your business type — or the free audit, so Iyanu can automate the manual parts for you.",interest:"Industry Kit — Clinics ($67–$97 founding)"};
 return {name:"Systemised",next:"Your calm next step: a free Revenue Audit for the next level — segmentation, VIPs and attribution are where your next income hides.",interest:null};
}
var SC_FIX=[
"Put every enquiry into one list (name + phone/email) the moment it arrives — a simple sheet beats five inboxes.",
"Add an instant confirmation message, then a human reply target of under 5 minutes in opening hours.",
"Send every new customer a welcome message with one clear next step and how to reach you.",
"Remind before every appointment/delivery, with an easy reschedule path instead of a silent no-show.",
"Ask for a review at the happiest moment — right after the result — with a one-tap link.",
"Follow up every unconverted enquiry at day 2, day 7 and day 21 with value before the ask.",
"Segment quiet past customers at 3/6/12/24 months and send one respectful win-back message.",
"Add one birthday, anniversary or reorder trigger tied to what customers actually bought.",
"Make rebooking/reordering take under a minute from the message itself.",
"Track which pages and ads produce buyers, not just clicks, before spending more.",
"Tag VIPs and repeat buyers so they hear first and feel known.",
"Automate the first reminder/follow-up so the system runs without you personally pushing it."];
function scReportText(score,band,weak){
 var labels=["No","Sometimes","Yes, systemised"];
 var today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
 var lines=[
 "BRING-CUSTOMERS-BACK SCORECARD — YOUR REPORT",
 "Iyanu David Digital Revenue System · Bring customers back. Earn more.",
 "Date: "+today,
 "",
 "YOUR SCORE: "+score+" / 24 — "+band.name,
 "",
 band.next,
 "",
 "YOUR WEAKEST LEAKS (fix these first):"];
 if(weak.length){weak.forEach(function(w,i){lines.push((i+1)+". "+w.q+"  [Your answer: "+labels[w.v]+"]");lines.push("   First fix: "+SC_FIX[SC_Q.indexOf(w.q)]);});}
 else lines.push("None — every system answered 'Yes, systemised'. Your next level is segmentation, VIPs and attribution.");
 lines.push("","ALL 12 ANSWERS:");
 SC_Q.forEach(function(q,i){lines.push("Q"+(i+1)+". "+q+" — "+labels[scAnswers[i]]+" ("+scAnswers[i]+"/2)");});
 lines.push("",
 "YOUR CALM 7-DAY START (30 minutes a day):",
 "Day 1: Count past customers you may contact, and what one returning customer is worth.",
 "Day 2: Clean the list — duplicates, dead contacts and opt-outs removed.",
 "Day 3: Segment by silence: 3 / 6 / 12 / 24 months.",
 "Day 4: Write one honest check-in message with value before the ask and an easy no.",
 "Day 5: Send to your warmest segment only. Protect reply time.",
 "Day 6: Handle every reply personally; log contacted / replied / returned / revenue.",
 "Day 7: Review honestly. Decide: next segment, the $47 Reactivation Toolkit, an Industry Kit, the cohort, or the free Revenue Audit.",
 "",
 "HONESTY NOTE: This score is a guide based on your answers, not a revenue promise or guarantee.",
 "Free next steps: Reactivation Toolkit sample chapter, Industry Kits previews, Bring Customers Back cohort curriculum — or a Free Revenue Audit reviewed personally by Iyanu.",
 "",
 "— Iyanu David, Founder",
 "WhatsApp +234 704 054 2213 · iyanudaviddigitalrevenues@gmail.com",
 "\"Don't Take My Simplicity For Stupidity.\"");
 return lines.join("\n");
}
function renderScore(){
 var done=scAnswers.filter(function(a){return a!==null;}).length;
 if(el("scCount"))el("scCount").textContent=done+" of 12 answered";
 if(el("scBar"))el("scBar").style.width=Math.round(done/12*100)+"%";
 var box=el("scResult"); if(!box)return;
 if(done<12){box.hidden=true;return;}
 var score=scAnswers.reduce(function(s,a){return s+a;},0);
 var band=scBand(score);
 var weak=SC_Q.map(function(q,i){return {q:q,v:scAnswers[i]};})
   .filter(function(x){return x.v<2;})
   .sort(function(a,b){return a.v-b.v;}).slice(0,3);
 var wa="https://wa.me/2347040542213?text="+encodeURIComponent("Hi Iyanu, I took the Bring-Customers-Back Scorecard and scored "+score+"/24 ("+band.name+"). I'd like my calm next step.");
 box.innerHTML='<div class="sc-result" role="status">'+
  '<p style="margin:0;font-weight:800;letter-spacing:.1em;text-transform:uppercase;font-size:13px;color:var(--mint)">Your score</p>'+
  '<p class="sc-score">'+score+'<small style="font-size:26px;color:#A9BED6"> / 24</small></p>'+
  '<h3>'+escNW(band.name)+'</h3>'+
  (weak.length?'<p>Your weakest leaks right now:</p><ul>'+weak.map(function(w){return '<li>'+escNW(w.q)+'</li>';}).join("")+'</ul>':'<p>Every system in place — genuinely rare. The audit will find your next level.</p>')+
  '<p>'+escNW(band.next)+'</p>'+
  '<p style="font-size:14.5px">This score is a guide, not a revenue promise. For the money side, try the Revenue Calculator on the home page — an estimate only, with your own numbers.</p>'+
  '<div class="hero-ctas" style="margin-top:20px">'+
  (band.interest?'<button class="btn btn-emerald" type="button" data-interest="'+escNW(band.interest)+'">Join the founding list →</button>':'')+
  '<a class="btn btn-ghost-light" href="#contact" data-nav="contact" data-scroll="audit-builder">Get Your Free Revenue Audit</a>'+
  '<a class="btn btn-ghost-light" href="'+wa+'" target="_blank" rel="noopener">Send my score to Iyanu on WhatsApp</a>'+
  '</div>'+
  '<div class="sc-actions" aria-label="Your Scorecard report">'+
  '<button class="btn btn-emerald" type="button" id="scDownloadReport">Download my report (.txt)</button>'+
  '<button class="btn btn-ghost-light" type="button" id="scPrintReport">Print my report</button>'+
  '<button class="btn btn-ghost-light" type="button" id="scCopyReport">Copy report</button>'+
  '</div><p class="hint" id="scReportMsg" role="status" aria-live="polite" style="color:#A9BED6"></p>'+
  '<form class="nw-form" id="scSendForm" style="margin-top:26px;max-width:520px">'+
  '<p style="margin:0;font-weight:800;color:#fff">Want Iyanu to review your score personally?</p>'+
  '<label style="color:var(--cloud)">Your name <input id="scName" type="text" autocomplete="name" required placeholder="e.g. Sarah"></label>'+
  '<label style="color:var(--cloud)">Email <input id="scEmail" type="email" autocomplete="email" required placeholder="you@business.com"></label>'+
  '<label style="color:var(--cloud)">Business name <input id="scBiz" type="text" autocomplete="organization" placeholder="e.g. Sarah\'s Physio Clinic"></label>'+
  '<button class="btn btn-emerald" type="submit" style="justify-self:start">Send my score to Iyanu →</button>'+
  '<p class="hint" id="scSendMsg" role="status" aria-live="polite" style="color:#A9BED6"></p>'+
  '<div id="scFallback" hidden><div class="builder-actions"><a class="btn btn-emerald btn-sm" id="scFallbackWa" href="'+wa+'" target="_blank" rel="noopener">Send via WhatsApp →</a><a class="btn btn-ghost-light btn-sm" id="scFallbackMail" href="mailto:iyanudaviddigitalrevenues@gmail.com?subject=Revenue%20System%20enquiry&body=Hi%20Iyanu%2C%20I%20found%20you%20through%20the%20Revenue%20System%20website.">Send by email</a></div></div>'+
  '</form></div>';
 box.hidden=false;
 var report=scReportText(score,band,weak);
 var dl=el("scDownloadReport");
 if(dl)dl.addEventListener("click",function(){
  var blob=new Blob([report],{type:"text/plain;charset=utf-8"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="bring-customers-back-scorecard-report.txt";a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
  if(el("scReportMsg"))el("scReportMsg").textContent="Report downloaded — score, weakest leaks, first fixes and your 7-day start.";
 });
 var pr=el("scPrintReport");
 if(pr)pr.addEventListener("click",function(){
  var sheet=el("printSheet"),txt=el("printText");
  if(sheet&&txt){txt.textContent=report;sheet.hidden=false;document.body.classList.add("doc-print-open");var c=el("printClose");if(c)c.focus();}
  else if(el("scReportMsg"))el("scReportMsg").textContent="Print view unavailable here — download the report instead.";
 });
 var cp=el("scCopyReport");
 if(cp)cp.addEventListener("click",function(){
  function done(){if(el("scReportMsg"))el("scReportMsg").textContent="Report copied — paste it anywhere.";}
  function fallback(){var ta=document.createElement("textarea");ta.value=report;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done();}catch(e){if(el("scReportMsg"))el("scReportMsg").textContent="Copy failed — download the report instead.";}document.body.removeChild(ta);}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(report).then(done,fallback);else fallback();
 });
 var prev=(typeof storedLead==="function")?storedLead():null;
 if(prev){if(el("scName")&&prev.name)el("scName").value=prev.name;
  if(el("scEmail")&&prev.email)el("scEmail").value=prev.email;
  if(el("scBiz")&&prev.biz)el("scBiz").value=prev.biz;}
 var form=el("scSendForm");
 if(form)form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=el("scName").value.trim(),email=el("scEmail").value.trim(),biz=el("scBiz").value.trim();
  if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){el("scSendMsg").textContent="Please add your name and a valid email so Iyanu can reply.";return;}
  var lead={name:name,email:email,phone:"",biz:(biz||"Scorecard")+" — Scorecard "+score+"/24 ("+band.name+")",
   site:"",industry:"",challenge:"Customers buy once and never return",revenue:"Prefer not to say",
   help:["Digital Products","Free Revenue Audit"],source:"Bring-Customers-Back Scorecard ("+score+"/24, "+band.name+")"};
  if(typeof sendLead==="function")sendLead(lead,el("scSendMsg"),el("scFallback"),el("scFallbackWa"),el("scFallbackMail"));
 });
}

/* ---- Founding interest list (source-tagged for Iyanu) ---- */
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-interest]"); if(!b)return;
 var sel=el("nwProduct");
 if(sel){
  var want=b.dataset.interest,found=false;
  for(var i=0;i<sel.options.length;i++){if(sel.options[i].text===want){sel.selectedIndex=i;found=true;break;}}
  if(!found)sel.selectedIndex=0;
 }
 var prev=(typeof storedLead==="function")?storedLead():null;
 if(prev){[["nwName",prev.name],["nwEmail",prev.email],["nwBiz",prev.biz],["nwPhone",prev.phone]].forEach(function(pr){var f=el(pr[0]);if(f&&pr[1]&&!f.value)f.value=pr[1];});}
 if(typeof showPage==="function")showPage("digital-products","interest");
 setTimeout(function(){var n=el("nwName");if(n)n.focus({preventScroll:true});},450);
});
var nwForm=el("nwInterestForm");
if(nwForm){
 var prev2=(typeof storedLead==="function")?storedLead():null;
 if(prev2){if(prev2.name)el("nwName").value=prev2.name;
  if(prev2.email)el("nwEmail").value=prev2.email;
  if(prev2.biz)el("nwBiz").value=prev2.biz;
  if(prev2.phone)el("nwPhone").value=prev2.phone;}
 nwForm.addEventListener("submit",function(e){
  e.preventDefault();
  var product=el("nwProduct").value,name=el("nwName").value.trim(),
      email=el("nwEmail").value.trim(),biz=el("nwBiz").value.trim(),phone=el("nwPhone").value.trim();
  if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
   el("nwInterestMsg").textContent="Please add your name and a valid email so Iyanu can reach you at founding launch.";return;}
  var isCircle=/Welcome Circle/.test(product);
  var lead={name:name,email:email,phone:phone,
   biz:(biz||"Founding interest")+" — Interest: "+product,
   site:"",industry:"",challenge:"Customers buy once and never return",revenue:"Prefer not to say",
   help:isCircle?["Community Membership"]:["Digital Products"],
   source:"Digital Products founding interest — "+product};
  if(typeof sendLead==="function")sendLead(lead,el("nwInterestMsg"),el("nwInterestFallback"),el("nwFallbackWa"),el("nwFallbackMail"))
   .then(function(ok){if(ok)el("nwInterestMsg").textContent="✓ You're on the founding list for "+product+". No payment taken, no obligation — Iyanu personally reviews every submission and you'll hear first when it opens. Welcome home.";});
 });
}

/* ---- Ask Anything: search + category filter ---- */
var faqSearch=el("faqSearch"),faqList=el("faqList"),faqCats=el("faqCats");
if(faqList){
 var items=Array.prototype.slice.call(faqList.querySelectorAll("details"));
 var activeCat="all";
 function applyFaq(){
  var q=(faqSearch?faqSearch.value:"").toLowerCase().trim();
  var shown=0;
  items.forEach(function(d){
   var okCat=(activeCat==="all"||d.dataset.cat===activeCat);
   var okQ=(!q||d.textContent.toLowerCase().indexOf(q)>-1);
   var show=okCat&&okQ; d.hidden=!show; if(show)shown++;
  });
  if(el("faqCount"))el("faqCount").textContent=shown+" of "+items.length+" questions shown"+(q?' for “'+faqSearch.value.trim()+'”':"")+".";
  if(el("faqEmpty"))el("faqEmpty").hidden=shown>0;
 }
 if(faqSearch)faqSearch.addEventListener("input",applyFaq);
 if(faqCats)faqCats.addEventListener("click",function(e){
  var b=e.target.closest("[data-cat]"); if(!b)return;
  activeCat=b.dataset.cat;
  faqCats.querySelectorAll("[data-cat]").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
  applyFaq();
 });
 applyFaq();
}
})();

;

/* ===== Digital products made real: Welcome Circle join capture ===== */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
var form=el("welcomeCircleForm");
if(!form)return;
var prev=(typeof storedLead==="function")?storedLead():null;
if(prev){
 if(prev.name)el("wcName").value=prev.name;
 if(prev.email)el("wcEmail").value=prev.email;
 if(prev.biz)el("wcBiz").value=prev.biz;
 if(prev.phone)el("wcPhone").value=prev.phone;
}
form.addEventListener("submit",function(e){
 e.preventDefault();
 var name=el("wcName").value.trim(),email=el("wcEmail").value.trim(),
     biz=el("wcBiz").value.trim(),pod=el("wcPod").value,phone=el("wcPhone").value.trim();
 if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
  el("wcMsg").textContent="Please add your name and a valid email so Iyanu can welcome you properly.";
  return;
 }
 var lead={name:name,email:email,phone:phone,
  biz:(biz||"Welcome Circle")+" — Welcome Circle ("+pod+")",
  site:"",industry:pod.replace(/ Pod$/,""),challenge:"Customers buy once and never return",
  revenue:"Prefer not to say",help:["Community Membership"],
  source:"Welcome Circle join — "+pod};
 if(typeof sendLead==="function"){
  sendLead(lead,el("wcMsg"),el("wcFallback"),el("wcFallbackWa"),el("wcFallbackMail"))
  .then(function(ok){
   if(ok)el("wcMsg").textContent="✓ Welcome home, "+name.split(/\s+/)[0]+". You're in the Welcome Circle ("+pod+") — the Saturday calm growth letter is yours, no spam, leave whenever. Iyanu personally reviews every submission.";
  });
 }else{
  el("wcMsg").textContent="One tap below sends your details straight to Iyanu so nothing is lost.";
  el("wcFallback").hidden=false;
 }
});
})();

;

/* ===== Print view + cohort application ===== */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
function copyText(text,msgEl,okText){
 function done(){if(msgEl)msgEl.textContent=okText||"Copied.";}
 function fallback(){
  try{
   var ta=document.createElement("textarea");
   ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
   document.body.appendChild(ta);ta.select();
   var ok=document.execCommand("copy");
   document.body.removeChild(ta);
   if(msgEl)msgEl.textContent=ok?(okText||"Copied."):"Copy failed — select the text manually.";
  }catch(e){if(msgEl)msgEl.textContent="Copy failed — select the text manually.";}
 }
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,fallback);}
 else fallback();
}
/* Clean document / print view for workbook, checklist and curriculum */
document.addEventListener("click",function(e){
 var btn=e.target.closest("[data-print-from]"); if(!btn)return;
 var src=el(btn.dataset.printFrom),sheet=el("printSheet"),txt=el("printText");
 if(!src||!sheet||!txt)return;
 txt.textContent=src.innerText.replace(/\n{3,}/g,"\n\n").trim()+
  "\n\n— Iyanu David Digital Revenue System · Bring customers back. Earn more.\nWhatsApp +234 704 054 2213 · iyanudaviddigitalrevenues@gmail.com\n";
 sheet.hidden=false;
 document.body.classList.add("doc-print-open");
 var close=el("printClose"); if(close)close.focus();
});
/* Cohort founding application — source-tagged for Iyanu */
var form=el("cohortApplicationForm");
if(!form)return;
var prev=(typeof storedLead==="function")?storedLead():null;
if(prev){
 if(prev.name&&el("caName"))el("caName").value=prev.name;
 if(prev.email&&el("caEmail"))el("caEmail").value=prev.email;
 if(prev.phone&&el("caPhone"))el("caPhone").value=prev.phone;
 if(prev.biz&&el("caBiz"))el("caBiz").value=prev.biz;
}
function val(id){var n=el(id);return n?n.value.trim():"";}
function cut(text,max){text=(text||"").replace(/\s+/g," ").trim();return text.length>max?text.slice(0,max-1)+"…":text;}
form.addEventListener("submit",function(e){
 e.preventDefault();
 var name=val("caName"),email=val("caEmail"),phone=val("caPhone"),biz=val("caBiz"),
     industry=val("caIndustry"),source=val("caSource"),listSize=val("caListSize"),
     permission=val("caPermission"),goal=val("caGoal"),time=val("caTime"),
     timezone=val("caTimezone"),windowPref=val("caWindow"),success=val("caSuccess"),notes=val("caNotes");
 var msg=el("caMsg"),fallback=el("caFallback");
 if(fallback)fallback.hidden=true;
 if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!biz||!industry||!source||!listSize||!permission||!goal||!time){
  msg.textContent="Please add your name, a valid email, business name, industry, how you found the cohort, list size, permission status, main goal and weekly time — so Iyanu can review your application properly.";
  return;
 }
 var details=[
  "Cohort founding application ($197 founding; no payment taken)",
  "Source: "+source,
  "Past customers may contact: "+listSize,
  "Permission: "+permission,
  "Weekly time: "+time,
  timezone?("Timezone: "+timezone):"",
  windowPref?("Preferred session window: "+windowPref):"",
  success?("Success after 6 weeks: "+cut(success,240)):"",
  notes?("Notes: "+cut(notes,240)):""
 ].filter(Boolean).join(" · ");
 var lead={
  name:name,email:email,phone:phone,
  biz:cut(biz+" — Cohort application · "+details,900),
  site:"",
  industry:cut(industry+" · Cohort source: "+source+" · List: "+listSize,240),
  challenge:goal,
  revenue:"Prefer not to say",
  help:["Digital Products"],
  source:"Cohort founding application — $197 founding — Source: "+source+" — Industry: "+industry
 };
 if(typeof sendLead==="function"){
  sendLead(lead,msg,fallback,el("caFallbackWa"),el("caFallbackMail")).then(function(ok){
   if(ok){
    msg.textContent="✓ Application received, "+name.split(/\s+/)[0]+". No payment has been taken. Iyanu personally reviews founding applications and will confirm fit, dates, group size and refund terms in writing before inviting payment. Welcome home.";
   }
  });
 }else{
  msg.textContent="One tap below sends your application straight to Iyanu so nothing is lost.";
  if(fallback)fallback.hidden=false;
 }
});
})();

;

/* ============================================================
   PATH CHOOSER + FREE REVENUE AUDIT + REVENUE CALCULATOR
   Free = insight only (audit, score, calculator). Paid work
   from $250, members save 30%. Both paths save to the Lead
   Database Sheet via window.sendLead, tagged in the source
   field and packed into industry/business so the tag is
   visible in the Sheet itself: "Has idea" / "Exploring".
   ============================================================ */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
if(!el("pcIdeaForm"))return;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function money(n){n=Number(n);if(!isFinite(n))n=0;return "$"+Math.round(n).toLocaleString("en-US");}
function val(id){var n=el(id);return n?n.value.trim():"";}
function num(id){var n=parseFloat(val(id));return isFinite(n)&&n>0?n:0;}
function cut(t,max){t=String(t||"").replace(/\s+/g," ").trim();return t.length>max?t.slice(0,max-1)+"…":t;}
function validEmail(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v||"");}
function contactOk(prefix){
  var name=val(prefix+"Name"),email=val(prefix+"Email"),phone=val(prefix+"Phone");
  return !!name && (validEmail(email)||phone.replace(/[^0-9]/g,"").length>=7) &&
    (!email||validEmail(email)) && (!phone||phone.replace(/[^0-9]/g,"").length>=7);
}
/* prefill returning visitors */
try{
  var prev=JSON.parse(window.localStorage.getItem("rs_entered_v1")||"null");
  if(prev){
    [["pcAName",prev.name],["pcBName",prev.name],["pcAEmail",prev.email],["pcBEmail",prev.email],
     ["pcAPhone",prev.phone],["pcBPhone",prev.phone],["pcABiz",prev.biz],["pcBBiz",prev.biz],
     ["pcABizType",prev.industry],["pcBBizType",prev.industry]].forEach(function(pr){
      var f=el(pr[0]);if(f&&pr[1]&&!f.value)f.value=pr[1];});
  }
}catch(e){}

/* ---------- service catalogue (starting prices, member = 30% off) ---------- */
var CATALOG={
 website:{title:"Website Design & Development",price:500,help:"Website Design & Development",keys:["website","landing"],blurb:"A fast, clear site that turns visitors into enquiries, bookings and sales — and gives past customers a reason to return."},
 booking:{title:"Online Booking & Enquiry System",price:500,help:"Lead Generation & Conversion",keys:["booking","appointment","enquiry"],blurb:"One-tap booking with instant confirmation and reminders, so interested visitors become booked customers instead of phone tag."},
 email:{title:"Email Marketing & Win-Back",price:450,help:"Email Marketing",keys:["email","win-back","reactivation","welcome"],blurb:"Welcome, re-engagement and retention sequences that bring past buyers back — income from people who already trust you."},
 automation:{title:"Business Automation & Follow-Up",price:750,help:"Business Automation",keys:["automation","follow-up","reminder","missed","crm"],blurb:"Instant replies, reminders and routing so no enquiry, quote or past customer is ever forgotten — hours back every week."},
 seo:{title:"SEO & AI-Search Visibility (GEO)",price:450,help:"SEO & Online Visibility",keys:["seo","local","google","visibility"],blurb:"Be found first on Google and in AI answers by buyers with intent, instead of renting every click from ads."},
 chatbot:{title:"Chatbot / AI Business Assistant",price:750,help:"Chatbots",keys:["chatbot","assistant","ai support","whatsapp"],blurb:"Honest, labelled automated answers 24/7 that capture leads and bookings, with instant human handoff when it matters."},
 video:{title:"Faceless Video & Social System",price:350,help:"Faceless UGC / Commercial AI Videos",keys:["video","ugc","social","content"],blurb:"Daily faceless video and social content that sells your offer and reactivates past customers with fresh reasons to return."},
 store:{title:"E-commerce & Repeat-Order System",price:750,help:"Website Design & Development",keys:["store","cart","checkout","order","gift card"],blurb:"Abandoned-checkout recovery, post-purchase follow-up and repeat-order flows so first orders become regular income."},
 course:{title:"Course / Membership Platform",price:1000,help:"Kajabi",keys:["course","membership","community","kajabi","cohort"],blurb:"Courses, coaching and community packaged as recurring income, with onboarding and nudges that keep members renewing."},
 analytics:{title:"Analytics & Tracking Setup",price:450,help:"Analytics & Tracking",keys:["analytics","tracking","dashboard","report"],blurb:"Know exactly which marketing earns and what your repeat rate really is — decisions from evidence, not likes."},
 branding:{title:"Branding & Luxury Packaging",price:750,help:"Website Design & Development",keys:["brand","packaging","logo","identity"],blurb:"Identity and packaging that justify premium pricing and make customers proud to buy again and gift you to friends."},
 app:{title:"Mobile App / SaaS MVP",price:2500,help:"Hire Engineers App",keys:["app","saas","platform","web app"],blurb:"An app or SaaS MVP built around retention from day one — accounts, billing, reminders and a reason to come back daily."}
};
function priceLine(price){
  return '<span class="pc-price">Starting from '+money(price)+
    '<small>Members pay from '+money(price*0.7)+' — save 30%</small></span>';
}
function demoPriceLine(d){
  var label=window.rsDemoPriceLabel?window.rsDemoPriceLabel(d):money(d.price)+(d.priceSuffix||"");
  var base=window.rsDemoDisplayPrice?window.rsDemoDisplayPrice(d):d.price;
  return '<span class="pc-price">'+(d.exactPrice?"Exact price ":"Starting from ")+label+
    '<small>Members pay '+(d.exactPrice?"":"from ")+money(base*0.7)+(d.priceSuffix||"")+' — save 30%</small></span>';
}
function pcWordHit(hay,key){
  var k=String(key||"").toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  if(!k)return false;
  return new RegExp("(^|[^a-z0-9])"+k+"s?([^a-z0-9]|$)").test(hay);
}
function matchDemos(keys,goal,industry,count){
  var ind=(industry||"").toLowerCase();
  var scored=(window.DEMOS||[]).map(function(d){
    var hay=(d.title+" "+d.service+" "+d.biz+" "+(d.trend||"")).toLowerCase();
    var score=0;
    keys.forEach(function(k){if(pcWordHit(hay,k))score+=3;});
    if(goal&&d.goal===goal)score+=4;
    (d.matchInd||[]).forEach(function(m){if(ind&&ind.indexOf(m)>-1)score+=5;});
    (d.industries||[]).forEach(function(m){if(ind&&ind.indexOf(m.toLowerCase().split(" ")[0])>-1)score+=1;});
    return {d:d,score:score};
  }).filter(function(x){return x.score>=3;});
  scored.sort(function(a,b){return b.score-a.score||a.d.price-b.d.price;});
  return scored.slice(0,count||3).map(function(x){return x.d;});
}
function demoCard(d,why){
  return '<article class="pc-match"><span class="tag-ok">DEMO · #'+d.n+'</span>'+
    '<h4>'+esc(d.title)+'</h4><p>'+esc(why||d.biz)+'</p>'+demoPriceLine(d)+
    '<a class="btn btn-ghost btn-sm" href="#demo/'+esc(d.slug)+'" data-demo-open="'+esc(d.slug)+'">View this demo →</a></article>';
}

/* ================= PATH A ================= */
function chosenWants(){
  return Array.prototype.map.call(
    document.querySelectorAll('input[name="pcWant"]:checked'),function(c){return c.value;});
}
function renderIdeaMatches(){
  var wants=chosenWants(),goal=val("pcAGoal"),industry=val("pcABizType");
  var box=el("pcAMatches"),intro=el("pcAMatchIntro");
  if(!wants.length){
    box.innerHTML="";
    intro.textContent="Choose at least one thing above and your matching services and Demo Projects will appear here instantly.";
    return {wants:wants,services:[],demos:[]};
  }
  var services=wants.map(function(w){return CATALOG[w];}).filter(Boolean);
  if(window.rsSetInterest)window.rsSetInterest(
    "Path Chooser — Has idea: "+services.map(function(s){return s.title;}).join(", ")+
    (goal?"; goal: "+goal:"")+(industry?"; business type: "+industry:"")+
    (val("pcABudget")?"; budget: "+val("pcABudget"):"")+(val("pcATimeline")?"; timeline: "+val("pcATimeline"):""),
    "I used the Path Chooser. I want: "+services.map(function(s){return s.title;}).join(", ")+
    (goal?". Goal: "+goal:"")+". Please include this in my free revenue audit.");
  var keys=[];services.forEach(function(s){keys=keys.concat(s.keys);});
  var demos=matchDemos(keys,goal,industry,3);
  var startFrom=services.reduce(function(a,s){return a+s.price;},0);
  intro.innerHTML="Matched to your idea"+(goal?' and your goal — <b>'+esc(goal.toLowerCase())+'</b>':"")+
    ". Combined starting point from <b>"+money(startFrom)+"</b> (members from <b>"+money(startFrom*0.7)+"</b>). Exact scope and price confirmed in writing before paid work begins.";
  box.innerHTML=services.map(function(s){
      return '<article class="pc-match"><span class="tag-ok">Matching service</span><h4>'+esc(s.title)+'</h4><p>'+esc(s.blurb)+'</p>'+priceLine(s.price)+
        '<a class="btn btn-ghost btn-sm" href="#services" data-nav="services" data-scroll="svcGrid">See this service →</a></article>';
    }).join("")+demos.map(function(d){return demoCard(d);}).join("")+
    (demos.length<3?'<article class="pc-match"><span class="tag-ok">Honest note</span><h4>'+
      (demos.length?("Only "+demos.length+" demo"+(demos.length===1?"":"s")+" genuinely match"+(demos.length===1?"es":"")+" so far")
                   :"No demo genuinely matches yet")+
      '</h4><p>We would rather show fewer real matches than pad this list with near-misses. Tell Iyanu your idea below and he will point you to the closest build — or build it custom, starting from $250 (members save 30%).</p></article>':"");
  return {wants:wants,services:services,demos:demos,startFrom:startFrom};
}
["pcWantPills","pcAGoal","pcABizType"].forEach(function(id){
  var n=el(id);if(n){n.addEventListener("change",renderIdeaMatches);n.addEventListener("input",renderIdeaMatches);}
});
renderIdeaMatches();

el("pcIdeaForm").addEventListener("submit",function(e){
  e.preventDefault();
  var m=renderIdeaMatches();
  var err=el("pcAError");
  if(!m.wants.length){err.textContent="Choose at least one thing you want to build or improve — that is how we match you instantly.";el("pcWantPills").scrollIntoView({behavior:"smooth",block:"center"});return;}
  if(!val("pcABizType")||!val("pcAGoal")){err.textContent="Add your business type and main goal so Iyanu can match the right system first time.";return;}
  if(!contactOk("pcA")){err.textContent="Please add your name and a valid email and WhatsApp number, so Iyanu can reply personally with your plan.";return;}
  err.textContent="";
  var serviceNames=m.services.map(function(s){return s.title;});
  var demoNames=m.demos.map(function(d){return "DEMO #"+d.n+" "+d.title+" ("+(d.exactPrice?"":"from ")+window.rsDemoPriceLabel(d)+")";});
  var details=[
    "Path Chooser — Has idea",
    "Wants: "+serviceNames.join(", "),
    "Goal: "+val("pcAGoal"),
    val("pcABudget")?("Budget: "+val("pcABudget")):"",
    val("pcATimeline")?("Timeline: "+val("pcATimeline")):"",
    val("pcAIdea")?("Idea: "+cut(val("pcAIdea"),420)):"",
    "Matched demos: "+(demoNames.length?demoNames.join(" · "):"none closely matched yet"),
    "Combined starting point "+money(m.startFrom)+" (members "+money(m.startFrom*0.7)+")"
  ].filter(Boolean).join(" · ");
  var lead={
    name:val("pcAName"),email:val("pcAEmail"),phone:val("pcAPhone"),
    biz:cut((val("pcABiz")||val("pcABizType"))+" — Has idea · "+details,950),
    site:"",industry:cut(val("pcABizType")+" · Path A: Has idea · Goal: "+val("pcAGoal")+
      (val("pcABudget")?(" · Budget "+val("pcABudget")):""),240),
    challenge:{"Get more customers":"Not enough leads / enquiries",
      "Bring customers back":"Customers buy once and never return",
      "Save time":"Missed follow-ups and enquiries",
      "Increase order value":"Other"}[val("pcAGoal")]||"Other",
    revenue:"Prefer not to say",
    help:m.services.map(function(s){return s.help;}).filter(function(v,i,a){return a.indexOf(v)===i;}),
    need:val("pcAGoal")||"Has idea",interest:"Path Chooser — Has idea: "+serviceNames.join(", "),
    budget:val("pcABudget")||"Prefer not to say",timeline:val("pcATimeline")||"not stated",
    source:"Path Chooser — Has idea — "+details
  };
  el("pcAFinal").hidden=false;
  var intro="Hi Iyanu, I have an idea and I'd like to build it with Revenue System.";
  if(window.leadWhatsApp)el("pcABuildWa").href=window.leadWhatsApp(intro,lead);
  if(window.leadMailto)el("pcABuildMail").href=window.leadMailto("Let's build this — "+(val("pcABiz")||val("pcABizType")),lead);
  el("pcAResult").scrollIntoView({behavior:"smooth",block:"start"});
  if(typeof window.markEntered==="function")window.markEntered(lead);
  if(typeof window.sendLead==="function"){
    window.sendLead(lead,el("pcASaveMsg"),el("pcAFallback"),el("pcAFallbackWa"),el("pcAFallbackMail"))
      .then(function(ok){
        if(ok)el("pcASaveMsg").textContent="✓ Sent — thank you. Your idea is tagged “Has idea”. If you don't hear back within one business day, message Iyanu on WhatsApp — the button is right here. You're in safe hands.";
      });
  }else{
    el("pcASaveMsg").textContent="One tap below sends your idea straight to Iyanu so nothing is lost.";
    el("pcAFallback").hidden=false;
  }
  if(typeof window.rsTrack==="function")window.rsTrack("path_chooser_idea_submit",{goal:val("pcAGoal")});
});

/* ================= PATH B: calculator ================= */
function calcValues(){
  var past=Math.round(Math.min(10000000,num("pcCalcPast"))),
      aov=Math.min(1000000,num("pcCalcAov")),
      rate=Math.min(100,Math.max(0,parseFloat(el("pcCalcRate").value)||10)),
      freq=Math.min(52,Math.max(1,num("pcCalcFreq")||1));
  var returning=(past>0&&rate>0)?Math.min(past,Math.max(1,Math.round(past*rate/100))):0;
  var year=returning*aov*freq;
  return {past:past,aov:aov,rate:rate,freq:freq,returning:returning,year:year,monthly:year/12};
}
function renderCalc(){
  var c=calcValues();
  el("pcCalcRateLabel").textContent=c.rate+"%";
  el("pcCalcBig").textContent=money(c.year);
  el("pcCalcSentence").textContent="If "+c.returning.toLocaleString("en-US")+" of your "+
    c.past.toLocaleString("en-US")+" past customers return and spend "+money(c.aov)+
    (c.freq===1?" once":(" "+c.freq+" times"))+" a year…";
  el("pcCalcMonthly").textContent="That is about "+money(c.monthly)+
    " a month in recovered revenue — an estimate with your numbers, honestly labelled.";
  return c;
}
["pcCalcPast","pcCalcAov","pcCalcRate","pcCalcFreq"].forEach(function(id){
  el(id).addEventListener("input",renderCalc);
});
/* sync calculator from audit answers */
el("pcBPast").addEventListener("input",function(){if(val("pcBPast")){el("pcCalcPast").value=val("pcBPast");renderCalc();}});
el("pcBAov").addEventListener("input",function(){if(val("pcBAov")){el("pcCalcAov").value=val("pcBAov");renderCalc();}});
renderCalc();

/* ================= PATH B: health score + leaks ================= */
var LEAKS={
 followup:{title:"Past customers are never invited back",service:"email",
   cost:"Every past buyer who hears nothing is revenue you already earned once, handed to a competitor for free.",
   fix:"A win-back sequence: warm check-in, useful update, clear invitation — segmented by how long they have been gone."},
 manual:{title:"Follow-up depends on memory",service:"automation",
   cost:"Enquiries and past customers slip through on busy days, and slow replies quietly kill sales you already generated.",
   fix:"Automated follow-ups and reminders that answer in minutes and never forget — you handle replies, not chasing."},
 website:{title:"No website turning searches into enquiries",service:"website",
   cost:"People who hear about you cannot check, trust or book you in the moment — they choose the competitor they can see.",
   fix:"A fast, mobile-first website with clear services, prices-from and one-tap booking or WhatsApp."},
 convert:{title:"Visitors arrive but do not take action",service:"website",
   cost:"Traffic you already earn leaves without a trace, so every campaign has to work twice as hard.",
   fix:"Conversion-first pages: strongest offer, proof and one clear next step in the first screen, plus 24/7 chat capture."},
 repeat:{title:"Customers buy once and vanish",service:"email",
   cost:"A low repeat rate means growth depends on constantly finding strangers — the most expensive way to grow.",
   fix:"Retention sequences, rebooking prompts and loyalty touches that turn one purchase into a returning relationship."},
 tools:{title:"Customer details live in spreadsheets and memory",service:"automation",
   cost:"Without one connected list you cannot segment, remind or reactivate — your most valuable asset is unusable.",
   fix:"A simple CRM pipeline with every customer captured, tagged and follow-up automated from day one."},
 leads:{title:"Not enough enquiries coming in",service:"seo",
   cost:"Invisible on Google and in AI answers means ready buyers find competitors first, every single day.",
   fix:"SEO + GEO visibility, a complete Google profile and landing pages that answer price, proof and process."},
 content:{title:"No consistent content keeping you first in mind",service:"video",
   cost:"Between purchases customers forget you, and every launch starts from silence instead of a warm audience.",
   fix:"A faceless video and social system: one message, cut for every platform, pointing at one clear offer."},
 reviews:{title:"Happy customers are never asked for reviews or referrals",service:"automation",
   cost:"Your best proof stays private while competitors collect the public trust that wins the next customer.",
   fix:"Timed review and referral requests after every good outcome — one tap for the customer, compounding trust for you."},
 tracking:{title:"You cannot see what actually earns",service:"analytics",
   cost:"Without tracking, budget follows opinion: good channels get cut and leaking ones keep spending.",
   fix:"Analytics and conversion tracking that judge every campaign by enquiries and repeat revenue, not likes."},
 second:{title:"No bridge from first visit to second",service:"booking",
   cost:"The second purchase is where lifetime value is decided — without a prompt, most first-timers never return.",
   fix:"A second-visit bridge: thank-you, guidance, and a timely invitation back before the memory fades."}
};
function audit(){
  var score=100,leaks=[],refinements=[];
  function add(key,points){score-=points;if(leaks.indexOf(key)===-1)leaks.push(key);}
  var follow=val("pcBFollow"),tools=val("pcBTools"),repeat=val("pcBRepeat"),
      frustration=val("pcBFrustration"),past=num("pcBPast");
  if(!val("pcBSite"))add("website",16);
  if(follow==="never")add("followup",24);
  else if(follow==="manual")add("manual",14);
  else if(follow==="email"||follow==="whatsapp")add("manual",6);
  else if(follow==="both")score-=2;
  if(tools==="none")add("tools",12);
  else if(tools==="spreadsheet")add("tools",8);
  else if(tools==="some")score-=4;
  if(repeat==="low")add("repeat",16);
  else if(repeat==="mid")add("repeat",9);
  else if(repeat==="good")score-=3;
  else if(repeat==="unknown"||!repeat)add("tracking",8);
  if(!past)score-=6; else if(past<100)score-=3;
  var frustMap={"Customers buy once and never return":"repeat",
    "Not enough leads / enquiries":"leads","Website doesn't convert visitors":"convert",
    "Missed follow-ups and enquiries":"manual","Slow or outdated website":"convert",
    "No email marketing / retention system":"followup",
    "Need content, videos or social media":"content"};
  if(frustMap[frustration])add(frustMap[frustration],8);
  ["reviews","second","tracking"].forEach(function(k){
    if(leaks.length+refinements.length<3&&leaks.indexOf(k)===-1)refinements.push(k);
  });
  score=Math.max(8,Math.min(97,Math.round(score)));
  return {score:score,leaks:leaks.slice(0,5),refinements:refinements};
}
function band(score){
  if(score>=80)return {name:"Strong foundation",text:"Your system already keeps customers close. Anything listed below as a refinement is not a leak — just a small fix that compounds."};
  if(score>=60)return {name:"Leaking quietly",text:"The business works, but money slips out between purchases. Fixing the top leaks is usually cheaper than new advertising."};
  if(score>=40)return {name:"Serious leaks",text:"Customers you already earned are drifting away and enquiries go cold. The good news: these are system problems, and systems can be fixed in order."};
  return {name:"Revenue emergency — fixable",text:"Most of your growth is currently left to chance and memory. Start with leak one below; each fix makes the next one pay faster."};
}
el("pcExploreForm").addEventListener("submit",function(e){
  e.preventDefault();
  var err=el("pcBError");
  if(!val("pcBBizType")||!val("pcBFollow")||!val("pcBFrustration")||!num("pcBPast")||!num("pcBAov")){
    err.textContent="Add your business type, past customers, average order value, how you follow up, and your biggest frustration — rough estimates are fine, that is what makes the audit yours.";
    return;
  }
  if(!contactOk("pcB")){err.textContent="Please add your name and a valid email and WhatsApp number, so Iyanu can send your personal review.";return;}
  err.textContent="";
  var a=audit(),b=band(a.score),c=renderCalc(),industry=val("pcBBizType");
  el("pcBResult").hidden=false;
  el("pcScoreNum").textContent=a.score;
  el("pcScoreBar").style.width=a.score+"%";
  el("pcScoreBand").textContent="Revenue Health Score — "+b.name;
  el("pcScoreText").textContent=b.text;
  el("pcScoreCost").textContent="With your numbers, recovering "+c.rate+"% of "+c.past.toLocaleString("en-US")+
    " past customers is an estimated "+money(c.year)+" a year ("+money(c.monthly)+"/month). Estimate only — your personal audit replaces it with real figures.";
  var leaksHeading=el("pcLeaksHeading");
  if(leaksHeading)leaksHeading.textContent=a.leaks.length?
    "Your top money leaks — and the paid fix for each":
    "No leaks scored — refinements to consider next";
  el("pcLeaks").innerHTML=(a.leaks.length?a.leaks.map(function(key,i){
    var leak=LEAKS[key],svc=CATALOG[leak.service];
    var demo=matchDemos(svc.keys,"",industry,1)[0];
    return '<article class="pc-leak"><span class="n">'+(i+1)+'</span><div>'+
      '<h4>'+esc(leak.title)+'</h4><p><b style="color:var(--ink)">What it costs you:</b> '+esc(leak.cost)+'</p>'+
      '<p class="fix">How I fix it: '+esc(leak.fix)+'</p>'+
      '<div class="row">'+priceLine(svc.price)+
      '<span style="font-weight:750">'+esc(svc.title)+'</span>'+
      (demo?'<a class="btn btn-ghost btn-sm" href="#demo/'+esc(demo.slug)+'" data-demo-open="'+esc(demo.slug)+'">See DEMO #'+demo.n+': '+esc(demo.title)+' →</a>':"")+
      '</div></div></article>';
  }).join(""):'<p style="color:var(--muted);line-height:1.65">Your answers show the core systems are already in place — nothing below scored points against you.</p>')+
  (a.refinements.length?'<h3 style="margin-top:28px">Refinements — not leaks</h3>'+
    '<p style="color:var(--muted);line-height:1.65">These scored no points against you today. They are next-level improvements to consider once the leaks above are handled — or straight away if you have no leaks.</p>'+
    a.refinements.map(function(key){
      var leak=LEAKS[key];
      return '<article class="pc-leak"><span class="n">✓</span><div>'+
        '<h4>'+esc(leak.title)+'</h4>'+
        '<p class="fix">Refinement: '+esc(leak.fix)+'</p>'+
        '</div></article>';
    }).join(""):"");
  var leakTitles=a.leaks.map(function(k){return LEAKS[k].title;});
  var refinementTitles=a.refinements.map(function(k){return LEAKS[k].title;});
  var details=[
    "Path Chooser — Exploring — Free Revenue Audit",
    "Revenue Health Score "+a.score+"/100 ("+b.name+")",
    "Top leaks: "+(leakTitles.length?leakTitles.join(" · "):"none — no leaks scored"),
    refinementTitles.length?("Refinements (not leaks): "+refinementTitles.join(" · ")):"",
    "Past customers "+c.past+" · AOV "+money(c.aov)+" · Recovery "+c.rate+"% x"+c.freq+
      " = est. "+money(c.year)+"/yr",
    "Follow-up now: "+val("pcBFollow")+" · Tools: "+(val("pcBTools")||"not stated")+
      " · Repeat: "+(val("pcBRepeat")||"not stated"),
    "Frustration: "+val("pcBFrustration")
  ].filter(Boolean).join(" · ");
  var helpSeen={},help=[];
  a.leaks.forEach(function(k){var h=CATALOG[LEAKS[k].service].help;
    if(!helpSeen[h]){helpSeen[h]=1;help.push(h);}});
  if(help.indexOf("Free Revenue Audit")===-1)help.push("Free Revenue Audit");
  var lead={
    name:val("pcBName"),email:val("pcBEmail"),phone:val("pcBPhone"),
    biz:cut((val("pcBBiz")||industry)+" — Exploring · "+details,950),
    site:val("pcBSite"),
    industry:cut(industry+" · Path B: Exploring · Health score "+a.score+"/100",240),
    challenge:val("pcBFrustration"),revenue:"Prefer not to say",
    help:help,need:"Free Revenue Audit — exploring",
    interest:"Path Chooser — Exploring: Health score "+a.score+"/100; top leaks: "+(leakTitles.join(", ")||"none scored")+
      "; past customers "+c.past+", AOV "+money(c.aov)+", recovery "+c.rate+"% = est. "+money(c.year)+"/yr",
    budget:"Prefer not to say",timeline:"not stated",
    source:"Path Chooser — Exploring — "+details
  };
  if(window.rsSetInterest)window.rsSetInterest(lead.interest,
    "I used the Path Chooser (exploring). "+lead.interest+". Please include this in my free revenue audit.");
  if(window.leadWhatsApp)el("pcBWhatsApp").href=
    window.leadWhatsApp("Hi Iyanu, here is my Free Revenue Audit from the Path Chooser. I'd like my strategy call.",lead);
  el("pcBResult").scrollIntoView({behavior:"smooth",block:"start"});
  if(typeof window.markEntered==="function")window.markEntered(lead);
  if(typeof window.sendLead==="function"){
    window.sendLead(lead,el("pcBSaveMsg"),el("pcBFallback"),el("pcBFallbackWa"),el("pcBFallbackMail"))
      .then(function(ok){
        if(ok)el("pcBSaveMsg").textContent="✓ Sent — thank you. Your audit is tagged “Exploring” with your score and leaks. If you don't hear back within one business day, message Iyanu on WhatsApp — the button is right here. You're in safe hands.";
      });
  }else{
    el("pcBSaveMsg").textContent="One tap below sends your audit straight to Iyanu so nothing is lost.";
    el("pcBFallback").hidden=false;
  }
  if(typeof window.rsTrack==="function")window.rsTrack("path_chooser_audit_submit",{score:a.score});
});

/* ---------- open a path from anywhere ---------- */
function openPath(which){
  if(typeof window.showPage==="function")window.showPage("path-chooser");
  var target=el(which==="explore"?"pcExplore":"pcIdea");
  setTimeout(function(){
    if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
  },60);
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-pc-open]");
  if(!b)return;
  /* home cards also carry data-nav; let nav run, then scroll to the panel */
  openPath(b.dataset.pcOpen);
});
/* after the welcome/audit dialog, land on the chooser — first interactive moment */
var gateEnter=el("gateEnter");
if(gateEnter)gateEnter.addEventListener("click",function(){
  setTimeout(function(){
    var home=document.querySelector('[data-page="home"].active');
    var pc=el("pcHome");
    if(home&&pc)pc.scrollIntoView({behavior:"smooth",block:"start"});
  },120);
});
})();

;

/* ============================================================
   UPGRADE FINDER — 12-question, 2-minute quiz.
   Free = insight only (quiz, ranked upgrades, roadmap).
   Paid work from $250, members save 30%. Results save to the
   Iyanu privately via window.sendLead, tagged
   "Upgrade Finder" in business/industry/source so the tag is
   visible in the Sheet itself.
   ============================================================ */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
if(!el("ufQuiz"))return;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function money(n){n=Number(n);if(!isFinite(n))n=0;return "$"+Math.round(n).toLocaleString("en-US");}
function val(id){var n=el(id);return n?n.value.trim():"";}
function cut(t,max){t=String(t||"").replace(/\s+/g," ").trim();return t.length>max?t.slice(0,max-1)+"…":t;}
function validEmail(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v||"");}

/* Each scored question maps to one upgrade. score 3 = strong today,
   0 = missing. Ranking = gap x income weight, boosted by the goal. */
var QUESTIONS=[
{area:"Website conversion",weight:9,
 q:"Does your website turn visitors into enquiries, bookings or sales?",
 help:"Think of the last month: people who found you online — did they take action, or quietly leave?",
 options:[
  {label:"Yes — enquiries/bookings come in steadily",small:"Clear offer, proof and one obvious next step",score:3},
  {label:"Some, but fewer than our traffic deserves",small:"Visitors look, then hesitate or drift away",score:2},
  {label:"Rarely — the site is mostly a brochure",small:"Outdated, slow, or unclear what to do next",score:1},
  {label:"We have no real website yet",small:"Social pages or word of mouth only",score:0}],
 upgrade:{title:"Conversion-first website upgrade",service:"Website Design & Development",price:500,help:"Website Design & Development",nav:"web-design-process",demo:"conversion-website-redesign",
  why:"Every visitor you already earn is free demand. A fast page with your strongest offer, proof and one clear next step in the first screen turns that demand into enquiries instead of silent exits — and gives past customers a reason to return.",
  goals:["customers","order"]}},
{area:"Booking & enquiry path",weight:9,
 q:"Can a customer book or enquire from their phone in under a minute?",
 help:"One tap to book, message or buy — confirmed instantly, no phone tag, no long forms.",
 options:[
  {label:"Yes — one-tap booking with instant confirmation",score:3},
  {label:"Possible, but it takes a few steps or a call",score:2},
  {label:"They must call, DM or fill a long form",small:"And wait for us to reply",score:1},
  {label:"No clear booking/enquiry path at all",score:0}],
 upgrade:{title:"One-tap booking & enquiry path",service:"Lead Generation & Conversion",price:500,help:"Lead Generation & Conversion",nav:"lead-generation",demo:"booking-website-local-service",
  why:"Ready buyers decide in the moment. Removing phone tag and form friction captures bookings you are already generating — especially on mobile, where most searches happen.",
  goals:["customers","time"]}},
{area:"Email list & welcome flow",weight:8,
 q:"Do you collect customer emails — and welcome new subscribers automatically?",
 help:"Your list is an asset you own, unlike social followers. A welcome flow turns sign-ups into first sales.",
 options:[
  {label:"Yes — list grows weekly, welcome flow runs itself",score:3},
  {label:"We collect emails but rarely send anything",score:2},
  {label:"Only at purchase, and the list sits unused",score:1},
  {label:"We don't collect emails at all",score:0}],
 upgrade:{title:"Email list + welcome flow system",service:"Email Marketing",price:450,help:"Email Marketing",nav:"email-marketing",demo:"lead-magnet-welcome-sequence",
  why:"A welcome sequence sells while you sleep and makes every future campaign cheaper: you reach people who asked to hear from you, instead of renting attention from ads and algorithms.",
  goals:["customers","back","order"]}},
{area:"Lead follow-up speed",weight:10,
 q:"How fast does a new enquiry get a reply?",
 help:"Speed wins jobs: the first business to respond helpfully usually gets the customer.",
 options:[
  {label:"Within minutes, automatically, day or night",score:3},
  {label:"Same day, when someone checks messages",score:2},
  {label:"Next day or later — busy days slip",score:1},
  {label:"Enquiries sometimes go unanswered",score:0}],
 upgrade:{title:"Instant lead follow-up (WhatsApp + email)",service:"Business Automation & Follow-Up",price:750,help:"Business Automation",nav:"systems",demo:"whatsapp-email-follow-up",
  why:"You already paid — in ads, time or reputation — to generate each enquiry. Instant, helpful replies stop that money going cold and hand you warm conversations instead of chasing.",
  goals:["customers","time"]}},
{area:"Past-customer reactivation",weight:10,
 q:"Do you systematically invite past customers back?",
 help:"People who paid you once are the easiest people to sell to again — if they hear from you.",
 options:[
  {label:"Yes — segmented win-back runs on a rhythm",score:3},
  {label:"Occasional posts or a rare email blast",score:2},
  {label:"Only if they happen to remember us",score:1},
  {label:"Never — past customers hear nothing",score:0}],
 upgrade:{title:"Past-customer reactivation system",service:"Email Marketing & Win-Back",price:450,help:"Email Marketing",nav:"email-marketing",demo:"customer-win-back-campaign",
  why:"This is usually the cheapest revenue in the business: a warm check-in, a useful update and a clear invitation, segmented by how long they have been gone. No new ad spend — income from trust you already earned.",
  goals:["back","order"]}},
{area:"Reviews & referrals",weight:7,
 q:"Are happy customers asked for reviews — and do you reply to them?",
 help:"Recent, answered reviews are the public trust that wins the next customer and feeds search and AI answers.",
 options:[
  {label:"Yes — asked at the happy moment, every review answered",score:3},
  {label:"We ask sometimes, replies are hit-and-miss",score:2},
  {label:"Reviews happen by luck; we rarely reply",score:1},
  {label:"Almost no reviews, and no system to get them",score:0}],
 upgrade:{title:"Review collection & reply automation",service:"Review & Referral Automation",price:350,help:"Business Automation",nav:"systems",demo:"review-testimonial-collection",
  why:"Your best proof is currently private. Timed, one-tap review and referral requests turn happy customers into compounding public trust that brings the next customer for free.",
  goals:["customers","back"]}},
{area:"Automation, reminders & CRM",weight:8,
 q:"Are reminders, follow-ups and customer records automated in one place?",
 help:"Appointment reminders, quote follow-ups, a CRM pipeline — or spreadsheets, memory and hope?",
 options:[
  {label:"Yes — CRM with reminders and follow-ups automated",score:3},
  {label:"Some tools, but they don't talk to each other",score:2},
  {label:"Spreadsheets and memory, mostly",score:1},
  {label:"Paper, inboxes and good intentions",score:0}],
 upgrade:{title:"Reminders, CRM & follow-up automation",service:"Business Automation & Follow-Up",price:750,help:"Business Automation",nav:"systems",demo:"appointment-reminders-no-show",
  why:"Automation protects revenue you already have: fewer no-shows, no forgotten quotes, every customer captured and tagged. Your team handles replies and relationships — the system handles remembering.",
  goals:["time","back"]}},
{area:"SEO, Google & AI search",weight:8,
 q:"Can ready buyers find you first on Google — and in AI answers?",
 help:"Google Business Profile, service pages, reviews and clear answers are how customers choose who to call.",
 options:[
  {label:"Yes — we rank and get recommended locally",score:3},
  {label:"We appear, but competitors show up first",score:2},
  {label:"Profile exists but is incomplete or outdated",score:1},
  {label:"We're basically invisible in search",score:0}],
 upgrade:{title:"SEO + Google profile + AI-search visibility (GEO)",service:"SEO & AI-Search Visibility (GEO)",price:450,help:"SEO & Online Visibility",nav:"seo-geo",demo:"ai-search-visibility-geo-starter",
  why:"Searchers are buyers with intent. Being found first — on Google, maps and AI answers — delivers enquiries without paying for every click, month after month.",
  goals:["customers"]}},
{area:"Video & social consistency",weight:6,
 q:"Does your business show up with useful video/social content every week?",
 help:"Between purchases, content keeps you first in mind — and gives past customers fresh reasons to return.",
 options:[
  {label:"Yes — a weekly rhythm that points at one offer",score:3},
  {label:"We post when we remember or have time",score:2},
  {label:"Rarely — pages look quiet or abandoned",score:1},
  {label:"No content presence at all",score:0}],
 upgrade:{title:"Faceless video & social consistency system",service:"Faceless Video & Social System",price:350,help:"Faceless UGC / Commercial AI Videos",nav:"social-media",demo:"social-content-calendar-automation",
  why:"One clear message, cut for every platform, keeps you remembered between purchases and warms past customers up before you invite them back — without you filming anything.",
  goals:["customers","back"]}},
{area:"Analytics & knowing your numbers",weight:7,
 q:"Do you know where your leads come from — and your repeat rate?",
 help:"Which marketing earns, what a returning customer is worth, and whether customers come back at all.",
 options:[
  {label:"Yes — tracked monthly, decisions use the numbers",score:3},
  {label:"We see traffic, but not what produces revenue",score:2},
  {label:"Rough guesses from the bank balance",score:1},
  {label:"No tracking — we genuinely don't know",score:0}],
 upgrade:{title:"Analytics, tracking & repeat-rate dashboard",service:"Analytics & Tracking Setup",price:450,help:"Analytics & Tracking",nav:"analytics",demo:"basic-analytics-dashboard",
  why:"Without tracking, budget follows opinion: good channels get cut and leaking ones keep spending. Knowing your repeat rate tells you exactly what retention is worth — in your own numbers.",
  goals:["order","time"]}},
{area:"Loyalty, membership & referral",weight:7,
 q:"Is there a reason — loyalty, membership, referral — for customers to stay and bring friends?",
 help:"Recurring income and referred customers are the calmest growth there is.",
 options:[
  {label:"Yes — members/loyal customers renew and refer",score:3},
  {label:"Informal perks for regulars, nothing structured",score:2},
  {label:"We discount occasionally and hope",score:1},
  {label:"Nothing — every sale starts from zero",score:0}],
 upgrade:{title:"Loyalty, membership & referral system",service:"Membership, Loyalty & Referral System",price:1000,help:"Kajabi",nav:"community",demo:"referral-program-system",
  why:"A structured reason to stay turns one-off buyers into recurring income, and a referral path turns your happiest customers into your best salespeople — trust travels with them.",
  goals:["back","order","recurring"]}},
{area:"Your goal",goal:true,
 q:"What is your biggest goal for the next 12 months?",
 help:"This weights your ranking — the upgrades that serve your goal rise to the top.",
 options:[
  {label:"Get more customers",small:"More enquiries, bookings and first sales",score:0,goal:"customers"},
  {label:"Bring customers back",small:"Repeat buyers and reactivated past customers",score:0,goal:"back"},
  {label:"Save time",small:"Automation instead of manual chasing",score:0,goal:"time"},
  {label:"Increase order value",small:"Bigger baskets, packages and upsells",score:0,goal:"order"},
  {label:"Grow recurring income",small:"Memberships, plans and renewals",score:0,goal:"recurring"}]}
];
var GOAL_LABEL={customers:"Get more customers",back:"Bring customers back",time:"Save time",order:"Increase order value",recurring:"Grow recurring income"};
var answers=new Array(QUESTIONS.length).fill(-1);
var step=0,lastResult=null;

function demoBySlug(slug){
  var demos=window.DEMOS||[];
  for(var i=0;i<demos.length;i++)if(demos[i].slug===slug)return demos[i];
  return null;
}
function priceLine(price){
  return '<span class="pc-price">Starting from '+money(price)+
    '<small>Members pay from '+money(price*0.7)+' — save 30%</small></span>';
}
function renderStep(focus){
  var item=QUESTIONS[step];
  el("ufStepLabel").textContent="Question "+(step+1)+" of "+QUESTIONS.length;
  el("ufProgressFill").style.width=Math.round(((step+1)/QUESTIONS.length)*100)+"%";
  el("ufArea").textContent=item.area;
  el("ufQuestion").textContent=item.q;
  el("ufQHelp").textContent=item.help||"";
  el("ufError").textContent="";
  el("ufBack").hidden=step===0;
  el("ufRetakeTop").hidden=step===0&&answers.every(function(a){return a===-1;});
  el("ufOptions").innerHTML=item.options.map(function(opt,i){
    var chosen=answers[step]===i;
    return '<button type="button" class="uf-option" data-uf-opt="'+i+'" aria-pressed="'+chosen+'">'+
      '<span class="uf-dot" aria-hidden="true">'+(chosen?"✓":"")+'</span>'+
      '<span>'+esc(opt.label)+(opt.small?'<small>'+esc(opt.small)+'</small>':"")+'</span></button>';
  }).join("");
  if(focus)el("ufQuestion").focus({preventScroll:true});
}
el("ufOptions").addEventListener("click",function(e){
  var btn=e.target.closest("[data-uf-opt]");
  if(!btn)return;
  answers[step]=parseInt(btn.dataset.ufOpt,10);
  renderStep(false);
  setTimeout(function(){
    if(step<QUESTIONS.length-1){step++;renderStep(true);}
    else finish();
  },260);
});
el("ufBack").addEventListener("click",function(){
  if(step>0){step--;renderStep(true);}
});
function resetQuiz(){
  answers=new Array(QUESTIONS.length).fill(-1);
  step=0;lastResult=null;
  el("ufResultPanel").hidden=true;
  el("ufSaveMsg").textContent="";el("ufReportMsg").textContent="";
  renderStep(false);
  el("ufQuizPanel").scrollIntoView({behavior:"smooth",block:"start"});
}
el("ufRetakeTop").addEventListener("click",resetQuiz);
el("ufRetake").addEventListener("click",resetQuiz);

function computeResult(){
  var goalOpt=QUESTIONS[QUESTIONS.length-1].options[answers[QUESTIONS.length-1]];
  var goal=goalOpt?goalOpt.goal:"back";
  var total=0,max=0,ranked=[];
  QUESTIONS.forEach(function(item,i){
    if(item.goal)return;
    var opt=item.options[answers[i]];
    var score=opt?opt.score:0;
    total+=score;max+=3;
    var gap=3-score;
    var impact=gap*item.weight+(item.upgrade.goals.indexOf(goal)>-1&&gap>0?6:0);
    ranked.push({item:item,answer:opt?opt.label:"",score:score,gap:gap,impact:impact});
  });
  var readiness=Math.round((total/max)*100);
  ranked.sort(function(a,b){return b.impact-a.impact||b.item.weight-a.item.weight;});
  var needed=ranked.filter(function(r){return r.gap>0;});
  return {goal:goal,readiness:readiness,ranked:ranked,needed:needed};
}
function band(score){
  if(score>=80)return {name:"Strong system — refine and compound",text:"Your foundations already keep customers close. Your next upgrades are refinements: small, well-chosen systems that compound what works."};
  if(score>=60)return {name:"Solid, with quiet leaks",text:"The business works, but money slips out between purchases and enquiries. Your top upgrades below are usually cheaper than new advertising."};
  if(score>=40)return {name:"Big upgrades available",text:"Customers you already earned are drifting away and demand leaks at several points. The good news: these are system problems, and systems get fixed in order — starting below."};
  return {name:"Start with upgrade #1",text:"Most growth is currently left to chance and memory. Do not buy everything at once: fix upgrade #1 first, let it pay, then move down the roadmap."};
}
function impactLabel(r){
  if(r.impact>=30)return "Very high impact";
  if(r.impact>=20)return "High impact";
  if(r.impact>=12)return "Worthwhile impact";
  return "Refinement";
}
function upgradeCard(r,rank){
  var u=r.item.upgrade,demo=demoBySlug(u.demo);
  var wa="https://wa.me/2347040542213?text="+encodeURIComponent(
    "Hi Iyanu, I took the Upgrade Finder quiz. My #"+rank+" upgrade is: "+u.title+
    " ("+u.service+", starting from "+money(u.price)+", members from "+money(u.price*0.7)+")."+
    " My goal for next year: "+GOAL_LABEL[lastResult.goal]+". Please help me with this upgrade.");
  return '<article class="uf-upgrade"><span class="n">'+rank+'</span><div>'+
    '<span class="uf-impact">'+impactLabel(r)+' · '+esc(r.item.area)+'</span>'+
    '<h4>'+esc(u.title)+'</h4>'+
    '<p class="uf-answer">You said: <b>'+esc(r.answer)+'</b></p>'+
    '<p><b style="color:var(--ink)">Why it earns:</b> '+esc(u.why)+'</p>'+
    '<div class="uf-row">'+priceLine(u.price)+
    '<span style="font-weight:750">'+esc(u.service)+'</span></div>'+
    '<div class="uf-row">'+
    '<a class="btn btn-primary btn-sm" href="'+wa+'" target="_blank" rel="noopener">Request help with this upgrade →</a>'+
    '<a class="btn btn-ghost btn-sm" href="#'+u.nav+'" data-nav="'+u.nav+'">See this service</a>'+
    (demo?'<a class="btn btn-ghost btn-sm" href="#demo/'+esc(demo.slug)+'" data-demo-open="'+esc(demo.slug)+'">See DEMO #'+demo.n+': '+esc(demo.title)+' →</a>':"")+
    '</div></div></article>';
}
function roadmapHTML(res){
  var list=res.needed.length?res.needed:res.ranked.slice(0,3);
  var phases=[
    {when:"Do now",title:"Next 30 days",items:list.slice(0,2),
     note:"Fix the biggest leak first — the one already costing you customers you earned."},
    {when:"Do next",title:"Next 90 days",items:list.slice(2,4),
     note:"Build the systems that compound: capture, follow-up and reasons to return."},
    {when:"Do later",title:"This year",items:list.slice(4),
     note:"Refinements and recurring income, once the foundations pay for them."}];
  return phases.map(function(ph){
    var items=ph.items.length?ph.items.map(function(r){
      var u=r.item.upgrade;
      return '<li><b>'+esc(u.title)+'</b><small>Starting from '+money(u.price)+' · members from '+money(u.price*0.7)+' (save 30%)</small></li>';
    }).join(""):'<li><b>Nothing urgent here</b><small>Your earlier phases cover the gaps — revisit after 90 days.</small></li>';
    return '<div class="uf-phase"><span class="uf-when">'+ph.when+'</span><h4>'+ph.title+'</h4>'+
      '<p style="color:var(--muted);margin:0;font-size:15px">'+ph.note+'</p><ul>'+items+'</ul></div>';
  }).join("");
}
function reportText(res){
  var b=band(res.readiness);
  var lines=[
   "YOUR NEXT UPGRADES — Revenue System Upgrade Finder",
   "Iyanu David Digital Revenue System · Bring customers back. Earn more.",
   "",
   "Upgrade Readiness Score: "+res.readiness+"/100 — "+b.name,
   "Your goal for the next 12 months: "+GOAL_LABEL[res.goal],
   "",
   "YOUR ANSWERS",
  ];
  QUESTIONS.forEach(function(item,i){
    var opt=item.options[answers[i]];
    lines.push((i+1)+". "+item.area+": "+(opt?opt.label:"—"));
  });
  lines.push("","YOUR NEXT UPGRADES (ranked by likely impact on income)");
  var shown=res.needed.length?res.needed.slice(0,6):res.ranked.slice(0,3);
  shown.forEach(function(r,i){
    var u=r.item.upgrade,demo=demoBySlug(u.demo);
    lines.push("","#"+(i+1)+" "+u.title+" ["+impactLabel(r)+"]",
      "   You said: "+r.answer,
      "   Why it earns: "+u.why,
      "   Paid service: "+u.service+" — starting from "+money(u.price)+
        " (members from "+money(u.price*0.7)+", save 30%)",
      demo?("   See it first: DEMO #"+demo.n+" "+demo.title+" (labelled demo, "+(demo.exactPrice?"":"starting from ")+window.rsDemoPriceLabel(demo)+")"):"");
  });
  var list=res.needed.length?res.needed:res.ranked.slice(0,3);
  function phase(title,items){
    lines.push("",title);
    if(!items.length){lines.push("   Nothing urgent here — revisit after 90 days.");return;}
    items.forEach(function(r){
      lines.push("   - "+r.item.upgrade.title+" (from "+money(r.item.upgrade.price)+
        ", members from "+money(r.item.upgrade.price*0.7)+")");
    });
  }
  lines.push("","YOUR UPGRADE ROADMAP");
  phase("DO NOW — next 30 days",list.slice(0,2));
  phase("DO NEXT — next 90 days",list.slice(2,4));
  phase("DO LATER — this year",list.slice(4));
  lines.push("",
   "Honest notes: this ranking is free insight from your answers, not a guarantee of results.",
   "Minimum project charge $250. Members save 30% on every project ($150/month, $600/6 months, $1,000/year).",
   "Exact scope and price are confirmed in writing before any paid work begins.",
   "",
   "Next step: book a strategy call or message Iyanu on WhatsApp +234 704 054 2213",
   "Email: iyanudaviddigitalrevenues@gmail.com");
  return lines.join("\n");
}
function finish(){
  lastResult=computeResult();
  var res=lastResult,b=band(res.readiness);
  el("ufResultPanel").hidden=false;
  el("ufScoreNum").textContent=res.readiness;
  el("ufScoreBar").style.width=res.readiness+"%";
  el("ufScoreBand").textContent="Upgrade Readiness Score — "+b.name;
  el("ufScoreText").textContent=b.text;
  el("ufGoalText").textContent="Your goal: "+GOAL_LABEL[res.goal]+" — your ranking is weighted toward it.";
  var shown=res.needed.length?res.needed.slice(0,6):res.ranked.slice(0,3);
  el("ufUpgrades").innerHTML=
    (res.needed.length?"":'<p class="sub">Every system is in place — genuinely rare. These are your best refinements:</p>')+
    shown.map(function(r,i){return upgradeCard(r,i+1);}).join("");
  el("ufRoadmap").innerHTML=roadmapHTML(res);
  if(window.rsSetInterest){var ufTop=(res.needed.length?res.needed:res.ranked).slice(0,3)
    .map(function(r){return r.item.upgrade.title;});
   window.rsSetInterest("Upgrade Finder: readiness "+res.readiness+"/100; goal: "+GOAL_LABEL[res.goal]+
    "; next upgrades: "+ufTop.join(", "),
    "I took the Upgrade Finder quiz (readiness "+res.readiness+"/100, goal: "+GOAL_LABEL[res.goal]+
    "). My next upgrades: "+ufTop.join(", ")+". Please include this in my free revenue audit.");}
  el("ufResultPanel").scrollIntoView({behavior:"smooth",block:"start"});
  if(typeof window.rsTrack==="function")window.rsTrack("upgrade_finder_complete",{score:res.readiness,goal:res.goal});
}

/* prefill returning visitors */
try{
  var prev=JSON.parse(window.localStorage.getItem("rs_entered_v1")||"null");
  if(prev){
    [["ufName",prev.name],["ufEmail",prev.email],["ufPhone",prev.phone],
     ["ufBiz",prev.biz],["ufIndustry",prev.industry]].forEach(function(pr){
      var f=el(pr[0]);if(f&&pr[1]&&!f.value)f.value=pr[1];});
  }
}catch(e){}

/* download / print / copy roadmap */
el("ufDownload").addEventListener("click",function(){
  if(!lastResult)return;
  var blob=new Blob([reportText(lastResult)],{type:"text/plain;charset=utf-8"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="my-next-upgrades-roadmap.txt";a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
  el("ufReportMsg").textContent="Roadmap downloaded — your answers, ranked upgrades and 30/90/365-day plan.";
});
el("ufPrint").addEventListener("click",function(){
  if(!lastResult)return;
  var sheet=el("printSheet"),txt=el("printText");
  if(sheet&&txt){txt.textContent=reportText(lastResult);sheet.hidden=false;
    document.body.classList.add("doc-print-open");
    var c=el("printClose");if(c)c.focus();}
  else el("ufReportMsg").textContent="Print view unavailable here — download the roadmap instead.";
});
el("ufCopy").addEventListener("click",function(){
  if(!lastResult)return;
  var report=reportText(lastResult);
  function done(){el("ufReportMsg").textContent="Roadmap copied — paste it anywhere.";}
  function fallback(){
    var ta=document.createElement("textarea");ta.value=report;
    ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
    ta.select();try{document.execCommand("copy");done();}
    catch(e){el("ufReportMsg").textContent="Copy failed — download the roadmap instead.";}
    document.body.removeChild(ta);
  }
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(report).then(done,fallback);
  else fallback();
});

/* save privately for Iyanu, tagged Upgrade Finder */
el("ufSaveForm").addEventListener("submit",function(e){
  e.preventDefault();
  var err=el("ufSaveError");
  if(!lastResult){err.textContent="Finish the 12-question quiz first — then your roadmap can be saved.";return;}
  var name=val("ufName"),email=val("ufEmail"),phone=val("ufPhone");
  if(!name||!validEmail(email)||phone.replace(/[^0-9]/g,"").length<7){
    err.textContent="Please add your name, a valid email and WhatsApp number, so Iyanu can reply personally with your tailored offer.";
    return;
  }
  err.textContent="";
  var res=lastResult;
  var top=(res.needed.length?res.needed:res.ranked).slice(0,6);
  var topNames=top.map(function(r,i){
    return "#"+(i+1)+" "+r.item.upgrade.title+" (from "+money(r.item.upgrade.price)+")";
  });
  var answerSummary=QUESTIONS.map(function(item,i){
    var opt=item.options[answers[i]];
    return item.area+": "+(opt?opt.label:"—");
  }).join(" · ");
  var details=[
    "Upgrade Finder",
    "Upgrade Readiness Score "+res.readiness+"/100",
    "Goal: "+GOAL_LABEL[res.goal],
    "Next upgrades: "+topNames.join(" · "),
    "Roadmap — Do now (30d): "+top.slice(0,2).map(function(r){return r.item.upgrade.title;}).join(", ")+
      " | Do next (90d): "+top.slice(2,4).map(function(r){return r.item.upgrade.title;}).join(", ")+
      " | Do later (this year): "+top.slice(4).map(function(r){return r.item.upgrade.title;}).join(", "),
    "Answers: "+cut(answerSummary,420)
  ].join(" · ");
  var helpSeen={},help=[];
  top.forEach(function(r){var h=r.item.upgrade.help;
    if(!helpSeen[h]){helpSeen[h]=1;help.push(h);}});
  if(help.indexOf("Free Revenue Audit")===-1)help.push("Free Revenue Audit");
  var lead={
    name:name,email:email,phone:phone,
    biz:cut((val("ufBiz")||val("ufIndustry")||"Business")+" — Upgrade Finder · "+details,950),
    site:val("ufSite"),
    industry:cut((val("ufIndustry")||"Not stated")+" · Upgrade Finder · Goal: "+GOAL_LABEL[res.goal]+
      " · Readiness "+res.readiness+"/100",240),
    challenge:{"customers":"Not enough leads / enquiries",
      "back":"Customers buy once and never return",
      "time":"Missed follow-ups and enquiries",
      "order":"Other","recurring":"No email marketing / retention system"}[res.goal]||"Other",
    revenue:"Prefer not to say",
    help:help,need:"Upgrade Finder — "+GOAL_LABEL[res.goal],
    interest:"Upgrade Finder: readiness "+res.readiness+"/100; next upgrades: "+topNames.join(", "),
    budget:"Prefer not to say",timeline:"Do now 30d / next 90d / later this year (roadmap)",
    source:"Upgrade Finder — "+details
  };
  if(typeof window.markEntered==="function")window.markEntered(lead);
  if(typeof window.sendLead==="function"){
    window.sendLead(lead,el("ufSaveMsg"),el("ufFallback"),el("ufFallbackWa"),el("ufFallbackMail"))
      .then(function(ok){
        if(ok)el("ufSaveMsg").textContent="✓ Sent — thank you. Your roadmap is tagged “Upgrade Finder” with your score, goal and ranked upgrades. If you don't hear back within one business day, message Iyanu on WhatsApp. You're in safe hands.";
      });
  }else{
    el("ufSaveMsg").textContent="One tap below sends your roadmap straight to Iyanu so nothing is lost.";
    if(window.leadWhatsApp)el("ufFallbackWa").href=
      window.leadWhatsApp("Hi Iyanu, here is my Upgrade Finder roadmap:",lead);
    if(window.leadMailto)el("ufFallbackMail").href=
      window.leadMailto("Upgrade Finder roadmap — "+(val("ufBiz")||name),lead);
    el("ufFallback").hidden=false;
  }
  if(typeof window.rsTrack==="function")window.rsTrack("upgrade_finder_save",{score:res.readiness,goal:res.goal});
});

renderStep(false);
})();

;

/* ============================================================
   REVENUE INTELLIGENCE — all 200 insights
   20 per approved category. Each: headline, Forecast/Trend/
   Opportunity label, named source, what's changing + why,
   earn more from what you have, action step, related paid
   service + starting price + member saving, labelled Demo
   Project link, hire CTA. Today's Insight rotates by date;
   archive is searchable/filterable; save-for-later persists
   on the visitor's device; email signup saves to the Lead
   Database via window.sendLead, tagged "Daily Insight".
   Free = insight only. Paid work from $250, members save 30%.
   ============================================================ */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
if(!el("riArchive"))return;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function money(n){n=Number(n);if(!isFinite(n))n=0;return "$"+Math.round(n).toLocaleString("en-US");}

/* Batch 59: INSIGHTS data lazy-loaded from assets/rs-insights-66.js
   (see loader at the end of this IIFE); title index for the Vault
   count lives in the Value Vault section below. */
var INSIGHTS=null,rs59Started=false,rs59Loading=false;
function riInit(){
if(rs59Started||!INSIGHTS)return;rs59Started=true;

var CATS=[],INDS=[];
INSIGHTS.forEach(function(x){
 if(CATS.indexOf(x.cat)===-1)CATS.push(x.cat);
 x.ind.forEach(function(i){if(INDS.indexOf(i)===-1)INDS.push(i);});
});
INDS.sort();

function savedSet(){
 try{return JSON.parse(window.localStorage.getItem("rs_ri_saved_v1")||"[]");}catch(e){return [];}
}
function setSaved(a){
 try{window.localStorage.setItem("rs_ri_saved_v1",JSON.stringify(a));}catch(e){}
}
var saved=savedSet(),savedOnly=false;

function cardHTML(x,headingTag){
 var isSaved=saved.indexOf(x.n)>-1;
 var member=Math.round(x.price*0.7);
 return '<div class="ri-meta"><span class="ri-tag '+x.label.toLowerCase()+'">'+esc(x.label)+'</span>'+
  '<span class="ri-cat">'+esc(x.cat)+'</span><span class="ri-size">Insight #'+x.n+' · '+esc(x.size)+' · '+esc(x.ind.join(", "))+'</span></div>'+
  '<'+headingTag+'>'+esc(x.head)+'</'+headingTag+'>'+
  '<div class="ri-grid2">'+
  '<div class="ri-box"><b>What\'s changing — and why it matters</b><p>'+esc(x.changing)+'</p></div>'+
  '<div class="ri-box"><b>Earn more with what you already have</b><p>'+esc(x.earn)+'</p></div>'+
  '<div class="ri-box"><b>Your simple action step</b><p>'+esc(x.action)+'</p></div>'+
  '<div class="ri-box"><b>Related paid service</b><p>'+esc(x.service)+' — built for you by Iyanu, scope and exact price confirmed in writing first.</p>'+
  '<p class="ri-price">Starting from '+money(x.price)+' <small>· Members pay from '+money(member)+' (save 30%)</small></p><p style="color:var(--muted);font-size:14px;margin-top:6px">Same starting price as the linked demo below — one scope, one anchor. Exact scope confirmed in writing first.</p></div>'+
  '</div>'+
  '<p class="ri-source"><b>Source:</b> '+esc(x.source)+'. Labelled '+esc(x.label)+' — insight, not a guarantee.</p>'+
  '<div class="ri-actions">'+
  '<a class="btn btn-primary btn-sm" href="https://wa.me/2347040542213?text='+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website. I read Revenue Intelligence Insight #"+x.n+" ("+x.head+") and I'd like you to build this for my business. Please send my Free Revenue Audit first.")+'" target="_blank" rel="noopener">Hire Iyanu to build this →</a>'+
  '<a class="btn btn-ghost btn-sm" href="#demo/'+esc(x.demo)+'">'+esc(x.demoTitle)+' →</a>'+
  '<button class="btn btn-ghost btn-sm ri-save" type="button" data-ri-save="'+x.n+'" aria-pressed="'+(isSaved?"true":"false")+'">'+(isSaved?"★ Saved for later":"☆ Save for later")+'</button>'+
  '</div>';
}

/* Today's Insight — rotates by date */
var now=new Date();
var dayIndex=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
var todayIdx=((dayIndex%INSIGHTS.length)+INSIGHTS.length)%INSIGHTS.length;
var dateLabel=now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
el("riDateLabel").textContent="Today's Insight · "+dateLabel;
el("riToday").innerHTML='<article class="ri-today" id="riTodayCard">'+cardHTML(INSIGHTS[todayIdx],"h3")+'</article>';

/* This Week's Opportunities — next 7 days */
el("riWeek").innerHTML=[0,1,2,3,4,5,6].map(function(off){
 var x=INSIGHTS[(todayIdx+off)%INSIGHTS.length];
 var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+off);
 var when=off===0?"Today":off===1?"Tomorrow":d.toLocaleDateString("en-GB",{weekday:"long"});
 return '<button type="button" data-ri-jump="'+x.n+'"><span>'+esc(when)+' · '+esc(d.toLocaleDateString("en-GB",{day:"numeric",month:"short"}))+'</span>'+
  '<b>'+esc(x.head)+'</b><span>'+esc(x.label)+' · '+esc(x.cat)+' · Insight #'+x.n+'</span></button>';
}).join("");

/* Archive */
el("riArchive").innerHTML=INSIGHTS.map(function(x){
 return '<article class="ri-card" id="ri-insight-'+x.n+'" data-n="'+x.n+'">'+cardHTML(x,"h3")+'</article>';
}).join("");

/* Filters */
var topicSel=el("riTopic"),topicInput=el("riTopicInput");
CATS.forEach(function(c){
 var o=document.createElement("option");o.textContent=c;topicSel.appendChild(o);
 var o2=document.createElement("option");o2.textContent=c;topicInput.appendChild(o2);
});
var anyTopic=document.createElement("option");anyTopic.textContent="All topics — surprise me";topicInput.insertBefore(anyTopic,topicInput.firstChild);topicInput.selectedIndex=0;
INDS.forEach(function(i){if(i==="All industries")return;var o=document.createElement("option");o.textContent=i;el("riIndustry").appendChild(o);});

function applyFilters(){
 var q=(el("riSearch").value||"").toLowerCase().trim();
 var topic=topicSel.value,size=el("riSize").value,ind=el("riIndustry").value;
 var shown=0;
 INSIGHTS.forEach(function(x){
  var card=el("ri-insight-"+x.n);
  var hay=(x.head+" "+x.cat+" "+x.label+" "+x.size+" "+x.ind.join(" ")+" "+x.changing+" "+x.earn+" "+x.action+" "+x.service+" "+x.source).toLowerCase();
  var ok=(!q||hay.indexOf(q)>-1)&&(!topic||x.cat===topic)&&
   (!size||x.size===size||x.size==="All sizes")&&
   (!ind||x.ind.indexOf(ind)>-1||x.ind.indexOf("All industries")>-1)&&
   (!savedOnly||saved.indexOf(x.n)>-1);
  card.hidden=!ok; if(ok)shown++;
 });
 el("riCount").textContent="Showing "+shown+" of "+INSIGHTS.length+" insights";
 el("riEmpty").hidden=shown!==0;
 el("riSavedCount").textContent=saved.length?("You have "+saved.length+" saved for later on this device."):"";
}
["riSearch","riTopic","riSize","riIndustry"].forEach(function(id){
 el(id).addEventListener("input",applyFilters);
 el(id).addEventListener("change",applyFilters);
});
el("riSavedOnly").addEventListener("click",function(){
 savedOnly=!savedOnly;
 this.setAttribute("aria-pressed",savedOnly?"true":"false");
 applyFilters();
});
el("riClear").addEventListener("click",function(){
 el("riSearch").value="";topicSel.value="";el("riSize").value="";el("riIndustry").value="";
 savedOnly=false;el("riSavedOnly").setAttribute("aria-pressed","false");
 applyFilters();
});

/* Save for later (device-local) + week jump */
document.addEventListener("click",function(e){
 var saveBtn=e.target.closest("[data-ri-save]");
 if(saveBtn){
  var n=parseInt(saveBtn.dataset.riSave,10),i=saved.indexOf(n);
  if(i>-1)saved.splice(i,1);else saved.push(n);
  setSaved(saved);
  document.querySelectorAll('[data-ri-save="'+n+'"]').forEach(function(b){
   var on=saved.indexOf(n)>-1;
   b.setAttribute("aria-pressed",on?"true":"false");
   b.textContent=on?"★ Saved for later":"☆ Save for later";
  });
  if(typeof window.rsTrack==="function")window.rsTrack("ri_save_toggle",{insight:n,saved:saved.indexOf(n)>-1});
  applyFilters();
  return;
 }
 var jump=e.target.closest("[data-ri-jump]");
 if(jump){
  var card=el("ri-insight-"+jump.dataset.riJump);
  if(card){
   if(card.hidden){el("riClear").click();}
   card.scrollIntoView({behavior:"smooth",block:"start"});
  }
 }
});
applyFilters();

/* Email signup — tagged "Daily Insight" for Iyanu */
el("riSignupForm").addEventListener("submit",function(e){
 e.preventDefault();
 var name=el("riName").value.trim(),email=el("riEmail").value.trim(),
     biz=el("riBiz").value.trim(),industry=el("riIndustryInput").value.trim(),
     size=el("riSizeInput").value,topic=topicInput.value;
 var err=el("riSignupError");
 if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
  err.textContent="Please add your name and a valid email so the daily insight can reach you.";
  return;
 }
 err.textContent="";
 var details="Daily Insight signup · Size: "+size+" · Topic: "+topic+" · Today's insight #"+INSIGHTS[todayIdx].n;
 var lead={
  name:name,email:email,phone:"",
  biz:((biz||industry||"Business")+" — Daily Insight · "+details).slice(0,950),
  site:"",
  industry:((industry||"Not stated")+" · Daily Insight · "+size+" · "+topic).slice(0,240),
  challenge:"Other",
  revenue:"Prefer not to say",
  help:["Daily Insight","Free Revenue Audit"],
  source:"Daily Insight — "+details
 };
 if(typeof window.markEntered==="function")window.markEntered(lead);
 if(typeof window.sendLead==="function"){
  window.sendLead(lead,el("riSignupMsg"),el("riFallback"),el("riFallbackWa"),el("riFallbackMail"))
   .then(function(ok){
    if(ok)el("riSignupMsg").textContent="✓ Welcome home, "+name.split(/\s+/)[0]+". You're on the Daily Insight list — tagged “Daily Insight” so Iyanu can tailor future series to your "+size.toLowerCase()+" business. One calm idea a day, no spam, reply “stop” any time.";
   });
 }else{
  el("riSignupMsg").textContent="One tap below sends your signup straight to Iyanu so nothing is lost.";
  if(window.leadWhatsApp)el("riFallbackWa").href=window.leadWhatsApp("Hi Iyanu, please add me to the Daily Insight list:",lead);
  if(window.leadMailto)el("riFallbackMail").href=window.leadMailto("Daily Insight signup — "+(biz||name),lead);
  el("riFallback").hidden=false;
 }
 if(typeof window.rsTrack==="function")window.rsTrack("ri_daily_signup",{size:size,topic:topic});
});
}
function rs59Base(){var s=document.querySelector('script[src*="rs-app-"]');if(s&&s.src){try{return new URL(s.src,location.href).href.replace(/assets\/[^/]+$/,"assets/");}catch(e){}}return "assets/";}function rs59After(){var m=location.hash.match(/ri-insight-\d+/);if(m){var c=el(m[0]);if(c)c.scrollIntoView({block:"start"});}}function rs59Fail(){rs59Loading=false;var bt=el("riToday");if(bt)bt.removeAttribute("aria-busy");if(rs59Started)return;var t=el("riToday");if(t)t.innerHTML='<p class="ri-load-fail">Today\'s insight could not load just now. <button type="button" class="btn btn-ghost btn-sm" data-ri-retry>Try again</button> or <a href="https://wa.me/2347040542213?text=Hi%20Iyanu%2C%20I%20found%20you%20through%20the%20Revenue%20System%20website.%20I%20was%20reading%20Revenue%20Intelligence.">ask Iyanu on WhatsApp</a>.</p>';var c=el("riCount");if(c)c.textContent="Insights could not load — tap Try again above.";}function rs59Ensure(){if(rs59Started)return;if(window.__RS_INSIGHTS&&window.__RS_INSIGHTS.length){INSIGHTS=window.__RS_INSIGHTS;riInit();rs59After();return;}if(rs59Loading)return;rs59Loading=true;var bt=el("riToday");if(bt)bt.setAttribute("aria-busy","true");var sc=document.createElement("script");sc.src=rs59Base()+"rs-insights-66.js";sc.async=true;sc.onload=function(){rs59Loading=false;var bt=el("riToday");if(bt)bt.removeAttribute("aria-busy");if(window.__RS_INSIGHTS&&window.__RS_INSIGHTS.length){INSIGHTS=window.__RS_INSIGHTS;riInit();rs59After();}else rs59Fail();};sc.onerror=rs59Fail;document.head.appendChild(sc);}window.__rsEnsureInsights=rs59Ensure;function rs59Wanted(){return /(^#|\/)revenue-intelligence(\/|$)/.test(location.hash)||location.hash.indexOf("ri-insight-")>-1;}if(rs59Wanted())rs59Ensure();window.addEventListener("hashchange",function(){if(rs59Wanted())rs59Ensure();});function rs59Intent(ev){var a=ev.target&&ev.target.closest?ev.target.closest('[data-nav="revenue-intelligence"],a[href*="revenue-intelligence"],[data-ri-retry]'):null;if(a)rs59Ensure();}document.addEventListener("click",rs59Intent,true);document.addEventListener("mouseover",rs59Intent,true);document.addEventListener("focusin",rs59Intent,true);var rs59Form=el("riSignupForm");if(rs59Form)rs59Form.addEventListener("submit",function(ev){if(rs59Started)return;ev.preventDefault();rs59Ensure();var er=el("riSignupError");if(er)er.textContent="Insights are loading — please tap sign up again in a moment.";});
})();

;

/* Launch-audit hardening (12 Dec 2026): cap very long input, stop double submits. */
(function(){
  document.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea").forEach(function(el){
    if(!el.getAttribute("maxlength")) el.setAttribute("maxlength", el.tagName==="TEXTAREA" ? "2000" : "200");
  });
  document.querySelectorAll("form").forEach(function(f){
    f.addEventListener("submit", function(){
      var btns=f.querySelectorAll("button[type=submit],button:not([type])");
      btns.forEach(function(b){ if(b.disabled) return; b.disabled=true; setTimeout(function(){ b.disabled=false; }, 4000); });
    }, true);
  });
})();

;

/* Website contact recognition: every visitor WhatsApp/email CTA starts with
   the exact opening sentence so Iyanu's WhatsApp greeting and Gmail
   filter/template can recognise website enquiries. Service, membership,
   audit, booking and demo context is preserved after that first sentence. */
(function(){
 var OPENING="Hi Iyanu, I found you through the Revenue System website.";
 function cleanDots(t){return String(t||"").replace(/(^|[^.])\.\.(?!\.)/g,"$1.");}
 function contextAfter(msg){
  msg=(msg||"").trim();
  if(msg.indexOf(OPENING)===0)return msg.slice(OPENING.length).trim();
  msg=msg.replace(/^(hi|hello|bonjour)\s+Iyanu\s*[,!:]\s*/i,"");
  msg=msg.replace(/^I found you through the Revenue System website\.?\s*/i,"").trim();
  if(msg&&msg.charAt(0)>="a"&&msg.charAt(0)<="z")msg=msg.charAt(0).toUpperCase()+msg.slice(1);
  return msg;
 }
 function normalizeHref(href){
  if(!href)return href;
  try{
   if(/^https:\/\/wa\.me\//i.test(href)){
    var url=new URL(href),text=url.searchParams.get("text")||"";
    if(text.trim().indexOf(OPENING)===0){var clean=cleanDots(text.trim());
     if(clean===text.trim())return href;
     url.searchParams.set("text",clean);return url.toString().replace(/\+/g,"%20");}
    var ctx=contextAfter(text);
    url.searchParams.set("text",OPENING+(ctx?" "+ctx:""));
    return url.toString().replace(/\+/g,"%20");
   }
   if(/^mailto:/i.test(href)){
    var rest=href.slice(7),qIndex=rest.indexOf("?"),
        addr=qIndex>-1?rest.slice(0,qIndex):rest,
        params=new URLSearchParams(qIndex>-1?rest.slice(qIndex+1):""),
        body=params.get("body")||"";
    if(!params.get("subject"))params.set("subject","Revenue System website enquiry");
    if(body.trim().indexOf(OPENING)!==0){
     var mctx=contextAfter(body);
     params.set("body",cleanDots(OPENING+(mctx?"\n\n"+mctx:"")));
    }else if(cleanDots(body)!==body)params.set("body",cleanDots(body));
    return "mailto:"+addr+"?"+params.toString().replace(/\+/g,"%20");
   }
  }catch(e){}
  return href;
 }
 function normalizeAnchor(a){
  if(!a||!a.getAttribute)return;
  var href=a.getAttribute("href"); if(!href)return;
  var next=normalizeHref(href);
  if(next!==href)a.setAttribute("href",next);
 }
 function scan(root){
  if(!root)return;
  if(root.nodeType===1&&root.matches&&root.matches("a[href]"))normalizeAnchor(root);
  if(root.querySelectorAll)root.querySelectorAll("a[href]").forEach(normalizeAnchor);
 }
 scan(document);
 document.addEventListener("click",function(e){
  var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;
  if(a)normalizeAnchor(a);
 },true);
 if(window.MutationObserver&&document.body){
  new MutationObserver(function(mutations){
   mutations.forEach(function(m){
    if(m.type==="attributes")normalizeAnchor(m.target);
    m.addedNodes&&m.addedNodes.forEach(scan);
   });
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
 }
 window.__rsContactOpening=OPENING;
 window.__rsNormalizeContactHref=normalizeHref;
})();

;

/* ============================================================
   VALUE VAULT + RECOMMENDED TOOLS
   Counts are computed live from the site's real shelves
   (insights archive, demo grid, SERVICES, proof, portfolio,
   videos, blog, Ask Anything, templates) — never invented.
   Affiliate links: RS_RECOMMENDED_TOOLS.affiliateUrl stays
   empty until Iyanu is approved by a program and supplies his
   own tracked URL; then swap it in here in a future edit and
   the button automatically becomes a sponsored affiliate link.
   ============================================================ */
(function(){
"use strict";
function el(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>\"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var WA="https://wa.me/2347040542213?text="+encodeURIComponent("Hi Iyanu, I found you through the Revenue System website. ");
function lead(){try{return JSON.parse(window.localStorage.getItem("rs_entered_v1")||"null");}catch(e){return null;}}
function store(key,val){try{window.localStorage.setItem(key,JSON.stringify(val));}catch(e){}}
function read(key,fb){try{var v=JSON.parse(window.localStorage.getItem(key)||"null");return v==null?fb:v;}catch(e){return fb;}}

var BUNDLES=[
 {id:"leak",title:"Fix My Biggest Leak",desc:"Audits, scores and quizzes that name where money slips away — start here when you don't know yet."},
 {id:"back",title:"Bring Customers Back",desc:"Win-back, reactivation, loyalty and retention — revenue from people who already paid you."},
 {id:"enquiries",title:"Get More Enquiries",desc:"SEO, GEO, lead magnets and landing pages so the right people find you and raise a hand."},
 {id:"convert",title:"Convert More Visitors",desc:"Websites, sales pages and offers that turn the traffic you already have into bookings and sales."},
 {id:"automate",title:"Automate Follow-Up",desc:"Instant replies, reminders, chatbots and workflows — no enquiry left waiting, no customer forgotten."},
 {id:"content",title:"Content & Video",desc:"Faceless AI video, social systems and series formats that keep you in front of buyers daily."},
 {id:"tools",title:"Tools & Systems",desc:"CRM, courses, analytics, maintenance and the platforms your system runs on."},
 {id:"learn",title:"Learn & Grow",desc:"Insights, articles, answers, toolkit previews and community — calm growth, in plain language."},
 {id:"proof",title:"Proof & Examples",desc:"Real client work, personal projects and labelled DEMOs — judge the capability yourself."}
];
function bundleTitle(id){var b=BUNDLES.filter(function(x){return x.id===id;})[0];return b?b.title:id;}
function bundleFor(text,fallback){
 var t=(text||"").toLowerCase();
 if(/win-back|reactivat|retention|loyalty|bring.*back|lapsed|repeat|reorder|renewal|vip|gift card|prepaid/.test(t))return "back";
 if(/automat|follow-up|follow up|reminder|chatbot|workflow|n8n|whatsapp|missed|no-show|cancellation|waitlist fill|failed.payment|dunning/.test(t))return "automate";
 if(/video|ugc|social|content|youtube|tiktok|unboxing|commercial/.test(t))return "content";
 if(/seo|google|visibility|lead magnet|landing|enquir|leads|local search|geo/.test(t))return "enquiries";
 if(/website|sales page|conversion|convert|checkout|booking page|redesign|portfolio site/.test(t))return "convert";
 if(/audit|scorecard|leak|quiz|calculator|roadmap|consult/.test(t))return "leak";
 return fallback||"learn";
}

/* ---------- build the catalog from real shelves ---------- */
var items=[];
function vvNorm(t){
 return String(t||"").toLowerCase().replace(/['\u2019]/g,"").replace(/[-\u2013\u2014]/g,"").replace(/\s+/g," ").trim();
}
var vvSeen={};
function add(type,title,desc,nav,scroll,bundle,keys){
 if(!title)return;
 var dk=vvNorm(title)+"|"+type+"|"+(nav||"")+"|"+(scroll||"");
 if(vvSeen[dk])return;
 vvSeen[dk]=1;
 items.push({key:type+"|"+title+"|"+(scroll||nav),type:type,title:String(title).trim(),desc:String(desc||"").trim(),nav:nav,scroll:scroll||null,bundle:bundle,keys:vvNorm(title+" "+desc+" "+type+" "+bundleTitle(bundle)+" "+(keys||""))});
}
/* Revenue Intelligence insights — Batch 59 title index (full data lazy;
   identical titles/categories/ids, so the Vault total is unchanged) */
var RS59_INSIGHT_INDEX=[[1,"Bring Customers Back","Your past buyers are your cheapest 2027 growth channel"],[2,"Bring Customers Back","Win-back at 90 days beats discounting to strangers"],[3,"Automation","Missed-call text-back saves jobs while you work"],[4,"Automation","Five-minute lead response beats five-hour follow-up"],[5,"AI Tools","AI assistants work best narrow, supervised, logged"],[6,"AI Tools","Agent hype will fade; useful assistants will stay"],[7,"Email and WhatsApp","Automated flows earn more than one-off campaigns"],[8,"Email and WhatsApp","Welcome sequences set expectations and first sales"],[9,"SEO and AI Search","AI answers reduce clicks; visibility still matters"],[10,"SEO and AI Search","Google Business Profile is the local homepage"],[11,"Video and Social","Short video is the new shop window"],[12,"Video and Social","Faceless UGC tests offers before ad spend"],[13,"Websites and Conversion","Visitors decide in seconds if you look professional"],[14,"Websites and Conversion","Booking paths must work on one thumb"],[15,"Analytics","If it is not tracked, it is opinion"],[16,"Analytics","Revenue attribution ends channel arguments"],[17,"Pricing and Offers","Clear starting prices increase enquiry quality"],[18,"Pricing and Offers","Membership discounts reward commitment visibly"],[19,"Industry Spotlights","Clinics: recall systems fill diaries quietly"],[20,"Industry Spotlights","Salons: rebooking before clients leave wins"],[21,"Bring Customers Back","Customers who left years ago still remember good service"],[22,"Bring Customers Back","A simple “we miss you” sequence can revive dormant lists"],[23,"Automation","Appointment reminders cut no-shows without staff calls"],[24,"Automation","Quote follow-up automation closes polite silence"],[25,"AI Tools","AI search answers reward clear, cited expertise"],[26,"AI Tools","Voice AI booking is coming to local services"],[27,"Email and WhatsApp","Abandoned cart emails rescue high-intent buyers"],[28,"Email and WhatsApp","Post-purchase emails create second orders"],[29,"SEO and AI Search","Reviews influence rankings and human trust"],[30,"SEO and AI Search","FAQ pages feed search and AI answers"],[31,"Video and Social","Product unboxing builds desire in seconds"],[32,"Video and Social","Before-and-after content proves transformation"],[33,"Websites and Conversion","Clear prices filter tyre-kickers politely"],[34,"Websites and Conversion","Proof above the fold calms sceptical visitors"],[35,"Analytics","Dashboards should answer one question weekly"],[36,"Analytics","Lead source tracking shows what actually works"],[37,"Pricing and Offers","Bundles raise order value without pressure"],[38,"Pricing and Offers","Guarantees reduce risk when honestly bounded"],[39,"Industry Spotlights","Restaurants: guest capture turns meals into lists"],[40,"Industry Spotlights","E-commerce: repeat purchase beats new traffic"],[41,"Bring Customers Back","Repeat buyers spend more and complain less"],[42,"Bring Customers Back","Birthday messages turn one visit into a yearly ritual"],[43,"Automation","Review requests work best within 24 hours"],[44,"Automation","Invoice chasers get paid without awkward calls"],[45,"AI Tools","AI video lowers ad cost, trust still needs humans"],[46,"AI Tools","Prompt libraries become business assets"],[47,"Email and WhatsApp","WhatsApp works when customers asked to hear from you"],[48,"Email and WhatsApp","Plain-text emails can outperform designed blasts"],[49,"SEO and AI Search","Local pages win 'near me' intent"],[50,"SEO and AI Search","Entity clarity helps AI recommend your business"],[51,"Video and Social","Founder face builds trust faster than logos"],[52,"Video and Social","Captions decide silent-scroll success"],[53,"Websites and Conversion","Slow sites quietly tax every campaign"],[54,"Websites and Conversion","One page, one offer, one next step converts"],[55,"Analytics","Repeat purchase rate predicts business health"],[56,"Analytics","Cohort analysis reveals customer quality"],[57,"Pricing and Offers","Founding prices need honest deadlines"],[58,"Pricing and Offers","Payment plans widen premium buyer pool"],[59,"Industry Spotlights","Real estate: past-client nurture creates listings"],[60,"Industry Spotlights","Coaches: completion systems create testimonials"],[61,"Bring Customers Back","Lapsed members need a reason, not a price cut"],[62,"Bring Customers Back","Reactivation works best before competitors re-educate them"],[63,"Automation","Onboarding checklists stop new clients drifting away"],[64,"Automation","CRM pipelines show money stuck between stages"],[65,"AI Tools","AI summaries turn calls into follow-up actions"],[66,"AI Tools","Personalization needs clean first-party data first"],[67,"Email and WhatsApp","Segmentation beats sending everyone everything"],[68,"Email and WhatsApp","Re-engagement cleans lists and revives buyers"],[69,"SEO and AI Search","Fresh content beats thin content at scale"],[70,"SEO and AI Search","Video answers rank in search and social"],[71,"Video and Social","One video, five platform cuts, one message"],[72,"Video and Social","Live Q&A turns followers into community"],[73,"Websites and Conversion","Trust badges need real substance behind them"],[74,"Websites and Conversion","Forms should ask less, follow up more"],[75,"Analytics","Call tracking proves local marketing value"],[76,"Analytics","Funnel drop-off points hide recoverable money"],[77,"Pricing and Offers","Anchor pricing makes middle options obvious"],[78,"Pricing and Offers","Free insight builds trust; free work destroys value"],[79,"Industry Spotlights","Trades: missed calls are missed jobs"],[80,"Industry Spotlights","Fitness: trial follow-up decides membership"],[81,"Bring Customers Back","The second purchase is where profit starts"],[82,"Bring Customers Back","Referrals from happy customers beat cold ads"],[83,"Automation","Cancellation waitlists refill empty slots automatically"],[84,"Automation","Quiet failed-payment recovery protects recurring revenue"],[85,"AI Tools","AI drafts, humans approve: the trust-safe workflow"],[86,"AI Tools","Your FAQ library is an AI asset waiting to be built"],[87,"Email and WhatsApp","Reply-friendly emails start conversations, not just clicks"],[88,"Email and WhatsApp","Preference centres reduce unsubscribes and complaints"],[89,"SEO and AI Search","Original experience wins AI citations over rewritten content"],[90,"SEO and AI Search","Structured data helps machines quote you correctly"],[91,"Video and Social","Customer stories on camera outsell polished adverts"],[92,"Video and Social","A 30-day content calendar ends daily posting panic"],[93,"Websites and Conversion","Mobile checkout friction costs more than ad quality"],[94,"Websites and Conversion","A clear start-here page shortens every sales call"],[95,"Analytics","Weekly scorecards beat monthly surprise reports"],[96,"Analytics","Privacy-first measurement is the durable setup"],[97,"Pricing and Offers","Off-peak pricing fills quiet hours without discounting peak"],[98,"Pricing and Offers","Gift cards turn happy customers into salespeople"],[99,"Industry Spotlights","Hotels: direct booking protects margin and guest data"],[100,"Industry Spotlights","Dental: hygiene recall keeps chairs and patients healthy"],[101,"Bring Customers Back","Dormant customers need a new reason, not a louder reminder"],[102,"Bring Customers Back","Your best win-back list is hiding in old enquiries"],[103,"Automation","After-hours enquiries need an answer before morning"],[104,"Automation","Internal alerts stop leads dying in inboxes"],[105,"AI Tools","AI inbox triage sorts urgency before humans open mail"],[106,"AI Tools","Label AI content honestly; trust is the conversion asset"],[107,"Email and WhatsApp","Followers are rented; an owned list is an asset"],[108,"Email and WhatsApp","One question per message earns more replies"],[109,"SEO and AI Search","Service-area pages must prove presence, not repeat city names"],[110,"SEO and AI Search","Honest comparison pages capture buyers choosing between options"],[111,"Video and Social","Searchable video titles beat clever titles"],[112,"Video and Social","Pin the money video where profiles get checked"],[113,"Websites and Conversion","Accessibility is conversion work, not compliance decoration"],[114,"Websites and Conversion","Thank-you pages are untapped selling space"],[115,"Analytics","Vanity metrics hide the numbers owners can act on"],[116,"Analytics","Customer lifetime value decides what a lead is worth"],[117,"Pricing and Offers","Deposits filter no-shows and fund delivery"],[118,"Pricing and Offers","A paid first step beats free everything"],[119,"Industry Spotlights","Automotive: service reminders based on mileage, not memory"],[120,"Industry Spotlights","Education: enquiry follow-up decides enrolment season"],[121,"Bring Customers Back","Service anniversaries are quiet reasons to return"],[122,"Bring Customers Back","The next step given at delivery decides the repeat"],[123,"Automation","Self-service rescheduling will become the booking standard"],[124,"Automation","Chasing documents by hand stalls paid work"],[125,"AI Tools","Your own documents are the safest AI knowledge base"],[126,"AI Tools","AI translation opens neighbourhoods you already serve"],[127,"Email and WhatsApp","Email authentication decides whether you reach the inbox"],[128,"Email and WhatsApp","A seasonal calendar beats last-minute campaign panic"],[129,"SEO and AI Search","Being mentioned will matter as much as ranking"],[130,"SEO and AI Search","Real photos with honest captions win local trust"],[131,"Video and Social","One deep video a month outearns daily noise"],[132,"Video and Social","Customer words on video beat your own claims"],[133,"Websites and Conversion","Pages that adapt to the visitor will convert better"],[134,"Websites and Conversion","A sticky call-and-book bar rescues mobile intent"],[135,"Analytics","An experiment log stops repeating failed tests"],[136,"Analytics","Exit reasons are the cheapest product research"],[137,"Pricing and Offers","Honest price rises keep customers; silent ones lose them"],[138,"Pricing and Offers","A paid rush option prices urgency fairly"],[139,"Industry Spotlights","Legal & accounting: intake speed wins the client"],[140,"Industry Spotlights","Veterinary: wellness recall keeps pets and diaries healthy"],[141,"Bring Customers Back","A thank-you within 48 hours starts the second sale"],[142,"Bring Customers Back","Win back the almost-buyer who asked for a quote"],[143,"Automation","A booking confirmation should answer the next three questions"],[144,"Automation","Exception queues keep automation honest at scale"],[145,"AI Tools","AI voice notes turn site visits into sent quotes"],[146,"AI Tools","One approved answer library powers chat, email and staff"],[147,"Email and WhatsApp","Consent records will decide who you may message"],[148,"Email and WhatsApp","Post-service care messages earn the next booking"],[149,"SEO and AI Search","Author pages prove a real expert stands behind advice"],[150,"SEO and AI Search","Answer the price question searchers actually ask"],[151,"Video and Social","Live shopping answers objections while carts are open"],[152,"Video and Social","Film the fix, not just the finished result"],[153,"Websites and Conversion","Galleries with captions outsell galleries alone"],[154,"Websites and Conversion","Delivery dates, not delivery speeds, close sales"],[155,"Analytics","Margin by customer beats revenue by customer"],[156,"Analytics","Count replies, not just clicks, in every campaign"],[157,"Pricing and Offers","Good-better-best packages make choosing feel safe"],[158,"Pricing and Offers","A maintenance plan turns one job into yearly revenue"],[159,"Industry Spotlights","Restaurants: the second visit is won at the first table"],[160,"Industry Spotlights","Photographers: past clients fill quiet-season diaries"],[161,"Bring Customers Back","Customers return to businesses that remember their preferences"],[162,"Bring Customers Back","Ask lapsed customers one honest question before offering anything"],[163,"Automation","Document expiry reminders prevent last-minute service stops"],[164,"Automation","New-lead assignment rules end the 'I thought you had it' gap"],[165,"AI Tools","AI quality checks will review replies before customers see them"],[166,"AI Tools","Turn customer reviews into next month's content plan"],[167,"Email and WhatsApp","Transactional emails are becoming prime selling space"],[168,"Email and WhatsApp","A monthly letter from the owner outperforms weekly noise"],[169,"SEO and AI Search","Neighbourhood guides earn links local pages cannot"],[170,"SEO and AI Search","Update your oldest helpful page before writing a new one"],[171,"Video and Social","Silent demos with on-screen steps will sell complex services"],[172,"Video and Social","Answer one objection per video and pin the series"],[173,"Websites and Conversion","Checkout will remember customers without forcing accounts"],[174,"Websites and Conversion","Show the next available slot before asking for details"],[175,"Analytics","Forecasts will start from booked work, not hope"],[176,"Analytics","Track time-to-first-reply like you track revenue"],[177,"Pricing and Offers","Transparent renewal prices reduce cancellation shocks"],[178,"Pricing and Offers","Bundle the follow-up, not just the first job"],[179,"Industry Spotlights","Barbers: membership smooths weekly income"],[180,"Industry Spotlights","Events: deposit reminders protect dates"],[181,"Bring Customers Back","The quiet satisfied customer is your next repeat buyer"],[182,"Bring Customers Back","Loyalty will be measured in return visits, not points"],[183,"Automation","Payment links inside reminders close balances faster"],[184,"Automation","Two-way calendar sync ends double-booking dread"],[185,"AI Tools","AI will summarise your week before the Monday meeting"],[186,"AI Tools","AI photo cleanup makes phone photos sellable"],[187,"Email and WhatsApp","WhatsApp catalogues turn chats into shopfronts"],[188,"Email and WhatsApp","Email replies are the new open rate"],[189,"SEO and AI Search","AI assistants will book, not just recommend"],[190,"SEO and AI Search","Claim every profile customers already use to find you"],[191,"Video and Social","Search-first video libraries will outlast viral spikes"],[192,"Video and Social","Film answers where customers stand: at the counter, in the chair"],[193,"Websites and Conversion","Websites will quote ranges instantly, then book the call"],[194,"Websites and Conversion","Real team photos beat stock smiles on contact pages"],[195,"Analytics","Owners will check one number each morning, not twenty"],[196,"Analytics","Tag every campaign with its cost before it launches"],[197,"Pricing and Offers","Packages with pause options will beat rigid subscriptions"],[198,"Pricing and Offers","Name the outcome, not the hours, in every quote"],[199,"Industry Spotlights","Cleaning companies: recurring schedules beat one-off cleans"],[200,"Industry Spotlights","Every industry: the business that follows up wins 2027"]];
window.__rsInsightIndex=RS59_INSIGHT_INDEX;
RS59_INSIGHT_INDEX.forEach(function(entry){
 var catText=entry[1];
 var b=catText==="Bring Customers Back"?"back":catText==="Automation"?"automate":
   catText==="Email and WhatsApp"?"back":catText==="SEO and AI Search"?"enquiries":
   catText==="Video and Social"?"content":catText==="Websites and Conversion"?"convert":
   catText==="Analytics"?"tools":catText==="Pricing and Offers"?"convert":"learn";
 add("Revenue Intelligence insight",entry[2],catText+" · sourced, labelled, with one action step.","revenue-intelligence","ri-insight-"+entry[0],b,catText);
});
/* Demo Library (from DEMOS data — the grid itself renders lazily) */
(window.DEMOS||[]).forEach(function(d){
 add("Labelled demo project",d.title,"Demo #"+d.n+" · Labelled DEMO — problem, solution, included pieces and starting price.","demos","demo-card-"+d.slug,bundleFor(d.title,"proof"),"demo "+d.biz+" "+(d.industries||[]).join(" "));
});
/* Listed services */
var SVC_BUNDLE={web:"convert",maint:"tools",email:"back",auto:"automate",seo:"enquiries",lead:"enquiries",analytics:"tools",consult:"leak",chatbots:"automate",assistants:"automate",aivideo:"content",social:"content",ghl:"automate",kajabi:"tools",magnets:"enquiries",digital:"learn",engineers:"tools"};
if((window.__RS_DATA||{}).SERVICES)((window.__RS_DATA||{}).SERVICES||[]).forEach(function(s){
 (s.items||[]).forEach(function(it){
  add("Listed service",it,s.title+" — "+(s.stage||"")+". From $250 by scope; members save 30%.","services","svcGrid",SVC_BUNDLE[s.id]||"tools",s.title);
 });
});
/* Proof by service */
if((window.__RS_DATA||{}).SERVICE_PROOF)((window.__RS_DATA||{}).SERVICE_PROOF||[]).forEach(function(p){
 var svc=((window.__RS_DATA||{}).SERVICES||[]).filter(function(x){return x.id===p.id;})[0];
 add("Proof project",(svc?svc.title+" proof — ":"")+p.title,p.label+" · "+String(p.built||"").slice(0,150),"proof-by-service","proof-"+p.id,"proof",p.label);
});
/* Portfolio — only the 30 actual portfolio projects count on this shelf (including the newest concept and DEMO websites).
   Channels, TikTok, sample cards and the AI video ads showcase in PORTFOLIO are
   excluded here (videos already count on the Video shelf). */
var VAULT_PORTFOLIO_EXCLUDE={"ai-video-ads-demo-showcase":1,"quiet-systems-explains":1,"uncaged-mind-films":1,"cinecombat-channel":1,"science-in-cross-section":1,"reel-revealed-shorts":1,"ai-shortcut-lab":1,"the-performance-labs-hq":1,"tiktok-revenuesystemsss":1,"email-campaigns":1,"ai-videos":1,"chatbots":1};
if((window.__RS_DATA||{}).PORTFOLIO)((window.__RS_DATA||{}).PORTFOLIO||[]).forEach(function(p){
 if(!p||!p.title||VAULT_PORTFOLIO_EXCLUDE[p.repo])return;
 add("Portfolio piece",p.title,(p.cat||"")+" · "+String(p.result||p.desc||"").slice(0,140),"work",p.scroll||p.repo,"proof",p.cat);
});
/* Real videos only — sample slots are not counted */
if((window.__RS_DATA||{}).VIDEOS)((window.__RS_DATA||{}).VIDEOS||[]).filter(function(v){return v.real;}).forEach(function(v){
 add("Video",v.title,v.desc,"videos",null,"content",v.cat);
});
/* Blog */
if((window.__RS_DATA||{}).BLOG_POSTS)((window.__RS_DATA||{}).BLOG_POSTS||[]).forEach(function(b){
 add("Blog article",b.title,b.cat+" · "+b.desc,"blog","article-"+b.slug,bundleFor(b.title+" "+b.cat,"learn"),b.cat);
});
/* Ask Anything answers */
document.querySelectorAll("#faqList details").forEach(function(d){
 var s=d.querySelector("summary");
 add("Ask Anything answer",s?s.textContent:"","Answered calmly, in plain language — no question too direct.","ask-anything",null,"learn","");
});
/* Free magnets, templates, checklist points */
document.querySelectorAll("#magnetGrid h3").forEach(function(h){
 add("Free tool / template",h.textContent,"Free insight you can copy, download and use this week.","resources","lead-magnets",bundleFor(h.textContent,"back"),"free template checklist");
});
if((window.__RS_DATA||{}).TEMPLATES)((window.__RS_DATA||{}).TEMPLATES||[]).forEach(function(t){
 add("Copy-ready template",t.title,"Copy, adapt in minutes, send to past customers.","resources","lead-magnets","back","email template");
});
if((window.__RS_DATA||{}).CHECKLIST)((window.__RS_DATA||{}).CHECKLIST||[]).forEach(function(c){
 add("Retention checklist point",c,"One of the 10 retention checklist points — tick it off or fix the leak.","resources","lead-magnets","back","checklist");
});
/* Tools & quizzes (real, live on this site) */
[
 ["Path Chooser — idea or explore","Two calm paths matched to your business in about two minutes.","path-chooser",null,"leak"],
 ["Upgrade Finder — next upgrades quiz","12 questions, upgrades ranked by income impact, 30/90/365-day roadmap.","upgrade-finder",null,"leak"],
 ["Bring-Customers-Back Scorecard","12 questions, score out of 24, weakest leaks named, downloadable report.","digital-products","scorecard","leak"],
 ["Revenue Calculator","Past customers × order value × recovery rate — what you could recover.","home","calcBig","leak"],
 ["Revenue Leak Audit quiz","Score your leaks in the 2-minute quiz.","resources","leak-finder","leak"],
 ["Free Revenue Audit","Iyanu personally reviews where customers slip away — free insight, one clear next step.","contact","audit-builder","leak"],
 ["Sample Audit Report","A complete labelled sample audit for a fictional clinic.","sample-audit",null,"leak"],
 ["Sample Proposal","Starter, Growth and Scale options, labelled sample, honest anchors.","sample-proposal",null,"convert"],
 ["Client Onboarding Pack","What happens after yes — checklist, timeline, milestones.","onboarding",null,"tools"],
 ["Email Sequence Showcase","Four full sequences read the way your customer would.","systems","email-showcase","back"],
 ["Automation Workflow Gallery","Four workflows drawn step by step — trigger to result.","systems","automation-gallery","automate"],
 ["Chatbot Demos","Three scripted demos: clinic, coach and store.","systems","chatbot-demos","automate"],
  ["Launch Box commission estimator","Orders/week, average order and commission avoided — illustrative example only, not a forecast.","launch-box","lb-estimator","convert"]
].forEach(function(t){add("Tool / quiz",t[0],t[1],t[2],t[3],t[4],"free tool");});
/* Industry doors */
[
 ["For Clinics","Physio, rehab and sports clinics — follow-up that brings patients back.","clinics"],
 ["For Fitness Coaches","Premium coaching platforms, program tiers, renewal systems.","fitness"],
 ["For SaaS & AI Brands","Interactive heroes, onboarding, trial-to-paid conversion.","saas"],
 ["For E-commerce Stores","Checkout recovery, post-purchase follow-up, repeat orders.","ecommerce"],
 ["For Local Services","Reviews, reminders, reactivation, booked jobs.","local-services"],
 ["For HVAC & Home Services","Emergency booking, estimate follow-up, review proof, crew recruitment and maintenance retention.","hvac-home-services"],  ["For Trailer, Cargo & Equipment Dealers","Unit inquiries categorised by type, size, options, financing and timeline; quote follow-up and post-delivery retention.","trailer-dealers"],
 ["For Recruitment & Staffing","Employer routing, structured inquiry and planning-cycle nurture.","recruitment"],
 ["For Automotive Services","Service reminders and recall systems for garages.","automotive"],
 ["For Events & Conferences","Registration pages and delegate retention.","events"],
 ["For Photographers & Creatives","Editorial portfolios that book commissions.","photography"],
 ["For Creators & Channels","Faceless video systems that monetise attention.","creators"],
  ["Revenue System Launch Box","Business and Marketplace launch tracks: brand, capture or ordering, follow-up, retention — no commission to us.","launch-box"]
].forEach(function(t){add("Industry door",t[0],t[1],t[2],null,"enquiries","industry");});
/* Digital product previews */
[
 ["Reactivation Toolkit — free sample chapter","Chapter 1 in full: start with people who already said yes.","reactivation-toolkit","toolkit-sample-chapter"],
 ["Toolkit workbook sample","Count past customers, estimate return value, permission check.","reactivation-toolkit","toolkit-workbook-sample"],
 ["Cohort sample lesson","One full lesson from the Bring Customers Back cohort.","bring-customers-back-cohort","cohort-sample-lesson"],
 ["Cohort curriculum","Six modules, outcomes and schedule — downloadable.","bring-customers-back-cohort","cohort-curriculum-doc"],
 ["Industry Kits — template previews","Clinics, salons, restaurants, e-commerce and coaches kits previewed.","industry-kits",null],
 ["Founder Letter","Iyanu, in his own words: Don't Take My Simplicity For Stupidity.","founder-letter",null]
].forEach(function(t){add("Product preview / letter",t[0],t[1],t[2],t[3],"learn","preview sample");});

/* ===== NEW SHELVES: 450 distinct, openable resources =====
   Every item below carries its own usable content: copy-ready
   script/prompt text, checklist steps, playbook actions,
   worksheet fields/formulas, or a hook with angle + CTA. */
var VV_SCRIPTS=[
["Win-back: the friendly check-in","WhatsApp","back","All businesses","Hi [Name], it's [Your name] from [Business]. You last visited us in [month] for [service/product] and I just wanted to check how you're getting on. If you'd like, I can hold a [day] slot for you before the diary fills — no pressure either way."],
["Win-back: we noticed you've been away","Email","back","All businesses","Subject: We've missed you, [Name]\n\nHi [Name], it's been a little while since your last [visit/order] with [Business], and regulars like you are exactly who we built this for. Come back this [week/month] and we'll include [small bonus] with your [service/order]. Reply to this email or book here: [link]. We'd love to see you again. — [Your name]"],
["Win-back: the honest reason to return","WhatsApp","back","Clinics & health","Hi [Name], [Your name] from [Clinic] here. Last time we worked on your [shoulder/back/knee] and you were making real progress. Bodies usually need a top-up around now to keep that progress — shall I book your review for [day] at [time]?"],
["Win-back: lapsed member restart","Email","back","Fitness & coaching","Subject: Your restart plan is ready, [Name]\n\nHi [Name], no guilt and no lecture — life gets busy. We've kept your [program/measurements] on file, so restarting is easy: one session to re-test, then a plan built around your schedule now. Reply 'restart' and I'll send two times that work. — [Coach name]"],
["Win-back: past buyer, new arrival","WhatsApp","back","E-commerce & retail","Hi [Name], you bought [product] from [Store] in [month] — hope it's serving you well. We've just restocked [related product] and past customers get first access this week with code [CODE]. Want me to reserve one in [size/colour]?"],
["Win-back: seasonal return invite","Email","back","Local services","Subject: [Season] is coming — your [service] slot\n\nHi [Name], [season] is when [problem the service prevents] usually bites. Because you've used [Business] before, I'm offering returning customers [priority booking / a small saving] until [date]. Reply with a day that suits and I'll confirm. — [Your name]"],
["Win-back: the two-choice close","WhatsApp","back","All businesses","Hi [Name], quick one from [Business]: would [Tuesday morning] or [Thursday afternoon] suit you better for your next [appointment/order review]? I'll hold whichever you pick until tomorrow."],
["Win-back: feedback first, offer second","Email","back","All businesses","Subject: Quick question, [Name]\n\nHi [Name], you haven't been back to [Business] in a while and I'd rather ask than guess: was there something we could have done better? Reply honestly — it helps us improve. And if you're ready to return, your next [service] includes [bonus] on us. — [Your name]"],
["Win-back: anniversary of first purchase","WhatsApp","back","All businesses","Hi [Name], happy one year since your first [visit/order] with [Business]! To say thanks, here's [bonus/discount] valid until [date]. Shall I book you in / set one aside?"],
["Win-back: quiet-period invitation","Email","back","Clinics & health","Subject: A quieter diary this week, [Name]\n\nHi [Name], our [weekday] diary is unusually quiet this week, so returning patients can book [treatment] at [reduced rate / with extra time included]. If your [condition] has been nagging again, this is a good week to sort it. Book here: [link]. — [Clinic]"],
["Win-back: product running low","WhatsApp","back","E-commerce & retail","Hi [Name], based on when you ordered [product], you're probably running low about now. Want me to send another [size] with [free delivery / subscriber saving]? Just reply YES and I'll sort it."],
["Win-back: course student re-engage","Email","back","Creators & courses","Subject: You left something valuable unfinished, [Name]\n\nHi [Name], you're [x]% through [Course] — the next module, [module name], is where most students get their first result. I've reopened your access and added [new resource]. Pick up where you left off: [link]. — [Your name]"],
["Win-back: dormant quote revival","WhatsApp","back","Local services","Hi [Name], [Your name] from [Business]. We quoted [job] for you back in [month] at [price]. Prices/materials have moved since, but if you're still thinking about it I can re-check the numbers this week and hold a start date. Worth a fresh look?"],
["Win-back: VIP early access","Email","back","All businesses","Subject: Before anyone else, [Name]\n\nHi [Name], you're one of our best customers, so you hear first: [new offer/product] opens to the public on [date], but your early access starts now — [link/code]. Thank you for backing [Business]. — [Your name]"],
["Win-back: last chance, kindly","WhatsApp","back","All businesses","Hi [Name], I'll keep this short: your [bonus/held slot/returning-customer rate] at [Business] expires [day]. If now isn't right, no problem at all — just tell me a better month and I'll check in then instead."],
["Follow-up: instant enquiry confirmation","WhatsApp","automate","All businesses","Hi [Name], thanks for contacting [Business] — your enquiry is with us and [Your name] will reply personally within [timeframe]. While you wait: is [day/time] or [day/time] better for a quick call?"],
["Follow-up: quote sent, next step","Email","convert","Local services","Subject: Your [job] quote from [Business]\n\nHi [Name], attached is your quote: [price], covering [scope], valid until [date]. The next step is simple — reply 'go ahead' and I'll book your start date, or ask me anything that's unclear. No pressure, but [month] slots are filling. — [Your name]"],
["Follow-up: quote nudge day 3","WhatsApp","convert","Local services","Hi [Name], just checking the [job] quote landed okay. Happy to walk through any line of it on a 5-minute call — would [time] today or [time] tomorrow suit?"],
["Follow-up: quote nudge day 7 with proof","Email","convert","All businesses","Subject: Still deciding, [Name]? This may help\n\nHi [Name], most customers who choose [Business] for [service] tell us [common result/experience]. Your quote of [price] is held until [date]. If budget is the sticking point, tell me — we can often phase the work. — [Your name]"],
["Follow-up: missed call recovery","WhatsApp","automate","All businesses","Hi, this is [Business] — sorry we missed your call just now. How can we help? Reply here and we'll sort it, or tell us a good time to call back."],
["Follow-up: form enquiry, no reply yet","Email","automate","All businesses","Subject: We got your enquiry, [Name]\n\nHi [Name], thanks for reaching out about [topic]. To give you an accurate answer I need one detail: [single question]. Reply here and I'll come back with [price/options/times] the same day. — [Your name], [Business]"],
["Follow-up: consultation no-show, kindly","WhatsApp","automate","Clinics & health","Hi [Name], we missed you at [Clinic] today — hope everything's okay. Life happens; shall we rebook your [appointment] for [day] at [time] instead? No charge for this one."],
["Follow-up: abandoned checkout","Email","convert","E-commerce & retail","Subject: You left [product] behind, [Name]\n\nHi [Name], your [product] is still in your basket at [Store]. Checkout takes a minute here: [link]. Questions about sizing/delivery? Reply and a human will answer. — [Store team]"],
["Follow-up: trial ending soon","Email","convert","SaaS & software","Subject: Your trial ends [day] — keep your setup\n\nHi [Name], your [Product] trial ends on [date]. Everything you've built — [saved items/settings] — stays if you upgrade, and [plan] is [price]. Want a 10-minute walkthrough of the features you haven't tried? Book here: [link]."],
["Follow-up: proposal decision helper","Email","convert","All businesses","Subject: The short version, [Name]\n\nHi [Name], to make deciding easy: Option A [scope/price] gets you [result]; Option B [scope/price] adds [extra]. Most businesses like yours start with [A/B] because [reason]. Reply with A or B and I'll handle the rest. — [Your name]"],
["Follow-up: price objection, value reframe","WhatsApp","convert","All businesses","Hi [Name], I understand — [price] is a real decision. What it covers is [outcome], not just [deliverable], and most clients recover it through [repeat business/time saved]. If it helps, we can split it into [phases/payments]. Shall I show you how?"],
["Follow-up: 'let me think about it'","WhatsApp","convert","All businesses","Of course, [Name] — take the time you need. So I check back at the right moment: is it the price, the timing, or something about the plan itself you're weighing up?"],
["Follow-up: dormant lead, new angle","Email","enquiries","All businesses","Subject: Something changed since we last spoke\n\nHi [Name], when we spoke in [month], [obstacle] was the blocker. Since then we've [new offer/result/capacity], which changes the maths. Worth a fresh 10-minute look? — [Your name], [Business]"],
["Follow-up: event enquiry to booking","Email","convert","Events & venues","Subject: Holding [date] for you, [Name]\n\nHi [Name], good news — [date] is still available for your [event]. I can hold it until [day] with no deposit while you decide. Shall I send the menu/packages for [guest count] guests? — [Venue]"],
["Follow-up: after first meeting recap","Email","convert","All businesses","Subject: Recap + next step, [Name]\n\nHi [Name], thanks for today. As discussed: your goal is [goal], the leak is [problem], and the first fix is [step]. I've attached [proposal/notes]. If you're happy, reply 'proceed' and I'll book [start date]. — [Your name]"],
["Reviews: ask at the happy moment","WhatsApp","back","All businesses","Hi [Name], so glad you're happy with [result/service]! Would you mind leaving us a quick Google review? It genuinely helps other [customers/patients] find us: [review link]. Thank you — [Your name]"],
["Reviews: email ask with prompt","Email","back","All businesses","Subject: Would you say that publicly, [Name]?\n\nHi [Name], you told us [their kind words]. If you're willing, pasting that into a Google review takes 60 seconds and helps us enormously: [link]. Either way, thank you for choosing [Business]. — [Your name]"],
["Reviews: recover an unhappy customer","WhatsApp","back","All businesses","Hi [Name], I'm sorry [experience] fell short — that's not our standard. I'd like to put it right personally: [specific remedy]. Can I call you at [time] to sort it? — [Owner name], [Business]"],
["Referrals: the simple ask","WhatsApp","back","All businesses","Hi [Name], quick favour: who do you know who's dealing with [problem you solve]? If you introduce us, I'll look after them properly — and thank you with [reward]. Just forward this message if that's easiest."],
["Referrals: give-to-get introduction","Email","back","All businesses","Subject: A gift for a friend of yours, [Name]\n\nHi [Name], because you're a valued customer, here's [free audit/consultation/bonus] you can pass to one friend who needs [outcome]. No catch — good customers know good people. Forward this email and we'll take it from there. — [Your name]"],
["Referrals: partner cross-promotion","Email","enquiries","Local services","Subject: Sending customers each other's way?\n\nHi [Partner name], we serve the same [area/audience] without competing: you do [their service], we do [yours]. I'd like to recommend you to our customers — would you be open to a simple referral arrangement? Coffee this week? — [Your name], [Business]"],
["Reviews: photo/video testimonial ask","WhatsApp","content","All businesses","Hi [Name], your [result] is exactly the story future customers need to hear. Would you record a 30-second phone video saying what changed? I'll send three easy questions — and [thank-you gift] for your time."],
["Referrals: after a great result","WhatsApp","back","Clinics & health","Hi [Name], brilliant progress today. If anyone you know is struggling with [condition], send them our way and mention your name — they'll get [priority assessment], and you'll get [thank-you]."],
["Reviews: platform-specific ask","Email","back","E-commerce & retail","Subject: How was [product], [Name]?\n\nHi [Name], your [product] should have arrived by now. A star rating + one honest line on [platform] helps other buyers choose well: [link]. Problem with the order? Reply here first and we'll fix it fast. — [Store]"],
["Referrals: loyalty member invite","Email","back","All businesses","Subject: Your member guest pass, [Name]\n\nHi [Name], as a [loyalty/membership] member you can bring a guest to [experience] free this [month]. Bring someone who'd love [outcome] — book both places here: [link]. — [Business]"],
["Reviews: respond to a 5-star review","Public reply","back","All businesses","Thank you, [Name]! Hearing that [specific thing they praised] meant a lot to the team. We're glad [result], and we'll be here whenever you need us next. — [Your name], [Business]"],
["Reviews: respond to a negative review","Public reply","back","All businesses","[Name], thank you for the honest feedback and I'm sorry we let you down on [issue]. That's not the standard we hold ourselves to. Please contact me directly at [email/phone] so I can put it right. — [Owner name], [Business]"],
["Booking: reminder that reduces no-shows","WhatsApp","automate","Clinics & health","Hi [Name], reminder: your [appointment] at [Clinic] is [day] at [time] with [practitioner]. Reply C to confirm, or R to reschedule. Please arrive 5 minutes early and bring [item]."],
["Booking: deposit request, politely","WhatsApp","convert","All businesses","Hi [Name], to secure [date/time] we take a [amount] deposit, deducted from your final bill. You can pay here: [link]. Once it's in, your slot is locked and I'll confirm straight away."],
["Booking: waitlist fill message","WhatsApp","automate","Clinics & health","Hi [Name], good news — a [treatment] slot has opened up [day] at [time], and you're top of our waitlist. Reply YES in the next [2 hours] and it's yours."],
["Booking: reschedule without losing them","WhatsApp","automate","All businesses","No problem at all, [Name] — life happens. I can move your [appointment] to [option 1] or [option 2]. Which suits you better? Your [deposit/plan] carries over."],
["Booking: pre-visit preparation","Email","automate","Clinics & health","Subject: Before your visit on [day], [Name]\n\nHi [Name], to get the most from your [appointment]: [preparation step 1], [step 2], and bring [item]. We're at [address] with parking at [detail]. Need to move it? Reply here. See you [day]. — [Clinic]"],
["Booking: post-visit next appointment","WhatsApp","back","Clinics & health","Hi [Name], great session today. Based on your progress, your next [treatment] should be in about [timeframe] to hold the gains. Shall I book [day] at [time] now so you don't lose momentum?"],
["Booking: class/session reminder","WhatsApp","automate","Fitness & coaching","Hi [Name], you're booked for [class/session] [day] at [time]. Bring [item], arrive [minutes] early. Can't make it? Reply here so someone on the waitlist can take your spot."],
["Booking: consultation confirmation + value","Email","convert","All businesses","Subject: You're booked, [Name] — here's how to prepare\n\nHi [Name], your [consultation/audit call] is [day] at [time] ([link/location]). To make it count, have ready: [item 1] and [item 2]. You'll leave with [clear outcome], whether we work together or not. — [Your name]"],
["Booking: fill tomorrow's gap","WhatsApp","back","Local services","Hi [Name], a gap has opened in tomorrow's diary at [Business]. As a returning customer you can have [service] at [time] with [small bonus]. Want me to pencil you in?"],
["Booking: group/team session invite","Email","enquiries","Fitness & coaching","Subject: Bring your team, [Name]\n\nHi [Name], we're opening [group session/workshop] on [date] for teams of [size]. Your group gets [benefit] and you attend free as organiser. Interested? I'll send details. — [Your name]"],
["Booking: annual check-up recall","WhatsApp","back","Automotive","Hi [Name], your [car] is due its [service/MOT/check] around [date] based on your last visit with [Garage]. Shall I book you in [day] and arrange [courtesy car/collection]?"],
["Booking: subscription delivery heads-up","Email","automate","E-commerce & retail","Subject: Your [product] ships [day], [Name]\n\nHi [Name], your next [subscription order] ships on [date]. Need to skip, swap or add anything? Manage it here before [day]: [link]. Thanks for being a subscriber — [Store]."],
["Upsell: the natural next step","WhatsApp","convert","All businesses","Hi [Name], now that [first result] is sorted, the next thing most customers add is [next offer] — it [benefit] and takes [time]. Want me to add it to your [plan/order] at [price]?"],
["Upsell: bundle saving","Email","convert","E-commerce & retail","Subject: Complete the set and save, [Name]\n\nHi [Name], [product A] works even better with [product B] — together they're [bundle price] instead of [separate price]. Add it to your order here: [link]. — [Store]"],
["Upsell: upgrade at renewal","Email","back","All businesses","Subject: Renewal options, [Name] — one may save you money\n\nHi [Name], your [plan/membership] renews on [date]. Staying on [current] is [price]; moving to [upgrade] adds [benefits] for [difference]. Reply with your choice and I'll apply it before renewal. — [Your name]"],
["Renewal: membership ending","WhatsApp","back","Fitness & coaching","Hi [Name], your membership ends [date] and you've made [specific progress]. Renew before [date] and I'll lock your current rate plus [bonus]. Shall I send the link?"],
["Renewal: maintenance plan","Email","back","Local services","Subject: Keep [system/property] covered, [Name]\n\nHi [Name], your [maintenance cover] ends [date]. Renewing keeps [priority callouts/checks/discount] in place for [price]. Reply 'renew' and I'll set it up — no forms. — [Business]"],
["Upsell: premium version framing","WhatsApp","convert","All businesses","Hi [Name], two ways we can do [project]: Standard at [price] covers [scope]; Premium at [price] adds [extras] and most clients choose it for [reason]. Which fits your goals better?"],
["Cross-sell: service to product","WhatsApp","convert","Clinics & health","Hi [Name], to keep your [condition] improving between visits, I recommend [product] — it's what we use in clinic. I can set one aside for your next appointment at [price]. Want me to?"],
["Upsell: course to coaching","Email","convert","Creators & courses","Subject: Ready for personal feedback, [Name]?\n\nHi [Name], you've finished [Course] — the students who get results fastest add [coaching/community] for feedback on their actual work. Enrolment for [month] is open: [link]. — [Your name]"],
["Renewal: price increase notice","Email","back","All businesses","Subject: A small change to your [plan], [Name]\n\nHi [Name], from [date], [plan] moves from [old price] to [new price] — our first increase in [period], reflecting [reason]. Everything you value stays, plus [improvement]. Questions? Reply here. Thank you for staying with us. — [Your name]"],
["Upsell: limited capacity offer","WhatsApp","convert","All businesses","Hi [Name], I'm opening [number] places for [offer] in [month] and past customers hear first. It's [price], includes [scope], and closes [date]. Want the details before it goes public?"],
["Cross-sell: event to membership","Email","back","Events & venues","Subject: Enjoyed [event]? Come back monthly\n\nHi [Name], thanks for joining us at [event]. Members get [benefits] for [price/month] — most recover it in [one visit/two events]. Join here: [link]. — [Venue]"],
["Upsell: done-for-you add-on","WhatsApp","convert","All businesses","Hi [Name], you can set up [system] yourself with the guide, or I can do it for you this week for [price] and hand it over working. Which would you prefer?"],
["Price: anchor with scope, not discount","WhatsApp","convert","All businesses","Hi [Name], the full system is [price] because it includes [scope items]. If budget is tight, we can start with [phase 1] at [price] and add the rest later — same quality, staged spend. Shall I outline phase 1?"],
["Price: discount request response","WhatsApp","convert","All businesses","Hi [Name], I keep pricing fair for everyone, so I can't discount [offer] — but I can add [bonus] or split payment into [instalments] if that helps. Which works better for you?"],
["Payment: gentle overdue reminder","Email","automate","All businesses","Subject: Friendly reminder: invoice [number]\n\nHi [Name], just a nudge that invoice [number] for [amount] was due on [date]. You can pay here: [link]. If something's wrong or you need more time, reply and we'll sort it out. — [Your name]"],
["Payment: firmer overdue follow-up","Email","automate","All businesses","Subject: Invoice [number] now [x] days overdue\n\nHi [Name], invoice [number] ([amount]) is still outstanding. Please pay by [date] via [link], or contact me today to agree a plan so we can keep [work/service] moving. — [Your name], [Business]"],
["Payment: failed card recovery","Email","automate","All businesses","Subject: Your payment didn't go through, [Name]\n\nHi [Name], your [plan] payment of [amount] failed — usually an expired card. Update it here in 30 seconds to keep [benefit] running: [link]. Need help? Reply here. — [Business]"],
["Objection: 'I need to ask my partner'","WhatsApp","convert","All businesses","Of course, [Name]. To make that conversation easy, shall I send a one-page summary of [offer, price, what it returns]? Then you both have the full picture."],
["Objection: 'We already have someone'","WhatsApp","enquiries","All businesses","That's good to hear, [Name] — keep them. Where I usually help is the part most [providers] skip: [specific gap, e.g. bringing past customers back]. Open to a free look at just that piece?"],
["Objection: 'No budget right now'","Email","convert","All businesses","Subject: Understood, [Name] — here's a smaller start\n\nHi [Name], no problem at all. When budget frees up, [offer] will be here. Meanwhile, here's [free resource] that helps with [problem] at no cost. And if a smaller first step at [price] ever makes sense, just reply. — [Your name]"],
["Objection: 'Send me information'","Email","enquiries","All businesses","Subject: The information you asked for, [Name]\n\nHi [Name], attached is [one-pager] covering [offer], pricing from [price], and how it works. The honest summary: [one line]. Happy to answer questions on a quick call [day]? — [Your name]"],
["Objection: bad past experience","WhatsApp","convert","All businesses","I'm sorry you had that experience, [Name] — it's exactly why we [specific safeguard, e.g. agree scope and price in writing before starting]. Start small with [first step] and judge us on that. Fair?"],
["Price: quote expiry with dignity","Email","convert","All businesses","Subject: Your quote expires [day], [Name]\n\nHi [Name], your quote for [scope] at [price] is valid until [date], after which I'll need to re-price. If timing is the issue, a [deposit] secures the price and we start when you're ready. — [Your name]"],
["Payment: deposit + balance clarity","Email","convert","All businesses","Subject: How payment works, [Name]\n\nHi [Name], simple and transparent: [deposit] to book your start date, [balance] only when [milestone] is delivered. No card details by email — you'll get a secure invoice link. Any questions, reply here. — [Your name]"],
["Welcome: new customer first message","WhatsApp","back","All businesses","Welcome to [Business], [Name] — I'm [Your name] and you're in safe hands. Here's what happens next: [step 1], then [step 2]. Save this number; reply here any time you need us."],
["Welcome: post-purchase reassurance","Email","back","E-commerce & retail","Subject: Order confirmed — here's what happens next\n\nHi [Name], thanks for ordering [product]. It ships [day] and tracking lands in your inbox. Meanwhile, [quick-start tip] will help you get the best from it. Questions? Just reply. — [Store]"],
["Welcome: onboarding checklist invite","Email","automate","All businesses","Subject: Let's get you set up, [Name]\n\nHi [Name], welcome aboard. Three quick things from you: [item 1], [item 2], [item 3] — reply with them here and I'll handle everything else. Your first [session/delivery] is [date]. — [Your name]"],
["Welcome: first-week check-in","WhatsApp","back","Fitness & coaching","Hi [Name], how did your first week on [program] feel? Any soreness, questions or schedule clashes, tell me now and I'll adjust week two around you."],
["Welcome: new patient preparation","Email","automate","Clinics & health","Subject: Welcome to [Clinic], [Name]\n\nHi [Name], your first appointment is [day] at [time] with [practitioner]. Please complete [intake form] beforehand and bring [item]. We assess first, explain clearly, and only recommend what you need. — [Clinic]"],
["Welcome: community introduction prompt","WhatsApp","learn","Creators & courses","Welcome, [Name]! Introduce yourself in [community]: your name, what you're building, and your one goal for this month. You'll get [resource] pinned at the top — start there."],
["Welcome: VIP first order thanks","Email","back","E-commerce & retail","Subject: A personal thank-you, [Name]\n\nHi [Name], your first order with [Store] means a lot to a small team. Here's [bonus] toward your next one, and my direct email if anything isn't perfect. — [Founder name]"],
["Welcome: service kickoff expectations","Email","convert","All businesses","Subject: Kickoff: what to expect, [Name]\n\nHi [Name], we're underway. Timeline: [milestone 1] by [date], [milestone 2] by [date]. You'll hear from me every [frequency], and you can reach me at [channel]. First thing I need: [item]. — [Your name]"],
["Welcome: reactivation after complaint resolved","WhatsApp","back","All businesses","Hi [Name], thanks for giving us the chance to put [issue] right. Your [remedy] is arranged for [date]. We value you as a customer and I'll personally check in afterwards. — [Owner name]"],
["Welcome: gift recipient introduction","Email","back","All businesses","Subject: Someone thought you'd love this, [Name]\n\nHi [Name], [Gifter] has given you [gift/experience] at [Business]. Book your visit here: [link] — no payment needed. We look forward to looking after you. — [Your name]"],
["Welcome: waitlist joined confirmation","WhatsApp","automate","All businesses","Hi [Name], you're on the [Business] waitlist for [offer]. When a place opens, you'll hear before anyone else. Meanwhile, here's [free resource] to get started."],
["Welcome: returning after long gap","WhatsApp","back","All businesses","Welcome back, [Name] — great to see you again at [Business]. A few things have improved since [year]: [improvement]. Anything you'd like us to do differently this time?"]
];

var VV_CHECKLISTS=[
["Homepage first-screen conversion check","convert","All businesses","One clear offer a stranger understands in 5 seconds|One piece of proof (review, result, logo) above the fold|One primary call to action, repeated after each section|Tap-to-call or WhatsApp visible on mobile|Loads fast on mobile data — test it yourself"],
["Contact page that actually converts","convert","All businesses","Phone, WhatsApp and email all clickable|Short form: name, contact, one question|Response-time promise you can keep|Address/map if customers visit you|Instant confirmation message switched on"],
["Service page completeness check","convert","All businesses","Who it's for, in their words|Problem → outcome, not just features|What's included, listed plainly|Price or 'from' anchor shown|Proof or labelled example linked|One clear next step"],
["Mobile booking journey test","convert","All businesses","Book a real slot on your phone end-to-end|Count the taps — aim under six|Forms autofill name/email/phone|Payment works with Apple/Google Pay|Confirmation arrives within a minute"],
["Offer clarity audit","convert","All businesses","Name the outcome, not the process|State who it is NOT for|List deliverables with quantities|Show price anchor and payment options|Add a risk-reducer (guarantee, phase 1, audit first)"],
["Trust signals sweep","convert","All businesses","Real reviews with names and dates|Real photos of team/premises|Clear address and contact details|Honest labels on demos and samples|Privacy and terms pages linked"],
["Speed and basics health check","tools","All businesses","Homepage loads under 3 seconds on mobile|Images compressed, no giant files|SSL padlock working on every page|Broken links fixed (test footer too)|Forms tested monthly with a real submission"],
["Landing page for one campaign","enquiries","All businesses","Headline matches the ad/post that sent them|One offer, one action, no menu distractions|Proof block beside the form|Form asks only what you need|Thank-you page with a next step"],
["Follow-up speed setup","automate","All businesses","Instant auto-reply on every form|WhatsApp greeting message switched on|Missed-call text-back enabled|Enquiries land in one inbox/CRM|Reply target set: under 5 minutes in hours"],
["Enquiry pipeline tidy-up","automate","All businesses","Stages named: new, quoted, booked, done, lost|Every enquiry has an owner|Stale quotes flagged after 3 days|Lost reasons recorded honestly|Weekly 15-minute pipeline review booked"],
["Quote follow-up rhythm","convert","All businesses","Day 0: quote + clear next step|Day 3: friendly nudge, offer a call|Day 7: proof or phased option|Day 14: kind close-the-loop message|Record outcome and reason either way"],
["Reminder system setup","automate","Clinics & health","Confirmation at booking|Reminder 48 hours before|Reminder on the morning|One-tap reschedule option|No-show message that rebooks kindly"],
["Review request system","back","All businesses","Ask at the happy moment, every time|Direct review link saved in phone|Script ready for WhatsApp and email|Reply to every review within 48 hours|Best reviews reused on website/social"],
["Referral system setup","back","All businesses","Decide the thank-you reward|Create a forwardable message|Ask after great results, not randomly|Track who referred whom|Thank referrers publicly (with permission)"],
["Past-customer list clean-up","back","All businesses","Export buyers from every system|Remove opt-outs and duplicates|Tag by last purchase date|Tag by what they bought|Note consent basis for each segment"],
["Win-back campaign launch","back","All businesses","Segment: 30, 90, 180+ days lapsed|One genuine reason to return|Personal opening line, not bulk blast|Two-choice close (times or options)|Track replies, bookings, opt-outs"],
["Loyalty basics that work","back","All businesses","Reward repeat behaviour, not discounts|Simple rules customers can repeat back|Progress visible to the customer|Expiry dates stated kindly|VIP tier for your best 10%"],
["Reactivation offer design","back","All businesses","Bonus beats discount for margin|Deadline real, not fake|Only for lapsed segment|Easy redemption, no codes to hunt|Measure return rate, not just opens"],
["Post-purchase experience map","back","E-commerce & retail","Order confirmation with next steps|Shipping update before they ask|Quick-start tip on delivery day|Review ask after first use|Replenishment reminder timed to usage"],
["Membership value check","back","All businesses","Benefits listed in money terms|Monthly reason to stay engaged|Renewal reminder before charge|Pause option instead of cancel|Member-only proof and community"],
["Email welcome sequence (5 emails)","back","All businesses","Email 1: deliver the promised resource|Email 2: your story and values|Email 3: best customer story|Email 4: teach one quick win|Email 5: clear offer with next step"],
["WhatsApp broadcast done right","back","All businesses","Only opted-in contacts|One useful message, not a flyer dump|Personal tone, signed by a human|One clear reply action|Respect opt-outs immediately"],
["Subject lines that earn opens","back","All businesses","Specific beats clever|Name the benefit or curiosity gap|Under 45 characters where possible|No fake Re:/Fwd: tricks|Test two versions on big sends"],
["List growth without buying leads","enquiries","All businesses","Lead magnet solving one small problem|Opt-in on homepage, blog, checkout|Ask at point of sale, every time|QR code where customers wait|Welcome email delivers instantly"],
["Segmentation starter kit","back","All businesses","Recent buyers (0–30 days)|Lapsed 90+ days|High value top 10%|Interested but never bought|Opted out — never mail again"],
["Google Business Profile tune-up","enquiries","Local services","Correct category, hours, phone|10+ real photos, refreshed monthly|Services listed with prices where possible|Review link shared everywhere|Posts updated weekly with offers"],
["Local SEO basics","enquiries","Local services","City + service in page titles|One page per main service|Address consistent everywhere online|Local reviews mentioning services|Embedded map and directions"],
["AI search (GEO) readiness","enquiries","All businesses","Answer real questions in plain text|Clear who/what/where on homepage|Structured FAQs on key pages|Consistent business facts everywhere|Original proof AI can cite"],
["Content pillars setup","content","All businesses","Proof: results and stories|Teach: one useful tip|Offer: clear invitation|Behind the scenes: trust|One pillar per post, rotated weekly"],
["Faceless video workflow","content","Creators & courses","Hook written before filming|One idea per video|Captions burned in|Proof or demo in the middle|CTA: one action only"],
["Hook-first short video check","content","Creators & courses","First 2 seconds name the problem|Pattern interrupt: number, mistake, contrast|Show, don't just tell|Loop or payoff at the end|Pin a comment with the next step"],
["Social profile conversion check","content","All businesses","Bio states who you help + outcome|Link goes to one clear page|Pinned post = best proof + offer|Highlights cover services, reviews, FAQ|DM greeting/auto-reply switched on"],
["Pricing page honesty check","convert","All businesses","Anchors shown, no 'contact us' hiding|What's included per tier|Members/returning savings stated|Payment options explained|FAQ answers the awkward questions"],
["Discount discipline check","convert","All businesses","Discount only with a reason|Bonus preferred over price cut|Expiry dates honoured|Margin checked before offering|Never train customers to wait"],
["Offer ladder sketch","convert","All businesses","Free insight entry point|Small paid first step|Core offer with clear outcome|Premium done-for-you tier|Ongoing membership/retainer"],
["Bundle design check","convert","E-commerce & retail","Items genuinely used together|Bundle price beats separate total|Margin still healthy|Named for the outcome|Easy add at checkout"],
["Guarantee wording check","convert","All businesses","Specific, not vague|Conditions stated plainly|Easy to claim|Timeframe realistic|Only promise what you control"],
["Proposal structure check","convert","All businesses","Their goal restated first|Problem and cost of inaction|Options: good / better / best|Price anchored to outcome|One clear reply action"],
["Analytics essentials setup","tools","All businesses","Visits, enquiries, bookings tracked|Source of each enquiry recorded|Monthly one-page numbers review|Decisions tied to a metric|No vanity-only dashboards"],
["CRM hygiene weekly","tools","All businesses","New contacts added same day|Duplicates merged|Next action on every open deal|Opt-outs honoured everywhere|Backup/export monthly"],
["Automation safety check","automate","All businesses","Test with real cases before launch|Human approves customer-facing sends|Failure alerts go to a person|Opt-out stops all sequences|Logs reviewed monthly"],
["Chatbot conversation design","automate","All businesses","Greets and states it's automated|Answers top 10 questions|Captures name + contact|Hands to human gracefully|Never invents prices or promises"],
["Booking calendar setup","automate","Clinics & health","Real availability only|Buffer time between appointments|Confirmation + reminders on|Reschedule link included|No-show policy stated kindly"],
["Payment flow check","tools","All businesses","Secure invoice/payment links only|Deposit and balance clearly split|Receipts sent automatically|Failed payment recovery message ready|Never collect card details by email"],
["Tool stack audit","tools","All businesses","List every subscription and cost|Cancel overlaps and unused seats|One source of truth for customers|Free tier used where it suffices|Renewal dates in calendar"],
["Data and privacy basics","tools","All businesses","Collect only what you need|Consent recorded for marketing|Access limited to who needs it|Backups tested, not just made|Privacy policy matches reality"],
["Clinic: patient retention system","back","Clinics & health","Recall reminders by treatment cycle|Review ask after progress milestone|Rebook before patient leaves|Exercise/aftercare sent same day|Lapsed patient win-back monthly"],
["Clinic: fill quiet diary slots","back","Clinics & health","Identify quietest weekday hours|Waitlist offered gaps first|Returning-patient quiet-week invite|Package pricing for off-peak|Track fill rate weekly"],
["Fitness: member retention rhythm","back","Fitness & coaching","Week 1 check-in message|Progress test every 6–8 weeks|Milestone celebrated publicly|At-risk members contacted early|Renewal conversation before expiry"],
["Fitness: program launch sequence","enquiries","Fitness & coaching","Waitlist with early access|Story: one client's journey|Clear tiers and pricing|Deadline with real capacity|Onboarding within 24 hours"],
["E-commerce: repeat purchase engine","back","E-commerce & retail","Replenishment timing per product|Subscribe-and-save option|Post-purchase cross-sell|VIP early access drops|Win-back at 90 days lapsed"],
["E-commerce: checkout recovery","convert","E-commerce & retail","Abandoned email within 1 hour|Second touch next day with help|SMS/WhatsApp only if opted in|Friction audit: guest checkout on|Trust badges near payment"],
["Local services: booked-out diary","enquiries","Local services","Review engine running weekly|Quote follow-up rhythm live|Seasonal reminder campaigns|Referral partners in place|Waitlist for cancellations"],
["Restaurant/café: regulars system","back","Local services","Loyalty stamp or points, simple|Quiet-night offer to regulars|Birthday treat programme|Review ask on the bill/table card|WhatsApp list for specials"],
["Salon/beauty: rebooking system","back","Local services","Rebook before client leaves|Reminder at typical interval|Product recommendation recorded|Referral treat for both sides|Lapsed client gentle win-back"],
["Automotive: service recall system","back","Automotive","Due-date tracking per vehicle|Reminder 30 days before due|Courtesy car/collection offered|Health-check report after visit|Review ask at pickup"],
["Events: delegate retention","back","Events & venues","Early-bird list from last event|Speaker/content teasers monthly|Group booking incentive|Post-event survey + next date|Community between events"],
["Creators: audience to income","content","Creators & courses","One clear offer per platform|Lead magnet linked everywhere|Weekly email to owned list|Product ladder: free → core → premium|Proof stories pinned"],
["SaaS: trial-to-paid system","convert","SaaS & software","Onboarding email day 0, 2, 5|Activation milestone defined|In-app nudge at aha moment|Trial-end reminder with data saved|Win-back for churned trials"],
["Photography: commission pipeline","enquiries","Photographers & creatives","Portfolio by niche, not everything|Enquiry form with date + budget|Reply within one business day|Past client anniversary touch|Referral thank-you ready"],
["Course: student completion system","learn","Creators & courses","Welcome email with first win|Module reminders weekly|Community check-in rhythm|Certificate/milestone celebration|Next course offered at completion"],
["Agency/freelancer: client retention","back","All businesses","Monthly results summary sent|Quarterly planning call booked|Upsell mapped to their goals|Testimonial asked at peak|Referral ask after wins"],
["First 30 days: new business basics","leak","All businesses","One offer, one audience, one channel|Google profile + WhatsApp Business live|Simple website with clear CTA|Collect contacts from day one|Ask every customer for a review"],
["Quarterly revenue review","leak","All businesses","Revenue by source compared|Repeat vs new customer split|Top leak named honestly|One system to fix this quarter|Prices reviewed against value"],
["Weekly owner numbers ritual","tools","All businesses","Enquiries, bookings, revenue|Repeat customer share|Follow-ups outstanding|Reviews gained|One decision from the numbers"],
["Launch week communications","enquiries","All businesses","Teaser to list 3 days before|Launch email + social post|Proof story mid-launch|Deadline reminder, honest|Thank-you + waitlist after"],
["Seasonal campaign planner","enquiries","All businesses","Peak dates mapped for the year|Offer ready 4 weeks ahead|Past customers hear first|Quiet-season retention offer|Post-season review and notes"],
["Testimonial collection system","proof","All businesses","Ask at peak happiness|Three prompt questions ready|Permission confirmed in writing|Video and text versions|Filed by service for reuse"],
["Case study write-up check","proof","All businesses","Client, problem, starting point|What was built, plainly|Result stated honestly, no invention|Label: real, personal, demo, concept|CTA matched to reader's leak"],
["Portfolio page check","proof","All businesses","Best work first, labelled honestly|Each piece: problem, build, outcome|Live links or video proof|Services linked from each piece|Enquiry CTA on every piece"],
["Demo labelling honesty check","proof","All businesses","DEMO label visible before clicking|Fictional results never implied real|Starting price shown|What you'd build for them stated|Real work clearly separated"],
["Affiliate recommendation ethics","tools","All businesses","Only tools you'd build with|Disclosure before the click|Sponsored rel attribute set|Free alternative mentioned|Ask-me-first invitation included"],
["Membership launch readiness","back","All businesses","Value listed in money terms|Monthly rhythm planned|Founding terms honest|Payment + cancellation clear|Welcome sequence ready"],
["Community welcome system","learn","All businesses","Greeting message with values|Introduction prompt pinned|Weekly rhythm posted|Rules kind and clear|First win resource at top"],
["Webinar/workshop funnel check","enquiries","All businesses","Registration page: one promise|Reminder emails day before + hour before|Live value before any pitch|Replay with deadline|Follow-up sequence for no-shows"],
["Lead magnet quality check","enquiries","All businesses","Solves one small, real problem|Usable in under 15 minutes|Branded, clean, mobile-readable|Delivered instantly|Next step offered inside"],
["Email deliverability basics","tools","All businesses","Own domain sending set up|SPF/DKIM records in place|Only opted-in contacts mailed|Unsubscribe link works|Spam complaints monitored"],
["Accessibility quick wins","convert","All businesses","Readable contrast everywhere|Buttons big enough to tap|Alt text on meaningful images|Headings in logical order|Forms labelled, not placeholder-only"],
["Trust center content check","proof","All businesses","How pricing works, plainly|What free means here|Affiliate disclosure location|Privacy in plain language|How to complain and get help"],
["First-win today planner","leak","All businesses","Pick the one leak costing most this week|Choose a fix doable in under an hour|Message 10 past customers personally|Ask one happy customer for a review|Write tomorrow's first step before closing"]
];
var VV_PROMPTS=[
["Rewrite my homepage headline","convert","All businesses","Act as a conversion copywriter. My business: [what you sell] for [audience]. Their biggest problem: [problem]. Write 10 homepage headlines under 9 words each that name the outcome, plus a one-line subheading for the best three. Avoid hype and words like 'solutions' or 'synergy'."],
["Turn reviews into ad copy","content","All businesses","Here are real customer reviews: [paste reviews]. Turn the strongest phrases into 5 short social posts and 3 headline options. Use only words customers actually said — invent nothing."],
["Win-back email in my voice","back","All businesses","Write a win-back email for [business] to customers who haven't bought in [period]. Tone: [warm/direct/playful]. Include: personal opening, one genuine reason to return ([offer]), and a two-choice close. Under 120 words, subject line included."],
["WhatsApp follow-up sequence","automate","All businesses","Create a 3-message WhatsApp follow-up sequence for enquiries about [service] that haven't replied. Message 1 at day 1, message 2 at day 3 with [proof point], message 3 at day 7 closing the loop kindly. Each under 60 words with [Name] placeholders."],
["Objection handling scripts","convert","All businesses","List the 8 most common objections to buying [offer] at [price] from [audience]. For each, write a calm 2-sentence response that acknowledges, reframes with value, and offers a smaller next step. No pressure tactics."],
["Offer naming and packaging","convert","All businesses","I sell [service] to [audience] for [price]. Package it into 3 tiers (starter, core, premium) with outcome-based names, what's included in each, and who each tier fits. Make the middle tier the obvious choice without hiding value."],
["Pricing page FAQ writer","convert","All businesses","Write 8 pricing FAQs for [offer] answering: why this price, payment options, what's not included, guarantee, timeline, and what happens if it doesn't work. Honest, plain language, no fine-print tricks."],
["Lead magnet outline","enquiries","All businesses","Design a lead magnet for [audience] struggling with [problem]. Title, promise, 5 sections, one worksheet page, and the call to action on the last page that leads naturally to [paid offer]. Usable in 15 minutes."],
["30 days of content pillars","content","All businesses","Build a 30-day content plan for [business] using four pillars: Proof, Teach, Offer, Behind the Scenes. For each day: hook line, format (video/carousel/text), and CTA. Audience: [audience]. No generic motivational quotes."],
["Faceless video script (45s)","content","Creators & courses","Write a 45-second faceless video script about [topic] for [audience]. Structure: hook (problem in 2 seconds), 3 quick points with on-screen text cues, proof/example, one CTA to [action]. Include visual suggestions per line."],
["Customer story interview questions","proof","All businesses","Write 7 questions to ask a happy customer of [business] that produce a usable testimonial: before state, hesitation, what changed, specific result, who they'd recommend it to. Keep them easy to answer on video."],
["Case study from raw notes","proof","All businesses","Turn these notes into a case study: [paste notes]. Structure: client, problem, what we built, honest result, label (real/personal/demo). Invent no numbers — flag any claim that needs evidence."],
["Email welcome sequence draft","back","All businesses","Draft a 5-email welcome sequence for new subscribers of [business] who downloaded [lead magnet]. Each email: subject, 100–150 words, one idea, one soft CTA. Email 5 introduces [offer] with price anchor."],
["Reactivation segment message","back","All businesses","Write three versions of a reactivation message for customers lapsed [90 days / 6 months / 1 year] from [business]: short WhatsApp, email with subject, and SMS-length version. Same offer: [offer]. Tone warm, zero guilt."],
["Google review reply templates","back","All businesses","Write reply templates for: 5-star with detail, 5-star no text, 3-star mixed, 1-star unfair, 1-star justified. For [business]. Each under 50 words, personal, with [Name] and [detail] placeholders."],
["Referral ask variations","back","All businesses","Write 5 ways to ask happy customers of [business] for referrals: WhatsApp, email, in-person script, post-service card text, and give-to-get gift version. Reward offered: [reward]. Keep each under 70 words."],
["Landing page copy from scratch","convert","All businesses","Write landing page copy for [offer] aimed at [audience]: headline, subhead, 3 benefit bullets, how it works (3 steps), proof placeholder, price anchor, FAQ (4), final CTA. Voice: [tone]. One action only: [CTA]."],
["Sales page objection pre-empt","convert","All businesses","Read this sales page draft: [paste]. List every reason a [audience] reader might hesitate, then rewrite the weakest sections to answer those hesitations honestly. Flag any claim needing proof."],
["SEO service page outline","enquiries","Local services","Outline an SEO page for '[service] in [city]' for [business]: title, headings, sections answering real customer questions, local proof ideas, internal links, and CTA. Written for humans first, search second."],
["AI-search FAQ generator","enquiries","All businesses","Generate 12 questions [audience] ask AI assistants about [topic/service], with concise factual answers (40–60 words) that mention [business], [location], and [differentiator] naturally. No keyword stuffing."],
["Blog post from one insight","learn","All businesses","Turn this insight into a 700-word blog post for [audience]: [insight]. Structure: story opening, the mistake, the fix in 3 steps, honest caveat, CTA to [free resource]. Plain language, short paragraphs."],
["Newsletter issue builder","learn","All businesses","Draft a weekly newsletter for [business]: one useful tip about [topic], one customer story prompt, one offer mention. Subject line options x3. Under 300 words, signed personally."],
["Chatbot answer bank","automate","All businesses","Write chatbot answers for the 12 most common questions about [business]: prices from [price], hours, location, booking, delivery, guarantee. Each answer under 40 words, ends with a helpful next step or human handoff. State clearly it's an automated assistant."],
["Automation workflow mapper","automate","All businesses","Map an automation for [process, e.g. new enquiry to booked call] at [business]: trigger, steps, messages at each stage, human approval points, failure alerts, and tools needed. Present as a numbered flow I can hand to a builder."],
["CRM pipeline design","tools","All businesses","Design a simple CRM pipeline for [business] selling [offer]: stages, what moves a deal forward, follow-up timing per stage, and the 5 fields to capture on every contact. Keep it usable by a non-technical team."],
["KPI dashboard spec","tools","All businesses","Define a one-page weekly dashboard for [business]: 7 metrics maximum covering enquiries, conversion, repeat revenue, and follow-up speed. For each: definition, where the number comes from, and what decision it drives."],
["Competitor teardown (honest)","leak","All businesses","Compare [my business/website] with [competitor] on: offer clarity, proof, pricing transparency, follow-up, and retention. Give me 5 gaps I can close without copying them, ranked by effort vs impact."],
["Revenue leak finder interview","leak","All businesses","Act as a consultant. Ask me 10 questions, one at a time, to find where [business] leaks revenue across enquiries, conversion, follow-up, and repeat business. After my answers, rank the top 3 leaks with a first fix for each."],
["Price increase announcement","back","All businesses","Draft a price increase email for [business]: [plan] from [old] to [new] on [date], reason: [reason]. Acknowledge loyalty, state what improves, offer [lock-in option]. Warm and confident, no apologising excessively."],
["Discount alternative generator","convert","All businesses","Customers keep asking for discounts on [offer]. Generate 8 value-adding alternatives to cutting price (bonuses, phasing, payment splits, guarantees) with the exact sentence to say for each."],
["Bundle and upsell ideas","convert","E-commerce & retail","For [store/business] selling [products/services], propose 6 bundles or upsells customers would genuinely thank us for. For each: items, bundle price logic, margin note, and the one-line pitch."],
["Membership benefits writer","back","All businesses","Design membership benefits for [business] at [price/month]: list benefits with their standalone value, monthly rhythm, and the renewal reason. Total value should honestly exceed price — flag anything that doesn't."],
["Community welcome post","learn","All businesses","Write a welcome post for [community] run by [business]: values, weekly rhythm, introduction prompt, first resource to open, and house rules in kind language. Under 200 words."],
["Webinar outline that sells softly","enquiries","All businesses","Outline a 45-minute webinar teaching [topic] to [audience]: hook, 3 teaching sections with one quick win each, story, soft introduction of [offer], Q&A prompts. Value first, pitch under 10 minutes."],
["Course module outline","learn","Creators & courses","Outline a course teaching [skill] to [audience]: 6 modules, each with outcome, lessons, one worksheet, and a completion milestone. Final module leads to [next offer]."],
["Digital product ladder plan","learn","Creators & courses","Design a product ladder for [expertise]: free resource, low-ticket product, core course/program, premium done-with-you. For each: promise, format, price range, and how it leads to the next."],
["Clinic recall message set","back","Clinics & health","Write recall messages for [clinic] patients due for [treatment review]: WhatsApp, email, and SMS versions. Include why timing matters for [condition], two appointment options, and easy reschedule. Caring, not salesy."],
["Fitness challenge launch copy","enquiries","Fitness & coaching","Write launch copy for a [21/30]-day [fitness challenge] by [coach]: landing headline, daily structure, what's included, price anchor, who it's not for, and 3 social posts. Honest expectations, no miracle claims."],
["Restaurant quiet-night offer","back","Local services","Create a quiet-[weekday] offer for [restaurant] aimed at regulars: offer mechanics that protect margin, WhatsApp message, table-card text, and social post. Audience: past diners within [area]."],
["Salon rebooking script set","back","Local services","Write scripts for [salon]: rebook-before-leaving ask, reminder at [interval], lapsed client win-back, and referral treat message. Warm, brief, with [Name]/[service] placeholders."],
["Garage service reminder set","back","Automotive","Write service/MOT reminder messages for [garage]: 30-day heads-up, booking confirmation with courtesy options, completion + health-check summary, review ask. WhatsApp and email versions."],
["Event early-bird sequence","enquiries","Events & venues","Draft a 3-email early-bird sequence for [event] to past attendees: save-the-date with one highlight, speaker/programme reveal, deadline reminder. Include group booking incentive wording."],
["Photographer enquiry reply","enquiries","Photographers & creatives","Write enquiry reply templates for [photographer]: wedding, brand shoot, and 'just browsing' price shoppers. Each: warm opening, 2 qualifying questions, price anchor, next step call offer."],
["SaaS onboarding emails","convert","SaaS & software","Draft trial onboarding emails for [product] (day 0, 2, 5, trial-end): one activation task each, benefit-led subject lines, help offer, upgrade CTA with data-saved reassurance."],
["Store post-purchase sequence","back","E-commerce & retail","Draft post-purchase emails for [store]: confirmation with quick-start tip, delivery-day usage guide, review ask, replenishment reminder timed to [product] usage, VIP invite."],
["Local partnership outreach","enquiries","Local services","Write outreach messages to 5 types of local partners for [business] (e.g. [partner types]): what we offer their customers, what we ask, and a low-effort first step. Short and specific."],
["Seasonal campaign ideas","enquiries","All businesses","Give me 8 seasonal campaign ideas for [business] across the year: occasion, offer, audience segment, channel, and message angle. Protect margin — bonuses over deep discounts."],
["Testimonial request system","proof","All businesses","Build a testimonial system for [business]: when to ask, WhatsApp/email scripts, 3 prompt questions, permission wording, and how to file testimonials by service for reuse."],
["About page story draft","proof","All businesses","Draft an About page for [founder/business] using these facts: [paste facts]. Structure: who you help, why you started, values in action, proof, invitation. First person, calm confidence, invent nothing."],
["Founder letter draft","learn","All businesses","Draft a founder letter from [name] of [business] to new customers: welcome, values, what to expect, one piece of free advice, how to reach a human. Personal, under 300 words."],
["Values charter wording","learn","All businesses","Turn these values into a public charter for [business]: [list values]. For each: what it means in practice, what customers can expect, what we won't do. Plain, believable language."],
["Audit report summary writer","leak","All businesses","Turn these audit notes into a client summary: [paste notes]. Structure: strengths, top 3 leaks with cost framing, recommended first fix, phased next steps, honest caveats. No invented figures."],
["Proposal options writer","convert","All businesses","Write 3 proposal options for [project] for [client type]: starter, growth, scale. Each: scope, outcome, price anchor, timeline, who it fits. Make trade-offs explicit and honest."],
["Scope and boundaries wording","convert","All businesses","Write scope/boundary clauses for [service]: what's included, revision limits, client responsibilities, timeline dependencies, and how extra work is priced. Firm but friendly."],
["Onboarding pack contents","tools","All businesses","Create a client onboarding pack outline for [business]: welcome note, what we need from you, timeline, communication rhythm, payment clarity, FAQ. Draft the welcome note in full."],
["Hiring/VA task brief","tools","All businesses","Write a task brief for a virtual assistant to handle [tasks] for [business]: step-by-step process, templates to use, quality checklist, escalation rules, daily report format."],
["Standard operating procedure draft","tools","All businesses","Turn this process into an SOP: [describe process]. Include purpose, trigger, numbered steps, templates, quality checks, and common mistakes. Written so a new hire can follow it alone."],
["Meeting agenda + follow-up","tools","All businesses","Create a 30-minute client meeting agenda for [purpose] and a follow-up email template capturing decisions, owners, deadlines, and next meeting. Include a polite nudge version for silent clients."],
["Difficult client message","back","All businesses","Draft a calm message to a client who [situation: late payment / scope creep / unhappy]. Acknowledge, state facts, propose a fair path, set a clear next step and date. Professional, no threats."],
["Apology and recovery message","back","All businesses","Write an apology + recovery message for [business] after [mistake]. Own it plainly, state the remedy, give a timeline, invite direct reply to [owner]. No excuses, no blame-shifting."],
["Announcement: new service","enquiries","All businesses","Write launch announcements for new service [service] at [business]: email to past customers, WhatsApp broadcast, social post, website banner line. Past customers get [early benefit]."],
["Announcement: new location/hours","enquiries","Local services","Write announcements for [change] at [business]: Google post, email, WhatsApp, in-store sign text. Include what stays the same and a welcome-back offer."],
["Survey questions that get answers","learn","All businesses","Write a 6-question customer survey for [business] that people actually finish: mix of rating, one open question, and permission to follow up. Include the invitation message and thank-you."],
["Feedback-to-fix prioritiser","leak","All businesses","Here is customer feedback: [paste]. Group it into themes, rank fixes by customer impact vs effort, and draft the 'you asked, we fixed' message for the top change."],
["Content repurposing plan","content","All businesses","Take this [video/article]: [paste/link description]. Repurpose into: 3 short video hooks, 1 carousel outline, 1 email, 5 quote posts, 1 FAQ answer. Keep the core idea intact."],
["Podcast/interview pitch","content","Creators & courses","Write a pitch to appear on [podcast/show] as [founder] of [business]: angle, 3 talking points with audience value, proof of expertise, one-line bio. Under 150 words."],
["Press/media one-pager","proof","All businesses","Draft a media one-pager for [business]: what it does, founder bio, notable proof (only supplied facts: [facts]), story angles, contact. No invented statistics."],
["Grant/award application helper","proof","All businesses","Help me answer this application question for [business]: [question]. Use only these facts: [facts]. Structure: challenge, action, evidence, community benefit. Flag gaps instead of filling them."],
["Investor/partner summary","convert","All businesses","Draft a one-page partner summary for [business]: market, offer, traction (supplied facts only: [facts]), model, what partnership looks like, next step. Honest, no inflated projections."],
["Franchise/licence enquiry reply","enquiries","All businesses","Write a reply to someone interested in [franchise/licence/white-label] of [business]: qualifying questions, honest requirements, next-step call, and what to read first."],
["Wholesale enquiry reply","enquiries","E-commerce & retail","Write a wholesale enquiry reply for [brand]: minimums, pricing tiers placeholder, lead times, qualifying questions, sample policy, next step."],
["Affiliate partner invitation","enquiries","All businesses","Write an invitation for partners to promote [offer] with [commission] commission: who it fits, assets provided, disclosure requirement, tracking, payout terms placeholder. Ethical promotion rules included."],
["Tool recommendation explainer","tools","All businesses","Explain [tool] to a non-technical [audience]: what it does, who it fits, what it replaces, honest caution, and when NOT to buy it. Include affiliate disclosure line if a link is used."],
["Migration/switching guide outline","tools","All businesses","Outline a guide for moving from [old tool/process] to [new]: what to export, order of steps, downtime risks, testing checklist, rollback plan. Written for a careful non-technical owner."],
["Training manual chapter","learn","All businesses","Write a training chapter teaching staff to [task] at [business]: why it matters, step-by-step, examples of good vs poor, practice exercise, sign-off checklist."],
["Quality check rubric","tools","All businesses","Create a quality rubric for [deliverable] at [business]: 8 criteria, what 'good' looks like for each, common failures, and a pass/fix decision rule."],
["Weekly review facilitator","tools","All businesses","Act as my weekly business review facilitator. Ask me for: revenue, enquiries, bookings, repeat share, biggest win, biggest leak. Then summarise patterns and set one priority for next week."],
["Quarterly planning session","leak","All businesses","Facilitate a quarterly plan for [business]: review last quarter's numbers I provide, name the top leak, choose 3 priorities, break each into monthly actions with owners and measures."],
["Idea validator (honest)","leak","All businesses","Stress-test this business idea: [idea]. Who pays, why now, what it replaces, smallest testable version, cost to test, kill criteria. Be direct about weaknesses; end with a 7-day test plan."],
["Elevator pitch in 30 seconds","enquiries","All businesses","Write 3 versions of a 30-second pitch for [business]: networking event, DM introduction, and website hero line. Each names audience, problem, outcome, proof. No jargon."]
];

var VV_INDUSTRIES=[
["Physiotherapy & rehab clinics","clinic owners and lead physios","patients","treatment plan","weekday mornings","a patient progress story","WhatsApp"],
["Dental practices","practice owners","patients","check-up and hygiene visit","midweek afternoons","a smile-result photo (with consent)","email and SMS"],
["Fitness coaches & gyms","coaches and gym owners","members","coaching program","January drop-off and quiet class times","a member transformation story","WhatsApp and Instagram"],
["E-commerce stores","store owners","customers","repeat order","post-holiday slumps","a bestseller review wall","email"],
["Restaurants & cafés","owners and managers","diners","return visit","quiet weekday evenings","a regular's favourite-dish story","WhatsApp list"],
["Salons & barbers","salon owners","clients","next appointment","early-week chairs","a before/after style photo","WhatsApp"],
["Automotive garages","garage owners","drivers","service and MOT","seasonal quiet weeks","a health-check report example","SMS and WhatsApp"],
["Local home services","trades and service owners","homeowners","next job","off-season weeks","a finished-job photo set","WhatsApp"],
["SaaS & software brands","founders and marketers","trial users","paid plan","trial-end drop-off","an activation success story","in-app and email"],
["Creators & course sellers","creators and educators","students","next course or community","between launches","a student win screenshot (with permission)","email"],
["Events & venues","organisers and venue managers","attendees","next event ticket","off-peak dates","last event's highlight reel","email"],
["Photographers & creatives","photographers and studios","clients","next commission","quiet booking months","a signature portfolio piece","Instagram DM and email"],
["Coaches & consultants","business and life coaches","clients","next coaching package","summer slowdowns","a client breakthrough story","email"],
["Clinics & wellness spas","wellness business owners","clients","treatment package","weekday daytime slots","a relaxation-result testimonial","WhatsApp"]
];
var VV_PLAYS=[
["Win back past {c}","Past {c} drift away quietly, and replacing them costs far more than reactivating them.",
 ["Export {c} who last bought 60+ days ago; remove opt-outs and tag by what they bought.",
  "Send a personal {ch} message with one genuine reason to return — a check-in, a held slot, or a small bonus with their {o}.",
  "Follow up once after 4 days with a two-choice close, then record replies and bookings."],
 "Care, not discounting: 'We noticed, we kept your place.'","Reply with a day that suits — or book your {o} here."],
["Fill {q}","Empty capacity in {q} is revenue that can never be recovered later.",
 ["Map your quietest hours/dates from the last 8 weeks and count the empty slots.",
  "Offer those slots first to a waitlist, then to lapsed {c}, with a quiet-period bonus that protects margin.",
  "Post the remaining slots on {ch} 48 hours ahead and track fill rate weekly."],
 "Insider access: regulars hear about quiet slots first.","Claim a quiet-period slot before they go."],
["Turn enquiries into bookings","Enquiries cool within hours; slow follow-up quietly hands {c} to competitors.",
 ["Switch on instant confirmation on every form, DM and missed call so no enquiry waits.",
  "Reply personally within 5 minutes in working hours with two concrete options, not an open question.",
  "Run the day-3 and day-7 follow-ups with proof ({proof}) until they book or decline."],
 "Speed plus certainty: fast reply, clear next step.","Pick option one or two — we hold it until tomorrow."],
["Earn reviews & referrals","Happy {c} rarely review or refer unless asked at exactly the right moment.",
 ["Ask at the peak moment — right after the result — with a direct review link and a 3-question prompt.",
  "Give every happy customer a forwardable referral message with a thank-you for both sides.",
  "Reply to every review within 48 hours and reuse the best (with permission) on your website and {ch}."],
 "Make it effortless and appreciated, never begged.","60 seconds here helps the next person find us: [review link]."],
["Sell the next {o}","The cheapest sale is the next one to someone who already trusts you.",
 ["List what {c} typically need next after their first purchase and when they need it.",
  "Send a timed, helpful recommendation on {ch} — framed as care, with price stated plainly.",
  "Bundle or package the next step so saying yes is one tap, and track repeat rate monthly."],
 "Guidance, not pressure: 'Here's what most people do next.'","Add it to your plan here, or reply and we'll arrange it."]
];
var VV_WORKSHEET_TYPES=[
["Lapsed customer value","See what your dormant list is actually worth before spending on ads.",
 ["Number of past {c} (12 months)","Average spend per {c} ($)","Share lapsed 90+ days (%)","Realistic return rate (%)"],
 "Recoverable revenue = past {c} × average spend × lapsed share × return rate.",
 "If recoverable revenue beats your ad budget, run win-back first."],
["Reactivation break-even","Know how few returning {c} pay for a win-back campaign.",
 ["Campaign cost ($)","Average spend per return visit ($)","Margin per visit (%)"],
 "Break-even returns = campaign cost ÷ (average spend × margin).",
 "If break-even is under 5% of your lapsed list, proceed."],
["Price rise impact","Test a price increase against realistic churn.",
 ["Current price ($)","New price ($)","Monthly {c} volume","Expected churn (%)"],
 "New monthly revenue = new price × volume × (1 − churn). Compare with current price × volume.",
 "Proceed if revenue holds even at double your expected churn."],
["True cost of a discount","See what a percentage off really does to profit.",
 ["Normal price ($)","Discount (%)","Margin before discount (%)","Units sold"],
 "Profit after = price × (1 − discount) − cost. A 20% discount at 40% margin halves profit per sale.",
 "Prefer a bonus of equal perceived value if margin drops below your floor."],
["Membership maths","Check whether membership pays for member and business.",
 ["Membership price ($/month)","Value of included benefits ($)","Member usage rate (%)","Churn per month (%)"],
 "Member value ratio = benefit value ÷ price. Business LTV = price ÷ monthly churn.",
 "Aim for value ratio above 1.5 and churn under 5% monthly."],
["No-show cost calculator","Put a number on empty slots so reminders justify themselves.",
 ["Appointments per week","No-show rate (%)","Average appointment value ($)"],
 "Weekly loss = appointments × no-show rate × value. Annual loss = weekly × 52.",
 "If annual loss exceeds reminder/deposit system cost, implement both."],
["Review value estimator","Estimate what more reviews could be worth in enquiries.",
 ["Monthly profile views","Current enquiry rate (%)","Target rating/review count","Average customer value ($)"],
 "Extra enquiries = views × (target rate − current rate). Value = extra enquiries × close rate × customer value.",
 "Invest in a review system if value beats one hour of staff time weekly."],
["Referral value planner","Size the referral channel hiding in your happy {c}.",
 ["Happy {c} per month","Share who would refer if asked (%)","Referral close rate (%)","Average customer value ($)"],
 "Monthly referral revenue = happy {c} × ask rate × close rate × value.",
 "If asking lifts revenue meaningfully, build the ask into every delivery."],
["Lead value & ad budget","Know what a lead is worth before buying traffic.",
 ["Average customer value ($)","Lead-to-customer close rate (%)","Repeat purchases per year"],
 "Value per lead = customer value × close rate × repeat factor. Max cost per lead = value × target margin share.",
 "Never pay more per lead than this number; fix follow-up before raising bids."],
["Follow-up speed audit","Measure how response time is costing bookings.",
 ["Enquiries per week","Average first-response time","Close rate when fast (%)","Close rate when slow (%)"],
 "Lost bookings = enquiries × (fast close rate − slow close rate) for slow-handled share.",
 "If lost bookings exceed 2/month, automate instant confirmation today."],
["Offer ladder planner","Design free → small → core → premium steps for {c}.",
 ["Free insight offer","Small paid first step ($)","Core offer ($)","Premium offer ($)","Ongoing offer ($/month)"],
 "Each step should cost roughly 3–10× the previous and solve the next problem.",
 "If a step has no clear next problem, merge it with its neighbour."],
["Bundle margin check","Price bundles that delight {c} without eroding margin.",
 ["Item A price / cost ($)","Item B price / cost ($)","Bundle price ($)","Expected attach rate (%)"],
 "Bundle margin = bundle price − (cost A + cost B). Compare with selling separately.",
 "Keep bundle margin at or above your standard margin floor."],
["Retention rate tracker","Track whether {c} stay longer this quarter than last.",
 ["{c} at start of period","New {c} gained","{c} at end of period"],
 "Retention rate = (end − new) ÷ start × 100.",
 "A 5-point retention lift usually beats a 5% price rise — prioritise accordingly."],
["Quiet-period fill planner","Turn empty capacity into a planned campaign.",
 ["Quiet slots per week","Average slot value ($)","Fill target (%)","Bonus cost per fill ($)"],
 "Recovered revenue = quiet slots × fill target × (slot value − bonus cost).",
 "Run the campaign if recovered revenue beats staff time to run it."]
];
var VV_WORKSHEET_CONTEXTS=[
["clinics & health","patients"],["fitness & coaching","members"],["e-commerce & retail","customers"],
["local services","clients"],["creators & courses","students"]
];
var VV_HOOKS=[
["Your past customers are worth more than your next ad. Here's the maths.","past-customer value","back","Mistake","Show the lapsed-list calculation on screen","Take the free Scorecard"],
["Stop discounting. Do this instead and keep your margin.","discount trap","convert","Mistake","Compare discount vs bonus margin live","Get the Free Revenue Audit"],
["The follow-up mistake costing you bookings every week.","slow follow-up","automate","Mistake","Screen-record an instant confirmation setup","See the automation demos"],
["Your homepage is losing people in 5 seconds. Watch.","first-screen clarity","convert","Mistake","Phone screen-record of a vague homepage vs clear one","Open the website proof"],
["You're sitting on a list you never message. That's the leak.","dormant list","back","Mistake","Show a tagged lapsed segment (blurred)","Copy a win-back script from the Vault"],
["Reviews don't happen by accident. Here's the ask that works.","review system","back","Mistake","Show the exact WhatsApp ask and reply","Save the review checklist"],
["No-shows aren't bad luck. They're a missing reminder.","no-shows","automate","Mistake","Show reminder + confirm flow","Try the chatbot demos"],
["Your prices aren't too high. Your framing is too weak.","price framing","convert","Mistake","Rewrite one price line with scope and outcome","Open a pricing worksheet"],
["Posting daily but no enquiries? The offer is missing.","content without offer","content","Mistake","Audit a profile live: bio, pinned post, CTA","Check the content playbooks"],
["A chatbot that invents prices will cost you trust. Do this instead.","chatbot honesty","automate","Mistake","Demo a bot handing off to a human","See chatbot demos"],
["3 numbers every clinic owner should know weekly.","clinic metrics","tools","Number","Show the one-page dashboard","Open the KPI prompt"],
["5 messages that bring past customers back.","win-back messages","back","Number","Flash each script, pause on the close","Copy them from the Vault"],
["The 2-minute quiz that finds your biggest revenue leak.","leak quiz","leak","Number","Take the quiz on camera, show result","Take the Upgrade Finder"],
["7 days, 7 small fixes, one calmer business.","7-day plan","learn","Number","Day-by-day montage of each fix","Start your 7-day plan"],
["4 emails that sell while you sleep — ethically.","welcome sequence","back","Number","Show subject lines and structure","Draft yours with the prompt"],
["90 days lapsed is not lost. It's a segment.","lapsed segment","back","Number","Show segmentation by last purchase","Open the retention checklist"],
["3 tiers, one obvious choice: pricing psychology that works.","pricing tiers","convert","Number","Compare flat price vs tiered page","Use the offer ladder worksheet"],
["60 seconds: the review ask your customers actually answer.","review ask","back","Number","Timer on screen while sending the ask","Save the script"],
["12 questions, one ranked roadmap. Watch me take it.","upgrade finder","leak","Number","Screen-record the quiz honestly","Take the 2-minute quiz"],
["5 automations that save a clinic 5 hours a week.","clinic automation","automate","Number","Show each workflow trigger → result","See the automation gallery"],
["She hadn't visited in 8 months. One message brought her back.","win-back story","back","Story","Tell the story with the exact message (anonymised)","Copy the win-back script"],
["He thought he needed ads. He needed his old list.","ads vs list","back","Story","Show list size vs ad spend comparison","Run the lapsed-value worksheet"],
["The diary was empty Tuesdays. Then we changed one thing.","quiet slots","back","Story","Show before/after diary (labelled example)","Open the fill-quiet-slots playbook"],
["A coach filled her program without posting daily.","program launch","enquiries","Story","Walk the waitlist → launch sequence","See the fitness playbook"],
["His store's best month came from old buyers, not new traffic.","repeat revenue","back","Story","Show repeat vs new revenue split","Open the repeat-purchase checklist"],
["She raised prices 15% and kept her best clients.","price rise","convert","Story","Show the announcement email structure","Draft yours with the prompt"],
["The enquiry that waited 2 days went to a competitor.","response speed","automate","Story","Timeline graphic: minute 1 vs day 2","Set up instant confirmation"],
["One pinned post replaced a month of random content.","pinned proof","content","Story","Show profile before/after","Run the profile checklist"],
["Members didn't churn when we added one monthly ritual.","membership retention","back","Story","Show the monthly rhythm calendar","Check membership maths"],
["A garage filled its quiet week with one SMS list.","service recall","back","Story","Show due-date list → bookings flow","Open the automotive playbook"],
["Ads rent attention. A customer list owns it.","owned audience","enquiries","Contrast","Rent vs own visual metaphor","Start your list with a lead magnet"],
["Discounts train waiting. Bonuses train returning.","bonus vs discount","convert","Contrast","Margin maths side by side","Use the discount worksheet"],
["A beautiful website that doesn't convert is a poster.","conversion design","convert","Contrast","Poster vs salesperson framing","See conversion proof"],
["Followers are vanity. Enquiries are revenue.","vanity metrics","content","Contrast","Show both dashboards, circle enquiries","Open the KPI prompt"],
["Free work devalues you. Free insight positions you.","free insight rule","learn","Contrast","Audit vs free build comparison","Get the Free Revenue Audit"],
["Chasing new customers while old ones forget you?","retention first","back","Contrast","Leaky bucket visual","Take the Scorecard"],
["A chatbot should hand off, not hallucinate.","chatbot trust","automate","Contrast","Good handoff vs invented price demo","See chatbot demos"],
["Busy diary, empty bank? Check your repeat rate.","repeat rate","tools","Contrast","Show retention rate calculation","Use the retention tracker"],
["Templates save time. Systems save businesses.","systems thinking","tools","Contrast","One-off template vs running system","Browse the demo library"],
["Hope is not a follow-up strategy.","follow-up system","automate","Contrast","Show day 0/3/7 rhythm","Copy the follow-up scripts"],
["What would 10 returning customers a month be worth?","returning value","back","Question","Do the maths live with placeholders","Run the worksheet"],
["When did you last message the people who already paid you?","dormant list","back","Question","Pause, show segment sizes","Copy a win-back script"],
["Is your website a salesperson or a brochure?","website role","convert","Question","5-second test on a real homepage","Get the Free Revenue Audit"],
["How many enquiries died in your inbox this week?","missed enquiries","automate","Question","Count unread enquiries on screen","See follow-up automations"],
["Would your best customer know how to refer you?","referral ease","back","Question","Show forwardable referral message","Save the referral scripts"],
["What does one no-show actually cost you a year?","no-show cost","tools","Question","Annualise the number live","Use the no-show worksheet"],
["Are you paying for tools you barely open?","tool audit","tools","Question","List subscriptions, cancel overlaps","Run the tool stack audit"],
["Could a stranger explain your offer after 5 seconds?","offer clarity","convert","Question","Street-test style reactions","Rewrite with the headline prompt"],
["When does your quiet season start — and what's the plan?","seasonal plan","enquiries","Question","Show seasonal campaign calendar","Open the seasonal checklist"],
["What if your next sale is already in your contacts?","contacts goldmine","back","Question","Scroll a contacts list (blurred)","Start the win-back playbook"],
["Watch a win-back message get written in 60 seconds.","script writing","back","Demo","Live-write with placeholders","Copy scripts from the Vault"],
["Watch this homepage go from vague to bookable.","homepage fix","convert","Demo","Before/after first screen","See website proof"],
["This automation replies before you've seen the enquiry.","instant reply","automate","Demo","Send a test enquiry, show instant reply","See automation gallery"],
["Building a review system live: link, script, reply.","review system","back","Demo","Assemble all three pieces on screen","Save the checklist"],
["Segmenting a customer list by last purchase — live.","segmentation","back","Demo","Tag 30/90/180-day groups","Open segmentation checklist"],
["A faceless video, made without a camera. Watch.","faceless video","content","Demo","Hook → visuals → captions → CTA","See faceless UGC demos"],
["Pricing page teardown: what makes people say yes.","pricing teardown","convert","Demo","Annotate anchors, tiers, FAQ","Use pricing worksheets"],
["The chatbot demo clinics actually need.","clinic chatbot","automate","Demo","Book, remind, reschedule flow","Try chatbot demos"],
["Turning one customer story into a week of content.","repurposing","content","Demo","Story → post, video, email, FAQ","Use the repurposing prompt"],
["Scorecard results explained: where businesses leak most.","scorecard","leak","Demo","Walk through an example result honestly","Take the free Scorecard"]
];

/* Batch 61: canonical industry labels — worksheet contexts are lowercase,
   other shelves Title case; without this the Vault industry filter showed
   case-variant duplicates with split counts and half-hidden results. */
var VV_INDUSTRY_CANON={"clinics & health":"Clinics & health","fitness & coaching":"Fitness & coaching","e-commerce & retail":"E-commerce & retail","local services":"Local services","creators & courses":"Creators & courses"};
function vvIndustry(v){return VV_INDUSTRY_CANON[v]||v;}
function addDetail(type,title,desc,bundle,industry,detail){
 industry=vvIndustry(industry);
 var dk=vvNorm(title)+"|"+type+"|value-vault|vv-explore";
 if(vvSeen[dk])return;
 vvSeen[dk]=1;
 items.push({key:type+"|"+title,type:type,title:title,desc:desc,nav:"value-vault",scroll:"vv-explore",bundle:bundle,industry:industry,detail:detail,
  keys:vvNorm(title+" "+desc+" "+type+" "+bundleTitle(bundle)+" "+industry+" "+(detail.search||""))});
}
VV_SCRIPTS.forEach(function(s){
 addDetail("Revenue script",s[0],s[1]+" script — copy it, replace the [brackets], send it today.",s[2],s[3],
  {kind:"script",channel:s[1],body:s[4],search:s[4]});
});
VV_CHECKLISTS.forEach(function(c){
 var steps=c[3].split("|");
 addDetail("Checklist",c[0],steps.length+" actionable steps — open it and tick them off as you go.",c[1],c[2],
  {kind:"checklist",steps:steps,search:c[3]});
});
VV_PROMPTS.forEach(function(p){
 addDetail("AI / business prompt",p[0],"Copy-ready prompt — paste into your AI tool, fill the [brackets], get usable output.",p[1],p[2],
  {kind:"prompt",body:p[3],search:p[3]});
});
function vvFill(t,ind){
 return t.replace(/\{c\}/g,ind[2]).replace(/\{o\}/g,ind[3]).replace(/\{q\}/g,ind[4])
         .replace(/\{ch\}/g,ind[6]).replace(/\{proof\}/g,ind[5]);
}
VV_INDUSTRIES.forEach(function(ind){
 VV_PLAYS.forEach(function(play){
  var title=ind[0]+": "+vvFill(play[0],ind).toLowerCase();
  title=title.charAt(0).toUpperCase()+title.slice(1);
  var bundle=/Win back/.test(play[0])?"back":/Fill/.test(play[0])?"back":/enquiries/.test(play[0])?"automate":/reviews/.test(play[0])?"back":"convert";
  addDetail("Industry playbook",title,"For "+ind[1]+" — audience, problem, 3-step play, message angle and CTA.",bundle,ind[0],
   {kind:"playbook",audience:ind[1],problem:vvFill(play[1],ind),
    steps:play[2].map(function(s){return vvFill(s,ind);}),
    angle:vvFill(play[3],ind),cta:vvFill(play[4],ind),
    search:ind[0]+" "+play[0]+" "+play[1]});
 });
});
VV_WORKSHEET_TYPES.forEach(function(w){
 VV_WORKSHEET_CONTEXTS.forEach(function(ctx){
  var fill=function(t){return t.replace(/\{c\}/g,ctx[1]);};
  var bundle=/Lapsed|Reactivation|Membership|Retention|Referral|Review/.test(w[0])?"back":
             /Follow-up|No-show/.test(w[0])?"automate":/Lead value/.test(w[0])?"enquiries":"convert";
  addDetail("Offer & pricing worksheet",w[0]+" — for "+ctx[0],fill(w[1])+" Fields, formula and decision rule inside.",bundle,ctx[0],
   {kind:"worksheet",fields:w[2].map(fill),formula:fill(w[3]),decision:fill(w[4]),
    search:w[0]+" "+ctx[0]+" "+w[3]});
 });
});
var VV_HOOK_ANGLES={"Mistake":"Name the costly mistake in the first 2 seconds, show the fix, prove it on screen.",
 "Number":"Promise a specific number, deliver each point fast, end on the strongest one.",
 "Story":"Open mid-story with a real-feeling moment, reveal the system behind it, invite them to copy it.",
 "Contrast":"Set up the old way vs the system way, make the cost of the old way obvious.",
 "Question":"Ask the question they avoid, pause, then answer it with maths or a demo.",
 "Demo":"Show, don't tell: screen-record the thing working, narrate the result."};
VV_HOOKS.forEach(function(h){
 addDetail("Content / video hook","Hook: "+h[0],h[3]+" formula · "+h[1]+" — opening line, angle, proof idea and CTA.",h[2],"Creators & courses",
  {kind:"hook",line:h[0],formula:h[3],topic:h[1],angle:VV_HOOK_ANGLES[h[3]],proof:h[4],cta:h[5],search:h[0]+" "+h[1]+" "+h[3]});
});

var SHELVES=["Revenue Intelligence insight","Labelled demo project","Listed service","Proof project","Portfolio piece","Video","Blog article","Ask Anything answer","Free tool / template","Copy-ready template","Retention checklist point","Tool / quiz","Industry door","Product preview / letter","Revenue script","Checklist","AI / business prompt","Industry playbook","Offer & pricing worksheet","Content / video hook"];
var SHELF_LABEL={"Revenue Intelligence insight":"Revenue Intelligence insights","Labelled demo project":"labelled demo projects","Listed service":"listed services","Proof project":"proof-by-service projects","Portfolio piece":"portfolio pieces","Video":"DEMO videos","Blog article":"blog articles","Ask Anything answer":"Ask Anything answers","Free tool / template":"free tools & magnets","Copy-ready template":"copy-ready templates","Retention checklist point":"retention checklist points","Tool / quiz":"tools & quizzes","Industry door":"industry doors","Product preview / letter":"product previews & founder letter","Revenue script":"revenue scripts","Checklist":"checklists","AI / business prompt":"AI & business prompts","Industry playbook":"industry playbooks","Offer & pricing worksheet":"offer, pricing & retention worksheets","Content / video hook":"content & video hooks"};
function shelfCounts(){
 return SHELVES.map(function(s){return {shelf:s,label:SHELF_LABEL[s],n:items.filter(function(i){return i.type===s;}).length};}).filter(function(x){return x.n>0;});
}
var TOTAL=items.length;

/* ---------- personalisation ---------- */
var PROFILES=[
 {match:/never return|buy once/i,bundle:"back",proof:"email",
  today:"List everyone who bought from you in the last 12 months. That list — not new ads — is your fastest revenue. Send the first 50 one friendly check-in today.",
  plan:["Export your past-customer list and remove anyone who opted out.","Send a genuine “we miss you” check-in to your most recent 50 buyers.","Take the free Scorecard and note your weakest retention leak.","Read one Bring Customers Back insight and do its action step.","Copy a win-back template and adapt it in your voice.","Open the win-back demo project and picture it running for you.","Message Iyanu for your Free Revenue Audit — bring your list size."]},
 {match:/not enough leads|enquiries/i,bundle:"enquiries",proof:"lead",
  today:"Make one clear offer and one easy way to enquire — confused visitors don't enquire. Check your homepage first screen today.",
  plan:["Write your strongest offer in one sentence a stranger understands.","Take the Revenue Leak quiz and note the top leak.","Read one SEO & AI Search insight and do its action step.","Open a lead-generation demo project that matches your industry.","Check your Google Business Profile basics — hours, photos, reviews.","Choose one lead magnet idea from the free tools shelf.","Message Iyanu for your Free Revenue Audit — bring your website link."]},
 {match:/doesn't convert|convert visitors/i,bundle:"convert",proof:"web",
  today:"Put your strongest offer, one piece of proof and one call to action in your first screen. Trust is decided in seconds.",
  plan:["Screenshot your homepage on your phone — is the offer obvious in 5 seconds?","Take the Upgrade Finder quiz for your ranked next upgrades.","Read one Websites & Conversion insight and do its action step.","Open the Apoclu proof project — a platform built to convert.","Copy one clear call to action onto every service page.","Watch one demo commercial and note its hook structure.","Message Iyanu for your Free Revenue Audit — bring your best page."]},
 {match:/follow-up|missed/i,bundle:"automate",proof:"auto",
  today:"Count this week's missed enquiries and unanswered messages. That number is your leak — instant confirmation stops it.",
  plan:["Count missed calls, DMs and form enquiries from the last 7 days.","Turn on an instant confirmation message everywhere enquiries land.","Try the chatbot demos — clinic, coach and store.","Read one Automation insight and do its action step.","Open a follow-up demo project and map it to your inbox.","Write your three reminder messages: before, day-of, after.","Message Iyanu for your Free Revenue Audit — bring your missed count."]},
 {match:/slow or outdated|outdated/i,bundle:"convert",proof:"web",
  today:"Open your website on your phone, on mobile data. Time how long trust takes. A fast, clear homepage protects every other effort.",
  plan:["Test your site speed and every form on your phone.","Take the Upgrade Finder quiz — website questions first.","Read one Websites & Conversion insight and do its action step.","Open a website demo project in your industry.","List the three pages customers actually visit most.","Check that tap-to-call and WhatsApp work on every screen.","Message Iyanu for your Free Revenue Audit — bring your slowest page."]},
 {match:/email marketing|retention system/i,bundle:"back",proof:"email",
  today:"Collect every customer's email and WhatsApp at purchase from today. That list is an asset you own — start building it now.",
  plan:["Add email/WhatsApp capture to your checkout, till and booking flow.","Send a welcome message to this week's new customers.","Copy the win-back templates and adapt one in your voice.","Read one Email & WhatsApp insight and do its action step.","Open the email sequence showcase and read all four sequences.","Segment past customers: recent, lapsed 90 days, lapsed a year.","Message Iyanu for your Free Revenue Audit — bring your list size."]},
 {match:/content|video|social/i,bundle:"content",proof:"aivideo",
  today:"One good customer story, reused everywhere, beats daily random posts. Write down your best customer story today.",
  plan:["Write your best customer story in five honest lines.","Watch a DEMO ad in the Video Library and note hook, problem, desire, proof, CTA.","Read one Video & Social insight and do its action step.","Open a faceless UGC demo and picture your product in it.","Plan one week on four pillars: Proof, Teach, Offer, Behind the Scenes.","Film or brief one hook-first video — no camera needed.","Message Iyanu for your Free Revenue Audit — bring your best story."]}
];
var DEFAULT_PROFILE={bundle:"leak",proof:"consult",
 today:"Your past customers are your fastest revenue. List everyone who has already bought from you and send one friendly message inviting them back.",
 plan:["Take the free Scorecard — 3 minutes, weakest leaks named.","Read today's Revenue Intelligence insight and do its action step.","Open the demo project closest to your business.","Copy one free template and adapt it in your voice.","Browse the proof project for the service you need most.","Join the free Welcome Circle for the calm growth letter.","Message Iyanu for your Free Revenue Audit — one clear next step."]};
function profileFor(l){
 var c=(l&&l.challenge)||"";
 for(var i=0;i<PROFILES.length;i++)if(PROFILES[i].match.test(c))return PROFILES[i];
 return DEFAULT_PROFILE;
}
var INDUSTRY_DOORS=[
 [/clinic|physio|rehab|patient|health|dental/i,"clinics","For Clinics"],
 [/fitness|coach|gym|trainer/i,"fitness","For Fitness Coaches"],
 [/saas|software|app|ai /i,"saas","For SaaS & AI Brands"],
 [/shop|store|e-?commerce|retail/i,"ecommerce","For E-commerce Stores"],
 [/hvac|heating|cooling|furnace|home services/i,"hvac-home-services","For HVAC & Home Services"],  [/trailer|cargo|shed|portable building|equipment dealer|dump trailer/i,"trailer-dealers","For Trailer, Cargo & Equipment Dealers"],
 [/recruit|staffing|hiring|employer|job seeker/i,"recruitment","For Recruitment & Staffing"],
 [/garage|auto|mechanic|car /i,"automotive","For Automotive Services"],
 [/event|conference|wedding/i,"events","For Events & Conferences"],
 [/photo|creative|design studio/i,"photography","For Photographers & Creatives"],
 [/creator|channel|youtube|tiktok/i,"creators","For Creators & Channels"],
 [/salon|barber|beauty|restaurant|cafe|local|trade|plumb|electric|clean/i,"local-services","For Local Services"]
];
var HELP_PROOF={"Website Design & Development":"web","Website Maintenance & Support":"maint","Email Marketing":"email","Business Automation":"auto","SEO & Online Visibility":"seo","Lead Generation & Conversion":"lead","Analytics & Tracking":"analytics","Business Digital Consultation":"consult","Chatbots":"chatbots","Business Assistants":"assistants","Faceless UGC / Commercial AI Videos":"aivideo","Social Media Management & Automation":"social","GoHighLevel (GHL)":"ghl","Kajabi":"kajabi","Lead Magnets":"magnets","Digital Products":"digital","Hire Engineers App":"engineers"};

function itemCard(it,cta){
 return '<article class="vv-card"><span class="vv-type">'+esc(it.type)+' · '+esc(bundleTitle(it.bundle))+(it.industry?' · '+esc(it.industry):"")+'</span>'+
  '<h3>'+esc(it.title)+'</h3><p>'+esc(it.desc)+'</p>'+
  '<div class="vv-actions">'+(it.detail?
   '<button type="button" class="btn btn-primary btn-sm" data-vv-open="'+esc(it.key)+'">'+esc(cta||"Open →")+'</button>':
   '<a class="btn btn-primary btn-sm" href="#'+esc(it.nav)+'" data-nav="'+esc(it.nav)+'"'+(it.scroll?' data-scroll="'+esc(it.scroll)+'"':"")+'>'+esc(cta||"Open →")+'</a>')+
  '<button type="button" class="btn btn-ghost btn-sm vv-save" data-vv-save="'+esc(it.key)+'" aria-pressed="'+(saved.indexOf(it.key)>-1?"true":"false")+'">'+(saved.indexOf(it.key)>-1?"Saved ✓":"Save for later")+'</button></div></article>';
}
var saved=read("rs_vault_saved_v1",[]);
var progress=read("rs_vault_progress_v1",[]);

function renderVault(){
 var l=lead()||{},prof=profileFor(l);
 var first=(l.name||"").trim().split(/\s+/)[0]||"";
 if(el("vvTitle"))el("vvTitle").textContent="Your Value Vault is open"+(first?", "+first:"")+".";
 if(el("vvLead"))el("vvLead").textContent=(l.biz?("Built around "+l.biz+(l.industry?" ("+l.industry+")":"")+". "):"")+
  TOTAL.toLocaleString("en-US")+" value items organised around your business. Everything below is already yours to use — scripts, checklists, prompts, playbooks, worksheets, hooks, insight, tools, templates, proof and examples"+(l.challenge?(", matched first to your biggest challenge: “"+l.challenge+"”"):"")+
  ". Free means insight and resources; the building is paid work, done properly, from $250 (members save 30%).";
 if(el("vvTotal"))el("vvTotal").textContent=TOTAL.toLocaleString("en-US");
 if(el("vvTotalNote"))el("vvTotalNote").textContent="Counted live, shelf by shelf, from what is actually on this site — a favourite may sit on more than one shelf. No invented numbers.";
 if(el("vvCounts"))el("vvCounts").innerHTML=shelfCounts().map(function(x){
  return '<span><b>'+x.n.toLocaleString("en-US")+'</b> '+esc(x.label)+'</span>';}).join("");

 /* Start here recommendations */
 var recs=[];
 recs.push({type:"Start here · Free insight",title:"Get Your Free Revenue Audit",desc:"Iyanu personally reviews your website, visibility, follow-up and retention, and replies with one clear next step. Free insight only.",nav:"contact",scroll:"audit-builder",bundle:"leak",key:"rec|audit"});
 var door=INDUSTRY_DOORS.filter(function(d){return d[0].test(l.industry||"");})[0];
 if(door)recs.push({type:"Start here · Your industry",title:door[2],desc:"The door built for businesses like yours — proof, systems and your free industry audit.",nav:door[1],scroll:null,bundle:"enquiries",key:"rec|door"});
 var helpList=Array.isArray(l.help)?l.help:[];
 var helpProof=null;
 helpList.forEach(function(h){if(!helpProof&&HELP_PROOF[h])helpProof=HELP_PROOF[h];});
 var proofId=helpProof||prof.proof;
 var proof=((window.__RS_DATA||{}).SERVICE_PROOF||[]).filter(function(p){return p.id===proofId;})[0];
 if(proof){
  var svc=((window.__RS_DATA||{}).SERVICES||[]).filter(function(x){return x.id===proofId;})[0];
  recs.push({type:"Start here · Proof for you",title:(svc?svc.title+" proof — ":"")+proof.title,desc:proof.label+" · "+String(proof.built||"").slice(0,150),nav:"proof-by-service",scroll:"proof-"+proofId,bundle:"proof",key:"rec|proof"});
 }
 var bundleItems=items.filter(function(i){return i.bundle===prof.bundle&&i.type==="Labelled demo project";});
 if(bundleItems.length)recs.push(Object.assign({},bundleItems[0],{type:"Start here · Demo for your leak"}));
 recs.push({type:"Start here · 2-minute tool",title:"Upgrade Finder — your next upgrades ranked",desc:"12 honest questions; leave with a 30/90/365-day roadmap. Free insight only.",nav:"upgrade-finder",scroll:null,bundle:"leak",key:"rec|upgrade"});
 var matchedScript=items.filter(function(i){return i.type==="Revenue script"&&i.bundle===prof.bundle;})[0];
 var matchedCheck=items.filter(function(i){return i.type==="Checklist"&&i.bundle===prof.bundle;})[0];
 var matchedHook=items.filter(function(i){return i.type==="Content / video hook"&&i.bundle===prof.bundle;})[0];
 var matchedSheet=items.filter(function(i){return i.type==="Offer & pricing worksheet"&&i.bundle===prof.bundle;})[0];
 if(matchedCheck)recs.splice(2,0,Object.assign({},matchedCheck,{type:"Start here · Checklist"}));
 if(matchedScript)recs.splice(2,0,Object.assign({},matchedScript,{type:"Start here · Script to send"}));
 window.__vvMatched={script:matchedScript,check:matchedCheck,hook:matchedHook,sheet:matchedSheet};
 if(el("vvStart"))el("vvStart").innerHTML=recs.slice(0,6).map(function(r){return itemCard(r,"Start →");}).join("");
 if(el("vvMatchNote"))el("vvMatchNote").textContent=l.challenge?
  "Matched to your challenge (“"+l.challenge+"”)"+(l.industry?(", your industry ("+l.industry+")"):"")+(helpList.length?(" and what you asked for help with: "+helpList.join(", ")+".") :"."):
  "Tell us about your business and this shelf re-orders itself around your challenge, industry and the help you asked for.";
 if(l.revenue&&el("vvMatchNote")){
  el("vvMatchNote").textContent+=" At "+l.revenue+" a month, "+
   (/Under|Prefer/.test(l.revenue)?"start with the free shelf — Scorecard, templates, insights — and let the audit rank your first paid step.":
    "the audit will also show whether membership's 30% saving already pays for itself at your volume.");
 }

 /* 7-day plan + progress */
 if(el("vvToday"))el("vvToday").textContent=prof.today+((window.__vvMatched&&window.__vvMatched.script)?(" Your matched script is ready below: \u201C"+window.__vvMatched.script.title+"\u201D — open it, replace the brackets, send one today."):"");
 function renderPlan(){
  var planSteps=prof.plan.slice();var mm=window.__vvMatched||{};
  if(mm.script&&planSteps[1])planSteps[1]+=" Use your matched Vault script: \u201C"+mm.script.title+"\u201D.";
  if(mm.check&&planSteps[3])planSteps[3]+=" Work the \u201C"+mm.check.title+"\u201D checklist in your Vault.";
  if(mm.hook&&planSteps[4])planSteps[4]+=" Open a matched content hook from your Vault and film or brief it.";
  else if(mm.sheet&&planSteps[4])planSteps[4]+=" Run your numbers through the \u201C"+mm.sheet.title+"\u201D worksheet in your Vault.";
  if(el("vvPlan"))el("vvPlan").innerHTML=planSteps.map(function(step,i){
   var done=progress.indexOf(i)>-1;
   return '<li class="'+(done?"done":"")+'"><button type="button" class="vv-day-btn" data-vv-day="'+i+'" aria-pressed="'+(done?"true":"false")+'">Day '+(i+1)+(done?" ✓":"")+'</button><p>'+esc(step)+'</p></li>';
  }).join("");
  var doneCount=progress.filter(function(i){return i<7;}).length;
  if(el("vvProgressLabel"))el("vvProgressLabel").textContent=doneCount+" of 7 done";
  if(el("vvProgressFill"))el("vvProgressFill").style.width=Math.round(doneCount/7*100)+"%";
 }
 renderPlan();
 window.__rsRenderVaultPlan=renderPlan;

 /* Bundles */
 if(el("vvBundles"))el("vvBundles").innerHTML=BUNDLES.map(function(b){
  var n=items.filter(function(i){return i.bundle===b.id;}).length;
  return '<article class="vv-card"><span class="vv-type">Bundle</span><div class="vv-bundle-count">'+n.toLocaleString("en-US")+'</div>'+
   '<h3>'+esc(b.title)+'</h3><p>'+esc(b.desc)+'</p>'+
   '<div class="vv-actions"><button type="button" class="btn btn-primary btn-sm" data-vv-bundle="'+b.id+'">Open bundle →</button></div></article>';
 }).join("");

 renderItems();
}

/* ---------- search / filter ---------- */
var activeBundle="all",savedOnly=false;
function renderFilters(){
 var shelfSel=el("vvShelf"),indSel=el("vvIndustry");
 if(shelfSel&&shelfSel.options.length<=1){
  shelfSel.innerHTML='<option value="all">All shelves ('+TOTAL.toLocaleString("en-US")+' items)</option>'+
   shelfCounts().map(function(x){return '<option value="'+esc(x.shelf)+'">'+esc(x.label)+' ('+x.n+')</option>';}).join("");
 }
 if(indSel&&indSel.options.length<=1){
  var inds={},indTotal=0;
  items.forEach(function(i){if(i.industry){var ci=vvIndustry(i.industry);inds[ci]=(inds[ci]||0)+1;indTotal++;}});
  indSel.innerHTML='<option value="all">All industries ('+indTotal.toLocaleString("en-US")+' items)</option>'+
   Object.keys(inds).sort().map(function(x){return '<option value="'+esc(x)+'">'+esc(x)+' ('+inds[x].toLocaleString("en-US")+')</option>';}).join("");
 }
 if(!el("vvFilters"))return;
 if(!el("vvFilters").children.length){
  var chips=[{id:"all",title:"All bundles"}].concat(BUNDLES).concat([{id:"saved",title:"Saved for later"}]);
  el("vvFilters").innerHTML=chips.map(function(c){
   return '<button type="button" data-vv-filter="'+c.id+'" aria-pressed="false">'+esc(c.title)+'</button>';
  }).join("");
 }
 el("vvFilters").querySelectorAll("[data-vv-filter]").forEach(function(b){
  var id=b.dataset.vvFilter;
  var on=(id==="saved"&&savedOnly)||(id!=="saved"&&!savedOnly&&activeBundle===id);
  b.setAttribute("aria-pressed",on?"true":"false");
 });
}
function renderItems(){
 renderFilters();
 if(!el("vvItems"))return;
 var q=vvNorm(el("vvSearch")?el("vvSearch").value:"");
 var l=lead()||{},prof=profileFor(l);
 var terms=q?q.split(/\s+/):[];
 var hits=items.filter(function(i){
  if(savedOnly&&saved.indexOf(i.key)===-1)return false;
  if(!savedOnly&&activeBundle!=="all"&&i.bundle!==activeBundle)return false;
  if(activeShelf!=="all"&&i.type!==activeShelf)return false;
  if(activeIndustry!=="all"&&vvIndustry(i.industry)!==activeIndustry)return false;
  return terms.every(function(t){return i.keys.indexOf(t)>-1;});
 }).sort(function(a,b){
  var sa=(a.bundle===prof.bundle?2:0)+(saved.indexOf(a.key)>-1?1:0);
  var sb=(b.bundle===prof.bundle?2:0)+(saved.indexOf(b.key)>-1?1:0);
  return sb-sa;
 });
 var seenItem={},uniqueHits=[];
 hits.forEach(function(i){
  var key=vvNorm(i.title)+"|"+i.type+"|"+(i.nav||"")+"|"+(i.scroll||"");
  if(seenItem[key])return;
  seenItem[key]=1;uniqueHits.push(i);
 });
 hits=uniqueHits;
 var shown=hits.slice(0,shownLimit);
 el("vvItems").innerHTML=shown.length?shown.map(function(i){return itemCard(i);}).join(""):
  '<article class="vv-card"><h3>Nothing matches — and that\'s fine.</h3><p>Try a shorter word, or ask Iyanu directly and your question gets a personal answer.</p><div class="vv-actions"><a class="btn btn-primary btn-sm" href="'+WA+encodeURIComponent("I searched my Value Vault and need help finding the right next step.")+'" target="_blank" rel="noopener">Ask Iyanu on WhatsApp →</a></div></article>';
 if(el("vvItemCount"))el("vvItemCount").textContent="Showing "+shown.length.toLocaleString("en-US")+" of "+hits.length.toLocaleString("en-US")+" matching items"+
  (hits.length>shown.length?" — showing in batches so the Vault stays fast; use Show more, search, or filters.":".")+
  (saved.length?" You have "+saved.length+" saved for later.":"");
 var moreBtn=el("vvMore");
 if(moreBtn){
  moreBtn.hidden=hits.length<=shown.length;
  moreBtn.textContent="Show more ("+(hits.length-shown.length).toLocaleString("en-US")+" remaining)";
 }
}

/* ---------- gate mini-vault (immediately after signup) ---------- */
function renderGateVault(){
 var box=el("gateVault");if(!box)return;
 var l=lead()||{},prof=profileFor(l);
 var first=(l.name||"").trim().split(/\s+/)[0]||"";
 var top=shelfCounts();
 box.innerHTML='<h3>Your Value Vault is open'+(first?", "+esc(first):"")+'.</h3>'+
  '<div class="gv-total">'+TOTAL.toLocaleString("en-US")+' value items</div>'+
  '<p>'+top.map(function(x){return "<b>"+x.n.toLocaleString("en-US")+"</b> "+esc(x.label);}).join(" · ")+' — counted live from the site, matched first to '+(l.challenge?("your challenge: “"+esc(l.challenge)+"”"):"your business")+'.</p>'+
  '<ul><li><b>Today:</b> '+esc(prof.today)+'</li>'+
  '<li><b>Then:</b> your 7-day starter plan, nine bundles, shelf + industry filters, search and saved-for-later — all inside.</li>'+
  '<li><b>Free means insight:</b> audits, scores, templates and tools. Building is paid work from $250.</li></ul>';
}
window.__rsRenderGateVault=renderGateVault;
var vaultRendered=false;
window.__rsEnsureVault=function(){if(!vaultRendered){vaultRendered=true;renderVault();}};
window.__rsRenderVault=function(){saved=read("rs_vault_saved_v1",[]);progress=read("rs_vault_progress_v1",[]);vaultRendered=true;renderVault();renderGateVault();};

/* ---------- events ---------- */
document.addEventListener("click",function(e){
 var save=e.target.closest?e.target.closest("[data-vv-save]"):null;
 if(save){
  var key=save.dataset.vvSave,idx=saved.indexOf(key);
  if(idx>-1)saved.splice(idx,1);else saved.push(key);
  store("rs_vault_saved_v1",saved);
  document.querySelectorAll("[data-vv-save]").forEach(function(b){
   if(b.dataset.vvSave===key){var on=saved.indexOf(key)>-1;b.setAttribute("aria-pressed",on?"true":"false");b.textContent=on?"Saved ✓":"Save for later";}
  });
  if(savedOnly)renderItems();
  return;
 }
 var day=e.target.closest?e.target.closest("[data-vv-day]"):null;
 if(day){
  var i=parseInt(day.dataset.vvDay,10),di=progress.indexOf(i);
  if(di>-1)progress.splice(di,1);else progress.push(i);
  store("rs_vault_progress_v1",progress);
  if(window.__rsRenderVaultPlan)window.__rsRenderVaultPlan();
  return;
 }
 var bundle=e.target.closest?e.target.closest("[data-vv-bundle]"):null;
 if(bundle){
  activeBundle=bundle.dataset.vvBundle;savedOnly=false;shownLimit=36;renderItems();
  var ex=el("vv-explore");if(ex)ex.scrollIntoView({behavior:"smooth",block:"start"});
  return;
 }
 var filter=e.target.closest?e.target.closest("[data-vv-filter]"):null;
 if(filter){
  if(filter.dataset.vvFilter==="saved"){savedOnly=true;}
  else{savedOnly=false;activeBundle=filter.dataset.vvFilter;}
  shownLimit=36;renderItems();
 }
});
var vvSearchTimer=null;
if(el("vvSearch"))el("vvSearch").addEventListener("input",function(){
 shownLimit=36;
 clearTimeout(vvSearchTimer);
 vvSearchTimer=setTimeout(renderItems,140);
});

/* ============================================================
   RECOMMENDED TOOLS — affiliate-ready data array.
   affiliateUrl: leave "" until the program approves Iyanu and
   he supplies his own tracked link. Never paste a link copied
   from someone else, and never store passwords or payout
   details in this file.
   ============================================================ */
var RS_RECOMMENDED_TOOLS=[
 {id:"gohighlevel",name:"GoHighLevel",category:"CRM, funnels & follow-up",officialUrl:"https://www.gohighlevel.com/",affiliateUrl:"",
  fits:"Clinics, local services, coaches and agencies that lose leads between apps.",
  solves:"Pipelines, funnels, calendars, email/SMS follow-up, review requests and reactivation in one CRM.",
  earns:"Income: no lead forgotten. Retention: past customers reactivated systematically, reviews requested at the happy moment.",
  caution:"Powerful but broad — set up only the pipelines you will actually use, and budget for the monthly plan before migrating everything."},
 {id:"systeme-io",name:"Systeme.io",category:"Funnels, email & courses on a budget",officialUrl:"https://systeme.io/",affiliateUrl:"https://systeme.io/?sa=sa0288813887138418876cd01d479b871a99569804",
  fits:"Coaches, creators and small businesses starting lean who need funnels, email and a course in one place.",
  solves:"Sales funnels, email marketing, online courses, memberships and automations without stitching five tools together.",
  earns:"Income: one funnel from lead magnet to paid offer. Retention: email sequences keep past buyers warm between launches.",
  caution:"Simpler than specialist tools — check limits on contacts, funnels and customisation before building your whole business on it."},
 {id:"shopify",name:"Shopify",category:"E-commerce store",officialUrl:"https://www.shopify.com/",affiliateUrl:"",
  fits:"Product businesses that want a reliable store with payments, apps and repeat-order systems.",
  solves:"Storefront, checkout, payments, abandoned-checkout recovery and an app ecosystem for loyalty and subscriptions.",
  earns:"Income: a checkout customers trust. Retention: post-purchase email, loyalty and replenishment reminders drive repeat orders.",
  caution:"Monthly plan plus app costs add up — audit which apps earn their keep, and own your customer list outside the platform too."},
 {id:"n8n",name:"n8n",category:"Workflow automation",officialUrl:"https://n8n.io/",affiliateUrl:"",
  fits:"Businesses with orders, bookings or enquiries scattered across forms, sheets, email and chat.",
  solves:"Connects orders, payments, email, sheets and AI agents into workflows that run themselves — the same engine behind our n8n order-automation proof.",
  earns:"Income: instant follow-up on every order and enquiry. Retention: status updates and check-ins customers actually receive.",
  caution:"Workflows need care: test with real cases, log failures, and keep a human approving anything customer-facing."},
 {id:"webflow",name:"Webflow",category:"Premium websites",officialUrl:"https://webflow.com/",affiliateUrl:"",
  fits:"Brands that want a premium, design-led website with a CMS they can update without code.",
  solves:"Visual design freedom, hosting, CMS collections and clean structure for service and portfolio pages.",
  earns:"Income: pages designed to convert, not decorate. Retention: a brand experience clients remember and return to.",
  caution:"Design freedom can become design debt — agree the page system first, and check plan limits for CMS items and traffic."},
 {id:"hostinger",name:"Hostinger",category:"Hosting & domains",officialUrl:"https://www.hostinger.com/",affiliateUrl:"",
  fits:"Businesses that need affordable hosting and a domain for a WordPress or custom website.",
  solves:"Hosting, domains, email and WordPress tooling in one dashboard at a lean starting price.",
  earns:"Income: a fast site that stays up. Retention: reliable pages and email keep customers confident between purchases.",
  caution:"Introductory prices renew higher — check the renewal price and term before committing, and keep backups outside the host."},
 {id:"kajabi",name:"Kajabi",category:"Courses & memberships",officialUrl:"https://kajabi.com/",affiliateUrl:"",
  fits:"Coaches and experts selling courses, coaching programs or a paid community.",
  solves:"Sales pages, checkout, course modules, community, email and renewal/win-back sequences in one platform.",
  earns:"Income: expertise becomes recurring course income. Retention: students renew inside the community instead of drifting away.",
  caution:"A premium monthly cost — only worth it when course or membership revenue is real or clearly planned. Start lean elsewhere if not."}
];
window.RS_RECOMMENDED_TOOLS=RS_RECOMMENDED_TOOLS;
function renderTools(){
 var grid=el("rtGrid");if(!grid)return;
 var live=RS_RECOMMENDED_TOOLS.filter(function(t){return t.affiliateUrl;}).length;
 if(el("rtStatus"))el("rtStatus").textContent=live?
  "Live today: the Systeme.io affiliate link ("+live+" of "+RS_RECOMMENDED_TOOLS.length+" tools) — marked as an affiliate link. The rest go to official sites and earn nothing.":
  "Right now, no affiliate links are live on this page: every button goes to the tool's official public site, and we earn nothing if you buy. When Iyanu is approved by a program and adds his own tracked link, that button will be marked as an affiliate link — the disclosure above already covers it.";
 grid.innerHTML=RS_RECOMMENDED_TOOLS.map(function(t){
  var isAff=!!t.affiliateUrl;
  var href=isAff?t.affiliateUrl:t.officialUrl;
  var rel=isAff?"sponsored noopener":"noopener";
  var label=isAff?"Start with "+t.name+" — affiliate link ↗":"Visit official site ↗";
  return '<article class="vv-card rt-card" id="rt-'+esc(t.id)+'"><span class="vv-type">'+esc(t.category)+(isAff?" · Affiliate link":"")+'</span>'+
   '<h3>'+esc(t.name)+'</h3>'+
   '<div class="rt-row"><b>Who it fits</b><p>'+esc(t.fits)+'</p></div>'+
   '<div class="rt-row"><b>Problem it solves</b><p>'+esc(t.solves)+'</p></div>'+
   '<div class="rt-row"><b>Income & retention</b><p>'+esc(t.earns)+'</p></div>'+
   '<div class="rt-row"><b>Honest caution</b><p>'+esc(t.caution)+'</p></div>'+
   '<div class="vv-actions"><a class="btn btn-primary btn-sm" href="'+esc(href)+'" target="_blank" rel="'+rel+'">'+esc(label)+'</a>'+
   '<a class="btn btn-ghost btn-sm" href="'+WA+encodeURIComponent("Which tool fits my business? I'm looking at "+t.name+".")+'" target="_blank" rel="noopener">Ask Iyanu which tool fits me</a></div></article>';
 }).join("");
}

/* ---------- new shelves: detail modal, copy, pagination ---------- */
var activeShelf="all",activeIndustry="all",shownLimit=36;
var itemByKey={};items.forEach(function(i){itemByKey[i.key]=i;});
var lastFocus=null;
function detailHtml(it){
 var d=it.detail,h="";
 h+='<span class="vv-type">'+esc(it.type)+' · '+esc(bundleTitle(it.bundle))+(it.industry?' · '+esc(it.industry):"")+'</span>';
 h+='<h3 id="vvModalTitle">'+esc(it.title)+'</h3>';
 if(d.kind==="script"||d.kind==="prompt"){
  h+='<p class="vv-modal-sub">'+(d.kind==="script"?esc(d.channel)+" script":"AI / business prompt")+' — replace every [bracket] with your details, then send or paste.</p>';
  h+='<pre class="vv-copytext">'+esc(d.body)+'</pre>';
  h+='<div class="vv-actions"><button type="button" class="btn btn-primary btn-sm" data-vv-copy>Copy text</button><span class="vv-copied" role="status" aria-live="polite"></span></div>';
 }else if(d.kind==="checklist"){
  h+='<p class="vv-modal-sub">Work top to bottom. Ticks stay on this screen for your session — save the checklist to return to it.</p><div class="vv-checks">';
  d.steps.forEach(function(s,i){
   h+='<label class="vv-check"><input type="checkbox" data-vv-check="'+i+'"><span>'+esc(s)+'</span></label>';
  });
  h+='</div><p class="vv-check-count" role="status" aria-live="polite">0 of '+d.steps.length+' done</p>';
 }else if(d.kind==="playbook"){
  h+='<div class="rt-row"><b>Who it\'s for</b><p>'+esc(d.audience)+'</p></div>';
  h+='<div class="rt-row"><b>The problem</b><p>'+esc(d.problem)+'</p></div>';
  h+='<div class="rt-row"><b>The 3-step play</b><ol class="vv-steps">'+d.steps.map(function(s){return '<li>'+esc(s)+'</li>';}).join("")+'</ol></div>';
  h+='<div class="rt-row"><b>Message angle</b><p>'+esc(d.angle)+'</p></div>';
  h+='<div class="rt-row"><b>Call to action</b><p>'+esc(d.cta)+'</p></div>';
 }else if(d.kind==="worksheet"){
  h+='<p class="vv-modal-sub">Fill in your numbers, then apply the formula. Nothing you type here is sent or stored.</p><div class="vv-fields">';
  d.fields.forEach(function(f){
   h+='<label class="vv-field"><span>'+esc(f)+'</span><input type="text" inputmode="decimal" placeholder="Your number / note"></label>';
  });
  h+='</div><div class="rt-row"><b>Formula</b><p>'+esc(d.formula)+'</p></div>';
  h+='<div class="rt-row"><b>Decision rule</b><p>'+esc(d.decision)+'</p></div>';
 }else if(d.kind==="hook"){
  h+='<p class="vv-modal-sub">'+esc(d.formula)+' formula · topic: '+esc(d.topic)+'</p>';
  h+='<pre class="vv-copytext">'+esc(d.line)+'</pre>';
  h+='<div class="rt-row"><b>Angle</b><p>'+esc(d.angle)+'</p></div>';
  h+='<div class="rt-row"><b>Proof / demo to show</b><p>'+esc(d.proof)+'</p></div>';
  h+='<div class="rt-row"><b>Call to action</b><p>'+esc(d.cta)+'</p></div>';
  h+='<div class="vv-actions"><button type="button" class="btn btn-primary btn-sm" data-vv-copy>Copy hook</button><span class="vv-copied" role="status" aria-live="polite"></span></div>';
 }
 h+='<div class="vv-actions" style="margin-top:16px">'+
    '<button type="button" class="btn btn-ghost btn-sm vv-save" data-vv-save="'+esc(it.key)+'" aria-pressed="'+(saved.indexOf(it.key)>-1?"true":"false")+'">'+(saved.indexOf(it.key)>-1?"Saved ✓":"Save for later")+'</button>'+
    '<a class="btn btn-primary btn-sm" href="#contact" data-nav="contact" data-scroll="audit-builder" data-vv-close-link>Get Your Free Revenue Audit →</a>'+
    '<a class="btn btn-ghost btn-sm" href="'+WA+encodeURIComponent("I opened \""+it.title+"\" in my Value Vault and want help applying it to my business.")+'" target="_blank" rel="noopener">Ask Iyanu to apply this</a></div>';
 return h;
}
function openDetail(key){
 var it=itemByKey[key];if(!it||!it.detail)return;
 var modal=el("vvModal");if(!modal)return;
 lastFocus=document.activeElement;
 el("vvModalBody").innerHTML=detailHtml(it);
 modal.hidden=false;document.body.style.overflow="hidden";
 var close=el("vvModalClose");if(close)close.focus();
}
function closeDetail(){
 var modal=el("vvModal");if(!modal||modal.hidden)return;
 modal.hidden=true;document.body.style.overflow="";
 if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
document.addEventListener("click",function(e){
 var open=e.target.closest?e.target.closest("[data-vv-open]"):null;
 if(open){openDetail(open.dataset.vvOpen);return;}
 if(e.target.id==="vvModal"||(e.target.closest&&e.target.closest("#vvModalClose"))){closeDetail();return;}
 if(e.target.closest&&e.target.closest("[data-vv-close-link]")){closeDetail();return;}
 var copy=e.target.closest?e.target.closest("[data-vv-copy]"):null;
 if(copy){
  var pre=el("vvModalBody").querySelector(".vv-copytext"),note=copy.parentNode.querySelector(".vv-copied");
  var done=function(){if(note)note.textContent="Copied ✓ — now replace the [brackets].";};
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(pre.textContent).then(done,function(){fallbackCopy(pre,done);});
  }else fallbackCopy(pre,done);
  return;
 }
 var more=e.target.closest?e.target.closest("#vvMore"):null;
 if(more){shownLimit+=36;renderItems();return;}
});
function fallbackCopy(pre,done){
 var ta=document.createElement("textarea");ta.value=pre.textContent;
 ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
 ta.select();try{document.execCommand("copy");done();}catch(err){}
 document.body.removeChild(ta);
}
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeDetail();});
document.addEventListener("change",function(e){
 if(e.target.matches&&e.target.matches("[data-vv-check]")){
  var boxes=document.querySelectorAll("[data-vv-check]"),done=0;
  boxes.forEach(function(b){if(b.checked)done++;});
  var label=document.querySelector(".vv-check-count");
  if(label)label.textContent=done+" of "+boxes.length+" done"+(done===boxes.length?" — checklist complete. Save it and pick the next leak.":"");
 }
 if(e.target.id==="vvShelf"){activeShelf=e.target.value;shownLimit=36;renderItems();}
 if(e.target.id==="vvIndustry"){activeIndustry=e.target.value;shownLimit=36;renderItems();}
});

/* ---------- search index additions ---------- */
if(window.SEARCH_INDEX){
 SEARCH_INDEX.push({group:"Video Library",title:"AI DEMO — Iyanu & Jett — \u201990s Warehouse Rave DJ Set",desc:"AI entertainment concept built from Iyanu\u2019s own picture — not a real event, client or result. Character-led AI video for personal brands, artists, venues and events.",nav:"videos",scroll:"demo-ai-warehouse-rave",keys:"warehouse rave dj set iyanu jett ai entertainment concept music event venue artist personal brand video"});
 SEARCH_INDEX.push({group:"Founder",title:"Meet Iyanu David — Founder message",desc:"Real recorded founder welcome video from Iyanu David — not AI, not a demo. Income generation, customer retention and your free Revenue Audit.",nav:"about",scroll:"founder-message",keys:"meet iyanu david founder message video welcome real founder about iyanuoluwa"});
 SEARCH_INDEX.push({group:"Pages",title:"Value Vault — open to everyone, no sign-up",desc:TOTAL.toLocaleString("en-US")+" value items: insights, demos, services, proof, templates and tools matched to your challenge",nav:"value-vault",keys:"value vault open dashboard welcome start here bundles saved first win 7 day plan no sign up"});
 SEARCH_INDEX.push({group:"Pages",title:"Recommended Tools — honest tool guide",desc:"GoHighLevel, Systeme.io, Shopify, n8n, Webflow, Hostinger, Kajabi — who each fits, caution, affiliate disclosure",nav:"recommended-tools",keys:"recommended tools affiliate gohighlevel systeme shopify n8n webflow hostinger kajabi disclosure commission"});
 RS_RECOMMENDED_TOOLS.forEach(function(t){
  SEARCH_INDEX.push({group:"Integrations",title:t.name+" — recommended tool guide",desc:t.category+" · "+t.fits,nav:"recommended-tools",scroll:"rt-"+t.id,keys:(t.name+" recommended tool affiliate "+t.category+" "+t.fits).toLowerCase()});
 });
}

if(location.hash.indexOf("#value-vault")===0)window.__rsEnsureVault();
renderGateVault();
renderTools();
})();

;

/* Luxembourg Clinic Lead Engine — open demo sandbox.
   Masked placeholders only: full email/phone values and street addresses
   are deliberately absent from this file. Download/request use the same
   private form pipe as every other form (window.sendLead). */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
function esc(v){return String(v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var CLINICS=[
 {clinic_name:"Allami Dental Clinic",specialty:"General & Aesthetic Dentistry",group:"Dental",contact_person:"Dr. Allami",email:"do••••@allami.lu",phone:"+352 •• •• •• 18",address:"Luxembourg (Gare Quartier)",website:"allami.lu",outreach_angle:"Multilingual Gare Quartier practice focused on aesthetic & holistic dentistry"},
 {clinic_name:"Turcarelli Clinic",specialty:"Dermatology & Allergology",group:"Dermatology",contact_person:"Dr. Turcarelli",email:"se••••@turcarelliclinic.lu",phone:"+352 •• •• •• 64",address:"Luxembourg (Avenue de la Liberté)",website:"turcarelliclinic.lu",outreach_angle:"High-volume dermatology clinic with active online booking workflow"},
 {clinic_name:"Skin Clinic Sandweiler",specialty:"Medical Dermatology",group:"Dermatology",contact_person:"Dr. Kenneweg / Practice Team",email:"ma••@whkv-derm.lu",phone:"+352 •• •• •• 31",address:"Sandweiler",website:"whkv-derm.lu",outreach_angle:"4-doctor dermatology practice managing structured daily appointment blocks"},
 {clinic_name:"Bouche Dental Group",specialty:"Dental Clinic",group:"Dental",contact_person:"Practice Manager",email:"in••@bouchedentalgroup.lu",phone:"+352 •• •• •• 47",address:"Strassen",website:"bouchedentalgroup.lu",outreach_angle:"Multi-chair dental group in Strassen commuter hub"},
 {clinic_name:"Royal Dental Clinic",specialty:"Dental Clinic",group:"Dental",contact_person:"Front Desk / Admin",email:"in••@royaldentalclinic.lu",phone:"+352 •• •• •• 09",address:"Luxembourg (Boulevard Royal)",website:"royaldentalclinic.lu",outreach_angle:"Central Boulevard Royal clinic catering to corporate and expat patients"},
 {clinic_name:"Centre Médical International (CMI)",specialty:"Multi-Specialty Medical Centre",group:"Multi-Specialty",contact_person:"Admin Team",email:"ad•••@cmilux.lu",phone:"+352 •• •• •• 73",address:"Luxembourg",website:"cmilux.lu",outreach_angle:"International medical centre with rotating doctor schedules"},
 {clinic_name:"LuxPhysio",specialty:"Physiotherapy",group:"Physiotherapy",contact_person:"Practice Team",email:"pr••••••@luxphysio.lu",phone:"+352 •• •• •• 26",address:"Bivange",website:"luxphysio.lu",outreach_angle:"High-frequency rehab clinic open 08:00–19:00 Mon–Thu"},
 {clinic_name:"Cabinet de Kinésithérapie Willy Lin",specialty:"Physiotherapy & Acupuncture",group:"Physiotherapy",contact_person:"Willy Lin",email:"co•••••@kinewilly.lu",phone:"+352 •• •• •• 58",address:"Ettelbruck",website:"kinewilly.lu",outreach_angle:"7-practitioner clinic in northern Luxembourg needing multi-calendar coordination"}
];
var KEYS=["clinic_name","specialty","contact_person","email","phone","address","website","outreach_angle"];
var activeFilter="All", activeView="table", mode="download", lastFocus=null;
function filtered(){
 var q=($("leSearch").value||"").trim().toLowerCase();
 return CLINICS.filter(function(c){
  if(activeFilter!=="All"&&c.group!==activeFilter)return false;
  if(!q)return true;
  return (c.clinic_name+" "+c.address+" "+c.specialty+" "+c.group).toLowerCase().indexOf(q)>-1;
 });
}
function csvCell(v){return '"'+String(v).replace(/"/g,'""')+'"';}
function toCsv(rows){
 return [KEYS.join(",")].concat(rows.map(function(c){
  return KEYS.map(function(k){return csvCell(c[k]);}).join(",");
 })).join("\n")+"\n";
}
function render(){
 var rows=filtered();
 $("leTableBody").innerHTML=rows.map(function(c){
  return "<tr>"+
   '<td data-label="clinic_name"><b>'+esc(c.clinic_name)+"</b></td>"+
   '<td data-label="specialty">'+esc(c.specialty)+"</td>"+
   '<td data-label="contact_person">'+esc(c.contact_person)+"</td>"+
   '<td data-label="email"><span class="le-masked">'+esc(c.email)+"</span></td>"+
   '<td data-label="phone"><span class="le-masked">'+esc(c.phone)+"</span></td>"+
   '<td data-label="address">'+esc(c.address)+"</td>"+
   '<td data-label="website"><a href="https://'+esc(c.website)+'" target="_blank" rel="noopener">'+esc(c.website)+"</a></td>"+
   '<td data-label="outreach_angle">'+esc(c.outreach_angle)+"</td></tr>";
 }).join("");
 $("leCsv").textContent=toCsv(rows);
 $("leTableWrap").hidden=activeView!=="table"||!rows.length;
 $("leCsv").hidden=activeView!=="csv"||!rows.length;
 $("leEmpty").hidden=rows.length>0;
 $("leCount").textContent=rows.length===CLINICS.length
  ?"Showing all 8 sample clinics — contacts masked, city/district only."
  :"Showing "+rows.length+" of 8 sample clinics — contacts masked, city/district only.";
 $("leViewTable").setAttribute("aria-pressed",activeView==="table"?"true":"false");
 $("leViewCsv").setAttribute("aria-pressed",activeView==="csv"?"true":"false");
}
document.querySelectorAll("[data-le-filter]").forEach(function(btn){
 btn.addEventListener("click",function(){
  activeFilter=btn.getAttribute("data-le-filter");
  document.querySelectorAll("[data-le-filter]").forEach(function(b){
   b.setAttribute("aria-pressed",b===btn?"true":"false");
  });
  render();
 });
});
$("leSearch").addEventListener("input",render);
$("leViewTable").addEventListener("click",function(){activeView="table";render();});
$("leViewCsv").addEventListener("click",function(){activeView="csv";render();});
function downloadCsv(){
 var rows=filtered();
 var blob=new Blob([toCsv(rows)],{type:"text/csv;charset=utf-8"});
 var a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="luxembourg-clinic-lead-engine-masked-sample.csv";
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
}
function openModal(nextMode){
 mode=nextMode;
 var rows=filtered();
 if(mode==="download"&&!rows.length){
  $("leCount").textContent="No sample clinics in the current view to download — clear the search or pick “All”, then try Download CSV again.";
  $("leSearch").focus();
  return;
 }
 lastFocus=document.activeElement;
 $("leFormWrap").hidden=false;$("leThanks").hidden=true;$("leFallback").hidden=true;
 $("leError").textContent="";
 if(mode==="download"){
  $("leModalTitle").textContent="Download the masked sample CSV";
  $("leModalSub").textContent="Browsing stays free. Tell Iyanu who this sample is for — your details go privately to Iyanu, tagged “Luxembourg Lead Engine download”, and the masked sample CSV ("+rows.length+" clinic"+(rows.length===1?"":"s")+" in your current view) downloads straight after. No spam, no account, no password.";
  $("leSubmit").textContent="Send & download the masked sample";
 }else{
  $("leModalTitle").textContent="Request a custom lead batch";
  $("leModalSub").textContent="Tell Iyanu who the batch is for — your details go privately to Iyanu, tagged “Luxembourg Lead Engine request”. He personally prepares and reviews a consent-first batch for your market; nothing is dumped automatically and no third-party contacts are handed over unreviewed. No spam, no account, no password.";
  $("leSubmit").textContent="Send my custom batch request";
 }
 $("leModal").hidden=false;
 document.body.classList.add("gate-open");
 setTimeout(function(){$("leName").focus();},60);
}
function closeModal(){
 $("leModal").hidden=true;
 document.body.classList.remove("gate-open");
 if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
$("leDownloadBtn").addEventListener("click",function(){openModal("download");});
$("leRequestBtn").addEventListener("click",function(){openModal("request");});
$("leModalClose").addEventListener("click",closeModal);
$("leThanksClose").addEventListener("click",closeModal);
$("leModal").addEventListener("click",function(e){if(e.target===$("leModal"))closeModal();});
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&!$("leModal").hidden)closeModal();
});
function validEmail(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v||"");}
$("leForm").addEventListener("submit",function(e){
 e.preventDefault();
 var name=$("leName").value.trim(),email=$("leEmail").value.trim(),company=$("leCompany").value.trim();
 var checks=[["leName",!!name],["leEmail",validEmail(email)],["leCompany",!!company]];
 var firstBad=null;
 checks.forEach(function(pair){
  $(pair[0]).setAttribute("aria-invalid",pair[1]?"false":"true");
  if(!pair[1]&&!firstBad)firstBad=pair[0];
 });
 if(firstBad){
  $("leError").textContent="Please add your name, a valid work email, and your clinic/company name.";
  $(firstBad).focus();
  return;
 }
 $("leError").textContent="";
 var isDownload=mode==="download";
 var lead={
  source:isDownload?"Luxembourg Lead Engine download":"Luxembourg Lead Engine request",
  name:name,email:email,phone:"",biz:company,site:"",
  industry:isDownload?"Luxembourg Lead Engine download — masked sample CSV":"Luxembourg Lead Engine request — custom lead batch",
  challenge:"Not enough leads / enquiries",revenue:"Prefer not to say",
  help:["Lead Generation & Conversion"]
 };
 if(typeof window.markEntered==="function")window.markEntered(lead);
 var first=name.split(/\s+/)[0];
 $("leThanksTitle").textContent="You're in safe hands, "+first+".";
 $("leThanksText").textContent=isDownload
  ?"Thank you for trusting us with "+company+". Your masked sample CSV is downloading now — contacts stay masked and only city/district is shown, exactly as in the demo. Your details stay private, no spam, and Iyanu personally reviews every submission. Want a batch built for your own market, consent-first? Message him on WhatsApp or use Request Custom Lead Batch."
  :"Thank you for trusting us with "+company+". Your request is with Iyanu — he will personally prepare and review a custom, consent-first lead batch for your market and reply with one clear next step. No automatic contact dump, no spam, and your details stay private.";
 $("leFormWrap").hidden=true;$("leThanks").hidden=false;
 if(isDownload)downloadCsv();
 if(typeof window.sendLead==="function"){
  window.sendLead(lead,$("leSaveMsg"),$("leFallback"),$("leFallbackWa"),$("leFallbackMail"));
 }else{
  $("leSaveMsg").textContent="One tap on WhatsApp below sends your details straight to Iyanu.";
  $("leFallback").hidden=false;
 }
 $("leThanksClose").focus();
});
if(window.SEARCH_INDEX){
 window.SEARCH_INDEX.push({group:"Pages",title:"Luxembourg Clinic Lead Engine — open demo",desc:"8 sample clinics, specialty filters, city search, Table/CSV toggle, masked contacts, consent-based outreach",nav:"home",scroll:"lead-engine",keys:"luxembourg clinic lead engine dental dermatology physiotherapy leads csv masked demo"});

 SEARCH_INDEX.push({group:"Industry Solutions",title:"Construction, Earthworks & Mining — Digital Growth Solutions",desc:"Capability pages, project presentation, quote inquiries, estimate follow-up and contractor communication. Concept demonstration, not a client.",nav:"home",scroll:"construction-earthworks-mining",keys:"construction earthworks mining excavation civil contract mining underground utilities concrete materials infrastructure renewables capability project quote bid estimate follow-up contractor developer"});
 SEARCH_INDEX.push({group:"Industry Solutions",title:"Ministries & Nonprofits — Digital Growth Solutions",desc:"Resource organisation, event landing pages, subscriber welcome, segmentation, reminders and supporter engagement. Concept demonstration, not a client.",nav:"home",scroll:"ministries-nonprofits",keys:"ministry ministries nonprofit non-profit church broadcast tv podcast devotional books resources teaching conference events membership partner supporter subscriber"});
 SEARCH_INDEX.push({group:"Pages",title:"Turn Your Website Into a Better Business Growth System",desc:"Website development, email marketing and business automation to attract leads, capture inquiries, follow up and build customer relationships.",nav:"home",scroll:"growth-system",keys:"discuss your project explore our services website development redesign landing page maintenance email marketing business automation lead generation lead capture customer engagement digital revenue systems"});
 SEARCH_INDEX.push({group:"Pages",title:"Four-Category Service Catalog",desc:"Website Development & Optimization, Email Marketing, Business Automation and Digital Lead & Revenue Systems mapped into the existing 17 services.",nav:"home",scroll:"service-catalog",keys:"service catalog website development optimization redesign landing pages maintenance email marketing automation digital lead revenue systems explore email marketing discuss business automation"});
 SEARCH_INDEX.push({group:"Pages",title:"How Our Digital Revenue System Works",desc:"Attract, Capture, Follow Up and Build Relationships as one connected customer journey.",nav:"home",scroll:"how-revenue-system-works",keys:"attract capture follow up build relationships four step system customer journey lead capture customer engagement"});
 SEARCH_INDEX.push({group:"Pages",title:"Our Approach",desc:"Understand, Audit, Plan, Build, Test, Improve and Support — a clear process with honest scope.",nav:"home",scroll:"our-approach",keys:"our approach process understand audit plan build test improve support discuss your project get in touch"});
SEARCH_INDEX.push({group:"Pages",title:"Curated proof for your business",desc:"Six honest starting points: real work plus labelled clinic, salon, HVAC and home-services demos.",nav:"home",scroll:"curated-proof",keys:"curated proof start by business real work demo concept apoclu northgate velvet blade coolcomfort northstar peakflow"});
SEARCH_INDEX.push({group:"Pages",title:"Clinics & physio conversion path",desc:"Missed-call text-back, booking, reminders and patient reactivation for clinics.",nav:"home",scroll:"industry-clinics",keys:"clinics physio physiotherapy rehab booking reminders missed call text back reactivation industry landing"}),
SEARCH_INDEX.push({group:"Pages",title:"Salon & barber conversion path",desc:"Online booking, rebooking and lapsed-client return for salons and barbers.",nav:"home",scroll:"industry-salon-barber",keys:"salon barber beauty booking rebooking deposits retail industry landing"}),
SEARCH_INDEX.push({group:"Pages",title:"Trades & HVAC conversion path",desc:"Quote flow, estimate follow-up and maintenance retention for trades and HVAC.",nav:"home",scroll:"industry-trades-hvac",keys:"trades hvac heating cooling plumbing quote estimate follow up maintenance industry landing"}),
SEARCH_INDEX.push({group:"Pages",title:"Professional & local services conversion path",desc:"Enquiry intake, follow-up, reviews and past-client reactivation for local professionals.",nav:"home",scroll:"industry-professional-local",keys:"professional local services law accounting intake follow up reviews referrals industry landing"}),
SEARCH_INDEX.push({group:"Pages",title:"Offers and Starter scope",desc:"What the Free Revenue Audit covers, Starter projects from $250, total cost, running costs and what happens next.",nav:"pricing",scroll:"offers-clarity",keys:"offers pricing clarity free audit scope starter 250 total cost running costs what happens next guarantee faq"});

}
render();
})();

;

/* Repeated images are inlined once in the single-file export; copies share the first copy's source. */
(function(){var map={};document.querySelectorAll('img[data-dup-key]').forEach(function(im){map[im.getAttribute('data-dup-key')]=im.getAttribute('src');});document.querySelectorAll('img[data-dup-src]').forEach(function(im){var s=map[im.getAttribute('data-dup-src')];if(s)im.src=s;});var root=document.documentElement.style;if(map['iyanu-lifestyle-studio'])root.setProperty('--bg-studio','url("'+map['iyanu-lifestyle-studio']+'")');if(map['iyanu-portrait'])root.setProperty('--bg-portrait','url("'+map['iyanu-portrait']+'")');})();

;

/* Batch 6: purchase-based next piece on standalone service pages, and
   Revenue Calculator selections organised into the lead interest block. */
(function(){
"use strict";
var NEXT={
 "maintenance":["website maintenance","Email Marketing","Your site stays fast, secure and selling; welcome and win-back emails bring past buyers back without new ad spend (income) and keep you first in mind between purchases (retention).","services","service-email"],
 "seo-geo":["SEO & visibility","Lead Generation & Conversion","More people can find you; the next leak is usually the enquiry path itself — quote and booking forms tied to each service turn found visitors into enquiries (income) you can follow up (retention).","services","service-lead"],
 "analytics":["analytics & tracking","Business Automation","You can see what earns; automation acts on it — instant replies, reminders and routing recover sales (income) and stop customers being forgotten (retention).","services","service-auto"],
 "email-marketing":["email marketing","Lead Magnets","Your sequences bring people back; a lead magnet grows the list they work on, so more new enquiries arrive (income) and more past customers stay reachable (retention).","services","service-magnets"],
 "chatbots":["a chatbot","Business Automation","Your assistant captures leads around the clock; automation follows every captured enquiry up until it books (income) and reminds customers back (retention).","services","service-auto"],
 "lead-generation":["lead generation","Email Marketing","You capture named leads; follow-up sequences convert the undecided (income) and reactivate past buyers before they drift (retention).","services","service-email"],
 "digital-products":["a digital product or the Toolkit","Done-for-you Free Revenue Audit","You've seen the method; a free audit maps it onto your business specifically — where income leaks and where past customers drift — and implementation is quoted in writing. Free insight only; builds from $250.","contact","audit-builder"],
 "reactivation-toolkit":["the Reactivation Toolkit","Done-for-you Free Revenue Audit","You've seen the method; a free audit maps it onto your business specifically — where income leaks and where past customers drift — and implementation is quoted in writing. Free insight only; builds from $250.","contact","audit-builder"],
 "web-design-process":["a website","Website Maintenance & Support","Care keeps your site fast, secure and selling (income protected), and email follow-up turns its one-time buyers into returning customers (retention).","services","service-maint"],
 "social-media":["a social media system","Lead Magnets","Followers are rented reach; a lead magnet turns them into an owned email list you can sell to (income) and bring back (retention) without an algorithm's permission.","services","service-magnets"]
};
Object.keys(NEXT).forEach(function(page){
 var el=document.querySelector('[data-page="'+page+'"]');
 if(!el||el.querySelector("[data-batch6-next]"))return;
 var nx=NEXT[page];
 var sec=document.createElement("section");
 sec.className="next-piece-sec";sec.setAttribute("data-batch6-next","1");
 sec.setAttribute("aria-label","Natural next piece after "+nx[0]);
 sec.innerHTML='<div class="wrap"><div class="next-piece"><span class="np-label">Already bought '+nx[0]+'?</span>'+
  'The natural next piece is <b>'+nx[1]+'</b>. '+nx[2]+
  ' Scoped and priced in writing before anything starts; members save 30% on paid work.'+
  '<span class="np-links"><a href="#'+nx[3]+'" data-nav="'+nx[3]+'" data-scroll="'+nx[4]+'">See '+nx[1]+' →</a>'+
  '<a href="#contact" data-nav="contact" data-scroll="audit-builder">Or map it in your free audit →</a></span></div></div>';
 el.appendChild(sec);
});
/* Calculator: capture only when the visitor actually changes a number,
   never the defaults — organised into interest + audit prefill. */
function captureCalc(prefix,label){
 var ids=[prefix+"Past",prefix+"Aov",prefix+"Rate",prefix+"Freq"];
 if(!document.getElementById(ids[0]))return;
 ids.forEach(function(id){
  var n=document.getElementById(id);if(!n)return;
  n.addEventListener("change",function(){
   if(!window.rsSetInterest)return;
   var v=function(i){var e=document.getElementById(ids[i]);return e?e.value:"";};
   var interest=label+": "+v(0)+" past customers, $"+v(1)+" average order, "+
    v(2)+"% recovery, "+v(3)+" purchases/year";
   window.rsSetInterest(interest,"I used the "+label+" ("+interest+"). Please include this in my free revenue audit.");
  });
 });
}
captureCalc("calc","Revenue Calculator");
captureCalc("pcCalc","Path Chooser Revenue Calculator");
})();

;

(function(){
 function $(id){return document.getElementById(id);}
 var orders=$("lbOrders"),aov=$("lbAov"),rate=$("lbRate"),fees=$("lbFees");
 if(!orders||!aov||!rate||!fees)return;
 function clamp(v,lo,hi){v=parseFloat(v);if(!isFinite(v))v=0;return Math.min(hi,Math.max(lo,v));}
 function fmt(n){return "$"+Math.round(n).toLocaleString("en-US");}
 function calc(){
  var o=clamp(orders.value,0,100000),a=clamp(aov.value,0,100000),
      r=clamp(rate.value,0,40),f=clamp(fees.value,0,1000);
  var monthlyOrders=o*52/12;
  var avoided=monthlyOrders*a*r/100, own=monthlyOrders*f, diff=avoided-own;
  $("lbRateLabel").textContent=Math.round(r)+"%";
  $("lbBig").textContent=fmt(diff*12);
  $("lbAvoided").textContent=fmt(avoided);
  $("lbOwn").textContent=fmt(own);
  $("lbMonth").textContent=fmt(diff);
  $("lbSentence").textContent="If "+Math.round(o).toLocaleString("en-US")+" orders a week at "+fmt(a)+" came direct instead of paying "+Math.round(r)+"% commission\u2026";
  var cta=$("lbEstAudit");
  if(cta)cta.dataset.auditMsg="I used the Launch Box estimator (example only, not a forecast): "+Math.round(o)+" orders/week, "+fmt(a)+" average order, "+Math.round(r)+"% commission avoided, "+fmt(f)+" own fees per order — illustrative difference "+fmt(diff)+"/month. Please run the real numbers for my business in my free revenue audit.";
 }
 [orders,aov,rate,fees].forEach(function(el){
  el.addEventListener("input",calc);
  el.addEventListener("change",function(){
   if(!window.rsSetInterest)return;
   var interest="Launch Box estimator: "+orders.value+" orders/week, $"+aov.value+" average order, "+rate.value+"% commission avoided, $"+fees.value+" own fees/order (illustrative only)";
   window.rsSetInterest(interest,"I used the "+interest+". Please include this in my free revenue audit.");
  });
 });
 calc();
})();

;

(function(){
"use strict";
var CAP={"fix-and-flourish":"DEMO — invented home-services company","stridewell-physiotherapy":"DEMO — invented physiotherapy clinic","coolcomfort-hvac":"DEMO — invented HVAC company","velvet-blade":"DEMO — invented salon & barber",savills:"CONCEPT — not affiliated with Savills",torque:"DEMO — invented dealership",northgate:"DEMO — invented clinic","bigfarmer-usa":"Portfolio demo — not a live store","bigfarmer-intl":"Portfolio demo — not a live store",pawkin:"Portfolio demo",commonthread:"Concept website",northstar:"Concept website",apoclu:"Real client work",peakflow:"Live SaaS landing page",monokai:"Premium product landing page",nexproto:"Agency website","fung-rui":"Inspection & sourcing website",agenticflow:"AI agents website",souverain:"Luxury packaging concept","meeting-api":"Design exploration",n8n:"Automation workflow",toolkit:"Digital product","remote-workflow":"Operations assessment","revenue-system":"Labelled demo imagery",founder:"Founder — Iyanu David","crypto-scratchers":"Labelled category imagery — Web3 prize platform","editorial-cartoons":"Inspiration reference — not my work","dashform":"Labelled category imagery — AI SaaS MVP","medx":"Labelled category imagery — clinic platform","carkit":"Labelled category imagery — automotive app","marija":"Labelled category imagery — photography portfolio","ghl-clinic":"SERVICE DEMO — labelled, not a client result","ai-video-showcase":"Labelled DEMO videos — fictional brands",photography:"Labelled category imagery — photography & creative",clinic:"Labelled category imagery — clinic",automotive:"Labelled category imagery — automotive",events:"Labelled category imagery — events & PR"};
function cap(k){return CAP[k]||"Labelled category imagery";}
var RULES=[
[/editorial cartoons|cartoon|puzzles|crossword/i,"editorial-cartoons"],[/dashform/i,"dashform"],[/medx/i,"medx"],[/carkit|app retention/i,"carkit"],[/marija/i,"marija"],[/gohighlevel missed|missed-call text-back|ghl clinic/i,"ghl-clinic"],[/ai video|demo showcase|video ads|faceless video|daily content/i,"ai-video-showcase"],[/visual travel|destination browsing/i,"photography"],[/agenticflow|ai agents/i,"agenticflow"],[/meeting api/i,"meeting-api"],[/crypto scratchers|scratch-card/i,"crypto-scratchers"],[/fix & flourish|fix-and-flourish/i,"fix-and-flourish"],[/stridewell/i,"stridewell-physiotherapy"],
[/coolcomfort|hvac|heating|cooling|furnace/i,"coolcomfort-hvac"],[/velvet|blade/i,"velvet-blade"],[/savills|estate agency/i,"savills"],[/torque|dump trailer|dealership/i,"torque"],[/northgate|private clinic/i,"northgate"],
[/big farmer usa|farm-to-market/i,"bigfarmer-usa"],[/big farmer international/i,"bigfarmer-intl"],[/paw & kin|paw and kin/i,"pawkin"],
[/commonthread/i,"commonthread"],[/northstar/i,"northstar"],[/apoclu/i,"apoclu"],[/peakflow/i,"peakflow"],[/monokai|camera/i,"monokai"],
[/nexproto/i,"nexproto"],[/fung|inspection|sourcing/i,"fung-rui"],[/agenticflow|ai agents/i,"agenticflow"],[/souverain|luxury packaging/i,"souverain"],
[/meeting api/i,"meeting-api"],[/n8n|order.*automation/i,"n8n"],[/reactivation toolkit|toolkit/i,"toolkit"],[/remote workflow/i,"remote-workflow"],
[/dental|hygiene/i,"dental"],[/barber/i,"barber"],[/salon|glowchair/i,"salon"],[/restaurant|qr menu|saffron/i,"restaurant"],
[/clinic|patient|physio|healthcare|medical/i,"clinic"],[/photograph|gallery/i,"photography"],[/events|venues|wedding/i,"events"],
[/hospitality|hotel|direct-booking/i,"hospitality"],[/real estate|property|realtor/i,"realestate"],[/home services|trades|plumbing|hvac|roofing|maintenance plan/i,"homeservices"],
[/automotive|auto |vehicle|car repair/i,"automotive"],[/logistics|franchise|multi-location/i,"logistics"],[/education|enrolment|tutor|school/i,"education"],
[/nonprofit|donor/i,"nonprofit"],[/e-?commerce|cart|checkout|online store|shopify/i,"ecommerce"],[/retail|produce|marketplace/i,"retail"],
[/coach|fitness|gym|trial-to-member/i,"coach"],[/membership|community|loyalty|vip/i,"membership"],[/course|kajabi/i,"course"],
[/hire-engineers|engineers app/i,"engineers"],[/pet|dog|grooming/i,"pets"],[/perfume|fragrance|unboxing/i,"perfume"],[/product|serum|headphones/i,"product"],
[/video|ugc|youtube|commercial ad/i,"video"],[/social|content calendar|tiktok/i,"social"],[/chatbot|ai assistant|ai support|ai co-worker/i,"chatbot"],
[/gohighlevel|ghl|crm|lead scoring|pipeline/i,"crm"],[/analytics|dashboard|attribution|tracking/i,"analytics"],[/seo|geo|google business|visibility/i,"seo"],
[/email|win-back|welcome sequence|reactivation|follow-up|reminder|missed-call|quote follow|birthday|anniversary|reorder|referral|gift card|failed-payment|cancellation|waitlist|off-peak|first visit/i,"email"],
[/automation|workflow|assistant desk|onboarding/i,"automation"],[/lead magnet|scorecard|quiz|calculator|audit|roadmap|consult/i,"leadmagnet"],
[/digital product/i,"digitalproduct"],[/maintenance|care report|website care/i,"maintenance"],[/consultation|consult/i,"consultation"],
[/saas|software|app retention|activation|churn/i,"saas"],[/professional services|intake|law|accounting/i,"professional"],
[/launch box/i,"revenue-system"],[/blog|article|insight|revenue intelligence/i,"founder"],[/website|sales page|booking|conversion|landing/i,"website"],
[/service/i,"generic"]];
function keyFor(text){for(var i=0;i<RULES.length;i++){var r=RULES[i];if(r&&r[0]&&typeof r[0].test==="function"&&r[0].test(text))return r[1];}return "generic";}
function titleOf(el){var h=el.querySelector("h2,h3,h4");return h?h.textContent.trim():(el.textContent||"").trim().slice(0,90);}
function addThumb(el,force){
 if(!el||el.dataset.rsThumb)return;
 if(!force&&el.querySelector(":scope > .rs-thumb, :scope > figure img, :scope > img")){el.dataset.rsThumb="existing";return;}
 var text=(el.id||"")+" "+titleOf(el)+" "+(el.textContent||"").slice(0,500);
 var k=keyFor(text),fig=document.createElement("figure");fig.className="rs-thumb";
 var img=document.createElement("img");img.src="assets/thumbs/"+k+".webp";img.alt=titleOf(el)+" — thumbnail ("+cap(k)+")";
 img.width=640;img.height=400;img.loading="lazy";img.decoding="async";
 var fc=document.createElement("figcaption");fc.textContent=cap(k);
 fig.appendChild(img);fig.appendChild(fc);el.insertBefore(fig,el.firstChild);el.dataset.rsThumb=k;
}
function fixDupSrc(root){
 (root.querySelectorAll?root.querySelectorAll("img[data-dup-src]"):[]).forEach(function(img){
  if(img.getAttribute("src"))return;var k=img.getAttribute("data-dup-src");
  var srcEl=document.querySelector('[data-dup-key="'+k+'"],[data-asset-key="'+k+'"]');
  var v=srcEl&&(srcEl.getAttribute("src")||srcEl.getAttribute("poster"));
  if(v)img.src=v;else img.src="assets/thumbs/"+keyFor(k+" "+(img.alt||""))+".webp";
 });
}
function scan(){
 fixDupSrc(document);
 document.querySelectorAll(".repo,.demo-card,.demo-mini,.case-card,.svc-card,.service-proof-card,.vv-card,.pc-match").forEach(function(el){addThumb(el);});
 document.querySelectorAll(".post").forEach(function(el){addThumb(el);});
 document.querySelectorAll(".b9-card,.way,.path-step").forEach(function(el){if(!el.querySelector("img"))addThumb(el);});
 document.querySelectorAll("article.proj").forEach(function(el){if(!el.querySelector("img,video"))addThumb(el,true);});
 document.querySelectorAll(".full-article").forEach(function(el){if(!el.querySelector("figure img,img"))addThumb(el,true);});
 /* home work tiles: add the four newest flagships if absent */
 var grid=document.querySelector(".work-tiles,.work-grid,#workTiles");
 if(grid&&!grid.dataset.rsFlagships){grid.dataset.rsFlagships="1";
  [["stridewell-physiotherapy","StrideWell Physiotherapy","DEMO physio clinic — condition finder, booking, retention","stridewell-physiotherapy-demo"],["fix-and-flourish","Fix & Flourish Home Services","DEMO trades website — quote flow, follow-up, maintenance","fix-and-flourish-home-services-demo"],["velvet-blade","Velvet & Blade Salon & Barber","DEMO salon & barber — booking, deposits, rebooking","velvet-blade-salon-barber-demo"],
   ["savills","Savills UK Concept","CONCEPT · $1,499 exact · not affiliated","savills-concept-demo"],
   ["torque","Torque & Haul Motors","DEMO dealership — search, compare, reserve","torque-haul-motors-demo"],
   ["northgate","Northgate Private Clinic","DEMO clinic — booking, care plans, reminders","northgate-private-clinic-demo","Northgate Private Clinic DEMO website first page — invented clinic, labelled demo"]].forEach(function(t){
   var a=document.createElement("a");a.className="work-tile";a.href="#work";a.setAttribute("data-nav","work");a.setAttribute("data-scroll",t[3]);
   a.innerHTML='<figure class="rs-thumb"><img src="assets/thumbs/'+t[0]+'.webp" alt="'+(t[4]||t[1]+' — thumbnail')+'" width="640" height="400" loading="lazy" decoding="async"><figcaption>'+cap(t[0])+'</figcaption></figure><span class="wt-in"><b>'+t[1]+'</b><small>'+t[2]+'</small></span>';
   grid.insertBefore(a,grid.firstChild);});}
}
var queued=false;
function queue(){if(queued)return;queued=true;setTimeout(function(){queued=false;scan();},60);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);else{try{scan();}catch(e){if(window.console)console.warn("rs thumbs scan",e);}}
if("MutationObserver" in window)new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});
window.__rsThumbsScan=scan;
})();

;

(function(){"use strict";
function landAudit(){var t=document.getElementById("audit-builder");if(!t)return;
 t.setAttribute("tabindex","-1");
 setTimeout(function(){t.scrollIntoView({behavior:"auto",block:"start"});t.focus({preventScroll:true});},180);}
if(location.hash==="#contact/audit-builder"||location.hash==="#audit-builder"){
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",landAudit);else landAudit();}
window.__rsLandAudit=landAudit;
})();

/* ---------- Magnetic Review + Remi loaders (Batch 38) ----------
   Trigger-only code; modal/guide assets lazy-load when eligible.
   Batch 38 fix: the page always contains hidden dialog markup, so
   dialog exclusion must test visibility, not mere DOM presence. */
(function(){"use strict";
var script=document.currentScript;
var assetBase="assets/";
try{
 if(script&&script.src){
  var scriptUrl=new URL(script.src,location.href);
  assetBase=scriptUrl.href.replace(/assets\/[^/]+$/,"assets/");
 }
}catch(e){}
function pageName(){
 return (location.hash.replace("#","").split("/")[0]||"home");
}
function excludedPage(){
 return /^(welcome|contact|share-testimonial|onboarding|client-hub|pricing|checkout|payment|owner|owner-hub|admin|launch-box|work|case-studies|proof-by-service|demos|videos)$/.test(pageName())||/audit-builder|book-a-call/.test(location.hash); /* Batch 48: buyer-path suppression */
}
function typing(){
 var a=document.activeElement;
 return !!(a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable));
}
function visibleDialog(){
 var nodes=document.querySelectorAll(".mr-back,.modal.open,[role=dialog]");
 for(var i=0;i<nodes.length;i++){
  var el=nodes[i];
  if(el.hidden||el.getAttribute("aria-hidden")==="true")continue;
  var style=null;
  try{style=window.getComputedStyle(el);}catch(e){}
  if(style&&(style.display==="none"||style.visibility==="hidden"||style.opacity==="0"))continue;
  var rect=el.getBoundingClientRect?el.getBoundingClientRect():null;
  if(rect&&(rect.width>0||rect.height>0))return true;
  if(el.offsetParent!==null)return true;
 }
 return false;
}
function scrollTopOf(target){
 if(!target||target===document||target===window||target===document.documentElement||target===document.body){
  return window.scrollY||window.pageYOffset||document.documentElement.scrollTop||0;
 }
 return target.scrollTop||0;
}
function loadAsset(file,onload,onerror){
 var tag=document.createElement("script");
 tag.src=assetBase+file;
 tag.defer=true;
 tag.onload=onload;
 tag.onerror=onerror;
 document.body.appendChild(tag);
}

/* Magnetic Review: never before 20s, once/session, dismiss 7 days,
   submit 30 days, and never on excluded pages, while typing, or
   while Remi/another visible dialog is open. */
var reviewStart=Date.now(),reviewShown=false,reviewLoading=false;
var reviewScrolled=false,reviewLastActivity=Date.now(),reviewIdleTimer=null;
var reviewSamples=[];
function reviewEligible(){
 if(reviewShown||reviewLoading||Date.now()-reviewStart<20000)return false;
 try{
  if(sessionStorage.getItem("rs_review_shown"))return false;
  if(+localStorage.getItem("rs_review_dismissed")>Date.now())return false;
  if(+localStorage.getItem("rs_review_submitted")>Date.now())return false;
 }catch(e){}
 return !excludedPage()&&!window.__rsGuideOpen&&!window.__rsReviewOpen&&!typing()&&!visibleDialog();
}
function openReview(){
 if(!window.__rsOpenMagneticReview){reviewLoading=false;return;}
 window.__rsOpenMagneticReview();
 reviewLoading=false;
 if(window.__rsReviewOpen){
  reviewShown=true;
  try{sessionStorage.setItem("rs_review_shown","1");}catch(e){}
 }
}
function fireReview(){
 if(!reviewEligible())return false;
 reviewLoading=true;
 if(window.__rsOpenMagneticReview){openReview();return true;}
 loadAsset("magnetic-review-66.js",openReview,function(){reviewLoading=false;});
 return true;
}
window.__rsMagneticReviewEligible=reviewEligible;
function armReviewIdle(){
 clearTimeout(reviewIdleTimer);
 if(!reviewScrolled||reviewShown)return;
 var wait=Math.max(0,30000-(Date.now()-reviewLastActivity));
 reviewIdleTimer=setTimeout(function(){
  if(document.hidden||Date.now()-reviewLastActivity<30000){armReviewIdle();return;}
  if(!fireReview())armReviewIdle();
 },wait||30000);
}
function reviewActivity(){
 reviewLastActivity=Date.now();
 armReviewIdle();
}
function reviewScroll(event){
 var target=event?event.target:null;
 var top=scrollTopOf(target);
 if(top>300)reviewScrolled=true;
 reviewActivity();
 /* Fast scroll-up is measured on the window, the page scroller.
    Inner sidebar scrolling still counts as having scrolled. */
 if(target&&target!==document&&target!==window&&target!==document.documentElement&&target!==document.body)return;
 var y=window.scrollY||window.pageYOffset||0,now=Date.now();
 reviewSamples.push({t:now,y:y});
 while(reviewSamples.length&&now-reviewSamples[0].t>800)reviewSamples.shift();
 var highest=y;
 for(var i=0;i<reviewSamples.length;i++)highest=Math.max(highest,reviewSamples[i].y);
 if(reviewScrolled&&y<600&&highest-y>=250)fireReview();
}
document.addEventListener("scroll",reviewScroll,{passive:true,capture:true});
["pointermove","pointerdown","wheel","touchstart","touchmove","keydown"].forEach(function(ev){
 document.addEventListener(ev,reviewActivity,{passive:true});
});
/* Desktop exit intent: pointer leaves the document toward browser UI. */
function reviewExit(event){
 if(event&&!event.relatedTarget&&(event.clientY<=8||event.clientY<0))fireReview();
}
document.addEventListener("mouseout",reviewExit);
document.addEventListener("pointerout",reviewExit);
if(document.documentElement){
 document.documentElement.addEventListener("mouseleave",reviewExit);
 document.documentElement.addEventListener("pointerleave",reviewExit);
}
window.addEventListener("popstate",function(){if(reviewScrolled)fireReview();});
window.addEventListener("hashchange",function(){armReviewIdle();remiRetries=0;});

/* Remi: 40 seconds of cumulative engaged scrolling time. The tab
   must be visible, the visitor must actually have scrolled, and
   activity must be recent; brief reading pauses do not reset it. */
var remiActiveMs=0,remiScrolled=false,remiLastActivity=Date.now();
var remiLastTick=Date.now(),remiDone=false,remiLoading=false,remiRetries=0;
var remiLastWindowY=window.scrollY||window.pageYOffset||0,remiScrollDistance=0;
try{
 if(sessionStorage.getItem("rs_remi_done")||sessionStorage.getItem("rs_remi_hidden"))remiDone=true;
}catch(e){}
function remiExcluded(){
 return excludedPage()||(window.__rs53ProofVisible&&window.__rs53ProofVisible())||window.__rsReviewOpen||window.__rsGuideOpen||typing()||visibleDialog();
}
function openRemi(){
 if(!window.__rsOpenRemi){remiLoading=false;return;}
 window.__rsOpenRemi(Math.round(remiActiveMs/1000));
 remiLoading=false;
 if(window.__rsGuideOpen){
  remiDone=true;
  try{sessionStorage.setItem("rs_remi_done","1");}catch(e){}
 }else if(remiRetries<3){
  remiRetries++;
  setTimeout(fireRemi,15000);
 }
}
function fireRemi(){
 if(remiDone||remiLoading||remiActiveMs<40000)return false;
 if(remiExcluded()){
  if(remiRetries<20){remiRetries++;setTimeout(fireRemi,15000);}
  return false;
 }
 remiLoading=true;
 if(window.__rsOpenRemi){openRemi();return true;}
 loadAsset("remi-guide-66.js",openRemi,function(){
  remiLoading=false;
  if(remiRetries<3){remiRetries++;setTimeout(fireRemi,15000);}
 });
 return true;
}
window.__rsRemiActive=function(){return remiActiveMs/1000;};
document.addEventListener("scroll",function(event){
 remiLastActivity=Date.now();
 var top=scrollTopOf(event?event.target:null);
 if(top>200)remiScrolled=true;
 var y=window.scrollY||window.pageYOffset||0;
 remiScrollDistance+=Math.abs(y-remiLastWindowY);
 remiLastWindowY=y;
 if(remiScrollDistance>200)remiScrolled=true;
},{passive:true,capture:true});
["pointerdown","wheel","touchstart","touchmove","keydown"].forEach(function(ev){
 document.addEventListener(ev,function(){remiLastActivity=Date.now();},{passive:true});
});
setInterval(function(){
 var now=Date.now(),delta=Math.min(1000,Math.max(0,now-remiLastTick));
 remiLastTick=now;
 if(remiDone||remiLoading||document.hidden||!remiScrolled)return;
 if(now-remiLastActivity>20000)return;
 remiActiveMs+=delta;
 if(remiActiveMs>=40000)fireRemi();
},500);
})();

/* ---------- Homepage hero skyline parallax (Batch 36) ----------
   Decorative only: gentle translateY per layer while the hero is in view.
   Disabled for reduced motion, coarse pointers and narrow viewports. */
(function(){"use strict";
var svg=document.querySelector(".hero .hero-skyline");
if(!svg||!svg.parentNode)return;
var hero=svg.parentNode;
var layers=[
 {el:svg.querySelector(".rsky-far"),f:0.02},
 {el:svg.querySelector(".rsky-mid"),f:0.045},
 {el:svg.querySelector(".rsky-near"),f:0.07}
].filter(function(l){return !!l.el;});
if(!layers.length)return;
var mqReduce=window.matchMedia("(prefers-reduced-motion: reduce)");
var mqCoarse=window.matchMedia("(pointer: coarse)");
var ticking=false,active=false;
function enabled(){
 return !mqReduce.matches&&!mqCoarse.matches&&window.innerWidth>=768;
}
function clear(){
 for(var i=0;i<layers.length;i++){
  layers[i].el.style.transform="";
  layers[i].el.style.willChange="";
 }
 active=false;
}
function update(){
 ticking=false;
 if(!enabled()){if(active)clear();return;}
 var rect=hero.getBoundingClientRect();
 if(rect.bottom<=0||rect.top>=window.innerHeight){if(active)clear();return;}
 var y=Math.min(Math.max(window.scrollY||window.pageYOffset||0,0),400);
 active=true;
 for(var i=0;i<layers.length;i++){
  layers[i].el.style.willChange="transform";
  layers[i].el.style.transform="translateY("+(y*layers[i].f).toFixed(2)+"px)";
 }
}
function queue(){
 if(!ticking){ticking=true;window.requestAnimationFrame(update);}
}
window.addEventListener("scroll",queue,{passive:true});
window.addEventListener("resize",queue,{passive:true});
[mqReduce,mqCoarse].forEach(function(mq){
 if(mq.addEventListener)mq.addEventListener("change",queue);
 else if(mq.addListener)mq.addListener(queue);
});
update();
})();

/* Batch 39: mobile navigation drawer. Desktop sidebar unchanged; at
   <=900px the sidebar is an off-canvas drawer behind the Menu button so
   the hero is the first thing a phone visitor sees. All links preserved. */
(function(){
var btn=document.getElementById("menuBtn"),side=document.getElementById("sidebar"),
    back=document.getElementById("navBackdrop"),closeBtn=document.getElementById("drawerClose");
if(!btn||!side||!back)return;
var lastFocus=null;
function isMobile(){return window.matchMedia("(max-width:900px)").matches;}
function focusables(){return Array.prototype.filter.call(
  side.querySelectorAll("a[href],button:not([disabled])"),
  function(el){return el.offsetParent!==null||el===document.activeElement;});}
function open(){
  lastFocus=document.activeElement;
  document.body.classList.add("nav-open");
  btn.setAttribute("aria-expanded","true");btn.setAttribute("aria-label","Close menu");
  back.hidden=false;side.setAttribute("role","dialog");side.setAttribute("aria-modal","true");
  document.documentElement.style.overflow="hidden";
  var f=focusables();if(f.length)f[0].focus();
}
function close(refocus){
  document.body.classList.remove("nav-open");
  btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-label","Open menu");
  back.hidden=true;side.removeAttribute("role");side.removeAttribute("aria-modal");
  document.documentElement.style.overflow="";
  if(refocus!==false&&lastFocus&&lastFocus.focus)lastFocus.focus();
}
function toggle(){document.body.classList.contains("nav-open")?close():open();}
btn.addEventListener("click",toggle);
back.addEventListener("click",function(){close();});
if(closeBtn)closeBtn.addEventListener("click",function(){close();});
side.addEventListener("click",function(e){
  if(isMobile()&&e.target.closest&&e.target.closest("a[href]"))close(false);
});
document.addEventListener("keydown",function(e){
  if(!document.body.classList.contains("nav-open"))return;
  if(e.key==="Escape"){e.preventDefault();close();return;}
  if(e.key==="Tab"){
    var f=focusables();if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});
window.addEventListener("resize",function(){
  if(!isMobile()&&document.body.classList.contains("nav-open"))close(false);
});
})();

/* ===== Batch 40/41: Revenue Assistant action chatbot =====
   Honest scope: acts inside this website only. No payments, no card
   details, no external actions, no auto-submit of any form. WhatsApp /
   email open only after an explicit confirmation tap. Context is kept
   in memory for this session only; nothing personal is logged. */
(function(){
"use strict";
var panel=document.getElementById("chatPanel"),input=document.getElementById("chatInput");
var core=window.__rsChatCore;if(!panel||!core)return;
var botSay=core.botSay,addMsg=core.addMsg,setChips=core.setChips,refreshBuilder=core.refreshBuilder;
var ctx={biz:"",niche:"",goal:"",challenge:"",budget:"",timeline:"",service:"",website:"",project:""};
var flow=null,tour=null,pending=null,pendingSeq=0;
var CHIPS40=["Show me around","Help me choose","Open Demo Library","Pricing & packages","Free Revenue Audit","Talk to Iyanu"];
function testMode(){return !!window.__rsChat40Test;}
function say(text,actions,chips){
 var acts=(actions||[]).map(function(a){
  if(a&&a.b40)return {label:a.label,act:"b40",topic:JSON.stringify(a.b40),solid:!!a.solid};
  return a;
 });
 if(testMode()){addMsg(text,"bot",acts.length?acts:null);if(chips)setChips(chips);return;}
 botSay(text,acts.length?acts:null,chips||CHIPS40);
}
function navBtn(label,nav,scroll,solid){return {label:label,b40:{k:"nav",nav:nav,scroll:scroll||""},solid:!!solid};}
function closePanel(){panel.hidden=true;var b=document.getElementById("chatBtn");if(b)b.setAttribute("aria-expanded","false");document.body.classList.remove("chat-open");}
function doNav(nav,scroll){
 closePanel();
 var dest=(typeof destHash==="function")?destHash(nav,scroll||null):("#"+nav+(scroll?"/"+scroll:""));
 if(location.hash!==dest)history.pushState(null,"",dest);
 showPage(nav,scroll||null);
}
function goLater(nav,scroll){if(testMode())doNav(nav,scroll);else setTimeout(function(){doNav(nav,scroll);},650);}
function money(n){return "$"+Math.round(n).toLocaleString("en-US");}
function norm(raw){
 var t=" "+String(raw||"").toLowerCase().replace(/[’]/g,"'")+" ";
 var fix={saloon:"salon",clinik:"clinic",clinc:"clinic",hvacc:"hvac",resturant:"restaurant",restaraunt:"restaurant",membeship:"membership",prcing:"pricing",websiet:"website",webstie:"website",chatbt:"chatbot",automtion:"automation",servces:"services",vidoes:"videos",calender:"calendar",appoinment:"appointment",physioo:"physio",demos:"demo",pricng:"pricing",emial:"email",whatsap:"whatsapp",gohiglevel:"gohighlevel"};
 t=t.replace(/[a-z]+/g,function(w){return fix[w]||w;});
 return t;
}
function has(t){for(var i=1;i<arguments.length;i++){if(t.indexOf(arguments[i])>-1)return true;}return false;}
var NICHES=[
 {k:"salon",words:["salon","barber","hair","beauty","nails","tattoo"],label:"salon / barber / beauty business",proof:"Velvet & Blade",demo:"velvet-blade-salon-barber-demo/",price:"starting from $1,500",nav:"local-services",service:"Website Design & Development",goal:"More enquiries / bookings"},
 {k:"physio",words:["physio","physiotherapy","rehab","sports performance"],label:"physiotherapy / rehab clinic",proof:"StrideWell Physiotherapy (DEMO #77)",demo:"stridewell-physiotherapy-demo/",price:"starting from $1,500",nav:"clinics",service:"Lead Generation & Conversion",goal:"More enquiries / bookings"},
 {k:"clinic",words:["clinic","dental","dentist","aesthetics","skin clinic","massage","chiropractor","medical"],label:"clinic / healthcare business",proof:"Northgate Private Clinic (DEMO #72)",demo:"northgate-private-clinic-demo/",price:"labelled DEMO in the library",nav:"clinics",service:"Lead Generation & Conversion",goal:"More enquiries / bookings"},
 {k:"hvac",words:["hvac","heating","cooling","air conditioning","furnace"],label:"HVAC / heating & cooling business",proof:"CoolComfort HVAC (DEMO #75)",demo:"coolcomfort-hvac-demo/",price:"starting from $1,500",nav:"hvac-home-services",service:"Business Automation",goal:"More enquiries / bookings"},
 {k:"trades",words:["trades","plumber","plumbing","electrician","handyman","roofing","home services","builder","landscaping","cleaning company"],label:"trades / home-services business",proof:"Fix & Flourish (DEMO #76)",demo:"fix-and-flourish-home-services-demo/",price:"starting from $1,500",nav:"local-services",service:"Website Design & Development",goal:"More enquiries / bookings"},
 {k:"restaurant",words:["restaurant","cafe","coffee shop","bakery","takeaway","food truck","catering"],label:"restaurant / food business",proof:"the restaurant and ordering demos in the Demo Library",demo:"",price:"labelled demos with starting prices",nav:"local-services",service:"Email Marketing",goal:"Bring back past customers"},
 {k:"shop",words:["online store","ecommerce","e-commerce","shop","store","boutique","retail"],label:"shop / e-commerce business",proof:"the e-commerce demos in the Demo Library",demo:"",price:"labelled demos with starting prices",nav:"ecommerce",service:"Email Marketing",goal:"More online sales"},
 {k:"coach",words:["fitness coach","personal trainer","gym","coaching","coach"],label:"fitness / coaching business",proof:"Apoclu (fitness coaching platform)",demo:"",price:"scoped in writing from $250",nav:"fitness",service:"Lead Generation & Conversion",goal:"Bring back past customers"},
 {k:"construction",words:["construction","earthworks","mining","excavation","contractor"],label:"construction / earthworks / mining business",proof:"the concept-labelled construction panel (not a client)",demo:"",price:"scoped in writing from $250",nav:"home",scroll:"construction-earthworks-mining",service:"Lead Generation & Conversion",goal:"More enquiries / bookings"},
 {k:"ministry",words:["ministry","church","nonprofit","non-profit","charity"],label:"ministry / nonprofit",proof:"the concept-labelled ministry panel (not a client)",demo:"",price:"scoped in writing from $250",nav:"home",scroll:"ministries-nonprofits",service:"Email Marketing",goal:"Bring back past customers"},
 {k:"estate",words:["estate agent","real estate","realtor","property management"],label:"estate agency / property business",proof:"Savills UK Concept (CONCEPT #73, $1,499 exact, not affiliated)",demo:"savills-concept-demo/",price:"$1,499 exact",nav:"work",service:"Website Design & Development",goal:"More enquiries / bookings"},
 {k:"pet",words:["dog grooming","pet grooming","groomer","pet shop","vet"],label:"pet / dog-grooming business",proof:"Paw & Kin (DEMO)",demo:"paw-and-kin-demo/",price:"labelled DEMO in the library",nav:"demos",service:"Business Automation",goal:"Bring back past customers"}
];
function detectNiche(t){for(var i=0;i<NICHES.length;i++){var n=NICHES[i];for(var j=0;j<n.words.length;j++){if(t.indexOf(n.words[j])>-1)return n;}}return null;}
function extractContext(raw,t){
 var n=detectNiche(t);
 if(n&&(has(t,"i run","i own","we run","we are","i am a","i'm a","my business","our business","for my","for our")||!ctx.niche)){ctx.niche=n.k;ctx.biz=n.label;ctx.service=ctx.service||n.service;ctx.goal=ctx.goal||n.goal;}
 var b=t.match(/budget[^0-9$]*\$?\s*([0-9][0-9,]*)/)||t.match(/\$\s*([0-9][0-9,]*)\s*(budget|max|maximum|to spend)?/);
 if(b&&has(t,"budget","spend","afford","max"))ctx.budget="$"+b[1];
 if(has(t,"as soon as possible","asap","urgent"))ctx.timeline="As soon as possible";
 else if(has(t,"this month"))ctx.timeline="This month";
 else if(has(t,"next month","1-3 months","1–3 months","few months"))ctx.timeline="Next 1–3 months";
 else if(has(t,"just researching","researching","later"))ctx.timeline="Just researching";
 if(has(t,"more bookings","more enquiries","more inquiries","more leads"))ctx.goal="More enquiries / bookings";
 if(has(t,"bring back","past customers","retention","repeat customers","customers return"))ctx.goal="Bring back past customers";
 if(has(t,"more sales","online sales","sell more"))ctx.goal="More online sales";
 var url=String(raw).match(/https?:\/\/[^\s]+|www\.[^\s]+/i);
 if(url)ctx.website=url[0];
 if(has(t,"no website","don't have a website","dont have a website","no site yet"))ctx.website="none yet";
 if(ctx.biz||ctx.goal||ctx.website||ctx.budget||ctx.timeline)syncQualification("chat context");
}
function contextSummary(){
 var bits=[];
 if(ctx.biz)bits.push("Business: "+ctx.biz);
 if(ctx.goal)bits.push("Goal: "+ctx.goal);
 if(ctx.challenge)bits.push("Biggest challenge: "+ctx.challenge);
 if(ctx.website)bits.push("Website: "+ctx.website);
 if(ctx.budget)bits.push("Budget: "+ctx.budget);
 if(ctx.timeline)bits.push("Timeline: "+ctx.timeline);
 if(ctx.service)bits.push("Service: "+ctx.service);
 return bits.length?bits.join("\n"):"Nothing remembered yet this session.";
}
function syncQualification(source){
 if(!window.__rsSetQualification)return;
 window.__rsSetQualification({biz:ctx.biz,industry:ctx.biz,goal:ctx.goal,
  challenge:ctx.challenge,website:ctx.website,service:ctx.service,
  project:ctx.project,budget:ctx.budget,timeline:ctx.timeline},source||"action chat qualification");
}
function pullQualification(){
 var q=window.__rsQualification;if(!q)return;
 if(q.biz&&!ctx.biz)ctx.biz=q.industry||q.biz;
 if(q.goal&&!ctx.goal)ctx.goal=q.goal;
 if(q.challenge&&!ctx.challenge)ctx.challenge=q.challenge;
 if(q.website&&!ctx.website)ctx.website=q.website;
 if(q.service&&!ctx.service)ctx.service=q.service;
 if(q.project&&!ctx.project)ctx.project=q.project;
 if(q.budget&&!ctx.budget)ctx.budget=q.budget;
 if(q.timeline&&!ctx.timeline)ctx.timeline=q.timeline;
}
var NAV_ALIASES=[
 [["today's insight","todays insight","daily insight","revenue intelligence","insight of the day"],"revenue-intelligence","riToday","Revenue Intelligence — Today's Insight"],
 [["demo library","all demo","browse demo"],"demos","","Demo Library (77 labelled demos)"],
 [["value vault","vault"],"value-vault","","Value Vault (1,075 items)"],
 [["launch box","marketplace box","business in a box"],"launch-box","","Launch Box"],
 [["service catalog","catalogue","catalog"],"home","service-catalog","the four-category service catalog"],
 [["industry solutions","industries"],"home","industry-solutions","industry solutions"],
 [["growth system","clarity"],"home","growth-system","the growth-system overview"],
 [["our approach","approach"],"home","our-approach","Our Approach"],
 [["how it works","how the system works","four step","4 step"],"home","how-revenue-system-works","How Our Digital Revenue System Works"],
 [["pricing","packages","price page"],"pricing","","Pricing"],
 [["membership","community","member signup"],"community","member-signup","Membership — 30% off"],
 [["portfolio","work page","past work"],"work","","Portfolio (30 pieces)"],
 [["case studies","case study"],"case-studies","","Case Studies (32 entries)"],
 [["proof by service","proof"],"proof-by-service","","Proof by Service (17/17)"],
 [["results"],"results","","Results & Proof"],
 [["blog","articles","insights"],"blog","","Blog (22 articles)"],
 [["video library","videos","watch video"],"videos","","Video Library (10 DEMO videos)"],
 [["path chooser"],"path-chooser","","Path Chooser"],
 [["upgrade finder"],"upgrade-finder","","Upgrade Finder"],
 [["scorecard"],"resources","scorecard","Bring-Customers-Back Scorecard"],
 [["leak quiz","revenue leak","quiz"],"resources","leak-finder","Revenue Leak Quiz"],
 [["calculator"],"home","calcPast","Revenue Calculator"],
 [["book a call","booking a call"],"contact","book-a-call","Book a call"],
 [["free audit","audit form","contact","get in touch"],"contact","audit-builder","Free Revenue Audit form"],
 [["about","founder","meet iyanu"],"founder-letter","","About Iyanu"],
 [["clinics page","for clinics"],"clinics","","For Clinics"],
 [["fitness"],"fitness","","For Fitness Coaches"],
 [["ecommerce","e-commerce"],"ecommerce","","For E-commerce Stores"],
 [["local services"],"local-services","","For Local Services"],
 [["hvac page"],"hvac-home-services","","HVAC & Home Services"],
 [["trailer","dealer"],"trailer-dealers","","Trailer, Cargo & Equipment Dealers"],
 [["recruitment","staffing"],"recruitment","","Recruitment & Staffing"],
 [["automotive"],"automotive","","Automotive Services"],
 [["events"],"events","","Events & Conferences"],
 [["creators"],"creators","","Creators & Channels"],
 [["engineers"],"engineers","","Hire Engineers"],
 [["maintenance"],"maintenance","","Maintenance & Support"],
 [["seo","geo"],"seo-geo","","SEO & GEO"],
 [["analytics"],"analytics","","Analytics & Tracking"],
 [["email marketing page"],"email-marketing","","Email Marketing"],
 [["chatbots page","chatbot service"],"chatbots","","Chatbots"],
 [["social media"],"social-media","","Social Media Management"],
 [["consultation"],"consultation","","Business Digital Consultation"],
 [["mobile app"],"mobile-apps","","Mobile App Development"],
 [["lead generation"],"lead-generation","","Lead Generation & Conversion"],
 [["integrations"],"integrations","","Integrations Directory"],
 [["recommended tools","tools page"],"recommended-tools","","Recommended Tools"],
 [["digital products"],"digital-products","","Digital Products"],
 [["toolkit"],"reactivation-toolkit","","Reactivation Toolkit — $47"],
 [["industry kits","kits"],"industry-kits","","Industry Kits — $67–$97"],
 [["cohort"],"bring-customers-back-cohort","","Cohort — $197 founding"],
 [["resources","free tools"],"resources","","Free Resources"],
 [["partner","referral"],"partner","","Partner / Referral"],
 [["press kit","media kit"],"press-kit","","Media / Press Kit"],
 [["client hub"],"client-hub","","Client Hub"],
 [["privacy"],"privacy","","Privacy Policy"],
 [["terms"],"terms","","Terms of Service"],
 [["accessibility"],"accessibility","","Accessibility"],
 [["sitemap"],"sitemap","","Sitemap"],
 [["systems in action"],"systems","","Systems in Action"],
 [["start here"],"start-here","","Start Here"],
 [["revenue intelligence","daily insight"],"revenue-intelligence","","Revenue Intelligence"],
 [["lead engine"],"home","lead-engine","Luxembourg Clinic Lead Engine (masked demo)"],
 [["construction","earthworks","mining"],"home","construction-earthworks-mining","Construction, Earthworks & Mining solutions (concept demonstration)"],
 [["ministry","ministries","nonprofit"],"home","ministries-nonprofits","Ministries & Nonprofits solutions (concept demonstration)"],
 [["services","all services"],"services","","Services (17 categories)"],
 [["home","homepage"],"home","","Home"]
];
var SPECIFIC_DEMOS=[
 [["velvet","demo 74","#74"],"Velvet & Blade — Salon & Barber Website (DEMO #74)","velvet-blade-salon-barber-demo/","velvet-blade-salon-barber-website","Starting from $1,500; members save 30%. Invented studio, DEMO-labelled, not a client."],
 [["coolcomfort","demo 75","#75"],"CoolComfort — HVAC Website (DEMO #75)","coolcomfort-hvac-demo/","coolcomfort-hvac-website","Starting from $1,500; members save 30%. Invented company, DEMO-labelled, not a client."],
 [["fix & flourish","fix and flourish","demo 76","#76"],"Fix & Flourish — Trades Website (DEMO #76)","fix-and-flourish-home-services-demo/","fix-and-flourish-home-services-website","Starting from $1,500; members save 30%. Invented firm, DEMO-labelled, not a client."],
 [["stridewell","demo 77","#77"],"StrideWell — Physiotherapy Website (DEMO #77)","stridewell-physiotherapy-demo/","stridewell-physiotherapy-website","Starting from $1,500; members save 30%. Invented clinic, DEMO-labelled, not a client."],
 [["northgate","demo 72","#72"],"Northgate Private Clinic (DEMO #72)","northgate-private-clinic-demo/","northgate-private-clinic-website","Labelled DEMO in the library; members save 30%. Not a client."],
 [["northstar"],"Northstar Home Services (CONCEPT)","northstar-home-services-concept/","","Labelled concept for trades; members save 30%. Not a client."],
 [["torque","demo 71","#71"],"Torque & Haul Motors (DEMO #71)","torque-haul-motors-demo/","torque-haul-motors-dealership-website","Labelled DEMO; members save 30%. Not a client."],
 [["savills","demo 73","#73"],"Savills UK Concept (CONCEPT #73)","savills-concept-demo/","savills-uk-estate-agency-concept-website","$1,499 exact; members save 30%. Concept redesign, not affiliated with Savills."],
 [["paw & kin","paw and kin"],"Paw & Kin (DEMO)","paw-and-kin-demo/","","Pet-grooming DEMO; members save 30%. Not a client."],
 [["big farmer"],"Big Farmer (DEMO)","big-farmer-usa-demo/","","Labelled DEMO; members save 30%."],
 [["commonthread","common thread"],"CommonThread (CONCEPT)","commonthread-concept/","","Labelled concept; members save 30%."]
];
function searchSite(q){
 q=String(q||"").trim().toLowerCase();
 if(!q||typeof SEARCH_INDEX==="undefined")return [];
 var terms=q.split(/\s+/).filter(function(x){return x.length>2;});
 return SEARCH_INDEX.map(function(it){
  var hay=(it.title+" "+(it.desc||"")+" "+(it.keys||"")).toLowerCase(),score=0;
  terms.forEach(function(term){
   if(it.title.toLowerCase().indexOf(term)>-1)score+=3;
   else if(hay.indexOf(term)>-1)score+=1;
  });
  return {it:it,score:score+(it.boost||0)};
 }).filter(function(x){return x.score>0;})
 .sort(function(a,b){return b.score-a.score;})
 .slice(0,5).map(function(x){return x.it;});
}
function demoFilter(query,priceLabelText){
 showPage("demos");
 if(window.__rsEnsureDemos)window.__rsEnsureDemos();
 var s=document.getElementById("demoSearch");
 ["demoFSize","demoFIndustry","demoFGoal","demoFService","demoFPrice"].forEach(function(id){var f=document.getElementById(id);if(f)f.value="";});
 if(s){s.value=query||"";s.dispatchEvent(new Event("input",{bubbles:true}));}
 if(priceLabelText){
  var pf=document.getElementById("demoFPrice");
  if(pf){
   var exists=false;
   for(var i=0;i<pf.options.length;i++){if(pf.options[i].value===priceLabelText)exists=true;}
   if(!exists){
    var cap=priceLabelText.split("-")[1];
    var opt=document.createElement("option");
    opt.value=priceLabelText;opt.textContent="Up to $"+Number(cap).toLocaleString("en-US");
    pf.appendChild(opt);
   }
   pf.value=priceLabelText;pf.dispatchEvent(new Event("input",{bubbles:true}));
  }
 }
 var dest=typeof destHash==="function"?destHash("demos","demo-browse-h"):"#demos/demo-browse-h";
 if(location.hash!==dest)history.pushState(null,"",dest);
 closePanel();
}
function recommendPackage(){
 var bm=String(ctx.budget||"").match(/[0-9][0-9,]*/);var n=bm?parseInt(bm[0].replace(/,/g,""),10):0;
 if(!n)return "Growth (from $1,500) is the usual connected-system starting point; Starter (from $250) fits one focused fix, Scale ($3,000–$5,000) a larger build. Members save 30%.";
 if(n<250)return "Honest floor: paid building starts from $250, so a budget under $250 cannot start a build. The Free Revenue Audit (free insight only) is the right first step; members save 30% when you are ready.";
 if(n<1500)return "Starter (from $250) fits that budget for one focused fix first. Members save 30%.";
 if(n<3000)return "Growth (from $1,500) fits that budget for a connected website + follow-up system. Members save 30%.";
 return "Scale ($3,000–$5,000) fits that budget for a larger system. Members save 30%.";
}
function prefillAudit(){
 syncQualification("action chat qualification");
 if(window.__rsApplyQualificationToMain)window.__rsApplyQualificationToMain();
 if(window.__rsChatLeadForm&&window.__rsSetQualification){
  /* re-apply so an already-open in-chat form updates too */
  window.__rsSetQualification({},"action chat qualification");
 }
}
function qualifyStep(){
 if(!flow||flow.type!=="qualify")return;
 syncQualification("action chat qualification");
 if(flow.step==="biz"){
  say("Let's find your fit. I'm an automated assistant — I can prepare everything here, and Iyanu confirms scope and price personally.\n\nFirst: what kind of business do you run? (For example: salon, physio clinic, HVAC, trades, restaurant, online shop.)",
   null,["Salon / barber","Physio clinic","HVAC","Trades","Restaurant","Online shop","Other business"]);
 }else if(flow.step==="goal"){
  say("Got it — "+ctx.biz+".\n\nWhat matters most right now: more bookings/enquiries, bringing past customers back, or more online sales?",
   null,["More bookings","Bring past customers back","More online sales","Not sure — advise me"]);
 }else if(flow.step==="website"){
  say("Do you have a website already? Paste the address, or tap “No website yet”. I only use it to prefill your audit form — nothing is submitted by me.",
   null,["No website yet","Skip website"]);
 }else if(flow.step==="budget"){
  say("Rough budget for the first project? Paid building starts from $250; members save 30%. You can skip this.",
   null,["$250 – $1,500","$1,500 – $3,000","$3,000 – $5,000","Not sure yet","Skip budget"]);
 }else if(flow.step==="timeline"){
  say("When would you like this working?",
   null,["As soon as possible","This month","Next 1–3 months","Just researching"]);
 }else if(flow.step==="summary"){
  if(!ctx.challenge&&window.__rsQualification)ctx.challenge=window.__rsQualification.challenge||"";
  syncQualification("action chat qualification");
  pullQualification();
  var n=detectNiche(" "+ctx.biz+" ");
  var proof=n?("\n\nClosest honest proof: "+n.proof+" ("+n.price+")."):"";
  say("Here's what I have:\n\n"+contextSummary()+proof+"\n\nRecommendation: "+recommendPackage()+"\n\nIncome: clearer capture and follow-up turn interest into bookings/sales. Retention: reminders and re-engagement bring customers back.\n\nThese answers are already prefilled into both the in-chat details form and the main Free Revenue Audit form. You review, edit and press submit yourself — I never submit for you.",
   [{label:"Review prefilled details in chat",act:"lead",topic:"Free Revenue Audit",solid:true},
    {label:"Open main prefilled audit form",b40:{k:"prefill"}},
    {label:"Change my answers",b40:{k:"qualify"}},
    {label:"WhatsApp Iyanu instead",b40:{k:"confirm-contact",channel:"whatsapp"}}],
   ["Pricing & packages","Show me around","Talk to Iyanu"]);
 }
}
function startQualify(){pullQualification();flow={type:"qualify",step:ctx.biz?"goal":"biz"};qualifyStep();}
function handleQualify(raw,t){
 if(has(t,"cancel","stop","never mind")){flow=null;say("No problem — stopped. Nothing was saved or submitted.",null,CHIPS40);return true;}
 if(flow.step==="biz"){
  var n=detectNiche(t);
  ctx.biz=n?n.label:raw.trim();ctx.niche=n?n.k:"other";
  if(n){ctx.service=n.service;if(!ctx.goal)ctx.goal=n.goal;}
  flow.step="goal";qualifyStep();return true;
 }
 if(flow.step==="goal"){
  if(has(t,"booking","enquir","inquir","leads"))ctx.goal="More enquiries / bookings";
  else if(has(t,"past","bring","return","retention"))ctx.goal="Bring back past customers";
  else if(has(t,"sales","sell"))ctx.goal="More online sales";
  else ctx.goal="Not sure — advise me";
  ctx.challenge=window.__rsQualChallengeForGoal?window.__rsQualChallengeForGoal(ctx.goal):"";
  flow.step="website";qualifyStep();pullQualification();return true;
 }
 if(flow.step==="website"){
  if(has(t,"no website","none","skip"))ctx.website="none yet";
  else{var url=raw.match(/https?:\/\/[^\s]+|www\.[^\s]+/i);ctx.website=url?url[0]:raw.trim();}
  flow.step="budget";qualifyStep();return true;
 }
 if(flow.step==="budget"){
  if(has(t,"skip","not sure"))ctx.budget="Not sure yet";
  else ctx.budget=raw.trim();
  flow.step="timeline";qualifyStep();return true;
 }
 if(flow.step==="timeline"){
  extractContext(raw,t);if(!ctx.timeline)ctx.timeline=raw.trim();
  flow.step="summary";qualifyStep();return true;
 }
 return false;
}
var TOUR=[
 {nav:"home",scroll:"growth-system",title:"Start here",text:"The growth system: turn your website into a better business growth system — attract leads, communicate, follow up, bring customers back."},
 {nav:"home",scroll:"service-catalog",title:"Four service categories",text:"Website Development & Optimization, Email Marketing, Business Automation, and Digital Lead & Revenue Systems — mapping into 17 service categories."},
 {nav:"demos",scroll:"demo-browse-h",title:"Demo Library",text:"77 clearly labelled demos with starting prices. Demos are invented examples, never presented as client results. Members save 30%."},
 {nav:"work",scroll:"",title:"Portfolio",text:"30 portfolio pieces with honest Real / DEMO / Concept labels."},
 {nav:"home",scroll:"how-revenue-system-works",title:"How it works",text:"Attract → Capture → Follow Up → Build Relationships."},
 {nav:"pricing",scroll:"",title:"Pricing",text:"Starter from $250, Growth from $1,500, Scale $3,000–$5,000. Members save 30%. Free means insight only."},
 {nav:"contact",scroll:"audit-builder",title:"Free Revenue Audit",text:"The free next step: Iyanu reviews your leaks and ranks fixes. You submit the form yourself; I can prefill it from our chat."}
];
function tourSay(){
 var step=TOUR[tour.i];
 say("Tour "+(tour.i+1)+"/"+TOUR.length+" — "+step.title+"\n\n"+step.text+"\n\nTap Next and I'll take you there, then bring the chat back.",
  [{label:tour.i===TOUR.length-1?"Finish tour":"Next: "+TOUR[tour.i+1].title,b40:{k:"tour-next"},solid:true},
   {label:"Open this section now",b40:{k:"nav",nav:step.nav,scroll:step.scroll}},
   {label:"Stop tour",b40:{k:"tour-stop"}}],
  ["Help me choose","Pricing & packages","Talk to Iyanu"]);
}
function preparedContactText(){
 pullQualification();
 var summary=contextSummary();
 return "Hi Iyanu, I found you through the Revenue System website."+
  (summary.indexOf("Nothing")!==0?"\n\nChat summary:\n"+summary:"");
}
function contactUrl(channel){
 var msg=preparedContactText();
 if(channel==="whatsapp")return "https://wa.me/2347040542213?text="+encodeURIComponent(msg);
 if(channel==="contra")return "https://contra.com/iyanu_standard_teck_hom_55jlld3v";
 return "mailto:iyanudaviddigitalrevenues@gmail.com?subject="+encodeURIComponent("Revenue System website enquiry")+"&body="+encodeURIComponent(msg);
}
function askContact(channel,url,prepared){
 channel=channel||"whatsapp";
 var text=prepared||preparedContactText();
 pending={id:++pendingSeq,channel:channel,url:url||contactUrl(channel),text:text};
 var dest=channel==="whatsapp"?"WhatsApp":channel==="contra"?"Contra":"your email app";
 say("Confirm before anything opens — I never send for you.\n\nPrepared message:\n“"+text+"”\n\n"+
  (channel==="contra"?"Confirm opens Iyanu's Contra profile; paste the prepared message there yourself. ":"Confirm opens "+dest+" with this message ready; you review and press send yourself. ")+
  "Cancel opens nothing.",
  [{label:"Confirm — open "+dest,b40:{k:"open-contact",channel:channel,id:pending.id},solid:true},
   {label:"Cancel",b40:{k:"cancel-pending",id:pending.id}}],
  CHIPS40);
}
function parseNums(t){return (t.match(/[0-9][0-9,]*(?:\.[0-9]+)?/g)||[]).map(function(x){return parseFloat(x.replace(/,/g,""));});}
function calcAnswer(raw,t){
 var nums=parseNums(t);
 if(has(t,"commission","marketplace")&&nums.length>=3){
  var orders=nums[0],value=nums[1],rate=nums[2];
  var yearly=orders*value*(rate/100)*52;
  say("Illustrative estimate — not a guarantee:\n\n"+orders+" orders/week × "+money(value)+" × "+rate+"% commission = "+money(yearly)+" a year in commission.\n\nAssumptions: same order volume and value every week, before your own running costs. The Launch Box page has the estimator and honest scope.",
   [navBtn("Open Launch Box","launch-box","",true),navBtn("Free Revenue Audit","contact","audit-builder")],CHIPS40);
  return true;
 }
 if(has(t,"visitor","traffic","conversion")&&nums.length>=3){
  var visitors=nums[0],conv=nums[1],val=nums[2];
  var customers=visitors*(conv/100),rev=customers*val;
  var plus=visitors*((conv+1)/100)*val;
  say("Illustrative estimate — not a guarantee:\n\n"+visitors.toLocaleString()+" visitors × "+conv+"% conversion = "+Math.round(customers)+" customers × "+money(val)+" = "+money(rev)+".\n\nAt "+(conv+1)+"% conversion that becomes "+money(plus)+" — a difference of "+money(plus-rev)+", if traffic and value stay the same. Your free audit checks the real leak first.",
   [navBtn("Open Revenue Calculator","home","calcPast",true),navBtn("Free Revenue Audit","contact","audit-builder")],CHIPS40);
  return true;
 }
 if(has(t,"past customer","old customer","customer list","recovery","return")&&nums.length>=2){
  var past=nums[0],aov=nums[1],rate2=nums[2]||5,freq=nums[3]||1;
  var recovered=past*(rate2/100)*aov*freq;
  ["calcPast","calcAov","calcRate","calcFreq"].forEach(function(id,i){
   var el=document.getElementById(id);var vals=[past,aov,rate2,freq];
   if(el){el.value=vals[i];el.dispatchEvent(new Event("input",{bubbles:true}));}
  });
  say("Illustrative estimate — not a guarantee:\n\n"+past.toLocaleString()+" past customers × "+rate2+"% returning × "+money(aov)+" × "+freq+" purchase(s)/year = "+money(recovered)+"/year recovered.\n\nI've prefilled the Revenue Calculator with your numbers so you can play with the rate. Start conservative; your free audit replaces assumptions with real numbers.",
   [navBtn("See it in the calculator","home","calcPast",true),navBtn("Free Revenue Audit","contact","audit-builder")],CHIPS40);
  return true;
 }
 say("I can calculate in chat. Give me numbers like:\n\n• “500 past customers, $120 average, 5% return”\n• “2,000 visitors, 2% conversion, $80 value”\n• “60 orders a week, $28 each, 20% commission”\n\nEvery result is an illustrative estimate with assumptions shown — never a guarantee.",
  [navBtn("Open Revenue Calculator","home","calcPast",true)],CHIPS40);
 return true;
}
function compareAnswer(t){
 if(has(t,"starter","growth","scale","package","membership vs","member vs")){
  say("Packages, honestly:\n\n• Starter — from $250: one focused fix (booking page, reminders, one workflow).\n• Growth — from $1,500: connected website + capture + follow-up system.\n• Scale — $3,000–$5,000: larger build (platform, marketplace, multi-location).\n• Membership — $150/month, $600/6 months, $1,000/year: 30% off every project.\n\nExact scope and price are confirmed in writing before paid work. Free means insight only.",
   [navBtn("See pricing","pricing","",true),navBtn("Membership","community","member-signup")],CHIPS40);
  return true;
 }
 var found=SPECIFIC_DEMOS.filter(function(d){return d[0].some(function(w){return t.indexOf(w)>-1;});});
 if(found.length>=2){
  say("Comparing the two labelled examples:\n\n• "+found[0][1]+" — "+found[0][4]+"\n• "+found[1][1]+" — "+found[1][4]+"\n\nBoth show income (capture/bookings) and retention (reminders/rebooking) patterns. Neither is presented as a client result.",
   [{label:"Open "+found[0][1].split(" —")[0],href:found[0][2],external:true,solid:true},
    {label:"Open "+found[1][1].split(" —")[0],href:found[1][2],external:true}],
   CHIPS40);
  return true;
 }
 if(has(t,"email","automation","website","seo","chatbot","ghl","gohighlevel")){
  say("Quick comparison:\n\n• Website: where visitors decide and book/buy (income capture).\n• Email marketing: welcome, win-back and loyalty sequences (retention income).\n• Business automation: instant replies, reminders and follow-up so enquiries never go cold.\n• SEO/GEO: being found on Google and in AI answers (attraction).\n• Chatbot: 24/7 answers and lead capture with human handoff.\n\nMost businesses need capture + follow-up first. Tell me your business type and I'll point to the closest proof.",
   [navBtn("Explore services","services","",true),{label:"Help me choose",b40:{k:"qualify"}}],CHIPS40);
  return true;
 }
 return false;
}
function setToggle(name,on){
 var cls={text:"rs-large-text",contrast:"rs-high-contrast",motion:"rs-reduce-motion"}[name];
 if(!cls)return;
 document.documentElement.classList.toggle(cls,!!on);
 try{sessionStorage.setItem("rs_a11y_"+name,on?"1":"0");}catch(e){}
}
function route(raw){
 var t=norm(raw);
 extractContext(raw,t);
 /* safety first */
 if(has(t,"card number","cvv","card details","credit card","debit card","pay now","take my payment","charge my")){
  say("Stop — never share card details here or anywhere on this site. I cannot take payments. After scope and price are agreed in writing, payment is by bank transfer, crypto, or card via a secure invoice link from Iyanu. Want pricing, or WhatsApp Iyanu (with your confirmation first)?",
   [navBtn("See pricing","pricing","",true),{label:"WhatsApp Iyanu",b40:{k:"confirm-contact",channel:"whatsapp"}}],CHIPS40);
  return true;
 }
 if(has(t,"submit the form for me","submit it for me","send the form for me","fill and submit","book a flight","order food","buy this for me","send an email for me","message them for me")){
  say("I can do a lot inside this website — navigate, search, filter demos, calculate, compare, prefill forms — but I don't submit forms, send messages, pay, or act outside this site for you. You always review and press the final button yourself. What shall I prepare?",
   [{label:"Prefill my free audit",b40:{k:"qualify"},solid:true},navBtn("Open contact form","contact","audit-builder")],CHIPS40);
  return true;
 }
 if(flow&&flow.type==="qualify")return handleQualify(raw,t);
 if(has(t,"clear context","reset chat","forget that","start over","clear my answers")){
  ctx={biz:"",niche:"",goal:"",challenge:"",budget:"",timeline:"",service:"",website:"",project:""};flow=null;tour=null;pending=null;
  if(window.__rsQualification){Object.keys(window.__rsQualification).forEach(function(k){window.__rsQualification[k]="";});}
  say("Cleared. I remember nothing from this chat session now — and nothing was saved or submitted. What would you like to do?",null,CHIPS40);
  return true;
 }
 if(has(t,"what do you remember","what have i told you","my answers","remember about me")){
  say("This session only, in memory:\n\n"+contextSummary()+"\n\nSay “clear context” any time and it's gone. Nothing here is logged or submitted by me.",null,CHIPS40);
  return true;
 }
 if(has(t,"help me choose","find my fit","what do i need","recommend for me","qualify me","start audit","prepare my audit","prefill")){
  if(has(t,"prefill")&&ctx.biz){say("Ready to prefill with:\n\n"+contextSummary()+"\n\nYou review and submit yourself. Shall I?",[{label:"Yes — prefill my audit form",b40:{k:"prefill"},solid:true}],CHIPS40);return true;}
  startQualify();return true;
 }
 if(has(t,"show me around","guided tour","take a tour","tour the site","tour please")){
  tour={i:0};tourSay();return true;
 }
 if(has(t,"what can you do","your capabilities","help menu","commands","options")||t.trim()==="help"){
  say("I'm the Revenue Assistant — an automated AI assistant. Inside this website I can:\n\n• Open any page/section (“open pricing”, “take me to Launch Box”)\n• Search the site (“search for salon booking”) — 322 indexed items\n• Filter the 77 demos (“show HVAC demos up to $1,500”)\n• Open specific demos (Velvet & Blade #74, CoolComfort #75, Fix & Flourish #76, StrideWell #77…)\n• Tour you around and recommend niche-matched proof\n• Calculate estimates from your numbers (never guarantees)\n• Compare packages, demos and services\n• Prepare your Free Revenue Audit form for your review\n• Copy/share this page link, bigger text, high contrast, less motion\n• Prepare a WhatsApp/email to Iyanu — opened only after you confirm\n\nLimits: no payments or card details, no free websites/mockups, no submitting forms for you, no invented results. Projects from $250; members save 30%.",
   [{label:"Show me around",b40:{k:"tour"},solid:true},{label:"Help me choose",b40:{k:"qualify"}}],CHIPS40);
  return true;
 }
 /* accessibility */
 if(has(t,"bigger text","larger text","increase text","font bigger")){
  var on=!document.documentElement.classList.contains("rs-large-text");setToggle("text",on);
  say(on?"Larger text is on for this session. Say “normal text” to undo.":"Larger text is off.",null,CHIPS40);return true;
 }
 if(has(t,"normal text","smaller text")){setToggle("text",false);say("Text size back to normal.",null,CHIPS40);return true;}
 if(has(t,"high contrast","more contrast")){
  var on2=!document.documentElement.classList.contains("rs-high-contrast");setToggle("contrast",on2);
  say(on2?"High contrast is on for this session. Say it again to turn it off.":"High contrast is off.",null,CHIPS40);return true;
 }
 if(has(t,"reduce motion","less motion","stop animation","no animation")){
  var on3=!document.documentElement.classList.contains("rs-reduce-motion");setToggle("motion",on3);
  say(on3?"Reduced motion is on for this session.":"Reduced motion is off.",null,CHIPS40);return true;
 }
 if(has(t,"keyboard shortcut","shortcuts")){
  say("Keyboard: Alt+C opens/closes this chat, Ctrl/Cmd+K opens site search, Esc closes chat/search/menu. Every button here works with Tab + Enter.",null,CHIPS40);return true;
 }
 if(has(t,"copy link","copy this page","copy url")){
  var url=location.href;
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(url).then(function(){say("Link copied: "+url,null,CHIPS40);},function(){say("Copy this link: "+url,null,CHIPS40);});
  }else say("Copy this link: "+url,null,CHIPS40);
  return true;
 }
 if(has(t,"share this","share page","share link")){
  if(navigator.share){navigator.share({title:document.title,url:location.href}).catch(function(){});say("Share sheet opened — you choose where it goes. Nothing is sent by me.",null,CHIPS40);}
  else say("Sharing isn't supported in this browser. Copy this link instead: "+location.href,null,CHIPS40);
  return true;
 }
 /* contact with confirmation — prepare/message/contact intents first,
    so they never fall through to direct contact buttons */
 var contactIntent=has(t,"prepare","draft","write a message","write an email","message iyanu","contact iyanu","talk to iyanu","reach iyanu","chat with iyanu","whatsapp iyanu","email iyanu","mail iyanu","open whatsapp","chat on whatsapp","send email","open email","hire iyanu","contra")||
  ((has(t,"whatsapp","email","contra"))&&has(t,"message","contact","talk","reach","prepare","draft","write","send","open"));
 if(contactIntent){
  if(has(t,"contra"))askContact("contra");
  else if(has(t,"email","mail")&&!has(t,"whatsapp"))askContact("email");
  else askContact("whatsapp");
  return true;
 }
 /* calculator */
 if(has(t,"calculate","calculator","how much could","estimate my","commission","past customers,","visitors,")||(/\d/.test(t)&&has(t,"past customer","visitor","conversion","orders a week","orders per week"))){
  return calcAnswer(raw,t);
 }
 /* compare */
 if(has(t,"compare","versus"," vs ","difference between")){
  if(compareAnswer(t))return true;
 }
 /* site search */
 var searchMatch=t.match(/(?:search(?: the site)? for|find on (?:the )?site|look up)\s+(.+)/);
 if(searchMatch){
  var q=searchMatch[1].trim();
  var hits=searchSite(q);
  if(!hits.length){say("No site matches for “"+q+"” in the 322-item index. Try “salon”, “physio”, “booking”, “deposit” or “pricing” — or tell me your business type.",null,CHIPS40);return true;}
  say("Top matches for “"+q+"” from the 322-item site index. Tap one and I'll take you there:",
   hits.map(function(h){
    var scroll=h.article?("article-"+h.article):(h.scroll||"");
    return navBtn(h.title+(h.group?" · "+h.group:""),h.nav,scroll,false);
   }),CHIPS40);
  return true;
 }
 /* specific demos */
 for(var i=0;i<SPECIFIC_DEMOS.length;i++){
  var d=SPECIFIC_DEMOS[i];
  if(d[0].some(function(w){return t.indexOf(w)>-1;})){
   var acts=[{label:"Open live DEMO",href:d[2],external:true,solid:true}];
   if(d[3])acts.push(navBtn("View in Demo Library","demos","demo-card-"+d[3]));
   acts.push({label:"Help me choose",b40:{k:"qualify"}});
   say(d[1]+"\n\n"+d[4]+"\n\nIncome: capture/bookings in the moment. Retention: reminders and rebooking bring customers back. Tap to open it — it opens in a new tab so this chat stays here.",acts,CHIPS40);
   return true;
  }
 }
 /* demo filtering */
 if(has(t,"demo")&&(has(t,"show","filter","find","under","below","up to","cheap","salon","clinic","hvac","trades","restaurant","shop","physio","barber","booking","email","automation"))){
  var n2=detectNiche(t);
  var query=n2?n2.k:"";
  if(has(t,"booking"))query="booking";
  if(has(t,"email"))query="email";
  if(has(t,"automation"))query="automation";
  var priceRange="",priceText="";
  var pm=t.match(/up to \$?\s*([0-9,]+)/)||t.match(/under \$?\s*([0-9,]+)/)||
   t.match(/below \$?\s*([0-9,]+)/)||t.match(/max(?:imum)? \$?\s*([0-9,]+)/)||
   t.match(/<=\s*\$?\s*([0-9,]+)/);
  if(pm){
   var cap=parseInt(pm[1].replace(/,/g,""),10);
   priceRange="0-"+cap;
   priceText=" priced up to "+money(cap)+" (inclusive — "+money(cap)+" demos are included)";
  }
  say("Filtering the 77 labelled demos"+(query?" for “"+query+"”":"")+priceText+". Opening the Demo Library now — tap the chat button to come back and refine.",
   [navBtn("Open Demo Library","demos","demo-browse-h",true)],CHIPS40);
  if(testMode())demoFilter(query,priceRange);
  else setTimeout(function(){demoFilter(query,priceRange);},650);
  return true;
 }
 /* niche recommendation / tour entry */
 var niche=detectNiche(t);
 if(niche&&has(t,"i run","i own","we run","we are","i am","i'm","my business","for my","show me","recommend","help")){
  ctx.niche=niche.k;ctx.biz=niche.label;ctx.service=niche.service;if(!ctx.goal)ctx.goal=niche.goal;
  syncQualification("niche recommendation");pullQualification();
  var acts2=[];
  if(niche.demo)acts2.push({label:"Open "+niche.proof.split(" (")[0]+" DEMO",href:niche.demo,external:true,solid:true});
  acts2.push(navBtn("See your industry page",niche.nav,niche.scroll||""));
  acts2.push({label:"Help me choose",b40:{k:"qualify"}});
  say("For a "+niche.label+", start with "+niche.proof+" ("+niche.price+").\n\nIncome: clearer services/prices and booking/quote capture turn interest into enquiries. Retention: reminders, follow-up and re-engagement bring customers back instead of losing them quietly.\n\nWant the guided fit questions, or shall I open the proof first?",acts2,CHIPS40);
  return true;
 }
 /* navigation commands */
 if(has(t,"open ","show ","take me","go to","where is","where's","navigate","visit ")){
  for(var j=0;j<NAV_ALIASES.length;j++){
   var a=NAV_ALIASES[j];
   if(a[0].some(function(w){return t.indexOf(w)>-1;})){
    say("Opening "+a[3]+" now. Tap the chat button any time to come back — I'll remember this session's context.",
     [navBtn("Open "+a[3],a[1],a[2],true)],CHIPS40);
    goLater(a[1],a[2]);
    return true;
   }
  }
 }
 return false;
}
/* action buttons */
document.getElementById("chatMessages").addEventListener("click",function(e){
 var b=e.target.closest("[data-chat-act='b40']");if(!b)return;
 var data;try{data=JSON.parse(b.dataset.topic||"{}");}catch(err){return;}
 if(data.k==="nav")doNav(data.nav,data.scroll||"");
 else if(data.k==="qualify")startQualify();
 else if(data.k==="tour"){tour={i:0};tourSay();}
 else if(data.k==="tour-stop"){tour=null;say("Tour stopped. Ask me anything, or say “show me around” to restart.",null,CHIPS40);}
 else if(data.k==="tour-next"){
  if(!tour){tour={i:0};tourSay();return;}
  var step=TOUR[tour.i];
  tour.i++;
  doNav(step.nav,step.scroll||"");
  var reopen=function(){
   panel.hidden=false;document.body.classList.add("chat-open");
   var cb=document.getElementById("chatBtn");if(cb)cb.setAttribute("aria-expanded","true");
   if(tour.i>=TOUR.length){tour=null;say("Tour complete. Best next step: the Free Revenue Audit, or “help me choose” and I'll prepare it with you.",[{label:"Help me choose",b40:{k:"qualify"},solid:true}],CHIPS40);}
   else tourSay();
  };
  if(testMode())reopen();else setTimeout(reopen,1100);
 }
 else if(data.k==="prefill"){
  prefillAudit();flow=null;
  say("Prefilled — opening your Free Revenue Audit form. Please review every field, add your name/email/WhatsApp, tick consent, and press submit yourself. I have not submitted anything.",
   [navBtn("Open my prefilled form","contact","audit-builder",true)],CHIPS40);
  goLater("contact","audit-builder");
  setTimeout(function(){var f=document.getElementById("fName");if(f&&window.innerWidth>640)f.focus();},testMode()?50:900);
 }
 else if(data.k==="confirm-contact")askContact(data.channel||"whatsapp");
 else if(data.k==="open-contact"||data.k==="cancel-pending"){
  /* Batch 42: resolve the confirmation once — remove both buttons so only
     the final state remains, and ignore stale/double taps. */
  var row=b.closest?b.closest(".msg-actions"):null;
  if(row){
   if(row.dataset.contactResolved)return;
   row.dataset.contactResolved="1";
   row.querySelectorAll("button").forEach(function(btn){btn.disabled=true;btn.setAttribute("aria-disabled","true");});
   row.remove();
  }
  if(!pending||data.id!==pending.id)return;
  var url=pending.url;pending=null;
  if(data.k==="cancel-pending"){say("Cancelled — nothing opened, nothing sent.",null,CHIPS40);return;}
  window.open(url,"_blank","noopener");
  say("Opened for you — you review and press send there yourself. Nothing was sent by me.",null,CHIPS40);
 }
});
/* confirm before any WhatsApp/email/Contra link inside chat opens */
panel.addEventListener("click",function(e){
 var a=e.target.closest("a[href]");if(!a)return;
 var href=a.getAttribute("href")||"";
 if(/^(https:\/\/wa\.me\/|mailto:|https:\/\/contra\.com\/)/.test(href)){
  e.preventDefault();e.stopPropagation();
  var channel=href.indexOf("mailto:")===0?"email":href.indexOf("contra.com")>-1?"contra":"whatsapp";
  var prepared="";
  try{
   var u=new URL(href,location.href);
   prepared=u.searchParams.get("text")||u.searchParams.get("body")||"";
  }catch(err){}
  if(!prepared||prepared.indexOf("Hi Iyanu, I found you through the Revenue System website.")!==0){
   prepared=preparedContactText()+(prepared?"\n\n"+prepared:"");
   href=contactUrl(channel);
  }
  askContact(channel,href,prepared);
 }
},true);
/* header controls: minimise, text, contrast, motion, voice */
var head=panel.querySelector(".chat-head");
function headBtn(label,text,fn){
 var b=document.createElement("button");b.type="button";b.className="chat-tool";b.textContent=text;
 b.setAttribute("aria-label",label);b.title=label;b.addEventListener("click",fn);return b;
}
if(head){
 var tools=document.createElement("div");tools.className="chat-tools";
 tools.appendChild(headBtn("Minimise chat","–",function(){closePanel();var cb=document.getElementById("chatBtn");if(cb)cb.focus();}));
 tools.appendChild(headBtn("Toggle larger text","A+",function(){var on=!document.documentElement.classList.contains("rs-large-text");setToggle("text",on);say(on?"Larger text on.":"Larger text off.",null,CHIPS40);}));
 tools.appendChild(headBtn("Toggle high contrast","◐",function(){var on=!document.documentElement.classList.contains("rs-high-contrast");setToggle("contrast",on);say(on?"High contrast on.":"High contrast off.",null,CHIPS40);}));
 tools.appendChild(headBtn("Toggle reduced motion","◌",function(){var on=!document.documentElement.classList.contains("rs-reduce-motion");setToggle("motion",on);say(on?"Reduced motion on.":"Reduced motion off.",null,CHIPS40);}));
 var close=document.getElementById("chatClose");
 if(close)head.insertBefore(tools,close);else head.appendChild(tools);
}
var form=document.getElementById("chatForm");
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(form&&SR){
 var mic=document.createElement("button");mic.type="button";mic.className="chat-mic";
 mic.setAttribute("aria-label","Voice input — your browser will ask permission; nothing is recorded or stored by this site");
 mic.title="Voice input (browser permission; not recorded or stored)";
 mic.textContent="🎙";
 mic.addEventListener("click",function(){
  try{
   var rec=new SR();rec.lang="en-US";rec.interimResults=false;
   mic.textContent="●";mic.setAttribute("aria-pressed","true");
   rec.onresult=function(ev){
    var text=ev.results[0][0].transcript;input.value=text;mic.textContent="🎙";mic.removeAttribute("aria-pressed");input.focus();
   };
   rec.onerror=function(){mic.textContent="🎙";mic.removeAttribute("aria-pressed");say("Voice input didn't work just now — typing works as normal. Nothing was recorded or stored.",null,CHIPS40);};
   rec.onend=function(){mic.textContent="🎙";mic.removeAttribute("aria-pressed");};
   rec.start();
  }catch(err){say("Voice input isn't available in this browser — typing works as normal.",null,CHIPS40);}
 });
 form.insertBefore(mic,form.querySelector(".chat-send"));
}
if(input)input.placeholder="Ask or tell me: “open pricing”, “show HVAC demos”…";
var status=panel.querySelector(".chat-status");
if(status)status.innerHTML="<span class=\"on\">● Online</span> · Automated AI assistant — acts inside this site, Iyanu replies personally";
/* restore session accessibility toggles */
["text","contrast","motion"].forEach(function(name){
 try{if(sessionStorage.getItem("rs_a11y_"+name)==="1")setToggle(name,true);}catch(e){}
});
/* chat-open class: keeps Remi from overlapping the panel */
new MutationObserver(function(){
 document.body.classList.toggle("chat-open",!panel.hidden);
}).observe(panel,{attributes:true,attributeFilter:["hidden"]});
document.addEventListener("keydown",function(e){
 if(e.altKey&&e.key.toLowerCase()==="c"){
  e.preventDefault();
  var cb=document.getElementById("chatBtn");if(cb)cb.click();
 }
});
/* action layer first; original intent engine is the fallback.
   The scoped sendChat adds the user bubble, then calls this hook. */
window.__rsChat40Route=route;
window.__rsChat40={route:route,context:function(){return ctx;},search:searchSite,
 reset:function(){ctx={biz:"",niche:"",goal:"",challenge:"",budget:"",timeline:"",service:"",website:"",project:""};flow=null;tour=null;pending=null;
  if(window.__rsQualification){Object.keys(window.__rsQualification).forEach(function(k){window.__rsQualification[k]="";});}}};
})();

window.rsTrack=rsTrack;

/* Batch 48: progressive audit form + analytics events (additive).
   Step 1 essentials only; every existing field/payload key preserved,
   step-2 details optional. No auto-submit; consent + honeypot + fill-time. */
(function(){
"use strict";
var builder=document.querySelector("#audit-builder .builder");
if(!builder||builder.dataset.b48)return;
builder.dataset.b48="1";
function $(id){return document.getElementById(id);}
function fieldOf(id){var el=$(id);return el?el.closest(".field"):null;}
var step1=document.createElement("div");step1.className="b48-step1";
var note=document.createElement("p");note.className="b48-step-note";
note.textContent="Step 1 of 2 — the essentials (about a minute). Details are optional in step 2.";
step1.appendChild(note);
var details=document.createElement("details");details.className="b48-details";details.id="auditStep2";
var sum=document.createElement("summary");sum.textContent="Step 2 (optional) — project details that sharpen your audit";
details.appendChild(sum);
var firstRow=builder.querySelector(".field-row");
builder.insertBefore(step1,firstRow);
builder.insertBefore(details,$("aError"));
["fName","fBiz","fSite"].forEach(function(id){var f=fieldOf(id);if(f)step1.appendChild(f);});
/* contact choice: email OR WhatsApp, both inputs preserved */
var toggle=document.createElement("div");toggle.className="b48-contact-toggle";toggle.setAttribute("role","group");
toggle.setAttribute("aria-label","How should Iyanu reply?");
var mode="whatsapp";
[["whatsapp","Reply on WhatsApp"],["email","Reply by email"]].forEach(function(pair){
 var b=document.createElement("button");b.type="button";b.className="b48-chip";
 b.textContent=pair[1];b.dataset.b48Mode=pair[0];
 b.setAttribute("aria-pressed",pair[0]===mode?"true":"false");
 b.addEventListener("click",function(){mode=pair[0];
  toggle.querySelectorAll(".b48-chip").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.b48Mode===mode?"true":"false");});
  if(window.rsTrack)rsTrack("audit_contact_mode",{mode:mode});
 });
 toggle.appendChild(b);
});
step1.appendChild(toggle);
["fPhone","fEmail"].forEach(function(id){var f=fieldOf(id);if(f)step1.appendChild(f);});
var lp=document.querySelector('label[for="fPhone"]');if(lp)lp.textContent="WhatsApp number";
var le=document.querySelector('label[for="fEmail"]');if(le)le.textContent="Email";
var lb=document.querySelector('label[for="fBiz"]');if(lb)lb.textContent="Business name";
/* biggest challenge tap choices sync the existing select */
var painField=fieldOf("fPain");
if(painField){
 step1.appendChild(painField);
 var chips=document.createElement("div");chips.className="b48-chips";
 ["Customers buy once and never return","Not enough leads / enquiries","Website doesn't convert visitors","Missed follow-ups and enquiries","Slow or outdated website","No email marketing / retention system"].forEach(function(v){
  var b=document.createElement("button");b.type="button";b.className="b48-chip";b.textContent=v;
  b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(){
   $("fPain").value=v;
   chips.querySelectorAll(".b48-chip").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
   $("fPain").dispatchEvent(new Event("change",{bubbles:true}));
  });
  chips.appendChild(b);
 });
 painField.appendChild(chips);
}
/* consent + honeypot */
var consentWrap=document.createElement("label");consentWrap.className="b48-consent";
consentWrap.innerHTML='<input type="checkbox" id="fConsent"><span>By sending, you consent to Iyanu saving these details privately and contacting you about your free audit and relevant follow-ups. No spam; reply stop to opt out, or ask for deletion, any time. *</span>';
step1.appendChild(consentWrap);
var hp=document.createElement("div");hp.className="hp-field";hp.setAttribute("aria-hidden","true");
hp.innerHTML='<label>Leave this field empty<input type="text" id="fHoneypot" name="company_website" tabindex="-1" autocomplete="off"></label>';
step1.appendChild(hp);
var firstTouch=0,started=false;
builder.addEventListener("focusin",function(){
 if(!firstTouch)firstTouch=Date.now();
 if(!started){started=true;if(window.rsTrack)rsTrack("audit_form_start",{location:"audit-builder"});}
});
details.addEventListener("toggle",function(){
 if(details.open&&window.rsTrack)rsTrack("audit_step2_open",{location:"audit-builder"});
});
/* remaining existing fields -> optional step 2 (nothing removed) */
["fService","fProject","fIndustry","fBudget","fTimeline","fGoal","fMsg"].forEach(function(id){
 var f=fieldOf(id);if(f)details.appendChild(f);
});
[["fService","Service you need (optional)"],["fProject","Project description (optional)"],
 ["fIndustry","Industry (optional)"],["fBudget","Budget range (optional)"],
 ["fTimeline","When do you want this working? (optional)"],["fGoal","Main goal (optional)"]
].forEach(function(pair){
 var l=document.querySelector('label[for="'+pair[0]+'"]');if(l)l.textContent=pair[1];
 var el=$(pair[0]);if(el)el.removeAttribute("required");
});
var previewLabel=builder.querySelector('label[for="preview"]');
if(previewLabel)details.appendChild(previewLabel);
if($("preview"))details.appendChild($("preview"));
builder.querySelectorAll(".builder-actions").forEach(function(a){
 if(a.querySelector("#sendBtn"))details.appendChild(a);
});
/* preselection / chat prefill: open step 2 when it already holds values */
function syncStep2(){
 var filled=["fService","fProject","fIndustry","fBudget","fTimeline","fGoal","fMsg"].some(function(id){
  var el=$(id);return el&&el.value&&el.value.trim();});
 if(filled)details.open=true;
}
document.addEventListener("click",function(e){
 if(e.target.closest("[data-nav='contact'],[data-audit-source]"))setTimeout(syncStep2,350);
});
setTimeout(syncStep2,600);
/* pure lead builder (mock-testable): same payload keys as before */
window.__rs48Lead=function(v){
 var svc=v.service||"Free Revenue Audit";
 var proj=v.project||("Biggest challenge: "+v.challenge+". Please review what would help first.");
 return {source:"Free Revenue Audit request",name:v.name,email:v.email||"",phone:v.phone||"",
  biz:v.biz||v.site||"Not stated",site:v.site||"",
  industry:(v.industry||"Not stated")+" · Service: "+svc+" · Project: "+proj.slice(0,500)+
   " · Goal: "+(v.goal||"Not stated")+(v.msg?" · "+v.msg.slice(0,300):"")+
   " · Reply by: "+v.mode,
  challenge:v.challenge,revenue:"Prefer not to say",help:[svc],need:proj,
  budget:v.budget||"Not sure yet",timeline:v.timeline||"Not stated",
  interest:v.interest||"Free Revenue Audit"};
};
/* replace submit handler: essentials-only validation */
var oldBtn=$("auditSubmit");
var btn=oldBtn.cloneNode(true);oldBtn.parentNode.replaceChild(btn,oldBtn);
btn.textContent="Get my free Revenue Audit →";
btn.setAttribute("data-analytics","cta_free_audit");
btn.setAttribute("data-analytics-location","audit-form");
btn.addEventListener("click",function(){
 var name=$("fName").value.trim(),biz=$("fBiz").value.trim(),site=$("fSite").value.trim();
 var email=$("fEmail").value.trim(),phone=$("fPhone").value.trim(),pain=$("fPain").value;
 var contactOk=mode==="email"?validEmail(email):phone.replace(/[^0-9]/g,"").length>=7;
 var missing=window.__rs49Missing({name:name,biz:biz,site:site,contactOk:contactOk,mode:mode,pain:pain,consent:$("fConsent").checked});
 if(missing.length){
  $("aError").textContent="Still needed: "+missing.join(", ")+".";
  var bad=!name?$("fName"):!(biz||site)?$("fBiz"):!contactOk?(mode==="email"?$("fEmail"):$("fPhone")):!pain?$("fPain"):$("fConsent");
  if(bad)bad.focus();
  if(window.rsTrack)rsTrack("audit_form_error",{location:"audit-builder"});
  return;
 }
 $("aError").textContent="";
 var lead=window.__rs48Lead({name:name,biz:biz,site:site,email:email,phone:phone,mode:mode,
  challenge:pain,service:$("fService").value,project:$("fProject").value.trim(),
  industry:$("fIndustry").value.trim(),budget:$("fBudget").value,timeline:$("fTimeline").value,
  goal:$("fGoal").value,msg:$("fMsg").value.trim(),interest:window.__rsInterest||"Free Revenue Audit"});
 var flags=[];
 if($("fHoneypot").value.trim())flags.push("honeypot filled");
 if(firstTouch&&Date.now()-firstTouch<2000)flags.push("submitted "+(Date.now()-firstTouch)+"ms after first input");
 if(flags.length)lead.spamFlag=flags.join("; ");
 markEntered(lead);
 auditWelcome("Your Free Revenue Audit request is on its way — Iyanu reviews your website, visibility, conversion path and retention, then replies with one clear next step.");
 $("aWhatsApp").href=leadWhatsApp("Hi Iyanu, I just requested my Free Revenue Audit on the Revenue System site.",lead);
 if(window.rsTrack)rsTrack("audit_form_submit",{location:"audit-builder",mode:mode,step2:details.open?"open":"closed"});
 sendLead(lead,$("aSaveMsg"),null,$("aWhatsApp"),$("sendBtn"));
});
})();


/* Batch 49: audit validation names only what is missing */
window.__rs49Missing=function(v){
 var m=[];
 if(!v.name)m.push("your name");
 if(!(v.biz||v.site))m.push("your business or website");
 if(!v.contactOk)m.push(v.mode==="email"?"a valid email":"a WhatsApp number");
 if(!v.pain)m.push("your biggest challenge");
 if(!v.consent)m.push("tick the consent box");
 return m;
};

/* Batch 49: WhatsApp standard-opening normaliser (additive).
   Every wa.me prefill begins exactly with the standard opening, then context.
   Runs on load and for dynamically added links; sends nothing. */
(function(){
"use strict";
var STD="Hi Iyanu, I found you through the Revenue System website.";
function waText(msg){
 var t=String(msg||"").trim();
 if(t.indexOf(STD)===0)return t.replace(/(^|[^.])\.\.(?!\.)/g,"$1.");
 t=t.replace(/^(hi|hello|bonjour)\s+iyanu\s*[,!.]?\s*/i,"");
 t=t.replace(/^i found you through the revenue system website\.?\s*/i,"");
 t=t.replace(/^i found your revenue system site\.?\s*/i,"");
 if(t)t=t.charAt(0).toUpperCase()+t.slice(1);
 return (STD+(t?" "+t:"")).replace(/(^|[^.])\.\.(?!\.)/g,"$1.");
}
window.__rs49WaText=waText;
function fix(a){
 try{
  var u=new URL(a.href);
  if(u.hostname!=="wa.me")return;
  var next=waText(u.searchParams.get("text")||"");
  if(u.searchParams.get("text")!==next){u.searchParams.set("text",next);a.href=u.toString();}
 }catch(e){}
}
function sweep(root){
 (root||document).querySelectorAll('a[href*="wa.me/"]').forEach(fix);
}
sweep(document);
if("MutationObserver" in window){
 new MutationObserver(function(muts){
  muts.forEach(function(m){
   m.addedNodes.forEach(function(n){
    if(n.nodeType!==1)return;
    if(n.matches&&n.matches('a[href*="wa.me/"]'))fix(n);
    if(n.querySelectorAll)sweep(n);
   });
   if(m.type==="attributes"&&m.target.matches&&m.target.matches('a[href*="wa.me/"]'))fix(m.target);
  });
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["href"]});
}
})();

/* Batch 52: curated-proof Real/DEMO/Concept filter (progressive, no data loss) */
(function(){var btns=document.querySelectorAll("[data-b52-filter]");if(!btns.length)return;
var cards=document.querySelectorAll("#curated-proof .b49-card[data-proof-type]");
var count=document.getElementById("b52ProofCount");
btns.forEach(function(btn){btn.addEventListener("click",function(){
var f=btn.getAttribute("data-b52-filter"),shown=0;
btns.forEach(function(b){b.setAttribute("aria-pressed",b===btn?"true":"false")});
cards.forEach(function(c){var show=f==="all"||c.getAttribute("data-proof-type")===f;c.hidden=!show;if(show)shown++});
if(count)count.textContent=f==="all"?"Showing all "+shown+" starting points.":"Showing "+shown+" "+btn.textContent.trim().replace(/\s*\(\d+\)$/,"").toLowerCase()+" starting point"+(shown===1?"":"s")+".";
try{document.dispatchEvent(new CustomEvent("rs:analytics",{detail:{event:"curated_proof_filter",filter:f,shown:shown}}))}catch(e){}
})})})();

/* Batch 53: Remi/Magnetic proof-path suppression — never obscure proof cards.
   Buyer paths work/case-studies/proof-by-service/demos are excluded pages,
   and on the homepage Remi delays while curated proof / proof wall is in view. */
window.__rs53ProofVisible=function(){
 var els=document.querySelectorAll("#curated-proof,.proof-wall,.b49-proof");
 for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect();
  if(r.bottom>80&&r.top<(window.innerHeight||800)-80&&r.width>0)return true;}
 return false;};

/* Batch 55: industry Audit CTA prefill (session-only) + Remi suppression
   while hero/founder/proof is in view on Home/About. Nothing submitted. */
(function(){"use strict";
var KEY="rs_industry_prefill_v1";
function $(id){return document.getElementById(id);}
function apply(p){
 if(!p)return false;
 var map=[["fIndustry",p.industry],["fService",p.service],["fProject",p.project],["fPain",p.challenge]];
 var any=false;
 map.forEach(function(pair){var el=$(pair[0]);if(el&&pair[1]){el.value=pair[1];any=true;
  el.dispatchEvent(new Event("change",{bubbles:true}));}});
 /* sync progressive-form challenge chips */
 document.querySelectorAll(".b48-chips .b48-chip").forEach(function(c){
  c.setAttribute("aria-pressed",c.textContent===p.challenge?"true":"false");});
 var d=$("auditStep2");if(d&&any)d.open=true;
 if(typeof refreshBuilder==="function")try{refreshBuilder();}catch(e){}
 return any;
}
window.__rs55ApplyIndustryPrefill=apply;
document.addEventListener("click",function(e){
 var a=e.target.closest?e.target.closest("[data-audit-industry]"):null;
 if(!a)return;
 var p={industry:a.dataset.auditIndustry||"",service:a.dataset.auditService||"",
  challenge:a.dataset.auditChallenge||"",project:a.dataset.auditProject||"",
  source:a.dataset.analyticsLocation||"industry"};
 try{sessionStorage.setItem(KEY,JSON.stringify(p));}catch(err){}
 if(window.rsSetInterest)window.rsSetInterest("Industry landing — "+p.industry,
  p.project+" (Source: "+p.source+")");
 setTimeout(function(){apply(p);},120);
 setTimeout(function(){apply(p);},450);
},true);
/* restore within the same session only (never localStorage) */
try{var saved=JSON.parse(sessionStorage.getItem(KEY)||"null");
 if(saved)setTimeout(function(){apply(saved);},700);}catch(e){}
/* Remi: delay while hero, founder or proof is in view on Home/About.
   The Batch 38 loader calls window.__rs53ProofVisible() dynamically and
   retries every 15s, so widening this predicate delays, never cancels. */
var prevVisible=window.__rs53ProofVisible;
window.__rs55SuppressVisible=function(){
 var page=(location.hash.replace("#","").split("/")[0]||"home");
 if(page!=="home"&&page!=="about"&&page!=="")return false;
 var els=document.querySelectorAll(
  ".hero,#start-by-business,.b48-founder,#curated-proof,.proof-wall,.b49-proof,"+
  "#industry-landings,#founder-message,#founder-gallery,#founder-story");
 for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect();
  if(r.width>0&&r.bottom>80&&r.top<(window.innerHeight||800)-80)return true;}
 return false;
};
window.__rs53ProofVisible=function(){
 return window.__rs55SuppressVisible()||(prevVisible?prevVisible():false);
};
})();

/* Batch 56: search always opens fresh — a previous filtered query and its
   result count must not persist into the next open. */
(function(){"use strict";
function clearSearch(){var i=document.getElementById("searchInput");if(i&&i.value)i.value="";}
document.addEventListener("click",function(e){
 var t=e.target;
 if(t&&t.closest&&t.closest("#searchOpen"))clearSearch();
},true);
document.addEventListener("keydown",function(e){
 if((e.ctrlKey||e.metaKey)&&String(e.key||"").toLowerCase()==="k")clearSearch();
},true);
window.__rs56ClearSearch=clearSearch;
})();

/* Batch 57: salon in the main sidebar industry list + audit-delivery search entry. */
(function(){"use strict";
function addSalon(){
 var nav=document.getElementById("sideNav");if(!nav)return;
 if(nav.querySelector('[data-scroll="industry-salon-barber"]'))return;
 var a=document.createElement("a");
 a.href="#home/industry-salon-barber";a.dataset.nav="home";a.dataset.scroll="industry-salon-barber";
 a.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 7.9 20 19M8.1 16.1 20 5"/></svg>For Salons & Barbers';
 var anchor=nav.querySelector('[data-nav="cliniques-fr"]')||nav.querySelector('[data-nav="clinics"]');
 if(anchor&&anchor.nextSibling)nav.insertBefore(a,anchor.nextSibling);
 else if(anchor)nav.appendChild(a);else nav.appendChild(a);
}
addSalon();if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addSalon);window.addEventListener("load",addSalon);setTimeout(addSalon,600);
if(window.SEARCH_INDEX&&!window.SEARCH_INDEX.some(function(it){return it.scroll==="audit-delivery";})){
 window.SEARCH_INDEX.push({group:"Pages",title:"What happens next — audit delivery",
  desc:"After you send the Free Revenue Audit form: safe-hands confirmation, Iyanu reviews personally, your audit delivered on WhatsApp or email, then your choice of next step. No invented response-time promise.",
  nav:"contact",scroll:"audit-delivery",boost:6,
  keys:"audit delivery what happens next after form send submit free revenue audit delivered whatsapp email confirmation personal review next step sample audit qualified fast lane"});
}
window.__rs57SalonNav=addSalon;
})();

/* Batch 64: video search entries + Repositories grid follows the
   portfolio filter. Additive; runs after index/cards are built. */
(function(){
 var cards=Array.prototype.slice.call(document.querySelectorAll("#vidGrid .vid"));
 cards.forEach(function(c,i){if(!c.id)c.id="video-card-"+(i+1);c.style.scrollMarginTop="92px";});
 if(window.SEARCH_INDEX&&window.VIDEOS){
  window.VIDEOS.forEach(function(v,i){
   if(window.SEARCH_INDEX.some(function(it){return it.title===v.title;}))return;
   window.SEARCH_INDEX.push({group:"Video Library",title:v.title,desc:v.desc||"",
    nav:"videos",scroll:"video-card-"+(i+1),
    keys:(v.title+" "+(v.desc||"")+" video demo faceless ugc commercial ad watch play").toLowerCase()});
  });
 }
 var grid=document.getElementById("repoGrid");if(!grid)return;
 var repos=Array.prototype.slice.call(grid.querySelectorAll(".repo"));
 function typesFor(cat){cat=(cat||"").toLowerCase();
  if(cat.indexOf("ai video")!==-1||cat.indexOf("automated youtube")!==-1)return "ai-video";
  if(cat.indexOf("social media")!==-1)return "ai-video automations";
  if(cat.indexOf("branding")!==-1)return "branding";
  if(cat.indexOf("automation")!==-1)return "automations";
  if(cat.indexOf("ui")!==-1&&cat.indexOf("motion")!==-1)return "ui-motion websites";
  if(cat.indexOf("styles i can build")!==-1)return "capability websites";
  return "websites";}
 repos.forEach(function(r){
  var meta=r.querySelector(".repo-meta span");
  r.dataset.workType=typesFor(meta?meta.textContent:"");
  r.dataset.workText=(r.textContent||"").toLowerCase().replace(/\s+/g," ");
 });
 var count=document.getElementById("repoCount");
 var labels={"all":"All work","websites":"Websites","automations":"Automations",
  "ai-video":"AI Video","branding":"Branding","ui-motion":"UI / Motion",
  "capability":"Capability / Inspiration"};
 var order=["all","websites","automations","ai-video","branding","ui-motion","capability"];
 function applyRepos(){
  var btns=Array.prototype.slice.call(document.querySelectorAll("#workFilters .filter"));
  var active="all";
  btns.forEach(function(b,i){if(b.getAttribute("aria-pressed")==="true")active=order[i]||"all";});
  var s=document.getElementById("workSearch");
  var q=s?s.value.trim().toLowerCase():"",shown=0;
  repos.forEach(function(r){
   var ok=(active==="all"||(" "+r.dataset.workType+" ").indexOf(" "+active+" ")!==-1)&&
          (!q||r.dataset.workText.indexOf(q)!==-1);
   r.hidden=!ok;if(ok)shown++;
  });
  if(count)count.textContent="Repository cards below follow the same filter: showing "+
   shown+" of "+repos.length+(active!=="all"?" in "+labels[active]:"")+
   (q?' matching "'+s.value.trim()+'"':"")+".";
 }
 document.querySelectorAll("#workFilters .filter").forEach(function(b){
  b.addEventListener("click",function(){setTimeout(applyRepos,0);});});
 var ws=document.getElementById("workSearch");
 if(ws)ws.addEventListener("input",applyRepos);
 var wc=document.getElementById("workClear");
 if(wc)wc.addEventListener("click",function(){setTimeout(applyRepos,0);});
 applyRepos();
})();

/* Batch 65 audit: dynamic industry challenge options in the single
   progressive audit form + landing-page audit prefill (query params,
   session-only) + Revenue Assistant self-demo opener. Additive;
   payload keys and generic challenge values preserved. */
(function(){
"use strict";
var GENERIC=["Customers buy once and never return","Not enough leads / enquiries",
 "Website doesn't convert visitors","Missed follow-ups and enquiries",
 "Slow or outdated website","No email marketing / retention system",
 "Need content, videos or social media","Other"];
var BY_INDUSTRY=[
 [/clinic|physio|rehab|dental|health|medical|aesthetic|skin/i,
  ["Missed calls while treating patients","No-shows and late cancellations",
   "Discharged patients never return","Enquiries answered too slowly"]],
 [/fitness|coach|gym|trainer/i,
  ["Clients finish a block and disappear","Enquiries never convert to assessments",
   "No renewal reminders before blocks end","Proof and testimonials not shown"]],
 [/salon|barber|beauty|tattoo|nail/i,
  ["Chairs empty between regulars","No-shows eating the day",
   "Regulars drift and never rebook","Retail never sells"]],
 [/trades|hvac|plumb|electric|roof|builder|construction|home service/i,
  ["Estimates sent and never chased","Quote requests answered too late",
   "Maintenance customers drift away","Emergency callers ring the next number"]],
 [/professional|law|legal|account|consult|agency|local/i,
  ["Enquiries scattered across inboxes","Follow-up depends on memory",
   "Happy clients never asked for reviews","Past clients never contacted again"]],
 [/ecommerce|shop|store|retail/i,
  ["Carts abandoned with no follow-up","Buyers never purchase a second time",
   "No win-back for lapsed customers","Product pages do not convert"]],
 [/restaurant|cafe|hospitality|hotel/i,
  ["Tables empty on quiet days","Guests book once and never return",
   "No direct-booking path","Reviews unanswered"]]];
function challengesFor(industry){
 var extra=[];
 for(var i=0;i<BY_INDUSTRY.length;i++){
  if(BY_INDUSTRY[i][0].test(industry||"")){extra=BY_INDUSTRY[i][1];break;}
 }
 return extra.concat(GENERIC.filter(function(g){return extra.indexOf(g)===-1;}));
}
window.__rs66ChallengesFor=challengesFor;
function $(id){return document.getElementById(id);}
function rebuild(){
 var ind=$("fIndustry"),pain=$("fPain");
 if(!ind||!pain)return;
 var opts=challengesFor(ind.value),keep=pain.value;
 pain.innerHTML='<option value="">Choose one…</option>'+opts.map(function(o){
  return '<option'+(o===keep?' selected':'')+'>'+o.replace(/</g,"&lt;")+'</option>';
 }).join("");
 if(keep&&opts.indexOf(keep)===-1){
  var o=document.createElement("option");o.textContent=keep;o.selected=true;pain.appendChild(o);
 }
 var chips=document.querySelector(".b48-chips");
 if(chips){
  chips.innerHTML="";
  opts.slice(0,6).forEach(function(v){
   var b=document.createElement("button");b.type="button";b.className="b48-chip";
   b.textContent=v;b.setAttribute("aria-pressed",pain.value===v?"true":"false");
   b.addEventListener("click",function(){
    pain.value=v;
    chips.querySelectorAll(".b48-chip").forEach(function(x){
     x.setAttribute("aria-pressed",x===b?"true":"false");});
    pain.dispatchEvent(new Event("change",{bubbles:true}));
   });
   chips.appendChild(b);
  });
 }
}
window.__rs66RebuildChallenges=rebuild;
var ind=$("fIndustry");
if(ind){
 if(!ind.getAttribute("list")){
  var dl=document.createElement("datalist");dl.id="rsIndustryList";
  ["Clinic / physiotherapy","Fitness coaching","Salon / barber","Trades / HVAC",
   "Professional / local services","Ecommerce / retail","Restaurant / hospitality",
   "SaaS / tech","Creators / media","Other"].forEach(function(v){
   var o=document.createElement("option");o.value=v;dl.appendChild(o);});
  document.body.appendChild(dl);ind.setAttribute("list","rsIndustryList");
 }
 ind.addEventListener("input",rebuild);
 ind.addEventListener("change",rebuild);
}
document.addEventListener("click",function(e){
 var a=e.target.closest?e.target.closest("[data-audit-industry]"):null;
 if(a)setTimeout(rebuild,500);
 var chat=e.target.closest?e.target.closest("[data-open-chat]"):null;
 if(chat){var cb=$("chatBtn");if(cb)cb.click();}
},true);
/* landing-page prefill: ?industry=&service=&challenge=&project= (session-only) */
try{
 var q=new URLSearchParams(location.search);
 if(q.get("industry")||q.get("project")){
  var p={industry:q.get("industry")||"",service:q.get("service")||"",
   challenge:q.get("challenge")||"",project:q.get("project")||"",
   source:"landing-page"};
  try{sessionStorage.setItem("rs_industry_prefill_v1",JSON.stringify(p));}catch(e){}
  var apply=function(){
   if(window.__rs55ApplyIndustryPrefill)window.__rs55ApplyIndustryPrefill(p);
   rebuild();
   var pain=$("fPain");
   if(pain&&p.challenge)pain.value=p.challenge;
   document.querySelectorAll(".b48-chips .b48-chip").forEach(function(c){
    c.setAttribute("aria-pressed",c.textContent===p.challenge?"true":"false");});
  };
  setTimeout(apply,800);setTimeout(apply,1600);
 }
}catch(e){}
setTimeout(rebuild,900);
})();
