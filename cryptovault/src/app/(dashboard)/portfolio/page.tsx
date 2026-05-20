'use client'

import { useRouter } from 'next/navigation'

const holdings = [
  { rank: 1, symbol: 'BTC', icon: '₿', color: '#f7931a', name: 'Bitcoin', price: '₹58,42,310', change: '+2.4%', up: true, qty: '0.0312 BTC', avgBuy: '₹55,00,000', value: '₹1,82,280', pnl: '+₹12,280', pnlUp: true },
  { rank: 2, symbol: 'ETH', icon: 'Ξ', color: '#627eea', name: 'Ethereum', price: '₹3,12,850', change: '+1.8%', up: true, qty: '0.124 ETH', avgBuy: '₹2,90,000', value: '₹38,794', pnl: '+₹3,794', pnlUp: true },
  { rank: 3, symbol: 'SOL', icon: '◎', color: '#00e5a0', name: 'Solana', price: '₹12,640', change: '-0.6%', up: false, qty: '2.5 SOL', avgBuy: '₹12,960', value: '₹31,600', pnl: '-₹400', pnlUp: false },
]

const chartHeights = [30, 40, 35, 55, 48, 62, 57, 70, 65, 82, 77, 90, 85, 96, 91, 100, 94, 88]

export default function PortfolioPage() {
  const router = useRouter()

  return (
    <div>
      {/* Header */}
      <div className="portfolio-header fade-up">
        <div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Total Portfolio Value</div>
          <div className="portfolio-value">₹1,84,320</div>
          <div className="portfolio-value-sub">+₹22,320 (+13.8%) all time &nbsp;|&nbsp; +₹4,280 (+2.4%) today</div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => router.push('/buy-sell')}>+ Buy More</button>
      </div>

      {/* Chart */}
      <div className="card mb-20 fade-up delay-1">
        <div className="flex items-center justify-between mb-24">
          <div className="card-title">Price Chart</div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
            <select style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-secondary)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', fontSize: '12px', outline: 'none' }}>
              <option>Bitcoin (BTC)</option>
              <option>Ethereum (ETH)</option>
              <option>Solana (SOL)</option>
            </select>
            {['1D', '1W', '1M', '1Y'].map((t, i) => (
              <button key={t} className={`btn btn-sm ${i === 2 ? 'btn-primary' : 'btn-secondary'}`} style={{ padding: '5px 10px', fontSize: '11px' }}>{t}</button>
            ))}
          </div>
        </div>
        <div className="chart-area" style={{ height: '240px' }}>
          {chartHeights.map((h, i) => (
            <div key={i} className="chart-bar" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      {/* Holdings table */}
      <div className="card fade-up delay-2">
        <div className="section-title">All Holdings</div>
        <table className="coins-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Asset</th>
              <th>Current Price</th>
              <th>24h Change</th>
              <th>Quantity</th>
              <th>Avg. Buy Price</th>
              <th>Current Value</th>
              <th>P&amp;L</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(h => (
              <tr key={h.symbol}>
                <td className="text-muted small">{h.rank}</td>
                <td>
                  <div className="coin-cell">
                    <div className="coin-icon" style={{ background: h.color + '22', color: h.color }}>{h.icon}</div>
                    <div>
                      <div className="coin-full-name">{h.name}</div>
                      <div className="coin-symbol">{h.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="price-cell">{h.price}</td>
                <td><span className={`ticker-change ${h.up ? 'up' : 'down'}`}>{h.change}</span></td>
                <td className="amount-cell">{h.qty}</td>
                <td className="amount-cell">{h.avgBuy}</td>
                <td className="price-cell">{h.value}</td>
                <td>
                  <span style={{ color: h.pnlUp ? 'var(--accent-green)' : 'var(--accent-red)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                    {h.pnl}
                  </span>
                </td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '5px 12px', fontSize: '11px' }}
                    onClick={() => router.push('/buy-sell')}>
                    Trade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}