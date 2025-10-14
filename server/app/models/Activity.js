const { Schema, model, Types } = require('mongoose');

const ActivitySchema = new Schema({
    project: { type: Types.ObjectId, ref: 'Project', required: true },
    actor: { type: Types.ObjectId, ref: 'User', required: true },
    action: {
        type: String,
        enum: [
            'task.created', 'task.updated', 'task.moved', 'task.deleted',
            'comment.created', 'attachment.added',
            'member.joined', 'member.left', 'member.removed'
        ],
        required: true
    },
    task: { type: Types.ObjectId, ref: 'Task' },
    target: { type: Types.ObjectId, ref: 'User' },
    title: String,
    from: String,
    to: String,
    createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 90 }
});

ActivitySchema.index({ project: 1, createdAt: -1 });

module.exports = model('Activity', ActivitySchema);
