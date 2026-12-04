/* Haze + halftone shader for hero and CTA. Pauses offscreen. */
(function(){
  if(document.documentElement.classList.contains('figma'))return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FS=[
  'precision highp float;',
  'uniform vec2 R;uniform float T;uniform vec2 M;uniform float V;uniform float D;',
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}',
  'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}',
  'void main(){',
  ' vec2 uv=gl_FragCoord.xy/R; float asp=R.x/R.y; vec2 p=vec2(uv.x*asp,uv.y);',
  ' float t=T*.035;',
  ' vec2 q=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.7,t)+4.1));',
  ' float f=fbm(p*1.1+q*1.8+vec2(t*1.4,0.));',
  ' vec3 ink=vec3(.043,.039,.12), ind=vec3(.20,.18,.42), grn=vec3(.15,.43,.31), mint=vec3(.56,.89,.72);',
  ' float b=1.-uv.y;',                                  /* 1 at bottom */
  ' float glow=V<.5? smoothstep(.15,1.05,b+ (f-.5)*.55) : smoothstep(.0,.9,1.-abs(uv.y-.15)*1.3+(f-.5)*.5)*(.6+.4*(1.-abs(uv.x-.5)*1.4));',
  ' vec3 col=mix(ink,ind,smoothstep(.35,.95,f)*.55*(1.-glow*.5));',
  ' col=mix(col,grn,clamp(glow*(.55+f*.7),0.,1.)*.9);',
  ' col+=mint*pow(glow,3.)*.22*f;',
  ' vec2 mp=vec2(M.x*asp,M.y); float d=length(p-mp); col+=vec3(.25,.55,.45)*.16*exp(-d*d*5.);',
  /* halftone: corners + bottom band */
  ' float cell=7.*D/.55; vec2 g=gl_FragCoord.xy/cell; vec2 gc=floor(g)*cell/R; vec2 cf=fract(g)-.5;',
  ' float cx=abs(gc.x-.5)*2.;',
  ' float mask=V<.5? smoothstep(.55,1.,cx)*smoothstep(.35,.95,gc.y) + smoothstep(.75,1.,1.-gc.y)*.5 : smoothstep(.6,1.,cx)*.8;',
  ' float nz=fbm(gc*vec2(asp,1.)*3.+vec2(t*2.,0.));',
  ' float rad=clamp(mask*(nz*1.3-.15),0.,.42);',
  ' float dot=1.-smoothstep(rad-.08,rad,length(cf));',
  ' col+=mix(vec3(.6,.62,.8),mint,1.-gc.y)*dot*.11;',
  ' col+=(h(gl_FragCoord.xy+T)-.5)*.018;',
  ' gl_FragColor=vec4(col,1.);',
  '}'].join('\n');
  var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

  function init(cv){
    var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
    if(!gl)return;
    function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o;}
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
    var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    var al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    var uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T'),uM=gl.getUniformLocation(pr,'M'),uV=gl.getUniformLocation(pr,'V'),uD=gl.getUniformLocation(pr,'D');
    var dpr=(innerWidth<700?.45:.55),vis=false,raf=0,mx=.5,my=.35,tx=.5,ty=.35,last=0,t0=performance.now()-Math.random()*4e4;
    gl.uniform1f(uV,+cv.dataset.variant||0);
    function size(){var r=cv.getBoundingClientRect();cv.width=Math.max(1,r.width*dpr|0);cv.height=Math.max(1,r.height*dpr|0);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uD,dpr);}
    function draw(){
      mx+=(tx-mx)*.04;my+=(ty-my)*.04;
      gl.uniform1f(uT,(performance.now()-t0)/1000);gl.uniform2f(uM,mx,my);
      gl.drawArrays(gl.TRIANGLES,0,3);
      if(vis&&!reduce)raf=requestAnimationFrame(function(n){if(n-last<32){raf=requestAnimationFrame(arguments.callee);return;}last=n;draw();});
    }
    size();draw();
    addEventListener('resize',function(){size();if(!vis||reduce)draw();});
    cv.parentElement.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=1-(e.clientY-r.top)/r.height;});
    new IntersectionObserver(function(es){vis=es[0].isIntersecting;cancelAnimationFrame(raf);if(vis)draw();},{rootMargin:'100px'}).observe(cv);
  }
  document.querySelectorAll('canvas.gl').forEach(init);
})();
