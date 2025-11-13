import { t, dateLocale } from '@/i18n';

// Labels are getters so they follow the current language
export const STATUSES = ['pending', 'in-progress', 'completed']
    .map(value => ({ value, get label() { return t(`status.${value}`); } }));

export const PRIORITIES = Object.fromEntries(
    [['high', 'bg-signal-deep'], ['medium', 'bg-signal'], ['low', 'bg-signal-light']]
        .map(([key, dot]) => [key, { dot, get label() { return t(`priority.${key}`); } }])
);

export const isOverdue = (task) =>
    task.status !== 'completed' && task.due_date && new Date(task.due_date) < new Date();

export const shortDate = (date) =>
    date ? new Date(date).toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short' }) : t('common.noDate');

// Like a flight callsign: project initials plus the end of the task id
export const projectPrefix = (name = '') =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase() || 'FT';

export const callsign = (prefix, id = '') => `${prefix}-${id.slice(-4).toUpperCase()}`;

export const initials = (name = '') =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0]).join('').toUpperCase();

export const stripTime = (date) => {
    const d = new Date(date);
    return {
        day: d.toLocaleDateString(dateLocale(), { day: '2-digit', month: 'short' }).replace('.', ''),
        time: d.toLocaleTimeString(dateLocale(), { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
};
