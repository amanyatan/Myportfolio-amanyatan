import { useEffect, useRef, useState } from 'react';
import { AGES, applyTheme } from '../lib/theme';

// "See Aman's Life" navbar dropdown; `inline` renders the list flat (mobile menu).
export function LifeMenu({ inline = false, onPick }: { inline?: boolean; onPick?: () => void }) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(-1);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, []);

  // after picking an age, go back to the hero so its type-and-bloom intro is seen
  const pick = (i: number) => {
    applyTheme(i); setSel(i); setOpen(false);
    if (onPick) onPick(); else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const items = AGES.map((a, i) => (
    <button key={i} onClick={() => pick(i)} className="life-item" data-on={sel === i}>
      <span className="life-dot" style={{ background: a.p[0] }}><span style={{ background: a.p[1] }} /></span>
      <span><b>{i + 1}</b>{a.label}</span>
    </button>
  ));

  if (inline) return (
    <div ref={box} className="life-inline">
      <button className="life-inline-trigger" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        See Aman&apos;s Life <span className="life-caret" data-open={open}>▾</span>
      </button>
      {open && <div className="life-inline-list">{items}</div>}
    </div>
  );

  return (
    <div ref={box} className="life-menu" onPointerDown={e => e.stopPropagation()}>
      <button className="link-underline life-trigger" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        SEE AMAN'S LIFE <span className="life-caret" data-open={open}>▾</span>
      </button>
      {open && <div className="life-pop">{items}</div>}
    </div>
  );
}
