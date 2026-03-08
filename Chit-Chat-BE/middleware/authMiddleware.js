const jwt = require('jsonwebtoken');
const User = require("./../models/userModel");
const asyncHandler = require('express-async-handler');


const protectedRoute = asyncHandler(async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
                token = req.headers.authorization.split(" ")[1];

                const verifiedInfo = jwt.verify(token, process.env.JWTSECRET);
                req.user = await User.findOne({ _id: verifiedInfo?.id }).select(
                  "-password"
            );
                next();
        } catch (err) {
            res.status(401);
            throw new Error("Not authorized, invalid token")
        }
    }
    
    if (!token) {
            res.status(401);
            throw new Error('Not authorized, no token')
        }


})

module.exports = protectedRoute