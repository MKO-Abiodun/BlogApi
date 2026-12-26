
const config = require("./src/config/env.js");
require("dotenv").config();
const connectDB = require("./src/config/connectDB");
const app = require("./src/app");

const PORT = process.env.PORT

app.listen (PORT, async() => {
    await connectDB();
    console.log(`server is listening on port ${PORT}`); 
});