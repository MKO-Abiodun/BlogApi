require("dotenv").config();
const cors = require ('cors');
const Joi = require("joi");
const express = require("express");
const RequestLogger = require("./middlewares/logger.js");
const errorHandler = require("./middlewares/errorHandler.js");
const articleRoutes = require("./router/article.route.js");
const userRoute = require("./router/user.route.js");

const PORT = process.env.PORT;
const connectDB = require("./database/connectDB.js");

const app = express();
connectDB();

app.use(express.json ());
app.use(cors("*"));
app.use(RequestLogger);

app.use('/api/articles', articleRoutes);
app.use('/api/user', userRoute);



app.use(errorHandler);
app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`); 
});