'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [emailErr, setEmailErr] = useState(false)
  const [passErr, setPassErr] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleLogin() {
    setEmailErr(false)
    setPassErr(false)
    let valid = true
    if (!email || !/\S+@\S+\.\S+/.test(email)) { setEmailErr(true); valid = false }
    if (password.length < 6) { setPassErr(true); valid = false }
    if (!valid) return
    setLoading(true)
    setTimeout(() => { setLoading(false); router.push('/dashboard') }, 1400)
  }

  return (
    <div className="page auth-page active">
      {/* LEFT PANEL */}
      <div className="auth-left">
        <div className="auth-logo">
          <div className="logo-icon">₿</div>
          <span className="logo-text">CryptoVault</span>
        </div>
        <div className="auth-brand">
          <h1 className="auth-headline">Trade crypto<br/>with <span>confidence</span></h1>
          <p className="auth-sub">India's most trusted platform to buy, sell, and manage your crypto portfolio — with real-time INR pricing.</p>
          <div className="stats-row">
            <div className="stat-item"><span className="stat-value">₹2.4Cr+</span><span className="stat-label">Daily Volume</span></div>
            <div className="stat-item"><span className="stat-value">50K+</span><span className="stat-label">Active Users</span></div>
            <div className="stat-item"><span className="stat-value">99.9%</span><span className="stat-label">Uptime</span></div>
          </div>
        </div>
        <div className="coin-ticker">
          <div className="ticker-item">
            <div className="ticker-coin" style={{background:'#f7931a22',color:'#f7931a'}}>₿</div>
            <div className="ticker-info"><div className="ticker-name">BTC/INR</div><div className="ticker-price">₹58,42,310</div></div>
            <span className="ticker-change up">+2.4%</span>
          </div>
          <div className="ticker-item">
            <div className="ticker-coin" style={{background:'#627eea22',color:'#627eea'}}>Ξ</div>
            <div className="ticker-info"><div className="ticker-name">ETH/INR</div><div className="ticker-price">₹3,12,850</div></div>
            <span className="ticker-change up">+1.8%</span>
          </div>
          <div className="ticker-item">
            <div className="ticker-coin" style={{background:'#00e5a022',color:'#00e5a0'}}>◎</div>
            <div className="ticker-info"><div className="ticker-name">SOL/INR</div><div className="ticker-price">₹12,640</div></div>
            <span className="ticker-change down">-0.6%</span>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="auth-right">
        <div className="auth-form-wrap">
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-desc">Sign in to your CryptoVault account</p>

          <div className="form-group fade-up">
            <label className="form-label">Email address</label>
            <input className="form-input" type="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            {emailErr && <p className="form-error" style={{display:'block'}}>Please enter a valid email</p>}
          </div>

          <div className="form-group fade-up delay-1">
            <label className="form-label">Password</label>
            <div className="input-wrap">
              <input className="form-input" type={showPass ? 'text' : 'password'} placeholder="••••••••"
                value={password} onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()} />
              <button className="input-icon-right" onClick={() => setShowPass(!showPass)}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
            {passErr && <p className="form-error" style={{display:'block'}}>Password must be at least 6 characters</p>}
          </div>

          <div className="check-row fade-up delay-2">
            <label className="checkbox-label"><input type="checkbox" /> Remember me</label>
            <a className="form-link" onClick={() => router.push('/forgot-password')}>Forgot password?</a>
          </div>

          <button className={`btn btn-primary fade-up delay-3 ${loading ? 'btn-loading' : ''}`} onClick={handleLogin}>
            {loading ? '' : 'Sign In'}
          </button>

          <div className="divider fade-up delay-4">OR</div>

          <button className="btn btn-secondary fade-up delay-4" style={{width:'100%'}} disabled>
            Continue with Google
          </button>

          <p className="auth-switch fade-up delay-5">
            Don't have an account? <span onClick={() => router.push('/register')}>Create one free</span>
          </p>
          <p className="terms-text fade-up delay-5">
            By signing in you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  )
}