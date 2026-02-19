const express = require("express");
const router = express.Router();

const honeypotCheck = require("../middleware/honeypotCheck");
const userAgentCheck = require("../middleware/userAgentCheck");
const riskEngine = require("../middleware/riskEngine");

const { submitForm } = require("../controllers/trafficController");

// Apply middlewares in correct order
router.post(
    "/submit",
    honeypotCheck,
    userAgentCheck,
    riskEngine,
    submitForm
);

module.exports = router;
