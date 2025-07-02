const { connectDBForSeed } = require('../config/db')
const Comment = require("../models/Comment");
const { COMMENTS_MOCKS } = require("./mocks/commentMocks.json");
const messageSeedSuccesFull = require("../utils/messagesSeedersUtils");

const seedProjects = async () => {
    await Comment.deleteMany();
    console.log(messageSeedSuccesFull("comment", "deleted"));
    await Comment.insertMany(
        COMMENTS_MOCKS.map(comment => ({
            content: comment.content,
            user: comment.user,
            task: comment.task
        }))
    );
    console.log(messageSeedSuccesFull("comment", "seeded"));
};

connectDBForSeed(seedProjects);
