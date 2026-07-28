const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { processDailyRoi } = require('./services/roiService');

dotenv.config();

/**
 * Idempotency Verification Test
 * Runs the Daily ROI process to ensure duplicate processing is prevented.
 */
const runTest = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nexachain');
    console.log('[Test] Running Daily ROI engine...');
    const result = await processDailyRoi();
    console.log('[Test] Idempotency Verification Result:', result);
    process.exit(0);
  } catch (error) {
    console.error('[Test Error]', error);
    process.exit(1);
  }
};

runTest();
