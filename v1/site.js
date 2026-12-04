(function(){
var html=document.documentElement, FIG=html.classList.contains('figma');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var desk=matchMedia('(min-width:1081px)');

/* marquees: duplicate tracks for a seamless loop */
$$('.marq__track,.tiles__track').forEach(function(t){t.innerHTML+=t.innerHTML;$$('img',t).slice(t.children.length/2).forEach(function(i){i.setAttribute('aria-hidden','true')});});

/* console: typed placeholder + chips */
var lines=[
 'Our model looked fine in testing. In production, accuracy dropped.',
 'Our AI needs human reviewers before outputs reach customers.',
 'Our analysts spend half their week gathering data, not analysing it.',
 'Orders, catalog and support keep slipping when no one is watching.'
];
var ph=$('.ph-t'), ta=$('#brief'), field=$('.console__field'), chips=$$('.chip'), cur=0, ci=0, typing=null;
function typeLine(k){
  cur=k;ci=0;clearTimeout(typing);
  chips.forEach(function(c){c.classList.toggle('is-on',+c.dataset.k===k)});
  if(FIG||reduce){ph.textContent=lines[k];return;}
  (function step(){
    ph.textContent=lines[k].slice(0,ci);
    if(ci<lines[k].length){ci++;typing=setTimeout(step,24+Math.random()*30);}
    else typing=setTimeout(function(){erase()},2600);
  })();
}
function erase(){
  (function step(){
    ph.textContent=lines[cur].slice(0,ci);
    if(ci>0){ci-=2;typing=setTimeout(step,12);}
    else typeLine((cur+1)%lines.length);
  })();
}
chips.forEach(function(c){c.addEventListener('click',function(){typeLine(+c.dataset.k);if(!ta.value)ta.focus({preventScroll:true});});});
ta.addEventListener('input',function(){field.classList.toggle('has-val',!!ta.value)});

/* buttons: pointer-follow sheen + gentle magnet */
$$('.btn').forEach(function(b){
  b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px');
    if(!reduce&&!FIG&&window.gsap)gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.12,y:(e.clientY-r.top-r.height/2)*.2,duration:.4,ease:'power3.out'});});
  b.addEventListener('pointerleave',function(){if(window.gsap)gsap.to(b,{x:0,y:0,duration:.7,ease:'elastic.out(1,.5)'});});
});

/* industry cell spotlight */
$$('.cell').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px');});});

/* nav */
var nav=$('#nav'), burger=$('.nav__burger');
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',o);$('.nav__sheet').setAttribute('aria-hidden',!o);});
$$('.nav__sheet a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded',false)})});

/* services: shared state */
var items=$$('.svc__item'), scenes=$$('.sc'), progs=$$('.stage__prog i'), active=0;
function setSvc(i){
  if(i===active&&items[i].classList.contains('is-on'))return;active=i;
  items.forEach(function(el,k){el.classList.toggle('is-on',k===i)});
  scenes.forEach(function(el,k){el.classList.toggle('is-on',k===i)});
}

/* testimonials slider */
var track=$('.slider__track'), quotes=$$('.quote'), dots=$$('.dots i'), q=0, qx=0;
function qTo(i,instant){
  q=(i+quotes.length)%quotes.length;
  quotes.forEach(function(el,k){el.classList.toggle('is-on',k===q)});
  dots.forEach(function(el,k){el.classList.toggle('is-on',k===q)});
  qx=-quotes[q].offsetLeft+quotes[0].offsetLeft;
  if(window.gsap&&!instant)gsap.to(track,{x:qx,duration:.9,ease:'expo.out'});else track.style.transform='translateX('+qx+'px)';
}
qTo(0,true);
$$('.arr').forEach(function(a){a.addEventListener('click',function(){qTo(q+ +a.dataset.d);resetAuto();})});
dots.forEach(function(d,k){d.addEventListener('click',function(){qTo(k)})});
(function drag(){
  var s=$('.slider'),sx=0,dx=0,down=false;
  s.addEventListener('pointerdown',function(e){down=true;sx=e.clientX;dx=0;s.classList.add('is-drag');});
  addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-sx;track.style.transform='translateX('+(qx+dx*.9)+'px)';});
  addEventListener('pointerup',function(){if(!down)return;down=false;s.classList.remove('is-drag');if(Math.abs(dx)>60)qTo(q+(dx<0?1:-1));else qTo(q);resetAuto();});
})();
var auto;function resetAuto(){clearInterval(auto);if(!FIG&&!reduce)auto=setInterval(function(){qTo(q+1)},7000);}
resetAuto();
addEventListener('resize',function(){qTo(q,true)});

if(FIG||!window.gsap){typeLine(0);items.forEach(function(el){el.querySelector('.svc__btn').addEventListener('click',function(){setSvc(+el.dataset.i)})});return;}

/* ---------- motion ---------- */
gsap.registerPlugin(ScrollTrigger);
var lenis=null;
if(!reduce&&window.Lenis){
  lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
  lenis.on("scroll",ScrollTrigger.update);window.__lenis=lenis;
  gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-20,duration:1.4}):t.scrollIntoView({behavior:'smooth'});});});

/* hero intro */
var h1=$('.hero__h1');
h1.innerHTML=h1.textContent.split(' ').map(function(w){return '<span class="w"><span>'+w+'</span></span>'}).join(' ');
gsap.set('.hero__h1 .w',{display:'inline-block',overflow:'hidden',verticalAlign:'top',paddingBottom:'.08em',marginBottom:'-.08em'});
gsap.set('.hero__h1 .w>span',{display:'inline-block',yPercent:110});
var tl=gsap.timeline({defaults:{ease:'expo.out'},delay:.15});
tl.to('.hero__lead',{opacity:1,duration:1.2},0)
  .fromTo('.hero__lead',{y:14},{y:0,duration:1.2},0)
  .to('.hero__h1',{opacity:1,duration:.01},.1)
  .to('.hero__h1 .w>span',{yPercent:0,duration:1.3,stagger:.06},.12)
  .fromTo('.hero__sub',{opacity:0,y:16},{opacity:1,y:0,duration:1.2},.55)
  .fromTo('.console',{opacity:0,y:40,scale:.97},{opacity:1,y:0,scale:1,duration:1.4},.7)
  .fromTo('.hero__pilot',{opacity:0},{opacity:1,duration:1},1)
  .fromTo('.hero__logos',{opacity:0},{opacity:1,duration:1.4},1.1)
  .add(function(){typeLine(0)},1.1);

/* hero parallax out */
gsap.to('.hero__in',{yPercent:-12,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* generic reveals */
ScrollTrigger.batch('[data-r]',{start:'top 88%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:1.1,ease:'expo.out',stagger:.08,overwrite:true})}});

/* nav theme + hide on scroll down */
var navSecs=$$('[data-nav]');
function navTheme(){for(var k=0;k<navSecs.length;k++){var r=navSecs[k].getBoundingClientRect();if(r.top<=45&&r.bottom>45){nav.classList.toggle('on-light',navSecs[k].dataset.nav==='light');break;}}}
var lastY=0;navTheme();ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){navTheme();var y=s.scroll();if(!nav.classList.contains('is-open'))nav.classList.toggle('is-hidden',y>lastY&&y>window.innerHeight*.8);lastY=y;}});

/* counters */
$$('[data-count]').forEach(function(el){
  var end=+el.dataset.count,suf=el.dataset.suf||'',o={v:0};
  el.textContent='0'+suf;
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:function(){gsap.to(o,{v:end,duration:2,ease:'power3.out',onUpdate:function(){el.textContent=Math.round(o.v).toLocaleString('en-US')+suf}})}});
});

/* services: pinned scroll on desktop, accordion elsewhere */
var mm=gsap.matchMedia();
mm.add('(min-width:1081px)',function(){
  var st=ScrollTrigger.create({trigger:'.svc__pin',start:'center center',end:'+=2400',pin:true,pinSpacing:true,anticipatePin:1,
    onUpdate:function(s){var p=s.progress*4;var i=Math.min(3,Math.floor(p));setSvc(i);progs.forEach(function(el,k){el.style.setProperty('--p',Math.max(0,Math.min(1,p-k)))});}});
  var clicks=items.map(function(el){var f=function(){var k=+el.dataset.i;var y=st.start+(st.end-st.start)*((k+.5)/4);lenis?lenis.scrollTo(y,{duration:1.2}):scrollTo(0,y);};el.querySelector('.svc__btn').addEventListener('click',f);return f;});
  return function(){items.forEach(function(el,k){el.querySelector('.svc__btn').removeEventListener('click',clicks[k])});};
});
mm.add('(max-width:1080px)',function(){
  var clicks=items.map(function(el){var f=function(){setSvc(+el.dataset.i);setTimeout(ScrollTrigger.refresh,800)};el.querySelector('.svc__btn').addEventListener('click',f);return f;});
  return function(){items.forEach(function(el,k){el.querySelector('.svc__btn').removeEventListener('click',clicks[k])});};
});

/* case charts draw */
$$('.spark .ln').forEach(function(p){var L=p.getTotalLength();gsap.fromTo(p,{strokeDasharray:L,strokeDashoffset:L},{strokeDashoffset:0,duration:2,ease:'power2.inOut',scrollTrigger:{trigger:p,start:'top 85%'}});});
gsap.from('.spark circle',{scale:0,transformOrigin:'center',duration:.6,delay:1.8,ease:'back.out(3)',scrollTrigger:{trigger:'.spark',start:'top 85%'}});
gsap.from('.split .a',{width:0,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:'.split',start:'top 88%'}});

/* story image parallax */
gsap.fromTo('.story__img img',{yPercent:-8},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.story__img',start:'top bottom',end:'bottom top',scrub:true}});

/* process: rail + cubes draw */
gsap.fromTo('.proc__rail line',{strokeDasharray:1000,strokeDashoffset:1000},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.proc__grid',start:'top 70%',end:'bottom 70%',scrub:true}});
gsap.set('.proc__rail line',{stroke:'#256c4a',opacity:.5});
$$('[data-cube]').forEach(function(c){
  var paths=$$('.cb path,.ico *',c);
  paths.forEach(function(p){var L=p.getTotalLength?p.getTotalLength():300;p.style.strokeDasharray=L;p.style.strokeDashoffset=L;});
  var t=gsap.timeline({scrollTrigger:{trigger:c,start:'top 80%'}});
  t.to($$('.cb path',c),{strokeDashoffset:0,duration:1.4,stagger:.12,ease:'power2.inOut'})
   .to($$('.ico *',c),{strokeDashoffset:0,duration:1,stagger:.1,ease:'power2.out'},'-=.5')
   .from(c,{y:20,duration:1.6,ease:'expo.out'},0);
});

/* cta heading */
gsap.fromTo('.cta__h',{scale:.94},{scale:1,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'center center',scrub:true}});

addEventListener('load',function(){ScrollTrigger.refresh()});
})();
