const express = require("express");

const{
    postArticle,
    getAllArticles,
    getArticleBySearch, 
    getArticleById,
    updateArticleById,
     deleteArticleById
    } = require("../controller/article.con.js");

const router = express.Router();

router.post("/articles", postArticle);

router.get("/articles" , getAllArticles);

router.get("/articles/search", getArticleBySearch);

router.get("/articles/:id", getArticleById);

router.put("/articles/:id", updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;