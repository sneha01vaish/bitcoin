'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function RegisterPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [confirmErr, setConfirmErr] = useState(false)
  const [loading, setLoading] = useState(false)

  function getStrength(p: string) {
    return [p.length >= 8, /[A-Z]/.test(p), /[0-9]/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length
  }

  const colors = ['', '#ff4d6a', '#ffd166', '#00c8ff', '#00e5a0']
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const strength = getStrength(password)

  function handleRegister() {
    setConfirmErr(false)
    if (password !== confirm) { setConfirmErr(true); return }
    setLoading(true)
    setTimeout(() => { setLoading(false); router.push('/dashboard') }, 1600)
  }

  return (
    <div className="page auth-page active">
      <div className="auth-left">
        <div className="auth-logo">
          <div className="logo-icon">₿</div>
          <span className="logo-text">CryptoVault</span>
        </div>
        <div className="auth-brand">
          <h1 className="auth-headline">Start your<br/>crypto <span>journey</span></h1>
          <p className="auth-sub">Join 50,000+ Indians already trading smarter. Secure, instant, and fully KYC-compliant.</p>
          <div className="stats-row">
            <div className="stat-item"><span className="stat-value">200+</span><span className="stat-label">Coins</span></div>
            <div className="stat-item"><span className="stat-value">0%</span><span className="stat-label">Deposit Fee</span></div>
            <div className="stat-item"><span className="stat-value">24/7</span><span className="stat-label">Support</span></div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <h2 className="auth-title">Create account</h2>
          <p className="auth-desc">Get started in under 2 minutes</p>

          <div className="form-row fade-up">
            <div className="form-group"><label className="form-label">First name</label><input className="form-input" type="text" placeholder="Rahul" /></div>
            <div className="form-group"><label className="form-label">Last name</label><input className="form-input" type="text" placeholder="Sharma" /></div>
          </div>

          <div className="form-group fade-up delay-1">
            <label className="form-label">Mobile number</label>
            <input className="form-input" type="tel" placeholder="+91 98765 43210" />
          </div>

          <div className="form-group fade-up delay-1">
            <label className="form-label">Email address</label>
            <input className="form-input" type="email" placeholder="you@example.com" />
          </div>

          <div className="form-group fade-up delay-2">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="Min. 8 characters"
              value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          {/* Password Strength */}
          <div className="fade-up delay-3" style={{marginTop:'-12px', marginBottom:'20px'}}>
            <div style={{display:'flex', gap:'4px', marginBottom:'6px'}}>
              {[1,2,3,4].map(i => (
                <div key={i} style={{height:'3px', flex:1, borderRadius:'3px',
                  background: i <= strength ? colors[strength] : 'var(--border)',
                  transition:'all .3s'}} />
              ))}
            </div>
            <span style={{fontSize:'11px', color: strength > 0 ? colors[strength] : 'var(--text-muted)'}}>
              {password ? labels[strength] : 'Password strength'}
            </span>
          </div>

          <div className="form-group fade-up delay-3">
            <label className="form-label">Confirm password</label>
            <input className="form-input" type="password" placeholder="Repeat password"
              value={confirm} onChange={e => setConfirm(e.target.value)} />
            {confirmErr && <p className="form-error" style={{display:'block'}}>Passwords do not match</p>}
          </div>

          <label className="checkbox-label fade-up delay-3" style={{marginBottom:'20px'}}>
            <input type="checkbox" />
            I agree to the <a href="#" style={{color:'var(--accent-green)', marginLeft:'4px'}}>Terms</a> &amp;{' '}
            <a href="#" style={{color:'var(--accent-green)', marginLeft:'4px'}}>Privacy Policy</a>
          </label>

          <button className={`btn btn-primary fade-up delay-4 ${loading ? 'btn-loading' : ''}`} onClick={handleRegister}>
            {loading ? '' : 'Create Account'}
          </button>

          <p className="auth-switch fade-up delay-5">
            Already have an account? <span onClick={() => router.push('/login')}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  )
}