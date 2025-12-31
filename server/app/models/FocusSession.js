const { Schema, model, Types } = require('mongoose');

// Time series collection: Mongo buckets sessions per user internally, which keeps
// range scans by date (heatmap, weekly totals) cheap as history grows.
const FocusSessionSchema = new Schema({
    startedAt: { type: Date, required: true },
    minutes: { type: Number, required: true, min: 1, max: 180 },
    meta: {
        user: { type: Types.ObjectId, ref: 'User', required: true },
        project: { type: Types.ObjectId, ref: 'Project', required: true },
        task: { type: Types.ObjectId, ref: 'Task', required: true },
    },
}, {
    timeseries: { timeField: 'startedAt', metaField: 'meta', granularity: 'minutes' },
    versionKey: false,
});

module.exports = model('FocusSession', FocusSessionSchema);
