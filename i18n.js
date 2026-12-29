import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEN from './src/locales/en/translation.json';
import translationRU from './src/locales/ru/translation.json';
import translationKA from './src/locales/ka/translation.json';

i18n
  .use(initReactI18next)
  .init({
    lng: document.documentElement.lang, // chosen in index.html
    fallbackLng: 'ru',
    supportedLngs: ['ka', 'ru', 'en'],
    resources: {
      ka: { translation: translationKA },
      ru: { translation: translationRU },
      en: { translation: translationEN },
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
