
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
  f.addEventListener('submit',function(e){e.preventDefault();if(!check(cur))return;show(cur+1,1)});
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
