(function(){
var P=document.body.getAttribute('data-page'),S={};
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function safe(u){u=String(u||'').trim();return /^(https?:\/\/|\/)/i.test(u)?u:''}
function load(p){return fetch(p,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return null})}
function localDate(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function yt(u){var m=String(u||'').match(/(?:v=|youtu\.be\/|embed\/|live\/)([A-Za-z0-9_-]{11})/);return m?m[1]:''}
function fill(e,v){if(!v)return;if(/^https?:\/\//i.test(v)){var a=document.createElement('a');a.href=v;a.target='_blank';a.rel='noopener';a.textContent=v.replace(/^https?:\/\/(www\.)?/i,'');e.textContent='';e.appendChild(a)}else e.textContent=v}

/* ---- site settings, forms, live stream, giving ---- */
function forms(){
var M={nf:['nm','Newsletter','forms_key'],rf:['rm','Convention registration','forms_key'],vf:['vm','Volunteer registration','forms_key'],pf:['pm','Prayer request','prayer_key'],cf:['cm','Website message','forms_key'],sf:['sm','Book suggestion','forms_key']};
Object.keys(M).forEach(function(id){var f=$(id),key=S[M[id][2]],g=/^https:\/\/script\.google\.com\//.test(S.forms_url||'')&&id!=='rf'&&id!=='pf';if(!f||!(key||g))return;
f.addEventListener('submit',function(e){e.preventDefault();var m=$(M[id][0]);m.textContent='Sending...';
var o={access_key:key,subject:M[id][1]+' - Diocese of Wesley website',from_name:'Diocese of Wesley website'};
[].forEach.call(f.elements,function(el){if(!el.type||el.type==='submit'||el.type==='button')return;
var l=el.closest('label'),k='Field';if(l){k=[].filter.call(l.childNodes,function(n){return n.nodeType===3}).map(function(n){return n.textContent}).join(' ').trim()||'Option'}
o[k]=el.type==='checkbox'?(el.checked?'Yes':'No'):el.value;if(el.type==='email')o.email=el.value});
if(g){o.type=M[id][1]}
fetch(g?S.forms_url:'https://api.web3forms.com/submit',g?{method:'POST',body:new URLSearchParams(o)}:{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o)})
.then(function(r){return r.json()}).then(function(j){if(j.success){m.textContent='Thank you. Your submission has been received.';f.reset()}else m.textContent='Sorry, something went wrong. Please try again later.'})
.catch(function(){m.textContent='Sorry, something went wrong. Please try again later.'})})})}
load('/content/site.json').then(function(s){S=s||{};
[].forEach.call(document.querySelectorAll('[data-k]'),function(e){fill(e,S[e.getAttribute('data-k')])});
var g=$('gbtn');if(g&&safe(S.paystack_url)){var a=document.createElement('a');a.className='btn';a.href=safe(S.paystack_url);a.target='_blank';a.rel='noopener';a.textContent='Give online';g.parentNode.replaceChild(a,g);if($('gp'))$('gp').style.display='none'}
var lv=$('live');if(lv&&S.live_stream_url){var id=yt(S.live_stream_url);if(id){lv.style.padding='0';lv.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'" title="Live stream" allow="encrypted-media; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;border-radius:14px"></iframe>'}else if(safe(S.live_stream_url)){lv.innerHTML='<div><b>Live stream</b><a class="btn" style="margin-top:10px" target="_blank" rel="noopener" href="'+esc(safe(S.live_stream_url))+'">'+(/facebook/.test(S.live_stream_url)?'Watch on Facebook':'Watch live')+'</a></div>'}}
forms()});

/* ---- circuits directory ---- */
if(P==='circuits')load('/content/circuits.json').then(function(j){if(!j||!j.circuits)return;
var TY={'Cathedral':'church','Church':'church','Chapel':'church','Preaching Station':'station','Fellowship Centre':'fellowship'};
D=j.circuits.map(function(x){return{n:x.name,s:x.presbyter||'[to be supplied]',p:(x.congregations||[]).map(function(p){return[p.name,TY[p.type]||'church',p.type||'Church',p.address||'',p.schedule||'',p.contact||'',p.class_meetings||'',p.activities||'']})}});
var c=$('c');while(c.options.length>1)c.remove(1);D.forEach(function(x){var o=document.createElement('option');o.value=x.n;o.textContent=x.n;c.appendChild(o)});draw()});

/* ---- library ---- */
if(P==='library')load('/content/books.json').then(function(j){if(!j||!j.books)return;
BOOKS=j.books.map(function(b){return{t:b.title,a:b.author||'',c:b.category||'',n:b.note||''}});draw()});

/* ---- media ---- */
if(P==='media'){
load('/content/media.json').then(function(j){var items=(j&&j.items)||[];if(!items.length)return;
function card(i){var u=safe(i.file||i.url),b='';
if(i.kind==='YouTube video'){var id=yt(u);if(id)b='<div style="aspect-ratio:16/9;margin-bottom:12px"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/'+id+'" title="'+esc(i.title)+'" allowfullscreen style="width:100%;height:100%;border:0;border-radius:12px"></iframe></div>'}
else if(i.kind==='Audio file'&&u)b='<audio controls preload="none" src="'+esc(u)+'" style="width:100%;margin-bottom:12px"></audio>';
else if(i.kind==='Photo'&&u)b='<img loading="lazy" src="'+esc(u)+'" alt="'+esc(i.title)+'" style="width:100%;border-radius:12px;margin-bottom:12px">';
else if(u)b='<p style="margin-bottom:12px"><a class="btn s" target="_blank" rel="noopener" href="'+esc(u)+'">Open</a></p>';
return '<div class="card">'+b+'<h3 style="font-size:1.2rem">'+esc(i.title)+'</h3><p class="note">'+esc(i.category||'')+(i.date?' · '+esc(i.date):'')+'</p>'+(i.description?'<p>'+esc(i.description)+'</p>':'')+'</div>'}
window.draw=function(f){var l=items.filter(function(i){return !f||i.category===f}).sort(function(a,b){return String(b.date||'')<String(a.date||'')?-1:1});
$('mg').innerHTML=l.map(card).join('');$('me').style.display=l.length?'none':'block';$('me').textContent='Nothing has been uploaded to this category yet.'};
draw('')})}

/* ---- prayer and devotional centre ---- */
if(P==='prayer'){
load('/content/devotionals.json').then(function(j){var t=localDate();
var d=((j&&j.items)||[]).filter(function(i){return String(i.date)<=t}).sort(function(a,b){return a.date<b.date?1:-1})[0];if(!d||!$('dev'))return;
function sec(n,v){if(!v)return '';return (n?'<h4 style="margin:20px 0 6px;color:var(--em)">'+n+'</h4>':'')+String(v).split(/\n\s*\n/).map(function(p){return '<p style="margin:0 0 10px">'+esc(p).replace(/\n/g,'<br>')+'</p>'}).join('')}
var when=new Date(d.date+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
$('dev').innerHTML='<p style="margin:0">'+esc(when)+(d.occasion?', '+esc(d.occasion):'')+'</p><h3 style="margin:6px 0">'+esc(d.title)+'</h3>'+sec('Text: '+esc(d.scripture||''),d.text||' ')+sec('The message',d.message)+sec('Hymn',d.hymn)+sec('Memory verse',d.memory_verse)+sec('Prayer',d.prayer)+sec('Prayer points',(d.prayer_points||[]).join('\n'))+sec('Read',d.reading)})}

/* ---- convention ---- */
if(P==='convention')load('/content/convention.json').then(function(c){if(!c)return;
if(c.venue)$('cv').textContent=c.venue;if(c.times_note)$('ct').textContent=c.times_note;
if(c.invitation){$('ci').textContent=c.invitation;$('ci').style.whiteSpace='pre-line'}
var days=document.querySelectorAll('.day p');(c.programme||[]).forEach(function(d,i){if(days[i]&&d.sessions){days[i].textContent=d.sessions;days[i].style.whiteSpace='pre-line'}});
if((c.speakers||[]).length)$('cs').innerHTML=c.speakers.map(function(s){return '<div class="card">'+(safe(s.photo)?'<img src="'+esc(safe(s.photo))+'" alt="'+esc(s.name)+'" style="width:100%;aspect-ratio:1;object-fit:cover;object-position:top;border-radius:12px;margin-bottom:14px">':'')+'<h3>'+esc(s.name)+'</h3><p>'+esc(s.title||'')+'</p></div>'}).join('');
if((c.prayer_points||[]).length)$('cp').innerHTML=c.prayer_points.map(function(p){return '<li style="white-space:pre-line;margin-bottom:18px">'+esc(p)+'</li>'}).join('');
if((c.announcements||[]).length)$('ann').innerHTML='<h3>Convention announcements</h3>'+c.announcements.map(function(a){return '<p style="margin-bottom:10px;white-space:pre-line"><b>'+esc(a.date||'')+'</b>\n\n'+esc(a.text)+'</p>'}).join('');
if(c.fee_note&&$('cfee'))$('cfee').textContent=c.fee_note});
})();

/* ---- installable app: service worker, install prompt, bottom navigation ---- */
(function(){
if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
var st=false;try{st=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){}
var css=document.createElement('style');
css.textContent='#wdnav{position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;background:var(--card,#fff);border-top:1px solid var(--ln,#dde4ea);padding-bottom:env(safe-area-inset-bottom,0px)}#wdnav a,#wdnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px 6px;font:500 .66rem Inter,system-ui,sans-serif;color:var(--mu,#5b6b7c);text-decoration:none;background:none;border:0;cursor:pointer}#wdnav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#wdnav .on{color:var(--em,#0f7a5a)}body.wd-app{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}#wdmore{position:fixed;inset:0;z-index:80;background:rgba(11,29,58,.55);display:none}#wdmore.open{display:block}#wdmore>div{position:absolute;left:0;right:0;bottom:0;max-height:78vh;overflow:auto;background:var(--card,#fff);color:var(--tx,#1a2433);border-radius:18px 18px 0 0;padding:14px 20px calc(24px + env(safe-area-inset-bottom,0px))}#wdmore a{display:block;padding:12px 4px;border-bottom:1px solid var(--ln,#dde4ea);text-decoration:none;color:inherit;font:500 1rem Inter,system-ui,sans-serif}#wdi{position:fixed;left:12px;right:12px;max-width:420px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:75;display:flex;align-items:center;gap:10px;background:#0b1d3a;color:#fff;border-radius:14px;padding:10px 10px 10px 16px;font:600 .85rem Inter,system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3)}#wdi span{flex:1;cursor:pointer}#wdi button{background:none;border:0;color:#cfdced;font-size:1.3rem;cursor:pointer;padding:2px 8px}';
document.head.appendChild(css);
function ic(p){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>'}
if(st){
document.body.classList.add('wd-app');
var path=location.pathname.replace(/index\.html$/,''),h=location.hash;
var T=[['/','Home',ic('<path d="M3 11l9-8 9 8M5 10v10h14V10"/>')],['/news/','News',ic('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h8M8 17h5"/>')],['/news/#events','Events',ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>')],['/give/','Give',ic('<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>')]];
var n=document.createElement('nav');n.id='wdnav';n.setAttribute('aria-label','App navigation');
n.innerHTML=T.map(function(t){var p=t[0].split('#')[0],on=p===path&&((t[0].indexOf('#events')>-1)===(h==='#events'));return '<a href="'+t[0]+'"'+(on?' class="on"':'')+'>'+t[2]+t[1]+'</a>'}).join('')+'<button type="button" id="wdmb">'+ic('<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>')+'More</button>';
document.body.appendChild(n);
var L=[['About Us','/about/'],['The Bishop','/about/#bishop'],['Administration','/ministries/#administration'],['Circuits & Churches','/circuits/'],['Ministries','/ministries/'],['Evangelism & Discipleship','/evangelism/'],['Prayer & Devotion','/prayer/'],['Media Centre','/media/'],['Library Centre','/library/'],['The Wesley Centre','/wesley-centre/'],['2027 Convention','/convention/'],['Contact Us','/give/#contact']];
var m=document.createElement('div');m.id='wdmore';m.innerHTML='<div>'+L.map(function(l){return '<a href="'+l[1]+'">'+l[0].replace('&','&amp;')+'</a>'}).join('')+'</div>';
document.body.appendChild(m);
document.getElementById('wdmb').onclick=function(){m.classList.add('open')};
m.onclick=function(e){if(e.target===m||e.target.tagName==='A')m.classList.remove('open')};
}else if(matchMedia&&matchMedia('(max-width: 900px)').matches){
var dp=null;function dis(){try{return localStorage.getItem('wd-install')==='1'}catch(e){return false}}
function chip(msg,act){if(dis()||document.getElementById('wdi'))return;var c=document.createElement('div');c.id='wdi';
c.innerHTML='<span>'+msg+'</span><button type="button" aria-label="Dismiss">×</button>';
c.firstChild.onclick=function(){if(act)act()};
c.lastChild.onclick=function(){try{localStorage.setItem('wd-install','1')}catch(e){}c.remove()};
document.body.appendChild(c)}
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;chip('Install the Wesley Diocese app',function(){dp.prompt()})});
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
if(ios)chip('Install this app: tap Share, then Add to Home Screen',null);
}
})();

// Live visitor figures, shown above the footer on every page
(function(){
var f=document.querySelector('footer');if(!f||!window.fetch)return;
var s=document.createElement('section');s.hidden=true;s.setAttribute('aria-label','Website visitors');
s.style.cssText='background:#12305c;color:#fff;padding:28px 16px;text-align:center';
s.innerHTML='<h2 style="color:#fff;margin:0 0 12px;font-size:1.7rem">Our visitors</h2><div style="display:flex;justify-content:center;max-width:560px;margin:auto">'+[['today','Today'],['month','This month'],['total','All time']].map(function(x){return '<div style="flex:1"><strong data-v="'+x[0]+'" style="display:block;font-size:2.2rem;line-height:1.2;color:#8fe0d0"></strong>'+x[1]+'</div>'}).join('')+'</div>';
f.parentNode.insertBefore(s,f);
var k='wd-visit';
function load(){
var d=new Date(Date.now()+36e5).toISOString().slice(0,10),seen;
try{seen=localStorage.getItem(k)===d}catch(e){}
fetch('/api/visits',{method:seen?'GET':'POST'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(v){
try{localStorage.setItem(k,d)}catch(e){}
['today','month','total'].forEach(function(n){s.querySelector('[data-v="'+n+'"]').textContent=Number(v[n]).toLocaleString('en-GB')});
s.hidden=false}).catch(function(){})}
load();setInterval(function(){if(!document.hidden)load()},60000);
})();

// Facebook link in the footer of every page (edit the address in content/site.json)
(function(){
var f=document.querySelector('footer .wrap');if(!f||!window.fetch)return;
fetch('/content/site.json').then(function(r){return r.json()}).then(function(c){
if(!/^https:\/\//.test(c.facebook||''))return;
var a=document.createElement('a');a.href=c.facebook;a.target='_blank';a.rel='noopener';a.textContent='Follow us on Facebook';
a.style.cssText='display:inline-block;margin-top:14px;padding:10px 18px;border:1px solid currentColor;border-radius:4px;text-decoration:none';
f.appendChild(a)}).catch(function(){});
})();
