const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // Connect to MongoDB using environment variable
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed", error);
        process.exit(1);
    }
};

module.exports = connectDB;
