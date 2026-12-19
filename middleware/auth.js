const {getUser} = require("../service/auth");

//THIS IS AUTHENTICATION
function checkForAuthentication(req,res,next){
   // const authorizationHeaderValue = req.header["authorization"];
    const tokenCookie = req.cookies?.["token"];
    req.user = null;

    if(
       // !authorizationHeaderValue || !authorizationHeaderValue.startWith("Bearer")
        !tokenCookie 
    )
    return next();
//at this point we had authorization header value, which we need to validate:
//we had written validation logic in seervices/auth.js; take getUser()
//const token = authorizationHeaderValue.split("Bearer ")[1];
const token = tokenCookie;
const user = getUser(token);

req.user = user;
return next()
}
// async function restrictToLoggedinUserOnly(req,res,next){
//     const userUid = req.headers["Authorization"];

//     if(!userUid) return res.redirect("/login");
//     const user = getUser(userUid);

//     if(!user) return res.redirect("/login");

//     req.user = user;
//     next();
// }

// async function checkAuth(req,res,next) {
//     const userUid = req.headers["authorization"];
//     const token = userUid.split("Bearer ")[1];

//     const user = getUser(userUid);

//     req.user = user;
//     next();
// }


//THIS IS AUTHORIZATION
function restrictTo(roles = []) {  // this function restrict 
    return function(req,res,next) {
        if(!req.user) return res.redirect("/login");

       if (!roles.includes(req.user.role)) return res.end("unauthorised");
        return next();
    };
}

module.exports = {
    // restrictToLoggedinUserOnly,
    // checkAuth,
    checkForAuthentication,//handle authentication 
    restrictTo, // handle authorization 
};