(function(){
  var hero=document.getElementById('intro'),nm=document.getElementById('intro-name'),
      words=document.getElementById('intro-words'),typed=document.getElementById('intro-typed'),
      still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var text=nm.textContent.trim();nm.textContent='';
  text.split('').forEach(function(c,i){var s=document.createElement('span');s.className='l';s.textContent=c;s.style.setProperty('--i',i);nm.appendChild(s);});
  function fit(){
    var h1=nm.parentNode;h1.style.fontSize='100px';
    var size=Math.min(100*hero.clientWidth*.88/nm.offsetWidth,innerHeight*.15);
    h1.style.fontSize='';hero.style.setProperty('--fs',size+'px');
  }
  var ROLES=['Full Stack Developer','Software Engineer','Identity & Access Engineer'],r=0;
  function type(i){typed.textContent=ROLES[r].slice(0,i);if(i<ROLES[r].length)setTimeout(function(){type(i+1)},85);else setTimeout(function(){erase(i)},1800);}
  function erase(i){typed.textContent=ROLES[r].slice(0,i);if(i>0)setTimeout(function(){erase(i-1)},40);else{r=(r+1)%ROLES.length;setTimeout(function(){type(1)},350);}}
  function dock(){
    var spans=[].slice.call(words.children),from=spans.map(function(e){return e.getBoundingClientRect()});
    words.classList.add('docked');
    spans.forEach(function(e,i){
      var to=e.getBoundingClientRect();
      if(!still&&e.animate)e.animate([{transform:'translate('+(from[i].left-to.left)+'px,'+(from[i].top-to.top)+'px) scale('+(from[i].height/to.height)+')'},{transform:'none'}],{duration:1400,delay:i*140,easing:'cubic-bezier(.65,0,.25,1)',fill:'backwards'});
    });
    setTimeout(function(){hero.classList.add('typing');still?typed.textContent=ROLES[0]:type(1)},still?0:1500);
    setTimeout(function(){hero.classList.add('ready')},still?0:2400);
  }
  var started=false;
  function start(){
    if(started)return;started=true;fit();hero.classList.add('play');setTimeout(dock,still?0:5000);
  }
  addEventListener('resize',fit);
  if(document.fonts&&document.fonts.load)document.fonts.load('100px Italiana').then(start,start);
  setTimeout(start,1500);

})();

(function(){
  var bar=document.getElementById('bar'),menu=document.getElementById('menu'),links=document.getElementById('links');
  document.documentElement.classList.add('js');
  menu.addEventListener('click',function(){menu.setAttribute('aria-expanded',links.classList.toggle('open'))});
  links.addEventListener('click',function(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')});
  function spy(nav){
    var items=[].slice.call(nav.querySelectorAll('a')),current=null;
    items.forEach(function(a){if(document.querySelector(a.getAttribute('href')).getBoundingClientRect().top<innerHeight*.4)current=a});
    if(current&&innerHeight+scrollY>=document.documentElement.scrollHeight-4&&nav===links)current=items[items.length-1];
    items.forEach(function(a){a.classList.toggle('on',a===current)});
  }
  function onScroll(){bar.classList.toggle('solid',scrollY>150);spy(links);spy(document.querySelector('.side'))}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(list){list.forEach(function(x){if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}})},{rootMargin:'0px 0px -40px'});
    els.forEach(function(e){io.observe(e)});
  }else els.forEach(function(e){e.classList.add('seen')});
})();
