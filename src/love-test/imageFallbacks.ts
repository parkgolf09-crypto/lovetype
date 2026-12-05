// Tarot card images — real RWS card scans via CDN (CC BY 4.0)

import { QUESTION_TAROT, TYPE_TAROT, GENERIC_TAROT } from './tarot';

export function getQuestionFallbackImage(questionIndex: number): string {
  const card = QUESTION_TAROT[questionIndex] || GENERIC_TAROT;
  return card.img;
}

export function getTypeFallbackImage(typeCode: string): string {
  const card = TYPE_TAROT[typeCode] || GENERIC_TAROT;
  return card.img;
}
