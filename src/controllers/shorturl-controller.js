const { StatusCodes } = require("http-status-codes");
const ShortUrl = require("../models/Shorturl");


const createShortUrls = async (req, res) => {
    try {
        const { url, validity= 30, shortcode } = req.body;
        const response = await ShortUrl.findOne({ shortcode });
        if(response) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                error: "the short code is already in use"
            });
        }
        const expiry = new Date(Date.now() + validity* 60*1000);
        const newUrl = await ShortUrl.create({ url, shortcode, expiry });

        res.status(201).json({
            shortLink: `http://localhost:5000/${newUrl.shortcode}`,
            expiry: newUrl.expiry
        });
    } catch (err) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: err.message });
    }
}

const getShortUrl = async (req, res) => {
    try {
        const { shortcode } = req.params;
        const shortUrl = await ShortUrl.findOne({ shortcode });
        if(!shortUrl) {
            return res.status(StatusCodes.NOT_FOUND).json({
                error: "the short url not found"
            });
        }
        res.json({
            shortcode: shortUrl.shortcode,
            url: shortUrl.url,
            createdAt: shortUrl.createdAt,
            expiry: shortUrl.expiry,
            totalClicks: shortUrl.clicks.length,
            clicks: shortUrl.clicks
        });
    } catch (err) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            error: err.message
        });
    }
}


module.exports = {
    createShortUrls,
    getShortUrl
}