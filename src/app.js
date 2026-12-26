const cors = require ('cors');
const Joi = require("joi");
const express = require("express");
const RequestLogger = require("./middlewares/logger.js");
const errorHandler = require("./middlewares/errorHandler.js");
const articleRoutes = require("./router/article.route.js");
const userRoute = require("./router/user.route.js");


const app = express();

app.use(express.json ());
app.use(cors("*"));
app.use(RequestLogger);

app.use('/api/articles', articleRoutes);
app.use('/api/user', userRoute);



app.use(errorHandler);

module.exports = app;