import Message from "../models/Message";
const { tryCatchHttpUtil } = require("../utils/tryCatchUtils")

exports.getAllMessages = async (req, res) => {
    try {
        const messageList = await Message.find();
        if (!messageList.length) throw new Error('No available messages')
        res.status(200).json(messageList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getMessageByUUID = async (req, res) => {
    const { id } = req.params
    try {
        const messageList = await Message.findById(id);
        if (!messageList) throw new Error('No available messages with this id')
        res.status(200).json(messageList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.updateMessage = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedMessage = await Message.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedMessage) throw new Error('Error, message not updated');
        res.status(200).json(updatedMessage);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}
exports.deleteMessage = async (req, res) => {
    const { id } = req.params;
    try {
        const removeMessage = await Message.findByIdAndDelete(id);
        if (!removeMessage) throw new Error('Error, message not deleted');
        res.status(200).send(removeMessage);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}