const Joi = require("joi");
const userModel = require("../model/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const registerUser = async (req, res, next) => {
    const registerSchema = Joi.object({
        name: Joi.string().required().min(3),
        email: Joi.string().email().required(),
        password: Joi.string().required().min(6)
    });
    const {error} = registerSchema.validate(req.body);
    if (error) {
        return res.status(400).json({error: error.details[0].message});
        try {
            const {name, email, password} = req.body;

            const exitingUser = await userModel.findOne({email: email});
            if (exitingUser) {
                return res.status(400).json({error: "User already exists"});
            };

            const salt = await bcrypt.genSalt(12);
            const hashed = await bcrypt.hash(password, salt);
            const user = new userModel({
                name: name,
                email:email,
                password: hashed
            });
            await user.save();
            return res.status(201).json({message: "User registered successfully"});
        } catch (error) {
            next(error);
        }
    }
};

const loginUser = async (req, res, next) => {
    const loginSchema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required().min(6)
    });
    const {error} = loginSchema.validate(req.body);
    if (error) {
        return res.status(400).json({error: error.details[0].message});
    }
try {
    const {email, password} = req.body;
    const user = await userModel.findOne({email: email});
    if (!user) {
        return res.status(400).json({error: "Invalid email or password"});
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({error: "Invalid email or password"});
    }
    const token = jwt.sign(
        {userid: user._id, name: user.name}, 
        process.env.JWT_SECRET,
         {expiresIn: "7d"});
return res.status(200).json({message: "Login successful", user, token: token});
} catch (error) {
    next(error);
}
};

module.exports = {registerUser, loginUser};