const RoiHistory = require('../models/RoiHistory');

/**
 * @desc    Get user's complete ROI payout history
 * @route   GET /api/roi/history
 * @access  Private
 */
const getRoiHistory = async (req, res) => {
  try {
    const history = await RoiHistory.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('investment', 'planDetails investmentAmount dailyRoiPercentage');

    res.json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getRoiHistory,
};
