const { Router } = require('express');
const router = Router();
const { authenticateToken } = require('../../middleware/authMiddleware');
const { getAllTasks, getTaskByUUID, getAllTasksByUser,  createTask, updateTask, deleteTask, getTasksByProject} = require('../../controllers/taskController');

//* @route GET api/task
//* @desc Get all tasks
//* @access Protected
//* @returns {Array} List of all tasks
//* @throws {Error} If no tasks are found
router.get('/', authenticateToken,getAllTasks);

//* @route GET api/task/user/:user
//* @desc Get all tasks by user
//* @access Protected
//* @returns {Array} List of all tasks by user
//* @throws {Error} If no tasks are found
router.get('/user/:id', authenticateToken, getAllTasksByUser);

//* @route GET api/task/project/:project
//* @desc Get all tasks by project
//* @access Protected
//* @returns {Array} List of all tasks by project
//* @throws {Error} If no tasks are found
router.get('/project/:projectUUID', authenticateToken, getTasksByProject);

//* @route GET api/task/:id
//* @desc Get task by id
//* @access Protected
//* @returns {Object} Task
//* @throws {Error} If no task is found
router.get('/:id',authenticateToken, getTaskByUUID);

//* @route POST api/task
//* @desc Create a new task
//* @access Protected
//* @returns {Object} Task
//* @throws {Error} If task is not saved
router.post('/', authenticateToken, createTask);

//* @route PUT api/task/:id
//* @desc Update a task
//* @access Protected
//* @returns {Object} Task
//* @throws {Error} If task is not updated
router.put('/:id',authenticateToken, updateTask);

//* @route DELETE api/task/:id
//* @desc Delete a task
//* @access Protected
//* @returns {Object} Task
//* @throws {Error} If task is not deleted
router.delete('/:id', authenticateToken,deleteTask);

module.exports = router;
