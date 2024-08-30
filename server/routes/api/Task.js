const { Router } = require('express');
const Task = require('../../models/Task');

const router = Router();

router.get('/', async (req, res) => {
    try {
        const todoList = await Task.find();
        // if (!todoList.length) throw new Error('No available task found');
        res.status(200).json(todoList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const task = await Task.findById(id);
        if (!task) throw new Error('Task not found');
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.post('/', async (req, res) => {
    const newTask = new Task(req.body);
    try {
        const task = await newTask.save();
        if (!task) throw new Error('Error, task not saved');
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedTask) throw new Error('Error, task not updated');
        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const removedTask = await Task.findByIdAndDelete(id);
        if (!removedTask) throw new Error('Error, task not deleted');
        res.status(200).json(removedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
