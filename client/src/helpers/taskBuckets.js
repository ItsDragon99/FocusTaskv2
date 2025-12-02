const DAY = 24 * 60 * 60 * 1000;

export const BUCKETS = [
    { key: 'overdue' },
    { key: 'today' },
    { key: 'week' },
    { key: 'later' },
    { key: 'completed' },
];

export const bucketOf = (task, now = new Date()) => {
    if (task.status === 'completed') return 'completed';
    const today = new Date(now).setHours(0, 0, 0, 0);
    const due = new Date(task.due_date).getTime();
    if (due < today) return 'overdue';
    if (due < today + DAY) return 'today';
    if (due < today + 8 * DAY) return 'week';
    return 'later';
};

export const groupTasks = (tasks, now = new Date()) =>
    BUCKETS.map(bucket => ({ ...bucket, tasks: tasks.filter(task => bucketOf(task, now) === bucket.key) }));
