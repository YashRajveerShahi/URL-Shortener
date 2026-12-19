const express = require("express");
const { connectToMongoDB } = require("./connect");
const path = require("path");
const cookieParser = require("cookie-parser");
const urlRoutes = require("./routes/url");
const { checkForAuthentication, restrictTo } = require("./middleware/auth");
const URL = require("./models/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const app = express();
const PORT = 8001;
connectToMongoDB("mongodb://localhost:27017/short-url").then(console.log("mongodb connected"));
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication);// this middleware check that users is authenticated or not

app.use("/url", restrictTo(["NORMAL","ADMIN"]), urlRoutes);
app.use("/user", userRoute);
app.use("/", staticRoute);

app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        {
            shortUrl: shortId,
        },
        {
            $push: {
    visits: {
       timestamp: Date.now(),
    },
},
        },
        {
            returnDocument: 'after',
        }
    );

    if (!entry) {
        return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectURL);
});
app.listen(PORT, () => {
    console.log(`server stated at ${PORT}`);
});