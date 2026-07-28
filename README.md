# NEXACHAIN AI - MERN Stack Investment & Referral Platform

**GitHub Repository**: [https://github.com/sahilsethi003/nexachain-investment-referral-system](https://github.com/sahilsethi003/nexachain-investment-referral-system)

A complete production-grade MERN stack application built for NEXACHAIN AI featuring database schema design, REST APIs, automated daily ROI processing, 5-tier level referral income distribution, and a React Dashboard UI.

---

## Technical Stack

- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, BcryptJS, Node-Cron, CORS, Dotenv
- **Frontend**: React.js (Vite), Lucide-React icons, Recharts for data visualization, Glassmorphic CSS Design System

---

## Directory Structure

```
Nexachain/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection helper
│   │   ├── controllers/     # Express API Route Controllers (Auth, Investment, Dashboard, Referral, Cron, ROI)
│   │   ├── cron/            # Node-Cron 12:00 AM Daily Scheduler
│   │   ├── middleware/      # JWT Authentication Guard Middleware
│   │   ├── models/          # Mongoose Entities (User, Investment, ReferralIncome, RoiHistory)
│   │   ├── routes/          # Express API Endpoints
│   │   ├── seed/            # Seed script creating 5-tier demo network & sample transactions
│   │   ├── services/        # Multi-level Referral & ROI business logic engines
│   │   └── server.js        # Main backend server entrypoint
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, StatCards, InvestmentModal, ReferralTree, Tables, EarningsChart, AuthModals
│   │   ├── context/         # AuthContext JWT state manager
│   │   ├── App.jsx          # Main Dashboard View
│   │   ├── index.css        # Futuristic Dark Cyberpunk Design System
│   │   └── main.jsx
│   └── package.json
├── Nexachain_AI_API.postman_collection.json # Exportable Postman API Collection
└── README.md
```

---

## 🚀 Quick Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running locally at `mongodb://127.0.0.1:27017/nexachain` (or MongoDB Atlas URI)

### 1. Backend Setup & Seeding

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# (Optional) Seed the database with mock 5-level user network and initial transactions
npm run seed

# Start backend server (runs on http://localhost:5000)
npm run dev
```

### 2. Frontend React Dashboard Setup

```bash
# Open a new terminal and navigate to frontend
cd frontend

# Install dependencies
npm install

# Start Vite React dev server (runs on http://localhost:5173)
npm run dev
```

---

## 🛠️ Key Task Implementations

### Task 1: Database Schemas (Mongoose)
1. **`User`**: Full Name, Email (unique), Mobile, Password (bcrypt hashed), Referral Code (unique NEXA-XXXX), Referred By (`ObjectId` ref), Wallet Balance, Total ROI, Total Level Income.
2. **`Investment`**: User reference, Investment Amount, Plan Details, Daily ROI %, Start/End Date, Status (`Active` / `Completed` / `Cancelled`).
3. **`ReferralIncome`**: Receiver User, Source Downline User, Level (1 to 5), Income Amount, Date, Description.
4. **`RoiHistory`**: User ref, Investment ref, ROI Amount, Date, DateString (`YYYY-MM-DD`). **Unique index on `{ investment: 1, dateString: 1 }` guarantees DB-level idempotency!**

---

### Task 2 & 3: Business Logic & REST APIs

#### 1. Multi-Level Referral Distribution (`referralService.js`)
When an investment occurs, the platform calculates referral commission up to 5 levels deep:
- **Level 1**: 5%
- **Level 2**: 3%
- **Level 3**: 2%
- **Level 4**: 1%
- **Level 5**: 0.5%

Traverses parent nodes via `referredBy`, credits `walletBalance` and `totalLevelIncomeEarned`, and creates `ReferralIncome` records.

#### 2. REST API Endpoints Overview
| Endpoint | Method | Access | Description |
|---|---|---|---|
| `/api/auth/register` | POST | Public | User registration with optional referral code |
| `/api/auth/login` | POST | Public | Authenticate user & return JWT |
| `/api/auth/me` | GET | Private | Return current user profile |
| `/api/investments` | POST | Private | Create investment & trigger level commissions |
| `/api/investments` | GET | Private | Get logged-in user investments |
| `/api/dashboard/stats` | GET | Private | Summary metrics (Investments, ROI, Level Income, Wallet) |
| `/api/referrals/direct` | GET | Private | List direct Level 1 downlines |
| `/api/referrals/tree` | GET | Private | Fetch full 5-level nested referral tree |
| `/api/referrals/history` | GET | Private | Fetch level income credit history |
| `/api/roi/history` | GET | Private | Fetch daily ROI payout history |
| `/api/cron/trigger-roi` | POST | Private | Manually trigger 12 AM ROI engine for testing |

---

### Task 5: Cron Job Scheduler & Idempotency Safeguards

Implemented with `node-cron` scheduled at **`0 0 * * *`** (12:00 AM daily).

#### Safeguards Against Duplicate Processing:
1. **Date-string Check**: Before crediting ROI for an investment, checks if `RoiHistory` already exists for today's date (`YYYY-MM-DD`).
2. **Database Unique Index**: `roiHistorySchema.index({ investment: 1, dateString: 1 }, { unique: true })`. Even if duplicate cron jobs trigger simultaneously, MongoDB rejects duplicate insertions.

---

## 💡 Assumptions Made During Development

1. **Investment Minimum**: Minimum investment amount set to $100.
2. **Referral Structure**: Level commissions trigger immediately upon investment activation to reward sponsors promptly.
3. **Plan Durations**: Default plans range from 90 to 120 days with 1.2% to 2.0% daily ROI.
4. **Currency**: All wallet values and payouts are modeled in USD.

---

## 📬 Postman Collection
Import `Nexachain_AI_API.postman_collection.json` directly into Postman. Pre-configured environment variables (`baseUrl`, `authToken`) allow testing of all authentication, investment, referral, and cron endpoints.
