import { replayPage } from './pageReplay';

// Light or dark, kept in localStorage under the key the app has always used
export const isDark = () => localStorage.getItem('dark') === 'true';

export const setTheme = (dark) => {
    if (document.documentElement.classList.contains('dark') === dark) return;
    localStorage.setItem('dark', String(dark));
    document.documentElement.classList.toggle('dark', dark);
    replayPage();
};
