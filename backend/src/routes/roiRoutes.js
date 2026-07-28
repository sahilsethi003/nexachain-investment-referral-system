const express = require('express');
const router = express.Router();
const { getRoiHistory } = require('../controllers/roiController');
const { protect } = require('../middleware/authMiddleware');

router.get('/history', protect, getRoiHistory);

module.exports = router;
