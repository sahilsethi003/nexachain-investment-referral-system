const cron = require('node-cron');
const { processDailyRoi } = require('../services/roiService');

/**
 * Initializes automated Cron Scheduler
 */
const initCronJobs = () => {
  // Cron schedule: '0 0 * * *' -> Daily at midnight (12:00 AM)
  cron.schedule('0 0 * * *', async () => {
    console.log('[Cron Job] Automated 12:00 AM Daily ROI Cron Triggered');
    try {
      const summary = await processDailyRoi();
      console.log('[Cron Job] Daily ROI execution successful:', summary);
    } catch (error) {
      console.error('[Cron Job Error] Failed to execute daily ROI cron:', error.message);
    }
  });

  console.log('[Cron Job] Automated Daily ROI Scheduler initialized (Schedule: Every day at 12:00 AM)');
};

module.exports = initCronJobs;
