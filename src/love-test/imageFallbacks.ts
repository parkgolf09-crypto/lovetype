// Tarot-style SVG card images for love test
// Code-generated data URLs: instant load, unique per question/type, no external requests

const QUESTION_EMOJIS = [
  '🏠', // Q1: staying home vs going out
  '💬', // Q2: conversation style
  '🤗', // Q3: comforting partner
  '✈️', // Q4: trip planning
  '🎁', // Q5: anniversary gift
  '😤', // Q6: arguing
  '👋', // Q7: introducing partner
  '🗺️', // Q8: getting lost
  '❤️', // Q9: saying I love you
  '⏰', // Q10: keeping promises
  '📞', // Q11: hard times
  '💔', // Q12: after breakup
];

const TYPE_EMOJIS: Record<string, string> = {
  ISTJ: '📚', ISFJ: '🛡️', INFJ: '🔮', INTJ: '♟️',
  ISTP: '🐱', ISFP: '🎨', INFP: '📝', INTP: '💡',
  ESTP: '🏄', ESFP: '🎤', ENFP: '🦋', ENTP: '⚡',
  ESTJ: '👔', ESFJ: '🤝', ENFJ: '🌟', ENTJ: '👑',
};

// [bgTop, bgBottom, accent] — deep mystical tarot palettes
const TAROT_PALETTES: [string, string, string][] = [
  ['#2B1B4B', '#120A24', '#E8C872'], // violet night
  ['#1B2A4B', '#0A1224', '#8FB8FF'], // midnight blue
  ['#3B1B2E', '#180A14', '#FFB3C7'], // rose dusk
  ['#0F3B33', '#051512', '#7FE0B2'], // emerald veil
  ['#3B2A0F', '#181004', '#FFD98A'], // amber shrine
  ['#2E1052', '#120426', '#C9A0FF'], // witching hour
  ['#40160F', '#1C0705', '#FF9E7D'], // ember red
  ['#0F2E4A', '#04101E', '#7DD3FC'], // frozen lake
  ['#33200A', '#140C02', '#FBBF24'], // golden hour
  ['#1E1040', '#0B0518', '#A78BFA'], // nebula
  ['#401B33', '#1C0812', '#F0ABFC'], // orchid dream
  ['#0C3A2D', '#041510', '#34D399'], // forest spirit
  ['#2A1A3E', '#110A1C', '#93C5FD'], // silver moon
  ['#3D1220', '#1A060D', '#FDA4AF'], // crimson rose
  ['#123B4A', '#051720', '#67E8F9'], // tide pool
  ['#241A08', '#0E0902', '#FCD34D'], // desert sun
];

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

function createTarotCardDataUrl(
  emoji: string,
  palette: [string, string, string],
  numeral: string,
  caption: string,
  size = 400,
): string {
  const [bgTop, bgBottom, accent] = palette;
  const stars = Array.from({ length: 14 }, (_, i) => {
    const x = (i * 97 + 31) % size;
    const y = (i * 53 + 17) % size;
    const r = 0.8 + (i % 3) * 0.5;
    const o = 0.25 + (i % 4) * 0.15;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${accent}" opacity="${o}"/>`;
  }).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:${bgTop}"/>
      <stop offset="100%" style="stop-color:${bgBottom}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="55%">
      <stop offset="0%" style="stop-color:${accent}" stop-opacity="0.35"/>
      <stop offset="100%" style="stop-color:${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.06}" fill="url(#bg)"/>
  ${stars}
  <rect width="${size}" height="${size}" rx="${size * 0.06}" fill="url(#glow)"/>
  <rect x="${size * 0.07}" y="${size * 0.07}" width="${size * 0.86}" height="${size * 0.86}" rx="${size * 0.04}" fill="none" stroke="${accent}" stroke-width="2" opacity="0.8"/>
  <rect x="${size * 0.105}" y="${size * 0.105}" width="${size * 0.79}" height="${size * 0.79}" rx="${size * 0.03}" fill="none" stroke="${accent}" stroke-width="1" opacity="0.35"/>
  <text x="50%" y="17%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.075}" letter-spacing="4">✦</text>
  <text x="50%" y="13.5%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.11}" font-weight="bold" letter-spacing="3">${numeral}</text>
  <text x="50%" y="60%" text-anchor="middle" dominant-baseline="middle" font-size="${size * 0.34}">${emoji}</text>
  <text x="50%" y="82%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.055}" letter-spacing="5" opacity="0.9">${caption}</text>
  <text x="50%" y="90%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.045}" letter-spacing="3" opacity="0.6">✦ ✦ ✦</text>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function getQuestionFallbackImage(questionIndex: number): string {
  const emoji = QUESTION_EMOJIS[questionIndex] || '❓';
  const palette = TAROT_PALETTES[questionIndex % TAROT_PALETTES.length];
  const numeral = ROMAN[questionIndex] || `${questionIndex + 1}`;
  return createTarotCardDataUrl(emoji, palette, numeral, 'LOVE TYPE', 400);
}

export function getTypeFallbackImage(typeCode: string): string {
  const codes = Object.keys(TYPE_EMOJIS);
  const idx = Math.max(0, codes.indexOf(typeCode));
  const emoji = TYPE_EMOJIS[typeCode] || '💕';
  const palette = TAROT_PALETTES[idx % TAROT_PALETTES.length];
  return createTarotCardDataUrl(emoji, palette, typeCode, 'LOVE TYPE', 600);
}
