"""Replaces the inline icon sprite in index.html with Phosphor icons (bold for UI, duotone for features).
Source SVGs: @phosphor-icons/core 2.1.1, downloaded to the scratch folder given as argv[1]."""
import re, sys, os
src = sys.argv[1]
MAP = {
    'arrow': 'r-arrow-up-right', 'right': 'r-arrow-right', 'left': 'r-arrow-left', 'check': 'r-check',
    'chev': 'r-caret-down', 'menu': 'r-list', 'x': 'r-x',
    'flag': 'd-flag', 'shield': 'd-shield-check', 'users': 'd-users-three', 'plug': 'd-plugs-connected',
    'scan': 'd-bounding-box', 'usercheck': 'd-user-check', 'search': 'd-magnifying-glass', 'flow': 'd-flow-arrow',
    'brief': 'd-briefcase', 'bank': 'd-bank', 'db': 'd-database', 'play': 'd-film-slate', 'bag': 'd-shopping-bag',
    'cap': 'd-graduation-cap', 'pin': 'd-map-pin', 'phone': 'd-phone', 'mail': 'd-envelope-simple',
    'in': 'd-linkedin-logo', 'chat': 'd-chat-circle',
}
syms = []
for k, f in MAP.items():
    svg = open(os.path.join(src, f + '.svg')).read()
    inner = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1).strip()
    inner = inner.replace('opacity="0.2"', 'opacity=".28"')
    syms.append('    <symbol id="i-%s" viewBox="0 0 256 256">%s</symbol>' % (k, inner))
p = 'index.html'
s = open(p).read()
a = s.index('  <defs>') + len('  <defs>\n'); b = s.index('  </defs>')
s = s[:a] + '\n'.join(syms) + '\n' + s[b:]
open(p, 'w').write(s)
print(len(syms))
