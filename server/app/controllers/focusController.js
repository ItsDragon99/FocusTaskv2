const { Types } = require('mongoose');
const FocusSession = require('../models/FocusSession');
const Task = require('../models/Task');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { ErrorResponse } = require('../responses/ErrorResponse');

const DAY = 24 * 60 * 60 * 1000;

// Days are grouped in the user's time zone; anything Intl does not know falls back to UTC
const timeZoneOf = (req) => {
    try {
        return new Intl.DateTimeFormat('en', { timeZone: req.query.tz }).resolvedOptions().timeZone;
    } catch {
        return 'UTC';
    }
};

exports.createFocusSession = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const minutes = Number(req.body.minutes);
        if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180)
            throw new ErrorResponse('A focus session lasts between 1 and 180 minutes', 400, 'BAD_REQUEST');
        const task = await Task.findById(req.body.task).orFail(new ErrorResponse('Task not found', 404, 'NOT_FOUND'));
        await findProjectForUser(task.project, req.user.id);
        const session = await FocusSession.create({
            startedAt: new Date(Date.now() - minutes * 60 * 1000),
            minutes,
            meta: { user: req.user.id, project: task.project, task: task._id },
        });
        return { _id: session._id, minutes };
    },
    res, next, { method: 'POST', created: true, entity: 'FocusSession' }
);

// One entry per day with focus in the last 53 weeks, enough to draw a year heatmap
exports.getHeatmap = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const timezone = timeZoneOf(req);
        const days = await FocusSession.aggregate([
            { $match: { 'meta.user': new Types.ObjectId(req.user.id), startedAt: { $gte: new Date(Date.now() - 371 * DAY) } } },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$startedAt', timezone } },
                    minutes: { $sum: '$minutes' },
                    sessions: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
            { $project: { _id: 0, date: '$_id', minutes: 1, sessions: 1 } },
        ]);
        return { timezone, days };
    },
    res, next, { method: 'GET', entity: 'FocusSession' }
);
