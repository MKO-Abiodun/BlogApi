const express = require("express");

const{
    postArticle,
    getAllArticles,
    getArticleBySearch, 
    getArticleById,
    updateArticleById,
     deleteArticleById
    } = require("../controller/article.con.js");
const { validateArticle,
    validateUpdateArticle
 } = require("../validation/post.validation.js");
const requireAuth = require("../middlewares/requireAuth.js");

const router = express.Router();

router.post("/articles",validateArticle, requireAuth, postArticle);

router.get("/articles", requireAuth, getAllArticles);

router.get("/articles/search", requireAuth, getArticleBySearch);

router.get("/articles/:id", requireAuth, getArticleById);

router.put("/articles/:id", validateUpdateArticle, updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;