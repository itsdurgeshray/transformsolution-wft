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

/* nav */
var nav=$('#nav'), burger=$('.nav__burger');
burger.addEventListener('click',function(){var o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',o);$('.nav__sheet').setAttribute('aria-hidden',!o);});
$$('.nav__sheet a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded',false)})});

/* services: audience tabs + transform slider */
var tabs=$$('.aud__t'), scenes=$$('.tx .sc'), copies=$$('.svc__copy'), ink=$('.aud__ink'), tx=$('.tx'), handle=$('.tx__handle'), active=0, sweepTw=null, swept=false;
function setX(v){v=Math.max(2,Math.min(98,v));tx.style.setProperty('--x',v+'%');handle.setAttribute('aria-valuenow',Math.round(v));tx._x=v;}
function moveInk(){var t=tabs[active];if(!ink||!t||!t.offsetWidth)return;ink.style.width=t.offsetWidth+'px';ink.style.transform='translateX('+t.offsetLeft+'px)';}
function sweep(){
  if(sweepTw)sweepTw.kill();
  if(FIG||reduce||!window.gsap){setX(50);return;}
  var o={v:94};setX(94);
  sweepTw=gsap.to(o,{v:40,duration:1.9,delay:.2,ease:'expo.inOut',onUpdate:function(){setX(o.v)}});
}
function setSvc(i){
  active=i;
  tabs.forEach(function(el,k){el.classList.toggle('is-on',k===i);el.setAttribute('aria-selected',k===i)});
  scenes.forEach(function(el,k){el.classList.toggle('is-on',k===i)});
  copies.forEach(function(el,k){el.classList.toggle('is-on',k===i)});
  moveInk();sweep();
}
tabs.forEach(function(t){t.addEventListener('click',function(){setSvc(+t.dataset.s)})});
addEventListener('resize',moveInk);moveInk();setX(FIG?50:94);
(function(){
  var down=false,sx=0,moved=false;
  function at(e){var r=tx.getBoundingClientRect();setX((e.clientX-r.left)/r.width*100);}
  tx.addEventListener('pointerdown',function(e){down=true;moved=false;sx=e.clientX;if(sweepTw)sweepTw.kill();if(e.pointerType==='mouse'){at(e);try{tx.setPointerCapture(e.pointerId)}catch(_){}}});
  tx.addEventListener('pointermove',function(e){if(!down)return;if(e.pointerType!=='mouse'&&!moved&&Math.abs(e.clientX-sx)<6)return;moved=true;at(e);});
  addEventListener('pointerup',function(e){if(down&&!moved&&e.pointerType!=='mouse'&&e.target.closest&&e.target.closest('.tx'))at(e);down=false;});
  handle.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();if(sweepTw)sweepTw.kill();setX(tx._x+(e.key==='ArrowLeft'?-5:5));}});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es,ob){if(es[0].isIntersecting&&!swept){swept=true;sweep();ob.disconnect();}},{threshold:.45}).observe(tx);
})();

/* cases: phased replay */
var csTabs=$$('.cs__tab'), panels=$$('.cs__panel'), cIdx=0, phase=-1, cTimer=null, csSeen=false;
function setLen(){$$('.acc .ln').forEach(function(p){var s=p.ownerSVGElement;if(!s.clientWidth)return;var k=Math.max(s.clientWidth/600,s.clientHeight/320);p.style.setProperty('--L',Math.ceil(p.getTotalLength()*k+12));});}
function barTo(p){var b=$('.cs__bar i',panels[cIdx]);if(!b)return;if(window.gsap&&!FIG){gsap.killTweensOf(b);gsap.fromTo(b,{scaleX:Math.max(0,p)/3},{scaleX:(p+1)/3,duration:p===2?6:4.2,ease:'none'});}else b.style.transform='scaleX(1)';}
function setPhase(p){phase=p;var pn=panels[cIdx];pn.dataset.phase=p;$$('.cs__steps li',pn).forEach(function(li){li.classList.toggle('on',+li.dataset.p===p)});barTo(p);}
function loop(){clearTimeout(cTimer);if(FIG||reduce)return;cTimer=setTimeout(function(){if(phase<2){setPhase(phase+1);loop();}else{setCase((cIdx+1)%panels.length);}},phase===2?6000:4200);}
function setCase(i){cIdx=i;csTabs.forEach(function(t,k){t.classList.toggle('is-on',k===i)});panels.forEach(function(p,k){p.classList.toggle('is-on',k===i);if(k!==i)p.dataset.phase=-1});setLen();phase=-1;requestAnimationFrame(function(){requestAnimationFrame(function(){setPhase(0);loop();})});}
csTabs.forEach(function(t){t.addEventListener('click',function(){setCase(+t.dataset.c)})});
panels.forEach(function(pn){$$('.cs__steps li',pn).forEach(function(li){li.addEventListener('click',function(){setPhase(+li.dataset.p);loop();})})});
addEventListener('resize',setLen);
if(FIG||reduce){panels.forEach(function(p){p.dataset.phase=2;$$('.cs__steps li',p).forEach(function(li){li.classList.add('on')})});}
else if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!csSeen){csSeen=true;setCase(0);}})},{threshold:.35}).observe($('.cs'));

/* industries: cursor-follow preview */
(function(){
  var mx=$('.mx'),peek=$('.mx__peek'),img=peek&&peek.querySelector('img');if(!mx||FIG)return;
  var tx2=0,ty2=0,cx=0,cy=0,run=false;
  function on(){return mx.classList.contains('peeking')}
  function tick(){cx+=(tx2-cx)*.14;cy+=(ty2-cy)*.14;var rot=Math.max(-8,Math.min(8,(tx2-cx)*.06));peek.style.transform='translate('+(cx-120)+'px,'+(cy-120)+'px) rotate('+rot+'deg) scale('+(on()?1:.85)+')';if(on()||Math.abs(tx2-cx)>.5)requestAnimationFrame(tick);else run=false;}
  $$('.mx__r').forEach(function(r){var pre=new Image();pre.src=r.dataset.img;
    r.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;img.src=r.dataset.img;if(!on()){cx=tx2=e.clientX+170;cy=ty2=e.clientY;}mx.classList.add('peeking');if(!run){run=true;tick();}});
  });
  mx.addEventListener('pointerleave',function(){mx.classList.remove('peeking')});
  $('.mx__f').addEventListener('pointerenter',function(){mx.classList.remove('peeking')});
  $('.mx__h').addEventListener('pointerenter',function(){mx.classList.remove('peeking')});
  mx.addEventListener('pointermove',function(e){tx2=e.clientX+170;ty2=e.clientY;});
})();


/* industries: focus a service column */
(function(){
  var mx=$('.mx');if(!mx)return;
  var heads=$$('.mx__h .mx__c'),rows=$$('.mx__r');
  function focus(k){
    heads.forEach(function(h,i){h.classList.toggle('on',i===k)});
    mx.classList.toggle('col',k>-1);
    rows.forEach(function(r){var c=$$('.mx__c',r)[k];r.classList.toggle('dim',k>-1&&!!c&&!!c.querySelector('.d.o'))});
  }
  heads.forEach(function(h,i){h.addEventListener('pointerenter',function(){focus(i)});h.addEventListener('click',function(){focus(h.classList.contains('on')?-1:i)});});
  $('.mx__h').addEventListener('pointerleave',function(){focus(-1)});
})();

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

if(FIG||!window.gsap){typeLine(0);$$('.pr__s,.stat').forEach(function(el){el.classList.add('in')});return;}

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

/* story image parallax */
gsap.fromTo('.story__img img',{yPercent:-8},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.story__img',start:'top bottom',end:'bottom top',scrub:true}});

/* stat micro-charts */
ScrollTrigger.batch('.stat',{start:'top 88%',once:true,onEnter:function(b){b.forEach(function(el,k){setTimeout(function(){el.classList.add('in')},150+k*120)})}});

/* process: blocks drop in */
ScrollTrigger.batch('.pr__s',{start:'top 80%',once:true,onEnter:function(b){b.forEach(function(el,k){setTimeout(function(){el.classList.add('in')},k*220)})}});

/* cta heading */
gsap.fromTo('.cta__h',{scale:.94},{scale:1,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'center center',scrub:true}});

addEventListener('load',function(){ScrollTrigger.refresh()});
})();
