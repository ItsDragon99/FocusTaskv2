const { Router } = require('express');
const router = Router();

const {getAllProjects, getProjectByUUID, createProject, deleteProject, updateProject} = require('../../controllers/projectController');
const {authenticateToken} = require('../../middleware/middleware');

router.get('/', authenticateToken, getAllProjects);

router.get('/:id',authenticateToken, getProjectByUUID);

router.post('/', authenticateToken, createProject);

router.put('/:id',authenticateToken, updateProject);
router.delete(':id', authenticateToken, deleteProject);

module.exports = router;
