import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { X, Lock, Mail, User, Phone, Tag, ShieldCheck, ArrowRight } from 'lucide-react';

export const AuthModals = ({ isOpen, onClose }) => {
  const { login, register } = useContext(AuthContext);

  const [mode, setMode] = useState('demo'); // 'demo' | 'login' | 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  // Pre-configured demo accounts created by seed script
  const demoAccounts = [
    { name: 'Nexachain Founder (Root)', email: 'leader@nexachain.ai', pass: 'password123', code: 'NEXA-LEADER', level: 'Root Sponsor' },
    { name: 'Alice Smith (Level 1)', email: 'alice@nexachain.ai', pass: 'password123', code: 'NEXA-ALICE', level: 'Level 1 Downline' },
    { name: 'Bob Johnson (Level 1)', email: 'bob@nexachain.ai', pass: 'password123', code: 'NEXA-BOB', level: 'Level 1 Downline' },
    { name: 'Charlie Davis (Level 2)', email: 'charlie@nexachain.ai', pass: 'password123', code: 'NEXA-CHARLIE', level: 'Level 2 Downline' },
    { name: 'David Miller (Level 3)', email: 'david@nexachain.ai', pass: 'password123', code: 'NEXA-DAVID', level: 'Level 3 Downline' },
  ];

  const handleDemoLogin = async (account) => {
    setError('');
    setLoading(true);
    try {
      await login(account.email, account.pass);
      onClose();
    } catch (err) {
      setError(err.message || 'Demo login failed. Make sure backend is running and seeded.');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({
        fullName,
        email,
        mobileNumber,
        password,
        referralCode: referralCode.trim() || undefined,
      });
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
      <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '28px', position: 'relative' }}>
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

        {/* Mode Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
          <button
            onClick={() => { setMode('demo'); setError(''); }}
            style={{
              background: mode === 'demo' ? 'rgba(0, 242, 254, 0.15)' : 'none',
              border: mode === 'demo' ? '1px solid rgba(0, 242, 254, 0.3)' : 'none',
              color: mode === 'demo' ? '#00F2FE' : '#94A3B8',
              padding: '6px 14px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            ⚡ Demo Accounts
          </button>
          <button
            onClick={() => { setMode('login'); setError(''); }}
            style={{
              background: mode === 'login' ? 'rgba(79, 172, 254, 0.15)' : 'none',
              border: mode === 'login' ? '1px solid rgba(79, 172, 254, 0.3)' : 'none',
              color: mode === 'login' ? '#4FACFE' : '#94A3B8',
              padding: '6px 14px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            Login
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            style={{
              background: mode === 'register' ? 'rgba(139, 92, 246, 0.15)' : 'none',
              border: mode === 'register' ? '1px solid rgba(139, 92, 246, 0.3)' : 'none',
              color: mode === 'register' ? '#8B5CF6' : '#94A3B8',
              padding: '6px 14px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            Register
          </button>
        </div>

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

        {/* Demo Accounts List */}
        {mode === 'demo' && (
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>Select Pre-Seeded Demo User</h3>
            <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginBottom: '16px' }}>
              Instantly test multi-tier referral trees and daily ROI payouts across different downline levels.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {demoAccounts.map((acc, idx) => (
                <div
                  key={idx}
                  onClick={() => handleDemoLogin(acc)}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#00F2FE')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-color)')}
                >
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#F8FAFC' }}>{acc.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748B' }}>{acc.email} • Code: {acc.code}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#00F2FE', fontSize: '0.8rem', fontWeight: 600 }}>
                    <span>Login</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Login Form */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Login to Account</h3>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Email Address</label>
              <input type="email" className="glass-input" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="user@nexachain.ai" />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Password</label>
              <input type="password" className="glass-input" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? 'Logging in...' : 'Sign In'}
            </button>
          </form>
        )}

        {/* Register Form */}
        {mode === 'register' && (
          <form onSubmit={handleRegisterSubmit}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Create New Account</h3>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Full Name</label>
              <input type="text" className="glass-input" value={fullName} onChange={(e) => setFullName(e.target.value)} required placeholder="Satoshi Nakamoto" />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Email Address</label>
              <input type="email" className="glass-input" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="satoshi@nexachain.ai" />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Mobile Number</label>
              <input type="text" className="glass-input" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required placeholder="+919876543210" />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Referral Code (Optional)</label>
              <input type="text" className="glass-input" value={referralCode} onChange={(e) => setReferralCode(e.target.value)} placeholder="e.g. NEXA-LEADER" />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>Password</label>
              <input type="password" className="glass-input" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? 'Creating Account...' : 'Register Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
