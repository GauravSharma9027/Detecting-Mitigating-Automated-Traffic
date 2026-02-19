module.exports = (req, res, next) => {
    const agent = req.headers["user-agent"] || "";

    const suspiciousPatterns = ["bot", "crawler", "headless", "curl", "python"];

    req.suspiciousAgent = suspiciousPatterns.some((pattern) =>
        agent.toLowerCase().includes(pattern)
    );

    next();
};
