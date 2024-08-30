const { Router } = require('express');
const Comment = require('../../models/Comment');

const router = Router();

router.get('/', async(req, res)=>{
    try {
        const comentList = await Comment.find();
        if(!comentList.length) throw new Error('No available comments')
        res.status(200).json(comentList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.get('/:id', async(req, res)=>{
    const {id} = req.params
    try {
        const comentList = await Comment.findById(id);
        if(!comentList) throw new Erroor('No available comments with this id')
        res.status(200).json(comentList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.post('/', async (req, res) => {
    const newComment = new Comment(req.body);
    try {
        const comment = await newComment.save();
        if (!comment) throw new Error('Error, coomment not saved');
        res.status(200).json(comment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const updatedComment = await Comment.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedComment) throw new Error('Error, comment not updated');
        res.status(200).json(updatedComment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.delete(':id', async(req, res) =>{
    const {id} = req.params;
    try {
        const removeComment = await Comment.findByIdAndDelete(id);
        if(!removeComment) throw new Error('Eroor, comment not deleted');
        res.status(200).send(removeComment);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;
