'use client'

import { useState } from 'react'

export default function WalletPage() {
  const [depositAmount, setDepositAmount] = useState('')
  const [copied, setCopied] = useState<string | null>(null)

  function copyAddress(addr: string, label: string) {
    navigator.clipboard.writeText(addr)
    setCopied(label)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div>
      {/* Balance cards */}
      <div className="grid grid-3 mb-20 fade-up">
        <div className="balance-card green">
          <div className="balance-icon green">₹</div>
          <div className="balance-label">INR Wallet</div>
          <div className="balance-value">₹24,500</div>
          <div className="balance-sub">Available to invest</div>
        </div>
        <div className="balance-card cyan">
          <div className="balance-icon cyan">₿</div>
          <div className="balance-label">Bitcoin Wallet</div>
          <div className="balance-value">0.0312 BTC</div>
          <div className="balance-sub">≈ ₹1,82,280</div>
        </div>
        <div className="balance-card yellow">
          <div className="balance-icon yellow">Ξ</div>
          <div className="balance-label">Ethereum Wallet</div>
          <div className="balance-value">0.124 ETH</div>
          <div className="balance-sub">≈ ₹38,794</div>
        </div>
      </div>

      <div className="grid grid-2 fade-up delay-1">
        {/* Deposit INR */}
        <div className="card">
          <div className="card-title">Deposit INR</div>
          <div className="card-desc">Add funds via UPI or bank transfer</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
            <div className="bank-card selected" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div className="bank-icon">📱</div>
              <div>
                <div className="bank-name">UPI / PhonePe / GPay</div>
                <div className="bank-num">Instant • Free</div>
              </div>
              <span className="badge badge-success" style={{ marginLeft: 'auto' }}>Recommended</span>
            </div>
            <div className="bank-card" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div className="bank-icon">🏦</div>
              <div>
                <div className="bank-name">NEFT / IMPS Transfer</div>
                <div className="bank-num">1–2 hours • Free</div>
              </div>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Deposit Amount</label>
            <div className="amount-input-wrap">
              <input className="amount-input" type="number" placeholder="5000"
                value={depositAmount} onChange={e => setDepositAmount(e.target.value)} />
              <span className="amount-currency">INR</span>
            </div>
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }}>Deposit Funds</button>
        </div>

        {/* Receive Crypto */}
        <div className="card">
          <div className="card-title">Receive Crypto</div>
          <div className="card-desc">Your wallet addresses for depositing crypto</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { symbol: 'BTC', icon: '₿', color: '#f7931a', label: 'Bitcoin Address', addr: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' },
              { symbol: 'ETH', icon: 'Ξ', color: '#627eea', label: 'Ethereum Address', addr: '0x742d35Cc6634C0532925a3b8D4C9D8C3C4D9e8f' },
            ].map(w => (
              <div key={w.symbol} style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <div className="coin-icon" style={{ background: w.color + '22', color: w.color, width: '28px', height: '28px', fontSize: '12px' }}>{w.icon}</div>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{w.label}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)', background: 'var(--bg-elevated)', padding: '10px', borderRadius: 'var(--radius-sm)', wordBreak: 'break-all' }}>
                  {w.addr}
                </div>
                <button className="btn btn-secondary btn-sm" style={{ marginTop: '8px', fontSize: '11px' }}
                  onClick={() => copyAddress(w.addr, w.label)}>
                  {copied === w.label ? '✓ Copied!' : '📋 Copy Address'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}