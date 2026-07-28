import React, { useState, useEffect, useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { StatCards } from './components/StatCards';
import { InvestmentModal } from './components/InvestmentModal';
import { ReferralTree } from './components/ReferralTree';
import { Tables } from './components/Tables';
import { EarningsChart } from './components/EarningsChart';
import { AuthModals } from './components/AuthModals';
import { ShieldCheck, RefreshCw, Zap, CheckCircle2 } from 'lucide-react';

const DashboardContent = () => {
  const { user, token, API_BASE_URL, refreshUserData } = useContext(AuthContext);

  const [stats, setStats] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [roiHistory, setRoiHistory] = useState([]);
  const [referralHistory, setReferralHistory] = useState([]);
  const [treeData, setTreeData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const fetchDashboardData = async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      // 1. Fetch Stats & Dashboard Summary
      const statsRes = await fetch(`${API_BASE_URL}/dashboard/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const statsData = await statsRes.json();
      if (statsData.success) {
        setStats(statsData.stats);
      }

      // 2. Fetch User Investments
      const invRes = await fetch(`${API_BASE_URL}/investments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const invData = await invRes.json();
      if (invData.success) {
        setInvestments(invData.investments);
      }

      // 3. Fetch ROI History Payouts
      const roiRes = await fetch(`${API_BASE_URL}/roi/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const roiData = await roiRes.json();
      if (roiData.success) {
        setRoiHistory(roiData.history);
      }

      // 4. Fetch Referral Level Income History
      const refRes = await fetch(`${API_BASE_URL}/referrals/history`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const refData = await refRes.json();
      if (refData.success) {
        setReferralHistory(refData.history);
      }

      // 5. Fetch Referral Hierarchy Tree
      const treeRes = await fetch(`${API_BASE_URL}/referrals/tree`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const treeDataRes = await treeRes.json();
      if (treeDataRes.success) {
        setTreeData(treeDataRes.tree);
      }
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [token]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleTriggerCron = async () => {
    try {
      showToast('Running 12 AM Automated Daily ROI Engine...');
      const res = await fetch(`${API_BASE_URL}/cron/trigger-roi`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        const { processedCount, skippedCount, totalRoiDistributed } = data.summary;
        showToast(`ROI Engine Done! Processed: ${processedCount}, Skipped (Idempotent): ${skippedCount}, Credited: $${totalRoiDistributed}`);
        refreshUserData();
        fetchDashboardData();
      } else {
        showToast(`Cron trigger message: ${data.message}`);
      }
    } catch (err) {
      showToast(`Cron failed: ${err.message}`);
    }
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px 40px 20px' }}>
      <Navbar
        onOpenInvestModal={() => setIsInvestModalOpen(true)}
        onTriggerCron={handleTriggerCron}
        onSwitchUserClick={() => setIsAuthModalOpen(true)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 2000,
            background: 'rgba(15, 20, 32, 0.95)',
            border: '1px solid #00F2FE',
            borderRadius: '12px',
            padding: '14px 20px',
            color: '#FFF',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 0 20px rgba(0, 242, 254, 0.3)',
            fontSize: '0.9rem',
          }}
        >
          <CheckCircle2 size={20} color="#00F2FE" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      {!user ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '80px 20px', marginTop: '40px' }}>
          <ShieldCheck size={56} color="#00F2FE" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '10px' }}>Welcome to NEXACHAIN AI</h2>
          <p style={{ color: '#94A3B8', maxWidth: '500px', margin: '0 auto 28px auto', fontSize: '0.95rem' }}>
            Next-generation investment platform with automated daily ROI processing and 5-tier level referral income distribution.
          </p>
          <button onClick={() => setIsAuthModalOpen(true)} className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
            Select Demo Account or Register
          </button>
        </div>
      ) : (
        <>
          {/* Refresh Banner */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F8FAFC' }}>
                Welcome back, {user.fullName}!
              </h2>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                Referral Code: <strong style={{ color: '#00F2FE' }}>{user.referralCode}</strong> • Account Status:{' '}
                <span className="badge badge-active">{user.accountStatus}</span>
              </p>
            </div>
            <button onClick={fetchDashboardData} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
              <RefreshCw size={15} className={loading ? 'spin' : ''} />
              <span>Refresh Stats</span>
            </button>
          </div>

          {/* Metric Cards */}
          <StatCards stats={stats} />

          {/* Analytics Chart */}
          <EarningsChart stats={stats} roiHistory={roiHistory} referralHistory={referralHistory} />

          {/* Interactive 5-Level Referral Tree */}
          <ReferralTree treeData={treeData} currentUser={user} />

          {/* Data Tables Container */}
          <Tables investments={investments} roiHistory={roiHistory} referralHistory={referralHistory} />
        </>
      )}

      {/* Modals */}
      <InvestmentModal
        isOpen={isInvestModalOpen}
        onClose={() => setIsInvestModalOpen(false)}
        onSuccess={() => {
          showToast('Investment plan activated! Multi-level referral commission credited to upline sponsors.');
          refreshUserData();
          fetchDashboardData();
        }}
      />

      <AuthModals isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  );
}
