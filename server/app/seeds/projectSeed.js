const { connectDBForSeed } = require('../config/db')
const Project = require("../models/Project");
const { PROJECTS_MOCKS } = require("./mocks/projectMocks.json");
const messageSeedSuccesFull = require("../utils/messagesSeedersUtils");

const seedProjects = async () => {
    await Project.deleteMany();
    console.log(messageSeedSuccesFull("projects", "deleted"));
    await Project.insertMany(
        PROJECTS_MOCKS.map(
            project => ({
                _id: project._id.$oid,
                name: project.name,
                description: project.description,
                owner: project.owner
            }))
    );
    console.log(messageSeedSuccesFull("projects", "seeded"));
};

connectDBForSeed(seedProjects);
