
const IM={"k1": "assets/img/k1.jpg", "k2": "assets/img/k2.jpg", "k3": "assets/img/k3.jpg", "k5": "assets/img/k5.jpg", "k6": "assets/img/k6.jpg", "k7": "assets/img/k7.jpg", "k8": "assets/img/k8.jpg", "k9": "assets/img/k9.jpg", "k10": "assets/img/k10.jpg", "k12": "assets/img/k12.jpg", "k13": "assets/img/k13.jpg", "k14": "assets/img/k14.jpg", "k15": "assets/img/k15.jpg", "k16": "assets/img/k16.jpg", "k17": "assets/img/k17.jpg", "n1": "assets/img/n1.jpg", "n2": "assets/img/n2.jpg", "n3": "assets/img/n3.jpg", "n4": "assets/img/n4.jpg", "n5": "assets/img/n5.jpg", "n6": "assets/img/n6.jpg", "n7": "assets/img/n7.jpg", "n8": "assets/img/n8.jpg", "n9": "assets/img/n9.jpg", "n10": "assets/img/n10.jpg", "n11": "assets/img/n11.jpg", "n12": "assets/img/n12.jpg", "n13": "assets/img/n13.jpg", "n14": "assets/img/n14.jpg", "n15": "assets/img/n15.jpg", "n16": "assets/img/n16.jpg", "n17": "assets/img/n17.jpg", "n18": "assets/img/n18.jpg", "n19": "assets/img/n19.jpg", "n20": "assets/img/n20.jpg", "x1": "assets/img/x1.jpg", "x2": "assets/img/x2.jpg", "x3": "assets/img/x3.jpg", "x4": "assets/img/x4.jpg", "x5": "assets/img/x5.jpg", "fdr": "assets/img/fdr.jpg", "pv": "assets/img/pv.jpg", "pr": "assets/img/pr.jpg", "pq": "assets/img/pq.jpg", "pp": "assets/img/pp.jpg", "pn": "assets/img/pn.jpg", "ks1": "assets/kids/s1.jpg", "ks2": "assets/kids/s2.jpg"};
Object.assign(IM,{"xw1": "assets/wed/t1.jpg", "xw2": "assets/wed/t2.jpg", "xw3": "assets/wed/t3.jpg", "xw4": "assets/wed/t4.jpg"});
Object.assign(IM,{"ev1": "assets/events/e1.jpg", "ev2": "assets/events/e2.jpg", "ev3": "assets/events/e3.jpg", "ev4": "assets/events/e4.jpg"});
Object.assign(IM,{"g1": "assets/grp/g1.jpg"});
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const P=[{"k": "ev1", "t": "Royal Blue Portrait", "c": "events", "d": "A striking couple portrait in matching royal blue traditional attire."}, {"k": "ev2", "t": "Gift Moment", "c": "events", "d": "A joyful, candid moment captured during the celebration."}, {"k": "ev3", "t": "Blue Ceremony Look", "c": "events", "d": "Bold colour and fine beadwork, styled with a confident pose."}, {"k": "ev4", "t": "Lounge Celebration", "c": "events", "d": "A relaxed portrait with flowers and classic cream seating."}, {"k": "ks1", "t": "Pink Stool Smile", "c": "kids", "d": "A bright, playful studio portrait full of confidence."}, {"k": "ks2", "t": "Three Months Old", "c": "kids", "d": "A sweet little moment with pastel balloons and a milestone sign."}, {"k": "g1", "t": "Sisters, Together", "c": "group", "d": "A bright, playful group portrait full of warmth and connection."}, {"k": "xw1", "t": "Gallery Elegance", "c": "wedding", "d": "A classic indoor portrait in a warm, art-lined room, with the pearl gown and bouquet in focus."}, {"k": "xw2", "t": "Golden Street Portraits", "c": "wedding", "d": "Relaxed outdoor portraits with rich, cinematic tones and natural light."}, {"k": "xw3", "t": "Evening Warmth", "c": "wedding", "d": "Soft, moody light and close, romantic framing for a timeless wedding story."}, {"k": "xw4", "t": "Pearl & Bouquet", "c": "wedding", "d": "A tender portrait that celebrates the details: pearls, lace, and fresh white roses."}, {"k": "k6", "t": "Evening Elegance", "c": "portrait", "d": "Sapphire gowns and rich studio browns."}, {"k": "k13", "t": "Little Star", "c": "kids", "d": "Playful colour for our youngest clients."}, {"k": "k10", "t": "Regal Lace", "c": "portrait", "d": "Traditional wear and a calm, confident pose."}, {"k": "k14", "t": "Up, Up and Away", "c": "kids", "d": "A balloon-basket set for first-year adventures."}, {"k": "k2", "t": "Better Together", "c": "couples", "d": "Relaxed portraits against soft brick and greenery."}, {"k": "k7", "t": "Warm Studio Portrait", "c": "portrait", "d": "Tone-on-tone colour that lets the face lead."}, {"k": "k1", "t": "Mother and Daughter", "c": "family", "d": "A quiet moment framed by soft arches."}, {"k": "k3", "t": "Waiting for You", "c": "maternity", "d": "Maternity portraits shot with warmth."}, {"k": "k8", "t": "The Executive", "c": "portrait", "d": "Sharp headshots for the boardroom."}, {"k": "k12", "t": "Turning One", "c": "kids", "d": "Rubber ducks, bubbles and one curious birthday boy."}, {"k": "k9", "t": "Two Years Old", "c": "kids", "d": "A birthday set in navy, gold and white."}, {"k": "k15", "t": "Nine Months", "c": "kids", "d": "A monthly milestone, styled with attitude."}, {"k": "k5", "t": "Braids and Denim", "c": "portrait", "d": "Textured fabrics in a soft studio vignette."}, {"k": "k16", "t": "Little Boss", "c": "portrait", "d": "A coral suit and a library backdrop."}, {"k": "k17", "t": "Plum and Peach", "c": "portrait", "d": "Full-length lace against a sunset gradient."}, {"k": "n1", "t": "Crown of Colour", "c": "kids", "d": "Bright hair pieces on a soft plum studio."}, {"k": "n2", "t": "Emerald at Seven", "c": "kids", "d": "Bold brown tones and a playful set."}, {"k": "n3", "t": "Sporty Spirit", "c": "kids", "d": "Blue tracksuit, cloud backdrop."}, {"k": "n4", "t": "Navy Elegance", "c": "portrait", "d": "Tailored navy against a warm brown wall."}, {"k": "n5", "t": "Three Months", "c": "kids", "d": "A milestone portrait in pink and lilac."}, {"k": "n6", "t": "Black and White", "c": "portrait", "d": "Sharp contrast and a bold collar."}, {"k": "n7", "t": "Stay Humble", "c": "couples", "d": "Matching streetwear, warm wood panels."}, {"k": "n8", "t": "Sky Blue Bow", "c": "portrait", "d": "Full-length portrait with bow sleeves."}, {"k": "n9", "t": "Sitting Close", "c": "couples", "d": "Relaxed session in soft golden light."}, {"k": "n10", "t": "Sequin Night", "c": "portrait", "d": "Fringe and sequins for evenings out."}, {"k": "n11", "t": "Laundry Day", "c": "maternity", "d": "Soft blue lace beside tiny clothes."}, {"k": "n12", "t": "Ultrasound Glow", "c": "maternity", "d": "Blue lace and a soft ultrasound backdrop."}, {"k": "n13", "t": "Our Little One", "c": "maternity", "d": "A tender moment in soft blue."}, {"k": "n14", "t": "Cloud Nine", "c": "portrait", "d": "A dreamy cloud backdrop and graceful pose."}, {"k": "n15", "t": "Monochrome Promise", "c": "maternity", "d": "A black and white keepsake."}, {"k": "n16", "t": "Kiss for Baby", "c": "maternity", "d": "An intimate moment in full light."}, {"k": "n17", "t": "Second Birthday Gold", "c": "kids", "d": "Gold balloons and a party look."}, {"k": "n18", "t": "Denim Day", "c": "kids", "d": "Classic denim and a calm stance."}, {"k": "n19", "t": "Soft Smile", "c": "portrait", "d": "Clean portrait in cool blue light."}, {"k": "n20", "t": "White Shirt Story", "c": "portrait", "d": "Dreamy sky tones and a relaxed pose."}, {"k": "x1", "t": "Three Months", "c": "kids", "d": "A soft balloon set for a little one's milestone."}, {"k": "x2", "t": "First Birthday Fun", "c": "kids", "d": "Vintage TVs and a playful first birthday moment."}, {"k": "x3", "t": "Six Months", "c": "kids", "d": "Pink fur and a bright, happy smile."}, {"k": "x4", "t": "Blue Garden Day", "c": "kids", "d": "A cartoon-village backdrop and a confident pose."}, {"k": "x5", "t": "Soft Light", "c": "portrait", "d": "Hands on chin, relaxed and natural."}];
/* reveal observer first, so everything rendered later is watched */
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function watch(){$$('.rv,.cap,.pic,.hero').forEach(e=>io.observe(e))}
/* images */
const LAT=['x1','n12','x2','n15','x3','k17','x4','n16','x5','n19','k8'].map(k=>P.find(p=>p.k===k)).filter(Boolean);
$('#bgslides').innerHTML=LAT.map((p,i)=>`<div class="bgs${i?'':' on'}"><img src="${IM[p.k]}" alt="" ${i?'loading="lazy"':''}></div>`).join('');
{let bi=0;setInterval(()=>{const s=$$('#bgslides .bgs');if(s.length<2)return;s[bi].classList.remove('on');bi=(bi+1)%s.length;s[bi].classList.add('on')},4800)}$('#sparks').innerHTML=Array.from({length:18},()=>`<i class="sp" style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*75).toFixed(1)}%;animation-delay:${(Math.random()*4).toFixed(2)}s"></i>`).join('');$('#bandimg').src=IM.k13;$('#bandimg').loading='lazy';$('#aboutimg').src='assets/feat/f9.jpg';$('#aboutimg').loading='lazy';
$('#mq').innerHTML=Array(2).fill(['Portraits','Weddings','Maternity','Kids','Branding','Films','Families','Couples'].map(w=>`<span>${w}</span><em>✦</em>`).join('')).join('');
/* portfolio */
const CH=[['all','All'],['events','Events'],['wedding','Weddings'],['group','Group Portraits'],['portrait','Portrait'],['kids','Kids'],['maternity','Maternity'],['couples','Couples'],['family','Family']];let cf='all',shown=9;
$('#chips').innerHTML=CH.map(c=>`<button class="chip${c[0]==='all'?' on':''}" data-c="${c[0]}">${c[1]}</button>`).join('');
$('#chips').onclick=e=>{const c=e.target.dataset.c;if(!c)return;cf=c;shown=9;$$('.chip').forEach(x=>x.classList.toggle('on',x.dataset.c===c));grid()};
$('#moreb').onclick=()=>{shown+=9;grid()};
function grid(){const L=P.filter(p=>cf==='all'||p.c===cf);const S=L.slice(0,shown);
$('#gal').innerHTML=S.map((p,i)=>`<figure class="card rv" data-k="${p.k}" style="--d:${(i%3)*.08}s"><div class="ph"><img src="${IM[p.k]}" alt="${p.t}" loading="lazy"></div><figcaption class="t cap"><h3>${p.t}</h3><p>${p.d}</p></figcaption></figure>`).join('');
$('#morew').style.display=L.length>shown?'':'none';watch()}
$('#gal').addEventListener('click',e=>{const f=e.target.closest('.card');if(!f)return;const p=P.find(x=>x.k===f.dataset.k);$('#li').src=IM[p.k];$('#lt').textContent=p.t;$('#lb').classList.add('on')});
$('#lx').onclick=()=>$('#lb').classList.remove('on');$('#lb').onclick=e=>{if(e.target.id==='lb')$('#lb').classList.remove('on')};
grid();
/* faq */
$('#faqs').innerHTML=[['Do I need to book in advance?','Booking ahead holds your preferred time. Send the form and we confirm on WhatsApp.'],['How long does a session take?','It depends on the package and outfits. We agree the timing when we confirm.'],['Can I bring my own outfits and props?','Yes. Bring the looks you love and tell us the mood you want.'],['Do you photograph children and babies?','Yes. We take our time so little ones stay relaxed.'],['When will I receive my pictures?','Delivery depends on session size. We give you a clear date when booking.'],['Can I come with family or a group?','Yes. Tell us how many people so we can prepare the space.'],['How do I pay?','Payment details are shared during confirmation on WhatsApp or by phone.']].map(f=>`<details><summary>${f[0]}<span>+</span></summary><p class="mute">${f[1]}</p></details>`).join('');
/* booking: progress + animated submit */
$('#dt').min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
function bprog(){const f=[$('#ss').value,$('#dt').value,$('#tm').value,$('#nm').value.trim(),$('#ph').value.replace(/\D/g,'').length>=7?'y':''].filter(Boolean).length;$('#pf').style.width=(f/5*100)+'%';$('#pt').textContent=Math.round(f/5*100)+'% complete'}
$$('#p-book input,#p-book select').forEach(i=>i.addEventListener('input',bprog));$$('#p-book input,#p-book select').forEach(i=>i.addEventListener('change',bprog));
function openWA(w,u){location.href=u}
function animSend(btn,ok,msg,errEl,onOK){if(!ok){errEl.textContent=msg;btn.classList.remove('shake');void btn.offsetWidth;btn.classList.add('shake');return}
errEl.textContent='';const w=null;btn.classList.add('loading');btn.disabled=true;
setTimeout(()=>{btn.classList.remove('loading');btn.classList.add('done')},1300);
setTimeout(()=>{onOK(w);setTimeout(()=>{btn.classList.remove('done');btn.disabled=false},600)},1900)}
$('#send').onclick=()=>{const v={s:$('#ss').value,d:$('#dt').value,t:$('#tm').value,n:$('#nm').value.trim(),p:$('#ph').value.trim(),m:$('#nt').value.trim()};
const ok=!!(v.s&&v.d&&v.t&&v.n&&v.p.replace(/\D/g,'').length>=7);
animSend($('#send'),ok,'Please choose a session, date, time and enter your name and phone.',$('#er'),(w)=>{
const dd=new Date(v.d+'T00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
openWA(w,'https://wa.me/2349055578623?text='+encodeURIComponent(`Hello 3DPLUS, I would like to book a ${v.s}${v.s==='Printing Services'?'':' session'} on ${dd} at ${v.t}.\nName: ${v.n}\nPhone: ${v.p}${v.m?'\nNote: '+v.m:''}`))})};
$('#csend').onclick=()=>{const n=$('#cn').value.trim(),e=$('#ce').value.trim(),m=$('#cm').value.trim();
const ok=!!(n&&/@/.test(e)&&m);
animSend($('#csend'),ok,'Please add your name, a valid email and a message.',$('#cer'),(w)=>{
openWA(w,'https://wa.me/2349055578623?text='+encodeURIComponent(`Hello 3DPLUS, ${m}\n\nName: ${n}\nEmail: ${e}`))})};
/* menu, progress, parallax on photos */
$('#mb').onclick=()=>$('#mn').classList.toggle('on');$$('#mn a').forEach(a=>a.onclick=()=>$('#mn').classList.remove('on'));
const hero=$('#hero'),band=$('#band');
addEventListener('scroll',()=>{const y=scrollY,h=Math.max(1,document.documentElement.scrollHeight-innerHeight);$('#prog').style.transform=`scaleX(${y/h})`;$('#hd').classList.toggle('scrolled',y>40);if($('#cue'))$('#cue').style.opacity=y>120?0:1;
const b=band.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight){$('#bandimg').style.transform=`translateY(${(b.top*0.25).toFixed(1)}px) scale(1.12)`}
const r=hero.getBoundingClientRect();if(r.bottom>0)hero.querySelector('img').style.transform=`translateY(${(y*0.3).toFixed(1)}px) scale(1.12)`},{passive:true});
const nso=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#hd nav a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['work','services','book','contact','faq'].forEach(id=>{const s=document.getElementById(id);if(s)nso.observe(s)});
const tg=$('#tg');
function setDark(d){document.body.classList.toggle('dark',d);try{sessionStorage.setItem('p3dd',d?'1':'0')}catch(e){}}
tg.onclick=()=>{setDark(!document.body.classList.contains('dark'));const sw=document.createElement('div');sw.className='sweep';document.body.appendChild(sw);setTimeout(()=>sw.remove(),1200)};
let sv=null;try{sv=sessionStorage.getItem('p3dd')}catch(e){}
setDark(sv!=='0');
$('#stars').innerHTML=Array.from({length:80},()=>{const s=Math.random()<.25?3:2;return `<i style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*100).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(Math.random()*3.5).toFixed(2)}s"></i>`}).join('');
watch();

/* booking wizard */
let ws=0;const SESS=['Portrait','Kids & Milestone','Family','Couples','Maternity','Corporate Headshot','Wedding','Videography','Printing Services'];
const TIMES=['10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM'];
function tiles(el,arr,key){el.innerHTML=arr.map(v=>`<button type="button" class="tl" data-v="${v}">${v}</button>`).join('');el.onclick=e=>{const b=e.target.closest('.tl');if(!b)return;$('#'+key).value=b.dataset.v;$$('#'+el.id+' .tl').forEach(x=>x.classList.toggle('on',x===b));$('#er').textContent=''}}
tiles($('#o1'),SESS,'ss');tiles($('#o2'),TIMES,'tm');
{let cy=new Date().getFullYear(),cm=new Date().getMonth();const LIM=12;
const base=new Date().getFullYear()*12+new Date().getMonth();
function drawCal(){const now=new Date();now.setHours(0,0,0,0);const first=new Date(cy,cm,1),n=new Date(cy,cm+1,0).getDate();
const atMax=(cy*12+cm)>=base+LIM,atMin=(cy*12+cm)<=base;
const mName=first.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
let h=`<div class="calh"><button type="button" class="cnav" data-d="-1" ${atMin?'disabled':''} aria-label="Previous month">&#8249;</button><b>${mName}</b><button type="button" class="cnav" data-d="1" ${atMax?'disabled':''} aria-label="Next month">&#8250;</button></div><div class="calw">`+['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span>${d}</span>`).join('')+`</div><div class="cald">`;
for(let i=0;i<first.getDay();i++)h+='<span></span>';
for(let d=1;d<=n;d++){const dt=new Date(cy,cm,d);const v=`${cy}-${String(cm+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const past=dt<now;const sel=$('#dt').value===v;
h+=`<button type="button" class="cday${sel?' on':''}" data-v="${v}" ${past?'disabled':''}>${d}</button>`}
$('#cal').innerHTML=h+'</div>'}
$('#cal').onclick=e=>{const nv=e.target.closest('.cnav');if(nv&&!nv.disabled){cm+=+nv.dataset.d;if(cm<0){cm=11;cy--}if(cm>11){cm=0;cy++}drawCal();return}
const dy=e.target.closest('.cday');if(dy&&!dy.disabled){$('#dt').value=dy.dataset.v;$('#dtxt').textContent=new Date(dy.dataset.v+'T00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});$('#dbox').classList.add('filled');$('#er').textContent='';$('#cal').hidden=true;drawCal()}};
$('#dbox').onclick=()=>{$('#cal').hidden=!$('#cal').hidden;drawCal()};$('#dbox').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#dbox').click()}};drawCal()}
function werr(m){$('#er').textContent=m;return false}
function wvalid(){if(ws===0)return $('#ss').value?true:werr('Choose a session type.');
if(ws===1)return($('#dt').value&&$('#tm').value)?true:werr('Choose a date and time.');
if(ws===2)return($('#nm').value.trim()&&$('#ph').value.replace(/\D/g,'').length>=7)?true:werr('Enter your name and a valid phone number.');return true}
function wrender(){$$('.wstep').forEach(e=>e.classList.toggle('on',+e.dataset.s===ws));$$('.wseg i').forEach((e,i)=>e.classList.toggle('on',i<=ws));
$('#wback').style.visibility=ws?'visible':'hidden';$('#wnext').hidden=ws===3;$('#send').hidden=ws!==3;
if(ws===3){const dd=$('#dt').value?new Date($('#dt').value+'T00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'';
$('#sm').innerHTML=[['Session',$('#ss').value],['Date',dd],['Time',$('#tm').value],['Name',$('#nm').value.trim()],['Phone',$('#ph').value.trim()]].map(r=>`<div style="display:flex;justify-content:space-between;gap:1rem;padding:.8rem 0;border-bottom:1px solid #333"><span class="mute">${r[0]}</span><b style="font-weight:400">${r[1]}</b></div>`).join('')}}
$('#wnext').onclick=()=>{if(wvalid()){ws=Math.min(3,ws+1);wrender()}};
$('#wback').onclick=()=>{ws=Math.max(0,ws-1);$('#er').textContent='';wrender()};
$('#wx').onclick=()=>go('home');
wrender();

const PAGES={home:'p-home',work:'p-work',pricing:'p-pricing',founder:'p-founder',printing:'p-printing',book:'p-book',contact:'p-contact'};
function doGo(pg,anchor,noPush,y){if(!PAGES[pg])return;try{history.replaceState({pg:curPg(),y:Math.round(scrollY)},'',location.hash||'#top')}catch(e){}
$$('.page').forEach(e=>e.classList.toggle('on',e.id===PAGES[pg]));$$('#hd nav a,#hd .snav a').forEach(a=>a.classList.toggle('act',a.dataset.pg===pg));$('#mn').classList.remove('on');
const hash=anchor?'#'+anchor:(pg==='home'?'#top':'#'+pg),st={pg,y:y||0};
try{if(noPush||location.hash===hash)history.replaceState(st,'',hash);else history.pushState(st,'',hash)}catch(e){}
window.scrollTo({top:y!=null?y:0,behavior:'instant'});
watch();$('#hd').classList.remove('off');
if(anchor&&y==null){const go2=()=>{const el=document.getElementById(anchor);if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-84,behavior:'smooth'})};setTimeout(go2,150);setTimeout(go2,750)}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href').slice(1);
if(h==='top'||h==='home'){e.preventDefault();go('home');return}
if(h==='hgal'){e.preventDefault();go('home','hgal');return}
if(h==='faq'){e.preventDefault();go('home','faq');return}
if(PAGES[h]){e.preventDefault();go(h);return}
if(h==='services'){e.preventDefault();go('home','services')}});
function go(pg,anchor,quiet){if(!PAGES[pg])return;if(quiet){doGo(pg,anchor,true);return}
$('#swipe span').textContent=pg==='printing'?'3DPLUS PRINTING':'3DPLUS';$('#swipe').classList.toggle('pr',pg==='printing');const s=$('#swipe');if(s.dataset.busy)return;s.dataset.busy=1;s.className='in';
setTimeout(()=>{doGo(pg,anchor);s.className='out';setTimeout(()=>{s.className='';delete s.dataset.busy},620)},560)}
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.btn,.ccard,.soc,.snav a,#hd nav a,.ftl a,.chip,summary,#mn a,.tg');if(!el)return;
const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*1.1,s=document.createElement('span');s.className='rip';
s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';el.appendChild(s);setTimeout(()=>s.remove(),700)});
const HCATS=[['kids','Kids'],['maternity','Maternity'],['portrait','Portrait'],['couples','Couples'],['family','Family'],['group','Group Portraits'],['events','Events']];
function openLB(k){const p=P.find(x=>x.k===k);if(!p)return;$('#li').src=IM[p.k];$('#lt').textContent=p.t;$('#lb').classList.add('on')}
function hcat(c,label){const L0=P.filter(p=>p.c===c&&p.k[0]!=='x');if(!L0.length)return '';
const L=[...L0.filter(p=>p.k[0]==='x'),...L0.filter(p=>p.k[0]!=='x')];
return `<div class="ghead"><h3>${label}</h3><span class="kick mute">${L.length} photos</span></div><div class="hg" data-cat="${c}">`+L.map((p,i)=>`<figure class="hcard rv${i>=6?' extra':''}" data-k="${p.k}" style="--d:${(i%3)*.08}s"><div class="ph"><img src="${IM[p.k]}" alt="${p.t}" loading="lazy"></div><figcaption><p>${p.t}</p></figcaption></figure>`).join('')+(L.length>6?`</div><div class="more"><button class="btn line hshow" data-cat="${c}">Show all ${L.length}</button></div>`:'</div>')}
function latestHTML(){const L=P.filter(p=>p.k[0]==='x');
return `<div class="ghead latest"><h3>Latest</h3><span class="kick">Most recent work</span></div><div class="hg">`+L.map((p,i)=>`<figure class="hcard rv" data-k="${p.k}" style="--d:${(i%3)*.08}s"><div class="ph"><span class="nb">New</span><img src="${IM[p.k]}" alt="${p.t}" loading="lazy"></div><figcaption><p>${p.t}</p></figcaption></figure>`).join('')+'</div>'}
$('#hgal-in').innerHTML=latestHTML()+HCATS.map(([c,label])=>hcat(c,label)).join('');
$('#hgal-in').addEventListener('click',e=>{const s=e.target.closest('.hshow');if(s){const hg=$(`.hg[data-cat="${s.dataset.cat}"]`);hg.querySelectorAll('.extra').forEach(x=>x.classList.remove('extra'));s.parentElement.remove();watch();return}});
$('#hgal-in').addEventListener('click',e=>{const f=e.target.closest('.hcard');if(f)openLB(f.dataset.k)});
document.querySelectorAll('.sc').forEach((c,i)=>{const k=['n4','n14','n6'][i];const ic=c.querySelector('.ico');if(ic)ic.insertAdjacentHTML('afterend',`<div class="sph"><img src="${IM[k]}" alt=""></div>`)});
watch();
$('#rvrow').addEventListener('scroll',()=>$('#swipehint').classList.add('gone'),{passive:true});
$('#fdrimg').src=IM.fdr;$('#fdrimg').loading='lazy';$('#fmimg').src=IM.fdr;$('#fmimg').loading='lazy';
document.addEventListener('submit',e=>e.preventDefault());
let lastY=0;addEventListener('scroll',()=>{const y=scrollY;$('#hd').classList.toggle('off',y>lastY&&y>140&&!$('#mn').classList.contains('on'));lastY=y},{passive:true});

/* position memory: remembers page + scroll on this device; browser Back returns to the same spot */
const MEM_KEY='p3d-last';
const curPg=()=>Object.keys(PAGES).find(k=>document.getElementById(PAGES[k]).classList.contains('on'))||'home';
const snap=()=>({pg:curPg(),y:Math.round(scrollY)});
function saveMem(s){try{sessionStorage.setItem(MEM_KEY,JSON.stringify(s||snap()))}catch(e){}}
let memT=0;addEventListener('scroll',()=>{clearTimeout(memT);memT=setTimeout(()=>{const s=snap();try{history.replaceState(s,'',location.hash||'#top')}catch(e){}saveMem(s)},200)},{passive:true});
addEventListener('pagehide',()=>saveMem());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveMem()});
addEventListener('popstate',e=>{const s=e.state;if(s&&PAGES[s.pg])restoreAt(s.pg,s.y||0)});
function restoreAt(pg,y){doGo(pg,undefined,true,y);[80,350].forEach(t=>setTimeout(()=>scrollTo({top:y,behavior:'instant'}),t))}
{const st=history.state;let m=null;try{m=JSON.parse(sessionStorage.getItem(MEM_KEY))}catch(e){}
const h=location.hash.slice(1);
if(st&&PAGES[st.pg])restoreAt(st.pg,st.y||0);
else if(m&&PAGES[m.pg])restoreAt(m.pg,m.y||0);
else if(h==='faq')go('home','faq',true);
else go(PAGES[h]?h:'home',undefined,true)}

/* printing gallery: scroll physics (eased, spring-like motion tied to scroll position) */
(()=>{const G=document.getElementById('wgal');if(!G)return;const items=[...G.querySelectorAll('.wg')];
const st=items.map(()=>({y:0,s:1,o:0}));let on=false;
new IntersectionObserver(es=>{on=es[0].isIntersecting},{rootMargin:'200px 0px'}).observe(G);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick(){requestAnimationFrame(tick);if(!on)return;const vh=innerHeight;
items.forEach((el,i)=>{const r=el.getBoundingClientRect();const c=(r.top+r.height/2-vh/2)/vh;const d=Math.max(-1,Math.min(1,c));const a=Math.abs(d);
const s=st[i];const ty=reduce?0:-d*30;const ts=1-a*0.06;const to=1-a*0.55;
s.y+=(ty-s.y)*0.08;s.s+=(ts-s.s)*0.08;s.o+=(to-s.o)*0.1;
el.style.transform=`translate3d(0,${s.y.toFixed(2)}px,0) scale(${s.s.toFixed(4)})`;el.style.opacity=s.o.toFixed(3);});}
requestAnimationFrame(tick);})();

/* printing reveal: photos wipe in once they reach the screen, light on data */
(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.12});
document.querySelectorAll('.wg.rv2').forEach(el=>io.observe(el));})();
/* photo frames: grow in once they scroll into view */
(()=>{const F=document.getElementById('frames');if(!F)return;
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){F.classList.add('fr-on');o.disconnect()}},{threshold:.35}).observe(F);})();

