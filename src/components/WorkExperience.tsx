import { useEffect, useState } from 'react';
import { AGES } from '../lib/theme';
import criyxLight from '../assets/logos/criyx-light.webp';
import criyxDark from '../assets/logos/criyx-dark.webp';
import codeArena from '../assets/logos/7codearena.webp';
import oidx from '../assets/logos/oidx.png';
import codeWebX from '../assets/logos/codewebx.png';
import jyesta from '../assets/logos/jyesta.png';
import yugaYatra from '../assets/logos/yugayatra.png';

// Slugs follow linkedin.com/company/<slug>; only criyx is confirmed, check the rest.
const li = (slug: string) => `https://www.linkedin.com/company/${slug}/`;

const JOBS = [
  { name: 'Criyx', role: 'AI Automation Engineer', adaptive: true, linkedin: li('criyx') },
  { name: '7CodeArena', role: 'Software Developer', logo: codeArena, linkedin: li('7codearena') },
  { name: 'OhhIdeaX', role: 'Web Designer & Software Developer', logo: oidx, linkedin: li('ohhideax') },
  { name: 'CodeWebX Technologies', role: 'Software Developer', logo: codeWebX, linkedin: li('codewebx') },
  { name: 'Jyesta Corporate Entity', role: 'Software Engineer Intern', logo: jyesta, linkedin: li('jyesta-corporate-entity') },
  { name: 'Yuga Yatra', role: 'Web Designer Intern', logo: yugaYatra, linkedin: li('yuga-yatra') }
];

export function WorkExperience() {
  // Criyx has a light and a dark logo: dark logo on light palettes, light logo on dark ones
  const [lightBg, setLightBg] = useState(false);
  useEffect(() => {
    const on = (e: Event) => setLightBg(AGES[(e as CustomEvent).detail].p[4] !== '#FFFFFF' && (e as CustomEvent).detail !== 1);
    window.addEventListener('tg-theme', on);
    return () => window.removeEventListener('tg-theme', on);
  }, []);

  return (
    <div id="work" className="stack-panel services" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ paddingTop: 'clamp(48px, 7vw, 88px)', paddingBottom: 'clamp(32px, 5vw, 64px)' }}>
        <div className="reveal">
          <h2 style={{
            fontSize: 'var(--sec-title)', textTransform: 'uppercase', letterSpacing: '-0.04em', margin: '0 0 clamp(14px, 3vh, 32px) 0',
            lineHeight: 0.9, color: 'var(--text-primary)', fontFamily: "'Montserrat', sans-serif", fontWeight: 900
          }}>Work Experience</h2>
        </div>
        <div className="work-grid">
          {JOBS.map((j, i) => (
            <div key={j.name} className={`work-card reveal stagger-${(i % 3) + 1}`}>
              <div className="work-logo">
                <img src={j.adaptive ? (lightBg ? criyxDark : criyxLight) : j.logo} alt={`${j.name} logo`} data-square={!j.adaptive} />
              </div>
              <div className="work-name">{j.name}</div>
              <div className="work-role">{j.role}</div>
              <a href={j.linkedin} target="_blank" rel="noopener noreferrer" className="work-link" aria-label={`${j.name} on LinkedIn`}>
                <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" /></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
