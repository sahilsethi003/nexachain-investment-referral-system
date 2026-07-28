const Investment = require('../models/Investment');
const { distributeReferralIncome } = require('../services/referralService');

/**
 * @desc    Create a new investment and trigger referral level income distribution
 * @route   POST /api/investments
 * @access  Private
 */
const createInvestment = async (req, res) => {
  try {
    const { investmentAmount, planName, durationDays, dailyRoiPercentage } = req.body;

    const amount = Number(investmentAmount);
    if (!amount || amount < 100) {
      return res.status(400).json({ success: false, message: 'Investment amount must be at least $100' });
    }

    const duration = Number(durationDays) || 100;
    const dailyRoi = Number(dailyRoiPercentage) || 1.5;
    const name = planName || 'Standard Growth Plan';

    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + duration * 24 * 60 * 60 * 1000);

    const investment = await Investment.create({
      user: req.user._id,
      investmentAmount: amount,
      planDetails: {
        planName: name,
        durationDays: duration,
        dailyRoiPercentage: dailyRoi,
      },
      startDate,
      endDate,
      dailyRoiPercentage: dailyRoi,
      status: 'Active',
    });

    // Automatically trigger multi-level referral commission calculation for uplines!
    let referralResult = null;
    try {
      referralResult = await distributeReferralIncome(req.user._id, amount, investment._id);
    } catch (referralError) {
      console.error(`[Referral Income Trigger Error] ${referralError.message}`);
    }

    res.status(201).json({
      success: true,
      message: 'Investment created successfully',
      investment,
      referralDistribution: referralResult,
    });
  } catch (error) {
    console.error(`[Create Investment Error] ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    View investments for logged-in user
 * @route   GET /api/investments
 * @access  Private
 */
const getUserInvestments = async (req, res) => {
  try {
    const investments = await Investment.find({ user: req.user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: investments.length,
      investments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createInvestment,
  getUserInvestments,
};
