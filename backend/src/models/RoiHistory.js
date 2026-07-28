const mongoose = require('mongoose');

const roiHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    investment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Investment',
      required: true,
      index: true,
    },
    roiAmount: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    dateString: {
      type: String,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['Credited', 'Failed'],
      default: 'Credited',
    },
  },
  {
    timestamps: true,
  }
);

// Idempotency constraint: An investment can only have ONE ROI history record per dateString (YYYY-MM-DD)
roiHistorySchema.index({ investment: 1, dateString: 1 }, { unique: true });

module.exports = mongoose.model('RoiHistory', roiHistorySchema);
