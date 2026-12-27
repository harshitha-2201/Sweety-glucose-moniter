const jwt = require('jsonwebtoken')

const verifyToken = (req,res,next) =>{
    try{
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message : "Access denied. Token required"
            })
        }

        // extract token
        const token = authHeader.split(" ")[1];

        //verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        //continue to next middleware or route
        next()

    
} catch (error) {
        console.log("JWT Error:", error.message);
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};
module.exports = verifyToken;