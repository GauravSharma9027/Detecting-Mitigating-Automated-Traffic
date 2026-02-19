const calculateRisk = require("../utils/riskScorer");
const TrafficLog = require("../models/TrafficLog");
const geoip = require("geoip-lite");

module.exports = async (req, res, next) => {
    const ip = req.ip;

    // Get country from IP
    const geo = geoip.lookup(ip);

    // Calculate risk score
    const riskScore = calculateRisk({
        requestCount: 1,
        honeypot: req.honeypotTriggered,
        suspiciousAgent: req.suspiciousAgent,
    });

    let action = "allowed";

    if (riskScore >= 7) {
        action = "blocked";
        return res.status(403).json({ message: "Blocked due to suspicious activity" });
    }

    // Log traffic
    await TrafficLog.create({
        ip,
        userAgent: req.headers["user-agent"],
        riskScore,
        country: geo ? geo.country : "Unknown",
        actionTaken: action,
    });

    next();
};
