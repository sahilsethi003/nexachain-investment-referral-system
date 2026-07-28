const User = require('../models/User');
const ReferralIncome = require('../models/ReferralIncome');
const Investment = require('../models/Investment');

/**
 * @desc    Fetch direct Level 1 referrals
 * @route   GET /api/referrals/direct
 * @access  Private
 */
const getDirectReferrals = async (req, res) => {
  try {
    const directReferrals = await User.find({ referredBy: req.user._id })
      .select('fullName email mobileNumber referralCode walletBalance totalRoiEarned createdAt accountStatus')
      .sort({ createdAt: -1 });

    // Enhance each referral with their total investment volume
    const enrichedReferrals = await Promise.all(
      directReferrals.map(async (ref) => {
        const invAgg = await Investment.aggregate([
          { $match: { user: ref._id } },
          { $group: { _id: null, total: { $sum: '$investmentAmount' } } },
        ]);
        const totalInvested = invAgg.length > 0 ? invAgg[0].total : 0;
        return {
          ...ref.toObject(),
          totalInvested,
        };
      })
    );

    res.json({
      success: true,
      count: enrichedReferrals.length,
      directReferrals: enrichedReferrals,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Recursive helper to build multi-level referral tree
 */
const buildTree = async (parentId, currentLevel = 1, maxDepth = 5) => {
  if (currentLevel > maxDepth) return [];

  const children = await User.find({ referredBy: parentId }).select(
    'fullName email referralCode createdAt walletBalance accountStatus'
  );

  const treeNodes = await Promise.all(
    children.map(async (child) => {
      const invAgg = await Investment.aggregate([
        { $match: { user: child._id } },
        { $group: { _id: null, total: { $sum: '$investmentAmount' } } },
      ]);
      const totalInvested = invAgg.length > 0 ? invAgg[0].total : 0;

      const subTree = await buildTree(child._id, currentLevel + 1, maxDepth);

      return {
        _id: child._id,
        fullName: child.fullName,
        email: child.email,
        referralCode: child.referralCode,
        createdAt: child.createdAt,
        accountStatus: child.accountStatus,
        level: currentLevel,
        totalInvested,
        downlineCount: subTree.length,
        children: subTree,
      };
    })
  );

  return treeNodes;
};

/**
 * @desc    Fetch complete multi-tier referral tree
 * @route   GET /api/referrals/tree
 * @access  Private
 */
const getReferralTree = async (req, res) => {
  try {
    const tree = await buildTree(req.user._id, 1, 5);

    res.json({
      success: true,
      user: {
        _id: req.user._id,
        fullName: req.user.fullName,
        referralCode: req.user.referralCode,
      },
      tree,
    });
  } catch (error) {
    console.error(`[Referral Tree Error] ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Fetch referral income transaction history
 * @route   GET /api/referrals/history
 * @access  Private
 */
const getReferralIncomeHistory = async (req, res) => {
  try {
    const history = await ReferralIncome.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('fromUser', 'fullName email referralCode')
      .populate('investment', 'investmentAmount planDetails');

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
  getDirectReferrals,
  getReferralTree,
  getReferralIncomeHistory,
};
