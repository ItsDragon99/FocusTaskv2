const Activity = require('../models/Activity');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { findProjectForUser } = require('../helpers/projectAccessHelper');

const PAGE_SIZE = 30;

exports.getProjectActivity = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { id } = req.params;
        await findProjectForUser(id, req.user.id);
        const before = new Date(req.query.before);
        return Activity.find({ project: id, ...(isNaN(before) ? {} : { createdAt: { $lt: before } }) })
            .sort('-createdAt')
            .limit(PAGE_SIZE)
            .populate('actor target', 'name photo nickname email');
    },
    res, next, { method: 'GET', entity: 'Activity' }
);
