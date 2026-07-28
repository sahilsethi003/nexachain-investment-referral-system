import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3 } from 'lucide-react';

export const EarningsChart = ({ stats, roiHistory, referralHistory }) => {
  // Combine ROI and Referral history by date for visual breakdown
  const chartDataMap = {};

  if (roiHistory) {
    roiHistory.forEach((item) => {
      const dateStr = item.dateString || new Date(item.date).toLocaleDateString();
      if (!chartDataMap[dateStr]) {
        chartDataMap[dateStr] = { date: dateStr, roi: 0, referral: 0 };
      }
      chartDataMap[dateStr].roi += item.roiAmount || 0;
    });
  }

  if (referralHistory) {
    referralHistory.forEach((item) => {
      const dateStr = new Date(item.createdAt || item.date).toLocaleDateString();
      if (!chartDataMap[dateStr]) {
        chartDataMap[dateStr] = { date: dateStr, roi: 0, referral: 0 };
      }
      chartDataMap[dateStr].referral += item.incomeAmount || 0;
    });
  }

  let chartData = Object.values(chartDataMap);

  // Fallback demo chart data if fresh user
  if (chartData.length === 0) {
    chartData = [
      { date: 'Day 1', roi: 15, referral: 50 },
      { date: 'Day 2', roi: 30, referral: 80 },
      { date: 'Day 3', roi: 45, referral: 110 },
      { date: 'Day 4', roi: 60, referral: 130 },
      { date: 'Day 5', roi: 75, referral: 160 },
      { date: 'Day 6', roi: 90, referral: 190 },
      { date: 'Today', roi: 105, referral: 220 },
    ];
  }

  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BarChart3 size={22} color="#00F2FE" />
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Earnings Growth Analytics</h2>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginTop: '2px' }}>
            Comparative Daily ROI vs Multi-level Referral Income
          </p>
        </div>

        <div style={{ display: 'flex', gap: '16px', fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#10B981' }} />
            <span style={{ color: '#94A3B8' }}>Daily ROI</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#8B5CF6' }} />
            <span style={{ color: '#94A3B8' }}>Level Referral Income</span>
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="referralGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" stroke="#64748B" fontSize={12} tickLine={false} />
            <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 20, 32, 0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                color: '#FFF',
              }}
            />
            <Area type="monotone" dataKey="roi" stroke="#10B981" strokeWidth={2.5} fillOpacity={1} fill="url(#roiGradient)" name="Daily ROI ($)" />
            <Area type="monotone" dataKey="referral" stroke="#8B5CF6" strokeWidth={2.5} fillOpacity={1} fill="url(#referralGradient)" name="Level Income ($)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
