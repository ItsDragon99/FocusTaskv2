const { Router } = require('express');
const Project = require('../../models/Project');

const router = Router();

router.get('/', async(req, res)=>{
    try {
        const projectList = await Project.find();
        if(!projectList.length) throw new Error('No available projects')
        res.status(200).json(projectList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.get('/:id', async(req, res)=>{
    const {id} = req.params;
    try {
        const comentList = await Project.findById(id);
        if(!comentList) throw new Erroor('No available Projects with this id')
        res.status(200).json(comentList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.post('/', async (req, res) => {
    const newProject = new Project(req.body);
    try {
        const project = await newProject.save();
        if (!project) throw new Error('Error, coomment not saved');
        res.status(200).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const updatedProject = await Project.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedProject) throw new Error('Error, Project not updated');
        res.status(200).json(updatedProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.delete(':id', async(req, res) =>{
    const {id} = req.params;
    try {
        const removeProject = await Project.findByIdAndDelete(id);
        if(!removeProject) throw new Error('Eroor, Project not deleted');
        res.status(200).send(removeProject);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;
