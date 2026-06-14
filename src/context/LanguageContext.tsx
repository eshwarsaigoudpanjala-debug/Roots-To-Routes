'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Language } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['en'] | string, variables?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('roots-lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'hi' || savedLang === 'te')) {
      setLanguageState(savedLang);
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('roots-lang', lang);
  };

  const t = (key: string, variables?: Record<string, string | number>): string => {
    const langDict = translations[language] || translations['en'];
    let text = (langDict as any)[key] || (translations['en'] as any)[key] || key;

    if (variables) {
      Object.keys(variables).forEach((v) => {
        text = text.replace(`{{${v}}}`, String(variables[v]));
      });
    }
    return text;
  };

  // Prevent hydration mismatches by rendering children only after mounting
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};


