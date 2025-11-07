// models/Cart.js
const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: String,
  price: Number,
  quantity: {
    type: Number,
    default: 1,
    min: 1
  },
  total: Number,
  image: String
});

const cartSchema = mongoose.Schema({
  userId: {
    type: String,
    default: 'guest',
    required: true
  },
  items: [cartItemSchema],
  subTotal: {
    type: Number,
    default: 0
  },
  tax: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Method to calculate totals
cartSchema.methods.calculateTotals = function() {
  this.subTotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  this.tax = Math.round(this.subTotal * 0.1 * 100) / 100; // 10% tax
  this.total = Math.round((this.subTotal + this.tax) * 100) / 100;
};

// Pre-save middleware to calculate totals
cartSchema.pre('save', function(next) {
  this.calculateTotals();
  next();
});

module.exports = mongoose.model('Cart', cartSchema);