const Notification = require('../models/Notification');

// Fire and forget: a failed notification must not fail the request that caused it
const notify = (entries) => {
    const list = [].concat(entries).filter(n => n.user && String(n.user) !== String(n.actor));
    if (!list.length) return;
    Notification.insertMany(list).catch(err => console.error('Notification error:', err.message));
};

module.exports = { notify };
