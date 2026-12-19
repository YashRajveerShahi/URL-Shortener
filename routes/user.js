const express = require("express");
const {handleUserSignup, handleUserLogin}=require("../controllers/user");
const router = express.Router();
router.post("/",handleUserSignup);
router.post("/login",handleUserLogin);
router.post("/signup", handleUserSignup);
module.exports=router;