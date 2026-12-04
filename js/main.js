/* ---- DATA: later replace with API calls (e.g. fetch('/api/services')) ---- */
const DATA={
 services:['bridal','hair','nails','skin','lashes','henna'].map(id=>({id,img:`images/${id}.jpg`})),
 team:['r1','r2','r3','r4'].map((r,i)=>({r,img:`images/team-${i+1}.jpg`})),
 /* Paste real Google reviews here: {name:'Sara',en:'...',ar:'...'} (leave [] to show placeholders) */
 reviews:[]
};
const API={ /* TODO backend: POST /api/bookings */
 async createBooking(d){console.log('Booking payload',d);return{ok:true};}
};
const PAGES=[['index','nav_home'],['services','nav_services'],['team','nav_team'],['about','nav_about'],['contact','nav_contact']];
let lang=localStorage.getItem('lang')||'en';
const t=k=>I18N[lang][k]??k;
const num=n=>lang==='ar'?n.toLocaleString('ar-SA'):n.toLocaleString('en');
const ph=(img,label)=>`<div class="ph"><span>${t('img')}</span>${img?`<img src="${img}" alt="${label}" onerror="this.remove()">`:''}</div>`;
const cur=(location.pathname.split('/').pop().replace('.html','')||'index');

(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500;600&display=swap';document.head.appendChild(l)})();

function layout(){
 document.getElementById('hdr').innerHTML=`<header><div class="wrap"><a href="index.html" class="logo"><span class="ln"><svg class="crown" viewBox="0 0 24 24"><path d="M3 19h18l1.2-12-5.2 4.2L12 4 7 11.2 1.8 7z" fill="#b8893a"/></svg><b data-i18n="brand"></b></span><small data-i18n="brand_sub"></small></a>
 <nav class="links" id="nav">${PAGES.map(([p,k])=>`<a href="${p}.html" class="${p===cur?'on':''}" data-i18n="${k}"></a>`).join('')}</nav>
 <div class="tools"><button class="lang" id="lang"></button><a href="contact.html" class="btn p book" data-i18n="book"></a><button class="burger" id="bg" aria-label="menu">☰</button></div></div></header>`;
 document.getElementById('ftr').innerHTML=`<footer><div class="wrap"><div class="fgrid"><div><a class="logo" href="index.html"><span data-i18n="brand"></span></a><p data-i18n="ft_p"></p></div>
 <div><h4 data-i18n="ft_l"></h4>${PAGES.map(([p,k])=>`<a href="${p}.html" data-i18n="${k}"></a>`).join('')}</div>
 <div><h4 data-i18n="ft_v"></h4><p data-i18n="addr"></p><p data-i18n="hrs"></p><a href="tel:+966500000000" dir="ltr">+966 50 000 0000</a><a href="https://wa.me/966500000000" dir="ltr">WhatsApp +966 50 000 0000</a><a href="https://instagram.com/royalbeauty.sa">@royalbeauty.sa</a></div></div>
 <div class="copy"><span data-i18n="rights"></span><span data-i18n="demo"></span></div></div></footer><a class="wa" href="https://wa.me/966500000000">WhatsApp</a>`;
 document.getElementById('bg').onclick=()=>document.getElementById('nav').classList.toggle('open');
 document.getElementById('lang').onclick=()=>{lang=lang==='en'?'ar':'en';localStorage.setItem('lang',lang);render()};
}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 const S=document.querySelector('[data-render=services]');
 if(S)S.innerHTML=DATA.services.slice(0,+(S.dataset.limit||99)).map(s=>`<a class="card" href="contact.html?service=${s.id}">${ph(s.img,s.id)}<h3 data-i18n="${s.id}"></h3><p data-i18n="${s.id}_d"></p></a>`).join('');
 const T=document.querySelector('[data-render=team]');
 if(T)T.innerHTML=DATA.team.map(m=>`<div>${ph(m.img,'team')}<h3>${t('name')}</h3><p>${t(m.r)}</p></div>`).join('');
 document.querySelectorAll('[data-render=gallery]').forEach(g=>g.innerHTML=[1,2,3,4].map(i=>ph(`images/gallery-${i}.jpg`,'gallery')).join(''));
 document.querySelectorAll('[data-render=reviews]').forEach(g=>g.innerHTML=(DATA.reviews.length?DATA.reviews:[{name:t('rev_n'),en:t('rev_q'),ar:t('rev_q')},{name:t('rev_n'),en:t('rev_q'),ar:t('rev_q')},{name:t('rev_n'),en:t('rev_q'),ar:t('rev_q')}]).map(r=>`<blockquote><div class="stars">★★★★★</div>“${lang==='ar'?(r.ar||r.en):r.en}”<cite>${r.name}</cite></blockquote>`).join(''));
 const sel=document.getElementById('service');
 if(sel){const v=sel.value||new URLSearchParams(location.search).get('service')||'';sel.innerHTML=`<option value="">${t('f_pick')}</option>`+DATA.services.map(s=>`<option value="${s.id}">${t(s.id)}</option>`).join('');sel.value=v}
 document.querySelectorAll('[data-i18n]').forEach(e=>e.innerHTML=t(e.dataset.i18n));
 document.title=t(document.body.dataset.title||'brand')+' · '+t('brand');
 document.getElementById('lang').textContent=lang==='en'?'العربية':'English';
}
layout();render();
document.querySelectorAll('.ph[data-img]').forEach(e=>{const i=new Image();i.alt='';i.src=e.dataset.img;i.onerror=()=>i.remove();e.appendChild(i)});
const form=document.getElementById('booking');
if(form)form.onsubmit=async e=>{e.preventDefault();const r=await API.createBooking(Object.fromEntries(new FormData(form)));
 if(r.ok){form.reset();document.getElementById('ok').style.display='block'}};
