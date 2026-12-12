
/* Werkwijze: the planning bars draw in once, when the drawing is a third in view. Reduced motion: shown as is. */
(function(){
  var plan=document.getElementById('plan');if(!plan||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  document.documentElement.classList.add('pw-on');
  new IntersectionObserver(function(es,io){if(es[0].isIntersecting||es[0].boundingClientRect.top<0){plan.classList.add('in');io.disconnect()}},{threshold:.33}).observe(plan);
})();
