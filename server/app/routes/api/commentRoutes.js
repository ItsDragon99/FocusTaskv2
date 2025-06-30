const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getAllComments, getCommentByUUID, createComment, updateComment, deleteComment } = require('../../controllers/commentController');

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

//* @route PUT api/comment/:id
//* @desc Update a comment
//* @access Protected
//* @returns {Object} Comment
//* @throws {Error} If comment is not updated
router.put('/:id', authenticateToken, updateComment);

//* @route DELETE api/comment/:id
//* @desc Delete a comment
//* @access Protected
//* @returns {Object} Comment
//* @throws {Error} If comment is not deleted
router.delete(':id', authenticateToken, deleteComment);

module.exports = router;
