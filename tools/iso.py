"""Generates the isometric process illustrations (static SVG) used in index.html."""
U = 22
C, S = 0.866, 0.5

PTS = []
def P(x, y, z, ox, oy):
    PTS.append((ox + (x - y) * C * U, oy + (x + y) * S * U - z * U))
    return (ox + (x - y) * C * U, oy + (x + y) * S * U - z * U)

def poly(pts, cls):
    return '<polygon class="%s" points="%s"/>' % (cls, " ".join("%.1f,%.1f" % p for p in pts))

def block(x, y, w, d, h, ox, oy, z0=0, kind="b", icon=None, delay=0):
    z1 = z0 + h
    top = [P(x, y, z1, ox, oy), P(x + w, y, z1, ox, oy), P(x + w, y + d, z1, ox, oy), P(x, y + d, z1, ox, oy)]
    left = [P(x, y + d, z0, ox, oy), P(x + w, y + d, z0, ox, oy), P(x + w, y + d, z1, ox, oy), P(x, y + d, z1, ox, oy)]
    right = [P(x + w, y, z0, ox, oy), P(x + w, y + d, z0, ox, oy), P(x + w, y + d, z1, ox, oy), P(x + w, y, z1, ox, oy)]
    g = '<g class="blk %s" style="--d:%.2fs">' % (kind, delay)
    g += poly(left, "fl") + poly(right, "fr") + poly(top, "ft")
    if icon:
        # map a 24x24 icon onto the top face, centred, sized to the footprint
        cx, cy = x + w / 2, y + d / 2
        k = min(w, d) * 0.72 / 24
        tx, ty = P(cx, cy, z1, ox, oy)
        a, b, c, dd = C * U * k, S * U * k, -C * U * k, S * U * k
        g += '<g class="ic" transform="matrix(%.3f %.3f %.3f %.3f %.1f %.1f)"><g transform="translate(-12 -12)">%s</g></g>' % (a, b, c, dd, tx, ty, icon)
    return g + "</g>"

CHAT = '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'
TARGET = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'
USER = '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'

def svg(body, vb):
    xs = [p[0] for p in PTS]; ys = [p[1] for p in PTS]; PTS.clear()
    pad = 6
    vb = "%.0f %.0f %.0f %.0f" % (min(xs) - pad, min(ys) - pad, max(xs) - min(xs) + 2 * pad, max(ys) - min(ys) + 2 * pad)
    return '<svg class="iso" viewBox="%s" aria-hidden="true">%s</svg>' % (vb, body)

def ill1():
    ox, oy = 160, 70
    s = block(0, 0, 4, 4, .35, ox, oy, delay=0)
    s += block(1, 1, 2, 2, 1.1, ox, oy, z0=.35, kind="m", icon=CHAT, delay=.25)
    return svg(s, "0 0 320 230")

def ill2():
    ox, oy = 160, 50
    s = block(0, 0, 5, 5, .35, ox, oy, delay=0)
    parts = []
    for i in range(2):
        for j in range(2):
            x, y = .4 + i * 2.2, .4 + j * 2.2
            hi = (i, j) == (1, 1)
            parts.append((x + y, block(x, y, 2, 2, 1.4 if hi else .45, ox, oy, z0=.35, kind="m" if hi else "b", icon=TARGET if hi else None, delay=.2 + (i + j) * .12)))
    for _, p in sorted(parts, key=lambda t: t[0]):
        s += p
    return svg(s, "0 0 320 230")

def ill3():
    ox, oy = 160, 36
    s = block(0, 0, 6.2, 6.2, .35, ox, oy, delay=0)
    hs = [[.8, 1.3, .9], [1.5, 2.6, 1.2], [1.0, 1.6, .7]]
    parts = []
    for i in range(3):
        for j in range(3):
            x, y = .35 + i * 1.95, .35 + j * 1.95
            hi = (i, j) == (1, 1)
            parts.append((x + y, block(x, y, 1.6, 1.6, hs[i][j], ox, oy, z0=.35, kind="m" if hi else "b", icon=USER if hi else None, delay=.15 + (i + j) * .08)))
    for _, p in sorted(parts, key=lambda t: t[0]):
        s += p
    return svg(s, "0 0 320 250")

if __name__ == "__main__":
    import json, sys
    json.dump([ill1(), ill2(), ill3()], sys.stdout)
