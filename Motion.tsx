'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { S } from '@/lib/scene-state';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const all = <T extends HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
const at = (trigger: Element | string, start = 'top 85%') => ({ trigger, start, toggleActions: 'play none none none' as const });

const burst = (x: number, y: number) => {
  const root = document.createElement('div');
  root.className = 'burst'; root.style.left = `${x}px`; root.style.top = `${y}px`;
  document.body.appendChild(root);
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('i'); root.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120;
    gsap.fromTo(s, { x: 0, y: 0, z: 0, scale: 1, opacity: 1 }, { x: Math.cos(a) * d, y: Math.sin(a) * d, z: (Math.random() - 0.5) * 320, scale: 0.1, opacity: 0, duration: 0.8 + Math.random() * 0.5, ease: 'power3.out' });
  }
  gsap.delayedCall(1.5, () => root.remove());
};

// Owns ALL scroll choreography: Lenis smooth scroll driven by the GSAP ticker, ScrollTrigger scenes.
// WebGL lives in HeroScene (its own loop); CSS owns only hover/hero-entrance. No property is animated by two engines.
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const off: (() => void)[] = [];
      const lenis = new Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      const click = (e: MouseEvent) => {
        const b = (e.target as Element).closest<HTMLElement>('.btn');
        if (b) { // 3D click: particle burst, button flips forward, hero portrait gets a shockwave
          const r = b.getBoundingClientRect();
          burst(e.detail ? e.clientX : r.left + r.width / 2, e.detail ? e.clientY : r.top + r.height / 2);
          gsap.fromTo(b, { rotationX: -65, transformPerspective: 500, transformOrigin: '50% 100%' }, { rotationX: 0, duration: 0.9, ease: 'elastic.out(1,0.5)' });
          gsap.fromTo(S, { pulse: 1 }, { pulse: 0, duration: 1.4, ease: 'power2.out' });
        }
        const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        const t = a && document.querySelector<HTMLElement>(a.getAttribute('href') ?? '');
        if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -72 }); }
      };
      document.addEventListener('click', click);

      // Scrolling down: the portrait dissolves into particles (HeroScene reads S.progress) and the hero text tips away in 3D and vanishes.
      gsap.to(S, { progress: 1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 15%', scrub: 0.6 } });
      gsap.to('.hero .copy > *', { autoAlpha: 0, y: -70, rotationX: -40, transformPerspective: 700, transformOrigin: '50% 100%', stagger: 0.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 45%', scrub: true } });
      gsap.to('.hero .ghost span', { xPercent: (i: number) => -25 * (i + 1), autoAlpha: 0, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 40%', scrub: true } });
      // Every chapter title tips away and fades as it scrolls off the top
      all('.chapter-head').forEach((h) => gsap.to(h, { autoAlpha: 0, y: -80, rotationX: -30, transformPerspective: 800, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: { trigger: h, start: 'top 22%', end: 'bottom top', scrub: true } }));

      all('.chapter-head h2').forEach((h) =>
        gsap.fromTo(h, { clipPath: 'inset(0 0 100% 0)', y: 60 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.1, ease: 'power4.out', clearProps: 'clipPath', scrollTrigger: at(h) }));

      all('.media').forEach((m) => {
        gsap.fromTo(m.querySelector('.frame'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: at(m, 'top 80%') });
        gsap.fromTo(m, { rotationY: -14, transformPerspective: 1000 }, { rotationY: 14, ease: 'none', scrollTrigger: { trigger: m, scrub: true } });
        gsap.fromTo(m.querySelector('img'), { yPercent: -8, scale: 1.2 }, { yPercent: 8, scale: 1.2, ease: 'none', scrollTrigger: { trigger: m, scrub: true } });
      });

      const tl = document.querySelector('.timeline');
      if (tl) {
        gsap.fromTo(tl, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 70%', end: 'bottom 70%', scrub: true } });
        all('.timeline li').forEach((li) => gsap.from(li, { opacity: 0.2, x: -30, duration: 0.8, scrollTrigger: at(li, 'top 80%') }));
      }
      gsap.fromTo('.quote', { '--q': 0 }, { '--q': 1, ease: 'none', scrollTrigger: { trigger: '.quote', start: 'top 80%', end: 'bottom 45%', scrub: true } });

      all('.cards,.rows,.tags,.cols').forEach((c) => gsap.from(c.children, { y: 40, opacity: 0, rotationX: -35, transformPerspective: 800, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.07, ease: 'power3.out', scrollTrigger: at(c) }));
      all('.text,.contact-info,.form,.traits').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: at(el) }));

      if (matchMedia('(hover:hover)').matches)
        all('.btn').forEach((b) => {
          const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
          const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.3); };
          const lv = () => { x(0); y(0); };
          b.addEventListener('pointermove', mv); b.addEventListener('pointerleave', lv);
          off.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
        });

      return () => { off.forEach((f) => f()); document.removeEventListener('click', click); gsap.ticker.remove(tick); lenis.destroy(); };
    });
    return () => mm.revert();
  }, []);
  return null;
}
