const mongoose = require('mongoose');
const Task = require('../models/Task');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { findProjectForUser } = require('../helpers/projectAccessHelper');
const { ErrorResponse } = require('../responses/ErrorResponse');
const { logActivity } = require('../helpers/activityHelper');

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const bucket = () => new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'attachments' });

const findTaskForUser = async (taskId, userId) => {
    const task = await Task.findById(taskId);
    if (!task) throw new ErrorResponse('Task not found', 404, 'NOT_FOUND');
    const project = await findProjectForUser(task.project, userId);
    return { task, project };
};

const findFile = async (taskId, fileId) => {
    const [file] = await bucket().find({
        _id: new mongoose.Types.ObjectId(fileId),
        'metadata.task': new mongoose.Types.ObjectId(taskId)
    }).toArray();
    if (!file) throw new ErrorResponse('Attachment not found', 404, 'NOT_FOUND');
    return file;
};

exports.listAttachments = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { task } = await findTaskForUser(req.params.id, req.user.id);
        return bucket().find({ 'metadata.task': task._id }).sort({ uploadDate: -1 }).toArray();
    },
    res, next, { method: 'GET', entity: 'Attachment' }
);

// The raw file is the request body, streamed into GridFS without buffering it in memory
exports.uploadAttachment = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { task } = await findTaskForUser(req.params.id, req.user.id);
        const size = Number(req.headers['content-length']);
        if (!size) throw new ErrorResponse('The file is empty', 400, 'BAD_REQUEST');
        if (size > MAX_FILE_SIZE) throw new ErrorResponse('The file cannot exceed 10 MB', 413, 'PAYLOAD_TOO_LARGE');

        const filename = decodeURIComponent(req.headers['x-file-name'] || 'file');
        const upload = bucket().openUploadStream(filename, {
            metadata: {
                task: task._id,
                uploadedBy: new mongoose.Types.ObjectId(req.user.id),
                contentType: req.headers['content-type'] || 'application/octet-stream'
            }
        });
        await new Promise((resolve, reject) => {
            req.pipe(upload).on('finish', resolve).on('error', reject);
            req.on('error', reject);
        });
        logActivity({ project: task.project, actor: req.user.id, action: 'attachment.added', task: task._id, title: filename });
        return { _id: upload.id, filename, length: upload.length, metadata: upload.options.metadata };
    },
    res, next, { method: 'POST', entity: 'Attachment', created: true }
);

exports.downloadAttachment = async (req, res, next) => {
    try {
        await findTaskForUser(req.params.id, req.user.id);
        const file = await findFile(req.params.id, req.params.fileId);
        res.set({
            'Content-Type': file.metadata.contentType,
            'Content-Length': file.length,
            'Content-Disposition': `attachment; filename="${encodeURIComponent(file.filename)}"`
        });
        bucket().openDownloadStream(file._id).on('error', next).pipe(res);
    } catch (err) {
        next(err);
    }
};

exports.deleteAttachment = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const { project } = await findTaskForUser(req.params.id, req.user.id);
        const file = await findFile(req.params.id, req.params.fileId);
        if (!file.metadata.uploadedBy.equals(req.user.id) && !project.owner.equals(req.user.id))
            throw new ErrorResponse('You can only delete your own attachments', 403, 'FORBIDDEN');
        await bucket().delete(file._id);
        return file;
    },
    res, next, { method: 'DELETE', entity: 'Attachment' }
);

exports.deleteTaskAttachments = async (taskId) => {
    const files = await bucket().find({ 'metadata.task': new mongoose.Types.ObjectId(taskId) }).toArray();
    await Promise.all(files.map(file => bucket().delete(file._id)));
};
