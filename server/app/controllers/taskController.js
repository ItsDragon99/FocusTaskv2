const Task = require('../models/Task');
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")
const { findProjectForUser } = require('../helpers/projectAccessHelper');

const findTaskForUser = async (id, userId) => {
    const task = await Task.findById(id);
    if (task) await findProjectForUser(task.project, userId);
    return task;
};



exports.getTaskByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return findTaskForUser(req.params.id, req.user.id);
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
            await findProjectForUser(projectUUID, req.user.id);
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
            return Task.find({ user: userUUID });
        },
        res, next, meta = {
            method: 'GET/BY_USER',
            entity: 'Task'
        }
    )
}

exports.getAllMyTasks = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.user
            return Task.find({ user: id });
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
            await findProjectForUser(req.body.project, req.user.id);
            req.body.user ??= req.user.id;
            return new Task(req.body).save();
        },
        res, next, meta = {
            method: 'POST',
            entity: 'Task',
            created: true
        }
    )
}
exports.updateTask = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            if (!await findTaskForUser(id, req.user.id)) return null;
            delete req.body.project;
            return Task.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'Task'
        }
    )
}

exports.deleteTask = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            if (!await findTaskForUser(id, req.user.id)) return null;
            return Task.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Task',
        }
    );
}