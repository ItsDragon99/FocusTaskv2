import es from './es.json';

// Every interface string lives in es.json, so adding a language later means one more file, not touching components
const lookup = (key) => key.split('.').reduce((node, part) => node?.[part], es);

const fill = (text, params = {}) => text
    .replace(/\{'@'\}/g, '@')
    .replace(/\{(\w+)\}/g, (_, name) => params[name] ?? '');

// Same call shape as vue-i18n: t(key), t(key, params) or t(key, count) with "zero | one | many" messages
export const t = (key, arg) => {
    const text = lookup(key);
    if (typeof text !== 'string') return key;
    if (typeof arg !== 'number') return fill(text, arg);
    const forms = text.split(' | ');
    const form = forms.length === 3 ? forms[Math.min(arg, 2)] : forms[arg === 1 ? 0 : forms.length - 1];
    return fill(form, { n: arg, count: arg });
};

export const dateLocale = () => 'es-MX';

export const i18n = {
    install(app) {
        Object.assign(app.config.globalProperties, {
            $t: t,
            $te: (key) => typeof lookup(key) === 'string',
            $tm: lookup,
            $rt: (text) => text,
        });
    },
};
