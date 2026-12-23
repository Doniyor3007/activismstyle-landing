/* Bosh sahifadagi taklif bloki. taklif/manba/build.py yasaydi: <div id="taklif-blok"></div> ichiga o'rnatiladi. */
{
const box=document.getElementById('taklif-blok'),T={"uz": {"path": "/taklif/", "blokH": "Bu jildga korxonangiz nomini yozing", "blokP": "Ichida sizga nimani taklif qilishimiz va narx nimaga bog'liqligi bor.", "blokBtn": "Taklifni ochish", "company": "Korxona nomi", "companyPh": "Baraka Savdo MChJ", "plate": "Korxonangiz nomi", "errCompany": "Korxona nomini yozish majburiy."}, "ru": {"path": "/ru/taklif/", "blokH": "\u0412\u043f\u0438\u0448\u0438\u0442\u0435 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u0441\u0432\u043e\u0435\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438", "blokP": "\u0412\u043d\u0443\u0442\u0440\u0438 \u0442\u043e, \u0447\u0442\u043e \u043c\u044b \u043c\u043e\u0436\u0435\u043c \u0432\u0430\u043c \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u0442\u044c, \u0438 \u043e\u0442 \u0447\u0435\u0433\u043e \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u0446\u0435\u043d\u0430.", "blokBtn": "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0440\u0435\u0434\u043b\u043e\u0436\u0435\u043d\u0438\u0435", "company": "\u041d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438", "companyPh": "\u041e\u041e\u041e Baraka Savdo", "plate": "\u0412\u0430\u0448\u0430 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u044f", "errCompany": "\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438, \u044d\u0442\u043e \u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e."}, "en": {"path": "/en/taklif/", "blokH": "Put your company's name on this folder", "blokP": "Inside: what we can offer you, and what the price depends on.", "blokBtn": "Open the proposal", "company": "Company name", "companyPh": "Baraka Savdo LLC", "plate": "Your company", "errCompany": "Company name is required."}},t=T[document.documentElement.lang.slice(0,2)]||T.uz;
if(box){
 const css=document.createElement('style');
 css.textContent=`
.tkb{position:relative;overflow:hidden;background:radial-gradient(60% 90% at 28% 50%,#4b4338 0,#1a1815 100%);color:#f3efe7;padding:clamp(64px,8vw,112px) max(5vw,20px)}
.tkb-in{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:minmax(0,340px) minmax(0,440px);justify-content:center;align-items:center;gap:clamp(40px,8vw,112px)}
.tkb-f{position:relative;aspect-ratio:3/4;perspective:1600px;filter:drop-shadow(0 34px 34px rgba(0,0,0,.55));transform:rotate(-4deg);cursor:pointer}
.tkb-p{position:absolute;inset:1.4% .8% 1.4% 2%;background:#f6f1e6;border-radius:4px;box-shadow:4px 3px 0 #dcd2bc}
.tkb-c{position:absolute;inset:0;transform-origin:0 50%;transform:rotateY(-7deg);transition:transform .7s cubic-bezier(.3,.8,.3,1);container-type:inline-size}
.tkb-f:hover .tkb-c,.tkb:focus-within .tkb-c{transform:rotateY(-24deg)}
.tkb-c img{display:block;width:100%;height:100%;border-radius:4px}
.tkb-n{position:absolute;left:26%;right:19%;top:68.4%;height:11.8%;display:grid;place-items:center;overflow:hidden}
.tkb-n span{white-space:nowrap;font:700 6.2cqi/1.2 Cinzel,'Cormorant SC',serif;color:#3b270a;text-shadow:0 1px 0 rgba(255,240,205,.65),0 -1px 1px rgba(40,22,0,.5)}
.tkb-n .ph{opacity:.42}
.tkb form{all:unset;display:grid;gap:22px}
.tkb h2{font-family:Cinzel,'Cormorant SC',Georgia,serif;font-weight:600;font-size:clamp(28px,3.4vw,42px);line-height:1.15;margin:0;text-wrap:balance}
.tkb:lang(ru) h2{font-family:'Cormorant SC',Cinzel,Georgia,serif}
.tkb p{margin:0;font-size:17px;line-height:1.65;color:#c4bcae}
.tkb label{display:grid;gap:8px;font-size:14px;font-weight:600;color:#c4bcae}
.tkb input{width:100%;box-sizing:border-box;min-height:52px;padding:0 16px;border-radius:12px;border:1px solid #7a7060;background:#211e1a;color:#f3efe7;font:500 16px Montserrat,sans-serif}
.tkb input::placeholder{color:#978d7d}
.tkb em{font-style:normal;font-size:13.5px;line-height:1.45;color:#ff8a80}.tkb em:empty{display:none}
.tkb input[aria-invalid=true]{border-color:#ff8a80}
.tkb button{justify-self:start;min-height:52px;padding:0 30px;border:0;border-radius:999px;background:linear-gradient(180deg,#f3d58a,#d9ae52);color:#231c0d;font:600 16px Montserrat,sans-serif;cursor:pointer;transition:box-shadow .3s}
.tkb button:hover{box-shadow:0 10px 28px rgba(217,174,82,.35)}
.tkb input:focus-visible,.tkb button:focus-visible{outline:3px solid #f3d58a;outline-offset:3px}
@media(max-width:800px){.tkb-in{grid-template-columns:minmax(0,1fr);justify-items:center;gap:44px}.tkb-f{width:min(66vw,270px)}.tkb form{width:min(100%,440px)}.tkb button{justify-self:stretch}}
@media(prefers-reduced-motion:reduce){.tkb-c{transition:none}}`;
 document.head.append(css);
 box.innerHTML=`<section class="tkb"><div class="tkb-in"><div class="tkb-f" aria-hidden="true"><div class="tkb-p"></div><div class="tkb-c"><img src="/taklif/jild.webp" alt="" width="900" height="1200" loading="lazy"><div class="tkb-n"><span class="ph"></span></div></div></div><form method="get" novalidate><h2></h2><p></p><label><span></span><input name="k" maxlength="32" autocomplete="organization" aria-required="true" aria-describedby="tkb-e"><em id="tkb-e" role="alert"></em></label><button type="submit"></button></form></div></section>`;
 const q=s=>box.querySelector(s),n=q('.tkb-n span'),i=q('input'),f=q('form');
 f.action=t.path;q('h2').textContent=t.blokH;q('p').textContent=t.blokP;q('label span').textContent=t.company;i.placeholder=t.companyPh;q('button').textContent=t.blokBtn;
 const draw=()=>{const v=i.value.trim();n.textContent=v||t.plate;n.classList.toggle('ph',!v);n.style.fontSize='';const w=n.parentElement.clientWidth,s=n.scrollWidth;if(w&&s>w)n.style.fontSize=parseFloat(getComputedStyle(n).fontSize)*w/s*.98+'px'};
 const named=()=>/\p{L}/u.test(i.value)&&i.value.trim().length>1,warn=t=>{q('em').textContent=t;t?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid')};
 i.addEventListener('input',()=>{draw();if(named())warn('')});addEventListener('resize',draw);document.fonts?.ready.then(draw);draw();
 const go=()=>{if(!named()){warn(t.errCompany);return i.focus()}location.href=t.path+'?k='+encodeURIComponent(i.value.trim())+'#och'};
 f.addEventListener('submit',e=>{e.preventDefault();go()});
 q('.tkb-f').addEventListener('click',go);
}
}
