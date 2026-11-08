// Catalog of consoles for the picker.
// All SVGs are ORIGINAL simplified illustrations — no Xbox marks.
window.Mic64Catalog = [
  {
    id: 'xbox-og',
    name: 'ERA I',
    full: 'First Era Console',
    year: '2001',
    tint: '#9eff00',
    tagline: 'The original green blade. Where it all began.',
    highlights: ['Live blade menu', 'Original startup animation', 'Soundtrack ripping sim'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="og-case" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#1a1a1a"/><stop offset="1" stop-color="#050505"/>
          </linearGradient>
          <radialGradient id="og-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#d9ff8c"/><stop offset=".55" stop-color="#9eff00"/><stop offset="1" stop-color="#1b4400"/>
          </radialGradient>
        </defs>
        <rect x="10" y="30" rx="10" ry="10" width="200" height="90" fill="url(#og-case)" stroke="#333"/>
        <circle cx="60" cy="75" r="30" fill="url(#og-glow)" opacity=".9"/>
        <circle cx="60" cy="75" r="18" fill="#0a1a00" opacity=".55"/>
        <rect x="110" y="55" width="80" height="12" fill="#0d0d0d" rx="2"/>
        <rect x="110" y="75" width="60" height="6" fill="#111" rx="2"/>
        <circle cx="178" cy="100" r="5" fill="#9eff00"/>
      </svg>`,
  },
  {
    id: 'xbox-360',
    name: 'ERA II',
    full: 'HD Era Dashboard',
    year: '2005',
    tint: '#9bd1ff',
    tagline: 'NXE-style tabs, blade pivot, avatar vibes.',
    highlights: ['Blade pivot UI', 'Marketplace sim', 'Arcade library + ROM drop'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="x360-case" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f6f6f6"/><stop offset="1" stop-color="#cdcdcd"/>
          </linearGradient>
        </defs>
        <rect x="30" y="18" rx="14" ry="14" width="160" height="100" fill="url(#x360-case)" stroke="#aaa"/>
        <circle cx="90" cy="68" r="30" fill="#2a2a2a"/>
        <circle cx="90" cy="68" r="22" fill="#1a1a1a" stroke="#9bd1ff" stroke-width="2"/>
        <rect x="130" y="45" width="40" height="10" fill="#222" rx="2"/>
        <rect x="130" y="60" width="50" height="6" fill="#222" rx="2"/>
        <rect x="130" y="72" width="34" height="6" fill="#222" rx="2"/>
      </svg>`,
  },
  {
    id: 'xbox-360-s',
    name: 'ERA II SLIM',
    full: 'HD Era — Slim Edition',
    year: '2010',
    tint: '#9bd1ff',
    tagline: 'Thinner shell, same dashboard — with built-in Kinect-style motion UI.',
    highlights: ['Metro-style tiles', 'Motion-input sim', 'Quieter fan model'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="30" rx="8" ry="8" width="172" height="80" fill="#0a0a0a" stroke="#1b1b1b"/>
        <rect x="24" y="66" width="172" height="2" fill="#1a1a1a"/>
        <circle cx="70" cy="76" r="16" fill="#111" stroke="#2a2a2a"/>
        <circle cx="70" cy="76" r="4" fill="#9bd1ff"/>
        <rect x="100" y="50" width="80" height="6" fill="#141414"/>
        <rect x="100" y="60" width="62" height="4" fill="#141414"/>
      </svg>`,
  },
  {
    id: 'xbox-one',
    name: 'ERA III',
    full: 'All-in-One Era',
    year: '2013',
    tint: '#20c6ff',
    tagline: 'Wide tiles, snap view, TV layer that wasn\'t quite ready.',
    highlights: ['Pinned tiles', 'Snap sidebar', 'Live tile animation'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="30" rx="6" ry="6" width="192" height="90" fill="#0b0b0b" stroke="#1b1b1b"/>
        <rect x="14" y="30" width="192" height="26" fill="#0f0f0f"/>
        <rect x="26" y="40" width="40" height="8" fill="#20c6ff" opacity=".8"/>
        <circle cx="180" cy="80" r="6" fill="#20c6ff"/>
        <rect x="30" y="66" width="60" height="42" fill="#121212" stroke="#222"/>
        <rect x="100" y="66" width="60" height="42" fill="#121212" stroke="#222"/>
      </svg>`,
  },
  {
    id: 'xbox-one-s',
    name: 'ERA III SLIM',
    full: 'All-in-One — Slim Refresh',
    year: '2016',
    tint: '#ffffff',
    tagline: '4K video era. Vertical stand. Whiter casing.',
    highlights: ['HDR media app', 'Vertical layout mode', 'Mixer feed sim'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="24" rx="6" ry="6" width="172" height="100" fill="#fafafa" stroke="#dcdcdc"/>
        <rect x="24" y="80" width="172" height="2" fill="#dcdcdc"/>
        <circle cx="60" cy="100" r="8" fill="#fff" stroke="#bbb"/>
        <circle cx="60" cy="100" r="3" fill="#20c6ff"/>
        <rect x="80" y="94" width="100" height="6" fill="#d8d8d8"/>
        <rect x="80" y="104" width="80" height="4" fill="#dcdcdc"/>
      </svg>`,
  },
  {
    id: 'xbox-series-s',
    name: 'ERA IV COMPACT',
    full: 'Current Gen — Compact',
    year: '2020',
    tint: '#4de0a2',
    tagline: 'Disc-less, speedy, tiny white brick.',
    highlights: ['Quick Resume sim', 'Dynamic 1440p banner', 'Cloud shelf'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="60" y="20" rx="10" ry="10" width="100" height="100" fill="#f2f2f2" stroke="#dcdcdc"/>
        <circle cx="110" cy="50" r="22" fill="#111"/>
        <circle cx="110" cy="50" r="12" fill="#1c1c1c"/>
        <rect x="80" y="95" width="60" height="4" fill="#d6d6d6"/>
      </svg>`,
  },
  {
    id: 'xbox-series-x',
    name: 'ERA IV',
    full: 'Current Gen — Flagship',
    year: '2020',
    tint: '#9eff7a',
    tagline: 'The monolith. Max frame budget, full UI.',
    highlights: ['Quick Resume sim', 'Dynamic 4K banner', 'Ray-traced tile hover'],
    svg: `
      <svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="80" y="18" rx="8" ry="8" width="60" height="104" fill="#0a0a0a" stroke="#1a1a1a"/>
        <g opacity=".9">
          ${Array.from({length:36}).map((_,i)=>{
            const r = (i%6);
            const c = Math.floor(i/6);
            const x = 90 + r*7;
            const y = 30 + c*14;
            return `<circle cx="${x}" cy="${y}" r="1.4" fill="#111"/>`;
          }).join('')}
        </g>
        <circle cx="110" cy="110" r="6" fill="#9eff7a" opacity=".85"/>
      </svg>`,
  },
];
