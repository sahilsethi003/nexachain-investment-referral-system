const express = require('express');
const router = express.Router();
const {
  getDirectReferrals,
  getReferralTree,
  getReferralIncomeHistory,
} = require('../controllers/referralController');
const { protect } = require('../middleware/authMiddleware');

router.get('/direct', protect, getDirectReferrals);
router.get('/tree', protect, getReferralTree);
router.get('/history', protect, getReferralIncomeHistory);

module.exports = router;
