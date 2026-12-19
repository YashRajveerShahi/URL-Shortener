const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET; // REQUIRED: hardcoded secret is public on GitHub
function setUser(user){
return jwt.sign({
    _id: user._id,
    email: user.email,
    role: user.role,
},
secrete
);
}

function getUser(token){
    if (! token) return null;
    try {
        return jwt.verify(token, secrete)
    } catch (error) {
        return null;
    }
}
module.exports= {
    setUser,
    getUser,
};