const jwt = require("jsonwebtoken");

const requireAuth = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({error: "Access denied. No token provided."});
    }
    const token = authHeader.replace("Bearer ", "");
    if (!token) {
        return res.status(401).json({error: "Access denied. Invalid token."});
        try {
            const payload = jwt.verify(token, process.env.JWT_SECRET);

            const user = await userModel.findById(payload.userid);
            if (!user) {
                return res.status(401).json({error: "Access denied. User not found."});
            }
            req.user = user;
        } catch (error) {
            return res.status(401).json({error: "Access denied. Invalid token."});
        }
    }
    next();
};
module.exports = requireAuth;