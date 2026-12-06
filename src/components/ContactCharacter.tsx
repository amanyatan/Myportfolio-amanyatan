import React, { useState, useEffect } from 'react';

// place: the laptop character sits on LinkedIn on phones and on GitHub (the corner icon) on laptop/desktop
export const ContactCharacter: React.FC<{ place: 'phone' | 'desktop' }> = ({ place }) => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [frames, setFrames] = useState<string[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    // Check if mobile on mount and window resize
    const checkMobile = () => { setIsMobile(window.innerWidth < 768); setPhone(window.innerWidth <= 600); };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Import all PNG frames from the assets folder
    const frameModules = import.meta.glob<{ default: string }>(
      '@/assets/Video Frame Extractor 2026-08-26 6_36_29 GMT+5_30/*.png',
      { eager: true }
    );

    // Sort by the SOURCE path (01.png, 02.png...). Sorting by the built URL breaks in production,
    // where Vite renames files with a hash (02-UwhtU2GL.png) and the frame order gets scrambled.
    const num = (path: string) => parseInt(path.match(/(\d+)\.png/)?.[1] || '0');
    const frameList = Object.entries(frameModules)
      .sort(([a], [b]) => num(a) - num(b))
      .map(([, module]) => module.default);

    setFrames(frameList);
  }, []);

  useEffect(() => {
    if (frames.length === 0) return;

    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev + 1) % frames.length);
    }, 100);

    return () => clearInterval(interval);
  }, [frames]);

  if (frames.length === 0 || (place === 'phone') !== phone) {
    return null;
  }

  // Sits on top of the icon it is placed in (the parent is position: relative). The frames are 16:9 inside a square box,
  // so ~27% of the box is transparent below the feet; shift by that so the feet land on the icon's top edge.
  const size = isMobile ? 140 : 200;
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        bottom: `calc(100% - 3px - ${(0.268 * size).toFixed(1)}px)`,
        width: `${size}px`,
        height: `${size}px`,
        zIndex: 15,
        pointerEvents: 'none',
      }}
    >
      <img
        src={frames[currentFrame]}
        alt="Character animation"
        style={{ width: '100%', height: '100%', objectFit: 'contain', imageRendering: 'pixelated' }}
      />
    </div>
  );
};
