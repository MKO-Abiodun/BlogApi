require("dotenv").config();
const requiredEnv = [
    "PORT",
    "MONGODB_URI",
    "JWT_SECRET",
];

const missingEnv = requiredEnv.filter(
    (variable) => !process.env[variable]?.trim()
);

if (missingEnv.length > 0) {
    throw new Error(
        `Missing required environment variables: ${missingEnv.join(', ')}`
    ); process.exit(1);
}

const config = {
    port: process.env.PORT,
    mongoURI: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET,
};

module.exports = config;