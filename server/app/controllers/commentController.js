const Comment = require('../models/Comment');
const Task = require('../models/Task');
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils");
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { ErrorResponse } = require('../responses/ErrorResponse');
const { notify } = require('../helpers/notificationHelper');
const { logActivity } = require('../helpers/activityHelper');

const USER_FIELDS = 'name photo nickname email';

const findTaskProject = async (taskId, userId) => {
    const task = await Task.findById(taskId);
    if (!task) throw new ErrorResponse('Task not found', 404, 'NOT_FOUND');
    return { task, project: await findProjectForUser(task.project, userId) };
};

exports.getCommentsByTask = (req, res, next) => tryCatchHttpUtil(
    async () => {
        await findTaskProject(req.params.taskId, req.user.id);
        return Comment.find({ task: req.params.taskId }).sort('createdAt').populate('user', USER_FIELDS);
    },
    res, next, { method: 'GET', entity: 'Comment' }
);

exports.createComment = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { task } = await findTaskProject(req.body.task, req.user.id);
        const comment = await new Comment({
            content: req.body.content,
            task: req.body.task,
            user: req.user.id
        }).save();
        logActivity({ project: task.project, actor: req.user.id, action: 'comment.created', task: task._id, title: task.title });
        notify({ user: task.user, actor: req.user.id, type: 'comment', project: task.project, task: task._id, title: task.title });
        return comment.populate('user', USER_FIELDS);
    },
    res, next, { method: 'POST', entity: 'Comment', created: true }
);

exports.updateComment = (req, res, next) => tryCatchHttpUtil(
    async () => Comment.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        { content: req.body.content },
        { new: true, runValidators: true }
    ),
    res, next, { method: 'PUT', entity: 'Comment' }
);

exports.deleteComment = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const comment = await Comment.findById(req.params.id);
        if (!comment) return null;
        if (!comment.user.equals(req.user.id)) {
            const { project } = await findTaskProject(comment.task, req.user.id);
            if (!project.owner.equals(req.user.id))
                throw new ErrorResponse('You can only delete your own comments', 403, 'FORBIDDEN');
        }
        return Comment.findByIdAndDelete(comment._id);
    },
    res, next, { method: 'DELETE', entity: 'Comment' }
);
