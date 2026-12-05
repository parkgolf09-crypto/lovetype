// Tarot card assignments for questions and result types
// Card names follow the Rider-Waite tradition used by trustedtarot.com

export interface TarotCard {
  name: string;
  keywords: string;
  meaning: { ko: string; en: string };
}

export const QUESTION_TAROT: TarotCard[] = [
  { name: 'The Lovers', keywords: 'love · union · choices', meaning: { ko: '마음이 선택하는 순간, 연애의 본모습이 드러납니다', en: 'The moment your heart chooses reveals your love style' } },
  { name: 'The Moon', keywords: 'dreams · intuition · feelings', meaning: { ko: '말보다 마음으로 통하는 대화의 방식입니다', en: 'How you truly connect beneath the words' } },
  { name: 'The Star', keywords: 'hope · healing · comfort', meaning: { ko: '상처를 보듬고 다시 일으켜 세우는 위로의 방식입니다', en: 'How you heal and lift someone back up' } },
  { name: 'The Chariot', keywords: 'willpower · journey · direction', meaning: { ko: '함께하는 여정을 이끄는 추진력과 계획의 방식입니다', en: 'The drive and planning you bring to the journey' } },
  { name: 'The Empress', keywords: 'nurture · abundance · thoughtfulness', meaning: { ko: '마음을 담아 건네는 선물에 담긴 당신의 마음입니다', en: 'What your gift says about your heart' } },
  { name: 'Five of Swords', keywords: 'conflict · tension · resolution', meaning: { ko: '다툼 속에서 드러나는 감정의 패턴입니다', en: 'Your emotional pattern inside conflict' } },
  { name: 'Three of Cups', keywords: 'friendship · celebration · sharing', meaning: { ko: '사람들과 어울리며 나누는 즐거움의 방식입니다', en: 'How you share joy with people' } },
  { name: 'Wheel of Fortune', keywords: 'change · cycles · chance', meaning: { ko: '예측 불가한 순간을 대하는 당신의 태도입니다', en: 'How you face the unexpected' } },
  { name: 'Ace of Cups', keywords: 'new love · emotion · overflow', meaning: { ko: '새로운 사랑의 감정이 시작되는 순간의 의미입니다', en: 'The meaning behind new feelings of love' } },
  { name: 'Justice', keywords: 'fairness · duty · balance', meaning: { ko: '약속과 책임, 균형에 대한 당신의 태도입니다', en: 'Your attitude toward promises and fairness' } },
  { name: 'The Hermit', keywords: 'solitude · introspection · wisdom', meaning: { ko: '혼자만의 시간에 찾는 진짜 나의 모습입니다', en: 'The real you found in solitude' } },
  { name: 'The Hanged Man', keywords: 'pause · new view · surrender', meaning: { ko: '이별 후 새로운 시각을 얻어가는 과정입니다', en: 'Gaining a new view after loss' } },
];

export const TYPE_TAROT: Record<string, TarotCard> = {
  ISTJ: { name: 'The Emperor', keywords: 'order · duty · tradition', meaning: { ko: '질서와 책임으로 사랑을 지키는 유형', en: 'Love kept safe by order and duty' } },
  ISFJ: { name: 'Queen of Pentacles', keywords: 'nurture · practicality · devotion', meaning: { ko: '묵묵한 헌신과 실속으로 연인을 돌보는 유형', en: 'Quiet devotion and practical care' } },
  INFJ: { name: 'The High Priestess', keywords: 'intuition · insight · mystery', meaning: { ko: '직관과 통찰로 연인의 마음을 읽는 유형', en: 'Reads hearts through intuition' } },
  INTJ: { name: 'The Magician', keywords: 'strategy · intellect · will', meaning: { ko: '논리와 전략으로 관계를 이끄는 유형', en: 'Designs love through logic' } },
  ISTP: { name: 'Knight of Swords', keywords: 'action · precision · independence', meaning: { ko: '침착한 판단과 행동력으로 보여주는 유형', en: 'Cool precision shown through action' } },
  ISFP: { name: 'Page of Cups', keywords: 'sensitivity · art · emotion', meaning: { ko: '섬세한 감성으로 사랑을 표현하는 유형', en: 'Delicate feeling expressed as art' } },
  INFP: { name: 'The Moon', keywords: 'dreams · ideals · empathy', meaning: { ko: '이상 속에서 사랑을 그리는 몽상가 유형', en: 'A dreamer painting love in ideals' } },
  INTP: { name: 'Page of Swords', keywords: 'thought · curiosity · analysis', meaning: { ko: '생각으로 세계를 분석하는 관찰자 유형', en: 'Observes the world through thought' } },
  ESTP: { name: 'Knight of Wands', keywords: 'boldness · spontaneity · energy', meaning: { ko: '즉흥의 불꽃으로 연애를 즐기는 유형', en: 'Burns with spontaneous spark' } },
  ESFP: { name: 'The Sun', keywords: 'joy · vitality · warmth', meaning: { ko: '밝은 에너지로 사랑을 비추는 유형', en: 'Lights up love with bright energy' } },
  ENFP: { name: 'The Fool', keywords: 'freedom · adventure · innocence', meaning: { ko: '자유롭게 사랑에 뛰어드는 유형', en: 'Leaps into love with freedom' } },
  ENTP: { name: 'Seven of Wands', keywords: 'debate · wit · challenge', meaning: { ko: '지적 설전이 있는 관계를 즐기는 유형', en: 'Thrives on intellectual sparring' } },
  ESTJ: { name: 'King of Pentacles', keywords: 'leadership · success · stability', meaning: { ko: '안정과 성취로 사랑을 책임지는 유형', en: 'Leads love with stability and success' } },
  ESFJ: { name: 'Queen of Cups', keywords: 'warmth · harmony · care', meaning: { ko: '따뜻한 포용력으로 사람을 모으는 유형', en: 'Gathers people with warm embrace' } },
  ENFJ: { name: 'The World', keywords: 'completion · connection · vision', meaning: { ko: '세상을 연결하는 리더의 연애 유형', en: 'A leader who connects worlds' } },
  ENTJ: { name: 'Strength', keywords: 'courage · will · compassion', meaning: { ko: '강한 의지로 관계를 다듬는 유형', en: 'Shapes love with strong will' } },
};

export const GENERIC_TAROT: TarotCard = {
  name: 'The Lovers',
  keywords: 'love · union · choices',
  meaning: { ko: '마음이 선택하는 순간, 연애의 본모습이 드러납니다', en: 'The moment your heart chooses' },
};
