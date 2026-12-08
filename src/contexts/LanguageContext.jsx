import React, { createContext, useContext, useEffect, useState } from 'react';
import { persistLanguage, readLanguage } from './language-preference';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(readLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    persistLanguage(language);
  }, [language]);

  const value = {
    language,
    toggleLanguage: () => setLanguage((current) => (current === 'vi' ? 'en' : 'vi')),
    isVietnamese: language === 'vi',
    isEnglish: language === 'en',
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
