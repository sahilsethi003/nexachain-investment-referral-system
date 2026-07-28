const express = require('express');
const router = express.Router();
const { createInvestment, getUserInvestments } = require('../controllers/investmentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createInvestment)
  .get(protect, getUserInvestments);

module.exports = router;
