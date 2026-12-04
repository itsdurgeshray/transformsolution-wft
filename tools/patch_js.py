"""One-off: swaps the old services/cases/process JS in assets/site.js for the v2 modules."""
p = 'assets/site.js'
s = open(p).read()
new = open('/private/tmp/claude-501/s/686309442734/scratchpad/new.js').read()
a = s.index('/* services: shared state */'); b = s.index('/* testimonials slider */')
s = s[:a] + new + '\n' + s[b:]
old_fig = "if(FIG||!window.gsap){typeLine(0);items.forEach(function(el){el.querySelector('.svc__btn').addEventListener('click',function(){setSvc(+el.dataset.i)})});return;}"
assert old_fig in s
s = s.replace(old_fig, "if(FIG||!window.gsap){typeLine(0);$$('.pr__s').forEach(function(el){el.classList.add('in')});return;}")
a = s.index('/* services: pinned scroll'); b = s.index('/* story image parallax */')
s = s[:a] + s[b:]
a = s.index('/* process: rail + cubes draw */'); b = s.index('/* cta heading */')
s = s[:a] + "/* process: blocks drop in */\nScrollTrigger.batch('.pr__s',{start:'top 80%',once:true,onEnter:function(b){b.forEach(function(el,k){setTimeout(function(){el.classList.add('in')},k*220)})}});\n\n" + s[b:]
a = s.index('/* industry cell spotlight */'); b = s.index('/* nav */')
s = s[:a] + s[b:]
open(p, 'w').write(s)
print('ok')
