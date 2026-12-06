import { useEffect, useRef, useState } from 'react';
import me1 from '../assets/about/me1.jpg';
import me2 from '../assets/about/me2.jpg';
import me3 from '../assets/about/me3.jpg';
import clip1 from '../assets/about/clip1.mp4';
import clip2 from '../assets/about/clip2.mp4';
import emoji from '../assets/about/emoji.png';

type Slide = { kind: 'img' | 'video' | 'teaser' | 'outro'; src?: string };
const SLIDES: Slide[] = [
  { kind: 'img', src: me1 }, { kind: 'img', src: me2 }, { kind: 'img', src: me3 },
  { kind: 'teaser' },
  { kind: 'video', src: clip1 }, { kind: 'video', src: clip2 }, { kind: 'outro' }
];

function Clip({ src, active }: { src: string; active: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  // only the visible clip plays (muted: browsers block autoplay with sound)
  useEffect(() => { const el = v.current; if (!el) return; if (active) el.play().catch(() => {}); else { el.pause(); el.currentTime = 0; } }, [active]);
  return <video ref={v} src={src} loop muted playsInline preload="metadata" />;
}

export function AboutSlider() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI(n => (n + d + SLIDES.length) % SLIDES.length);

  return (
    <div className="about-slider">
      <div className="about-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {SLIDES.map((s, k) => (
          <div className="about-slide" key={k} data-kind={s.kind}>
            {s.kind === 'img' && <img src={s.src} alt={`Aman Yatan ${k + 1}`} draggable={false} />}
            {s.kind === 'teaser' && <div className="about-teaser">Want More<br />Glimpses??</div>}
            {s.kind === 'outro' && <div className="about-teaser"><div>Bas Bhi<br />karo yaar<img className="about-emoji" src={emoji} alt="" draggable={false} /></div></div>}
            {s.kind === 'video' && <Clip src={s.src!} active={i === k} />}
          </div>
        ))}
      </div>
      <button className="about-arrow left" onClick={() => go(-1)} aria-label="Previous">‹</button>
      <button className="about-arrow right" onClick={() => go(1)} aria-label="Next">›</button>
      <div className="about-dots">
        {SLIDES.map((_, k) => <button key={k} data-on={k === i} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />)}
      </div>
    </div>
  );
}
