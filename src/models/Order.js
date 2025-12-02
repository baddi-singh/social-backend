// backend/src/models/Order.js
const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Types.ObjectId, ref: 'User' },
  customerName: String,
  items: [{ name: String, qty: Number, price: Number }],
  measurements: { type: Map, of: String },
  category: String,
  status: { type: String, default: 'Received' },
  courier: { awb: String, provider: String },
  payment: { amount: Number, currency: String, paid: Boolean, paymentIntentId: String },
  images: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
