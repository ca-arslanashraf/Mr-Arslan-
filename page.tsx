import Image from 'next/image';
import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import ContactForm from '@/components/ContactForm';
import HeroScene from '@/components/HeroScene';
import { site, photos as p, origin, timeline, studyTraits, skills, philosophy, interests, bring, vision, openTo, network } from '@/data/site';

const cvUrl = fs.existsSync(path.join(process.cwd(), 'public', site.cv)) ? site.cv : null;
const nav: [string, string][] = [['origin', 'Origin'], ['journey', 'Journey'], ['toolkit', 'Toolkit'], ['mindset', 'Mindset'], ['bring', 'What I bring'], ['vision', 'Vision'], ['connect', 'Connect']];

const Head = ({ n, label, children }: { n: string; label: string; children: ReactNode }) => (
  <header className="chapter-head" data-reveal>
    <p className="label"><span className="num">{n}</span>{label}</p>
    <h2>{children}</h2>
  </header>
);
const Photo = ({ k, sizes, priority }: { k: keyof typeof p; sizes: string; priority?: boolean }) => (
  <Image src={p[k].src} width={p[k].w} height={p[k].h} alt={p[k].alt} sizes={sizes} priority={priority} />
);

export default function Home() {
  return (
    <main id="top">
      <header className="top">
        <a className="brand" href="#top">{site.name}</a>
        <nav aria-label="Primary"><ul>{nav.map(([id, l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ul></nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="ghost" aria-hidden="true"><span>Journey.</span><span>Purpose.</span><span>Growth.</span></p>
        <div className="copy">
          <p className="status"><i aria-hidden="true" />Open to work, {site.location}</p>
          <h1 id="hero-title"><span>Arslan</span><span>Ashraf</span></h1>
          <p className="role">{site.role}</p>
          <p className="serif claim">{site.milestone}.</p>
          <p className="intro">A Chartered Accountancy student with a foundation in accounting and finance, practical digital skills and a steady appetite to learn, looking for opportunities to contribute and grow.</p>
          <div className="cta">
            <a className="btn solid" href="#origin">Explore my journey</a>
            <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
            {cvUrl && <a className="btn" href={cvUrl} download>Download CV</a>}
          </div>
        </div>
        <figure className="portrait"><Photo k="hero" sizes="(max-width:820px) 80vw, 40vw" priority /><HeroScene src={p.hero.src} /></figure>
      </section>

      <section id="origin" className="chapter">
        <Head n="02" label="Chapter">The Origin</Head>
        <div className="split">
          <figure className="media"><div className="frame"><Photo k="origin" sizes="(max-width:820px) 90vw, 40vw" /></div></figure>
          <div className="text" data-reveal>
            <p className="lead serif">{origin[0]}</p>
            {origin.slice(1).map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <section id="journey" className="chapter">
        <Head n="03" label="Chapter">The Journey</Head>
        <ol className="timeline" data-reveal>
          {timeline.map((t) => (
            <li key={t.title} className={t.done ? 'done' : ''}>
              <span className="badge">{t.badge}</span>
              <h3>{t.title}</h3>
              {t.place && <p className="label">{t.place}</p>}
              <p>{t.text}</p>
            </li>
          ))}
        </ol>
        <p className="label traits" data-reveal>Developing through study</p>
        <ul className="tags" data-reveal>{studyTraits.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section id="toolkit" className="chapter">
        <Head n="04" label="Chapter">The Toolkit</Head>
        <div className="cards" data-reveal>
          {skills.map((s) => (
            <details key={s.name} className="card">
              <summary>{s.name}</summary>
              <ul>{s.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          ))}
        </div>
        {/* Selected work: add real samples here once available. No samples have been supplied. */}
      </section>

      <section id="mindset" className="chapter">
        <Head n="05" label="Chapter">The Mindset</Head>
        <p className="quote serif" data-reveal>{philosophy[1]}</p>
        <div className="split two" data-reveal>
          <div className="text"><p>{philosophy[0]}</p><p>{philosophy[2]}</p></div>
          <div><p className="label">Areas of interest</p><ul className="tags">{interests.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </section>

      <section id="bring" className="chapter">
        <Head n="06" label="Chapter">What I Bring</Head>
        <ul className="rows" data-reveal>{bring.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ul>
      </section>

      <section id="vision" className="chapter">
        <Head n="07" label="Chapter">The Vision</Head>
        <div className="split flip">
          <figure className="media"><div className="frame"><Photo k="vision" sizes="(max-width:820px) 90vw, 35vw" /></div></figure>
          <div className="text" data-reveal>
            {vision.map((t, i) => <p key={t} className={i === 0 ? 'lead serif' : ''}>{t}</p>)}
            <p className="label">Open to</p>
            <ul className="cols">{openTo.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="connect" className="chapter connect">
        <Head n="08" label="Chapter">The next chapter could start with you.</Head>
        <div className="contact-grid">
          <div className="contact-info" data-reveal>
            <figure className="avatar"><Photo k="connect" sizes="240px" /></figure>
            <p className="status"><i aria-hidden="true" />Open to work</p>
            <p>I welcome connections with people who value learning and collaboration:</p>
            <ul className="cols one">{network.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="cta">
              <a className="btn solid" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a>
              {cvUrl && <a className="btn" href={cvUrl} download>Download CV</a>}
              {site.email && <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>}
            </div>
          </div>
          <div className="form" data-reveal><ContactForm /></div>
        </div>
      </section>

      <footer className="foot"><p>© {new Date().getFullYear()} {site.name}. {site.concept}: {site.statement.toLowerCase()}</p></footer>
    </main>
  );
}
