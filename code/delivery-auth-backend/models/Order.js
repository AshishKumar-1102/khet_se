const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerId: { type: String, required: true },
  deliveryAgentId: { type: String },
  status: { 
    type: String, 
    enum: ['pending', 'dispatched', 'delivered', 'failed'], 
    default: 'pending' 
  },
  deliveredAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
