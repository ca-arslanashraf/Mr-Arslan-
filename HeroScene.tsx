'use client';
import { useEffect, useRef } from 'react';
import { S } from '@/lib/scene-state';

// Portrait as a GLSL plane (pointer ripple, RGB split). On scroll, S.progress (0..1) dissolves it into ~28k particles that
// swirl up and toward the camera while the whole group tilts in 3D. three.js loads lazily; without WebGL the <Image> stays.
const planeV = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const planeF = `precision mediump float;varying vec2 vUv;uniform sampler2D uTex;uniform vec2 uMouse;uniform float uTime,uVel,uReveal,uProg;
void main(){
  vec2 uv=vUv,dir=normalize(uv-uMouse+1e-4);float d=distance(uv,uMouse);
  uv+=dir*sin(d*40.-uTime*2.6)*exp(-d*6.)*(.004+uVel*.03);
  uv.x+=sin(uv.y*7.+uTime*.7)*.0025;
  float s=.002+uVel*.012;
  vec4 c=vec4(texture2D(uTex,uv+dir*s).r,texture2D(uTex,uv).g,texture2D(uTex,uv-dir*s).b,1.);
  float wipe=clamp((uReveal*1.4-(vUv.y*.7+vUv.x*.3))*4.,0.,1.);
  c.a=wipe*smoothstep(0.,.35,vUv.x)*(1.-smoothstep(0.,.04,uProg));
  gl_FragColor=c;}`;
const dustV = `attribute vec3 aRand;uniform sampler2D uTex;uniform float uProg,uTime,uSize;varying vec3 vCol;varying float vA,vK;
void main(){
  vec2 uv=position.xy+.5;
  vCol=texture2D(uTex,uv).rgb;
  float k=clamp((uProg-aRand.x*.35)/.65,0.,1.);k=k*k*(3.-2.*k);vK=k;
  vec3 dir=vec3((aRand.y-.5)*1.8+.35,(aRand.z-.35)*1.6,(aRand.x+aRand.y)*.9);
  float a=k*3.+aRand.z*6.28;
  vec3 p=position+dir*k*.9+vec3(sin(a),cos(a),0.)*.05*k;
  p.y+=sin(uTime+aRand.x*20.)*.004*k;
  vA=smoothstep(0.,.04,uProg)*(1.-smoothstep(.6,1.,k))*smoothstep(0.,.35,uv.x);
  gl_PointSize=uSize*(1.-.6*k)*(.7+aRand.x*.6);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const dustF = `precision mediump float;varying vec3 vCol;varying float vA,vK;
void main(){float m=smoothstep(.5,.3,length(gl_PointCoord-.5));gl_FragColor=vec4(mix(vCol,vec3(.85,.42,.22),vK*.8),vA*m);}`;

export default function HeroScene({ src }: { src: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current, par = el?.parentElement;
    if (!el || !par || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let stop = () => {};
    (async () => {
      const THREE = await import('three');
      if (dead) return;
      const make = () => { try { return new THREE.WebGLRenderer({ alpha: true, powerPreference: 'low-power' }); } catch { return null; } };
      const renderer = make();
      if (!renderer) return; // WebGL fallback: static image stays
      const cv = renderer.domElement;
      cv.style.cssText = 'width:100%;height:100%;display:block';
      el.appendChild(cv);
      const pr = Math.min(devicePixelRatio, 1.5);
      renderer.setPixelRatio(pr);

      const scene = new THREE.Scene();
      const FOV = 40;
      const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);
      const mouse = new THREE.Vector2(0.5, 0.5), target = new THREE.Vector2(0.5, 0.5);
      const u = {
        uTex: { value: new THREE.Texture() }, uMouse: { value: mouse }, uTime: { value: 0 }, uVel: { value: 0 },
        uReveal: { value: 0 }, uProg: { value: 0 }, uSize: { value: 3.4 * pr },
      };
      const group = new THREE.Group();
      scene.add(group);

      const planeGeo = new THREE.PlaneGeometry(1, 1);
      const planeMat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: planeV, fragmentShader: planeF, transparent: true });
      group.add(new THREE.Mesh(planeGeo, planeMat));

      const cols = innerWidth < 820 ? 100 : 150, rows = Math.round(cols * 1.25);
      const pp = new Float32Array(cols * rows * 3), rr = new Float32Array(cols * rows * 3);
      for (let j = 0, i = 0; j < rows; j++) for (let c = 0; c < cols; c++, i++) {
        pp[i * 3] = c / (cols - 1) - 0.5; pp[i * 3 + 1] = j / (rows - 1) - 0.5;
        rr[i * 3] = Math.random(); rr[i * 3 + 1] = Math.random(); rr[i * 3 + 2] = Math.random();
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
      dustGeo.setAttribute('aRand', new THREE.BufferAttribute(rr, 3));
      const dustMat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: dustV, fragmentShader: dustF, transparent: true, depthWrite: false });
      const dust = new THREE.Points(dustGeo, dustMat);
      dust.frustumCulled = false;
      group.add(dust);

      const N = 140, ep = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { ep[i * 3] = (Math.random() - 0.5) * 1.6; ep[i * 3 + 1] = (Math.random() - 0.5) * 1.4; ep[i * 3 + 2] = Math.random() * 0.5 - 0.1; }
      const emberGeo = new THREE.BufferGeometry();
      emberGeo.setAttribute('position', new THREE.BufferAttribute(ep, 3));
      const emberMat = new THREE.PointsMaterial({ color: 0xd96b38, size: 2.4 * pr, sizeAttenuation: false, transparent: true, opacity: 0.7, depthWrite: false });
      scene.add(new THREE.Points(emberGeo, emberMat));

      // Canvas is larger than the figure so particles can fly outside the photo; the group is sized to match the figure exactly.
      const resize = () => {
        const W = el.clientWidth, H = el.clientHeight, fw = par.clientWidth, fh = par.clientHeight;
        if (!W || !H || !fw || !fh) return;
        renderer.setSize(W, H, false);
        cam.aspect = W / H;
        cam.position.z = (H / fh / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
        cam.updateProjectionMatrix();
        group.scale.set((fw / fh) * 1.08, 1.08, 1);
      };
      const ro = new ResizeObserver(resize); ro.observe(el); ro.observe(par); resize();

      let used = false, vel = 0, reveal = 0, sp = 0;
      const move = (e: PointerEvent) => { used = true; const r = par.getBoundingClientRect(); target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height); };
      addEventListener('pointermove', move, { passive: true });

      const loop = (ms: number) => {
        const t = ms / 1000, px = mouse.x, py = mouse.y;
        if (!used) target.set(0.5 + Math.sin(t * 0.6) * 0.18, 0.5 + Math.cos(t * 0.45) * 0.18);
        mouse.lerp(target, 0.08);
        vel += (Math.min(Math.hypot(mouse.x - px, mouse.y - py) * 60, 1) - vel) * 0.12;
        vel = Math.max(vel, S.pulse); // button clicks send a shockwave
        reveal = Math.min(reveal + 0.012, 1);
        sp += (S.progress - sp) * 0.12;
        u.uTime.value = t; u.uVel.value = vel; u.uReveal.value = reveal; u.uProg.value = sp;
        group.rotation.set(sp * 0.25, -sp * 0.55, 0); group.position.y = sp * 0.12;
        cam.position.x = (mouse.x - 0.5) * 0.08; cam.position.y = (mouse.y - 0.5) * 0.06 + sp * 0.05; cam.lookAt(0, 0, 0);
        for (let i = 0; i < N; i++) { const k = i * 3 + 1; ep[k] += 0.0005 + (i % 7) * 0.0001; if (ep[k] > 0.7) ep[k] = -0.7; }
        emberGeo.attributes.position.needsUpdate = true;
        renderer.render(scene, cam);
      };
      const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? loop : null)); // pause off-screen
      const img = par.querySelector('img');

      stop = () => {
        io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move);
        renderer.setAnimationLoop(null);
        planeGeo.dispose(); planeMat.dispose(); dustGeo.dispose(); dustMat.dispose(); emberGeo.dispose(); emberMat.dispose(); u.uTex.value.dispose();
        renderer.dispose(); cv.remove();
        if (img) img.style.visibility = '';
      };
      new THREE.TextureLoader().load(src, (tex) => {
        if (dead) { tex.dispose(); return; }
        u.uTex.value = tex;
        if (img) img.style.visibility = 'hidden';
        io.observe(el);
      });
    })();
    return () => { dead = true; stop(); };
  }, [src]);
  return <div className="gl" ref={host} aria-hidden="true" />;
}
