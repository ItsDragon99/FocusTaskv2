const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/middleware');
const {getAllComments, getCommentByUUID, createComment} = require('../../controllers/commentController');

//* @route GET api/comment
//* @desc Get all comments
//* @access Protected
//* @returns {Array} List of all comments
//* @throws {Error} If no comments are found
router.get('/', authenticateToken, getAllComments);


//* @route GET api/comment/:id
//* @desc Get comment by id
//* @access Protected
//* @returns {Object} Comment
//* @throws {Error} If no comment is found
router.get('/:id', authenticateToken, getCommentByUUID);

//* @route POST api/comment
//* @desc Create a new comment
//* @access Protected
//* @returns {Object} Comment
//* @throws {Error} If comment is not saved
router.post('/', authenticateToken, createComment);

router.put('/:id', 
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
);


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
