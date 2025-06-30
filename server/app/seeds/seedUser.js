const { connectDBForSeed } = require('../config/db')
const User = require("../models/User");
const { USER_MOCKS } = require("./mocks/userMocks.json");
const messageSeedSuccesFull = require("../utils/messagesSuccesfullUtils");

const seedUsers = async () => {
    await User.deleteMany();
    console.log(messageSeedSuccesFull("users", "deleted"));
    await User.insertMany(
        USER_MOCKS.map(user => ({
            name: user.name,
            email: user.email,
            biography: user.biography || "",
            background: user.background || "#FFFFFF",
            photo: user.photo || ""
        }))
    );
    console.log(messageSeedSuccesFull("users", "seeded"));
};

const SEED_USERS_ACTION = async () => {
    await connectDBForSeed(
        seedUsers
    );
}

SEED_USERS_ACTION()