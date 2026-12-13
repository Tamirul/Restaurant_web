/* Saffron & Smoke — app engine. Static-first SPA, hash routing.
   Demo data lives in localStorage; payments are UI-only (no real money moves).
   Passwords are SHA-256 hashed with per-user salt via crypto.subtle. */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem('ss_'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){localStorage.setItem('ss_'+k,JSON.stringify(v))}};
let prefs=Object.assign({lang:'en',theme:'light',currency:'BDT'},store.get('prefs',{}));
let cart=store.get('cart',{}); // {dishId:qty}
const bn=()=>prefs.lang==='bn';
const L=(en,bnTxt)=>bn()?bnTxt:en;
const USD_RATE=110;
function money(bdt){const v=prefs.currency==='USD'?bdt/USD_RATE:bdt;
  return prefs.currency==='USD'?'$'+v.toFixed(2):'৳'+Math.round(v).toLocaleString('en-IN');}
const T={
 home:['Home','হোম'],menu:['Menu','মেনু'],offers:['Offers','অফার'],gallery:['Gallery','গ্যালারি'],
 reviews:['Reviews','রিভিউ'],news:['News','সংবাদ'],about:['About','আমাদের সম্পর্কে'],branches:['Branches','শাখা'],
 contact:['Contact','যোগাযোগ'],faq:['FAQ','জিজ্ঞাসা'],gift:['Gift Cards','গিফট কার্ড'],booking:['Book a Table','টেবিল বুকিং'],
 cart:['Cart','কার্ট'],checkout:['Checkout','চেকআউট'],login:['Login','লগইন'],signup:['Sign Up','সাইন আপ'],
 account:['My Account','আমার অ্যাকাউন্ট'],myorders:['My Orders','আমার অর্ডার'],loyalty:['Loyalty Points','লয়্যালটি পয়েন্ট'],
 admin:['Admin','অ্যাডমিন'],logout:['Logout','লগআউট'],orderNow:['Order Now','এখনই অর্ডার করুন'],
 viewMenu:['View Menu','মেনু দেখুন'],add:['Add','যোগ করুন'],added:['Added to cart','কার্টে যোগ হয়েছে'],
 search:['Search dishes…','খাবার খুঁজুন…'],all:['All','সব'],veg:['Veg','নিরামিষ'],nonveg:['Non-veg','আমিষ'],
 spicy:['Spicy','ঝাল'],halal:['Halal','হালাল'],popular:['Popular','জনপ্রিয়'],isNew:['New','নতুন'],
 off:['OFF','ছাড়'],mins:['min','মিনিট'],reviewsWord:['reviews','রিভিউ'],
 heroTitle:['Every cuisine. <span class="grad">Every hour.</span>','সব ধরনের খাবার। <span class="grad">সারাক্ষণ।</span>'],
 heroLead:['156 dishes across 12 cuisines in Dhaka — Bengali classics, biryani, Chinese, Thai, seafood and more. Open 24 hours, delivered hot or ready for pickup.',
  'ঢাকায় ১২ ধরনের রান্নার ১৫৬টি খাবার — বাঙালি খাবার, বিরিয়ানি, চাইনিজ, থাই, সামুদ্রিক খাবারসহ আরও অনেক কিছু। ২৪ ঘণ্টা খোলা, গরম ডেলিভারি বা পিকআপ।'],
 open24:['Open 24 Hours','২৪ ঘণ্টা খোলা'],dishes:['Dishes','খাবার'],cuisines:['Cuisines','রান্নার ধরন'],
 rating:['Avg. Rating','গড় রেটিং'],branchesWord:['Branches','শাখা'],
 categories:['Explore Cuisines','রান্নার ধরন দেখুন'],categoriesSub:['Twelve kitchens under one roof — tap a cuisine to see its dishes.','এক ছাদের নিচে বারোটি রান্নাঘর — খাবার দেখতে একটি ধরনে ক্লিক করুন।'],
 featured:['Chef’s Favourites','শেফের পছন্দ'],featuredSub:['Our most-loved dishes, rated by real guests.','অতিথিদের সবচেয়ে প্রিয় খাবার।'],
 daily:['Daily Special & Combos','আজকের স্পেশাল ও কম্বো'],dailySub:['Fresh deals every day. When the timer ends, tomorrow’s special begins.','প্রতিদিন নতুন অফার। টাইমার শেষ হলে আগামীকালের স্পেশাল শুরু।'],
 endsIn:['Today’s special ends in','আজকের স্পেশাল শেষ হতে বাকি'],hours:['Hours','ঘণ্টা'],minutes:['Minutes','মিনিট'],seconds:['Seconds','সেকেন্ড'],
 why:['Why Saffron & Smoke','কেন স্যাফরন অ্যান্ড স্মোক'],testimonials:['Guests Love Us','অতিথিরা আমাদের ভালোবাসেন'],
 newsletter:['Get offers by email','ইমেইলে অফার পান'],newsletterSub:['Daily specials and member-only deals, once a week. No spam.','সাপ্তাহিক স্পেশাল ও মেম্বার অফার। স্প্যাম নয়।'],
 subscribe:['Subscribe','সাবস্ক্রাইব'],subscribed:['Subscribed! Welcome to the table.','সাবস্ক্রাইব হয়েছে! স্বাগতম।'],
 emailPh:['Your email address','আপনার ইমেইল ঠিকানা'],
 filters:['Filters','ফিল্টার'],maxPrice:['Max price','সর্বোচ্চ দাম'],minRating:['Min rating','সর্বনিম্ন রেটিং'],
 sortBy:['Sort by','সাজান'],sortPop:['Most popular','সবচেয়ে জনপ্রিয়'],sortPriceLow:['Price: low to high','দাম: কম থেকে বেশি'],
 sortPriceHigh:['Price: high to low','দাম: বেশি থেকে কম'],sortRating:['Highest rated','সর্বোচ্চ রেটিং'],sortName:['Name A–Z','নাম A–Z'],
 offersOnly:['Offers only','শুধু অফার'],newOnly:['New only','শুধু নতুন'],popularOnly:['Popular only','শুধু জনপ্রিয়'],
 halalOnly:['Halal only','শুধু হালাল'],vegOnly:['Veg only','শুধু নিরামিষ'],maxSpicy:['Max spice','সর্বোচ্চ ঝাল'],
 results:['dishes found','টি খাবার পাওয়া গেছে'],noResults:['No dishes match those filters.','এই ফিল্টারে কোনো খাবার নেই।'],
 clearFilters:['Clear filters','ফিল্টার মুছুন'],
 yourCart:['Your Cart','আপনার কার্ট'],cartEmpty:['Your cart is hungry and empty.','আপনার কার্ট খালি।'],
 subtotal:['Subtotal','উপমোট'],deliveryFee:['Delivery fee','ডেলিভারি ফি'],discount:['Discount','ছাড়'],
 total:['Total','মোট'],promo:['Promo code (try SAFFRON10)','প্রোমো কোড (SAFFRON10 চেষ্টা করুন)'],apply:['Apply','প্রয়োগ'],
 promoOk:['Promo applied!','প্রোমো প্রয়োগ হয়েছে!'],promoBad:['That code is not valid.','কোডটি সঠিক নয়।'],
 proceed:['Proceed to Checkout','চেকআউটে যান'],continueShopping:['Continue shopping','কেনাকাটা চালিয়ে যান'],
 delivery:['Delivery','ডেলিভারি'],pickup:['Pickup','পিকআপ'],branch:['Branch','শাখা'],
 name:['Full name','পুরো নাম'],phone:['Phone','ফোন'],address:['Delivery address','ডেলিভারির ঠিকানা'],
 notes:['Order notes (optional)','অর্ডারের নোট (ঐচ্ছিক)'],payment:['Payment method','পেমেন্ট মাধ্যম'],
 cash:['Cash on delivery / pickup','ক্যাশ অন ডেলিভারি / পিকআপ'],mobileBank:['Mobile banking (bKash / Nagad)','মোবাইল ব্যাংকিং (বিকাশ / নগদ)'],
 card:['Card payment','কার্ড পেমেন্ট'],
 demoPay:['Demo checkout — no real money moves. Live bKash/Nagad/card needs merchant accounts.','ডেমো চেকআউট — আসল টাকা লেনদেন হবে না। লাইভ পেমেন্টের জন্য মার্চেন্ট অ্যাকাউন্ট লাগবে।'],
 placeOrder:['Place Order','অর্ডার করুন'],loginRequired:['Please log in first — browsing is free, actions need an account.','আগে লগইন করুন — দেখা ফ্রি, কাজের জন্য অ্যাকাউন্ট লাগবে।'],
 orderPlaced:['Order placed!','অর্ডার হয়েছে!'],trackOrder:['Track your order','অর্ডার ট্র্যাক করুন'],
 minOrder:['Minimum order for delivery is ৳300.','ডেলিভারির জন্য সর্বনিম্ন অর্ডার ৳৩০০।'],
 freeDel:['Free delivery over ৳1,000','৳১,০০০-এর উপরে ফ্রি ডেলিভারি'],
 bookTitle:['Book a Table','টেবিল বুক করুন'],date:['Date','তারিখ'],time:['Time','সময়'],guests:['Guests','অতিথি'],
 occasion:['Occasion (optional)','উপলক্ষ (ঐচ্ছিক)'],bookNow:['Confirm Booking','বুকিং নিশ্চিত করুন'],
 booked:['Table booked! See you soon.','টেবিল বুক হয়েছে! শীঘ্রই দেখা হবে।'],
 email:['Email','ইমেইল'],password:['Password','পাসওয়ার্ড'],welcomeBack:['Welcome back','আবার স্বাগতম'],
 createAccount:['Create your account','অ্যাকাউন্ট তৈরি করুন'],noAccount:['No account yet?','অ্যাকাউন্ট নেই?'],
 haveAccount:['Already have an account?','ইতিমধ্যে অ্যাকাউন্ট আছে?'],
 loginDemo:['Demo admin: admin@saffronandsmoke.example / admin123','ডেমো অ্যাডমিন: admin@saffronandsmoke.example / admin123'],
 points:['points','পয়েন্ট'],yourPoints:['Your points balance','আপনার পয়েন্ট ব্যালেন্স'],
 earnInfo:['Earn 1 point for every ৳100 spent. 100 points = ৳50 off at checkout.','প্রতি ৳১০০ খরচে ১ পয়েন্ট। ১০০ পয়েন্ট = চেকআউটে ৳৫০ ছাড়।'],
 redeem:['Redeem points at checkout','চেকআউটে পয়েন্ট ব্যবহার করুন'],
 giftTitle:['Gift Cards','গিফট কার্ড'],buyGift:['Buy a Gift Card','গিফট কার্ড কিনুন'],amount:['Amount','পরিমাণ'],
 checkBalance:['Check balance','ব্যালেন্স দেখুন'],giftCode:['Gift card code','গিফট কার্ড কোড'],
 writeReview:['Write a review','রিভিউ লিখুন'],yourRating:['Your rating','আপনার রেটিং'],
 reviewText:['How was your experience?','আপনার অভিজ্ঞতা কেমন ছিল?'],submit:['Submit','জমা দিন'],
 reviewThanks:['Thank you! Your review is live.','ধন্যবাদ! আপনার রিভিউ প্রকাশিত হয়েছে।'],
 sendMsg:['Send Message','বার্তা পাঠান'],msgSent:['Message sent! We reply within a day.','বার্তা পাঠানো হয়েছে! এক দিনের মধ্যে উত্তর দেব।'],
 message:['Your message','আপনার বার্তা'],subject:['Subject','বিষয়'],
 readMore:['Read more','আরও পড়ুন'],back:['Back','ফিরে যান'],related:['You may also like','আপনার পছন্দ হতে পারে'],
 qty:['Qty','পরিমাণ'],remove:['Remove','মুছুন'],free:['FREE','ফ্রি'],
 status:['Status','অবস্থা'],orderId:['Order','অর্ডার'],placedOn:['Placed','তারিখ'],
 stReceived:['Received','গৃহীত'],stCooking:['Cooking','রান্না হচ্ছে'],stOnWay:['On the way / Ready','পথে / প্রস্তুত'],stDone:['Delivered / Completed','ডেলিভারি সম্পন্ন'],
 advanceDemo:['Demo: advance status','ডেমো: অবস্থা এগিয়ে নিন'],
 notFound:['This page wandered off the menu.','এই পেজটি মেনু থেকে হারিয়ে গেছে।'],goHome:['Go Home','হোমে যান'],
 required:['Please fill all required fields correctly.','সব প্রয়োজনীয় ঘর সঠিকভাবে পূরণ করুন।'],
 invalidEmail:['Enter a valid email address.','সঠিক ইমেইল দিন।'],shortPass:['Password must be at least 6 characters.','পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'],
 emailTaken:['That email already has an account. Log in instead.','এই ইমেইলে অ্যাকাউন্ট আছে। লগইন করুন।'],
 wrongLogin:['Wrong email or password.','ভুল ইমেইল বা পাসওয়ার্ড।'],tooMany:['Too many attempts. Wait a minute and try again.','অনেক চেষ্টা হয়েছে। এক মিনিট অপেক্ষা করুন।'],
 accountCreated:['Account created — welcome!','অ্যাকাউন্ট তৈরি হয়েছে — স্বাগতম!'],
 save:['Save','সংরক্ষণ'],saved:['Saved.','সংরক্ষিত হয়েছে।'],delete:['Delete','মুছুন'],edit:['Edit','সম্পাদনা'],
 exportData:['Export data (JSON)','ডেটা এক্সপোর্ট (JSON)'],
 demoData:['Demo data','ডেমো ডেটা'],
};
const t=k=>{const v=T[k];return v?(bn()?v[1]:v[0]):k;};
const catById=id=>MENU_CATEGORIES.find(c=>c.id===id);
const dishById=id=>MENU_ITEMS.find(d=>d.id===id);
const dishName=d=>bn()?d.nameBn:d.nameEn, dishDesc=d=>bn()?d.descBn:d.descEn;
const catName=c=>bn()?c.bn:c.en;
function finalPrice(d){return d.offer?Math.round(d.price*(100-d.offer)/100):d.price;}
function stars(r){const f=Math.round(r);return '★'.repeat(f)+'☆'.repeat(5-f);}
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;
  $('#toastRoot').appendChild(el);setTimeout(()=>{el.style.opacity='0';el.style.transition='opacity .4s';
  setTimeout(()=>el.remove(),420);},2800);}
/* ---------- auth (demo, hashed) ---------- */
async function hashPass(pass,salt){
  if(crypto&&crypto.subtle){const data=new TextEncoder().encode(salt+':'+pass);
    const buf=await crypto.subtle.digest('SHA-256',data);
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');}
  let h1=0xdeadbeef,h2=0x41c6ce57;const str=salt+':'+pass;
  for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);
    h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677);}
  return 'fb'+(h1>>>0).toString(16).padStart(8,'0')+(h2>>>0).toString(16).padStart(8,'0');}
function users(){return store.get('users',[]);}
function session(){return store.get('session',null);}
function currentUser(){const s=session();return s?users().find(u=>u.email===s.email)||null:null;}
async function seedAdmin(){let us=users();
  if(!us.find(u=>u.email==='admin@saffronandsmoke.example')){
    const salt='demo-salt-change-me';
    us.push({name:'Admin',email:'admin@saffronandsmoke.example',salt,passHash:await hashPass('admin123',salt),
      role:'admin',points:0,created:Date.now()});store.set('users',us);}}
const loginAttempts={count:0,until:0};
/* ---------- cart ---------- */
function cartCount(){return Object.values(cart).reduce((a,b)=>a+b,0)+Object.values(store.get('cartCombos',{})).reduce((a,b)=>a+b,0);}
function cartSubtotal(){return Object.entries(cart).reduce((sum,[id,q])=>{const d=dishById(id);
  return d?sum+finalPrice(d)*q:sum;},0);}
function saveCart(){store.set('cart',cart);updateBadge(true);}
function updateBadge(popIt){const b=$('#cartBadge');if(!b)return;b.textContent=cartCount();
  if(popIt){b.style.animation='none';void b.offsetWidth;b.style.animation='';}}
function addToCart(id,ev){cart[id]=(cart[id]||0)+1;saveCart();toast(t('added')+' ✓');
  if(ev&&ev.currentTarget)flyToCart(ev.currentTarget);}
function flyToCart(fromEl){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const target=$('.cart-btn');if(!target)return;
  const a=fromEl.getBoundingClientRect(),b=target.getBoundingClientRect();
  const dot=document.createElement('div');dot.className='fly-dot';
  dot.style.left=(a.left+a.width/2-13)+'px';dot.style.top=(a.top+a.height/2-13)+'px';
  document.body.appendChild(dot);requestAnimationFrame(()=>{
    dot.style.left=(b.left+b.width/2-13)+'px';dot.style.top=(b.top+b.height/2-13)+'px';
    dot.style.transform='scale(.35)';dot.style.opacity='.4';});
  setTimeout(()=>dot.remove(),900);}
/* ---------- header/footer ---------- */
const NAV=[['#/','home'],['#/menu','menu'],['#/offers','offers'],['#/gallery','gallery'],['#/reviews','reviews'],
 ['#/news','news'],['#/branches','branches'],['#/about','about'],['#/contact','contact']];
function renderChrome(){
  document.documentElement.lang=bn()?'bn':'en';
  document.documentElement.dataset.theme=prefs.theme;
  document.body.classList.toggle('lang-bn',bn());
  $('#langToggle').textContent=bn()?'EN':'বাংলা';
  $('#currencyToggle').textContent=prefs.currency==='BDT'?'$':'৳';
  $('#themeToggle').textContent=prefs.theme==='dark'?'☀️':'🌙';
  const path=location.hash||'#/';
  const u=currentUser();
  $('#mainNav').innerHTML=NAV.map(([href,k])=>
    `<a href="${href}" class="${path===href||(href!=='#/'&&path.startsWith(href))?'active':''}">${t(k)}</a>`).join('')
    +`<div class="drawer-tools">
      <a class="drawer-auth" href="${u?(u.role==='admin'?'#/admin':'#/account'):'#/login'}">👤 ${u?esc(u.name):t('login')}</a>
      <div class="drawer-toggles">
        <button type="button" data-toggle="lang">🌐 ${bn()?'English':'বাংলা'}</button>
        <button type="button" data-toggle="currency">💱 ${prefs.currency==='BDT'?'USD $':'BDT ৳'}</button>
        <button type="button" data-toggle="theme">${prefs.theme==='dark'?'☀️ '+L('Light','হালকা'):'🌙 '+L('Dark','গাঢ়')}</button>
      </div>
    </div>`;
  $$('#mainNav [data-toggle]').forEach(b=>b.addEventListener('click',()=>{
    const target={lang:'#langToggle',currency:'#currencyToggle',theme:'#themeToggle'}[b.dataset.toggle];
    if(target&&$(target))$(target).click();
  }));
  $('#authArea').innerHTML=u
    ?`<a class="icon-btn" href="${u.role==='admin'?'#/admin':'#/account'}" title="${esc(u.name)}">👤</a>`
    :`<a class="btn small" href="#/login">${t('login')}</a>`;
  const tickerItems=[L('🔥 Daily special is live — check Offers','🔥 আজকের স্পেশাল চলছে — অফার দেখুন'),
    L('🚀 Free delivery over ৳1,000','🚀 ৳১,০০০-এর উপরে ফ্রি ডেলিভারি'),
    L('🕐 Open 24 hours, every day','🕐 প্রতিদিন ২৪ ঘণ্টা খোলা'),
    L('🎁 Gift cards available','🎁 গিফট কার্ড পাওয়া যাচ্ছে'),
    L('⭐ Earn loyalty points on every order','⭐ প্রতিটি অর্ডারে লয়্যালটি পয়েন্ট')];
  $('#tickerTrack').innerHTML=[...tickerItems,...tickerItems].map(x=>`<span>${esc(x)}</span>`).join('');
  $('#siteFooter').innerHTML=`
  <div class="wrap"><div class="footer-grid">
    <div><span class="wordmark light" style="margin-bottom:1rem">Saffron <em>&amp;</em> Smoke<small>RESTAURANT</small></span>
      <p>${L('Multi-cuisine restaurant in Dhaka, Bangladesh. Every cuisine. Every hour.','ঢাকা, বাংলাদেশের মাল্টি-কুইজিন রেস্টুরেন্ট। সব ধরনের খাবার, সারাক্ষণ।')}</p>
      <p style="margin-top:.8rem">🕐 ${t('open24')}<br>📞 +880 1700-000000<br>✉️ hello@saffronandsmoke.example</p>
      <p style="margin-top:.8rem;font-size:1.3rem">
        <a href="https://facebook.com" target="_blank" rel="noopener" style="display:inline" aria-label="Facebook">📘</a>
        <a href="https://instagram.com" target="_blank" rel="noopener" style="display:inline;margin-left:.6rem" aria-label="Instagram">📸</a></p></div>
    <div><h4>${L('Explore','ঘুরে দেখুন')}</h4>
      <a href="#/menu">${t('menu')}</a><a href="#/offers">${t('offers')}</a><a href="#/gallery">${t('gallery')}</a>
      <a href="#/news">${t('news')}</a><a href="#/reviews">${t('reviews')}</a><a href="#/faq">${t('faq')}</a></div>
    <div><h4>${L('Services','সেবা')}</h4>
      <a href="#/booking">${t('booking')}</a><a href="#/giftcards">${t('gift')}</a><a href="#/loyalty">${t('loyalty')}</a>
      <a href="#/branches">${t('branches')}</a><a href="#/contact">${t('contact')}</a><a href="#/admin">${t('admin')}</a></div>
    <div><h4>${t('newsletter')}</h4><p>${t('newsletterSub')}</p>
      <form class="newsletter-row" id="newsletterForm" style="margin-top:1rem">
        <input type="email" required placeholder="${t('emailPh')}" aria-label="Email">
        <button class="btn small" type="submit">${t('subscribe')}</button></form></div>
  </div>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} Saffron &amp; Smoke, Dhaka, Bangladesh.</span>
  <span>${L('Demo website — payments are not live yet.','ডেমো ওয়েবসাইট — পেমেন্ট এখনো লাইভ নয়।')}</span></div></div>`;
  const nf=$('#newsletterForm');
  if(nf)nf.addEventListener('submit',e=>{e.preventDefault();
    const email=nf.querySelector('input').value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast(t('invalidEmail'));return;}
    const list=store.get('newsletter',[]);if(!list.includes(email))list.push(email);
    store.set('newsletter',list);nf.reset();toast(t('subscribed'));});
  updateBadge(false);
}
function dishCard(d,i=0){const c=catById(d.cat);
  return `<article class="card dish-card reveal d${i%3}">
   <a href="#/dish/${d.id}" class="thumb" style="display:block">
     ${d.offer?`<span class="badge">-${d.offer}% ${t('off')}</span>`:d.isNew?`<span class="badge new">${t('isNew')}</span>`:''}
     <img src="assets/food/${d.cat}.jpg" alt="${esc(dishName(d))}" loading="lazy"></a>
   <div class="dish-body">
     <div class="meta">${c?c.icon+' '+esc(catName(c)):''} · ⏱ ${d.minutes} ${t('mins')} · ${d.kcal} kcal</div>
     <h3><a href="#/dish/${d.id}">${esc(dishName(d))}</a></h3>
     <p class="desc">${esc(dishDesc(d))}</p>
     <div class="labels">
       <span class="label ${d.veg?'veg':''}">${d.veg?'🟢 '+t('veg'):'🔴 '+t('nonveg')}</span>
       ${d.spicy?`<span class="label spicy">${'🌶'.repeat(d.spicy)} ${t('spicy')}</span>`:''}
       ${d.halal?`<span class="label halal">✓ ${t('halal')}</span>`:''}
       ${d.popular?`<span class="label">⭐ ${t('popular')}</span>`:''}
     </div>
     <div class="meta"><span class="stars">${stars(d.rating)}</span> ${d.rating} (${d.reviews} ${t('reviewsWord')})</div>
     <div class="price-row" style="margin-top:.7rem">
       <span class="price">${d.offer?`<span class="old">${money(d.price)}</span>`:''}${money(finalPrice(d))}</span>
       <button class="btn small" data-add="${d.id}" type="button">+ ${t('add')}</button>
     </div>
   </div></article>`;}
function bindAddButtons(root=document){$$('[data-add]',root).forEach(b=>
  b.addEventListener('click',e=>addToCart(b.dataset.add,e)));}
function observeReveals(){const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  $$('.reveal:not(.in)').forEach(el=>io.observe(el));}
function animateCounters(){$$('[data-count]').forEach(el=>{const target=+el.dataset.count;
  const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
    const t0=performance.now();const tick=now=>{const p=Math.min(1,(now-t0)/1400);
      el.textContent=Math.round(target*(1-Math.pow(1-p,3))).toLocaleString();
      if(p<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);});
  io.observe(el);});}
/* ---------- public views ---------- */
function viewHome(){
  const featured=[...MENU_ITEMS].sort((a,b)=>b.rating*b.reviews-a.rating*a.reviews).slice(0,6);
  const special=MENU_ITEMS[new Date().getDate()%MENU_ITEMS.length];
  const reviews=CONTENT.reviews.slice(0,5);
  return `
  <div class="hero"><div class="wrap hero-inner">
    <div>
      <span class="label" style="font-size:.85rem">🔥 ${t('open24')} · Dhaka, Bangladesh</span>
      <h1>${t('heroTitle')}</h1><p class="lead">${t('heroLead')}</p>
      <div class="hero-cta"><a class="btn" href="#/menu">${t('orderNow')} →</a>
      <a class="btn ghost" href="#/booking">${t('booking')}</a></div>
      <div class="hero-stats">
        <div><div class="num" data-count="${MENU_ITEMS.length}">0</div><div class="lbl">${t('dishes')}</div></div>
        <div><div class="num" data-count="${MENU_CATEGORIES.length}">0</div><div class="lbl">${t('cuisines')}</div></div>
        <div><div class="num" data-count="${CONTENT.branches.length}">0</div><div class="lbl">${t('branchesWord')}</div></div>
        <div><div class="num">4.8★</div><div class="lbl">${t('rating')}</div></div>
      </div>
    </div>
    <div class="hero-art" id="heroArt">
      <div class="frame"><img src="assets/hero.jpg" alt="${L('Signature dishes at Saffron and Smoke','স্যাফরন অ্যান্ড স্মোকের সিগনেচার খাবার')}"></div>
      <div class="float-chip a">⭐ 4.8 · ${L('12k+ reviews','১২ হাজার+ রিভিউ')}</div>
      <div class="float-chip b">🛵 ${L('Hot & fast delivery','গরম ও দ্রুত ডেলিভারি')}</div>
      <span class="steam" style="width:70px;height:70px;left:38%;top:32%"></span>
      <span class="steam" style="width:52px;height:52px;left:56%;top:38%;animation-delay:1.6s"></span>
      <span class="steam" style="width:60px;height:60px;left:70%;top:30%;animation-delay:3s"></span>
    </div>
  </div></div>
  <section><div class="wrap">
    <div class="sec-head reveal"><div class="eyebrow">${L('Twelve Kitchens','বারোটি রান্নাঘর')}</div>
      <h2>${t('categories')}</h2><p>${t('categoriesSub')}</p></div>
    <div class="grid c4">${MENU_CATEGORIES.map((c,i)=>`
      <a class="card cat-card reveal d${i%3}" href="#/menu?cat=${c.id}">
        <span class="ico">${c.icon}</span><h3>${esc(catName(c))}</h3>
        <p class="meta">${MENU_ITEMS.filter(d=>d.cat===c.id).length} ${t('dishes')}</p></a>`).join('')}</div>
  </div></section>
  <section style="background:var(--bg2)"><div class="wrap">
    <div class="sec-head reveal"><div class="eyebrow">⭐ ${L('Most Loved','সবচেয়ে প্রিয়')}</div>
      <h2>${t('featured')}</h2><p>${t('featuredSub')}</p></div>
    <div class="grid c3">${featured.map(dishCard).join('')}</div>
    <div style="text-align:center;margin-top:2.2rem"><a class="btn" href="#/menu">${t('viewMenu')} →</a></div>
  </div></section>
  <section><div class="wrap">
    <div class="hero-band reveal">
      <div class="eyebrow" style="letter-spacing:.18em;font-weight:800">🔥 ${t('daily')}</div>
      <h2>${esc(dishName(special))} — ${money(finalPrice(special))}</h2>
      <p style="max-width:620px;margin:.7rem 0 1.2rem">${esc(dishDesc(special))}</p>
      <p style="font-weight:800">${t('endsIn')}</p>
      <div class="countdown" id="countdown" style="justify-content:flex-start"></div>
      <a class="btn ghost" href="#/offers">${L('See All Deals','সব অফার দেখুন')} →</a>
    </div>
  </div></section>
  <section style="background:var(--bg2)"><div class="wrap">
    <div class="sec-head reveal"><h2>${t('why')}</h2></div>
    <div class="grid c4">${[
      ['🕐',L('Open 24 Hours','২৪ ঘণ্টা খোলা'),L('Midnight biryani or dawn breakfast — our kitchen never sleeps.','মধ্যরাতের বিরিয়ানি বা ভোরের নাস্তা — আমাদের রান্নাঘর কখনো ঘুমায় না।')],
      ['🛵',L('Fast Delivery','দ্রুত ডেলিভারি'),L('Hot food at your door, free delivery over ৳1,000.','গরম খাবার আপনার দরজায়, ৳১,০০০-এর উপরে ফ্রি ডেলিভারি।')],
      ['✓',L('100% Halal Options','১০০% হালাল অপশন'),L('Clear veg, spicy and halal labels on every dish.','প্রতিটি খাবারে নিরামিষ, ঝাল ও হালাল লেবেল।')],
      ['⭐',L('Loyalty Rewards','লয়্যালটি রিওয়ার্ড'),L('Earn points on every order and redeem them for discounts.','প্রতিটি অর্ডারে পয়েন্ট অর্জন করে ছাড় পান।')],
    ].map(([ico,h,p],i)=>`<div class="card reveal d${i%3}" style="padding:1.8rem;text-align:center">
      <div style="font-size:2.6rem">${ico}</div><h3 style="margin:.6rem 0">${h}</h3><p class="meta">${p}</p></div>`).join('')}
    </div>
  </div></section>
  <section><div class="wrap">
    <div class="sec-head reveal"><h2>${t('testimonials')}</h2></div>
    <div class="carousel reveal"><div class="carousel-track" id="reviewTrack">
      ${reviews.map(r=>`<div class="card review-card" style="text-align:center;padding:2.6rem">
        <div class="stars" style="font-size:1.4rem">${stars(r.rating)}</div>
        <p style="font-size:1.15rem;margin:1rem auto;max-width:680px">“${esc(bn()?r.textBn:r.textEn)}”</p>
        <strong>${esc(r.name)}</strong><div class="meta">${esc(r.dishEn)}</div></div>`).join('')}
    </div></div>
    <div style="text-align:center;margin-top:1.6rem"><a class="btn ghost" href="#/reviews">${t('reviews')} →</a></div>
  </div></section>`;
}
function afterHome(){
  animateCounters();
  const art=$('#heroArt');
  if(art&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    art.addEventListener('mousemove',e=>{const r=art.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      art.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg)`;});
    art.addEventListener('mouseleave',()=>art.style.transform='');
  }
  const cd=$('#countdown');
  if(cd){const tick=()=>{const now=new Date(),end=new Date(now);end.setHours(24,0,0,0);
    let s=Math.max(0,Math.floor((end-now)/1000));
    const h=String(Math.floor(s/3600)).padStart(2,'0'),m=String(Math.floor(s%3600/60)).padStart(2,'0'),
      sec=String(s%60).padStart(2,'0');
    cd.innerHTML=[[h,t('hours')],[m,t('minutes')],[sec,t('seconds')]].map(([n,l])=>
      `<div class="cell"><div class="n">${n}</div><div class="l">${l}</div></div>`).join('');};
    tick();window._cdTimer=setInterval(tick,1000);}
  const track=$('#reviewTrack');
  if(track){let i=0;window._carTimer=setInterval(()=>{i=(i+1)%track.children.length;
    track.style.transform=`translateX(-${i*100}%)`;},4200);}
}
/* menu with every filter */
let menuState={q:'',cat:'all',maxPrice:2000,minRating:0,veg:false,halal:false,offers:false,popular:false,isNew:false,maxSpicy:3,sort:'pop'};
function filteredMenu(){let list=MENU_ITEMS.filter(d=>
    d.available!==false&&
    (menuState.cat==='all'||d.cat===menuState.cat)&&
    finalPrice(d)<=menuState.maxPrice&&d.rating>=menuState.minRating&&
    (!menuState.veg||d.veg)&&(!menuState.halal||d.halal)&&
    (!menuState.offers||d.offer>0)&&(!menuState.popular||d.popular)&&
    (!menuState.isNew||d.isNew)&&d.spicy<=menuState.maxSpicy&&
    (!menuState.q||(d.nameEn+' '+d.nameBn+' '+d.descEn).toLowerCase().includes(menuState.q.toLowerCase())));
  const by={pop:(a,b)=>b.reviews-a.reviews,plow:(a,b)=>finalPrice(a)-finalPrice(b),
    phigh:(a,b)=>finalPrice(b)-finalPrice(a),rating:(a,b)=>b.rating-a.rating,
    name:(a,b)=>dishName(a).localeCompare(dishName(b))};
  return list.sort(by[menuState.sort]||by.pop);}
function viewMenu(params){
  if(params.get('cat'))menuState.cat=params.get('cat');
  return `<div class="wrap"><div class="page-hero"><h1>${t('menu')}</h1>
    <p>${MENU_ITEMS.length} ${t('dishes')} · ${MENU_CATEGORIES.length} ${t('cuisines')} · ${t('open24')}</p></div>
  <div class="filters reveal in">
    <div class="filter-row">
      <div class="field" style="flex:2"><label>${L('Search','খুঁজুন')}</label>
        <input class="input" id="fQ" type="search" placeholder="${t('search')}" value="${esc(menuState.q)}"></div>
      <div class="field"><label>${t('sortBy')}</label><select class="input" id="fSort">
        ${[['pop','sortPop'],['plow','sortPriceLow'],['phigh','sortPriceHigh'],['rating','sortRating'],['name','sortName']]
          .map(([v,k])=>`<option value="${v}" ${menuState.sort===v?'selected':''}>${t(k)}</option>`).join('')}</select></div>
      <div class="field"><label>${t('maxPrice')}: <span id="fPriceLbl">${money(menuState.maxPrice)}</span></label>
        <input type="range" id="fPrice" min="100" max="2000" step="50" value="${menuState.maxPrice}"></div>
      <div class="field"><label>${t('minRating')}</label><select class="input" id="fRating">
        ${[0,4,4.3,4.5,4.7].map(v=>`<option value="${v}" ${menuState.minRating===v?'selected':''}>${v?v+'★ +':t('all')}</option>`).join('')}</select></div>
      <div class="field"><label>${t('maxSpicy')}</label><select class="input" id="fSpicy">
        ${[3,2,1,0].map(v=>`<option value="${v}" ${menuState.maxSpicy===v?'selected':''}>${'🌶'.repeat(v)||L('No spice','ঝাল নয়')}</option>`).join('')}</select></div>
    </div>
    <button class="chip filter-toggle" id="fToggle" type="button" aria-expanded="false">⚙ ${t('filters')} ▾</button>
    <div class="chips" id="catChips">
      <button class="chip ${menuState.cat==='all'?'on':''}" data-cat="all" type="button">🍽️ ${t('all')}</button>
      ${MENU_CATEGORIES.map(c=>`<button class="chip ${menuState.cat===c.id?'on':''}" data-cat="${c.id}" type="button">${c.icon} ${esc(catName(c))}</button>`).join('')}
    </div>
    <div class="checks">
      ${[['veg','vegOnly'],['halal','halalOnly'],['offers','offersOnly'],['popular','popularOnly'],['isNew','newOnly']]
        .map(([k,label])=>`<label><input type="checkbox" id="f_${k}" ${menuState[k]?'checked':''}> ${t(label)}</label>`).join('')}
      <button class="chip" id="fClear" type="button">↺ ${t('clearFilters')}</button>
    </div>
  </div>
  <p class="meta" id="menuCount" style="margin-bottom:1.2rem"></p>
  <div class="grid c3" id="menuGrid"></div></div>`;
}
function renderMenuGrid(){
  const list=filteredMenu();
  $('#menuCount').textContent=list.length+' '+t('results');
  $('#menuGrid').innerHTML=list.length?list.map(dishCard).join('')
    :`<div class="empty" style="grid-column:1/-1"><span class="big">🍽️</span>${t('noResults')}</div>`;
  bindAddButtons($('#menuGrid'));observeReveals();
}
function afterMenu(){
  renderMenuGrid();
  const ft=$('#fToggle');if(ft)ft.addEventListener('click',()=>{
    const box=ft.closest('.filters'),open=box.classList.toggle('expanded');
    ft.setAttribute('aria-expanded',open);
    ft.textContent=(open?'⚙ '+t('filters')+' ▴':'⚙ '+t('filters')+' ▾');});
  const on=(id,ev,fn)=>{const el=$(id);if(el)el.addEventListener(ev,fn);};
  on('#fQ','input',e=>{menuState.q=e.target.value;renderMenuGrid();});
  on('#fSort','change',e=>{menuState.sort=e.target.value;renderMenuGrid();});
  on('#fPrice','input',e=>{menuState.maxPrice=+e.target.value;$('#fPriceLbl').textContent=money(menuState.maxPrice);renderMenuGrid();});
  on('#fRating','change',e=>{menuState.minRating=+e.target.value;renderMenuGrid();});
  on('#fSpicy','change',e=>{menuState.maxSpicy=+e.target.value;renderMenuGrid();});
  ['veg','halal','offers','popular','isNew'].forEach(k=>
    on('#f_'+k,'change',e=>{menuState[k]=e.target.checked;renderMenuGrid();}));
  $$('#catChips .chip').forEach(ch=>ch.addEventListener('click',()=>{
    menuState.cat=ch.dataset.cat;
    $$('#catChips .chip').forEach(x=>x.classList.toggle('on',x===ch));renderMenuGrid();}));
  on('#fClear','click',()=>{menuState={q:'',cat:'all',maxPrice:2000,minRating:0,veg:false,halal:false,
    offers:false,popular:false,isNew:false,maxSpicy:3,sort:'pop'};route();});
}
function viewDish(id){const d=dishById(id);if(!d)return view404();
  const related=MENU_ITEMS.filter(x=>x.cat===d.cat&&x.id!==d.id).slice(0,3);
  const c=catById(d.cat);
  return `<div class="wrap"><p style="padding-top:1.6rem"><a href="#/menu">← ${t('menu')}</a></p>
  <section style="padding-top:1.4rem"><div class="two-col">
    <div class="card reveal in" style="overflow:hidden"><img src="assets/food/${d.cat}.jpg" alt="${esc(dishName(d))}" style="width:100%"></div>
    <div class="reveal in">
      <div class="meta">${c.icon} ${esc(catName(c))} · ⏱ ${d.minutes} ${t('mins')} · ${d.kcal} kcal</div>
      <h1 style="font-family:var(--display);font-size:clamp(2rem,4vw,3rem);line-height:1.15;margin:.4rem 0">${esc(dishName(d))}</h1>
      <div class="stars" style="font-size:1.25rem">${stars(d.rating)}</div>
      <span class="meta">${d.rating} · ${d.reviews} ${t('reviewsWord')}</span>
      <p style="margin:1.1rem 0;color:var(--muted);font-size:1.08rem">${esc(dishDesc(d))}</p>
      <div class="labels">
        <span class="label ${d.veg?'veg':''}">${d.veg?'🟢 '+t('veg'):'🔴 '+t('nonveg')}</span>
        ${d.spicy?`<span class="label spicy">${'🌶'.repeat(d.spicy)} ${t('spicy')}</span>`:''}
        ${d.halal?`<span class="label halal">✓ ${t('halal')}</span>`:''}
        ${d.offer?`<span class="label" style="color:var(--accent)">-${d.offer}% ${t('off')}</span>`:''}
      </div>
      <div class="price" style="font-size:2.2rem;margin:1rem 0">${d.offer?`<span class="old">${money(d.price)}</span>`:''}${money(finalPrice(d))}</div>
      <div class="dish-actions" style="display:flex;gap:1rem;align-items:center;flex-wrap:wrap">
        <span class="qty"><button id="dqMinus" type="button" aria-label="Less">−</button>
        <strong id="dqVal">1</strong><button id="dqPlus" type="button" aria-label="More">+</button></span>
        <button class="btn" id="dishAdd" type="button">🛒 ${t('add')}</button>
        <a class="btn ghost" href="#/cart">${t('cart')}</a>
      </div>
      <div class="notice">🛵 ${t('freeDel')} · ${t('open24')}</div>
    </div>
  </div></section>
  <section style="padding-top:0"><div class="sec-head reveal"><h2>${t('related')}</h2></div>
  <div class="grid c3">${related.map(dishCard).join('')}</div></section></div>`;
}
function afterDish(id){if(!$('#dqMinus'))return;let q=1;const val=$('#dqVal');
  $('#dqMinus').onclick=()=>{q=Math.max(1,q-1);val.textContent=q;};
  $('#dqPlus').onclick=()=>{q=Math.min(20,q+1);val.textContent=q;};
  $('#dishAdd').onclick=e=>{for(let i=0;i<q;i++)cart[id]=(cart[id]||0)+1;saveCart();
    toast(t('added')+' ✓');flyToCart(e.currentTarget);};}
function viewOffers(){
  const special=MENU_ITEMS[new Date().getDate()%MENU_ITEMS.length];
  const deals=MENU_ITEMS.filter(d=>d.offer>0&&d.available!==false).slice(0,6);
  return `<div class="wrap"><div class="page-hero"><h1>${t('daily')}</h1><p>${t('dailySub')}</p></div>
  <section style="padding-top:1.6rem"><div class="hero-band reveal in" style="text-align:center">
    <div style="letter-spacing:.18em;font-weight:800">🔥 ${L('TODAY ONLY','শুধু আজ')}</div>
    <h2>${esc(dishName(special))}</h2><p>${esc(dishDesc(special))}</p>
    <div class="price" style="color:#fff;font-size:2rem;margin:.6rem 0">${money(finalPrice(special))}</div>
    <p style="font-weight:800">${t('endsIn')}</p><div class="countdown" id="countdown"></div>
    <button class="btn ghost" data-add="${special.id}" type="button">🛒 ${t('add')}</button></div>
  <div class="sec-head reveal" style="margin-top:3.4rem"><h2>${L('Combo Deals','কম্বো ডিল')}</h2></div>
  <div class="grid c3">${CONTENT.combos.map((cb,i)=>`<article class="card reveal d${i%3}" style="padding:1.8rem">
    <div style="font-size:2.4rem">🎁</div><h3 style="margin:.5rem 0">${esc(bn()?cb.nameBn:cb.nameEn)}</h3>
    <p class="meta">${esc(bn()?cb.descBn:cb.descEn)}</p>
    <p style="margin:.7rem 0">${esc((bn()?cb.itemsBn:cb.itemsEn).join(', '))}</p>
    <div class="meta">👥 ${L('Serves','পরিবেশন')} ${cb.serves}</div>
    <div class="price-row" style="margin-top:1rem"><span class="price"><span class="old">${money(cb.oldPrice)}</span>${money(cb.price)}</span>
    <button class="btn small" data-combo="${cb.id}" type="button">+ ${t('add')}</button></div></article>`).join('')}</div>
  <div class="sec-head reveal" style="margin-top:3.4rem"><h2>${L('Discounted Dishes','ছাড়ের খাবার')}</h2></div>
  <div class="grid c3">${deals.map(dishCard).join('')}</div></section></div>`;
}
function afterOffers(){afterHomeCountdownOnly();
  $$('[data-combo]').forEach(b=>b.addEventListener('click',e=>{
    const cb=CONTENT.combos.find(x=>x.id===b.dataset.combo);
    const cartCombos=store.get('cartCombos',{});cartCombos[cb.id]=(cartCombos[cb.id]||0)+1;
    store.set('cartCombos',cartCombos);toast(t('added')+' ✓');flyToCart(e.currentTarget);}));}
function afterHomeCountdownOnly(){const cd=$('#countdown');if(!cd)return;
  const tick=()=>{const now=new Date(),end=new Date(now);end.setHours(24,0,0,0);
    let s=Math.max(0,Math.floor((end-now)/1000));
    cd.innerHTML=[[String(Math.floor(s/3600)).padStart(2,'0'),t('hours')],
      [String(Math.floor(s%3600/60)).padStart(2,'0'),t('minutes')],
      [String(s%60).padStart(2,'0'),t('seconds')]]
      .map(([n,l])=>`<div class="cell"><div class="n">${n}</div><div class="l">${l}</div></div>`).join('');};
  tick();window._cdTimer=setInterval(tick,1000);}
function viewGallery(){return `<div class="wrap"><div class="page-hero"><h1>${t('gallery')}</h1>
  <p>${L('A feast for the eyes, from our twelve kitchens.','আমাদের বারো রান্নাঘর থেকে চোখের ভোজ।')}</p></div>
  <section style="padding-top:1.8rem"><div class="grid c3">
  ${CONTENT.gallery.map((g,i)=>`<figure class="gal-item reveal d${i%3}" data-gal="${g.cat}" data-cap="${esc(bn()?g.captionBn:g.captionEn)}">
    <img src="assets/food/${g.cat}.jpg" alt="${esc(bn()?g.captionBn:g.captionEn)}" loading="lazy">
    <figcaption>${esc(bn()?g.captionBn:g.captionEn)}</figcaption></figure>`).join('')}
  </div></section></div>`;}
function afterGallery(){$$('[data-gal]').forEach(el=>el.addEventListener('click',()=>{
  $('#modalRoot').innerHTML=`<div class="modal-back" id="modalBack"><div class="modal">
    <img src="assets/food/${el.dataset.gal}.jpg" alt="">
    <p style="padding:1rem;font-weight:700;text-align:center">${esc(el.dataset.cap)}</p>
    <div style="text-align:center;padding-bottom:1rem"><button class="btn small" id="modalClose" type="button">✕ ${t('back')}</button></div>
    </div></div>`;
  const close=()=>$('#modalRoot').innerHTML='';
  $('#modalClose').onclick=close;$('#modalBack').onclick=e=>{if(e.target.id==='modalBack')close();};}));}
function allReviews(){return [...store.get('userReviews',[]),...CONTENT.reviews];}
function viewReviews(){const u=currentUser();
  return `<div class="wrap"><div class="page-hero"><h1>${t('reviews')}</h1>
  <p><span class="stars" style="font-size:1.3rem">★★★★★</span> 4.8 · ${L('from our guests','অতিথিদের কাছ থেকে')}</p></div>
  <section style="padding-top:1.8rem"><div class="grid c3">
  ${allReviews().map((r,i)=>`<article class="card review-card reveal d${i%3}">
    <div class="who"><span class="avatar">${esc(r.name[0]||'G')}</span>
    <span><strong>${esc(r.name)}</strong><div class="meta">${esc(r.dishEn||'')} · ${esc(r.date||'')}</div></span></div>
    <div class="stars">${stars(r.rating)}</div>
    <p style="margin-top:.6rem">${esc(bn()?(r.textBn||r.textEn):r.textEn)}</p></article>`).join('')}
  </div>
  <div class="form-card reveal" style="max-width:680px;margin:3rem auto 0">
    <h2 style="font-family:var(--display);margin-bottom:1rem">${t('writeReview')}</h2>
    ${u?`<form id="reviewForm"><div class="field"><label>${t('yourRating')}</label>
      <select class="input" id="rvRating">${[5,4,3,2,1].map(v=>`<option value="${v}">${'★'.repeat(v)} ${v}</option>`).join('')}</select></div>
      <div class="field"><label>${t('reviewText')}</label>
      <textarea class="input" id="rvText" rows="3" required maxlength="500"></textarea></div>
      <button class="btn" type="submit">${t('submit')}</button></form>`
    :`<p class="meta">${t('loginRequired')}</p><a class="btn" href="#/login" style="margin-top:1rem">${t('login')}</a>`}
  </div></section></div>`;}
function afterReviews(){const f=$('#reviewForm');if(!f)return;
  f.addEventListener('submit',e=>{e.preventDefault();const u=currentUser();if(!u)return;
    const text=$('#rvText').value.trim();if(!text)return;
    const list=store.get('userReviews',[]);
    list.unshift({id:'ur'+Date.now(),name:u.name,rating:+$('#rvRating').value,
      textEn:text,textBn:text,dishEn:'Saffron & Smoke',date:new Date().toISOString().slice(0,10),approved:true});
    store.set('userReviews',list);toast(t('reviewThanks'));route();});}
function viewNews(){return `<div class="wrap"><div class="page-hero"><h1>${t('news')}</h1>
  <p>${L('Announcements, new dishes and events.','ঘোষণা, নতুন খাবার ও ইভেন্ট।')}</p></div>
  <section style="padding-top:1.8rem"><div class="grid c3">
  ${[...store.get('adminNews',[]),...CONTENT.news].map((n,i)=>`<article class="card reveal d${i%3}" style="padding:1.8rem">
    <span class="label">${esc(bn()?n.tagBn:n.tagEn)}</span>
    <div class="meta" style="margin:.6rem 0">${esc(n.date)}</div>
    <h3>${esc(bn()?n.titleBn:n.titleEn)}</h3>
    <p class="meta" style="margin:.6rem 0 1rem">${esc((bn()?n.bodyBn:n.bodyEn).slice(0,130))}…</p>
    <a class="btn small ghost" href="#/news/${n.id}">${t('readMore')} →</a></article>`).join('')}
  </div></section></div>`;}
function viewNewsDetail(id){const n=[...store.get('adminNews',[]),...CONTENT.news].find(x=>x.id===id);
  if(!n)return view404();
  return `<div class="wrap"><section style="max-width:820px;margin:0 auto">
    <a href="#/news">← ${t('news')}</a>
    <div style="margin:1.4rem 0"><span class="label">${esc(bn()?n.tagBn:n.tagEn)}</span>
    <span class="meta"> ${esc(n.date)}</span></div>
    <h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,3.2rem);line-height:1.15">${esc(bn()?n.titleBn:n.titleEn)}</h1>
    <img src="assets/hero.jpg" alt="" style="border-radius:24px;margin:1.8rem 0">
    <p style="font-size:1.12rem">${esc(bn()?n.bodyBn:n.bodyEn)}</p>
    <div style="margin-top:2rem"><a class="btn" href="#/menu">${t('orderNow')} →</a></div>
  </section></div>`;}
function viewAbout(){return `<div class="wrap"><div class="page-hero"><h1>${t('about')}</h1>
  <p>${L('Born from a simple idea: nobody should have to choose one cuisine, or wait for opening hours.','একটি সহজ ধারণা থেকে জন্ম: কাউকে একটি রান্না বেছে নিতে বা খোলার সময়ের অপেক্ষা করতে হবে না।')}</p></div>
  <section style="padding-top:1.8rem"><div class="two-col">
    <div class="card reveal in"><img src="assets/hero.jpg" alt="Saffron and Smoke" style="width:100%"></div>
    <div class="reveal in"><h2 style="font-family:var(--display);font-size:2.2rem;margin-bottom:1rem">${L('Our Story','আমাদের গল্প')}</h2>
    <p>${L('Saffron & Smoke brings twelve kitchens together in Dhaka — Bengali classics beside Thai curries, kacchi biryani beside wood-fired pizza. We cook around the clock because hunger does not keep office hours.','স্যাফরন অ্যান্ড স্মোক ঢাকায় বারোটি রান্নাঘর একসাথে এনেছে — থাই কারির পাশে বাঙালি খাবার, পিৎজার পাশে কাচ্চি বিরিয়ানি। আমরা সারাক্ষণ রান্না করি, কারণ ক্ষুধা অফিসের সময় মানে না।')}</p>
    <p style="margin-top:1rem">${L('Every dish is labelled veg, spicy and halal, priced for everyone from students to celebrations, and backed by loyalty points on every order.','প্রতিটি খাবারে নিরামিষ, ঝাল ও হালাল লেবেল, ছাত্র থেকে উদ্‌যাপন — সবার জন্য দাম, আর প্রতিটি অর্ডারে লয়্যালটি পয়েন্ট।')}</p>
    <div class="hero-stats"><div><div class="num" data-count="${MENU_ITEMS.length}">0</div><div class="lbl">${t('dishes')}</div></div>
    <div><div class="num" data-count="24">0</div><div class="lbl">${t('hours')}</div></div>
    <div><div class="num" data-count="${CONTENT.branches.length}">0</div><div class="lbl">${t('branchesWord')}</div></div></div></div>
  </div>
  <div class="sec-head reveal" style="margin-top:4rem"><h2>${L('Meet the Chefs','শেফদের সাথে পরিচিত হোন')}</h2></div>
  <div class="grid c4">${CONTENT.chefs.map((ch,i)=>`<article class="card reveal d${i%3}" style="padding:1.8rem;text-align:center">
    <span class="avatar" style="width:76px;height:76px;font-size:2rem;margin:0 auto 1rem">👨‍🍳</span>
    <h3>${esc(ch.name)}</h3><div class="meta" style="color:var(--primary);font-weight:800">${esc(bn()?ch.roleBn:ch.roleEn)}</div>
    <p class="meta" style="margin-top:.6rem">${esc(bn()?ch.bioBn:ch.bioEn)}</p></article>`).join('')}</div>
  </section></div>`;}
function branchCard(b,i){return `<article class="card reveal d${i%3}" style="padding:1.8rem">
  <div style="font-size:2.2rem">📍</div><h3 style="margin:.5rem 0">${esc(bn()?b.nameBn:b.nameEn)}</h3>
  <p class="meta">${esc(bn()?b.addressBn:b.addressEn)}</p>
  <p class="meta">🕐 ${esc(bn()?b.hoursBn:b.hoursEn)} · 🪑 ${b.seats} ${L('seats','আসন')}</p>
  <p class="meta"><span class="stars">${stars(b.rating)}</span> ${b.rating}</p>
  <a class="btn small ghost" href="#/branch/${b.id}" style="margin-top:1rem">${L('View Branch','শাখা দেখুন')} →</a></article>`;}
function viewBranches(){return `<div class="wrap"><div class="page-hero"><h1>${t('branches')}</h1>
  <p>${CONTENT.branches.length} ${L('branches across Dhaka, all open 24 hours.','টি শাখা ঢাকাজুড়ে, সব ২৪ ঘণ্টা খোলা।')}</p></div>
  <section style="padding-top:1.8rem"><div class="grid c4">${CONTENT.branches.map(branchCard).join('')}</div></section></div>`;}
function viewBranch(id){const b=CONTENT.branches.find(x=>x.id===id);if(!b)return view404();
  return `<div class="wrap"><section style="max-width:900px;margin:0 auto">
    <a href="#/branches">← ${t('branches')}</a>
    <h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,3.2rem);margin:1rem 0">${esc(bn()?b.nameBn:b.nameEn)}</h1>
    <div class="card" style="padding:2rem">
      <p>📍 ${esc(bn()?b.addressBn:b.addressEn)}</p>
      <p>📞 ${esc(b.phone)} · ✉️ ${esc(b.email)}</p>
      <p>🕐 ${esc(bn()?b.hoursBn:b.hoursEn)} · 🪑 ${b.seats} ${L('seats','আসন')}</p>
      <p><span class="stars">${stars(b.rating)}</span> ${b.rating}</p>
      <div style="border-radius:16px;overflow:hidden;margin:1.4rem 0;border:1px solid var(--border)">
        <iframe title="Map" width="100%" height="320" style="border:0" loading="lazy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=90.35%2C23.72%2C90.45%2C23.82&layer=mapnik"></iframe></div>
      <div style="display:flex;gap:1rem;flex-wrap:wrap">
        <a class="btn" href="#/booking">${t('booking')}</a>
        <a class="btn ghost" href="#/menu">${t('orderNow')}</a>
        <a class="btn ghost" href="https://wa.me/8801700000000" target="_blank" rel="noopener">💬 WhatsApp</a></div>
    </div></section></div>`;}
function viewContact(){return `<div class="wrap"><div class="page-hero"><h1>${t('contact')}</h1>
  <p>${L('We reply within a day — usually much faster.','আমরা এক দিনের মধ্যে উত্তর দিই — সাধারণত আরও দ্রুত।')}</p></div>
  <section style="padding-top:1.8rem"><div class="two-col">
    <form class="form-card reveal in" id="contactForm">
      <div class="form-grid">
        <div class="field"><label>${t('name')} *</label><input class="input" id="ctName" required maxlength="80"></div>
        <div class="field"><label>${t('email')} *</label><input class="input" id="ctEmail" type="email" required></div>
      </div>
      <div class="field"><label>${t('subject')}</label><input class="input" id="ctSubject" maxlength="120"></div>
      <div class="field"><label>${t('message')} *</label><textarea class="input" id="ctMsg" rows="5" required maxlength="2000"></textarea></div>
      <p class="error-msg" id="ctErr"></p>
      <button class="btn" type="submit">${t('sendMsg')} →</button>
    </form>
    <div class="reveal in">
      <div class="card" style="padding:1.8rem;margin-bottom:1.4rem">
        <h3>📞 ${L('Call us','কল করুন')}</h3><p class="meta">+880 1700-000000 (${t('open24')})</p>
        <h3 style="margin-top:1.2rem">✉️ Email</h3><p class="meta">hello@saffronandsmoke.example</p>
        <h3 style="margin-top:1.2rem">💬 WhatsApp</h3>
        <p><a href="https://wa.me/8801700000000" target="_blank" rel="noopener" style="color:var(--primary);font-weight:800">${L('Chat now','এখনই চ্যাট করুন')} →</a></p>
        <h3 style="margin-top:1.2rem">📘📸 ${L('Social','সোশ্যাল')}</h3>
        <p><a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a> · <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a></p>
      </div>
      <div style="border-radius:20px;overflow:hidden;border:1px solid var(--border)">
        <iframe title="Map of Dhaka" width="100%" height="300" style="border:0" loading="lazy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=90.35%2C23.72%2C90.45%2C23.82&layer=mapnik"></iframe></div>
      <p class="meta" style="margin-top:.6rem">📍 Dhaka, Bangladesh</p>
    </div>
  </div></section></div>`;}
function afterContact(){$('#contactForm').addEventListener('submit',e=>{e.preventDefault();
  const name=$('#ctName').value.trim(),email=$('#ctEmail').value.trim(),msg=$('#ctMsg').value.trim();
  if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!msg){$('#ctErr').textContent=t('required');return;}
  const list=store.get('messages',[]);list.push({name,email,subject:$('#ctSubject').value.trim(),msg,at:Date.now()});
  store.set('messages',list);e.target.reset();toast(t('msgSent'));});}
function viewFaq(){return `<div class="wrap"><section style="max-width:860px;margin:0 auto">
  <div class="page-hero"><h1>${t('faq')}</h1></div>
  ${CONTENT.faq.map((f,i)=>`<div class="faq-item reveal d${i%3}">
    <button class="faq-q" type="button">${esc(bn()?f.qBn:f.qEn)}<span>＋</span></button>
    <div class="faq-a"><div>${esc(bn()?f.aBn:f.aEn)}</div></div></div>`).join('')}
  </section></div>`;}
function afterFaq(){$$('.faq-q').forEach(q=>q.addEventListener('click',()=>{
  const item=q.parentElement,open=item.classList.contains('open');
  $$('.faq-item').forEach(x=>{x.classList.remove('open');x.querySelector('.faq-q span').textContent='＋';});
  if(!open){item.classList.add('open');q.querySelector('span').textContent='－';}}));}
function view404(){return `<div class="wrap"><div class="empty" style="padding:7rem 1rem">
  <span class="big">🍽️</span><h1 style="font-family:var(--display);font-size:3rem">404</h1>
  <p>${t('notFound')}</p><a class="btn" href="#/" style="margin-top:1.4rem">${t('goHome')}</a></div></div>`;}
/* ---------- commerce ---------- */
function cartLines(){const lines=Object.entries(cart).map(([id,q])=>({d:dishById(id),q})).filter(x=>x.d);
  const combos=Object.entries(store.get('cartCombos',{})).map(([id,q])=>
    ({combo:CONTENT.combos.find(c=>c.id===id),q})).filter(x=>x.combo);
  return {lines,combos};}
function cartTotals(mode='delivery',promo=0,pointsOff=0,giftOff=0){
  const {lines,combos}=cartLines();
  const sub=lines.reduce((s,x)=>s+finalPrice(x.d)*x.q,0)+combos.reduce((s,x)=>s+x.combo.price*x.q,0);
  const fee=mode==='delivery'?(sub>=1000||sub===0?0:60):0;
  const promoOff=Math.round(sub*promo/100);
  const total=Math.max(0,sub+fee-promoOff-pointsOff-giftOff);
  return {sub,fee,promoOff,total};}
function viewCart(){const {lines,combos}=cartLines();
  if(!lines.length&&!combos.length)return `<div class="wrap"><div class="empty">
    <span class="big">🛒</span><h1 style="font-family:var(--display)">${t('yourCart')}</h1>
    <p>${t('cartEmpty')}</p><a class="btn" href="#/menu" style="margin-top:1.4rem">${t('viewMenu')}</a></div></div>`;
  const tot=cartTotals('delivery',store.get('promo',0));
  return `<div class="wrap"><div class="page-hero"><h1>${t('yourCart')}</h1></div>
  <section style="padding-top:1.6rem"><div class="two-col">
    <div class="form-card reveal in">
      ${lines.map(({d,q})=>`<div class="cart-line">
        <img src="assets/food/${d.cat}.jpg" alt="${esc(dishName(d))}">
        <div style="flex:1"><strong>${esc(dishName(d))}</strong>
        <div class="meta">${money(finalPrice(d))} × ${q}</div></div>
        <span class="qty"><button data-dec="${d.id}" type="button">−</button><strong>${q}</strong>
        <button data-inc="${d.id}" type="button">+</button></span>
        <strong style="min-width:92px;text-align:right">${money(finalPrice(d)*q)}</strong>
        <button class="icon-btn" data-del="${d.id}" type="button" aria-label="${t('remove')}">🗑</button></div>`).join('')}
      ${combos.map(({combo,q})=>`<div class="cart-line">
        <div style="font-size:2.4rem;width:84px;text-align:center">🎁</div>
        <div style="flex:1"><strong>${esc(bn()?combo.nameBn:combo.nameEn)}</strong>
        <div class="meta">${money(combo.price)} × ${q}</div></div>
        <strong>${money(combo.price*q)}</strong>
        <button class="icon-btn" data-delcombo="${combo.id}" type="button" aria-label="${t('remove')}">🗑</button></div>`).join('')}
      <a href="#/menu" style="display:inline-block;margin-top:1.2rem;color:var(--primary);font-weight:800">← ${t('continueShopping')}</a>
    </div>
    <aside class="form-card sticky-box reveal in">
      <h3 style="margin-bottom:1rem">${L('Order Summary','অর্ডারের সারাংশ')}</h3>
      <div class="field"><label>${t('promo')}</label>
        <div style="display:flex;gap:.5rem"><input class="input" id="promoInput" placeholder="SAFFRON10">
        <button class="btn small" id="promoBtn" type="button">${t('apply')}</button></div>
        <p class="error-msg" id="promoMsg"></p></div>
      <div class="summary-row"><span>${t('subtotal')}</span><span>${money(tot.sub)}</span></div>
      <div class="summary-row"><span>${t('deliveryFee')}</span><span>${tot.fee?money(tot.fee):t('free')}</span></div>
      ${tot.promoOff?`<div class="summary-row" style="color:var(--green)"><span>${t('discount')}</span><span>−${money(tot.promoOff)}</span></div>`:''}
      <div class="summary-row total"><span>${t('total')}</span><span>${money(tot.total)}</span></div>
      <p class="meta">${t('freeDel')} · ${t('minOrder')}</p>
      <a class="btn" href="#/checkout" style="width:100%;justify-content:center;margin-top:1.2rem">${t('proceed')} →</a>
    </aside>
  </div></section></div>`;}
function afterCart(){
  const rerender=()=>{saveCart();route();};
  $$('[data-inc]').forEach(b=>b.onclick=()=>{cart[b.dataset.inc]++;rerender();});
  $$('[data-dec]').forEach(b=>b.onclick=()=>{const id=b.dataset.dec;cart[id]--;
    if(cart[id]<=0)delete cart[id];rerender();});
  $$('[data-del]').forEach(b=>b.onclick=()=>{delete cart[b.dataset.del];rerender();});
  $$('[data-delcombo]').forEach(b=>b.onclick=()=>{const c=store.get('cartCombos',{});
    delete c[b.dataset.delcombo];store.set('cartCombos',c);route();});
  const pb=$('#promoBtn');if(pb)pb.onclick=()=>{
    const code=$('#promoInput').value.trim().toUpperCase();
    const codes={SAFFRON10:10,COMBO15:15,WELCOME20:20,...Object.fromEntries(
      store.get('adminPromos',[]).map(p=>[p.code.toUpperCase(),p.percent]))};
    if(codes[code]){store.set('promo',codes[code]);toast(t('promoOk'));route();}
    else $('#promoMsg').textContent=t('promoBad');};
}
function requireLogin(next){if(currentUser())return true;
  store.set('afterLogin',next);toast(t('loginRequired'));location.hash='#/login';return false;}
function viewCheckout(){const u=currentUser();const {lines,combos}=cartLines();
  if(!lines.length&&!combos.length)return viewCart();
  const tot=cartTotals('delivery',store.get('promo',0));
  return `<div class="wrap"><div class="page-hero"><h1>${t('checkout')}</h1></div>
  <section style="padding-top:1.6rem"><form id="checkoutForm"><div class="two-col">
    <div class="form-card reveal in">
      <h3 style="margin-bottom:1rem">🛵 ${L('How would you like it?','কীভাবে নিতে চান?')}</h3>
      <div class="checks" style="margin-bottom:1.2rem">
        <label><input type="radio" name="mode" value="delivery" checked> ${t('delivery')}</label>
        <label><input type="radio" name="mode" value="pickup"> ${t('pickup')}</label></div>
      <div class="field"><label>${t('branch')}</label><select class="input" id="coBranch">
        ${CONTENT.branches.map(b=>`<option value="${b.id}">${esc(bn()?b.nameBn:b.nameEn)}</option>`).join('')}</select></div>
      <div class="form-grid">
        <div class="field"><label>${t('name')} *</label><input class="input" id="coName" required value="${esc(u?u.name:'')}"></div>
        <div class="field"><label>${t('phone')} *</label><input class="input" id="coPhone" required placeholder="+8801XXXXXXXXX"></div>
      </div>
      <div class="field" id="addrField"><label>${t('address')} *</label>
        <textarea class="input" id="coAddress" rows="2"></textarea></div>
      <div class="field"><label>${t('notes')}</label><input class="input" id="coNotes" maxlength="200"></div>
      <h3 style="margin:1.4rem 0 1rem">💳 ${t('payment')}</h3>
      <div class="checks" style="flex-direction:column;align-items:flex-start;gap:.7rem">
        <label><input type="radio" name="pay" value="cash" checked> 💵 ${t('cash')}</label>
        <label><input type="radio" name="pay" value="mobile"> 📱 ${t('mobileBank')}</label>
        <label><input type="radio" name="pay" value="card"> 💳 ${t('card')}</label></div>
      <div class="notice">ℹ️ ${t('demoPay')}</div>
      <div class="form-grid">
        <div class="field"><label>${t('redeem')} (${u?u.points:0} ${t('points')})</label>
          <input class="input" id="coPoints" type="number" min="0" step="100" value="0"></div>
        <div class="field"><label>${t('giftCode')}</label><input class="input" id="coGift" placeholder="SS-XXXX-XXXX"></div>
      </div>
      <p class="error-msg" id="coErr"></p>
    </div>
    <aside class="form-card sticky-box reveal in">
      <h3 style="margin-bottom:1rem">${L('Order Summary','অর্ডারের সারাংশ')}</h3>
      ${lines.map(({d,q})=>`<div class="summary-row"><span>${esc(dishName(d))} × ${q}</span><span>${money(finalPrice(d)*q)}</span></div>`).join('')}
      ${combos.map(({combo,q})=>`<div class="summary-row"><span>🎁 ${esc(bn()?combo.nameBn:combo.nameEn)} × ${q}</span><span>${money(combo.price*q)}</span></div>`).join('')}
      <div class="summary-row"><span>${t('subtotal')}</span><span>${money(tot.sub)}</span></div>
      <div class="summary-row"><span>${t('deliveryFee')}</span><span id="coFee">${tot.fee?money(tot.fee):t('free')}</span></div>
      ${tot.promoOff?`<div class="summary-row" style="color:var(--green)"><span>${t('discount')}</span><span>−${money(tot.promoOff)}</span></div>`:''}
      <div class="summary-row total"><span>${t('total')}</span><span id="coTotal">${money(tot.total)}</span></div>
      <button class="btn" type="submit" style="width:100%;justify-content:center;margin-top:1.2rem">✓ ${t('placeOrder')}</button>
      ${u?'':`<p class="meta" style="margin-top:.8rem">🔐 ${t('loginRequired')}</p>`}
    </aside>
  </div></form></section></div>`;}
function afterCheckout(){
  const form=$('#checkoutForm');if(!form)return;
  const modeEls=$$('input[name=mode]');
  const syncMode=()=>{const mode=$('input[name=mode]:checked').value;
    $('#addrField').style.display=mode==='delivery'?'':'none';
    const tot=cartTotals(mode,store.get('promo',0));
    $('#coFee').textContent=tot.fee?money(tot.fee):t('free');
    $('#coTotal').textContent=money(tot.total);};
  modeEls.forEach(el=>el.addEventListener('change',syncMode));syncMode();
  form.addEventListener('submit',e=>{e.preventDefault();
    if(!requireLogin('#/checkout'))return;
    const u=currentUser(),mode=$('input[name=mode]:checked').value;
    const name=$('#coName').value.trim(),phone=$('#coPhone').value.trim(),
      address=$('#coAddress').value.trim();
    const err=m=>{$('#coErr').textContent=m;};
    if(!name||phone.replace(/\D/g,'').length<10)return err(t('required'));
    if(mode==='delivery'&&!address)return err(t('required'));
    const promo=store.get('promo',0);
    let pointsUse=Math.min(u.points,Math.max(0,+$('#coPoints').value||0));
    pointsUse=Math.floor(pointsUse/100)*100;
    const pointsOff=pointsUse/2;
    let giftOff=0;const giftCode=$('#coGift').value.trim().toUpperCase();
    const giftcards=store.get('giftcards',[]);
    let gift=null;
    if(giftCode){gift=giftcards.find(g=>g.code===giftCode&&g.balance>0);
      if(!gift)return err(L('Gift card not found or empty.','গিফট কার্ড পাওয়া যায়নি বা খালি।'));}
    const base=cartTotals(mode,promo,pointsOff,0);
    if(mode==='delivery'&&base.sub<300)return err(t('minOrder'));
    if(gift){giftOff=Math.min(gift.balance,base.total);gift.balance-=giftOff;
      store.set('giftcards',giftcards);}
    const tot=cartTotals(mode,promo,pointsOff,giftOff);
    const {lines,combos}=cartLines();
    const order={id:'SS'+Date.now().toString(36).toUpperCase(),email:u.email,name,phone,address,
      branch:$('#coBranch').value,mode,pay:$('input[name=pay]:checked').value,
      notes:$('#coNotes').value.trim(),items:lines.map(({d,q})=>({id:d.id,name:d.nameEn,qty:q,price:finalPrice(d)})),
      combos:combos.map(({combo,q})=>({id:combo.id,name:combo.nameEn,qty:q,price:combo.price})),
      subtotal:tot.sub,fee:tot.fee,discount:tot.promoOff+pointsOff+giftOff,total:tot.total,
      status:0,at:Date.now(),demo:true};
    const orders=store.get('orders',[]);orders.unshift(order);store.set('orders',orders);
    const us=users(),me=us.find(x=>x.email===u.email);
    const earned=Math.floor(tot.total/100);
    me.points=me.points-pointsUse+earned;
    me.pointHistory=[...(me.pointHistory||[]),
      ...(pointsUse?[{delta:-pointsUse,why:'Redeemed '+order.id,at:Date.now()}]:[]),
      {delta:earned,why:'Order '+order.id,at:Date.now()}];
    store.set('users',us);
    cart={};saveCart();store.set('cartCombos',{});store.set('promo',0);
    toast(t('orderPlaced'));
    location.hash='#/tracking/'+order.id;});
}
function orderStatusLabel(s){return [t('stReceived'),t('stCooking'),t('stOnWay'),t('stDone')][s]||t('stReceived');}
function viewTracking(id){const u=currentUser();
  if(!u){store.set('afterLogin','#/tracking'+(id?'/'+id:''));location.hash='#/login';return '';}
  const orders=store.get('orders',[]).filter(x=>u.role==='admin'||x.email===u.email);
  const o=id?orders.find(x=>x.id===id):orders[0];
  if(!o)return `<div class="wrap"><div class="empty"><span class="big">🛵</span>
    <h1 style="font-family:var(--display)">${t('trackOrder')}</h1>
    <p>${L('No orders yet. Your next meal is one tap away.','এখনো অর্ডার নেই।')}</p>
    <a class="btn" href="#/menu" style="margin-top:1.4rem">${t('orderNow')}</a></div></div>`;
  const steps=['🧾','👨‍🍳','🛵','✅'];
  return `<div class="wrap"><section style="max-width:860px;margin:0 auto">
    <div class="page-hero"><h1>${t('trackOrder')}</h1>
    <p>${t('orderId')} <strong>${esc(o.id)}</strong> · ${new Date(o.at).toLocaleString()}</p></div>
    <div class="form-card reveal in">
      <div class="steps">${steps.map((ico,i)=>`<div class="step ${i<o.status?'done':i===o.status?(o.status===3?'done':'now'):''}">
        <div class="dot">${ico}</div><span>${orderStatusLabel(i)}</span></div>`).join('')}</div>
      ${o.items.map(it=>`<div class="summary-row"><span>${esc(it.name)} × ${it.qty}</span><span>${money(it.price*it.qty)}</span></div>`).join('')}
      ${(o.combos||[]).map(it=>`<div class="summary-row"><span>🎁 ${esc(it.name)} × ${it.qty}</span><span>${money(it.price*it.qty)}</span></div>`).join('')}
      <div class="summary-row total"><span>${t('total')}</span><span>${money(o.total)}</span></div>
      <p class="meta">📍 ${esc((CONTENT.branches.find(b=>b.id===o.branch)||{}).nameEn||'')} ·
        ${o.mode==='delivery'?t('delivery'):t('pickup')} · ${esc(o.pay)}</p>
      ${o.status<3?`<button class="btn ghost" id="advanceBtn" type="button" style="margin-top:1.2rem">${t('advanceDemo')} →</button>`:''}
    </div></section></div>`;}
function afterTracking(id){const b=$('#advanceBtn');if(!b)return;
  b.onclick=()=>{const u=currentUser();if(!u)return;const orders=store.get('orders',[]);
    const mine=orders.filter(x=>u.role==='admin'||x.email===u.email);
    const o=id?mine.find(x=>x.id===id):mine[0];
    if(o&&o.status<3){o.status++;store.set('orders',orders);route();}};}
function viewBooking(){const u=currentUser();
  const today=new Date().toISOString().slice(0,10);
  return `<div class="wrap"><div class="page-hero"><h1>${t('bookTitle')}</h1>
  <p>${L('Reserve your table in under a minute.','এক মিনিটের কম সময়ে টেবিল রিজার্ভ করুন।')}</p></div>
  <section style="padding-top:1.6rem"><div class="two-col">
    <form class="form-card reveal in" id="bookingForm">
      <div class="form-grid">
        <div class="field"><label>${t('date')} *</label><input class="input" id="bkDate" type="date" min="${today}" required></div>
        <div class="field"><label>${t('time')} *</label><select class="input" id="bkTime">
          ${Array.from({length:24},(_,h)=>`<option>${String(h).padStart(2,'0')}:00</option>`).join('')}</select></div>
        <div class="field"><label>${t('guests')} *</label><select class="input" id="bkGuests">
          ${[1,2,3,4,5,6,7,8,10,12,20].map(n=>`<option ${n===2?'selected':''}>${n}</option>`).join('')}</select></div>
        <div class="field"><label>${t('branch')}</label><select class="input" id="bkBranch">
          ${CONTENT.branches.map(b=>`<option value="${b.id}">${esc(bn()?b.nameBn:b.nameEn)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('name')} *</label><input class="input" id="bkName" required value="${esc(u?u.name:'')}"></div>
        <div class="field"><label>${t('phone')} *</label><input class="input" id="bkPhone" required placeholder="+8801XXXXXXXXX"></div>
      </div>
      <div class="field"><label>${t('occasion')}</label>
        <select class="input" id="bkOccasion">
          <option value="">—</option>
          ${[['Birthday','জন্মদিন'],['Anniversary','বার্ষিকী'],['Family dinner','পারিবারিক ডিনার'],
             ['Business meal','ব্যবসায়িক খাবার'],['Celebration','উদ্‌যাপন']]
            .map(([en,b])=>`<option>${bn()?b:en}</option>`).join('')}</select></div>
      <p class="error-msg" id="bkErr"></p>
      <button class="btn" type="submit">✓ ${t('bookNow')}</button>
      ${u?'':`<p class="meta" style="margin-top:.8rem">🔐 ${t('loginRequired')}</p>`}
    </form>
    <div class="card reveal in"><img src="assets/hero.jpg" alt="" style="width:100%">
      <div style="padding:1.6rem"><h3>🕐 ${t('open24')}</h3>
      <p class="meta">${L('Late-night tables, dawn breakfasts and everything between — book any hour.','গভীর রাতের টেবিল, ভোরের নাস্তা — যেকোনো সময় বুক করুন।')}</p></div></div>
  </div></section></div>`;}
function afterBooking(){$('#bookingForm').addEventListener('submit',e=>{e.preventDefault();
  if(!requireLogin('#/booking'))return;
  const u=currentUser(),date=$('#bkDate').value,name=$('#bkName').value.trim(),phone=$('#bkPhone').value.trim();
  if(!date||!name||phone.replace(/\D/g,'').length<10){$('#bkErr').textContent=t('required');return;}
  const bookings=store.get('bookings',[]);
  bookings.unshift({id:'BK'+Date.now().toString(36).toUpperCase(),email:u.email,name,phone,date,
    time:$('#bkTime').value,guests:+$('#bkGuests').value,branch:$('#bkBranch').value,
    occasion:$('#bkOccasion').value,status:'confirmed',at:Date.now()});
  store.set('bookings',bookings);toast(t('booked'));location.hash='#/account';});}
function viewGiftCards(){const u=currentUser();
  return `<div class="wrap"><div class="page-hero"><h1>🎁 ${t('giftTitle')}</h1>
  <p>${L('Give someone a feast. Redeemable on every dish, every hour.','কাউকে ভোজ উপহার দিন। সব খাবারে, সব সময় ব্যবহারযোগ্য।')}</p></div>
  <section style="padding-top:1.8rem"><div class="two-col">
    <form class="form-card reveal in" id="giftForm"><h3 style="margin-bottom:1rem">${t('buyGift')}</h3>
      <div class="field"><label>${t('amount')}</label><select class="input" id="giftAmount">
        ${[500,1000,2000,5000].map(v=>`<option value="${v}">${money(v)}</option>`).join('')}</select></div>
      <div class="notice">ℹ️ ${t('demoPay')}</div>
      <button class="btn" type="submit">🎁 ${t('buyGift')}</button>
      ${u?'':`<p class="meta" style="margin-top:.8rem">🔐 ${t('loginRequired')}</p>`}
      <p id="giftResult" style="margin-top:1rem;font-weight:800"></p></form>
    <form class="form-card reveal in" id="giftCheck"><h3 style="margin-bottom:1rem">${t('checkBalance')}</h3>
      <div class="field"><label>${t('giftCode')}</label><input class="input" id="giftCheckCode" placeholder="SS-XXXX-XXXX"></div>
      <button class="btn ghost" type="submit">${t('checkBalance')}</button>
      <p id="giftCheckResult" style="margin-top:1rem;font-weight:800"></p></form>
  </div></section></div>`;}
function afterGiftCards(){
  $('#giftForm').addEventListener('submit',e=>{e.preventDefault();
    if(!requireLogin('#/giftcards'))return;
    const amount=+$('#giftAmount').value;
    const code='SS-'+Math.random().toString(36).slice(2,6).toUpperCase()+'-'+
      Math.random().toString(36).slice(2,6).toUpperCase();
    const list=store.get('giftcards',[]);
    list.push({code,balance:amount,initial:amount,buyer:currentUser().email,at:Date.now()});
    store.set('giftcards',list);
    $('#giftResult').textContent='🎁 '+code+' · '+money(amount);toast(t('saved'));});
  $('#giftCheck').addEventListener('submit',e=>{e.preventDefault();
    const code=$('#giftCheckCode').value.trim().toUpperCase();
    const g=store.get('giftcards',[]).find(x=>x.code===code);
    $('#giftCheckResult').textContent=g?money(g.balance):
      L('Card not found.','কার্ড পাওয়া যায়নি।');});}
/* ---------- account ---------- */
function viewLogin(){return `<div class="wrap"><section style="max-width:520px;margin:0 auto">
  <div class="page-hero"><h1>${t('welcomeBack')}</h1></div>
  <form class="form-card reveal in" id="loginForm">
    <div class="field"><label>${t('email')}</label><input class="input" id="liEmail" type="email" required autocomplete="email"></div>
    <div class="field"><label>${t('password')}</label><input class="input" id="liPass" type="password" required autocomplete="current-password"></div>
    <p class="error-msg" id="liErr"></p>
    <button class="btn" type="submit" style="width:100%;justify-content:center">${t('login')}</button>
    <p class="meta" style="margin-top:1rem;text-align:center">${t('noAccount')}
      <a href="#/signup" style="color:var(--primary);font-weight:800">${t('signup')}</a></p>
    <div class="notice">${t('loginDemo')}</div>
  </form></section></div>`;}
function afterLogin(){$('#loginForm').addEventListener('submit',async e=>{e.preventDefault();
  if(Date.now()<loginAttempts.until){$('#liErr').textContent=t('tooMany');return;}
  const email=$('#liEmail').value.trim().toLowerCase(),pass=$('#liPass').value;
  const u=users().find(x=>x.email===email);
  const ok=u&&(await hashPass(pass,u.salt))===u.passHash;
  if(!ok){loginAttempts.count++;
    if(loginAttempts.count>=5){loginAttempts.until=Date.now()+60000;loginAttempts.count=0;}
    $('#liErr').textContent=t('wrongLogin');return;}
  loginAttempts.count=0;store.set('session',{email:u.email,at:Date.now()});
  toast(t('welcomeBack')+', '+u.name+'!');
  const next=store.get('afterLogin',null);store.set('afterLogin',null);
  location.hash=next||(u.role==='admin'?'#/admin':'#/account');renderChrome();});}
function viewSignup(){return `<div class="wrap"><section style="max-width:520px;margin:0 auto">
  <div class="page-hero"><h1>${t('createAccount')}</h1>
  <p>${L('Browse freely — account only for ordering, booking and rewards.','ফ্রি দেখুন — অ্যাকাউন্ট শুধু অর্ডার, বুকিং ও রিওয়ার্ডের জন্য।')}</p></div>
  <form class="form-card reveal in" id="signupForm">
    <div class="field"><label>${t('name')}</label><input class="input" id="suName" required maxlength="80" autocomplete="name"></div>
    <div class="field"><label>${t('email')}</label><input class="input" id="suEmail" type="email" required autocomplete="email"></div>
    <div class="field"><label>${t('password')}</label><input class="input" id="suPass" type="password" required autocomplete="new-password"></div>
    <p class="error-msg" id="suErr"></p>
    <button class="btn" type="submit" style="width:100%;justify-content:center">${t('signup')}</button>
    <p class="meta" style="margin-top:1rem;text-align:center">${t('haveAccount')}
      <a href="#/login" style="color:var(--primary);font-weight:800">${t('login')}</a></p>
  </form></section></div>`;}
function afterSignup(){$('#signupForm').addEventListener('submit',async e=>{e.preventDefault();
  const name=$('#suName').value.trim(),email=$('#suEmail').value.trim().toLowerCase(),pass=$('#suPass').value;
  const err=m=>{$('#suErr').textContent=m;};
  if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return err(t('required'));
  if(pass.length<6)return err(t('shortPass'));
  const us=users();if(us.find(u=>u.email===email))return err(t('emailTaken'));
  const salt=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>b.toString(16).padStart(2,'0')).join('');
  us.push({name,email,salt,passHash:await hashPass(pass,salt),role:'customer',
    points:100,pointHistory:[{delta:100,why:'Welcome bonus',at:Date.now()}],created:Date.now()});
  store.set('users',us);store.set('session',{email,at:Date.now()});
  toast(t('accountCreated'));
  const next=store.get('afterLogin',null);store.set('afterLogin',null);
  location.hash=next||'#/account';renderChrome();});}
function accountShell(active,inner){const u=currentUser();
  const links=[['#/account','account','👤'],['#/myorders','myorders','🧾'],['#/loyalty','loyalty','⭐']];
  return `<div class="wrap"><section><div class="admin-layout">
    <aside class="admin-side">
      <div style="padding:.6rem .9rem"><span class="avatar">${esc(u.name[0]||'U')}</span>
      <div style="font-weight:900;margin-top:.5rem">${esc(u.name)}</div>
      <div class="meta">${esc(u.email)}</div>
      <div class="meta">⭐ ${u.points} ${t('points')}</div></div>
      ${links.map(([href,k,ico])=>`<a href="${href}" class="${active===k?'active':''}">${ico} ${t(k)}</a>`).join('')}
      ${u.role==='admin'?`<a href="#/admin">🛠 ${t('admin')}</a>`:''}
      <a href="#" id="logoutLink">🚪 ${t('logout')}</a>
    </aside><div>${inner}</div></div></section></div>`;}
function bindLogout(){const l=$('#logoutLink');if(l)l.onclick=e=>{e.preventDefault();
  store.set('session',null);renderChrome();location.hash='#/';};}
function viewAccount(){const u=currentUser();if(!u){location.hash='#/login';return '';}
  const bookings=store.get('bookings',[]).filter(b=>b.email===u.email);
  const orders=store.get('orders',[]).filter(o=>o.email===u.email);
  return accountShell('account',`
    <h1 style="font-family:var(--display);font-size:2.2rem">${t('welcomeBack')}, ${esc(u.name)} 👋</h1>
    <div class="stat-grid" style="grid-template-columns:repeat(3,1fr);margin-top:1.4rem">
      <div class="stat"><div class="num">${orders.length}</div><div class="lbl">${t('myorders')}</div></div>
      <div class="stat"><div class="num">${u.points}</div><div class="lbl">${t('loyalty')}</div></div>
      <div class="stat"><div class="num">${bookings.length}</div><div class="lbl">${t('booking')}</div></div>
    </div>
    <h2 style="margin:1.6rem 0 1rem">📅 ${t('booking')}</h2>
    ${bookings.length?`<div class="table-wrap"><table><tr><th>${t('date')}</th><th>${t('time')}</th>
      <th>${t('guests')}</th><th>${t('branch')}</th><th>${t('status')}</th></tr>
      ${bookings.map(b=>`<tr><td>${esc(b.date)}</td><td>${esc(b.time)}</td><td>${b.guests}</td>
      <td>${esc((CONTENT.branches.find(x=>x.id===b.branch)||{}).nameEn||b.branch)}</td>
      <td><span class="status ok">${esc(b.status)}</span></td></tr>`).join('')}</table></div>`
    :`<p class="meta">${L('No bookings yet.','এখনো বুকিং নেই।')} <a href="#/booking" style="color:var(--primary);font-weight:800">${t('booking')} →</a></p>`}
    <div style="display:flex;gap:1rem;margin-top:2rem;flex-wrap:wrap">
      <a class="btn" href="#/menu">${t('orderNow')}</a><a class="btn ghost" href="#/booking">${t('booking')}</a></div>`);}
function viewMyOrders(){const u=currentUser();if(!u){location.hash='#/login';return '';}
  const orders=store.get('orders',[]).filter(o=>o.email===u.email);
  return accountShell('myorders',`<h1 style="font-family:var(--display);font-size:2.2rem;margin-bottom:1.4rem">${t('myorders')}</h1>
  ${orders.length?`<div class="table-wrap"><table><tr><th>${t('orderId')}</th><th>${t('placedOn')}</th>
    <th>${L('Items','আইটেম')}</th><th>${t('total')}</th><th>${t('status')}</th><th></th></tr>
    ${orders.map(o=>`<tr><td><strong>${esc(o.id)}</strong></td>
      <td>${new Date(o.at).toLocaleDateString()}</td>
      <td>${o.items.reduce((s,i)=>s+i.qty,0)+(o.combos||[]).reduce((s,i)=>s+i.qty,0)}</td>
      <td>${money(o.total)}</td><td><span class="status ${o.status===3?'ok':'warn'}">${orderStatusLabel(o.status)}</span></td>
      <td><a href="#/tracking/${o.id}" style="color:var(--primary);font-weight:800">${t('trackOrder')} →</a></td></tr>`).join('')}
    </table></div>`
  :`<div class="empty"><span class="big">🧾</span>${L('No orders yet.','এখনো অর্ডার নেই।')}
    <br><a class="btn" href="#/menu" style="margin-top:1.2rem">${t('orderNow')}</a></div>`}`);}
function viewLoyalty(){const u=currentUser();if(!u){location.hash='#/login';return '';}
  const hist=[...(u.pointHistory||[])].reverse();
  return accountShell('loyalty',`<h1 style="font-family:var(--display);font-size:2.2rem;margin-bottom:1.4rem">⭐ ${t('loyalty')}</h1>
  <div class="hero-band" style="text-align:center"><div style="font-size:3.4rem;font-weight:900">${u.points}</div>
    <div>${t('yourPoints')} · = ${money(Math.floor(u.points/100)*50)} ${L('off','ছাড়')}</div></div>
  <p class="meta" style="margin:1.2rem 0">${t('earnInfo')}</p>
  ${hist.length?`<div class="table-wrap"><table><tr><th>${t('date')}</th><th>${L('Reason','কারণ')}</th><th>${t('points')}</th></tr>
    ${hist.map(h=>`<tr><td>${new Date(h.at).toLocaleDateString()}</td><td>${esc(h.why)}</td>
    <td style="font-weight:900;color:${h.delta>=0?'var(--green)':'var(--accent)'}">${h.delta>=0?'+':''}${h.delta}</td></tr>`).join('')}
    </table></div>`:''}
  <a class="btn" href="#/menu" style="margin-top:1.6rem">${t('orderNow')} →</a>`);}
/* ---------- admin ---------- */
const ADMIN_NAV=[['','Dashboard','📊'],['orders','Orders','🧾'],['menu','Menu Manager','🍽️'],
 ['categories','Categories','🗂️'],['bookings','Bookings','📅'],['reviews','Reviews Moderation','⭐'],
 ['news','News Manager','📰'],['offers','Offers Manager','🎁'],['customers','Customers','👥'],
 ['reports','Reports','📈']];
function demoSeedOrders(){
  // Clearly-labelled demo rows so admin/reports are demonstrable before real orders exist.
  const days=[0,1,2,3,4,5,6];
  return days.map((d,i)=>({id:'DEMO-'+(100+i),email:'demo@example.com',name:'Demo Guest',
    branch:CONTENT.branches[i%CONTENT.branches.length].id,mode:i%2?'pickup':'delivery',
    pay:['cash','mobile','card'][i%3],items:[{name:'Demo dish',qty:2,price:450}],
    combos:[],subtotal:900+i*220,fee:i%2?0:60,discount:0,total:960+i*220,
    status:3,at:Date.now()-d*86400000,demo:true}));}
function adminOrders(){return [...store.get('orders',[]),...demoSeedOrders()];}
function adminShell(active,inner){const u=currentUser();
  return `<div class="wrap"><section><div class="admin-layout">
    <aside class="admin-side"><div style="padding:.6rem .9rem">
      <strong>🛠 ${t('admin')}</strong><div class="meta">${esc(u.name)} · ${esc(u.email)}</div>
      <span class="label">${t('demoData')}</span></div>
      ${ADMIN_NAV.map(([slug,label,ico])=>`<a href="#/admin${slug?'/'+slug:''}"
        class="${active===slug?'active':''}">${ico} ${label}</a>`).join('')}
      <a href="#/account">👤 ${t('account')}</a><a href="#" id="logoutLink">🚪 ${t('logout')}</a>
    </aside><div>${inner}</div></div></section></div>`;}
function viewAdmin(section=''){
  const u=currentUser();
  if(!u){store.set('afterLogin','#/admin');location.hash='#/login';return '';}
  if(u.role!=='admin')return `<div class="wrap"><div class="empty"><span class="big">🔐</span>
    <h1 style="font-family:var(--display)">${L('Admins only','শুধু অ্যাডমিন')}</h1>
    <p>${t('loginDemo')}</p><a class="btn" href="#/login" style="margin-top:1.2rem">${t('login')}</a></div></div>`;
  const orders=adminOrders(),bookings=store.get('bookings',[]),
    customers=users().filter(x=>x.role!=='admin'),newsletter=store.get('newsletter',[]);
  const revenue=orders.reduce((s,o)=>s+o.total,0);
  const head=(title)=>`<h1 style="font-family:var(--display);font-size:2.2rem;margin-bottom:1.4rem">${title}</h1>`;
  if(section===''||section==='dashboard'){
    const last7=[...Array(7)].map((_,i)=>{const day=new Date();day.setDate(day.getDate()-(6-i));
      const sum=orders.filter(o=>new Date(o.at).toDateString()===day.toDateString())
        .reduce((s,o)=>s+o.total,0);
      return {label:day.toLocaleDateString(undefined,{weekday:'short'}),sum};});
    const max=Math.max(...last7.map(x=>x.sum),1);
    return adminShell('',head('📊 Dashboard')+`
    <div class="notice">ℹ️ ${L('Includes clearly-labelled demo orders until real orders arrive.','আসল অর্ডার না আসা পর্যন্ত লেবেল করা ডেমো অর্ডারসহ।')}</div>
    <div class="stat-grid">
      <div class="stat"><div class="num">${money(revenue)}</div><div class="lbl">${L('Revenue (incl. demo)','আয় (ডেমোসহ)')}</div></div>
      <div class="stat"><div class="num">${orders.length}</div><div class="lbl">${t('myorders')}</div></div>
      <div class="stat"><div class="num">${bookings.length}</div><div class="lbl">${t('booking')}</div></div>
      <div class="stat"><div class="num">${customers.length+newsletter.length}</div><div class="lbl">${L('Customers + subscribers','গ্রাহক + সাবস্ক্রাইবার')}</div></div>
    </div>
    <div class="form-card"><h3>${L('Revenue — last 7 days','আয় — শেষ ৭ দিন')}</h3>
      <div class="bars">${last7.map(x=>`<div class="bar-col">
        <span class="meta">${money(x.sum)}</span>
        <div class="bar" style="height:${Math.max(6,x.sum/max*100)}%"></div>
        <span class="bar-lbl">${x.label}</span></div>`).join('')}</div></div>
    <div style="margin-top:1.6rem;display:flex;gap:1rem;flex-wrap:wrap">
      <button class="btn ghost" id="exportBtn" type="button">⬇ ${t('exportData')}</button>
      <a class="btn ghost" href="#/admin/reports">📈 Reports</a></div>`);
  }
  if(section==='orders')return adminShell('orders',head('🧾 Orders')+`
    <div class="table-wrap"><table><tr><th>${t('orderId')}</th><th>${t('name')}</th><th>${t('branch')}</th>
    <th>${t('total')}</th><th>${t('status')}</th><th></th></tr>
    ${orders.map(o=>`<tr><td><strong>${esc(o.id)}</strong>${o.demo?' <span class="label">'+t('demoData')+'</span>':''}</td>
      <td>${esc(o.name||o.email)}</td>
      <td>${esc((CONTENT.branches.find(b=>b.id===o.branch)||{}).nameEn||o.branch)}</td>
      <td>${money(o.total)}</td>
      <td><span class="status ${o.status===3?'ok':'warn'}">${orderStatusLabel(o.status)}</span></td>
      <td>${o.demo?'':`<button class="btn small ghost" data-advance="${esc(o.id)}" type="button" ${o.status>=3?'disabled':''}>→</button>`}</td></tr>`).join('')}
    </table></div>`);
  if(section==='menu'){const overrides=store.get('menuOverrides',{});
    return adminShell('menu',head('🍽️ Menu Manager')+`
    <div class="field"><input class="input" id="adminMenuSearch" type="search" placeholder="${t('search')}"></div>
    <div class="table-wrap"><table><tr><th>${L('Dish','খাবার')}</th><th>${L('Category','ধরন')}</th>
    <th>${L('Price (BDT)','দাম (টাকা)')}</th><th>${L('Available','পাওয়া যাচ্ছে')}</th><th></th></tr>
    <tbody id="adminMenuBody">${MENU_ITEMS.map(d=>{const ov=overrides[d.id]||{};
      return `<tr data-name="${esc(d.nameEn.toLowerCase())}"><td><strong>${esc(d.nameEn)}</strong>
      <div class="meta">${esc(d.nameBn)}</div></td><td>${esc(catById(d.cat).en)}</td>
      <td><input class="input" style="width:120px" type="number" min="10" value="${ov.price||d.price}" data-price="${d.id}"></td>
      <td><input type="checkbox" data-avail="${d.id}" ${ov.available===false?'':'checked'}></td>
      <td><button class="btn small" data-save-dish="${d.id}" type="button">${t('save')}</button></td></tr>`;}).join('')}
    </tbody></table></div>
    <p class="meta" style="margin-top:1rem">${L('Price/availability overrides are saved locally and applied on the menu.','দাম/প্রাপ্যতা স্থানীয়ভাবে সংরক্ষিত হয়।')}</p>`);}
  if(section==='categories')return adminShell('categories',head('🗂️ Categories')+`
    <div class="grid c3">${MENU_CATEGORIES.map((c,i)=>`<div class="card reveal d${i%3}" style="padding:1.6rem;text-align:center">
      <div style="font-size:2.4rem">${c.icon}</div><h3>${esc(c.en)}</h3><div class="meta">${esc(c.bn)}</div>
      <div class="price" style="margin-top:.6rem">${MENU_ITEMS.filter(d=>d.cat===c.id).length}</div>
      <div class="meta">${t('dishes')}</div>
      <a class="btn small ghost" href="#/menu?cat=${c.id}" style="margin-top:.8rem">${t('viewMenu')}</a></div>`).join('')}</div>`);
  if(section==='bookings')return adminShell('bookings',head('📅 Bookings')+
    (bookings.length?`<div class="table-wrap"><table><tr><th>${t('name')}</th><th>${t('date')}</th>
      <th>${t('time')}</th><th>${t('guests')}</th><th>${t('branch')}</th><th>${t('status')}</th><th></th></tr>
      ${bookings.map(b=>`<tr><td>${esc(b.name)}<div class="meta">${esc(b.phone)}</div></td>
      <td>${esc(b.date)}</td><td>${esc(b.time)}</td><td>${b.guests}</td>
      <td>${esc((CONTENT.branches.find(x=>x.id===b.branch)||{}).nameEn||b.branch)}</td>
      <td><span class="status ${b.status==='confirmed'?'ok':'bad'}">${esc(b.status)}</span></td>
      <td><button class="btn small ghost" data-cancel-booking="${esc(b.id)}" type="button" ${b.status!=='confirmed'?'disabled':''}>✕</button></td></tr>`).join('')}
      </table></div>`
    :`<div class="empty"><span class="big">📅</span>${L('No bookings yet.','এখনো বুকিং নেই।')}</div>`));
  if(section==='reviews'){const userReviews=store.get('userReviews',[]);
    return adminShell('reviews',head('⭐ Reviews Moderation')+`
    <div class="table-wrap"><table><tr><th>${t('name')}</th><th>${t('yourRating')}</th><th>${t('message')}</th><th></th></tr>
    ${userReviews.map(r=>`<tr><td>${esc(r.name)}</td><td><span class="stars">${stars(r.rating)}</span></td>
      <td>${esc(r.textEn)}</td>
      <td><button class="btn small ghost" data-del-review="${esc(r.id)}" type="button">🗑 ${t('delete')}</button></td></tr>`).join('')
      ||`<tr><td colspan="4">${L('No customer reviews yet — seeded reviews show on the public page.','এখনো গ্রাহক রিভিউ নেই।')}</td></tr>`}
    </table></div>
    <p class="meta" style="margin-top:1rem">${CONTENT.reviews.length} ${L('seeded reviews on public page.','টি সিড রিভিউ পাবলিক পেজে আছে।')}</p>`);}
  if(section==='news')return adminShell('news',head('📰 News Manager')+`
    <form class="form-card" id="adminNewsForm" style="margin-bottom:1.6rem">
      <div class="form-grid">
        <div class="field"><label>Title (EN)</label><input class="input" id="anTitleEn" required></div>
        <div class="field"><label>শিরোনাম (BN)</label><input class="input" id="anTitleBn" required></div>
      </div>
      <div class="field"><label>Body (EN)</label><textarea class="input" id="anBodyEn" rows="3" required></textarea></div>
      <div class="field"><label>বিবরণ (BN)</label><textarea class="input" id="anBodyBn" rows="3" required></textarea></div>
      <button class="btn" type="submit">+ ${L('Publish News','সংবাদ প্রকাশ করুন')}</button></form>
    <div class="table-wrap"><table><tr><th>${t('date')}</th><th>Title</th><th></th></tr>
    ${[...store.get('adminNews',[]),...CONTENT.news].map(n=>`<tr><td>${esc(n.date)}</td>
      <td>${esc(n.titleEn)}</td><td><a href="#/news/${n.id}" style="color:var(--primary);font-weight:800">${t('readMore')}</a></td></tr>`).join('')}
    </table></div>`);
  if(section==='offers')return adminShell('offers',head('🎁 Offers Manager')+`
    <form class="form-card" id="adminPromoForm" style="margin-bottom:1.6rem">
      <div class="form-grid">
        <div class="field"><label>${L('Promo code','প্রোমো কোড')}</label>
          <input class="input" id="apCode" required placeholder="EID25" maxlength="20"></div>
        <div class="field"><label>${L('Percent off','শতাংশ ছাড়')}</label>
          <input class="input" id="apPercent" type="number" min="1" max="90" required></div>
      </div>
      <button class="btn" type="submit">+ ${L('Create Promo','প্রোমো তৈরি করুন')}</button></form>
    <div class="table-wrap"><table><tr><th>Code</th><th>%</th></tr>
    ${[['SAFFRON10',10],['COMBO15',15],['WELCOME20',20],
       ...store.get('adminPromos',[]).map(p=>[p.code,p.percent])]
      .map(([c,p])=>`<tr><td><strong>${esc(c)}</strong></td><td>${p}%</td></tr>`).join('')}
    </table></div>
    <p class="meta" style="margin-top:1rem">${CONTENT.combos.length} ${L('combo deals live on Offers page.','টি কম্বো ডিল অফার পেজে আছে।')}</p>`);
  if(section==='customers')return adminShell('customers',head('👥 Customers')+`
    <div class="table-wrap"><table><tr><th>${t('name')}</th><th>${t('email')}</th>
    <th>${t('loyalty')}</th><th>${L('Joined','যোগ দিয়েছেন')}</th></tr>
    ${customers.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.email)}</td>
      <td>⭐ ${c.points}</td><td>${new Date(c.created).toLocaleDateString()}</td></tr>`).join('')
      ||`<tr><td colspan="4">${L('No registered customers yet.','এখনো নিবন্ধিত গ্রাহক নেই।')}</td></tr>`}
    </table></div>
    <h3 style="margin:1.8rem 0 1rem">✉️ ${L('Newsletter subscribers','নিউজলেটার সাবস্ক্রাইবার')} (${newsletter.length})</h3>
    <div class="table-wrap"><table>${newsletter.map(e=>`<tr><td>${esc(e)}</td></tr>`).join('')
      ||`<tr><td>${L('None yet.','এখনো নেই।')}</td></tr>`}</table></div>
    <h3 style="margin:1.8rem 0 1rem">💬 ${L('Contact messages','যোগাযোগ বার্তা')} (${store.get('messages',[]).length})</h3>
    <div class="table-wrap"><table>${store.get('messages',[]).map(m=>
      `<tr><td><strong>${esc(m.name)}</strong><div class="meta">${esc(m.email)}</div></td>
       <td>${esc(m.subject||'')}</td><td>${esc(m.msg)}</td></tr>`).join('')
      ||`<tr><td>${L('None yet.','এখনো নেই।')}</td></tr>`}</table></div>`);
  if(section==='reports'){
    const byBranch=CONTENT.branches.map(b=>({name:b.nameEn,
      sum:orders.filter(o=>o.branch===b.id).reduce((s,o)=>s+o.total,0),
      count:orders.filter(o=>o.branch===b.id).length}));
    const maxB=Math.max(...byBranch.map(x=>x.sum),1);
    const topDishes=[...MENU_ITEMS].sort((a,b)=>b.reviews-a.reviews).slice(0,8);
    return adminShell('reports',head('📈 Reports')+`
    <div class="notice">ℹ️ ${L('Analytics + sales reports. Includes labelled demo orders; connect real analytics IDs later — no fake live numbers.','অ্যানালিটিক্স + বিক্রয় রিপোর্ট। ডেমো অর্ডার লেবেলসহ।')}</div>
    <div class="stat-grid">
      <div class="stat"><div class="num">${money(revenue)}</div><div class="lbl">${L('Total revenue','মোট আয়')}</div></div>
      <div class="stat"><div class="num">${orders.length}</div><div class="lbl">${t('myorders')}</div></div>
      <div class="stat"><div class="num">${money(orders.length?revenue/orders.length:0)}</div><div class="lbl">${L('Avg. order','গড় অর্ডার')}</div></div>
      <div class="stat"><div class="num">${customers.length}</div><div class="lbl">${L('Customers','গ্রাহক')}</div></div>
    </div>
    <div class="form-card" style="margin-bottom:1.6rem"><h3>${L('Revenue by branch','শাখা অনুযায়ী আয়')}</h3>
      <div class="bars">${byBranch.map(x=>`<div class="bar-col"><span class="meta">${money(x.sum)}</span>
        <div class="bar" style="height:${Math.max(6,x.sum/maxB*100)}%"></div>
        <span class="bar-lbl">${esc(x.name.replace('Saffron & Smoke ','').replace('Saffron & Smoke','Main'))} (${x.count})</span></div>`).join('')}</div></div>
    <div class="form-card"><h3 style="margin-bottom:1rem">${L('Top dishes by reviews','রিভিউ অনুযায়ী শীর্ষ খাবার')}</h3>
      <div class="table-wrap"><table><tr><th>${L('Dish','খাবার')}</th><th>${t('yourRating')}</th><th>${t('reviews')}</th><th>${L('Price','দাম')}</th></tr>
      ${topDishes.map(d=>`<tr><td>${esc(d.nameEn)}</td><td><span class="stars">${stars(d.rating)}</span> ${d.rating}</td>
        <td>${d.reviews}</td><td>${money(finalPrice(d))}</td></tr>`).join('')}</table></div></div>
    <button class="btn ghost" id="exportBtn" type="button" style="margin-top:1.6rem">⬇ ${t('exportData')}</button>`);
  }
  return view404();
}
function afterAdmin(section){
  bindLogout();
  const exp=$('#exportBtn');
  if(exp)exp.onclick=()=>{
    const data={exportedAt:new Date().toISOString(),orders:store.get('orders',[]),
      bookings:store.get('bookings',[]),newsletter:store.get('newsletter',[]),
      menuOverrides:store.get('menuOverrides',{}),giftcards:store.get('giftcards',[])};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='saffron-and-smoke-export.json';a.click();URL.revokeObjectURL(a.href);
    toast(t('saved'));};
  $$('[data-advance]').forEach(b=>b.onclick=()=>{
    const orders=store.get('orders',[]);const o=orders.find(x=>x.id===b.dataset.advance);
    if(o&&o.status<3){o.status++;store.set('orders',orders);route();}});
  $$('[data-cancel-booking]').forEach(b=>b.onclick=()=>{
    const list=store.get('bookings',[]);const bk=list.find(x=>x.id===b.dataset.cancelBooking);
    if(bk){bk.status='cancelled';store.set('bookings',list);route();}});
  $$('[data-del-review]').forEach(b=>b.onclick=()=>{
    store.set('userReviews',store.get('userReviews',[]).filter(r=>r.id!==b.dataset.delReview));
    toast(t('saved'));route();});
  $$('[data-save-dish]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.saveDish,overrides=store.get('menuOverrides',{});
    const price=+document.querySelector(`[data-price="${id}"]`).value;
    const avail=document.querySelector(`[data-avail="${id}"]`).checked;
    if(price>=10)overrides[id]={price,available:avail};
    store.set('menuOverrides',overrides);applyMenuOverrides();toast(t('saved'));});
  const search=$('#adminMenuSearch');
  if(search)search.addEventListener('input',()=>{
    const q=search.value.toLowerCase();
    $$('#adminMenuBody tr').forEach(tr=>tr.style.display=
      tr.dataset.name.includes(q)?'':'none');});
  const nf=$('#adminNewsForm');
  if(nf)nf.addEventListener('submit',e=>{e.preventDefault();
    const list=store.get('adminNews',[]);
    list.unshift({id:'n'+Date.now(),date:new Date().toISOString().slice(0,10),
      titleEn:$('#anTitleEn').value.trim(),titleBn:$('#anTitleBn').value.trim(),
      bodyEn:$('#anBodyEn').value.trim(),bodyBn:$('#anBodyBn').value.trim(),
      tagEn:'Announcement',tagBn:'ঘোষণা'});
    store.set('adminNews',list);toast(t('saved'));route();});
  const pf=$('#adminPromoForm');
  if(pf)pf.addEventListener('submit',e=>{e.preventDefault();
    const list=store.get('adminPromos',[]);
    list.push({code:$('#apCode').value.trim().toUpperCase(),
      percent:Math.min(90,Math.max(1,+$('#apPercent').value||0))});
    store.set('adminPromos',list);toast(t('saved'));route();});
}
function applyMenuOverrides(){const overrides=store.get('menuOverrides',{});
  MENU_ITEMS.forEach(d=>{const ov=overrides[d.id];
    if(ov&&ov.price)d.price=ov.price;
    if(ov)d.available=ov.available!==false;});}
/* ---------- router ---------- */
const VIEWS=['home','menu','dish','offers','cart','checkout','tracking','booking','gallery',
 'reviews','news','news-detail','about','branches','branch-detail','contact','faq','giftcards',
 'login','signup','account','myorders','loyalty','admin-dashboard','admin-orders','admin-menu',
 'admin-categories','admin-bookings','admin-reviews','admin-news','admin-offers','admin-customers',
 'admin-reports'];
function route(){
  clearInterval(window._cdTimer);clearInterval(window._carTimer);
  renderChrome();
  const raw=(location.hash||'#/').slice(2);
  const [pathPart,queryPart]=raw.split('?');
  const seg=pathPart.split('/').filter(Boolean);
  const params=new URLSearchParams(queryPart||'');
  const app=$('#app');let html='',after=null;
  const page=seg[0]||'';
  if(page===''){html=viewHome();after=afterHome;}
  else if(page==='menu'){html=viewMenu(params);after=afterMenu;}
  else if(page==='dish'){html=viewDish(seg[1]);after=()=>afterDish(seg[1]);}
  else if(page==='offers'){html=viewOffers();after=afterOffers;}
  else if(page==='cart'){html=viewCart();after=afterCart;}
  else if(page==='checkout'){html=viewCheckout();after=afterCheckout;}
  else if(page==='tracking'){html=viewTracking(seg[1]);after=()=>afterTracking(seg[1]);}
  else if(page==='booking'){html=viewBooking();after=afterBooking;}
  else if(page==='gallery'){html=viewGallery();after=afterGallery;}
  else if(page==='reviews'){html=viewReviews();after=afterReviews;}
  else if(page==='news'&&seg[1]){html=viewNewsDetail(seg[1]);}
  else if(page==='news'){html=viewNews();}
  else if(page==='about'){html=viewAbout();after=animateCounters;}
  else if(page==='branches'){html=viewBranches();}
  else if(page==='branch'){html=viewBranch(seg[1]);}
  else if(page==='contact'){html=viewContact();after=afterContact;}
  else if(page==='faq'){html=viewFaq();after=afterFaq;}
  else if(page==='giftcards'){html=viewGiftCards();after=afterGiftCards;}
  else if(page==='login'){html=viewLogin();after=afterLogin;}
  else if(page==='signup'){html=viewSignup();after=afterSignup;}
  else if(page==='account'){html=viewAccount();after=bindLogout;}
  else if(page==='myorders'){html=viewMyOrders();after=bindLogout;}
  else if(page==='loyalty'){html=viewLoyalty();after=bindLogout;}
  else if(page==='admin'){const section=seg[1]||'';html=viewAdmin(section);
    after=()=>afterAdmin(section);}
  else html=view404();
  app.innerHTML=`<div class="page-enter">${html}</div>`;
  bindAddButtons(app);observeReveals();
  if(after)after();
  $('#mainNav').classList.remove('open');
  window.scrollTo({top:0,behavior:'instant'in window?'instant':'auto'});
  document.title='Saffron & Smoke — '+(page?page[0].toUpperCase()+page.slice(1):'Every Cuisine. Every Hour.');
}
/* ---------- global chrome events ---------- */
function initChrome(){
  $('#langToggle').onclick=()=>{prefs.lang=bn()?'en':'bn';store.set('prefs',prefs);route();};
  $('#themeToggle').onclick=()=>{prefs.theme=prefs.theme==='dark'?'light':'dark';
    store.set('prefs',prefs);route();};
  $('#currencyToggle').onclick=()=>{prefs.currency=prefs.currency==='BDT'?'USD':'BDT';
    store.set('prefs',prefs);route();};
  $('#burger').onclick=()=>{const nav=$('#mainNav');nav.classList.toggle('open');
    $('#burger').setAttribute('aria-expanded',nav.classList.contains('open'));};
  addEventListener('scroll',()=>{$('#siteHeader').classList.toggle('scrolled',scrollY>10);},
    {passive:true});
  const glow=$('#cursorGlow');
  addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},
    {passive:true});
  document.addEventListener('click',e=>{const btn=e.target.closest('.btn');if(!btn)return;
    const r=btn.getBoundingClientRect(),rip=document.createElement('span');
    rip.className='ripple';const size=Math.max(r.width,r.height);
    rip.style.width=rip.style.height=size+'px';
    rip.style.left=(e.clientX-r.left-size/2)+'px';rip.style.top=(e.clientY-r.top-size/2)+'px';
    btn.appendChild(rip);setTimeout(()=>rip.remove(),650);});
  addEventListener('hashchange',route);
}
(async function boot(){
  const qp=new URLSearchParams(location.search);
  if(qp.get('theme'))prefs.theme=qp.get('theme');
  if(qp.get('lang'))prefs.lang=qp.get('lang');
  if(qp.get('currency'))prefs.currency=qp.get('currency');
  try{await seedAdmin();}catch(e){console.warn('seed failed',e);}
  applyMenuOverrides();
  initChrome();
  route();
})();
