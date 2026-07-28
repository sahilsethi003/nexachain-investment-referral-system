import React, { useState } from 'react';
import { ChevronRight, ChevronDown, User, ShieldCheck, DollarSign, Layers, Copy, Check } from 'lucide-react';

const LEVEL_COMMISSIONS = {
  1: '5%',
  2: '3%',
  3: '2%',
  4: '1%',
  5: '0.5%',
};

const TreeNode = ({ node }) => {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div style={{ marginLeft: node.level > 1 ? '24px' : '0px', marginTop: '10px' }}>
      <div
        className="glass-panel"
        style={{
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderLeft: `4px solid ${
            node.level === 1 ? '#00F2FE' : node.level === 2 ? '#4FACFE' : node.level === 3 ? '#8B5CF6' : '#F59E0B'
          }`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {hasChildren ? (
            <button
              onClick={() => setExpanded(!expanded)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: 'none',
                color: '#94A3B8',
                borderRadius: '6px',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
          ) : (
            <div style={{ width: '24px' }} />
          )}

          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <User size={18} color="#94A3B8" />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#F8FAFC' }}>{node.fullName}</span>
              <span className="badge badge-level">
                Level {node.level} ({LEVEL_COMMISSIONS[node.level] || '0%'})
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '2px' }}>
              Code: <strong style={{ color: '#94A3B8' }}>{node.referralCode}</strong> • Email: {node.email}
            </div>
          </div>
        </div>

        {/* Investment & Downline Metrics */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Total Invested</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#10B981' }}>
              ${(node.totalInvested || 0).toLocaleString('en-US')}
            </div>
          </div>

          <div style={{ textAlign: 'right', minWidth: '80px' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Downlines</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#4FACFE' }}>
              {node.downlineCount || 0} Direct
            </div>
          </div>

          <span className="badge badge-active">{node.accountStatus}</span>
        </div>
      </div>

      {/* Render Subtree Children */}
      {hasChildren && expanded && (
        <div style={{ borderLeft: '1.5px dashed rgba(255, 255, 255, 0.1)', paddingLeft: '8px' }}>
          {node.children.map((childNode) => (
            <TreeNode key={childNode._id} node={childNode} />
          ))}
        </div>
      )}
    </div>
  );
};

export const ReferralTree = ({ treeData, currentUser }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    if (!currentUser?.referralCode) return;
    navigator.clipboard.writeText(currentUser.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', marginBottom: '28px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Layers size={22} color="#8B5CF6" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Interactive Referral Hierarchy Tree</h2>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginTop: '4px' }}>
            5-Level commission structure (L1: 5%, L2: 3%, L3: 2%, L4: 1%, L5: 0.5%)
          </p>
        </div>

        {/* Sponsor Code Box */}
        <div
          style={{
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            borderRadius: '12px',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.72rem', color: '#A78BFA' }}>YOUR REFERRAL CODE</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#FFF' }}>{currentUser?.referralCode}</div>
          </div>
          <button
            onClick={copyCode}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: copied ? '#10B981' : '#A78BFA',
            }}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
      </div>

      {/* Root User Node Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.15) 0%, rgba(79, 172, 254, 0.05) 100%)',
          border: '1px solid rgba(0, 242, 254, 0.3)',
          borderRadius: '12px',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ShieldCheck size={26} color="#00F2FE" />
          <div>
            <span style={{ fontSize: '1rem', fontWeight: 700, color: '#FFF' }}>{currentUser?.fullName} (You - Root)</span>
            <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Top Sponsor Node • Level 0</div>
          </div>
        </div>
        <span className="badge badge-active">Active Sponsor</span>
      </div>

      {/* Downline Tree Nodes */}
      {treeData && treeData.length > 0 ? (
        treeData.map((node) => <TreeNode key={node._id} node={node} />)
      ) : (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#64748B' }}>
          <p style={{ fontSize: '0.95rem' }}>No referrals registered under your code yet.</p>
          <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>Share your code <strong>{currentUser?.referralCode}</strong> to start earning multi-tier level income!</p>
        </div>
      )}
    </div>
  );
};
