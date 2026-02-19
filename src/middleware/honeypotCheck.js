module.exports = (req, res, next) => {
    // If hidden field is filled → bot detected
    if (req.body.hiddenField) {
        req.honeypotTriggered = true;
    } else {
        req.honeypotTriggered = false;
    }
    next();
};
