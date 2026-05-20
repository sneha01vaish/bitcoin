'use client'
import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { href: '/dashboard', label: 'Overview', icon: <svg className="nav-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg> },
    { href: '/portfolio', label: 'Portfolio', icon: <svg className="nav-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
    { href: '/buy-sell', label: 'Buy / Sell', icon: <svg className="nav-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 000 4h4a2 2 0 010 4H8m4 0v2m0-14v2"/></svg> },
    { href: '/wallet', label: 'Wallet', section: 'Wallet', icon: <svg className="nav-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 12V8H6a2 2 0 01-2-2c0-1.1.9-2 2-2h12v4"/><path d="M4 6v12a2 2 0 002 2h14v-4"/><circle cx="16" cy="16" r="1" fill="currentColor"/></svg> },
    { href: '/withdraw', label: 'Withdraw', badge: '2', icon: <svg className="nav-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> },
    { href: '/kyc', label: 'KYC Verification', section: 'Account', badge: '!', badgeColor: 'yellow', icon: <svg className="nav-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2a10 10 0 110 20 10 10 0 010-20z"/><path d="M12 8v4l3 3"/></svg> },
  ]

  const titles: Record<string, string> = {
    '/dashboard': 'Overview', '/portfolio': 'Portfolio', '/buy-sell': 'Buy / Sell',
    '/wallet': 'Wallet', '/withdraw': 'Withdraw Funds', '/kyc': 'KYC Verification',
  }

  return (
    <div className="page dashboard-page active">
      {mobileOpen && <div className="overlay open" onClick={() => setMobileOpen(false)} />}

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">₿</div>
            <span className="logo-text">CryptoVault</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <span className="nav-section-label">Main</span>
          {navItems.map((item, i) => (
            <>
              {item.section && <span key={`s-${i}`} className="nav-section-label">{item.section}</span>}
              <Link key={item.href} href={item.href}
                className={`nav-item ${pathname === item.href ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}>
                {item.icon}
                {item.label}
                {item.badge && (
                  <span className="nav-badge" style={item.badgeColor === 'yellow' ? {background:'rgba(255,209,102,0.12)',color:'var(--accent-yellow)'} : {}}>
                    {item.badge}
                  </span>
                )}
              </Link>
            </>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-mini" onClick={() => router.push('/login')}>
            <div className="user-avatar">RS</div>
            <div className="user-info">
              <div className="user-name">Rahul Sharma</div>
              <div className="user-email">rahul@example.com</div>
            </div>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{color:'var(--text-muted)',flexShrink:0}}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
          </div>
        </div>
      </aside>

      <div className="dashboard-main">
        <div className="topbar">
          <button className="mobile-menu-btn" style={{display:'flex'}} onClick={() => setMobileOpen(true)}>
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <span className="topbar-title">{titles[pathname] || 'Dashboard'}</span>
          <div className="topbar-actions">
            <div className="kyc-pill" onClick={() => router.push('/kyc')}>⚠️ Complete KYC</div>
            <button className="topbar-btn">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
              <span className="notif-dot" />
            </button>
            <div className="user-avatar" style={{width:'34px',height:'34px',fontSize:'12px',cursor:'pointer'}}>RS</div>
          </div>
        </div>
        <div className="content">{children}</div>
      </div>
    </div>
  )
}