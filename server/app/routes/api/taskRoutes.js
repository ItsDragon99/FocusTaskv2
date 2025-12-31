const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const {
    listAttachments, uploadAttachment, downloadAttachment, deleteAttachment
} = require('../../controllers/attachmentController');
const { getTaskByUUID, createTask, updateTask, deleteTask, getAllTasksByProject, getAllMyTasks } = require('../../controllers/taskController');

/**
 * @route GET /api/v1/task/user/my-tasks
 * @desc Get all tasks by user in cookis
 * @access Protected
 * @returns {Array<Task>} 200 - List of all tasks by user in cookies
 * @returns {Empty} 204 - No tasks found for user in cookies
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/user/my-tasks', authenticateToken, getAllMyTasks);

/**
 * @route GET /api/v1/task/project/:projectUUID
 * @desc Get all tasks by project
 * @access Protected
 * @returns {Array<Task>} 200 - List of all tasks by project
 * @returns {Empty} 204 - No tasks found for project
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/project/:projectUUID', authenticateToken, getAllTasksByProject);

/**
 * @route GET /api/v1/task/:id
 * @desc Get task by id
 * @access Protected
 * @returns {Task} 200 - Task object
 * @returns {Empty} 204 - No task found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */

router.get('/:id', authenticateToken, getTaskByUUID);

/**
 * @route POST /api/v1/task
 * @desc Create a new task
 * @access Protected
 * @returns {Task} 201 - Created task object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.post('/', authenticateToken, createTask);

/**
 * @route PUT /api/v1/task/:id
 * @desc Update a task
 * @access Protected
 * @returns {Task} 200 - Updated task object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 404 - Task not found
 * @throws {Error} 500 - Internal server error
 */
router.put('/:id', authenticateToken, updateTask);


/**
 * @route DELETE /api/v1/task/:id
 * @desc Delete a task
 * @access Protected
 * @returns {Task} 200 - Deleted task object
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 404 - Task not found
 * @throws {Error} 500 - Internal server error
 */
router.delete('/:id', authenticateToken, deleteTask);

/**
 * @route GET /api/v1/task/:id/attachments
 * @route POST /api/v1/task/:id/attachments
 * @desc List or upload attachments (GridFS). Upload sends the raw file as body
 *       with Content-Type and X-File-Name headers, max 10 MB.
 */
router.get('/:id/attachments', authenticateToken, listAttachments);
router.post('/:id/attachments', authenticateToken, uploadAttachment);

/**
 * @route GET /api/v1/task/:id/attachments/:fileId
 * @route DELETE /api/v1/task/:id/attachments/:fileId
 * @desc Download, or delete (uploader or project owner)
 */
router.get('/:id/attachments/:fileId', authenticateToken, downloadAttachment);
router.delete('/:id/attachments/:fileId', authenticateToken, deleteAttachment);

module.exports = router;
