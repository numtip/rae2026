"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';
import { raeContent, type RAELanguage } from '@/content/rae-translations';

interface RAELanguageContextType {
  lang: RAELanguage;
  t: typeof raeContent.th;
  setLang: (lang: RAELanguage) => void;
  toggleLang: () => void;
}

const RAELanguageContext = createContext<RAELanguageContextType | null>(null);

export const RAELanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<RAELanguage>('th');
  
  const setLang = useCallback((newLang: RAELanguage) => {
    setLangState(newLang);
  }, []);
  
  const toggleLang = useCallback(() => {
    setLangState(prev => prev === 'th' ? 'en' : 'th');
  }, []);

  const value: RAELanguageContextType = {
    lang,
    t: raeContent[lang],
    setLang,
    toggleLang,
  };

  return (
    <RAELanguageContext.Provider value={value}>
      {children}
    </RAELanguageContext.Provider>
  );
};

export const useRAELanguage = (): RAELanguageContextType => {
  const context = useContext(RAELanguageContext);
  if (!context) {
    throw new Error('useRAELanguage must be used within a RAELanguageProvider');
  }
  return context;
};