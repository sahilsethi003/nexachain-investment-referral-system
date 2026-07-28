import React from 'react';
import { DollarSign, TrendingUp, Users, Wallet, ArrowUpRight } from 'lucide-react';

export const StatCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Investments',
      value: `$${(stats?.totalInvestments || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: `${stats?.activeInvestmentsCount || 0} Active Plans`,
      icon: DollarSign,
      color: '#00F2FE',
      bgGlow: 'rgba(0, 242, 254, 0.15)',
    },
    {
      title: 'Total ROI Earned',
      value: `$${(stats?.totalRoiEarned || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: 'Daily Automated Payouts',
      icon: TrendingUp,
      color: '#10B981',
      bgGlow: 'rgba(16, 185, 129, 0.15)',
    },
    {
      title: 'Total Level Income',
      value: `$${(stats?.totalLevelIncomeEarned || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: `${stats?.directReferralsCount || 0} Direct Downlines`,
      icon: Users,
      color: '#8B5CF6',
      bgGlow: 'rgba(139, 92, 246, 0.15)',
    },
    {
      title: 'Spendable Wallet Balance',
      value: `$${(stats?.walletBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
      subtitle: 'Available for Payout',
      icon: Wallet,
      color: '#F59E0B',
      bgGlow: 'rgba(245, 158, 11, 0.15)',
    },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '28px' }}>
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="glass-panel"
            style={{
              padding: '22px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ fontSize: '0.88rem', color: '#94A3B8', fontWeight: 500 }}>{card.title}</span>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: card.bgGlow,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1px solid ${card.color}40`,
                }}
              >
                <Icon size={20} color={card.color} />
              </div>
            </div>
            <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '6px', fontFamily: 'Outfit, sans-serif' }}>
              {card.value}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: card.color }}>
              <ArrowUpRight size={14} />
              <span>{card.subtitle}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
