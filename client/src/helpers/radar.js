const DAY = 24 * 60 * 60 * 1000;

// Places due dates and reminders of the next days on a 0-100 scale
export const radarMarks = (tasks, now = new Date(), days = 7) => {
    const start = now.getTime();
    const span = days * DAY;
    const position = (date) => ((new Date(date).getTime() - start) / span) * 100;
    const marks = [];
    let overdue = 0;
    for (const task of tasks) {
        if (task.status === 'completed') continue;
        const due = position(task.due_date);
        if (due < 0) overdue++;
        else if (due <= 100) marks.push({ task, kind: 'due', at: due });
        if (task.remindAt) {
            const remind = position(task.remindAt);
            if (remind >= 0 && remind <= 100) marks.push({ task, kind: 'reminder', at: remind });
        }
    }
    marks.sort((a, b) => a.at - b.at);
    // Marks closer than 2% share a slot, so they get stacked instead of drawn on top of each other
    marks.forEach((mark, i) => {
        const previous = marks[i - 1];
        mark.row = previous && mark.at - previous.at < 2 ? (previous.row + 1) % 3 : 0;
    });
    return { marks, overdue };
};

export const radarDays = (now = new Date(), days = 7) => {
    const start = now.getTime();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    return Array.from({ length: days }, (_, i) => {
        const date = new Date(midnight.getTime() + i * DAY);
        return { date, at: ((date.getTime() - start) / (days * DAY)) * 100 };
    }).filter(day => day.at < 100);
};
