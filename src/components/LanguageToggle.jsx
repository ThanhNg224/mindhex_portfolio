import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  const nextLanguage = language === "vi" ? "en" : "vi";
  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors duration-300 text-white text-sm font-medium"
      aria-label={nextLanguage === "en" ? "Switch to English" : "Chuyển sang tiếng Việt"}
    >
      <span className="text-xs" aria-hidden="true">🌐</span>
      <span>{nextLanguage.toUpperCase()}</span>
    </button>
  );
};

export default LanguageToggle;
