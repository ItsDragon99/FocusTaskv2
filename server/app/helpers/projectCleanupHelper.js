const Project = require('../models/Project');
const Task = require('../models/Task');
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');
const Invitation = require('../models/Invitation');
const Activity = require('../models/Activity');
const FocusSession = require('../models/FocusSession');
const { deleteTaskAttachments } = require('../controllers/attachmentController');

// Removes the projects and everything that hangs from them, whoever created it
exports.deleteProjects = async (filter) => {
    const ids = await Project.find(filter).distinct('_id');
    if (!ids.length) return;
    const taskIds = await Task.find({ project: { $in: ids } }).distinct('_id');
    await Comment.deleteMany({ task: { $in: taskIds } });
    await Promise.all(taskIds.map(deleteTaskAttachments));
    await Promise.all([
        Notification.deleteMany({ project: { $in: ids } }),
        Task.deleteMany({ project: { $in: ids } }),
        Invitation.deleteMany({ project: { $in: ids } }),
        Activity.deleteMany({ project: { $in: ids } }),
        FocusSession.deleteMany({ 'meta.project': { $in: ids } }),
    ]);
    await Project.deleteMany({ _id: { $in: ids } });
};
