const express = require("express");
const connectDB = require("./config/db.config");
const { PORT } = require("./config/server.config");
const apiRouter = require("./routes/index");
const Shorturl = require("./models/Shorturl");
const { StatusCodes } = require("http-status-codes");

const app = express();
connectDB();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use("/api", apiRouter);

app.get("/:shortcode", async (req, res) => {
  try {
        const { shortcode } = req.params;
        const shortUrl = await Shorturl.findOne({ shortcode });
        if (!shortUrl) {
            return res.status(StatusCodes.NOT_FOUND).json({
                error: "Shortcode not found"
            });
        }
        if(shortUrl.expiry < new Date()) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                error: "link expired"
            });
        }
        res.redirect(shortUrl.url); 
    } catch (err) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: err.message });
    }
});



app.listen(PORT, () => {
    console.log("server started at port: ", PORT);
})


/**
 * 
 */