const { Router } = require('express');
const router = Router();

const {getAllProjects, getProjectByUUID, createProject, deleteProject, updateProject, getProjectByMember, getProjectByUser} = require('../../controllers/projectController');
const {authenticateToken} = require('../../middleware/middleware');


//* @route GET api/project
//* @desc Get all projects
//* @access Protected
//* @returns {Array} List of all proects
//* @throws {Error} If no projects are found
router.get('/', authenticateToken, getAllProjects);

//* @route GET api/project/:id
//* @desc Get project by id
//* @access Protected
//* @returns {Object} Project
//* @throws {Error} If no project is found
router.get('/:id',authenticateToken, getProjectByUUID);

//* @route POST api/project
//* @desc Create a new project
//* @access Protected
//* @returns {Object} Project
//* @throws {Error} If project cannot be created
router.post('/', authenticateToken, createProject);


//* @route PUT api/project/:id
//* @desc Update a project
//* @access Protected
//* @returns {Object} Project
//* @throws {Error} If project cannot be updated
router.put('/:id',authenticateToken, updateProject);

//* @route DELETE api/project/:id
//* @desc Delete a project
//* @access Protected
//* @returns {Object} Project
//* @throws {Error} If project cannot be deleted
router.delete('/:id', authenticateToken, deleteProject);

//* @route GET api/project/user/:id
//* @desc Get project by user id
//* @access Protected
//* @returns {Array} List of projects
//* @throws {Error} If no projects are found
router.get('/user/:id', authenticateToken, getProjectByUser);


//* @route GET api/project/member/:id
//* @desc Get project by member id
//* @access Protected
//* @returns {Array} List of projects
//* @throws {Error} If no projects are found
router.get('/member/:id', authenticateToken, getProjectByMember);


module.exports = router;
