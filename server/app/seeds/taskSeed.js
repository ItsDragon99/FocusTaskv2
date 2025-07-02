const { connectDBForSeed } = require('../config/db')
const Task = require("../models/Task");
const { TASKS_MOCKS } = require("./mocks/taskMocks.json");
const messageSeedSuccesFull = require("../utils/messagesSeedersUtils");

const seedProjects = async () => {
    // let a = "";
    // TASKS_MOCKS.map(t => {
    //     a = a + `"${t._id.$oid}", `
    // })
    // console.log(a)
    await Task.deleteMany();
    console.log(messageSeedSuccesFull("tasks", "deleted"));
    await Task.insertMany(
        TASKS_MOCKS.map(task => ({
            _id: task._id.$oid,
            title: task.title,
            description: task.description,
            due_date: task.due_date,
            status: task.status,
            user: task.user,
            project: task.project
        }))
    );
    console.log(messageSeedSuccesFull("tasks", "seeded"));
};

connectDBForSeed(seedProjects);
