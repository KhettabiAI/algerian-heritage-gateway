import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ar from './locales/ar.json';
import fr from './locales/fr.json';
import kab from './locales/kab.json';

i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, fr: { translation: fr }, kab: { translation: kab } },
  lng: 'ar',
  fallbackLng: 'ar',
  interpolation: { escapeValue: false },
});

export default i18n;

export const languages = [
  { code: 'ar', name: 'العربية', dir: 'rtl' as const },
  { code: 'fr', name: 'Français', dir: 'ltr' as const },
  { code: 'kab', name: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', dir: 'ltr' as const },
];

export const getDirection = (lang: string) => {
  return lang === 'ar' ? 'rtl' : 'ltr';
};
