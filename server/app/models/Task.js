const { Schema, model, Types } = require('mongoose');

const TaskSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    due_date: {
        type: Date,
        required: false
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        required: false
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    updated_at: {
        type: Date,
        default: Date.now
    },
    user_id: {
        type: Types.ObjectId,
        ref: 'User',
        required: false
    },
    project_id: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
});

TaskSchema.pre('save', function (next) {
    this.updated_at = Date.now();
    next();
});

const Task = model('Task', TaskSchema);

module.exports = Task;
