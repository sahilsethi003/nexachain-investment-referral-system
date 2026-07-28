import React, { useState } from 'react';
import { History, TrendingUp, Users, Calendar, DollarSign, ArrowDownRight } from 'lucide-react';

export const Tables = ({ investments, roiHistory, referralHistory }) => {
  const [activeTab, setActiveTab] = useState('investments');

  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '28px' }}>
      {/* Navigation Tabs */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '16px',
          marginBottom: '20px',
        }}
      >
        <button
          onClick={() => setActiveTab('investments')}
          style={{
            background: activeTab === 'investments' ? 'rgba(0, 242, 254, 0.15)' : 'none',
            border: activeTab === 'investments' ? '1px solid rgba(0, 242, 254, 0.3)' : 'none',
            color: activeTab === 'investments' ? '#00F2FE' : '#94A3B8',
            padding: '8px 16px',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <History size={16} />
          Investment History ({investments?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('roi')}
          style={{
            background: activeTab === 'roi' ? 'rgba(16, 185, 129, 0.15)' : 'none',
            border: activeTab === 'roi' ? '1px solid rgba(16, 185, 129, 0.3)' : 'none',
            color: activeTab === 'roi' ? '#10B981' : '#94A3B8',
            padding: '8px 16px',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <TrendingUp size={16} />
          Daily ROI Payouts ({roiHistory?.length || 0})
        </button>

        <button
          onClick={() => setActiveTab('referrals')}
          style={{
            background: activeTab === 'referrals' ? 'rgba(139, 92, 246, 0.15)' : 'none',
            border: activeTab === 'referrals' ? '1px solid rgba(139, 92, 246, 0.3)' : 'none',
            color: activeTab === 'referrals' ? '#8B5CF6' : '#94A3B8',
            padding: '8px 16px',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Users size={16} />
          Level Income Payouts ({referralHistory?.length || 0})
        </button>
      </div>

      {/* Tab 1: Investments Table */}
      {activeTab === 'investments' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: '#64748B' }}>
                <th style={{ padding: '12px 16px' }}>Plan Name</th>
                <th style={{ padding: '12px 16px' }}>Amount</th>
                <th style={{ padding: '12px 16px' }}>Daily ROI %</th>
                <th style={{ padding: '12px 16px' }}>Start Date</th>
                <th style={{ padding: '12px 16px' }}>End Date</th>
                <th style={{ padding: '12px 16px' }}>ROI Claimed</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {investments && investments.length > 0 ? (
                investments.map((inv) => (
                  <tr key={inv._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: '#F8FAFC' }}>
                      {inv.planDetails?.planName || 'Growth Plan'}
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#00F2FE' }}>
                      ${inv.investmentAmount?.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#10B981', fontWeight: 600 }}>
                      {inv.dailyRoiPercentage}% / day
                    </td>
                    <td style={{ padding: '14px 16px', color: '#94A3B8' }}>
                      {new Date(inv.startDate).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#94A3B8' }}>
                      {new Date(inv.endDate).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#10B981', fontWeight: 600 }}>
                      ${(inv.totalRoiClaimed || 0).toFixed(2)}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span className={inv.status === 'Active' ? 'badge badge-active' : 'badge badge-completed'}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: '#64748B' }}>
                    No investments active yet. Click "+ Invest Now" to start!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: ROI History Table */}
      {activeTab === 'roi' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: '#64748B' }}>
                <th style={{ padding: '12px 16px' }}>Date</th>
                <th style={{ padding: '12px 16px' }}>ROI Amount Credited</th>
                <th style={{ padding: '12px 16px' }}>Associated Plan</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {roiHistory && roiHistory.length > 0 ? (
                roiHistory.map((item) => (
                  <tr key={item._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <td style={{ padding: '14px 16px', color: '#F8FAFC' }}>
                      {item.dateString || new Date(item.date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981' }}>
                      +${item.roiAmount?.toFixed(2)}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#94A3B8' }}>
                      {item.investment?.planDetails?.planName || 'Active Investment'} (${item.investment?.investmentAmount})
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span className="badge badge-active">{item.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '30px', color: '#64748B' }}>
                    No daily ROI history credited yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Level Referral Income Table */}
      {activeTab === 'referrals' && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: '#64748B' }}>
                <th style={{ padding: '12px 16px' }}>Date</th>
                <th style={{ padding: '12px 16px' }}>Generated By (Downline)</th>
                <th style={{ padding: '12px 16px' }}>Referral Level</th>
                <th style={{ padding: '12px 16px' }}>Income Credited</th>
                <th style={{ padding: '12px 16px' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {referralHistory && referralHistory.length > 0 ? (
                referralHistory.map((item) => (
                  <tr key={item._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <td style={{ padding: '14px 16px', color: '#94A3B8' }}>
                      {new Date(item.createdAt || item.date).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: '#F8FAFC' }}>
                      {item.fromUser?.fullName || 'Downline Member'} ({item.fromUser?.referralCode})
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span className="badge badge-level">Level {item.referralLevel}</span>
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#8B5CF6' }}>
                      +${item.incomeAmount?.toFixed(2)}
                    </td>
                    <td style={{ padding: '14px 16px', color: '#64748B', fontSize: '0.82rem' }}>
                      {item.description}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#64748B' }}>
                    No referral level earnings credited yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
