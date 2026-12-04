"""One-off: adds the industries column-focus interaction to assets/site.js."""
p = 'assets/site.js'
s = open(p).read()
js = r"""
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
"""
marker = '/* testimonials slider */'
assert marker in s
s = s.replace(marker, js + '\n' + marker, 1)
open(p, 'w').write(s)
print('ok')
