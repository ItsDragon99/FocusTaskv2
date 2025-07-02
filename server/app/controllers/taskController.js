const Task = require('../models/Task');
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")


exports.getAllTasks = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return Task.find()
        },
        res, next, meta = {
            method: 'GET',
            entity: 'task',
        }
    )
}

exports.getTaskByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Task.findById(id);
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'Task'
        }
    )
}


exports.getAllTasksByProject = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { projectUUID } = req.params;
            return Task.find({ project: projectUUID });
        },
        res, next, meta = {
            method: 'GET/BY_PROJECT',
            entity: 'Task'
        }
    )
}


exports.getAllTasksByUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { userUUID } = req.params;
            return Task.findOne({ user: userUUID });
        },
        res, next, meta = {
            method: 'GET/BY_USER',
            entity: 'Task'
        }
    )
}


exports.createTask = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return new Task(req.body).save();
        },
        res, next, meta = {
            method: 'POST',
            entity: 'task',
            created: true
        }
    )
}
exports.updateTask = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Task.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'task'
        }
    )
}

exports.deleteTask = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Task.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'task',
        }
    );
}