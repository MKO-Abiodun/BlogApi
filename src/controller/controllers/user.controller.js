const Joi = require("joi");
const userModel = require("../../model/user.model.js");
const bcrypt = require("bcrypt");
const hashPassword = require("../../utils/bcrypt.js");
const { generateToken } = require("../../utils/jwt.js");


const registerUser = async (req, res, next) => {
        try {
            const {name, email, password} = req.body;

            const exitingUser = await userModel.findOne({email: email});
            if (exitingUser) {
                return res.status(400).json({error: "User already exists"});
            };
            const hashed = await hashPassword(password);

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
    const token = generateToken(user);
return res.status(200).json({message: "Login successful", user, token: token});
} catch (error) {
    next(error);
}
};

module.exports = {registerUser, loginUser};