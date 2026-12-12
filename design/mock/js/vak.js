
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
