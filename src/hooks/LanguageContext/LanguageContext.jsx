import { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../../../i18n';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // First language: the saved one, or the device's (see the script in index.html)
  const [language, setLanguage] = useState(i18n.language);

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLang) => {
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang); 
    setLanguage(newLang);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguageContext = () => useContext(LanguageContext);
