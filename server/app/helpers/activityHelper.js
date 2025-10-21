const Activity = require('../models/Activity');

const logActivity = (entry) => {
    Activity.create(entry).catch(err => console.error('Activity error:', err.message));
};

module.exports = { logActivity };
