const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'nexachain_super_secret_jwt_key_2026_investments', {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

// Helper to generate random Referral Code (e.g. NEXA-A82F1)
const generateReferralCode = () => {
  const randomChars = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `NEXA-${randomChars}`;
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const registerUser = async (req, res) => {
  try {
    const { fullName, email, mobileNumber, password, referralCode } = req.body;

    if (!fullName || !email || !mobileNumber || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    // Check parent referral user if referral code provided
    let referredByUser = null;
    if (referralCode) {
      referredByUser = await User.findOne({ referralCode: referralCode.trim().toUpperCase() });
      if (!referredByUser) {
        return res.status(400).json({ success: false, message: 'Invalid referral code provided' });
      }
    }

    // Generate unique referral code for new user
    let uniqueReferralCode = generateReferralCode();
    let isCodeUnique = false;
    while (!isCodeUnique) {
      const existing = await User.findOne({ referralCode: uniqueReferralCode });
      if (!existing) {
        isCodeUnique = true;
      } else {
        uniqueReferralCode = generateReferralCode();
      }
    }

    const user = await User.create({
      fullName,
      email,
      mobileNumber,
      password,
      referralCode: uniqueReferralCode,
      referredBy: referredByUser ? referredByUser._id : null,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobileNumber: user.mobileNumber,
        referralCode: user.referralCode,
        referredBy: user.referredBy,
        walletBalance: user.walletBalance,
        totalRoiEarned: user.totalRoiEarned,
        totalLevelIncomeEarned: user.totalLevelIncomeEarned,
        accountStatus: user.accountStatus,
      },
    });
  } catch (error) {
    console.error(`[Register Error] ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Authenticate user & get token
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        mobileNumber: user.mobileNumber,
        referralCode: user.referralCode,
        referredBy: user.referredBy,
        walletBalance: user.walletBalance,
        totalRoiEarned: user.totalRoiEarned,
        totalLevelIncomeEarned: user.totalLevelIncomeEarned,
        accountStatus: user.accountStatus,
      },
    });
  } catch (error) {
    console.error(`[Login Error] ${error.message}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('referredBy', 'fullName email referralCode');
    res.json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
