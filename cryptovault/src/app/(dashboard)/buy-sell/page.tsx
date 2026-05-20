'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const coins = [
  { symbol: 'BTC', icon: '₿', color: '#f7931a', name: 'Bitcoin', price: '₹58,42,310', priceNum: 5842310, change24h: '+2.4%', change7d: '+5.1%', cap: '₹11.2T', up: true },
  { symbol: 'ETH', icon: 'Ξ', color: '#627eea', name: 'Ethereum', price: '₹3,12,850', priceNum: 312850, change24h: '+1.8%', change7d: '+3.2%', cap: '₹3.8T', up: true },
  { symbol: 'SOL', icon: '◎', color: '#00e5a0', name: 'Solana', price: '₹12,640', priceNum: 12640, change24h: '-0.6%', change7d: '+7.8%', cap: '₹580B', up: false },
  { symbol: 'AVAX', icon: 'Av', color: '#e84142', name: 'Avalanche', price: '₹2,840', priceNum: 2840, change24h: '+3.1%', change7d: '-1.4%', cap: '₹118B', up: true },
]

export default function BuySellPage() {
  const router = useRouter()
  const [tradeTab, setTradeTab] = useState<'buy' | 'sell'>('buy')
  const [selectedCoin, setSelectedCoin] = useState(coins[0])
  const [amount, setAmountState] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const amountNum = parseFloat(amount) || 0
  const fee = amountNum * 0.001
  const total = amountNum + fee
  const recvAmount = amountNum > 0 ? (amountNum / selectedCoin.priceNum).toFixed(8) : '0.00000000'

  function handleTrade() {
    if (!amountNum) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
        setAmountState('')
      }, 2000)
    }, 1200)
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '20px' }}>
      {/* LEFT: market list */}
      <div className="card fade-up">
        <div className="section-title mb-16">Market</div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <input type="text" placeholder="Search coins..." className="form-input" style={{ maxWidth: '260px', padding: '10px 14px' }} />
          <button className="btn btn-secondary btn-sm">All</button>
          <button className="btn btn-secondary btn-sm">Top 10</button>
          <button className="btn btn-secondary btn-sm">Trending</button>
        </div>
        <table className="coins-table">
          <thead>
            <tr>
              <th>Coin</th><th>Price (INR)</th><th>24h</th><th>7d</th><th>Market Cap</th><th></th>
            </tr>
          </thead>
          <tbody>
            {coins.map(coin => (
              <tr key={coin.symbol} onClick={() => setSelectedCoin(coin)} style={{ cursor: 'pointer' }}>
                <td>
                  <div className="coin-cell">
                    <div className="coin-icon" style={{ background: coin.color + '22', color: coin.color }}>{coin.icon}</div>
                    <div>
                      <div className="coin-full-name">{coin.name}</div>
                      <div className="coin-symbol">{coin.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="price-cell">{coin.price}</td>
                <td><span className={`ticker-change ${coin.up ? 'up' : 'down'}`}>{coin.change24h}</span></td>
                <td><span className={`ticker-change ${coin.change7d.startsWith('+') ? 'up' : 'down'}`}>{coin.change7d}</span></td>
                <td className="amount-cell">{coin.cap}</td>
                <td>
                  <button className="btn btn-primary" style={{ padding: '6px 14px', fontSize: '12px' }}
                    onClick={e => { e.stopPropagation(); setSelectedCoin(coin); setTradeTab('buy') }}>
                    Buy
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RIGHT: order panel */}
      <div className="card fade-up delay-1" style={{ alignSelf: 'start', position: 'sticky', top: '84px' }}>
        {/* Buy/Sell tabs */}
        <div className="trade-tabs">
          <div className={`trade-tab buy ${tradeTab === 'buy' ? 'active' : ''}`} onClick={() => setTradeTab('buy')}>Buy</div>
          <div className={`trade-tab sell ${tradeTab === 'sell' ? 'active' : ''}`} onClick={() => setTradeTab('sell')}>Sell</div>
        </div>

        {/* Selected coin */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
          <div className="coin-icon" style={{ background: selectedCoin.color + '22', color: selectedCoin.color, width: '38px', height: '38px' }}>{selectedCoin.icon}</div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{selectedCoin.name}</div>
            <div className="mono small text-muted">{selectedCoin.price} / {selectedCoin.symbol}</div>
          </div>
        </div>

        {/* Amount input */}
        <div className="form-group">
          <label className="form-label">Amount (INR)</label>
          <div className="amount-input-wrap">
            <input className="amount-input" type="number" placeholder="1000" value={amount}
              onChange={e => setAmountState(e.target.value)} />
            <span className="amount-currency">INR</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
          {[500, 1000, 5000, 10000].map(v => (
            <button key={v} className="btn btn-secondary btn-sm" onClick={() => setAmountState(String(v))}>
              ₹{v >= 1000 ? v / 1000 + 'K' : v}
            </button>
          ))}
        </div>

        <div className="conversion-line">
          You&apos;ll receive <span>≈ {recvAmount} {selectedCoin.symbol}</span>
        </div>

        <div className="order-summary">
          <div className="order-row"><span className="label">Coin Price</span><span className="value">{selectedCoin.price}</span></div>
          <div className="order-row"><span className="label">Amount</span><span className="value">₹{amountNum.toLocaleString('en-IN')}</span></div>
          <div className="order-row"><span className="label">Platform Fee (0.1%)</span><span className="value">₹{fee.toFixed(2)}</span></div>
          <div className="order-row"><span className="label">Total Payable</span><span className="value">₹{total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span></div>
        </div>

        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
          Available balance: <span className="mono text-green">₹24,500</span>
        </div>

        <button
          className={`btn ${tradeTab === 'buy' ? 'btn-buy' : 'btn-sell'}`}
          style={{ width: '100%', padding: '15px', fontSize: '15px' }}
          onClick={handleTrade}
          disabled={loading || success}
        >
          {success ? `Order Placed! ✓` : loading ? 'Processing…' : `${tradeTab === 'buy' ? 'Buy' : 'Sell'} ${selectedCoin.name}`}
        </button>
      </div>
    </div>
  )
}