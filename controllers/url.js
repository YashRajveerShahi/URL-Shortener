
const shortid = require("shortid");
const URL = require("../models/url");

async function handleGeneratedNewURL(req, res) {
    try {
        const body = req.body;

        if (!body || !body.url) {
            return res.status(400).json({
                error: "url is required"
            });
        }

        // Normalize original URL
        let originalURL = body.url.trim();

        if (!/^https?:\/\//i.test(originalURL)) {
            originalURL = "https://" + originalURL;
        }

        // Generate short ID
        const shortID = shortid();

        // Save URL in MongoDB
        await URL.create({
            shortUrl: shortID,
            redirectURL: originalURL,
            visits: [],
            createdBy: req.user._id,
        });

        return res.render("home", {
            id: shortID,
        });

    } catch (error) {
        console.error("URL Generation Error:", error);
        return res.status(500).send("Something went wrong");
    }
}

async function handleGetAnalytics(req, res) {
    try {
        const shortId = req.params.shortId;

        const result = await URL.findOne({
            shortUrl: shortId
        });

        if (!result) {
            return res.status(404).json({
                error: "Short URL not found"
            });
        }

        return res.json({
            totalClicks: result.visits.length,
            analytics: result.visits,
        });

    } catch (error) {
        console.error("Analytics Error:", error);
        return res.status(500).json({
            error: "Something went wrong"
        });
    }
}

module.exports = {
    handleGeneratedNewURL,
    handleGetAnalytics,
};
