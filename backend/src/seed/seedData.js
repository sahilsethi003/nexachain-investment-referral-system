const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Investment = require('../models/Investment');
const ReferralIncome = require('../models/ReferralIncome');
const RoiHistory = require('../models/RoiHistory');
const { distributeReferralIncome } = require('../services/referralService');
const { processDailyRoi } = require('../services/roiService');

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nexachain');
    console.log('[Seed] Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Investment.deleteMany({});
    await ReferralIncome.deleteMany({});
    await RoiHistory.deleteMany({});
    console.log('[Seed] Cleared existing data');

    // 1. Create Top Level Leader (Root Node)
    const leader = await User.create({
      fullName: 'Nexachain Founder',
      email: 'leader@nexachain.ai',
      mobileNumber: '+919876543210',
      password: 'password123',
      referralCode: 'NEXA-LEADER',
      accountStatus: 'Active',
    });

    // 2. Create Level 1 Direct Referrals under Leader
    const alice = await User.create({
      fullName: 'Alice Smith',
      email: 'alice@nexachain.ai',
      mobileNumber: '+919876543211',
      password: 'password123',
      referralCode: 'NEXA-ALICE',
      referredBy: leader._id,
      accountStatus: 'Active',
    });

    const bob = await User.create({
      fullName: 'Bob Johnson',
      email: 'bob@nexachain.ai',
      mobileNumber: '+919876543212',
      password: 'password123',
      referralCode: 'NEXA-BOB',
      referredBy: leader._id,
      accountStatus: 'Active',
    });

    // 3. Create Level 2 Referral under Alice
    const charlie = await User.create({
      fullName: 'Charlie Davis',
      email: 'charlie@nexachain.ai',
      mobileNumber: '+919876543213',
      password: 'password123',
      referralCode: 'NEXA-CHARLIE',
      referredBy: alice._id,
      accountStatus: 'Active',
    });

    // 4. Create Level 3 Referral under Charlie
    const david = await User.create({
      fullName: 'David Miller',
      email: 'david@nexachain.ai',
      mobileNumber: '+919876543214',
      password: 'password123',
      referralCode: 'NEXA-DAVID',
      referredBy: charlie._id,
      accountStatus: 'Active',
    });

    console.log('[Seed] Created 5-tier user network hierarchy');

    // 5. Create Investments & trigger multi-level commission payouts
    const inv1 = await Investment.create({
      user: leader._id,
      investmentAmount: 5000,
      planDetails: { planName: 'VIP Alpha Plan', durationDays: 100, dailyRoiPercentage: 2.0 },
      startDate: new Date(),
      endDate: new Date(Date.now() + 100 * 86400000),
      dailyRoiPercentage: 2.0,
    });

    const inv2 = await Investment.create({
      user: alice._id,
      investmentAmount: 2000,
      planDetails: { planName: 'Pro Tier Plan', durationDays: 100, dailyRoiPercentage: 1.5 },
      startDate: new Date(),
      endDate: new Date(Date.now() + 100 * 86400000),
      dailyRoiPercentage: 1.5,
    });
    await distributeReferralIncome(alice._id, 2000, inv2._id);

    const inv3 = await Investment.create({
      user: charlie._id,
      investmentAmount: 1500,
      planDetails: { planName: 'Pro Tier Plan', durationDays: 100, dailyRoiPercentage: 1.5 },
      startDate: new Date(),
      endDate: new Date(Date.now() + 100 * 86400000),
      dailyRoiPercentage: 1.5,
    });
    await distributeReferralIncome(charlie._id, 1500, inv3._id);

    const inv4 = await Investment.create({
      user: david._id,
      investmentAmount: 1000,
      planDetails: { planName: 'Starter Growth Plan', durationDays: 100, dailyRoiPercentage: 1.2 },
      startDate: new Date(),
      endDate: new Date(Date.now() + 100 * 86400000),
      dailyRoiPercentage: 1.2,
    });
    await distributeReferralIncome(david._id, 1000, inv4._id);

    console.log('[Seed] Created investments and distributed multi-level referral commissions');

    // 6. Run Daily ROI Calculation engine
    await processDailyRoi();
    console.log('[Seed] Daily ROI processing completed');

    console.log('[Seed] Database seeding successful!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error] ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
