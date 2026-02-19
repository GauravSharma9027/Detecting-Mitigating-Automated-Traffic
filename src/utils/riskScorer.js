// Function to calculate risk score
const calculateRisk = (data) => {
    let score = 0;

    // High request count
    if (data.requestCount > 50) score += 3;

    // Honeypot triggered
    if (data.honeypot) score += 5;

    // Suspicious user agent
    if (data.suspiciousAgent) score += 2;

    return score;
};

module.exports = calculateRisk;
