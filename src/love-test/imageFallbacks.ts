// Tarot card images for love test — real card names and meanings
// Code-generated SVG data URLs: instant load, unique per question/type, no external requests

import { QUESTION_TAROT, TYPE_TAROT, GENERIC_TAROT, TarotCard } from './tarot';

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

function createTarotCardDataUrl(card: TarotCard, palette: [string, string, string], indexLabel: string, lang: 'ko' | 'en', size = 400): string {
  const [bgTop, bgBottom, accent] = palette;
  const meaning = lang === 'ko' ? card.meaning.ko : card.meaning.en;
  const stars = Array.from({ length: 14 }, (_, i) => {
    const x = (i * 97 + 31) % size;
    const y = (i * 53 + 17) % size;
    const r = 0.8 + (i % 3) * 0.5;
    const o = 0.25 + (i % 4) * 0.15;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${accent}" opacity="${o}"/>`;
  }).join('');

  // wrap card name into up to 2 lines
  const words = card.name.split(' ');
  let line1 = '', line2 = '';
  for (const w of words) {
    if (!line2 && (line1 + ' ' + w).trim().length <= 14) line1 = (line1 + ' ' + w).trim();
    else line2 = (line2 + ' ' + w).trim();
  }
  const nameSize = size * 0.085;
  const nameY = line2 ? size * 0.47 : size * 0.5;
  const meaningSize = Math.min(size * 0.042, (size * 0.78) / Math.max(meaning.length, 1) * 1.6);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:${bgTop}"/>
      <stop offset="100%" style="stop-color:${bgBottom}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="45%" r="55%">
      <stop offset="0%" style="stop-color:${accent}" stop-opacity="0.35"/>
      <stop offset="100%" style="stop-color:${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.06}" fill="url(#bg)"/>
  ${stars}
  <rect width="${size}" height="${size}" rx="${size * 0.06}" fill="url(#glow)"/>
  <rect x="${size * 0.07}" y="${size * 0.07}" width="${size * 0.86}" height="${size * 0.86}" rx="${size * 0.04}" fill="none" stroke="${accent}" stroke-width="2" opacity="0.8"/>
  <rect x="${size * 0.105}" y="${size * 0.105}" width="${size * 0.79}" height="${size * 0.79}" rx="${size * 0.03}" fill="none" stroke="${accent}" stroke-width="1" opacity="0.35"/>
  <text x="50%" y="14%" text-anchor="middle" fill="${accent}" font-family="Georgia, 'Times New Roman', serif" font-size="${size * 0.075}" letter-spacing="4">✦</text>
  <text x="50%" y="10.5%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.055}" letter-spacing="2" opacity="0.85">${indexLabel}</text>
  <text x="50%" y="${nameY * 100 / size}%" text-anchor="middle" fill="#F5E9D0" font-family="Georgia, 'Times New Roman', serif" font-size="${nameSize}" font-weight="bold" letter-spacing="1.5">${line1}</text>
  ${line2 ? `<text x="50%" y="${(nameY + nameSize * 1.15) * 100 / size}%" text-anchor="middle" fill="#F5E9D0" font-family="Georgia, serif" font-size="${nameSize}" font-weight="bold" letter-spacing="1.5">${line2}</text>` : ''}
  <text x="50%" y="78%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.038}" letter-spacing="2" opacity="0.9">${card.keywords}</text>
  <text x="50%" y="86%" text-anchor="middle" fill="#E8DCC8" font-family="sans-serif" font-size="${meaningSize}" opacity="0.85">${meaning}</text>
  <text x="50%" y="93%" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="${size * 0.04}" letter-spacing="3" opacity="0.6">✦ ✦ ✦</text>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function getQuestionFallbackImage(questionIndex: number, lang: 'ko' | 'en' | string = 'ko'): string {
  const card = QUESTION_TAROT[questionIndex] || GENERIC_TAROT;
  const palette = TAROT_PALETTES[questionIndex % TAROT_PALETTES.length];
  return createTarotCardDataUrl(card, palette, `No.${questionIndex + 1}`, lang === 'ko' ? 'ko' : 'en', 400);
}

export function getTypeFallbackImage(typeCode: string, lang: 'ko' | 'en' | string = 'ko'): string {
  const card = TYPE_TAROT[typeCode] || GENERIC_TAROT;
  const codes = Object.keys(TYPE_TAROT);
  const idx = Math.max(0, codes.indexOf(typeCode));
  const palette = TAROT_PALETTES[idx % TAROT_PALETTES.length];
  return createTarotCardDataUrl(card, palette, typeCode, lang === 'ko' ? 'ko' : 'en', 600);
}
