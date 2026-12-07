import { useEffect, useRef, useState } from 'react';

export type ScrollStyle = 'mix' | 'horizontal' | 'split' | 'classic';

const OPTIONS: { id: ScrollStyle; label: string }[] = [
  { id: 'mix', label: 'Default' },
  { id: 'horizontal', label: 'Horizontal' },
  { id: 'split', label: 'Split from middle' },
  { id: 'classic', label: 'Classic overlap' }
];

// "Choose your scroll": lives in the navbar, so desktop and laptop only (the desktop links are hidden on phones).
export function ScrollMenu({ value, onChange }: { value: ScrollStyle; onChange: (s: ScrollStyle) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, []);

  return (
    <div ref={box} className="scroll-menu life-menu">
      <button className="link-underline life-trigger" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        CHOOSE YOUR SCROLL <span className="life-caret" data-open={open}>▾</span>
      </button>
      {open && (
        <div className="life-pop">
          {OPTIONS.map((o, i) => (
            <button key={o.id} className="life-item" data-on={value === o.id} onClick={() => { onChange(o.id); setOpen(false); }}>
              <span className="life-dot" style={{ background: 'transparent' }}>{value === o.id && <span style={{ background: '#fff' }} />}</span>
              <span><b>{i + 1}</b>{o.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
