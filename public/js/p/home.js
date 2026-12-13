/* generated from design/mock by scripts/port-mock.mjs */
;(function(){

/* Before/after slider: drag the frame or the photo, tap to jump, arrows/Home/End on the handle.
   Pointer follows 1:1 (no easing while dragging); vertical swipes keep scrolling the page. */
(function(){
  var cmp=document.getElementById('cmp'),grip=document.getElementById('grip');if(!cmp||!grip)return;
  var x=50,user=false,drag=false,id=null,sx=0,sy=0,decided=false,raf=0,hint=null;
  function set(v,announce){x=Math.max(0,Math.min(100,v));if(announce!==false)user=true;cmp.style.setProperty('--x',x+'%');var cw=cmp.clientWidth;cmp.classList.toggle('v-off',x*cw/100<96);cmp.classList.toggle('n-off',(100-x)*cw/100<72);
    if(announce!==false){grip.setAttribute('aria-valuenow',Math.round(x));
      grip.setAttribute('aria-valuetext',x<10?'Afgewerkt':x>90?'Tijdens de verbouwing':Math.round(100-x)+' procent afgewerkt')}}
  function pct(e){var r=cmp.getBoundingClientRect();return (e.clientX-r.left)/r.width*100}
  function stopHint(){if(hint){hint.cancel&&hint.cancel();hint=null}}
  cmp.addEventListener('pointerdown',function(e){
    if(drag||!e.isPrimary)return;stopHint();if(e.target.closest('.grip'))user=true;
    id=e.pointerId;sx=e.clientX;sy=e.clientY;
    var onGrip=!!e.target.closest('.grip');
    if(onGrip||e.pointerType==='mouse'){drag=true;decided=true;cmp.setPointerCapture(id);
      if(!onGrip){cmp.classList.add('is-jump');set(pct(e));setTimeout(function(){cmp.classList.remove('is-jump')},260)}}
    else{decided=false}
  });
  cmp.addEventListener('pointermove',function(e){
    if(e.pointerId!==id)return;
    if(!decided){var dx=Math.abs(e.clientX-sx),dy=Math.abs(e.clientY-sy);
      if(dx>8&&dx>dy){decided=true;drag=true;cmp.setPointerCapture(id)}else if(dy>8){id=null;return}else return}
    if(!drag)return;cmp.classList.remove('is-jump');
    var v=pct(e);cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){set(v)});
  });
  function end(e){
    if(e.pointerId!==id)return;
    if(!decided&&e.type==='pointerup'){cmp.classList.add('is-jump');set(pct(e));setTimeout(function(){cmp.classList.remove('is-jump')},260)}
    drag=false;id=null;
  }
  cmp.addEventListener('pointerup',end);cmp.addEventListener('pointercancel',end);
  grip.addEventListener('keydown',function(e){
    var k=e.key,step=e.shiftKey?25:5,v=null;stopHint();
    if(k==='ArrowLeft'||k==='ArrowDown')v=x-step;else if(k==='ArrowRight'||k==='ArrowUp')v=x+step;
    else if(k==='PageDown')v=x-25;else if(k==='PageUp')v=x+25;else if(k==='Home')v=0;else if(k==='End')v=100;
    if(v!==null){e.preventDefault();set(v)}
  });
  /* Opening reveal, once: open on "tijdens", hold half a second, sweep the seam to 25% in 1.4s while both photos
     settle from 104% to 100%, then fade in the labels. Any touch, click or key on the slider stops it and hands over.
     Loaded scrolled past the hero, or reduced motion: no reveal, the frame rests (at 25%, or 50/50 for reduced motion). */
  var rm=matchMedia('(prefers-reduced-motion:reduce)'),X1=25,DUR=1400,DELAY=500,t0=0;
  function ease(t){/* cubic-bezier(0.77,0,0.175,1) */var a=0,b=1;for(var k=0;k<20;k++){var m=(a+b)/2,
    bx=3*m*(1-m)*(1-m)*.77+3*m*m*(1-m)*.175+m*m*m;if(bx<t)a=m;else b=m}var u=(a+b)/2;return 3*u*u*(1-u)+u*u*u}
  function finish(){stopHint();zoom(0);cmp.classList.remove('is-zoom','is-intro');grip.setAttribute('aria-valuenow',Math.round(x));
    grip.setAttribute('aria-valuetext',Math.round(100-x)+' procent afgewerkt')}
  var imgs=cmp.querySelectorAll('img');function zoom(z){for(var k=0;k<imgs.length;k++)imgs[k].style.transform=z?'scale('+z+')':''}
  function frame(now){if(!hint)return;if(!t0)t0=now;var t=Math.min(1,(now-t0)/DUR),e=ease(t);set(100-(100-X1)*e,false);zoom(1+.04*(1-e));
    if(t<1)hint.raf=requestAnimationFrame(frame);else{hint=null;finish()}}
  if(rm.matches)set(50,false);
  else if(cmp.getBoundingClientRect().bottom<innerHeight*.3)set(X1,false);
  else{
    cmp.classList.add('is-zoom','is-intro');set(100,false);
    hint={cancel:function(){clearTimeout(hint.to);cancelAnimationFrame(hint.raf);for(var k=0;k<imgs.length;k++)imgs[k].style.transition='transform .25s cubic-bezier(0.23,1,0.32,1)';zoom(0);cmp.classList.remove('is-zoom','is-intro')}};
    hint.to=setTimeout(function(){if(!hint)return;zoom(1.04);cmp.classList.remove('is-zoom');hint.raf=requestAnimationFrame(frame)},DELAY);
  }
})();

})();

;(function(){

/* Mobile menu: open and close from the header button; Escape closes and returns focus without moving the page; the page behind is inert. */
(function(){
  var btn=document.getElementById('mbtn'),sheet=document.getElementById('msheet');if(!btn||!sheet)return;
  var behind=document.querySelectorAll('main,footer,.abar,.skip');
  sheet.inert=true;
  function set(open,returnFocus){
    sheet.classList.toggle('is-open',open);sheet.inert=!open;
    btn.setAttribute('aria-expanded',open?'true':'false');btn.querySelector('.t').textContent=open?'Sluiten':'Menu';
    document.documentElement.classList.toggle('menu-open',open);
    behind.forEach(function(el){el.inert=open});
    if(open){var f=sheet.querySelector('a');if(f)f.focus({preventScroll:true})}else if(returnFocus)btn.focus({preventScroll:true});
  }
  btn.addEventListener('click',function(){set(btn.getAttribute('aria-expanded')!=='true',false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true')set(false,true)});
  sheet.addEventListener('click',function(e){if(e.target.closest('a'))set(false,false)});
  matchMedia('(min-width:1181px)').addEventListener('change',function(q){if(q.matches)set(false,false)});
})();

})();

;(function(){

/* Mobile action bar: shown once the hero's own buttons are out of view; the header's "Bel" hides while it shows. */
(function(){
  var bar=document.getElementById('abar'),acts=document.querySelector('.hero .acts');if(!bar||!acts)return;
  var links=bar.querySelectorAll('a');
  function set(on){bar.classList.toggle('is-on',on);bar.setAttribute('aria-hidden',on?'false':'true');
    document.documentElement.classList.toggle('abar-on',on);links.forEach(function(a){a.tabIndex=on?0:-1})}
  /* the closing section has its own form and phone number, so the bar steps aside while it is on screen */
  var heroOut=false,closeIn=false,close=document.getElementById('aanvraag');
  var actsOut=false,phone=matchMedia('(max-width:760px)');
  function upd(){heroOut=actsOut||(phone.matches&&scrollY>120);set(heroOut&&!closeIn)}
  new IntersectionObserver(function(es){actsOut=!es[0].isIntersecting;upd()}).observe(acts);
  addEventListener('scroll',upd,{passive:true});
  if(close)new IntersectionObserver(function(es){closeIn=es[0].isIntersecting;upd()},{threshold:.15}).observe(close);
  document.addEventListener('focusin',function(e){if(e.target.matches('input,textarea,select'))bar.style.visibility='hidden'});
  document.addEventListener('focusout',function(){bar.style.visibility=''});
})();

})();

;(function(){

/* Fallback entrance (only where scroll timelines are missing): each .sd plays once on entering, or at once if a jump skipped it. */
(function(){
  if(!document.documentElement.classList.contains('rv-on'))return;
  var all=[].slice.call(document.querySelectorAll('.sd'));
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  all.forEach(function(el){io.observe(el)});
  var t=0;addEventListener('scroll',function(){if(t)return;t=requestAnimationFrame(function(){t=0;all.forEach(function(el){if(!el.classList.contains('in')&&el.getBoundingClientRect().bottom<0)el.classList.add('in')})})},{passive:true});
})();

})();

;(function(){

/* Header: Bouw and Interieur open one compact panel. Click or ArrowDown opens it; on a mouse it also opens after a short hover
   and closes with a grace period, so moving from the trigger into the panel never drops it. Esc, a click outside or focus
   leaving closes it. A hairline appears under the header once the page has moved. */
(function(){
  var root=document.documentElement;
  function moved(){root.classList.toggle('hd-moved',scrollY>8)}moved();addEventListener('scroll',moved,{passive:true});
  var mega=document.getElementById('mega');if(!mega)return;
  var ts=[].slice.call(document.querySelectorAll('.nav-t')),panes=[].slice.call(mega.querySelectorAll('.mg')),cur=null,tIn=0,tOut=0,by='';
  function open(k,focusFirst){clearTimeout(tOut);
    panes.forEach(function(p){p.hidden=p.dataset.k!==k});
    ts.forEach(function(t){t.setAttribute('aria-expanded',t.dataset.k===k?'true':'false')});
    if(!cur){mega.hidden=false;mega.getBoundingClientRect();mega.classList.add('is-open')}
    cur=k;if(focusFirst){var a=mega.querySelector('.mg:not([hidden]) a');if(a)a.focus()}}
  function close(returnFocus){if(!cur)return;var k=cur;cur=null;mega.classList.remove('is-open');
    ts.forEach(function(t){t.setAttribute('aria-expanded','false')});
    setTimeout(function(){if(!cur)mega.hidden=true},220);
    if(returnFocus){ts.forEach(function(t){if(t.dataset.k===k)t.focus()})}}
  ts.forEach(function(t){
    t.addEventListener('click',function(){if(cur===t.dataset.k&&by==='click')close();else{open(t.dataset.k);by='click'}});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();open(t.dataset.k,true);by='click'}});
    t.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(tOut);clearTimeout(tIn);
      tIn=setTimeout(function(){if(cur!==t.dataset.k){open(t.dataset.k);by='hover'}},cur?0:110)});
    t.addEventListener('pointerleave',function(e){if(e.pointerType!=='mouse')return;clearTimeout(tIn);tOut=setTimeout(close,280)});
  });
  mega.addEventListener('pointerenter',function(){clearTimeout(tOut)});
  mega.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')tOut=setTimeout(close,280)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur)close(true)});
  document.addEventListener('pointerdown',function(e){if(cur&&!mega.contains(e.target)&&!e.target.closest('.nav-t'))close()});
  document.addEventListener('focusin',function(e){if(cur&&!mega.contains(e.target)&&!e.target.closest('.nav-t'))close()});
})();

})();

;(function(){

/* Vakken: a short film plays on hover or focus. It loads once the band nears the viewport and is only revealed when it is really playing, so the photo never flashes black. Touch and reduced motion keep the photo. */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var cards=[].slice.call(document.querySelectorAll('.vk'));if(!cards.length)return;
  function warm(){cards.forEach(function(a){var v=a.querySelector('video');if(v&&v.preload!=='auto'){v.preload='auto';v.load()}})}
  if('IntersectionObserver' in window){new IntersectionObserver(function(es,io){if(es.some(function(e){return e.isIntersecting})){warm();io.disconnect()}},{rootMargin:'400px 0px'}).observe(document.querySelector('.vak2'))}else warm();
  cards.forEach(function(a){
    var v=a.querySelector('video'),t;if(!v)return;
    function show(){if(a.classList.contains('is-want'))a.classList.add('is-play')}
    v.addEventListener('playing',show);
    function on(){clearTimeout(t);a.classList.add('is-want');if(v.preload!=='auto'){v.preload='auto';v.load()}
      if(!v.paused&&v.readyState>2)show();var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}
    function off(){a.classList.remove('is-want','is-play');t=setTimeout(function(){v.pause()},450)}
    a.addEventListener('pointerenter',on);a.addEventListener('pointerleave',off);
    a.addEventListener('focus',on);a.addEventListener('blur',off);
  });
})();

})();

;(function(){

/* Werkwijze: the planning bars draw in once, when the drawing is a third in view. Reduced motion: shown as is. */
(function(){
  var plan=document.getElementById('plan');if(!plan||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  document.documentElement.classList.add('pw-on');
  new IntersectionObserver(function(es,io){if(es[0].isIntersecting||es[0].boundingClientRect.top<0){plan.classList.add('in');io.disconnect()}},{threshold:.33}).observe(plan);
})();

})();

;(function(){
function ndSend(f,kind,btn,box,ok){
  var fd=new FormData(f);fd.append('soort',kind);var html=btn.innerHTML;
  var fb='Versturen lukte niet. Bel Pouya op 06 44052905 of mail info@nederdambouw.nl, dan pakken we het direct op.';
  function end(){btn.disabled=false;btn.removeAttribute('aria-busy');btn.innerHTML=html}
  box.textContent='';btn.disabled=true;btn.setAttribute('aria-busy','true');btn.textContent='Versturen…';
  fetch('/api/aanvraag',{method:'POST',body:fd}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){end();if(r.ok&&j.ok)ok();else box.textContent=j.message||fb})},function(){end();box.textContent=fb})}
function ndErrBox(before,id){var p=document.createElement('p');p.className='err';p.id=id;p.setAttribute('role','alert');before.parentNode.insertBefore(p,before);return p}

/* Intake: three short steps. Validation happens per step on "Volgende"; errors are named next to the field and the first one gets focus.
   Step 1 is a single choice. In production the last step posts to the intake server action. */
(function(){
  var f=document.getElementById('intake');if(!f)return;
  var steps=[].slice.call(f.querySelectorAll('.istep')),cur=0,done=document.getElementById('i-done');
  var next=document.getElementById('i-next'),back=document.getElementById('i-back'),cnt=document.getElementById('i-cnt'),bars=[].slice.call(f.querySelectorAll('.prog li'));
  var reduce=matchMedia('(prefers-reduced-motion:reduce)');
  var AR=next.querySelector('svg').outerHTML;
  function err(id,msg,input){var e=document.getElementById(id);e.textContent=msg||'';if(input)input.setAttribute('aria-invalid',msg?'true':'false');return !msg}
  function check(i){
    var ok=true,first=null;
    if(i===0){var any=f.querySelector('input[name="i-vak"]:checked');ok=err('e-1',any?'':'Kies waar u hulp bij wilt.');if(!ok)first=f.querySelector('input[name="i-vak"]')}
    if(i===1){var pc=f.querySelector('#i-pc'),st=f.querySelector('input[name="start"]:checked');
      var a=err('e-pc',/^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/.test(pc.value.trim())?'':'Vul een postcode in zoals 1234 AB.',pc);
      var c=err('e-start',st?'':(isNb()?'Kies wanneer u ongeveer de sleutel krijgt.':'Kies wanneer u ongeveer wilt starten.'));
      ok=a&&c;first=!a?pc:!c?f.querySelector('input[name="start"]'):null}
    if(i===2){var vn=f.querySelector('#i-vn'),em=f.querySelector('#i-em');
      var x=err('e-vn',vn.value.trim()?'':'Vul uw voornaam in.',vn);
      var y=err('e-em',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())?'':'Vul een geldig e-mailadres in.',em);
      ok=x&&y;first=!x?vn:!y?em:null}
    if(first)first.focus();return ok}
  /* step 2 asks a new-build buyer for the key date instead of a start date: that date is their real deadline */
  var START={start:['Wanneer wilt u starten?',[['asap','Zo snel mogelijk'],['3m','Binnen 3 maanden'],['12m','Binnen een jaar'],['onbepaald','Weet ik nog niet']]],
    sleutel:['Wanneer krijgt u de sleutel?',[['3m','Binnen 3 maanden'],['12m','Over 3 tot 12 maanden'],['later','Over meer dan een jaar'],['al','Ik heb de sleutel al']]]};
  function isNb(){var v=f.querySelector('input[name="i-vak"]:checked');return !!v&&v.value==='nieuwbouw'}
  function setStart(){var k=isNb()?'sleutel':'start',lb=document.getElementById('l-start'),box=lb&&lb.parentNode.querySelector('.pills');if(!box||box.dataset.k===k)return;
    var was=(f.querySelector('input[name="start"]:checked')||{}).value;lb.textContent=START[k][0];box.dataset.k=k;box.innerHTML='';
    START[k][1].forEach(function(o){var l=document.createElement('label'),r=document.createElement('input');l.className='pill';r.type='radio';r.name='start';r.value=o[0];r.checked=o[0]===was;l.append(r,o[1]);box.append(l)})}
  function show(i,dir){
    if(i===1)setStart();
    var from=cur<steps.length?steps[cur]:null,to=i<steps.length?steps[i]:done;
    if(from)from.hidden=true;to.hidden=false;cur=i;
    if(!reduce.matches&&to.animate)to.animate([{opacity:0,transform:'translateX('+(dir*14)+'px)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'});
    bars.forEach(function(b,k){b.classList.toggle('on',k<=Math.min(i,2))});
    cnt.textContent=i<3?'Stap '+(i+1)+' van 3':'Verstuurd';
    back.hidden=i===0||i>=3;document.getElementById('i-nav').hidden=i>=3;
    next.innerHTML=(i===2?'Verstuur aanvraag':'Volgende')+AR;
    if(i>=3){try{sessionStorage.removeItem(KEY)}catch(_){}var vk=f.querySelector('input[name="i-vak"]:checked'),sp=f.querySelector('input[name="start"]:checked');
      document.getElementById('d-name').textContent=', '+f.querySelector('#i-vn').value.trim();
      document.getElementById('d-recap').innerHTML='';[['Hulp bij',vk?vk.parentNode.querySelector('.t').textContent:''],['Postcode',f.querySelector('#i-pc').value.trim().toUpperCase()],[isNb()?'Sleutel':'Start',sp?sp.parentNode.textContent:'']].forEach(function(r){
        var dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=r[0];dd.textContent=r[1];document.getElementById('d-recap').append(dt,dd)})}
    var h=to.querySelector('legend,h3');if(h)h.focus({preventScroll:true});
  }
  var sendErr=ndErrBox(document.getElementById('i-nav'),'e-send');
  f.addEventListener('submit',function(e){e.preventDefault();if(!check(cur))return;if(cur===2){ndSend(f,'intake',next,sendErr,function(){show(3,1)});return}show(cur+1,1)});
  back.addEventListener('click',function(){show(cur-1,-1)});
  /* live clearing of an error once the field is fixed */
  f.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true')check(cur)});
  f.addEventListener('change',function(e){if(e.target.name==='start'||e.target.name==='i-vak'){document.getElementById(e.target.name==='start'?'e-start':'e-1').textContent=''}});
  /* step 1 is one tap: a pointer choice moves on by itself after a beat; keyboard users keep the button (arrow keys only select) */
  /* files: show what was chosen */
  var fi=document.getElementById('i-files'),fn=document.getElementById('i-files-n');
  if(fi)fi.addEventListener('change',function(){var n=fi.files.length;fn.textContent=n===0?'Nog niets gekozen':n===1?fi.files[0].name:n+' bestanden gekozen'});
  /* keep what was typed for this session, so leaving the page loses nothing */
  var KEY='nd-intake';
  try{var saved=JSON.parse(sessionStorage.getItem(KEY)||'{}');Object.keys(saved).forEach(function(k){
    [].slice.call(f.querySelectorAll('[name="'+k+'"]')).forEach(function(el){if(el.type==='radio')el.checked=el.value===saved[k];else if(el.type!=='file')el.value=saved[k]})})}catch(_){}
  function keep(){try{var o={};[].slice.call(f.elements).forEach(function(el){if(!el.name||el.type==='file')return;if(el.type==='radio'){if(el.checked)o[el.name]=el.value}else if(el.value)o[el.name]=el.value});sessionStorage.setItem(KEY,JSON.stringify(o))}catch(_){}}
  f.addEventListener('input',keep);f.addEventListener('change',keep);
  var auto=0;f.addEventListener('click',function(e){var r=e.target;if(r.name!=='i-vak'||!e.detail||cur!==0)return;
    clearTimeout(auto);auto=setTimeout(function(){if(cur===0&&check(0))show(1,1)},reduce.matches?0:260)});
})();

})();

;(function(){

/* More work: hovering or focusing a project shows it in the large preview. */
(function(){
  var list=document.querySelector('.w2-list');if(!list)return;
  var pvs=[].slice.call(document.querySelectorAll('.w2-prev .pv')),as=[].slice.call(list.querySelectorAll('a'));
  function go(k){pvs.forEach(function(p){p.classList.toggle('is-on',p.dataset.k===k)});as.forEach(function(a){a.classList.toggle('is-on',a.dataset.k===k)})}
  as.forEach(function(a){a.addEventListener('mouseenter',function(){go(a.dataset.k)});a.addEventListener('focus',function(){go(a.dataset.k)})});
  go('0');
})();
/* Header: the link of the section on screen gets a bronze underline. */
(function(){
  if(!('IntersectionObserver' in window))return;
  var links=[].slice.call(document.querySelectorAll('.nav a[href^="#"]')).filter(function(a){return a.getAttribute('href').length>1});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var id='#'+e.target.id;links.forEach(function(a){if(a.getAttribute('href')===id)a.classList.toggle('is-cur',e.isIntersecting)})})},{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));if(t)io.observe(t)});
})();

})();

;(function(){

/* Weekly messages: tabs between weeks; the newest message arrives once, after a short "typing" line. */
document.querySelectorAll('[data-wb]').forEach(function(w){
  var tabs=[].slice.call(w.querySelectorAll('[role=tab]')),pans=[].slice.call(w.querySelectorAll('[role=tabpanel]')),st=w.querySelector('.wbx-st');
  function sel(i,f){tabs.forEach(function(t,k){t.setAttribute('aria-selected',k==i?'true':'false');t.tabIndex=k==i?0:-1});
    pans.forEach(function(p,k){p.hidden=k!=i});st.dataset.d=i;if(f)tabs[i].focus()}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});
    t.addEventListener('keydown',function(e){var d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(e.key=='Home')d=-i;if(e.key=='End')d=tabs.length-1-i;
      if(d){e.preventDefault();sel((i+d+tabs.length)%tabs.length,true)}})});
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  w.classList.add('is-wait');
  var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();
    w.classList.add('is-typing');setTimeout(function(){w.classList.remove('is-typing','is-wait')},1100)},{threshold:.35});
  io.observe(st);
});

})();
