const User = require('../models/User');
const ReferralIncome = require('../models/ReferralIncome');

// Referral level percentage distribution configuration
const LEVEL_PERCENTAGES = {
  1: 5.0, // Level 1: 5%
  2: 3.0, // Level 2: 3%
  3: 2.0, // Level 3: 2%
  4: 1.0, // Level 4: 1%
  5: 0.5, // Level 5: 0.5%
};

const MAX_LEVELS = 5;

/**
 * Distributes multi-level referral commission when a downline user makes an investment.
 * @param {string} sourceUserId - The ID of the user who made the investment.
 * @param {number} investmentAmount - Amount invested.
 * @param {string} investmentId - The ID of the associated investment.
 */
const distributeReferralIncome = async (sourceUserId, investmentAmount, investmentId) => {
  try {
    let currentUserId = sourceUserId;
    const sourceUser = await User.findById(sourceUserId);

    if (!sourceUser) {
      throw new Error('Source user not found for referral income distribution');
    }

    let level = 1;
    const transactions = [];

    while (level <= MAX_LEVELS) {
      // Find the direct parent of current user
      const currentUserObj = await User.findById(currentUserId).select('referredBy');
      if (!currentUserObj || !currentUserObj.referredBy) {
        // Break early if hierarchy ends (no parent)
        break;
      }

      const parentUser = await User.findById(currentUserObj.referredBy);
      if (!parentUser) {
        break;
      }

      const commissionPercentage = LEVEL_PERCENTAGES[level] || 0;
      if (commissionPercentage > 0) {
        const incomeAmount = (investmentAmount * commissionPercentage) / 100;

        // Atomically update parent user wallet balance and total level income earned
        await User.findByIdAndUpdate(parentUser._id, {
          $inc: {
            walletBalance: incomeAmount,
            totalLevelIncomeEarned: incomeAmount,
          },
        });

        // Store referral income history record
        const incomeRecord = await ReferralIncome.create({
          user: parentUser._id,
          fromUser: sourceUser._id,
          investment: investmentId,
          referralLevel: level,
          incomeAmount: incomeAmount,
          description: `Level ${level} referral commission (${commissionPercentage}%) from ${sourceUser.fullName} on investment of $${investmentAmount}`,
        });

        transactions.push(incomeRecord);
      }

      // Move up to parent user for next level calculation
      currentUserId = parentUser._id;
      level++;
    }

    return {
      success: true,
      levelsProcessed: level - 1,
      totalCommissionRecords: transactions.length,
      transactions,
    };
  } catch (error) {
    console.error(`[Referral Service Error] ${error.message}`);
    throw error;
  }
};

module.exports = {
  distributeReferralIncome,
  LEVEL_PERCENTAGES,
};
