'use client'

import { useState } from 'react'

const steps = [
  { label: 'Email', status: 'done' },
  { label: 'Aadhaar', status: 'active' },
  { label: 'PAN Card', status: '' },
  { label: 'Selfie', status: '' },
  { label: 'Review', status: '' },
]

export default function KYCPage() {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [aadhaarNum, setAadhaarNum] = useState('')

  function handleSubmit() {
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <div className="card fade-up" style={{ maxWidth: '680px' }}>
      <div className="card-title" style={{ fontSize: '20px', marginBottom: '8px' }}>KYC Verification</div>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
        Complete your identity verification to unlock full trading limits and withdrawals.
      </p>

      {/* Steps */}
      <div className="kyc-steps">
        {steps.map((step, i) => (
          <div key={i} className={`kyc-step ${step.status}`}>
            <div className="kyc-step-dot">{step.status === 'done' ? '✓' : i + 1}</div>
            <div className="kyc-step-label">{step.label}</div>
          </div>
        ))}
      </div>

      {/* Aadhaar Step */}
      <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '20px' }}>
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>Step 2: Aadhaar Verification</div>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>Upload a clear photo of your Aadhaar card (front &amp; back)</p>

        <div className="form-group">
          <label className="form-label">Aadhaar Number</label>
          <input className="form-input" type="text" placeholder="XXXX XXXX XXXX" maxLength={14}
            value={aadhaarNum}
            onChange={e => {
              // auto-format with spaces
              const v = e.target.value.replace(/\D/g, '').slice(0, 12)
              const parts = v.match(/.{1,4}/g) || []
              setAadhaarNum(parts.join(' '))
            }}
          />
        </div>

        <div className="grid grid-2" style={{ gap: '12px', marginBottom: '20px' }}>
          {['Front Side', 'Back Side'].map(side => (
            <div key={side}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{side}</div>
              <label className="upload-zone" style={{ cursor: 'pointer', display: 'block' }}>
                <input type="file" accept="image/*,.pdf" style={{ display: 'none' }} />
                <span className="upload-icon">🪪</span>
                <div className="upload-text">Click or drag to upload</div>
                <div className="upload-subtext">JPG, PNG or PDF • Max 5MB</div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* PAN Step (locked) */}
      <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '24px', opacity: 0.5 }}>
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>Step 3: PAN Card Verification</div>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Complete Aadhaar first to unlock this step</p>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn btn-secondary" style={{ flex: 1 }}>Save &amp; Continue Later</button>
        <button
          className="btn btn-primary"
          style={{ flex: 2, ...(submitted ? { background: '#00b87d' } : {}) }}
          onClick={handleSubmit}
          disabled={submitting || submitted}
        >
          {submitted ? 'Submitted for Review ✓' : submitting ? 'Submitting…' : 'Submit Aadhaar'}
        </button>
      </div>
    </div>
  )
}