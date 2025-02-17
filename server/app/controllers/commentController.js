
const Comment = require('../models/Comment');

exports.getAllComments =
    async (req, res) => {
        try {
            const comentList = await Comment.find();
            if (!comentList.length) throw new Error('No available comments')
            res.status(200).json(comentList);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

exports.getCommentByUUID = async (req, res) => {
    const { id } = req.params
    try {
        const comentList = await Comment.findById(id);
        if (!comentList) throw new Erroor('No available comments with this id')
        res.status(200).json(comentList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


exports.createComment = async (req, res) => {
    const newComment = new Comment(req.body);
    try {
        const comment = await newComment.save();
        if (!comment) throw new Error('Error, coomment not saved');
        res.status(200).json(comment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateComment = async (req, res) => {
    async (req, res) => {
        const { id } = req.params;
        try {
            const updatedComment = await Comment.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedComment) throw new Error('Error, comment not updated');
            res.status(200).json(updatedComment);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}


exports.deleteComment = async (req, res) => {
    const { id } = req.params;
    try {
        const removeComment = await Comment.findByIdAndDelete(id);
        if (!removeComment) throw new Error('Eroor, comment not deleted');
        res.status(200).send(removeComment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}