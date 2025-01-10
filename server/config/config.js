
//* Load environment variables from .env file
//* This file is used to store sensitive information
//* such as database connection strings and API keys
//* This helps us to avoid saturating by putting so many requests with "process.env" in our code
module.exports = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI,
    AUTH_SECRET: process.env.AUTH_SECRET,
};
