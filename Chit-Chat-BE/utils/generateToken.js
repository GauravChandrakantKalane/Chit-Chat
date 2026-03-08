const jwt = require('jsonwebtoken')
const generateToken = (userId) => {
    return jwt.sign({ id:userId }, process.env.JWTSECRET,{expiresIn: '30d'});
}

module.exports = generateToken;