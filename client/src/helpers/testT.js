import { readFileSync } from 'node:fs';

// Small stand-in for vue-i18n's t() so helper tests run in plain node.
const es = JSON.parse(readFileSync(new URL('../i18n/es.json', import.meta.url), 'utf8'));

export const t = (key, params = {}) => {
    const message = key.split('.').reduce((node, part) => node?.[part], es);
    return typeof message === 'string' ? message.replace(/\{(\w+)\}/g, (_, name) => params[name]) : key;
};
