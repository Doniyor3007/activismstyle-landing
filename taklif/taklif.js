{
const $=i=>document.getElementById(i),root=document.documentElement,M=JSON.parse($('matn').textContent);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clean=s=>(s||'').replace(/[<>{}\\/@]/g,'').replace(/\s+/g,' ').trim().slice(0,32);
const plate=$('plate'),input=$('k'),stage=$('stage');
let company=clean(new URLSearchParams(location.search).get('k'));

/* nom lavhaga sig'masa, harflar kichrayadi */
const fit=()=>{plate.style.fontSize='';const w=plate.parentElement.clientWidth,s=plate.scrollWidth;if(w&&s>w)plate.style.fontSize=parseFloat(getComputedStyle(plate).fontSize)*w/s*.98+'px'};
const show=()=>{
 plate.textContent=company||M.plate;plate.classList.toggle('ph',!company);fit();
 document.querySelectorAll('.kname').forEach(e=>e.textContent=company||M.plate);
 $('for').textContent=company?M.for.replace('{k}',()=>company):M.forEmpty;
 /* til almashganda nom va ochiq holat saqlanadi */
 const q=company?'?k='+encodeURIComponent(company):'';
 document.querySelectorAll('.langs a').forEach(a=>{a.href=a.pathname+q+(root.classList.contains('open')?'#kirish':'')});
};
if(company){input.value=company;$('askF').hidden=true;$('askF').style.display='none';$('askH').textContent=M.coverHk}
input.addEventListener('input',()=>{company=clean(input.value);show()});
document.fonts?.ready.then(fit);addEventListener('resize',fit);

const openFolder=()=>{
 if(stage.classList.contains('go'))return;
 const u=new URL(location);company?u.searchParams.set('k',company):u.searchParams.delete('k');u.hash='kirish';
 const done=()=>{root.classList.add('open');history.pushState(null,'',u);show();scrollTo(0,0);$('h1').focus({preventScroll:true})};
 if(calm)return done();
 stage.classList.add('go');setTimeout(()=>stage.classList.add('out'),1150);setTimeout(done,1420);
};
$('ask').addEventListener('submit',e=>{e.preventDefault();openFolder()});
addEventListener('popstate',()=>{const o=location.hash.length>1&&location.hash!=='#och';root.classList.toggle('open',o);if(!o)stage.classList.remove('go','out');show()});
show();
/* bosh sahifadagi blokdan kelganda jild o'zi ochiladi */
if(location.hash==='#och')setTimeout(openFolder,calm?0:900);

document.querySelectorAll('.pain').forEach(b=>b.addEventListener('click',()=>{
 const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);
 if(o)document.getElementsByName('scope')[b.dataset.scope].checked=true;
}));

const links=[...document.querySelectorAll('.toc a')];
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+x.target.id))}),{rootMargin:'-40% 0px -55% 0px'});document.querySelectorAll('.paper section').forEach(s=>io.observe(s))}

const seal=()=>{
 const d=new Date(),p=n=>String(n).padStart(2,'0'),date=`${p(d.getDate())}.${p(d.getMonth()+1)}.${d.getFullYear()}`;
 $('seal').innerHTML=`<svg viewBox="0 0 230 230" fill="none" stroke="#80590f"><defs><path id="ring" d="M115 115m0 82a82 82 0 1 1 .01 0"/><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5 3.5"/><feComposite in="SourceGraphic" operator="in"/></filter></defs><g filter="url(#ink)"><circle cx="115" cy="115" r="110" stroke-width="5"/><circle cx="115" cy="115" r="102" stroke-width="1.5"/><circle cx="115" cy="115" r="68" stroke-width="1.5"/><text fill="#80590f" stroke="none" font-family="Cinzel,Cormorant SC,serif" font-weight="700"><textPath href="#ring" textLength="505" lengthAdjust="spacingAndGlyphs"></textPath></text><path d="M115 68l-34 66h15l19-39 19 39h15zM108 134v-13M115 134v-21M122 134v-28" stroke-width="5" stroke-linejoin="round"/><text class="dt" x="115" y="160" text-anchor="middle" fill="#80590f" stroke="none" font-family="Montserrat,sans-serif" font-weight="700" font-size="15"></text></g></svg>`;
 const ring=company?`${company.toUpperCase()} • ACTIVISM STYLE • `:'ACTIVISM STYLE • ACTIVISM STYLE • ',t=$('seal').querySelector('textPath');
 t.textContent=ring;t.parentElement.setAttribute('font-size',Math.max(12,Math.min(21,505/ring.length/.72)));
 $('seal').querySelector('.dt').textContent=date;$('seal').classList.add('on');
};
let text='';
const thanks=t=>{$('press').hidden=true;$('press').nextElementSibling.style.display='none';$('doneH').textContent=M.thanksH;$('doneP').textContent=t};
/* Bitta kichik so'rov, faqat muhr bosilganda. Yetib bormasa, Telegram orqali yuborish chiqadi. */
const deliver=async(name,phone)=>{
 if(!M.api)return false;
 const on=s=>[...document.querySelectorAll(s)],pick=(s,list,f)=>on(s).flatMap((e,i)=>f(e)?[list[i]]:[]),lines=[];
 const pains=pick('.pain',M.uz.pains,e=>e.getAttribute('aria-expanded')==='true');if(pains.length)lines.push('Muammo: '+pains.join('; '));
 M.uz.factors.forEach(([h,o],i)=>{const v=pick(`[name=f${i}]`,o,e=>e.checked);if(v.length)lines.push(`${h}: ${v[0]}`)});
 lines.push('Til: '+root.lang.toUpperCase());
 try{const r=await fetch(M.api,{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(8000),body:JSON.stringify({name,phone,company,interest:pick('[name=scope]',M.uz.scope,e=>e.checked).join(', '),message:lines.join('\n'),page:location.pathname})});return r.ok}catch{return false}
};
let busy=false;
$('sign').addEventListener('submit',e=>{
 e.preventDefault();if(busy)return;
 const n=$('fn'),p=$('fp'),okN=n.value.trim().length>1,okP=p.value.replace(/\D/g,'').length>=9;
 n.setAttribute('aria-invalid',!okN);p.setAttribute('aria-invalid',!okP);
 $('err').textContent=!okN?M.errName:!okP?M.errPhone:'';
 if(!okN)return n.focus();if(!okP)return p.focus();
 const m=M.msg,out=[m.head,'',`${m.company}: ${company||'-'}`,`${m.name}: ${n.value.trim()}`,`${m.phone}: ${p.value.trim()}`];
 const sc=[...document.querySelectorAll('[name=scope]:checked')].map(i=>i.value),pn=[...document.querySelectorAll('.pain[aria-expanded=true] .q')].map(i=>i.textContent);
 if(pn.length)out.push(`${m.pain}: ${pn.join('; ')}`);
 if(sc.length)out.push(`${m.scope}: ${sc.join(', ')}`);
 M.factors.forEach((f,i)=>{const c=document.querySelector(`[name=f${i}]:checked`);if(c)out.push(`${f}: ${c.value}`)});
 text=out.join('\n');
 $('tg').href='https://t.me/activism_trading?text='+encodeURIComponent(text);
 busy=true;const sent=deliver(n.value.trim(),p.value.trim());
 seal();document.querySelector('.paper').classList.add('hit');
 Promise.all([sent,new Promise(r=>setTimeout(r,calm?0:650))]).then(([ok])=>{if(ok)thanks(M.gotP);$('sign').style.display='none';$('done').hidden=false;$('doneH').focus({preventScroll:true})});
});
/* Qorbobocha faqat qishki bayramda: 1-dekabrdan 14-yanvargacha */
const now=new Date();if(!(now.getMonth()===11||now.getMonth()===0&&now.getDate()<15))$('press').classList.add('noqish');
/* Telegramdan qaytganda xabar yuborilganini so'raymiz: buni sahifaning o'zi bila olmaydi */
let opened=false;
$('tg').addEventListener('click',()=>{opened=true});
const back=()=>{if(!opened||document.hidden)return;$('bubble').textContent=M.nudge2;$('sent').hidden=false};
document.addEventListener('visibilitychange',back);addEventListener('focus',back);
$('sent').addEventListener('click',()=>{opened=false;thanks(M.thanksP);$('doneH').focus({preventScroll:true})});
$('copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(text);b.textContent=M.copied}catch{b.textContent=M.copyFail}});
$('print').addEventListener('click',()=>print());
}
