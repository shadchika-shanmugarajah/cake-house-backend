const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    transactionType: {
      type: String,
      enum: ['credit', 'debit'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    description: String,
    transactionDate: {
      type: Date,
      default: Date.now
    },
    refundDetails: {
      refundDate: Date,
      refundAmount: Number,
      refundStatus: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
