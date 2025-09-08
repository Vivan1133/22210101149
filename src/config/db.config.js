const mongoose = require("mongoose");
const { MONGO_URI } = require("./server.config")

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("mongodb connected success");
  } catch (error) {
    console.error("can not connect to database:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;