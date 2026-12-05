import { useCallback, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const LANG_MAP: Record<string, string> = {
  ko: 'ko-KR',
  en: 'en-US',
  ja: 'ja-JP',
  zh: 'zh-CN',
  es: 'es-ES',
};

export function useTts() {
  const [speaking, setSpeaking] = useState(false);
  const { language } = useLanguage();

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_MAP[language] || 'ko-KR';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [language]);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const toggle = useCallback((text: string) => {
    if (speaking) {
      stop();
    } else {
      speak(text);
    }
  }, [speaking, speak, stop]);

  return { speaking, speak, stop, toggle };
}
