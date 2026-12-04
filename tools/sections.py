"""One-off: swaps the Services/Cases, Industries and Process sections of index.html."""
import json, subprocess
iso = json.loads(subprocess.check_output(['python3', 'tools/iso.py']))
def row(icon, name, line, img, cols):
    cells = ''.join('<span class="mx__c">%s</span>' % ('<span class="d"></span>' if c else '<span class="d o"></span>') for c in cols)
    return f'''      <div class="mx__r" data-img="assets/img/v2/{img}" tabindex="0" data-r>
        <div class="mx__n"><span class="mx__i"><svg class="i"><use href="#i-{icon}"/></svg></span><div><h3>{name}</h3><p>{line}</p></div></div>
        {cells}
      </div>
'''
rows = [
 ('brief', 'Administration', 'Approvals, updates and follow-ups kept organized, with less friction in daily handoffs.', 'ind-admin.jpg', [0, 0, 0, 1]),
 ('bank', 'FinTech &amp; FinServ', 'Constant data checks and regulated work, documented clearly so core finance stays on track.', 'ind-fintech.jpg', [0, 1, 1, 1]),
 ('db', 'Data &amp; Information Services', 'Data preparation and refined datasets, accurate enough to build decisions on.', 'ind-data.jpg', [1, 1, 1, 0]),
 ('play', 'Digital Media &amp; Entertainment', 'Outreach, partner coordination and campaign reporting, so creative teams stay on production.', 'ind-media.jpg', [1, 0, 1, 1]),
 ('bag', 'eCommerce &amp; Retail', 'Clean product data, accurate orders and prompt responses at catalog scale.', 'ind-ecom.jpg', [1, 0, 0, 1]),
 ('cap', 'Education &amp; EdTech', 'Records, course updates and student requests, handled steadily every cycle.', 'ind-edu.jpg', [1, 0, 0, 1]),
]
ind = '''<!-- INDUSTRIES -->
<section class="ind" id="industries" data-nav="light">
  <div class="wrap">
    <div class="sec-head left">
      <h2 class="h2" data-r>Industries where we've done enough work <span class="mute">to know the problems.</span></h2>
      <p class="lede" data-r>They came from clients with real problems who needed the operational side figured out without a long ramp-up. Here is where each service shows up.</p>
    </div>
    <div class="mx">
      <div class="mx__h" data-r>
        <span></span>
        <span class="mx__c"><svg class="i"><use href="#i-scan"/></svg>Annotation</span>
        <span class="mx__c"><svg class="i"><use href="#i-usercheck"/></svg>Human in the Loop</span>
        <span class="mx__c"><svg class="i"><use href="#i-search"/></svg>Research</span>
        <span class="mx__c"><svg class="i"><use href="#i-flow"/></svg>Operations</span>
      </div>
''' + ''.join(row(*r) for r in rows) + '''      <div class="mx__f" data-r>
        <p>We ended up useful in these areas because we stayed close enough to each client to understand what was actually breaking.</p>
        <a class="btn btn--line btn--sm" href="https://www.transformsolution.com/industries"><span>We also work in</span><svg class="i"><use href="#i-arrow"/></svg></a>
      </div>
      <figure class="mx__peek" aria-hidden="true"><img alt=""></figure>
    </div>
  </div>
</section>
'''
steps = [
 ('01', '30 minutes', 'A conversation', "We ask what's slowing you down. No slide deck. If it fits what we're good at, we'll say so. If it doesn't, we'll say that too."),
 ('02', '1 to 2 weeks', 'A small, defined pilot', 'Scoped tightly so both sides can see whether the workflow fits before anyone commits. Most clients say this is where they decide.'),
 ('03', 'Ongoing', 'A dedicated team', 'Built around your work, not a shared pool. One point of contact, clear ownership, and we flag issues before you notice them.'),
]
arts = ''.join(f'''      <article class="pr__s" data-r>
        <div class="pr__art">{iso[k]}</div>
        <span class="pr__n">{n} <em>{t}</em></span>
        <h3>{h}</h3>
        <p>{p}</p>
      </article>
''' for k, (n, t, h, p) in enumerate(steps))
proc = '''<!-- PROCESS -->
<section class="proc" data-nav="light">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h2" data-r>How most engagements start.</h2>
      <p class="lede" data-r>Same three steps almost every time. Start small, grow only if it works.</p>
    </div>
    <div class="pr">
''' + arts + '''    </div>
  </div>
</section>
'''
s = open('index.html').read()
svc = open('/private/tmp/claude-501/s/686309442734/scratchpad/svc.html').read()
def cut(s, a, b, new):
    i = s.index(a); j = s.index(b, i); return s[:i] + new + s[j:]
s = cut(s, '<!-- SERVICES -->', '<!-- CLIENTS -->', svc + '\n')
s = cut(s, '<!-- INDUSTRIES -->', '<!-- TESTIMONIALS -->', ind + '\n')
s = cut(s, '<!-- PROCESS -->', '<!-- CTA -->', proc + '\n')
open('index.html', 'w').write(s)
