const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Coupon code is required'],
      unique: true,
      uppercase: true
    },
    description: String,
    discountType: {
      type: String,
      enum: ['percentage', 'fixed'],
      required: true
    },
    discountValue: {
      type: Number,
      required: true
    },
    maxUses: Number,
    usedCount: {
      type: Number,
      default: 0
    },
    minOrderAmount: {
      type: Number,
      default: 0
    },
    expiryDate: Date,
    isActive: {
      type: Boolean,
      default: true
    },
    applicableTo: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Coupon', couponSchema);
