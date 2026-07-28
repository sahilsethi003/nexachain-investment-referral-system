import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { X, CheckCircle, Sparkles, TrendingUp } from 'lucide-react';

export const InvestmentModal = ({ isOpen, onClose, onSuccess }) => {
  const { token, API_BASE_URL } = useContext(AuthContext);

  const [amount, setAmount] = useState('1000');
  const [selectedPlan, setSelectedPlan] = useState('Pro Growth Plan');
  const [durationDays, setDurationDays] = useState(100);
  const [dailyRoiPercentage, setDailyRoiPercentage] = useState(1.5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const numAmount = Number(amount) || 0;
  const calculatedDailyPayout = (numAmount * dailyRoiPercentage) / 100;
  const totalProjectedRoi = calculatedDailyPayout * durationDays;

  const handlePlanSelect = (planName, duration, roi) => {
    setSelectedPlan(planName);
    setDurationDays(duration);
    setDailyRoiPercentage(roi);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (numAmount < 100) {
      setError('Minimum investment amount is $100');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/investments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          investmentAmount: numAmount,
          planName: selectedPlan,
          durationDays,
          dailyRoiPercentage,
        }),
      });

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.message || 'Failed to create investment');
      }

      onSuccess();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(7, 9, 14, 0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div className="glass-panel" style={{ width: '100%', maxWidth: '540px', padding: '28px', position: 'relative' }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: '#94A3B8',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <Sparkles size={22} color="#00F2FE" />
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>New AI Investment Plan</h2>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '24px' }}>
          Activate daily automated ROI payouts with multi-level downline commissions.
        </p>

        {error && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '8px',
              backgroundColor: 'rgba(244, 63, 94, 0.15)',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              color: '#F43F5E',
              fontSize: '0.85rem',
              marginBottom: '16px',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Plan Selector Buttons */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '8px' }}>
              Select Investment Tier
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {[
                { name: 'Starter Plan', duration: 90, roi: 1.2 },
                { name: 'Pro Growth Plan', duration: 100, roi: 1.5 },
                { name: 'VIP Alpha Plan', duration: 120, roi: 2.0 },
              ].map((p, idx) => (
                <div
                  key={idx}
                  onClick={() => handlePlanSelect(p.name, p.duration, p.roi)}
                  style={{
                    padding: '12px 10px',
                    borderRadius: '10px',
                    border: selectedPlan === p.name ? '1.5px solid #00F2FE' : '1px solid var(--border-color)',
                    background: selectedPlan === p.name ? 'rgba(0, 242, 254, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: selectedPlan === p.name ? '#00F2FE' : '#F8FAFC' }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#10B981', marginTop: '4px' }}>
                    {p.roi}% / day
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: '2px' }}>{p.duration} Days</div>
                </div>
              ))}
            </div>
          </div>

          {/* Amount Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
              Investment Amount (USD, Min $100)
            </label>
            <input
              type="number"
              min="100"
              step="50"
              className="glass-input"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 1000"
              required
            />
          </div>

          {/* ROI Payout Calculation Breakdown Card */}
          <div
            style={{
              padding: '14px 18px',
              borderRadius: '12px',
              background: 'rgba(15, 20, 32, 0.9)',
              border: '1px solid var(--border-color)',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>Daily ROI Payout:</span>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#10B981' }}>
                ${calculatedDailyPayout.toFixed(2)} / day
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>Total Projected ROI ({durationDays} days):</span>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#00F2FE' }}>
                ${totalProjectedRoi.toFixed(2)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
          >
            {loading ? 'Activating Plan...' : `Activate Investment ($${numAmount})`}
          </button>
        </form>
      </div>
    </div>
  );
};
