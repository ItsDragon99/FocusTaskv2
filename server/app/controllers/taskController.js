const Task = require('../models/Task');
const Comment = require('../models/Comment');
const { deleteTaskAttachments } = require('./attachmentController');
const { ErrorResponse } = require('../responses/ErrorResponse');
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { notify } = require('../helpers/notificationHelper');
const { logActivity } = require('../helpers/activityHelper');

const assertAssigneeInTeam = (project, assignee) => {
    if (!assignee) return;
    const team = [project.owner, ...project.members].map(String);
    if (!team.includes(String(assignee)))
        throw new ErrorResponse('The assignee must be a member of the project', 400, 'BAD_REQUEST');
};

const notifyAssignee = (task, actor) => notify({
    user: task.user._id ?? task.user, actor, type: 'assigned',
    project: task.project, task: task._id, title: task.title
});

const findTaskForUser = async (id, userId) => {
    const task = await Task.findById(id);
    if (task) task.$locals.project = await findProjectForUser(task.project, userId);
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
            return Task.find({ project: projectUUID })
                .sort('due_date')
                .populate('user', 'name photo nickname email');
        },
        res, next, meta = {
            method: 'GET/BY_PROJECT',
            entity: 'Task'
        }
    )
}



exports.getAllMyTasks = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.user
            return Task.find({ user: id })
                .sort('due_date')
                .populate('project', 'name image');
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
            const project = await findProjectForUser(req.body.project, req.user.id);
            req.body.user ??= req.user.id;
            assertAssigneeInTeam(project, req.body.user);
            const task = await new Task(req.body).save();
            notifyAssignee(task, req.user.id);
            logActivity({ project: task.project, actor: req.user.id, action: 'task.created', task: task._id, title: task.title });
            return task.populate('user', 'name photo nickname email');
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
            const task = await findTaskForUser(id, req.user.id);
            if (!task) return null;
            delete req.body.project;
            if (req.body.user?._id) req.body.user = req.body.user._id;
            assertAssigneeInTeam(task.$locals.project, req.body.user);
            const updated = await Task.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
            if (!updated.user.equals(task.user)) notifyAssignee(updated, req.user.id);
            const moved = updated.status !== task.status;
            logActivity({
                project: task.project, actor: req.user.id, task: task._id, title: updated.title,
                action: moved ? 'task.moved' : 'task.updated',
                ...(moved && { from: task.status, to: updated.status })
            });
            return updated;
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
            const task = await findTaskForUser(id, req.user.id);
            if (!task) return null;
            await Comment.deleteMany({ task: id });
            await deleteTaskAttachments(id);
            logActivity({ project: task.project, actor: req.user.id, action: 'task.deleted', title: task.title });
            return Task.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Task',
        }
    );
}