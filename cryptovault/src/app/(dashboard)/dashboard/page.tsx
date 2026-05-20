'use client'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const router = useRouter()
  const bars = [40,55,45,70,60,75,65,80,72,90,85,95,88,100,92]

  return (
    <div>
      {/* Welcome Banner */}
      <div className="welcome-banner fade-up">
        <div className="welcome-text">
          <h2>Good morning, Rahul! 👋</h2>
          <p>Your portfolio is up <span style={{color:'var(--accent-green)',fontWeight:600}}>+₹4,280</span> today.</p>
        </div>
        <div className="welcome-actions">
          <button className="btn btn-primary btn-sm" onClick={() => router.push('/buy-sell')}>Buy Crypto</button>
          <button className="btn btn-outline btn-sm" onClick={() => router.push('/withdraw')}>Withdraw</button>
        </div>
      </div>

      {/* KYC Alert */}
      <div className="alert alert-warning fade-up delay-1">
        ⚠️ &nbsp;<strong>KYC Pending</strong> — Complete your Aadhaar & PAN verification to unlock full features.
        <span style={{marginLeft:'auto',cursor:'pointer',textDecoration:'underline',whiteSpace:'nowrap'}} onClick={() => router.push('/kyc')}>Verify Now →</span>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-4 mb-24 fade-up delay-1">
        <div className="balance-card green">
          <div className="balance-icon green">₹</div>
          <div className="balance-label">INR Balance</div>
          <div className="balance-value">₹24,500</div>
          <div className="balance-sub">Available to invest</div>
          <div className="balance-change up">+₹2,000 this week</div>
        </div>
        <div className="balance-card cyan">
          <div className="balance-icon cyan">📊</div>
          <div className="balance-label">Portfolio Value</div>
          <div className="balance-value">₹1,84,320</div>
          <div className="balance-sub">Total invested: ₹1,62,000</div>
          <div className="balance-change up">+13.8% all time</div>
        </div>
        <div className="balance-card yellow">
          <div className="balance-icon yellow">₿</div>
          <div className="balance-label">Total Crypto</div>
          <div className="balance-value">0.0312 BTC</div>
          <div className="balance-sub">≈ ₹1,62,278</div>
          <div className="balance-change up">+₹4,280 today</div>
        </div>
        <div className="balance-card red">
          <div className="balance-icon red">⬇</div>
          <div className="balance-label">Pending Withdrawals</div>
          <div className="balance-value">₹8,000</div>
          <div className="balance-sub">2 requests pending</div>
          <div className="balance-change" style={{background:'rgba(255,209,102,0.12)',color:'var(--accent-yellow)'}}>Processing</div>
        </div>
      </div>

      {/* Chart + Allocation */}
      <div className="grid grid-2-1 mb-24">
        <div className="card fade-up delay-2">
          <div className="flex items-center justify-between mb-24">
            <div><div className="card-title">Portfolio Performance</div><div className="card-desc">Last 30 days • INR value</div></div>
            <div style={{display:'flex',gap:'6px'}}>
              <button className="btn btn-secondary btn-sm" style={{padding:'5px 12px',fontSize:'11px'}}>1W</button>
              <button className="btn btn-primary btn-sm" style={{padding:'5px 12px',fontSize:'11px'}}>1M</button>
              <button className="btn btn-secondary btn-sm" style={{padding:'5px 12px',fontSize:'11px'}}>1Y</button>
            </div>
          </div>
          <div className="chart-area">
            {bars.map((h, i) => <div key={i} className="chart-bar" style={{height:`${h}%`}} />)}
          </div>
        </div>

        <div className="card fade-up delay-3">
          <div className="card-title mb-8">Asset Allocation</div>
          <div className="card-desc">By current value</div>
          <svg viewBox="0 0 120 120" style={{width:'100%',maxWidth:'140px',margin:'0 auto 16px',display:'block'}}>
            <circle cx="60" cy="60" r="45" fill="none" stroke="#1e2d47" strokeWidth="18"/>
            <circle cx="60" cy="60" r="45" fill="none" stroke="#f7931a" strokeWidth="18" strokeDasharray="170 113" strokeDashoffset="-28" transform="rotate(-90 60 60)"/>
            <circle cx="60" cy="60" r="45" fill="none" stroke="#627eea" strokeWidth="18" strokeDasharray="68 215" strokeDashoffset="-198" transform="rotate(-90 60 60)"/>
            <circle cx="60" cy="60" r="45" fill="none" stroke="#00e5a0" strokeWidth="18" strokeDasharray="45 238" strokeDashoffset="-266" transform="rotate(-90 60 60)"/>
            <text x="60" y="55" textAnchor="middle" fill="#f0f4ff" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono">88%</text>
            <text x="60" y="70" textAnchor="middle" fill="#8fa3c4" fontSize="8">Crypto</text>
          </svg>
          {[['#f7931a','Bitcoin','60%'],['#627eea','Ethereum','24%'],['#00e5a0','Solana','16%']].map(([color,name,pct]) => (
            <div key={name} style={{display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:'12px',marginBottom:'8px'}}>
              <span style={{display:'flex',alignItems:'center',gap:'6px'}}><span style={{width:'8px',height:'8px',borderRadius:'50%',background:color,flexShrink:0}}/>{name}</span>
              <span style={{fontFamily:'var(--font-mono)',color:'var(--text-primary)'}}>{pct}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Holdings Table */}
      <div className="card fade-up delay-3">
        <div className="section-title">
          My Holdings
          <button className="btn btn-secondary" style={{padding:'6px 14px',fontSize:'12px'}} onClick={() => router.push('/portfolio')}>View All →</button>
        </div>
        <table className="coins-table">
          <thead><tr><th>Asset</th><th>Price</th><th>24h</th><th>Holdings</th><th>Value (INR)</th><th>P&L</th></tr></thead>
          <tbody>
            <tr>
              <td><div className="coin-cell"><div className="coin-icon" style={{background:'#f7931a22',color:'#f7931a'}}>₿</div><div><div className="coin-full-name">Bitcoin</div><div className="coin-symbol">BTC</div></div></div></td>
              <td className="price-cell">₹58,42,310</td><td><span className="ticker-change up">+2.4%</span></td>
              <td className="amount-cell">0.0312 BTC</td><td className="price-cell">₹1,82,280</td>
              <td><span style={{color:'var(--accent-green)',fontFamily:'var(--font-mono)',fontSize:'13px'}}>+₹12,280</span></td>
            </tr>
            <tr>
              <td><div className="coin-cell"><div className="coin-icon" style={{background:'#627eea22',color:'#627eea'}}>Ξ</div><div><div className="coin-full-name">Ethereum</div><div className="coin-symbol">ETH</div></div></div></td>
              <td className="price-cell">₹3,12,850</td><td><span className="ticker-change up">+1.8%</span></td>
              <td className="amount-cell">0.124 ETH</td><td className="price-cell">₹38,794</td>
              <td><span style={{color:'var(--accent-green)',fontFamily:'var(--font-mono)',fontSize:'13px'}}>+₹3,794</span></td>
            </tr>
            <tr>
              <td><div className="coin-cell"><div className="coin-icon" style={{background:'#00e5a022',color:'#00e5a0'}}>◎</div><div><div className="coin-full-name">Solana</div><div className="coin-symbol">SOL</div></div></div></td>
              <td className="price-cell">₹12,640</td><td><span className="ticker-change down">-0.6%</span></td>
              <td className="amount-cell">2.5 SOL</td><td className="price-cell">₹31,600</td>
              <td><span style={{color:'var(--accent-red)',fontFamily:'var(--font-mono)',fontSize:'13px'}}>-₹400</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}