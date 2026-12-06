(function(){
var T={
 plumbing:{f:"family=Archivo:wdth,wght@62..125,500..900&family=Public+Sans:wght@400;500;600",d:"'Archivo',sans-serif",b:"'Public Sans',sans-serif",st:"72%",paper:"#F4F7F9",ink:"#0E1A24",main:"#12324F",accent:"#C08A2E",soft:"#DCE4EA",k:"Plumbing, heating and gas in {town}",h:"{short} keeps {town} warm, dry and running.",cta:"Call {short}",ask:"What needs fixing or fitting?",m:"pipe"},
 detailing:{f:"family=Unbounded:wght@500;700&family=Manrope:wght@400;500;700",d:"'Unbounded',sans-serif",b:"'Manrope',sans-serif",st:"100%",paper:"#EEF1F3",ink:"#1A2230",main:"#0F5E5C",accent:"#2BB3A3",soft:"#D9E2E6",k:"Mobile valeting and detailing in {town}",h:"Your car, showroom clean, without leaving your driveway.",cta:"Book {short}",ask:"Which car, and what does it need?",m:"sheen"},
 building:{f:"family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600",d:"'Barlow Condensed',sans-serif",b:"'Barlow',sans-serif",st:"100%",paper:"#ECE9E4",ink:"#1E262B",main:"#2F3A40",accent:"#F2C230",soft:"#D8D3CB",k:"Builders in {town}",h:"Extensions, conversions and walls, built properly by {short}.",cta:"Call {short}",ask:"Tell us about your project",m:"ruler"},
 roofing:{f:"family=Archivo:wdth,wght@62..125,500..900&family=Public+Sans:wght@400;500;600",d:"'Archivo',sans-serif",b:"'Public Sans',sans-serif",st:"80%",paper:"#F1F0EE",ink:"#1C1F24",main:"#3B4450",accent:"#D9A441",soft:"#DAD7D2",k:"Roofing in {town}",h:"Leaks fixed, roofs replaced. {short} keeps {town} dry.",cta:"Call {short}",ask:"What's happening with your roof?",m:"ruler"},
 electrical:{f:"family=Archivo:wdth,wght@62..125,500..900&family=Public+Sans:wght@400;500;600",d:"'Archivo',sans-serif",b:"'Public Sans',sans-serif",st:"75%",paper:"#F5F6F2",ink:"#15191C",main:"#1F3B2F",accent:"#E5C02A",soft:"#DDE1D8",k:"Electricians in {town}",h:"Safe, certified electrical work from {short}.",cta:"Call {short}",ask:"What electrical work do you need?",m:"pipe"}
};
var L=window.LEAD,t=T[L.niche]||T.plumbing,S=L.sender||"David";
function f(s){return s.replace(/\{(\w+)\}/g,function(_,k){return L[k]||""})}
function e(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function tel(p){return "+44"+p.replace(/\D/g,"").slice(1)}
var ST='<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#s"/></svg>',S5=ST+ST+ST+ST+ST;
var PH='<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>';
var M={pipe:'<svg class="motif" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30H180q20 0 20-20V0M200 60V50q0-20 20-20H600" fill="none" stroke="currentColor" stroke-width="10"/><rect x="170" y="20" width="16" height="20" fill="currentColor"/><rect x="420" y="20" width="16" height="20" fill="currentColor"/></svg>',
 ruler:'<svg class="motif" viewBox="0 0 1200 30" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="r" width="100" height="30" patternUnits="userSpaceOnUse"><path stroke="currentColor" stroke-width="2" d="M1 0v26M11 0v9M21 0v9M31 0v9M41 0v9M51 0v16M61 0v9M71 0v9M81 0v9M91 0v9"/></pattern></defs><rect width="1200" height="30" fill="url(#r)"/></svg>',
 sheen:'<div class="motif sheen-bar" aria-hidden="true"></div>'};
var r=document.documentElement.style;
[["paper",t.paper],["ink",t.ink],["main",t.main],["accent",t.accent],["soft",t.soft],["on","#fff"],["d",t.d],["b",t.b],["st",t.st]].forEach(function(p){r.setProperty("--"+p[0],p[1])});
var lk=document.createElement("link");lk.rel="stylesheet";lk.href="https://fonts.googleapis.com/css2?"+t.f+"&display=swap";document.head.appendChild(lk);
document.title=L.name+" | "+L.town+" (website preview)";
var T_=tel(L.phone),sh=e(L.short);
var svc=L.services.map(function(s){return "<li><h3>"+e(s[0])+"</h3><p>"+e(s[1])+"</p></li>"}).join("");
var q=L.quotes.map(function(x){return '<figure><div class="stars" aria-label="5 stars">'+S5+"</div><blockquote>"+e(x[0])+"</blockquote><figcaption>"+e(x[1])+(x[1]=="Google review"?"":", Google review")+"</figcaption></figure>"}).join("");
var ar=L.areas.map(function(a){return "<li>"+e(a)+"</li>"}).join("");
var bd=L.badges.map(function(a){return "<li>"+e(a)+"</li>"}).join("");
document.body.innerHTML='<svg width="0" height="0" style="position:absolute"><symbol id="s" viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.1 1.2 6-5.4-3.1-5.4 3.1 1.2-6L1.3 7.8l6.1-.7z"/></symbol></svg>'+
'<div class="preview">Website preview made for <b>'+e(L.name)+'</b> by '+e(S)+'. Not live yet.</div>'+
'<div class="wrap"><header class="top"><div class="brand">'+e(L.name)+'</div><a class="btn" href="tel:'+T_+'">'+PH+e(L.phone)+'</a></header></div><main>'+
'<div class="wrap hero"><p class="kicker">'+e(f(t.k))+'</p><h1>'+e(L.headline||f(t.h))+'</h1><p class="lede">Trusted by local customers across '+e(L.town)+' and nearby. Straight answers, tidy work and a fair price.'+(L.owner?" Ask for "+e(L.owner)+".":"")+'</p>'+
'<div class="hero-actions"><a class="btn" href="tel:'+T_+'">'+e(f(t.cta))+'</a><a class="btn alt" href="#quote">Get a free quote</a></div>'+
'<div class="rating"><div class="stars">'+S5+'</div><span><b>'+e(L.rating)+'</b> from '+L.reviews+' Google reviews</span></div></div>'+
'<div class="band">'+M[t.m]+'<div class="wrap"><a class="num" href="tel:'+T_+'">'+e(L.phone)+'</a><ul>'+bd+'</ul></div></div>'+
'<section class="services"><div class="wrap"><h2>What '+sh+' can do for you</h2><ul>'+svc+'</ul></div></section>'+
'<section class="reviews"><div class="wrap"><h2>What customers say</h2><div class="grid">'+q+'</div></div></section>'+
'<section id="quote"><div class="wrap split"><div class="areas"><h2>Covering '+e(L.town)+' and around</h2><p style="margin-bottom:22px;max-width:44ch">Not sure if you\'re in the area? Call or send a message and you\'ll get a quick answer.</p><ul>'+ar+'</ul></div>'+
'<form><h2 style="font-size:30px;margin-bottom:20px">Get a free quote</h2><label for="n">Your name</label><input id="n" autocomplete="name" required><label for="p">Phone number</label><input id="p" type="tel" autocomplete="tel" required><label for="m">'+e(t.ask)+'</label><textarea id="m" required></textarea><button class="btn" type="submit">Send enquiry</button><p class="note" role="status">This is a preview, so nothing was sent. On the live site, enquiries go straight to '+sh+'\'s phone and inbox.</p></form></div></section></main>'+
'<footer><div class="wrap"><div><b>'+e(L.name)+'</b><br>'+e(L.address)+'</div><div><a href="tel:'+T_+'">'+e(L.phone)+'</a></div></div></footer>'+
'<a class="btn stick" href="tel:'+T_+'">'+e(f(t.cta))+': '+e(L.phone)+'</a>';
document.querySelector("form").addEventListener("submit",function(ev){ev.preventDefault();this.querySelector(".note").style.display="block"});
})();
