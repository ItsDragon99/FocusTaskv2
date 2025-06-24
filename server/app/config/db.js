const mongoose = require('mongoose');
const { MONGO_URI } = require('./config');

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

module.exports = connectToDatabase; 
