const Task = require('../models/Task');
const Notification = require('../models/Notification');

const sendDueReminders = async () => {
    let task;
    // Unsetting remindAt claims the task, so a reminder is never sent twice
    while ((task = await Task.findOneAndUpdate({ remindAt: { $lte: new Date() } }, { $unset: { remindAt: 1 } }))) {
        if (task.status === 'completed') continue;
        await Notification.create({
            user: task.user, type: 'reminder', project: task.project, task: task._id, title: task.title
        });
    }
};

const startReminderJob = (intervalMs = 60_000) => {
    const run = () => sendDueReminders().catch(err => console.error('Reminder job error:', err.message));
    run();
    return setInterval(run, intervalMs);
};

module.exports = { startReminderJob, sendDueReminders };
