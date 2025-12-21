const { Types } = require('mongoose');
const Task = require('../models/Task');
const Activity = require('../models/Activity');
const FocusSession = require('../models/FocusSession');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { timeZoneOf } = require('../helpers/timeZoneHelper');

const DAY = 24 * 60 * 60 * 1000;
const WEEKS = 8;

const withUser = [
    { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user', pipeline: [{ $project: { name: 1, photo: 1 } }] } },
    { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
];

const isOpen = { $ne: ['$status', 'completed'] };
const count = (condition) => ({ $sum: { $cond: [condition, 1, 0] } });

exports.getProjectAnalytics = (req, res, next) => tryCatchHttpUtil(
    async () => {
        await findProjectForUser(req.params.id, req.user.id);
        const project = new Types.ObjectId(req.params.id);
        const timezone = timeZoneOf(req);
        const now = new Date();

        // One pass over the project's tasks for every task based number
        const [tasks] = await Task.aggregate([
            { $match: { project } },
            {
                $facet: {
                    byStatus: [{ $group: { _id: '$status', count: { $sum: 1 } } }],
                    team: [
                        {
                            $group: {
                                _id: '$user',
                                open: count(isOpen),
                                overdue: count({ $and: [isOpen, { $lt: ['$due_date', now] }] }),
                                done: count({ $eq: ['$status', 'completed'] }),
                            },
                        },
                        ...withUser,
                        { $sort: { open: -1, done: -1 } },
                    ],
                },
            },
        ]);

        // Completions come from the activity log, so a task moved back and forth counts each time it lands in done
        const since = new Date(now.getTime() - WEEKS * 7 * DAY);
        const [completedPerWeek, focus] = await Promise.all([
            Activity.aggregate([
                { $match: { project, action: 'task.moved', to: 'completed', createdAt: { $gte: since } } },
                { $group: { _id: { $dateTrunc: { date: '$createdAt', unit: 'week', startOfWeek: 'monday', timezone } }, count: { $sum: 1 } } },
                { $sort: { _id: 1 } },
                { $project: { _id: 0, week: '$_id', count: 1 } },
            ]),
            FocusSession.aggregate([
                { $match: { 'meta.project': project, startedAt: { $gte: new Date(now.getTime() - 30 * DAY) } } },
                { $group: { _id: '$meta.user', minutes: { $sum: '$minutes' }, sessions: { $sum: 1 } } },
                ...withUser,
                { $sort: { minutes: -1 } },
            ]),
        ]);

        return {
            timezone,
            byStatus: Object.fromEntries(tasks.byStatus.map(({ _id, count }) => [_id, count])),
            team: tasks.team.map(({ user, open, overdue, done }) => ({ user, open, overdue, done })),
            completedPerWeek,
            focus: focus.map(({ user, minutes, sessions }) => ({ user, minutes, sessions })),
        };
    },
    res, next, { method: 'GET', entity: 'Analytics' }
);
