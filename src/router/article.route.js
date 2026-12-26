const express = require("express");

const{
    postArticle,
    getAllArticles,
    getArticleBySearch, 
    getArticleById,
    updateArticleById,
     deleteArticleById
    } = require("../controller/controllers/article.con.js");
const { validateArticle,
    validateUpdateArticle
 } = require("../validation/post.validation.js");
const requireAuth = require("../middlewares/requireAuth.js");

const router = express.Router();
router.use(requireAuth);

router.post("/articles",validateArticle, postArticle);

router.get("/articles", getAllArticles);

router.get("/articles/search", getArticleBySearch);

router.get("/articles/:id", getArticleById);

router.put("/articles/:id", validateUpdateArticle, updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;