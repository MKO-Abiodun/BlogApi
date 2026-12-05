const Joi = require("joi")
const articleModel = require("../model/articleModel.js");

const postArticle = async (req, res, next) => {
    const articleSchema = Joi.object({
        title: Joi.string().min(5).required(),
        content: Joi.string().min(20).required(),
        author: Joi.string().optional().default("Guest")
    });

    const {error, value} = articleSchema.validate(req.body);
    if (error) {
        return res.status(400).json({message: "please provide article title and content"});
    }

    try{
        const newarticle = new articleModel({
            title: req.body.title,
            content: req.body.content,
            author: req.user.userid 
        });
        await newarticle.save();

       return res.status(201).json({
        message: "article created successfully",
         data: newarticle
    });

    }catch(error){
        console.log(error);
        next(error);
    }
};

const getAllArticles = async (req, res, next) => {
    const {limit = 10, page = 1} = req.query;
    const skip = (page - 1) * limit;

    try{
        const articles = await articleModel.find().populate("author", "username userid email")
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);
        return res.status(200).json({
            message: "articles retrieved successfully",
            data: articles
        });
    } catch(error){
        next(error);
    }
};

const getArticleBySearch = async (req, res, next) => {
    const { keyword } = req.query;
       if (!keyword) {
        return res.status(400).json({
            message: "please provide a search keyword"
        });
    }
    try{ 
        const articles = await articleModel.find({
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { content: { $regex: keyword, $options: "i" } }
            ]
        });
        
        return res.status(200).json({
            message: "articles retrieved successfully",
            data: articles
        });
    } catch(error){
        next(error);
    }
};

const getArticleById = async (req, res, next) => {
        try{
            const article = await articleModel.findById(req.params.id);
            if (!article) {
                return res.status(404).json({
                    message: "article with the `${req.params.id}` not found"
                });
            }
            return res.status(200).json({
                message: "article retrieved successfully",
                data: article
            });
        } catch(error){
            console.log(error);
            next(error);
        }
};


const updateArticleById = async (req, res, next) => {
       const articleSchema = Joi.object({
        title: Joi.string().min(5),
        content: Joi.string().min(20),
        author: Joi.string().optional()
    });

    const {error, value} = articleSchema.validate(req.body);
    if (error) {
        return res.status(400).json({message: "please provide article title and content"});
    }
    try{
        const updatedarticle = await articleModel.findByIdAndUpdate( 
            req.params.id);
            if (!article) {
                return res.status(404).json({message: "article not found"});
            }
            if (article.author.toString() !== req.user.userid.toString()) {
                return res.status(403).json({message: "you are not authorized to update this article"});
            }
        if (!updatedarticle) {
            return res.status(404).json({
                message: "article not found"});
        }
        return res.status(200).json({
            message: "article updated successfully",
            data: updatedarticle
        });
    } catch(error){
        console.log(error);
        next(error);
    }
};

const deleteArticleById = async (req, res, next) => {
    try {
        const article = await articleModel.findByIdAndDelete(req.params.id);
        if (!article) {
            return res.status(404).json({
                message: "article not found"
            });
        }
        if (article.author.toString() !== req.user.userid.toString()) {
            return res.status(403).json({
                message: "you are not authorized to delete this article"
            });
        }
        return res.status(200).json({
            message: "article deleted successfully"
        });
    } catch(error){
        console.log(error);
        next(error);
    }
};
 module.exports = {
    postArticle,
    getAllArticles,
    getArticleBySearch,
    getArticleById,
    updateArticleById,
    deleteArticleById
};
