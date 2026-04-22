import React, { createContext, useContext, useState, useCallback } from 'react';
import { content, type Language } from '@/content/translations';

interface LanguageContextType {
  lang: Language;
  t: typeof content.th;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('th');
  
  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
  }, []);
  
  const toggleLang = useCallback(() => {
    setLangState(prev => prev === 'th' ? 'en' : 'th');
  }, []);

  const value: LanguageContextType = {
    lang,
    t: content[lang],
    setLang,
    toggleLang,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};