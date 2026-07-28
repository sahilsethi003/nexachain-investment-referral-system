const mongoose = require('mongoose');

const investmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    investmentAmount: {
      type: Number,
      required: [true, 'Investment amount is required'],
      min: [100, 'Minimum investment amount is 100'],
    },
    planDetails: {
      planName: { type: String, default: 'Standard ROI Plan' },
      durationDays: { type: Number, default: 100 },
      dailyRoiPercentage: { type: Number, default: 1.5 },
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
      required: true,
    },
    dailyRoiPercentage: {
      type: Number,
      required: true,
      default: 1.5,
    },
    totalRoiClaimed: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Active', 'Completed', 'Cancelled'],
      default: 'Active',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Investment', investmentSchema);
