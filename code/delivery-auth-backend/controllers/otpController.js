const jwt = require('jsonwebtoken');
const otpService = require('../services/otpService');
const Order = require('../models/Order');
const { validationResult } = require('express-validator');

exports.generateOTP = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { orderId } = req.body;

  try {
    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    if (order.status === 'delivered') {
      return res.status(400).json({ error: 'Order already delivered' });
    }

    const otp = await otpService.generateOTP(orderId);
    
    // TODO: Integrate SMS/Email provider here (e.g., Twilio, AWS SNS)
    // We return the OTP in the response here strictly for testing.
    return res.status(200).json({ message: 'OTP generated successfully', otp });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error', details: error.message });
  }
};

exports.verifyOTP = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { orderId, otp } = req.body;

  try {
    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.status === 'delivered') {
      return res.status(400).json({ error: 'Order already delivered' });
    }

    // This will throw if invalid, expired, or already used
    await otpService.verifyOTP(orderId, otp);

    // If OTP is valid, mark order as delivered
    order.status = 'delivered';
    order.deliveredAt = new Date();
    await order.save();

    // Return a JWT delivery token that proves successful verification
    const deliveryToken = jwt.sign(
      { orderId, status: 'delivered', verifiedVia: 'otp' },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(200).json({ message: 'OTP verified, order delivered', deliveryToken });
  } catch (error) {
    // Return appropriate 400 status for validation failures thrown by the service
    return res.status(400).json({ error: error.message });
  }
};
