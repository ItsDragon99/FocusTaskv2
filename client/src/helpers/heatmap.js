const LEVELS = [0, 1, 25, 50, 100];

// Local calendar day, not toISOString(), which would shift late evenings into the next day
export const dayKey = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const levelOf = (minutes) => LEVELS.findLastIndex(threshold => minutes >= threshold);

// 53 columns of Monday-first weeks ending with the current week; future days are null
export const heatmapWeeks = (days, today = new Date()) => {
    const minutes = new Map(days.map(day => [day.date, day.minutes]));
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 52 * 7);
    return Array.from({ length: 53 }, (_, week) => Array.from({ length: 7 }, (_, weekday) => {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + week * 7 + weekday);
        if (date > today) return null;
        const value = minutes.get(dayKey(date)) ?? 0;
        return { date, key: dayKey(date), minutes: value, level: levelOf(value) };
    }));
};

// Days in a row with focus up to today, or up to yesterday if today has none yet
export const currentStreak = (days, today = new Date()) => {
    const active = new Set(days.filter(day => day.minutes > 0).map(day => day.date));
    const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!active.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    while (active.has(dayKey(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
};
