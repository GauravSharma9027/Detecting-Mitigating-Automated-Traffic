const mongoose = require("mongoose");

const trafficSchema = new mongoose.Schema(
    {
        ip: String,
        userAgent: String,
        riskScore: Number,
        country: String,
        actionTaken: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("TrafficLog", trafficSchema);
