import w1 from '../assets/wins/win1.jpg';
import w2 from '../assets/wins/win2.jpg';
import w3 from '../assets/wins/win3.jpg';
import w4 from '../assets/wins/win4.jpg';
import w5 from '../assets/wins/win5.jpg';

// Project link per win; an empty `project` keeps the arrow inert.
const ORD: Record<string, string> = { 'First Position': '1st', 'Second Position': '2nd', 'Third Position': '3rd' };
const WINS = [
  { img: w1, place: 'Third Position', name: 'Bhabha University, Bhopal', project: 'https://lexmind-psi.vercel.app/' },
  { img: w2, place: 'First Position', name: 'RICR, Bhopal', project: 'https://noworkforhumans-hackwave.vercel.app/' },
  { img: w3, place: 'First Position', name: 'Hack Days', project: 'https://github.com/amanyatan/VEXITE-HACK-INNOVATE-yappers' },
  { img: w4, place: 'First Position', name: 'Hacktoberfest', project: 'https://hacktobererfest-bhopal-join-the-mee.vercel.app/' },
  { img: w5, place: 'Second Position', name: 'LNCT University, Bhopal', project: 'https://cloud-hqdu.vercel.app/' }
];

export function Wins() {
  return (
    <div id="wins" className="stack-panel wins" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container" style={{ paddingTop: 'clamp(48px, 7vw, 88px)', paddingBottom: 'clamp(32px, 5vw, 64px)' }}>
        <div className="reveal">
          <h2 style={{
            fontSize: 'var(--sec-title)', textTransform: 'uppercase', letterSpacing: '-0.04em', margin: '0 0 clamp(14px, 3vh, 32px) 0',
            lineHeight: 0.9, color: 'var(--text-primary)', fontFamily: "'Montserrat', sans-serif", fontWeight: 900
          }}>Wins &amp; Achievements</h2>
        </div>
        <div className="wins-grid">
          {WINS.map((w, i) => (
            <div key={i} className={`win-card reveal stagger-${(i % 3) + 1}`}>
              <div className="win-photo">
                <img className="bg" src={w.img} alt="" aria-hidden="true" />
                <img className="fg" data-cover={i === 0} src={w.img} alt={`${w.place} - ${w.name}`} loading="lazy" />
              </div>
              <div className="win-body">
                <div className="win-eyebrow">Hackathon Wins</div>
                <div className="win-name"><span className="win-place">#{ORD[w.place]}</span> · {w.name}</div>
                <a className="win-project" href={w.project || undefined} target="_blank" rel="noopener noreferrer" onClick={e => { if (!w.project) e.preventDefault(); }}>
                  Project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
