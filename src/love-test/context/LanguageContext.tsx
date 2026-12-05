import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { translations } from '../i18n';
import { Question, LoveType } from '../types';

export type Language = 'ko' | 'en' | 'ja' | 'zh' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  getQuestions: () => Question[];
  getLoveTypes: () => { [key: string]: LoveType };
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_KEY = 'love_lang';

const getInitialLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && Object.keys(translations).includes(saved)) {
      return saved as Language;
    }
  } catch {
    /* ignore */
  }
  return 'ko';
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
    }
  };

  const t = (key: string): string => {
    return translations[language]?.ui[key] || translations['ko'].ui[key] || key;
  };

  const getQuestions = (): Question[] => {
    return translations[language]?.questions || translations['ko'].questions;
  };

  const getLoveTypes = (): { [key: string]: LoveType } => {
    return translations[language]?.love_types || translations['ko'].love_types;
  };

  const value = useMemo(() => ({
    language,
    setLanguage,
    t,
    getQuestions,
    getLoveTypes,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
