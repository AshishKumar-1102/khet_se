const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const DeliveryOTP = require('../models/DeliveryOTP');

exports.generateOTP = async (orderId) => {
  // Generate 6 digit numeric OTP securely
  const otpPlain = crypto.randomInt(100000, 999999).toString();
  
  // Hash the OTP using bcryptjs before storing to DB
  const salt = await bcrypt.genSalt(10);
  const otpHash = await bcrypt.hash(otpPlain, salt);
  
  // Calculate expiry timestamp (default 5 mins)
  const expiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES || 5);
  const expiresAt = new Date(Date.now() + expiryMinutes * 60000);
  
  // Save OTP document
  const otpRecord = new DeliveryOTP({
    orderId,
    otp: otpHash,
    expiresAt
  });
  await otpRecord.save();
  
  // Return plain OTP to the controller so it can be sent via SMS/Email.
  // We NEVER return the hash.
  return otpPlain;
};

exports.verifyOTP = async (orderId, inputOtp) => {
  // Retrieve the most recent OTP attempt for this order
  const otpRecord = await DeliveryOTP.findOne({ orderId }).sort({ createdAt: -1 });
  
  if (!otpRecord) {
    throw new Error('OTP not found for this order');
  }
  
  if (otpRecord.used) {
    throw new Error('OTP has already been used');
  }
  
  if (new Date() > otpRecord.expiresAt) {
    throw new Error('OTP has expired');
  }
  
  // Compare the plaintext input against the stored hash
  const isMatch = await bcrypt.compare(inputOtp.toString(), otpRecord.otp);
  if (!isMatch) {
    throw new Error('Invalid OTP');
  }
  
  // Invalidate OTP after successful use
  otpRecord.used = true;
  await otpRecord.save();
  
  return true;
};
