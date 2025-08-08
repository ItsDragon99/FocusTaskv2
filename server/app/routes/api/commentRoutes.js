
const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getAllComments, getCommentByUUID, createComment, updateComment, deleteComment } = require('../../controllers/commentController');

/**
 * @route GET /api/v1/comment
 * @desc Get all comments
 * @access Protected
 * @returns {Array<Comment>} 200 - List of all comments
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 404 - No comments found
 * @throws {Error} 500 - Internal server error
 */
router.get('/', authenticateToken, getAllComments);



/**
 * @route GET /api/v1/comment/:id
 * @desc Get comment by id
 * @access Protected
 * @returns {Comment} 200 - Comment object
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 404 - Comment not found
 * @throws {Error} 500 - Internal server error
 */
router.get('/:id', authenticateToken, getCommentByUUID);


/**
 * @route POST /api/v1/comment
 * @desc Create a new comment
 * @access Protected
 * @returns {Comment} 201 - Created comment object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.post('/', authenticateToken, createComment);


/**
 * @route PUT /api/v1/comment/:id
 * @desc Update a comment
 * @access Protected
 * @returns {Comment} 200 - Updated comment object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 404 - Comment not found
 * @throws {Error} 500 - Internal server error
 */
router.put('/:id', authenticateToken, updateComment);


/**
 * @route DELETE /api/v1/comment/:id
 * @desc Delete a comment
 * @access Protected
 * @returns {Comment} 200 - Deleted comment object
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 404 - Comment not found
 * @throws {Error} 500 - Internal server error
 */
router.delete('/:id', authenticateToken, deleteComment);

module.exports = router;
