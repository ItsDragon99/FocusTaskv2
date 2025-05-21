const mongoose = require('mongoose');
const { MONGO_URI } = require('./config');

const connectToDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB database connected...');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        throw err; 
    }
};

module.exports = connectToDatabase; 
