
const Comment = require('../models/Comment');
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")


exports.getAllComments = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return Comment.find()
        },
        res, next, meta = {
            method: 'GET',
            entity: 'Comment',
        }
    )
};

exports.getCommentByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Comment.findById(id);
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'Comment'
        }
    )
}

exports.getCommentByTask = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { taskUUID } = req.params;
            return Comment.find({ task: taskUUID });
        },
        res, next, meta = {
            method: 'GET/BY_COMMENT',
            entity: 'Comment'
        }
    )

}

exports.createComment = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return new Comment(req.body).save();
        },
        res, next, meta = {
            method: 'POST',
            entity: 'Comment',
            created: true
        }
    )
};

exports.updateComment = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Comment.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'Comment'
        }
    )
}


exports.deleteComment = async (req, res) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Comment.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Comment',
        }
    );
}