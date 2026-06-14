'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from './LanguageContext';

interface AccessibilityContextType {
  childMode: boolean;
  setChildMode: (val: boolean) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  isReading: boolean;
  speak: (text: string) => void;
  stopSpeaking: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [childMode, setChildModeState] = useState(false);
  const [highContrast, setHighContrastState] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const { language } = useTranslation();

  useEffect(() => {
    setChildModeState(localStorage.getItem('roots-child') === 'true');
    setHighContrastState(localStorage.getItem('roots-contrast') === 'true');
  }, []);

  const setChildMode = (val: boolean) => {
    setChildModeState(val);
    localStorage.setItem('roots-child', String(val));
  };

  const setHighContrast = (val: boolean) => {
    setHighContrastState(val);
    localStorage.setItem('roots-contrast', String(val));
    if (val) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  };

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // Stop any ongoing speech

    // Clean html tags if any
    const cleanText = text.replace(/<\/c[^>]+(>|$)/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Choose appropriate voice based on language
    let langCode = 'en-US';
    if (language === 'hi') langCode = 'hi-IN';
    if (language === 'te') langCode = 'te-IN';

    utterance.lang = langCode;

    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);

    // Try to find native voice
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.startsWith(langCode));
    if (voice) {
      utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsReading(false);
    }
  };

  // Stop reading if user switches page/language
  useEffect(() => {
    stopSpeaking();
  }, [language]);

  return (
    <AccessibilityContext.Provider
      value={{
        childMode,
        setChildMode,
        highContrast,
        setHighContrast,
        isReading,
        speak,
        stopSpeaking
      }}
    >
      <div className={`${highContrast ? 'contrast-125 saturate-150' : ''}`}>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
