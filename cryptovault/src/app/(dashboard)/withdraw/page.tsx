'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function WithdrawPage() {
  const router = useRouter()
  const [withdrawMethod, setWithdrawMethod] = useState<'bank' | 'upi'>('bank')
  const [selectedBank, setSelectedBank] = useState(0)
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [cryptoAmount, setCryptoAmount] = useState('')
  const [selectedCrypto, setSelectedCrypto] = useState(0)

  const banks = [
    { name: 'HDFC Bank', num: 'XXXX XXXX 4521', icon: '🏦' },
    { name: 'SBI Bank', num: 'XXXX XXXX 7890', icon: '🏦' },
  ]

  const cryptos = [
    { symbol: 'BTC', icon: '₿', color: '#f7931a', name: 'Bitcoin', balance: '0.0312 BTC' },
    { symbol: 'ETH', icon: 'Ξ', color: '#627eea', name: 'Ethereum', balance: '0.124 ETH' },
  ]

  return (
    <div>
      <div className="alert alert-warning fade-up">
        ⚠️ KYC verification required for withdrawals over ₹10,000 per day.
        <span
          style={{ marginLeft: 'auto', cursor: 'pointer', textDecoration: 'underline', whiteSpace: 'nowrap' }}
          onClick={() => router.push('/kyc')}
        >
          Complete KYC →
        </span>
      </div>

      <div className="grid grid-2 fade-up delay-1">
        {/* INR Withdraw */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: '20px' }}>Withdraw INR</div>

          <div className="withdraw-tabs">
            <div className={`withdraw-tab ${withdrawMethod === 'bank' ? 'active' : ''}`} onClick={() => setWithdrawMethod('bank')}>Bank Transfer</div>
            <div className={`withdraw-tab ${withdrawMethod === 'upi' ? 'active' : ''}`} onClick={() => setWithdrawMethod('upi')}>UPI</div>
          </div>

          {withdrawMethod === 'bank' ? (
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>Select bank account</div>
              {banks.map((bank, i) => (
                <div key={i} className={`bank-card ${selectedBank === i ? 'selected' : ''}`} onClick={() => setSelectedBank(i)}>
                  <div className="bank-icon">{bank.icon}</div>
                  <div className="bank-info">
                    <div className="bank-name">{bank.name}</div>
                    <div className="bank-num">{bank.num}</div>
                  </div>
                  {selectedBank === i && (
                    <svg width="16" height="16" fill="none" stroke="var(--accent-green)" strokeWidth="2.5" viewBox="0 0 24 24" style={{ marginLeft: 'auto' }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
              ))}
              <div className="add-bank-btn">
                <span>+ Add new bank account</span>
              </div>
            </div>
          ) : (
            <div className="form-group">
              <label className="form-label">UPI ID</label>
              <input className="form-input" type="text" placeholder="yourname@upi" />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Amount</label>
            <div className="amount-input-wrap">
              <input className="amount-input" type="number" placeholder="Enter amount"
                value={withdrawAmount} onChange={e => setWithdrawAmount(e.target.value)} />
              <span className="amount-currency">INR</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', marginBottom: '20px' }}>
            {[1000, 5000, 10000].map(v => (
              <button key={v} className="btn btn-secondary btn-sm" onClick={() => setWithdrawAmount(String(v))}>
                ₹{v / 1000}K
              </button>
            ))}
            <button className="btn btn-secondary btn-sm" onClick={() => setWithdrawAmount('24500')}>Max</button>
          </div>

          <div className="order-summary" style={{ marginBottom: '20px' }}>
            <div className="order-row"><span className="label">Available Balance</span><span className="value text-green">₹24,500</span></div>
            <div className="order-row"><span className="label">Processing Time</span><span className="value">1–2 business days</span></div>
            <div className="order-row"><span className="label">Withdrawal Fee</span><span className="value">₹0 (Free)</span></div>
          </div>

          <button className="btn btn-primary" style={{ width: '100%' }}>Request Withdrawal</button>
        </div>

        {/* Crypto Withdraw */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: '20px' }}>Withdraw Crypto</div>
          <div className="form-group">
            <label className="form-label">Select Coin</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {cryptos.map((c, i) => (
                <div key={i}
                  className={`bank-card ${selectedCrypto === i ? 'selected' : ''}`}
                  style={{ borderRadius: 'var(--radius-md)' }}
                  onClick={() => setSelectedCrypto(i)}
                >
                  <div className="coin-icon" style={{ background: c.color + '22', color: c.color, width: '36px', height: '36px', fontSize: '14px' }}>{c.icon}</div>
                  <div className="bank-info">
                    <div className="bank-name">{c.name} ({c.symbol})</div>
                    <div className="bank-num">Balance: {c.balance}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Wallet Address</label>
            <input className="form-input" type="text" placeholder="Enter destination wallet address" />
          </div>

          <div className="form-group">
            <label className="form-label">Amount</label>
            <div className="amount-input-wrap">
              <input className="amount-input" type="number" placeholder="0.001"
                value={cryptoAmount} onChange={e => setCryptoAmount(e.target.value)} />
              <span className="amount-currency">{cryptos[selectedCrypto].symbol}</span>
            </div>
          </div>

          <div className="order-summary" style={{ marginBottom: '20px' }}>
            <div className="order-row"><span className="label">Network Fee</span><span className="value">~0.0001 BTC</span></div>
            <div className="order-row"><span className="label">You&apos;ll receive</span><span className="value text-green">≈ 0.0009 BTC</span></div>
            <div className="order-row"><span className="label">Est. Time</span><span className="value">~30 mins</span></div>
          </div>

          <button className="btn" style={{ width: '100%', padding: '15px', fontSize: '15px', background: 'linear-gradient(135deg,#00c8ff,#0088bb)', color: '#080b12', boxShadow: '0 4px 20px rgba(0,200,255,0.2)' }}>
            Withdraw Crypto
          </button>
        </div>
      </div>
    </div>
  )
}