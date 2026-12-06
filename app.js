(function(){
var U="https://images.unsplash.com/photo-",Q="?auto=format&fit=crop&w=1600&q=70";
var I={ /* icons */
 shield:'<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z"/>',
 star:'<path d="M12 2.5l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.4l-6 3.4 1.3-6.7-5-4.6 6.8-.8z"/>',
 clock:'<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 10.4 3.5 2.1-1 1.7L11 13V6h2v6.4z"/>',
 pound:'<path d="M14.5 3c-2.9 0-5 2.1-5 5v3H7v2h2.5v4H6v2h12v-2h-6.5v-4H15v-2h-3.5V8c0-1.6 1.2-3 3-3 1.1 0 2 .5 2.6 1.3l1.6-1.2C17.7 3.8 16.2 3 14.5 3z"/>',
 pin:'<path d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z"/>',
 check:'<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.2 14.2-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z"/>',
 tick:'<path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/>',
 phone:'<path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/>',
 wa:'<path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/>',
 drop:'<path d="M12 2s-7 7.6-7 12.5a7 7 0 0014 0C19 9.6 12 2 12 2z"/>',
 flame:'<path d="M13.5 1s1 3.1-1.6 6.3C9.6 10 7 11.9 7 15.5A5.2 5.2 0 0012 21c3 0 5-2.4 5-5.3 0-3.7-3.5-5.6-3.5-5.6s.3 2.7-1.5 3.7c0 0 .4-4.6 1.5-6.4.9-1.6 0-6.4 0-6.4z"/>',
 wrench:'<path d="M22 6.4l-3.3 3.3-2.6-.5-.5-2.6L18.9 3.3A6 6 0 0011.5 11L3 19.5 4.5 21l8.5-8.5A6 6 0 0022 6.4z"/>',
 bath:'<path d="M7 4a2 2 0 012 2h-2v2h4V6a4 4 0 00-8 0v6H2v2a6 6 0 003 5.2V21h2v-1h10v1h2v-1.8A6 6 0 0022 14v-2H5V6a2 2 0 012-2z"/>',
 home:'<path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/>',
 brick:'<path d="M3 5h8v4H3zm10 0h8v4h-8zM3 11h4v4H3zm6 0h8v4H9zm10 0h2v4h-2zM3 17h8v3H3zm10 0h8v3h-8z"/>',
 car:'<path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11a2 2 0 012 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 012-2zm2.2 0h9.6l-1-3H8.2zM6.5 16a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm11 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>',
 spark:'<path d="M12 1l2.2 6.8L21 10l-6.8 2.2L12 19l-2.2-6.8L3 10l6.8-2.2zM19 15l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',
 seat:'<path d="M7 3h6a2 2 0 012 2v8h3a2 2 0 012 2v3H8a3 3 0 01-3-3V5a2 2 0 012-2zM6 20h13v1H6z"/>',
 van:'<path d="M2 6h12v9h2V9h3.5L22 12.5V17h-2a2.5 2.5 0 01-5 0H9a2.5 2.5 0 01-5 0H2zm15 4.5V13h3.3L18.6 10.5zM6.5 18.5a1 1 0 100-2 1 1 0 000 2zm11 0a1 1 0 100-2 1 1 0 000 2z"/>'
};
function ic(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(I[n]||I.check)+'</svg>'}

var N={
 plumbing:{f:"family=Archivo:wdth,wght@62..125,500..900&family=Public+Sans:wght@400;500;600;700",d:"'Archivo',sans-serif",b:"'Public Sans',sans-serif",st:"75%",
  c:["#F3F6F9","#0E1A24","#0F3352","#F2B33D","#DCE4EC"],
  role:"Plumbing, heating & gas",
  h:"Trusted plumbing & heating in {town}",
  sub:"Boilers, central heating, bathrooms and emergency repairs, done properly and priced fairly by a local team rated {rating}★ on Google.",
  trust:[["shield","Gas Safe registered","Engineers you can check"],["clock","Fast local response","Same-day where possible"],["pound","Fixed, upfront quotes","No surprises on the bill"],["star","{rating}★ on Google","From {reviews} local reviews"]],
  sicons:["flame","drop","wrench","bath","home","shield"],
  img:["1749532125405-70950966b0e5","1676210134190-3f2c0d5cf58d","1676210133055-eab6ef033ce3","1542013936693-884638332954","1676210134188-4c05dd172f89"],
  why:[["Turn up when we say","Clear arrival times, and we keep you posted."],["Tidy, respectful work","Dust sheets down, mess cleared away."],["Honest advice","Repair if it makes sense, replace if it doesn't."],["Work guaranteed","Every job is signed off and backed."]],
  steps:[["Call or send a message","Tell us what's going on. Photos help."],["Get a clear quote","A fixed price before any work starts."],["Job done properly","Tested, tidied and explained before we leave."]],
  faq:[["Are you Gas Safe registered?","Yes. All gas work is carried out by Gas Safe registered engineers, and we're happy to show our ID card on arrival."],["Do you cover emergencies?","Yes. Leaks, bursts and loss of heating or hot water get priority. Call and we'll tell you how quickly we can get to you."],["How much does a new boiler cost?","It depends on the boiler and the work involved. We'll visit, look at your setup and give you a fixed written quote, free."],["Do you do landlord gas safety certificates?","Yes, CP12 certificates for single properties and portfolios, with reminders when they're due."]],
  sel:["Boiler repair or service","New boiler","Central heating","Bathroom","Leak or emergency","Something else"]},
 detailing:{f:"family=Unbounded:wght@500;700;800&family=Manrope:wght@400;500;600;700;800",d:"'Unbounded',sans-serif",b:"'Manrope',sans-serif",st:"100%",
  c:["#F2F4F5","#111A22","#10302E","#3FD0BC","#DDE5E7"],
  role:"Mobile valeting & detailing",
  h:"Showroom-clean cars in {town}, at your door",
  sub:"Mobile valeting and detailing that comes to your home or work. Fully equipped, fully insured, and rated {rating}★ by local drivers.",
  trust:[["van","Fully mobile","We come to you"],["shield","Fully insured","Your car is protected"],["spark","Pro-grade products","Safe on every finish"],["star","{rating}★ on Google","From {reviews} local reviews"]],
  sicons:["car","seat","spark","shield","van","drop"],
  img:["1780558852670-3f49298ecc1f","1761312834150-4beefff097a7","1708805282683-50a060eba80f","1771491237218-cbd4a707497e","1605437241278-c1806d14a4d9","1633014041037-f5446fb4ce99"],
  why:[["We come to you","Home, work or anywhere with space to park."],["Obsessive detail","Door shuts, vents, seat rails, all of it."],["Safe methods","Two-bucket washes and pH-neutral products."],["Easy to book","Message us and we'll fit you in fast."]],
  steps:[["Pick your clean","Tell us the car and what it needs."],["We turn up equipped","Water, power and kit included."],["Drive away gleaming","Inspect it with us before we go."]],
  faq:[["Do you need water or electricity?","We're fully self-sufficient, so we can work on a driveway, at your workplace or in a car park."],["How long does a full valet take?","Usually 2 to 4 hours depending on the size and condition of the car."],["Can you get dog hair and stains out?","Yes. Pet hair removal and upholstery shampoo and extraction are part of our deep cleans."],["Do you offer maintenance plans?","Yes. Regular weekly, fortnightly or monthly cleans keep your car looking new for less."]],
  sel:["Mini valet","Full valet","Interior deep clean","Exterior detail","Maintenance plan","Something else"]},
 building:{f:"family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700",d:"'Barlow Condensed',sans-serif",b:"'Barlow',sans-serif",st:"100%",
  c:["#F1EFEB","#1B2328","#26343C","#F2C230","#DDD8D0"],
  role:"Builders & extensions",
  h:"Extensions & building work in {town}, built to last",
  sub:"From first-floor extensions to garden walls, a local family team that turns up, keeps you informed and finishes the job. Rated {rating}★ on Google.",
  trust:[["shield","Fully insured","Public liability cover"],["pound","Free, fixed quotes","Clear written pricing"],["home","Start to finish","Plans to final finish"],["star","{rating}★ on Google","From {reviews} local reviews"]],
  sicons:["home","brick","brick","home","wrench","home"],
  img:[],
  why:[["Family business","You deal with the people doing the work."],["Clean, safe sites","Tidy every day, respectful of neighbours."],["Clear pricing","Written quotes with no hidden extras."],["On schedule","We plan properly and keep you updated."]],
  steps:[["Free site visit","We look at the job and talk through ideas."],["Written quote & plan","Fixed price and a clear timeline."],["Build & handover","Quality work, finished and cleaned up."]],
  faq:[["Do you handle planning and building regs?","We'll advise what's needed and can work alongside your architect and building control from start to finish."],["How long does an extension take?","A typical single-storey extension takes 8 to 12 weeks once work starts. We'll give you a timeline with your quote."],["Are your quotes free?","Yes. We'll visit, measure up and send a written quote at no cost."],["Are you insured?","Yes, we carry full public liability insurance for every job."]],
  sel:["Extension","Garage or loft conversion","Walls & landscaping","Driveway or patio","Renovation","Something else"]}
};

var L=window.LEAD,t=Object.assign({},N[L.niche]||N.plumbing,L.tune||{}),S=L.sender||"David";
function f(s){return String(s).replace(/\{(\w+)\}/g,function(_,k){return L[k]!=null?L[k]:""})}
function e(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var tel="+44"+L.phone.replace(/\D/g,"").slice(1),mob=/^07/.test(L.phone.replace(/\s/g,""));
var r=document.documentElement.style;
["paper","ink","main","accent","soft"].forEach(function(k,i){r.setProperty("--"+k,(L.colors&&L.colors[i])||t.c[i])});
r.setProperty("--d",t.d);r.setProperty("--b",t.b);r.setProperty("--st",t.st);
var lk=document.createElement("link");lk.rel="stylesheet";lk.href="https://fonts.googleapis.com/css2?"+t.f+"&display=swap";document.head.appendChild(lk);
document.title=L.name+" | "+t.role+" in "+L.town;

var own=(L.photos||[]).map(function(p){return p.indexOf("http")==0?p:"https://lh3.googleusercontent.com/gps-cs-s/"+p+"=w1600-k-no"});
var stock=t.img.map(function(id){return U+id+Q});
var pics=own.length>=3?own:own.concat(stock);
function pic(i){return pics.length?pics[i%pics.length]:""}
var hero=L.hero!=null?pic(L.hero):pic(0);
var fw=L.name.split(/\s+/)[0],ini=/^[A-Z&]{2,3}$/.test(fw)?fw:L.short.split(/\s+/).map(function(w){return w[0]}).join("").slice(0,2).toUpperCase();
var S5=[1,2,3,4,5].map(function(){return '<svg viewBox="0 0 24 24">'+I.star+'</svg>'}).join("");
var G='<svg viewBox="0 0 24 24" width="14" height="14"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 01-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0012 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 010-4.2V7.1H2.2a11 11 0 000 9.8z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 002.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';

var svcHasImg=own.length>=3||stock.length>0;
var svc=L.services.map(function(s,i){
 var ph=svcHasImg?'<div class="ph" role="img" aria-label="'+e(s[0])+'" style="background-image:url(\''+pic(i+1)+'\')"></div>':'';
 return '<article class="card'+(svcHasImg?'':' noimg')+'">'+ph+'<div class="bd">'+(svcHasImg?'':'<i>'+ic(t.sicons[i%t.sicons.length])+'</i>')+'<h3>'+e(s[0])+'</h3><p>'+e(s[1])+'</p><a href="#quote">Get a quote</a></div></article>'}).join("");
var trust=t.trust.map(function(x){return '<li><i>'+ic(x[0])+'</i><div><b>'+e(f(x[1]))+'</b><span>'+e(f(x[2]))+'</span></div></li>'}).join("");
var why=(L.why||t.why).map(function(x){return '<li>'+ic("check")+'<div><b>'+e(x[0])+'</b><span>'+e(x[1])+'</span></div></li>'}).join("");
var steps=t.steps.map(function(x){return '<div class="step"><h3>'+e(x[0])+'</h3><p>'+e(x[1])+'</p></div>'}).join("");
var gal=own.length>=4?own.slice(0,7).map(function(p){return '<div style="background-image:url(\''+p+'\')"></div>'}).join(""):"";
var rv=L.quotes.slice(0,3).map(function(x){var n=x[1]=="Google review"?"Verified customer":x[1];return '<article class="rcard"><div class="stars">'+S5+'</div><blockquote>'+e(x[0])+'</blockquote><div class="who"><div class="av">'+e(n[0])+'</div><div><b>'+e(n)+'</b><span>Google review</span></div></div></article>'}).join("");
var areas=L.areas.map(function(a){return "<li>"+e(a)+"</li>"}).join("");
var faq=(L.faq||t.faq).map(function(x,i){return '<details'+(i?'':' open')+'><summary>'+e(x[0])+'</summary><p>'+e(x[1])+'</p></details>'}).join("");
var sel=t.sel.map(function(o){return '<option>'+e(o)+'</option>'}).join("");
var about=L.about||("We're "+L.name+", a local "+t.role.toLowerCase()+" business based in "+L.town+". Our reputation is built on word of mouth and reviews from customers across "+L.areas.slice(0,3).join(", ")+" and beyond"+(L.owner?", and when you call, you'll speak to "+L.owner+" directly":"")+".");
var wa=mob?'<a class="btn sec" href="https://wa.me/'+tel.slice(1)+'">'+ic("wa")+'WhatsApp us</a>':'';

document.body.innerHTML=
'<div class="ribbon">Website preview made for '+e(L.name)+' by '+e(S)+'. Not live yet.</div>'+
'<header class="hdr"><div class="wrap"><a class="logo" href="#top"><span class="mark">'+e(ini)+'</span><span><b>'+e(L.name)+'</b><small>'+e(t.role)+', '+e(L.town)+'</small></span></a>'+
'<nav class="nav"><a href="#services">Services</a>'+(gal?'<a href="#work">Our work</a>':'')+'<a href="#reviews">Reviews</a><a href="#areas">Areas</a><a href="#faq">FAQ</a></nav>'+
'<a class="hcall" href="tel:'+tel+'"><i>'+ic("phone")+'</i><em style="font-style:normal"><span>Call us today</span>'+e(L.phone)+'</em></a></div></header>'+
'<main id="top">'+
'<section class="hero"><div class="bg" style="background-image:url(\''+hero+'\')"></div><div class="wrap"><div>'+
'<div class="chip"><span class="g">'+G+'</span><span class="stars">'+S5+'</span>'+e(L.rating)+' from '+L.reviews+' Google reviews</div>'+
'<h1 class="d">'+e(L.headline||f(t.h))+'</h1><p class="sub">'+e(L.sub||f(t.sub))+'</p>'+
'<div class="cta"><a class="btn pri" href="tel:'+tel+'">'+ic("phone")+'Call '+e(L.phone)+'</a>'+wa+'</div>'+
'<ul class="ticks">'+L.badges.map(function(b){return '<li><svg viewBox="0 0 24 24">'+I.tick+'</svg>'+e(b)+'</li>'}).join("")+'</ul></div>'+
'<form class="qcard" id="quote"><h2 class="d">Get a free quote</h2><p class="s muted">Tell us what you need. '+(L.owner?e(L.owner)+" usually":"We usually")+' replies the same day.</p>'+
'<div class="row"><div><label for="qn">Name</label><input id="qn" autocomplete="name" required></div><div><label for="qp">Phone</label><input id="qp" type="tel" autocomplete="tel" required></div></div>'+
'<label for="qs">What do you need?</label><select id="qs">'+sel+'</select>'+
'<label for="qm">Details (optional)</label><textarea id="qm" placeholder="Postcode, timings, anything useful"></textarea>'+
'<button class="btn dark" type="submit">Request my free quote</button><p class="fine muted">No obligation. We never share your details.</p>'+
'<p class="note" role="status">This is a preview, so nothing was sent. On the live site, this goes straight to '+e(L.short)+'\'s phone.</p></form></div></section>'+
'<section class="trust"><div class="wrap"><ul>'+trust+'</ul></div></section>'+
'<section class="s" id="services"><div class="wrap"><div class="head"><div><p class="eyebrow">What we do</p><h2 class="d">Services across '+e(L.town)+'</h2></div><p class="muted">Every job is quoted clearly up front and finished to a standard we\'re proud to put our name to.</p></div><div class="svc">'+svc+'</div></div></section>'+
'<section class="s about"><div class="wrap"><div class="pic"><div class="main" role="img" aria-label="Work by '+e(L.name)+'" style="background-image:url(\''+pic(own.length>1?1:2)+'\')"></div><div class="badge"><b>'+e(L.rating)+'★</b><span>'+L.reviews+' Google reviews</span></div></div>'+
'<div><p class="eyebrow">Why choose '+e(L.short)+'</p><h2 class="d">'+e(L.aboutTitle||("A local name people recommend"))+'</h2><p class="lead">'+e(about)+'</p><ul class="why">'+why+'</ul></div></div></section>'+
'<section class="s"><div class="wrap"><div class="head"><div><p class="eyebrow">How it works</p><h2 class="d">Three simple steps</h2></div></div><div class="steps">'+steps+'</div></div></section>'+
(gal?'<section class="s" id="work" style="padding-top:0"><div class="wrap"><div class="head"><div><p class="eyebrow">Our work</p><h2 class="d">Recent jobs</h2></div><p class="muted">Real photos from real jobs around '+e(L.town)+'.</p></div><div class="gal">'+gal+'</div></div></section>':'')+
'<section class="s rev" id="reviews"><div class="wrap"><div class="head"><div><p class="eyebrow" style="color:var(--accent)">Reviews</p><h2 class="d">What local customers say</h2></div><div class="score"><b>'+e(L.rating)+'</b><div><span class="stars">'+S5+'</span><small>'+L.reviews+' reviews on Google</small></div></div></div><div class="rgrid">'+rv+'</div></div></section>'+
'<section class="s areas" id="areas"><div class="wrap"><div><p class="eyebrow">Where we work</p><h2 class="d">Covering '+e(L.town)+' and nearby</h2><p class="muted">Not sure if we cover you? Give us a call or drop us a message.</p><ul>'+areas+'</ul></div>'+
'<div class="map"><iframe title="Map of '+e(L.town)+'" loading="lazy" src="https://maps.google.com/maps?q='+encodeURIComponent(L.mapq||(L.town+", UK"))+'&z=11&output=embed"></iframe></div></div></section>'+
'<section class="s faq" id="faq"><div class="wrap"><div><p class="eyebrow">FAQ</p><h2 class="d">Questions we get asked</h2><p class="muted" style="margin-top:14px">Anything else? Call '+e(L.phone)+'.</p></div><div>'+faq+'</div></div></section>'+
'<section class="final"><div class="wrap"><div class="box"><div><h2 class="d">Need a hand? Let\'s get it sorted.</h2><p>Free, no-obligation quotes from '+e(L.name)+'.</p></div><div class="cta"><a class="btn pri" href="tel:'+tel+'">'+ic("phone")+'Call '+e(L.phone)+'</a><a class="btn sec" href="#quote">Get a quote</a></div></div></div></section>'+
'</main><footer><div class="wrap"><div><b>'+e(L.name)+'</b>'+e(t.role)+' in '+e(L.town)+' and surrounding areas.<br>'+e(L.address)+'</div><div><b>Contact</b><a href="tel:'+tel+'">'+e(L.phone)+'</a>'+(L.email?'<br><a href="mailto:'+e(L.email)+'">'+e(L.email)+'</a>':'')+'</div><div><b>Areas</b>'+L.areas.slice(0,5).map(e).join(", ")+'</div>'+
'<div class="legal">© '+new Date().getFullYear()+' '+e(L.name)+'. Website preview by '+e(S)+'.</div></div></footer>'+
'<div class="mbar"><a class="btn dark" href="tel:'+tel+'">'+ic("phone")+'Call now</a><a class="btn pri" href="#quote">Free quote</a></div>';
document.getElementById("quote").addEventListener("submit",function(ev){ev.preventDefault();this.querySelector(".note").style.display="block"});
})();
