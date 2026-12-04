"""Round 4: rewrites the two case-study panels as numbered stories with polished charts."""
p = 'index.html'
s = open(p).read()

def steps(items):
    out = '<ol class="cs__steps">'
    for k, (lab, txt) in enumerate(items):
        out += '<li data-p="%d"><span class="num">%d</span><div><span class="k">%s</span><p>%s</p></div></li>' % (k, k + 1, lab, txt)
    return out + '</ol>'

def caps(items):
    return ''.join('<span class="cap" data-p="%d">%s</span>' % (k, t) for k, t in enumerate(items))

case1 = '''<div class="cs__panel is-on" data-c="0" data-phase="-1">
        %s
        <figure class="chart">
          <figcaption class="chart__h"><span class="chart__t">Model accuracy, from testing to production</span><span class="chart__cap">%s</span></figcaption>
          <svg class="acc2" viewBox="0 0 640 300" aria-hidden="true">
            <defs>
              <linearGradient id="accLine" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".38" stop-color="#ff8f8f"/><stop offset=".5" stop-color="#a9a2ff"/><stop offset=".7" stop-color="#8fe3b8"/><stop offset="1" stop-color="#8fe3b8"/></linearGradient>
              <linearGradient id="accArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe3b8" stop-opacity=".32"/><stop offset="1" stop-color="#8fe3b8" stop-opacity="0"/></linearGradient>
            </defs>
            <rect class="zone" x="255" y="18" width="385" height="252" rx="10"/>
            <text class="zl" x="268" y="38">With TRANSFORM</text>
            <g class="gl2"><line x1="40" y1="70" x2="630" y2="70"/><line x1="40" y1="137" x2="630" y2="137"/><line x1="40" y1="203" x2="630" y2="203"/><line x1="40" y1="270" x2="630" y2="270"/></g>
            <text class="yl" x="40" y="62">Production target</text>
            <path class="area" d="M40 70 C100 68 150 66 190 68 C215 70 230 160 255 205 C285 222 310 200 340 160 C370 118 400 96 440 82 C500 68 560 66 630 66 L630 270 L40 270 Z"/>
            <path class="line" pathLength="100" d="M40 70 C100 68 150 66 190 68 C215 70 230 160 255 205 C285 222 310 200 340 160 C370 118 400 96 440 82 C500 68 560 66 630 66"/>
            <g class="mk" data-p="0" transform="translate(255 205)"><circle r="13"/><text y="4.5">1</text></g>
            <g class="mk" data-p="1" transform="translate(340 160)"><circle r="13"/><text y="4.5">2</text></g>
            <g class="mk" data-p="2" transform="translate(440 82)"><circle r="13"/><text y="4.5">3</text></g>
            <g class="xl"><text x="40" y="292">Testing</text><text x="190" y="292" text-anchor="middle">Launch</text><text x="300" y="292" text-anchor="middle">Week 1</text><text x="370" y="292" text-anchor="middle">Week 2</text><text x="440" y="292" text-anchor="middle">Week 3</text><text x="630" y="292" text-anchor="end">Today</text></g>
          </svg>
        </figure>
        <div class="cs__bar"><i></i></div>
      </div>''' % (
    steps([('Problem', 'Accuracy looked fine in testing, then dropped in production. Labels were inconsistent, with no human review to catch it.'),
           ('What we did', 'Rebuilt the labeling workflow and added validation checkpoints.'),
           ('Result', '<b class="big">3 weeks</b>to a clean training pipeline. Annotation accuracy stabilized.')]),
    caps(['Accuracy falls the moment real data arrives.', 'Validation checkpoints start catching bad labels.', 'Back on target within three weeks, and it stayed there.']))

case2 = '''<div class="cs__panel" data-c="1" data-phase="-1">
        %s
        <figure class="chart">
          <figcaption class="chart__h"><span class="chart__t">Where an analyst's week goes</span><span class="chart__cap">%s</span></figcaption>
          <div class="hb">
            <div class="hb__row r0"><span class="hb__l"><i class="mk2">1</i>Before</span>
              <div class="hb__bar"><i class="g" style="--w:45%%"><em>Data gathering, nearly half</em></i><i class="a" style="--w:55%%"><em>Deal work</em></i></div></div>
            <div class="hb__row r1"><span class="hb__l"><i class="mk2">2</i>Our research team</span>
              <div class="hb__bar"><i class="t" style="--w:45%%"><em>CRM, competitors, sector maps</em></i></div></div>
            <div class="hb__row r2"><span class="hb__l"><i class="mk2">3</i>After</span>
              <div class="hb__bar"><i class="g" style="--w:5%%"></i><i class="a" style="--w:95%%"><em>Deal work and judgement</em></i></div></div>
            <div class="hb__axis"><span>0%%</span><span>50%%</span><span>100%% of the week</span></div>
          </div>
        </figure>
        <div class="cs__bar"><i></i></div>
      </div>''' % (
    steps([('Problem', 'Analysts spent nearly half their time gathering data: CRM updates, competitor profiles, sector mapping.'),
           ('What we did', 'Built a dedicated research team inside their existing templates. Two weeks to transition.'),
           ('Result', '<b class="big">40%%</b>of analyst time recovered. The team has been running for two years.'.replace('%%', '%'))]),
    caps(['Nearly half the week goes to gathering, not deciding.', 'A dedicated team takes the gathering inside their templates.', '40% of analyst time is back on deal work.']))

i = s.index('<div class="cs__panel is-on" data-c="0"')
j = s.index('</section>', i)
k = s.rindex('</div>', i, j)        # closes .cs
k = s.rindex('</div>', i, k)        # closes .wrap? keep structure: find end of second panel instead
# safer: cut from first panel start to the closing of .cs (the line '    </div>\n  </div>\n</section>')
end = s.index('\n    </div>\n  </div>\n</section>', i)
s = s[:i] + case1 + '\n\n      ' + case2 + s[end:]
open(p, 'w').write(s)
print('ok')
