# Arslan Ashraf | The Art of Becoming

Next.js 15 (App Router), React 19, TypeScript, SCSS. Dependencies: `next`, `react`, `react-dom`, `sass`, `gsap`, `@gsap/react`, `lenis`, `three` (+ TypeScript types). Fonts load through `next/font` (Space Grotesk, DM Serif Display, Manrope).

## Run
```
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```
Not yet done: `npm install`, type-check, production build and Lighthouse have not been run on this code. Run them first and fix anything they report.

## Structure
- `src/data/site.ts`: ALL content (text, skills, timeline, photos, links). Edit here.
- `src/app/page.tsx`: the eight chapters. `layout.tsx`: fonts, metadata, JSON-LD (Person, WebSite, ProfilePage).
- `src/app/api/contact/route.ts`: contact endpoint. `robots.ts`, `sitemap.ts`: crawler files.
- `src/components/`: `ContactForm` (client), `RevealObserver` (client; scroll reveals).
- `src/styles/globals.scss`: palette (SCSS variables + CSS custom properties), type, layout.
- `public/llms.txt`, `public/about.md`: AI-readable profile. Keep in sync with `site.ts`.
- `source-photos/`: untouched originals. `public/images/personal/`: optimised crops.

## Animation architecture
- `Motion.tsx` (GSAP + ScrollTrigger + Lenis, `useGSAP`): all scroll choreography (hero parallax, h2 mask reveals, image clip-path reveal + parallax, scrubbed timeline line and quote, staggers, magnetic buttons). Lenis is driven by the GSAP ticker. Everything is reverted on unmount and skipped under `prefers-reduced-motion`.
- `HeroScene.tsx` (Three.js + GLSL, lazy-imported): shader portrait with pointer ripple, RGB split, wipe reveal, camera parallax and ember particles. Pauses off-screen; falls back to the static image without WebGL.
- Scroll dissolve: `Motion.tsx` writes `S.progress` (`src/lib/scene-state.ts`); `HeroScene.tsx` turns the portrait into ~28k GPU particles and tilts the scene in 3D. Hero text and chapter titles tip away and vanish as they scroll off. Button clicks fire a 3D particle burst, a button flip and a portrait shockwave.
- CSS: hover states and the hero name entrance only.
- Not yet added: cinematic loader, Motion (Framer), Anime.js, further 3D scenes in other chapters.

## How to update
- **Personal info / skills / aspirations:** edit `site.ts` (`origin`, `skills`, `bring`, `vision`, `openTo`), then mirror in `llms.txt` and `about.md`.
- **New academic milestone:** add an object to `timeline` in `site.ts` (`done: true` fills the dot).
- **Photos:** replace files in `public/images/personal/` keeping the same names, or change `photos` in `site.ts` (update `w`/`h` and `alt`).
- **CV:** save as `public/documents/Arslan-Ashraf-CV.pdf` and rebuild. The CV buttons appear only when the file exists.
- **Email:** set `email` in `site.ts` to show it on the site.
- **Domain:** set `NEXT_PUBLIC_SITE_URL` (canonical, sitemap, Open Graph, JSON-LD).
- **Contact form:** create a Resend account, verify a sender, set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Until then the form shows an honest "not connected" message.
