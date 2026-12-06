import { useEffect, useState } from 'react';
import { AGES } from '../lib/theme';

// Each project lives in public/projects/<slug>/ (logo + details.json: title, description, live, caseStudy).
const PROJECTS = [
  { slug: 'join-the-meeting', logo: 'logo.svg', adaptive: true },
  { slug: 'no-work', logo: 'logo.svg' },
  { slug: 'cloud-code', logo: 'logo.svg' },
  { slug: 'lexmind', logo: 'logo.png' }
];

type Details = { title: string; description: string; live: string; caseStudy: string };

export const ProjectsSection = () => {
  const [data, setData] = useState<Record<string, Details>>({});
  const [lightBg, setLightBg] = useState(false);

  useEffect(() => {
    PROJECTS.forEach(p =>
      fetch(`/projects/${p.slug}/details.json`).then(r => r.json()).then(d => setData(m => ({ ...m, [p.slug]: d }))).catch(() => {})
    );
    // the white JM mark flips to dark on light palettes (the red page keeps white)
    const on = (e: Event) => { const i = (e as CustomEvent).detail; setLightBg(AGES[i].p[4] !== '#FFFFFF' && i !== 1); };
    window.addEventListener('tg-theme', on);
    return () => window.removeEventListener('tg-theme', on);
  }, []);

  return (
    <div id="projects" className="stack-panel projects" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ padding: 'clamp(56px, 9vh, 96px) 6%', display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', zIndex: 5, justifyContent: 'center' }}>
        <div className="reveal active" style={{ marginBottom: 'clamp(16px, 3vh, 40px)', position: 'relative', zIndex: 5 }}>
          <h1 style={{ fontSize: 'var(--sec-title)', textTransform: 'uppercase', letterSpacing: '-0.04em', margin: 0, lineHeight: 0.9, color: 'var(--text-primary)', fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}>
            PROJECTS
          </h1>
        </div>
        <div className="proj-grid">
          {PROJECTS.map(p => {
            const d = data[p.slug];
            if (!d) return <div key={p.slug} className="proj-item" />;
            return (
              <div key={p.slug} className="proj-item">
                <img
                  className="proj-logo" data-flip={p.adaptive && lightBg} data-photo={p.logo.endsWith('.png')}
                  src={`/projects/${p.slug}/${p.logo}`} alt={`${d.title} logo`} draggable={false}
                />
                <h3 className="proj-title">{d.title}</h3>
                <p className="proj-desc">{d.description}</p>
                <div className="proj-links">
                  <a href={d.live || undefined} target="_blank" rel="noopener noreferrer">Live Link</a>
                  <a href={d.caseStudy || undefined} target="_blank" rel="noopener noreferrer" onClick={e => { if (!d.caseStudy) e.preventDefault(); }}>
                    Case Study
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
