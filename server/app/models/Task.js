const { Schema, model, Types } = require('mongoose');
const User = require('../models/User');
const Project = require('../models/Project');
const { validationUserHelper } = require("../helpers/validationsSchemasHelper")

const TaskSchema = new Schema({
    title: {
        type: String,
        required: [true, "Task title is required."],
    },
    description: {
        type: String,
        required: [true, "Task description is required."],
    },
    due_date: {
        type: Date,
        required: [true, "Task due date is required."]
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high'],
        required: false
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        required: [true, "Task status is required."]
    },
    user: {
        type: Types.ObjectId,
        ref: 'User',
        required: [true, "User ID is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./User"), value);
            },
            message: "A valid user account is required to perform this action."
        }
    },
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: [true, "Project ID is required."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require("./Project"), value);
            },
            message: "A valid project is required to perform this action."
        }
    },
}, { timestamps: true });

const Task = model('Task', TaskSchema);

module.exports = Task;
