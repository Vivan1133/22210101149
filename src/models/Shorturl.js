const mongoose = require("mongoose");

const clickSchema = new mongoose.Schema({
    timestamp: {
        type: Date, 
        default: Date.now
    },
    referrer: {
        type: String
    },
    ip: {
        type: String
    },
    location: {
        type: String
    }
});

const shortUrlSchema = new mongoose.Schema({
    url: { 
        type: String,
        required: true
    },
    shortcode: { 
        type: String,
        unique: true,
        required: true
    },
    expiry: { 
        type: Date, 
        required: true 
    },
    clicks: [clickSchema]
}, { 
    timestamps: true
});

module.exports = mongoose.model("ShortUrl", shortUrlSchema);
