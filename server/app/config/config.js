
//* Load environment variables from .env file
//* This file is used to store sensitive information
//* such as database connection strings and API keys
//* This helps us to avoid saturating by putting so many requests with "process.env" in our code
module.exports = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI,
    AUTH_SECRET: process.env.AUTH_SECRET,

    APP_FRONTEND_URL: process.env.APP_FRONTEND_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_OAUTH_URL: process.env.GOOGLE_OAUTH_URL,
    GOOGLE_ACCESS_TOKEN_URL: process.env.GOOGLE_ACCESS_TOKEN_URL,
    GOOGLE_TOKEN_INFO_URL: process.env.GOOGLE_TOKEN_INFO_URL,

    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
    STRIPE_PRICE_ID_PRO: process.env.STRIPE_PRICE_ID_PRO
};
