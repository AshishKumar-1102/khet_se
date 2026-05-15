const { body } = require('express-validator');

exports.validateOTPGenerate = [
  body('orderId').notEmpty().withMessage('orderId is required').isString()
];

exports.validateOTPVerify = [
  body('orderId').notEmpty().withMessage('orderId is required').isString(),
  body('otp').notEmpty().withMessage('otp is required').isLength({ min: 6, max: 6 }).withMessage('otp must be exactly 6 digits')
];

