const User = require('../models/User');
const Investment = require('../models/Investment');
const RoiHistory = require('../models/RoiHistory');
const ReferralIncome = require('../models/ReferralIncome');

/**
 * @desc    Fetch comprehensive dashboard metrics & recent activities
 * @route   GET /api/dashboard/stats
 * @access  Private
 */
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch refreshed user object
    const user = await User.findById(userId);

    // Aggregate total investment amount
    const investmentAgg = await Investment.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: '$investmentAmount' } } },
    ]);
    const totalInvestments = investmentAgg.length > 0 ? investmentAgg[0].total : 0;

    // Active investments count
    const activeInvestmentsCount = await Investment.countDocuments({ user: userId, status: 'Active' });

    // Direct referrals count
    const directReferralsCount = await User.countDocuments({ referredBy: userId });

    // Recent ROI History
    const recentRoiHistory = await RoiHistory.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('investment', 'planDetails investmentAmount');

    // Recent Referral Income History
    const recentReferralIncome = await ReferralIncome.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('fromUser', 'fullName email referralCode');

    res.json({
      success: true,
      stats: {
        totalInvestments,
        totalRoiEarned: user.totalRoiEarned,
        totalLevelIncomeEarned: user.totalLevelIncomeEarned,
        walletBalance: user.walletBalance,
        activeInvestmentsCount,
        directReferralsCount,
        accountStatus: user.accountStatus,
        referralCode: user.referralCode,
      },
      recentActivity: {
        recentRoiHistory,
        recentReferralIncome,
      },
    });
  } catch (error) {
    console.error(`[Dashboard Stats Error] ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDashboardStats,
};
