// Stable emoji-based image placeholders for love test
// Replaces unreliable pollinations.ai URLs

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

const TYPE_COLORS: Record<string, [string, string]> = {
  ISTJ: ['#4A90D9', '#2C5F8A'], ISFJ: ['#7BC47F', '#3D8B40'],
  INFJ: ['#9B6EC6', '#6B3FA0'], INTJ: ['#5C6BC0', '#303F9F'],
  ISTP: ['#78909C', '#455A64'], ISFP: ['#F48FB1', '#E91E63'],
  INFP: ['#CE93D8', '#9C27B0'], INTP: ['#4DB6AC', '#00796B'],
  ESTP: ['#FF8A65', '#E64A19'], ESFP: ['#FFD54F', '#FFA000'],
  ENFP: ['#FFB74D', '#F57C00'], ENTP: ['#FF7043', '#D84315'],
  ESTJ: ['#90A4AE', '#546E7A'], ESFJ: ['#81C784', '#388E3C'],
  ENFJ: ['#FFB300', '#FF8F00'], ENTJ: ['#EF5350', '#C62828'],
};

const QUESTION_COLORS = [
  ['#FFB3BA', '#FF6B81'], ['#BFDFFF', '#6CB4EE'], ['#FFFFBA', '#FFD700'],
  ['#BAFFC9', '#50C878'], ['#FFD1DC', '#FF69B4'], ['#E8DAEF', '#9B59B6'],
  ['#D5F5E3', '#2ECC71'], ['#FAD7A0', '#F39C12'], ['#F5B7B1', '#E74C3C'],
  ['#AED6F1', '#3498DB'], ['#D2B4DE', '#8E44AD'], ['#A9DFBF', '#27AE60'],
];

function createSvgDataUrl(emoji: string, bgColor1: string, bgColor2: string, size = 200): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${bgColor1}"/>
        <stop offset="100%" style="stop-color:${bgColor2}"/>
      </linearGradient>
    </defs>
    <rect width="${size}" height="${size}" rx="20" fill="url(#bg)"/>
    <text x="50%" y="55%" text-anchor="middle" dominant-baseline="middle" font-size="${size * 0.4}">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function getQuestionFallbackImage(questionIndex: number): string {
  const emoji = QUESTION_EMOJIS[questionIndex] || '❓';
  const [c1, c2] = QUESTION_COLORS[questionIndex % QUESTION_COLORS.length];
  return createSvgDataUrl(emoji, c1, c2);
}

export function getTypeFallbackImage(typeCode: string): string {
  const emoji = TYPE_EMOJIS[typeCode] || '💕';
  const [c1, c2] = TYPE_COLORS[typeCode] || ['#FFB3BA', '#FF6B81'];
  return createSvgDataUrl(emoji, c1, c2, 300);
}
