"""One-off (round 3 polish): stat micro-visuals, dark why panel, story glass chip, section atmosphere hooks."""
p = 'index.html'
s = open(p).read()

def rep(a, b):
    global s
    assert a in s, a[:60]
    s = s.replace(a, b, 1)

# 700+ : 70 dots, each about ten clients
dots = ''.join('<i style="--k:%d"></i>' % k for k in range(70))
# 95% : ring
ring = ('<svg class="ring" viewBox="0 0 64 64"><circle class="tr" cx="32" cy="32" r="26"/>'
        '<circle class="pg" cx="32" cy="32" r="26" pathLength="100"/></svg>')
# 23+ : one tick per year 2002..2025
ticks = ''.join('<i style="--k:%d;--h:%d%%"></i>' % (k, 28 + k * 3) for k in range(24))
# 2,800+ : cumulative bars
bars = ''.join('<i style="--k:%d;--h:%d%%"></i>' % (k, v) for k, v in enumerate([10, 18, 27, 38, 50, 63, 80, 100]))

rep('<div class="stat" data-r><b data-count="700" data-suf="+">700+</b><span>Clients served</span></div>',
    '<div class="stat" data-r><div class="viz v-dots" aria-hidden="true">%s</div><b data-count="700" data-suf="+">700+</b><span>Clients served</span></div>' % dots)
rep('<div class="stat" data-r><b data-count="95" data-suf="%">95%</b><span>Retention rate</span></div>',
    '<div class="stat" data-r><div class="viz v-ring" aria-hidden="true">%s</div><b data-count="95" data-suf="%%">95%%</b><span>Retention rate</span></div>' % ring)
rep('<div class="stat" data-r><b data-count="23" data-suf="+">23+</b><span>Years in operation</span></div>',
    '<div class="stat" data-r><div class="viz v-ticks" aria-hidden="true"><div>%s</div><small><span>2002</span><span>Today</span></small></div><b data-count="23" data-suf="+">23+</b><span>Years in operation</span></div>' % ticks)
rep('<div class="stat" data-r><b data-count="2800" data-suf="+">2,800+</b><span>Processes automated</span></div>',
    '<div class="stat" data-r><div class="viz v-bars" aria-hidden="true">%s</div><b data-count="2800" data-suf="+">2,800+</b><span>Processes automated</span></div>' % bars)

rep('<div class="why">', '<div class="why why--dark">')

rep('<figcaption><svg class="i"><use href="#i-pin"/></svg>Surat, India</figcaption></figure>',
    '<figcaption><svg class="i"><use href="#i-pin"/></svg>Surat, India</figcaption>'
    '<div class="story__chip"><b>0</b><span>client engagements disrupted through COVID and the 2020 floods</span></div></figure>')

# atmosphere hooks on light sections
for cls in ['class="proof"', 'class="svc"', 'class="cases"', 'class="story"', 'class="ind"', 'class="proc"']:
    rep('<section ' + cls, '<section ' + cls[:-1] + ' atmo"')

open(p, 'w').write(s)
print('ok')
