const mongoose = require('mongoose');

const DeliveryOTPSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  otp: { type: String, required: true }, // Stored as bcrypt hash
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('DeliveryOTP', DeliveryOTPSchema);
