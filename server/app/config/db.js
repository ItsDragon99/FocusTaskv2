require('dotenv').config();
const mongoose = require('mongoose');
const { MONGO_URI } = require('./config');
const { tryCatchRawUtil } = require('../utils/tryCatchUtils');

const connectToDatabase = async () => {
    try {
        //^ In this line, I was using old configurations to connect it,
        //^  now in the new versions of node>20 they are no longer used
        // await mongoose.connect(MONGO_URI, {
        //     useNewUrlParser: true,
        //     useUnifiedTopology: true,
        // });
        //^ Now 
        await mongoose.connect(MONGO_URI)
        console.log('MongoDB database connected...');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        throw err;
    }
};

const connectDBForSeed = async (funSeed) => {
    const [error, data] = await tryCatchRawUtil(
        async () => {
            await connectToDatabase();
            await funSeed();
            await mongoose.connection.close();
        }
    )
    if (error) console.log("❌ Error during seeding:", error)
}

module.exports = { connectToDatabase, connectDBForSeed }; 
