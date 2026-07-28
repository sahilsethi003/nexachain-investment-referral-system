const express = require('express');
const router = express.Router();
const { triggerDailyRoi } = require('../controllers/cronController');
const { protect } = require('../middleware/authMiddleware');

router.post('/trigger-roi', protect, triggerDailyRoi);

module.exports = router;
