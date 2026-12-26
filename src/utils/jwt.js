const jwt = require("jsonwebtoken");
const generateToken = (user) => {
    return token = jwt.sign(
            {userid: user._id, name: user.name}, 
            process.env.JWT_SECRET,
             {expiresIn: "7d"});
};

module.exports ={ generateToken };
        