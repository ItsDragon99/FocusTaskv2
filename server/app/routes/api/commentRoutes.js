const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getCommentsByTask, createComment, updateComment, deleteComment } = require('../../controllers/commentController');

/**
 * @route GET /api/v1/comment/task/:taskId
 * @desc Comments of a task, oldest first (project members only)
 */
router.get('/task/:taskId', authenticateToken, getCommentsByTask);

/**
 * @route POST /api/v1/comment
 * @body {string} task, {string} content
 */
router.post('/', authenticateToken, createComment);

/**
 * @route PUT /api/v1/comment/:id
 * @desc Edit a comment (author only)
 */
router.put('/:id', authenticateToken, updateComment);

/**
 * @route DELETE /api/v1/comment/:id
 * @desc Delete a comment (author or project owner)
 */
router.delete('/:id', authenticateToken, deleteComment);

module.exports = router;
