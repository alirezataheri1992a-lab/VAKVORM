/* Mobile action bar on the other pages: it shows once the page head's own buttons have scrolled away,
   and steps aside while the closing ask or a form is on screen. */
(function(){
  var bar=document.getElementById('abar');if(!bar)return;
  var acts=document.querySelector('.ph .acts, .ph');var links=bar.querySelectorAll('a');
  function set(on){bar.classList.toggle('is-on',on);bar.setAttribute('aria-hidden',on?'false':'true');
    document.documentElement.classList.toggle('abar-on',on);links.forEach(function(a){a.tabIndex=on?0:-1})}
  var out=false,endIn=false,phone=matchMedia('(max-width:760px)');
  function upd(){set((out||(phone.matches&&scrollY>160))&&!endIn)}
  if(acts)new IntersectionObserver(function(es){out=!es[0].isIntersecting;upd()}).observe(acts);
  var ends=document.querySelectorAll('.endcta,#aanvraag,.lform,.ctform');
  if(ends.length){var vis=new Set();
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target)});endIn=vis.size>0;upd()},{threshold:.15});ends.forEach(function(el){io2.observe(el)})}
  addEventListener('scroll',upd,{passive:true});
  document.addEventListener('focusin',function(e){if(e.target.matches('input,textarea,select'))bar.style.visibility='hidden'});
  document.addEventListener('focusout',function(){bar.style.visibility=''});
})();

/* Mijn Nederdam: sign-in form. Checks the fields on submit, names the problem next to the field, and shows
   the password on request. In this design nothing is sent. */
(function(){
  var f=document.getElementById('login');if(!f)return;
  var em=f.querySelector('#l-em'),pw=f.querySelector('#l-pw'),tg=f.querySelector('#l-show'),ok=document.getElementById('login-ok');
  if(tg)tg.addEventListener('click',function(){var on=pw.type==='password';pw.type=on?'text':'password';
    tg.textContent=on?'Verberg':'Toon';tg.setAttribute('aria-pressed',on?'true':'false');pw.focus()});
  function err(inp,msg){var e=document.getElementById(inp.getAttribute('aria-describedby'));
    if(e)e.textContent=msg||'';if(msg)inp.setAttribute('aria-invalid','true');else inp.removeAttribute('aria-invalid')}
  [em,pw].forEach(function(i){i.addEventListener('input',function(){if(i.getAttribute('aria-invalid'))err(i,'')})});
  f.addEventListener('submit',function(e){e.preventDefault();var first=null;
    var v=em.value.trim();
    if(!v){err(em,'Vul uw e-mailadres in.');first=first||em}
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){err(em,'Dit e-mailadres klopt niet. Controleer of er een @ en een punt in staan.');first=first||em}
    else err(em,'');
    if(!pw.value){err(pw,'Vul uw wachtwoord in.');first=first||pw}else err(pw,'');
    if(first){first.focus();return}
    var b=f.querySelector('.btn');b.setAttribute('aria-busy','true');b.firstChild.textContent='Bezig met inloggen';
    setTimeout(function(){b.removeAttribute('aria-busy');b.firstChild.textContent='Inloggen';if(ok){ok.hidden=false;ok.querySelector('p').focus()}},700);
  });
})();

/* Contact form (contact page): same checks as the intake, nothing is sent in this design. */
(function(){
  var f=document.getElementById('ctform');if(!f)return;
  var req=[].slice.call(f.querySelectorAll('[required]')),ok=document.getElementById('ct-ok');
  f.addEventListener('submit',function(e){e.preventDefault();var first=null;
    req.forEach(function(i){var e2=document.getElementById(i.getAttribute('aria-describedby'));var bad=!i.value.trim()||(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim()));
      if(bad){i.setAttribute('aria-invalid','true');if(e2)e2.textContent=i.dataset.err||'Vul dit veld in.';first=first||i}else{i.removeAttribute('aria-invalid');if(e2)e2.textContent=''}});
    if(first){first.focus();return}
    f.hidden=true;ok.hidden=false;ok.querySelector('h3').focus()});
})();

/* Nieuwbouw: "Waar staat u nu?" Tabs with arrow keys, Home and End; the chosen phase is remembered for this visit. */
(function(){
  var list=document.querySelector('.fz-tabs');if(!list)return;
  var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
  function pick(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;
    var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('is-in');void p.offsetWidth;p.classList.add('is-in')}});
    list.style.setProperty('--i',tabs.indexOf(t));
    if(focus)t.focus();try{sessionStorage.setItem('nd-fase',t.id)}catch(_){}}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});
    t.addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowRight'||k==='ArrowDown')n=tabs[(i+1)%tabs.length];else if(k==='ArrowLeft'||k==='ArrowUp')n=tabs[(i-1+tabs.length)%tabs.length];else if(k==='Home')n=tabs[0];else if(k==='End')n=tabs[tabs.length-1];
      if(n){e.preventDefault();pick(n,true)}})});
  try{var s=sessionStorage.getItem('nd-fase');if(s&&document.getElementById(s))pick(document.getElementById(s))}catch(_){}
})();

