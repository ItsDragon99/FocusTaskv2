const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getAllTasks, getTaskByUUID, getAllTasksByUser, createTask, updateTask, deleteTask, getAllTasksByProject, getAllMyTasks } = require('../../controllers/taskController');

/**
 * @route GET /api/v1/task
 * @desc Get all tasks
 * @access Protected
 * @returns {Array<Task>} 200 - List of all tasks
 * @returns {Empty} 204 - No tasks found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/', authenticateToken, getAllTasks);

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
 * @route GET /api/v1/task/user/:userUUID
 * @desc Get all tasks by user
 * @access Protected
 * @returns {Array<Task>} 200 - List of all tasks by user
 * @returns {Empty} 204 - No tasks found for user
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/user/:userUUID', authenticateToken, getAllTasksByUser);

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

module.exports = router;
