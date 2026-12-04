"""One-off: rewrites the annotation scene with boxes measured on assets/img/v2/street.jpg (1600x996)."""
import re
p = 'index.html'
s = open(p).read()
# (x0, y0, x1, y1, label) in image pixels
good = [
    (292, 507, 542, 595, 'vehicle'), (826, 515, 1038, 600, 'vehicle'), (836, 403, 997, 470, 'vehicle'),
    (1408, 480, 1600, 558, 'vehicle'), (733, 348, 790, 404, ''), (1312, 588, 1385, 716, 'cyclist'),
    (1173, 378, 1210, 432, ''), (652, 798, 722, 928, 'pedestrian'), (803, 780, 878, 920, ''),
    (984, 783, 1058, 922, ''), (1197, 800, 1262, 937, 'pedestrian'),
]
bad = [
    (270, 470, 580, 610, 'car'), (800, 530, 1010, 640, 'truck'), (836, 395, 960, 470, 'car'),
    (640, 780, 760, 900, 'car?'), (980, 800, 1070, 930, ''), (1190, 760, 1300, 960, 'person'),
]
def bx(cls, x0, y0, x1, y1, lab):
    st = '--l:%.2f%%;--t:%.2f%%;--w:%.2f%%;--h:%.2f%%' % (x0 / 16, y0 / 9.96, (x1 - x0) / 16, (y1 - y0) / 9.96)
    return '<div class="bx %s" style="%s">%s</div>' % (cls, st, '<span>%s</span>' % lab if lab else '')
before = '<div class="pic"><img src="assets/img/v2/street.jpg" alt="">' + ''.join(bx('bad', *b) for b in bad) + '</div>'
after = '<div class="pic"><img src="assets/img/v2/street.jpg" alt="">' + ''.join(bx('ok', *g) for g in good) + '</div>'
i = s.index('<!-- 0 annotation -->'); j = s.index('<!-- 1 human in the loop -->')
blk = s[i:j]
blk = re.sub(r'(<div class="ly ly--b">)\s*<img class="sc__bg"[^>]*>(?:\s*<div class="bx[^"]*"[^>]*><span>[^<]*</span></div>)*', r'\1' + before, blk, count=1)
blk = re.sub(r'(<div class="ly ly--a">)\s*<img class="sc__bg"[^>]*>(?:\s*<div class="bx[^"]*"[^>]*><span>[^<]*</span></div>)*', r'\1' + after, blk, count=1)
s = s[:i] + blk + s[j:]
open(p, 'w').write(s)
print(blk.count('class="bx'))
