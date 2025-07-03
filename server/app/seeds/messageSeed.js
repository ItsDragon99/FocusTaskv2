const { connectDBForSeed } = require('../config/db')
const Message = require("../models/Message");
const { MESSAGE_MOCKS } = require("./mocks/messageMocks");
const messageSeedSuccesFull = require("../utils/messagesSeedersUtils");

const seedProjects = async () => {

    await Comment.deleteMany();
    console.log(messageSeedSuccesFull("message", "deleted"));
    await Message.insertMany(
        MESSAGE_MOCKS.map(message => ({
        }))
    );
    console.log(messageSeedSuccesFull("message", "seeded"));
};

connectDBForSeed(seedProjects);
