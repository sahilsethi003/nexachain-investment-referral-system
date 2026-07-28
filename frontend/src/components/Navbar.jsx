import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ShieldCheck, Wallet, LogOut, User as UserIcon, Copy, Check, Zap } from 'lucide-react';

export const Navbar = ({ onOpenInvestModal, onTriggerCron, onSwitchUserClick }) => {
  const { user, logout } = useContext(AuthContext);
  const [copied, setCopied] = React.useState(false);

  const copyReferralLink = () => {
    if (!user?.referralCode) return;
    const link = `${window.location.origin}?ref=${user.referralCode}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="glass-panel" style={{ borderRadius: '0 0 16px 16px', marginBottom: '24px', padding: '16px 28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'content',
              placeContent: 'center',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
            }}
          >
            <ShieldCheck size={26} color="#07090E" strokeWidth={2.5} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, background: 'linear-gradient(135deg, #FFF 0%, #94A3B8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              NEXACHAIN <span style={{ color: '#00F2FE', WebkitTextFillColor: 'initial' }}>AI</span>
            </h1>
            <p style={{ fontSize: '0.72rem', color: '#64748B', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Investment & Level Referral Portal
            </p>
          </div>
        </div>

        {/* Action Controls & User Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {user ? (
            <>
              {/* Wallet Balance Pill */}
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: '30px',
                  padding: '6px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Wallet size={18} color="#10B981" />
                <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Wallet:</span>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: '#10B981' }}>
                  ${(user.walletBalance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>

              {/* Copy Referral Code */}
              <button
                onClick={copyReferralLink}
                className="btn-secondary"
                style={{ fontSize: '0.85rem', padding: '8px 14px' }}
                title="Copy Referral Link"
              >
                {copied ? <Check size={16} color="#10B981" /> : <Copy size={16} color="#00F2FE" />}
                <span>{user.referralCode}</span>
              </button>

              {/* Trigger Daily ROI Engine (Demo Button) */}
              <button
                onClick={onTriggerCron}
                className="btn-secondary"
                style={{ fontSize: '0.85rem', padding: '8px 14px', borderColor: 'rgba(245, 158, 11, 0.4)', color: '#F59E0B' }}
                title="Run Daily ROI Process (Idempotent)"
              >
                <Zap size={16} color="#F59E0B" />
                <span>Run 12 AM ROI</span>
              </button>

              {/* New Investment Button */}
              <button onClick={onOpenInvestModal} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                + Invest Now
              </button>

              {/* User Avatar & Logout */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '8px' }}>
                <div
                  onClick={onSwitchUserClick}
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    border: '1px solid var(--border-color)',
                  }}
                  title="Switch User / View Demo Accounts"
                >
                  <UserIcon size={16} color="#4FACFE" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.fullName}</span>
                </div>
                <button
                  onClick={logout}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#F43F5E',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px',
                  }}
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </>
          ) : (
            <button onClick={onSwitchUserClick} className="btn-primary">
              Login / Demo Users
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
