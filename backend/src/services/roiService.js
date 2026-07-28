const Investment = require('../models/Investment');
const User = require('../models/User');
const RoiHistory = require('../models/RoiHistory');

/**
 * Returns YYYY-MM-DD formatted date string
 */
const getTodayDateString = (dateObj = new Date()) => {
  return dateObj.toISOString().split('T')[0];
};

/**
 * Process Daily ROI for all Active investments.
 * Designed with strict idempotency safeguards.
 */
const processDailyRoi = async () => {
  const todayDateStr = getTodayDateString();
  const currentDate = new Date();

  console.log(`[ROI Engine] Starting daily ROI processing for date: ${todayDateStr}`);

  // Fetch all active investments
  const activeInvestments = await Investment.find({
    status: 'Active',
    startDate: { $lte: currentDate },
  });

  let processedCount = 0;
  let skippedCount = 0;
  let totalRoiDistributed = 0;
  const errors = [];

  for (const investment of activeInvestments) {
    try {
      // 1. Idempotency Check: Check if ROI already credited for this investment on today's dateString
      const existingRoi = await RoiHistory.findOne({
        investment: investment._id,
        dateString: todayDateStr,
      });

      if (existingRoi) {
        skippedCount++;
        continue; // Already processed today, skip without duplicating!
      }

      // 2. Calculate daily ROI amount
      const dailyRoiAmount = (investment.investmentAmount * investment.dailyRoiPercentage) / 100;

      // 3. Create ROI history record (Unique index on { investment, dateString } prevents race condition duplicate inserts)
      await RoiHistory.create({
        user: investment.user,
        investment: investment._id,
        roiAmount: dailyRoiAmount,
        date: currentDate,
        dateString: todayDateStr,
        status: 'Credited',
      });

      // 4. Update user's wallet balance & total ROI earned
      await User.findByIdAndUpdate(investment.user, {
        $inc: {
          walletBalance: dailyRoiAmount,
          totalRoiEarned: dailyRoiAmount,
        },
      });

      // 5. Update investment metrics
      investment.totalRoiClaimed += dailyRoiAmount;

      // Check if investment plan completed duration
      if (investment.endDate <= currentDate) {
        investment.status = 'Completed';
      }

      await investment.save();

      processedCount++;
      totalRoiDistributed += dailyRoiAmount;
    } catch (error) {
      // Handle potential duplicate key error gracefully if concurrent jobs trigger
      if (error.code === 11000) {
        skippedCount++;
      } else {
        console.error(`[ROI Engine Error] Investment ${investment._id}: ${error.message}`);
        errors.push({ investmentId: investment._id, error: error.message });
      }
    }
  }

  console.log(
    `[ROI Engine] Completed daily ROI. Processed: ${processedCount}, Skipped (Idempotent): ${skippedCount}, Distributed: $${totalRoiDistributed}`
  );

  return {
    dateString: todayDateStr,
    processedCount,
    skippedCount,
    totalRoiDistributed,
    errors,
  };
};

module.exports = {
  processDailyRoi,
  getTodayDateString,
};
