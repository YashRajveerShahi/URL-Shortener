const express = require("express");
const {handleGeneratedNewURL , handleGetAnalytics} = require("../controllers/url");
const router = express.Router();
router.post("/", handleGeneratedNewURL);
router.get("/analytics/:shortId", handleGetAnalytics);
module.exports=router;