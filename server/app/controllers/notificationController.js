const Notification = require('../models/Notification');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');

exports.getMyNotifications = (req, res, next) => tryCatchHttpUtil(
    async () => Notification.find({ user: req.user.id })
        .sort('-createdAt')
        .limit(50)
        .populate('actor', 'name photo nickname email'),
    res, next, { method: 'GET', entity: 'Notification' }
);

exports.markAsRead = (req, res, next) => tryCatchHttpUtil(
    async () => Notification.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        { read: true },
        { new: true }
    ),
    res, next, { method: 'PATCH', entity: 'Notification' }
);

exports.markAllAsRead = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { modifiedCount } = await Notification.updateMany({ user: req.user.id, read: false }, { read: true });
        return { modified: modifiedCount };
    },
    res, next, { method: 'POST', entity: 'Notification' }
);
