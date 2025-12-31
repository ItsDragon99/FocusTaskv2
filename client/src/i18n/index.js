import { replayPage } from '@/helpers/pageReplay';
import { createI18n } from 'vue-i18n';
import axios from 'axios';
import es from './es.json';
import en from './en.json';

export const LOCALES = { es: 'Español', en: 'English' };

export const i18n = createI18n({
    legacy: false,
    locale: 'es',
    fallbackLocale: 'es',
    messages: { es, en },
});

export const t = i18n.global.t;

// Intl wants a region, Mexico for Spanish since prices are in MXN
export const dateLocale = () => (i18n.global.locale.value === 'en' ? 'en-US' : 'es-MX');

export const setLocale = (locale) => {
    if (!LOCALES[locale]) return;
    if (i18n.global.locale.value !== locale) replayPage();
    i18n.global.locale.value = locale;
    localStorage.setItem('locale', locale);
    document.documentElement.lang = locale;
    axios.defaults.headers.common['Accept-Language'] = locale;
};

setLocale(localStorage.getItem('locale') ?? 'es');
