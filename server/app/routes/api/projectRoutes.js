
const { Router } = require('express');
const router = Router();

const { getAllProjects, getProjectByUUID, createProject, deleteProject, updateProject, getMyProjects, getProjectByUser } = require('../../controllers/projectController');
const { authenticateToken } = require('../../middleware/authMiddleware');


/**
 * @route GET /api/v1/project
 * @desc Get all projects
 * @access Protected
 * @returns {Array<Project>} 200 - List of all projects
 * @throws {Error} 404 - No projects found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/', authenticateToken, getAllProjects);

/**
 * @route GET /api/v1/project/:id
 * @desc Get project by id
 * @access Protected
 * @returns {Project} 200 - Project object
 * @throws {Error} 404 - Project not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/:id', authenticateToken, getProjectByUUID);

/**
 * @route POST /api/v1/project
 * @desc Create a new project
 * @access Protected
 * @returns {Project} 201 - Created project object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.post('/', authenticateToken, createProject);

/**
 * @route PUT /api/v1/project/:id
 * @desc Update a project
 * @access Protected
 * @returns {Project} 200 - Updated project object
 * @throws {Error} 400 - Invalid input
 * @throws {Error} 404 - Project not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.put('/:id', authenticateToken, updateProject);

/**
 * @route DELETE /api/v1/project/:id
 * @desc Delete a project
 * @access Protected
 * @returns {Project} 200 - Deleted project object
 * @throws {Error} 404 - Project not found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.delete('/:id', authenticateToken, deleteProject);

/**
 * @route GET /api/v1/project/user/my-projects
 * @desc Get projects for the authenticated user
 * @access Protected
 * @returns {Array<Project>} 200 - List of user's projects
 * @throws {Error} 404 - No projects found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/user/my-projects', authenticateToken, getMyProjects)

/**
 * @route GET /api/v1/project/user/:id
 * @desc Get projects by user id
 * @access Protected
 * @returns {Array<Project>} 200 - List of projects for the user
 * @throws {Error} 404 - No projects found
 * @throws {Error} 401 - Unauthorized access
 * @throws {Error} 500 - Internal server error
 */
router.get('/user/:id', authenticateToken, getProjectByUser);




module.exports = router;
