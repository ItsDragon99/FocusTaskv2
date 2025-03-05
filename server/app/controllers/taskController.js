const Task = require('../models/Task');

exports.getAllTasks = async (req, res) => {
    try {
        const todoList = await Task.find();
        if (!todoList.length) throw new Error('No available task found');
        res.status(200).json(todoList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.getTaskByUUID = async (req, res) => {
    const { id } = req.params;
    try {
        const task = await Task.findById(id);
        if (!task) throw new Error('Task not found');
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


exports.getTasksByProject = async (req, res) => {
    const { projectUUID } = req.params;
    try {
        const todoList = await Task.find({ project_id: projectUUID });
        if (!todoList.length) {
            throw new Error('No available task found');
        };
        res.status(200).json(todoList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


exports.getAllTasksByUser = async (req, res) => {
    const { user } = req.params;
    try {
        const todoList = await Task.find({ user });
        if (!todoList.length) throw new Error('No available task found');
        res.status(200).json(todoList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.createTask = async (req, res) => {
    const newTask = new Task(req.body);
    try {
        const task = await newTask.save();
        if (!task) throw new Error('Error, task not saved');
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
exports.updateTask = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedTask) throw new Error('Error, task not updated');
        res.status(200).json({ "Task updated ": updatedTask });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.deleteTask = async (req, res) => {
    const { id } = req.params;
    try {
        const removedTask = await Task.findByIdAndDelete(id);
        if (!removedTask) throw new Error('Error, task not deleted');
        res.status(200).json({ "Task deleted": removedTask });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}