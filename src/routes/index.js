const express = require("express");
const { StatusCodes } = require("http-status-codes");
const { createShortUrls, getShortUrl } = require("../controllers/shorturl-controller");
const router = express.Router();

router.get("/ping", (req, res) => {
    res.status(StatusCodes.OK).json({message: "server is up"});
});

// api/
router.post("/createURL", createShortUrls);
router.get("/getURL/:shortcode", getShortUrl);

module.exports = router;