const { processDailyRoi } = require('../services/roiService');

/**
 * @desc    Manually trigger Daily ROI calculation (for testing & verification)
 * @route   POST /api/cron/trigger-roi
 * @access  Private / Admin
 */
const triggerDailyRoi = async (req, res) => {
  try {
    const summary = await processDailyRoi();
    res.json({
      success: true,
      message: 'Daily ROI engine executed successfully',
      summary,
    });
  } catch (error) {
    console.error(`[Manual ROI Cron Error] ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  triggerDailyRoi,
};
