const { connectDBForSeed } = require('../config/db')
const User = require("../models/User");
const { USER_MOCKS } = require("./mocks/userMocks.json");
const messageSeedSuccesFull = require("../utils/messagesSeedersUtils");

const seedUsers = async () => {
    await User.deleteMany();
    console.log(messageSeedSuccesFull("users", "deleted"));
    // USER_MOCKS.map( 
    //     user =>
    //     console.log(user.email)
    // )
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

connectDBForSeed(seedUsers);
