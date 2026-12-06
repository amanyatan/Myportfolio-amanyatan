// Life-stage themes: [bg, flower, stem & leaf, flower line, type]. Type is always dark on light and white on dark.
export const AGES = [
  { label: 'At age of 9', p: ['#F3EEE4', '#FF3B1F', '#1C2B8F', '#FFD2C4', '#111111'] },
  { label: 'At age of 15', p: ['#FF1400', '#FFF1E0', '#0B0B0B', '#FF1400', '#000000'] },
  { label: 'At age of 18', p: ['#FAD4D8', '#C8102E', '#274690', '#FFE3E6', '#1A1A1A'] },
  { label: 'At age of 20', p: ['#000000', '#8C8C8C', '#4A4A4A', '#000000', '#FFFFFF'] }
];

const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',');

export function applyTheme(i: number) {
  const [bg, , , , text] = AGES[i].p, s = document.documentElement.style;
  s.setProperty('--bg-primary', bg);
  s.setProperty('--bg-secondary', `color-mix(in srgb, ${bg} 92%, ${text})`);
  s.setProperty('--text-primary', text);
  s.setProperty('--heading', i === 1 ? '#FFFFFF' : text); // red page: white headings
  s.setProperty('--on-red', i === 1 ? '1' : '0');
  s.setProperty('--text-secondary', `color-mix(in srgb, ${text} 62%, ${bg})`);
  s.setProperty('--fg-rgb', rgb(text));
  s.setProperty('--bg-rgb', rgb(bg));
  s.setProperty('--border', `rgba(${rgb(text)},0.14)`);
  s.setProperty('--accent-light', `rgba(${rgb(text)},0.9)`);
  s.setProperty('--accent-base', `rgba(${rgb(text)},0.7)`);
  window.dispatchEvent(new CustomEvent('tg-theme', { detail: i }));
}
