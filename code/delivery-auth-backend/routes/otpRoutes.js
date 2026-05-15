const express = require('express');
const otpController = require('../controllers/otpController');
const { validateOTPGenerate, validateOTPVerify } = require('../middlewares/validation');
const { otpRateLimiter } = require('../middlewares/rateLimiter');

const router = express.Router();

router.post('/generate', otpRateLimiter, validateOTPGenerate, otpController.generateOTP);
router.post('/verify', validateOTPVerify, otpController.verifyOTP);

module.exports = router;
