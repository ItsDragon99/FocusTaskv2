const { Schema, model, Types } = require('mongoose');

const NotificationSchema = new Schema({
    user: { type: Types.ObjectId, ref: 'User', required: true },
    type: {
        type: String,
        enum: ['reminder', 'assigned', 'comment', 'invitation', 'billing'],
        required: true
    },
    actor: { type: Types.ObjectId, ref: 'User' },
    project: { type: Types.ObjectId, ref: 'Project' },
    task: { type: Types.ObjectId, ref: 'Task' },
    // Copy of the task or project name, so the entry still reads well after a delete
    title: { type: String, required: true },
    read: { type: Boolean, default: false },
    // Old notifications clean themselves up after 30 days
    createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 30 }
});

NotificationSchema.index({ user: 1, createdAt: -1 });

module.exports = model('Notification', NotificationSchema);
