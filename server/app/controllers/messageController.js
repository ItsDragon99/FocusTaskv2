import Message from "../models/Message";
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")

exports.getAllMessages = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return Message.find()
        },
        res, next, meta = {
            method: 'GET',
            entity: 'Message',
        }
    )
}

exports.getMessageByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Message.findById(id);
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'Message'
        }
    )
}

exports.getMessagesByUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { userUUID } = req.params;
            return Message.find({
                $or: [
                    { sender: userUUID },
                    { receiver: userUUID }
                ]
            });
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'Message'
        }
    )
}

exports.updateMessage = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Message.findByIdAndUpdate(
                id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'message'
        }
    )
}

exports.deleteMessage = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return Message.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'Message',
        }
    );
}