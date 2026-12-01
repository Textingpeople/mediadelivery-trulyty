'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const VALID_COMPANY_ID = '1234';
const COMPANY_ID_ERROR = 'Invalid Company ID. Please check with your HR team and try again.';
const MOBILE_ERROR = 'Enter a valid mobile number to receive texts.';

const inputStyle: CSSProperties = {
  background: 'rgba(26,35,64,0.04)',
  border: '1px solid rgba(26,35,64,0.12)',
  color: 'var(--charcoal)',
  outline: 'none',
  fontFamily: 'Inter, sans-serif',
};

const linkStyle: CSSProperties = { color: 'var(--olive)', textDecoration: 'underline' };

const labelStyle: CSSProperties = { color: 'var(--olive)', fontSize: '0.6rem' };

const consentLabelStyle: CSSProperties = {
  fontSize: '0.72rem',
  color: 'rgba(26,35,64,0.7)',
  lineHeight: 1.6,
};

// Step indicator
function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center font-mono-label transition-all"
            style={{
              background: i < current ? 'var(--olive)' : i === current ? 'var(--forest)' : 'rgba(26,35,64,0.1)',
              color: i <= current ? 'white' : 'rgba(26,35,64,0.5)',
              fontSize: '0.55rem',
            }}
          >
            {i < current ? (
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                <path d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              i + 1
            )}
          </div>
          {i < total - 1 && (
            <div
              className="w-8 h-px"
              style={{ background: i < current ? 'var(--olive)' : 'rgba(26,35,64,0.15)' }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// Email validation
function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// 10-digit US mobile number (a leading country code of 1 is tolerated)
function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', companyId: '', phone: '' });
  const [emailError, setEmailError] = useState('');
  const [companyIdError, setCompanyIdError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [termsError, setTermsError] = useState('');
  const [smsAccount, setSmsAccount] = useState(false);
  const [smsPromo, setSmsPromo] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'email') setEmailError('');
    if (name === 'companyId') setCompanyIdError('');
    if (name === 'phone') setPhoneError('');
  };

  const handleStep1Continue = () => {
    if (!formData.name.trim()) return;
    let ok = true;
    if (!isValidEmail(formData.email)) {
      setEmailError('Please enter a valid email address (e.g. jane@company.com)');
      ok = false;
    }
    if (formData.companyId.trim() !== VALID_COMPANY_ID) {
      setCompanyIdError(COMPANY_ID_ERROR);
      ok = false;
    }
    if (ok) setStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const wantsSms = smsAccount || smsPromo;
    if (wantsSms && !isValidPhone(formData.phone)) {
      setPhoneError(MOBILE_ERROR);
      return;
    }
    if (!termsAgreed) {
      setTermsError('Please agree to the Terms of Service and Privacy Policy to continue.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
    }, 1500);
  };

  const steps = [
    { label: 'Your info', desc: 'Tell us who you are' },
    { label: 'Notifications', desc: 'Choose how to be reminded' },
  ];

  const bullets = ['Short lessons', 'Your own budget planner', 'Bill reminders you choose'];

  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      <div className="min-h-screen grid md:grid-cols-2">

        {/* ── LEFT: Navy panel ── */}
        <div
          className="relative hidden md:flex flex-col justify-between p-12 pt-32"
          style={{ background: 'linear-gradient(135deg, #0D1526 0%, #1A2340 50%, #1E2D52 100%)' }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(61,90,138,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(61,90,138,0.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

          <div className="relative z-10">
            <p className="font-mono-label mb-8" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
              Employee Onboarding
            </p>
            <h2 className="headline-lg text-white mb-8" style={{ maxWidth: '380px' }}>
              Your money clarity
              <br />
              <em className="italic-accent">starts here.</em>
            </h2>
            <ul className="space-y-4">
              {bullets.map(b => (
                <li key={b} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(240,244,255,0.15)', border: '1px solid rgba(240,244,255,0.2)' }}
                  >
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span style={{ color: 'var(--ivory)', fontSize: '0.95rem' }}>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps overview */}
          <div className="relative z-10 space-y-4">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-mono-label"
                  style={{
                    background: i < step ? 'var(--olive)' : i === step ? 'rgba(240,244,255,0.2)' : 'rgba(240,244,255,0.08)',
                    border: i === step ? '1px solid rgba(240,244,255,0.4)' : 'none',
                    color: 'white',
                    fontSize: '0.6rem',
                  }}
                >
                  {i < step ? (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <div>
                  <p style={{ color: i <= step ? 'var(--ivory)' : 'rgba(240,244,255,0.5)', fontWeight: 600, fontSize: '0.85rem' }}>
                    {s.label}
                  </p>
                  <p style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.75rem' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Form panel ── */}
        <div className="flex flex-col justify-center px-6 py-24 md:px-12 lg:px-16" style={{ background: 'var(--ivory)' }}>
          <div className="max-w-md w-full mx-auto">

            {submitStatus === 'success' ? (
              <div className="text-center py-12">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'rgba(61,90,138,0.12)' }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="headline-md mb-4" style={{ color: 'var(--forest)' }}>
                  Request received
                </h2>
                <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Thanks! Your Trulyty account request has been received. Check your email for next steps.
                </p>
                <Link href="/" className="btn-forest">
                  Back to home
                </Link>
              </div>
            ) : (
              <>
                <StepIndicator current={step} total={2} />


                {/* ── STEP 1: Your info ── */}
                {step === 0 && (
                  <>
                    <p className="font-mono-label mb-4" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                      Step 1 of 2 — Your info
                    </p>
                    <h1 className="headline-md mb-2" style={{ color: 'var(--forest)', fontSize: '1.75rem' }}>
                      Let&apos;s start with
                      <br />
                      <em className="italic-accent">the basics.</em>
                    </h1>
                    <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                      Enter your name, email and the Company ID from your employer.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="name" className="font-mono-label block mb-2" style={labelStyle}>
                          Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          className="w-full px-4 py-3 rounded-xl text-sm"
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="font-mono-label block mb-2" style={labelStyle}>
                          Work or Personal Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="jane@example.com"
                          className="w-full px-4 py-3 rounded-xl text-sm"
                          style={{ ...inputStyle, border: `1px solid ${emailError ? '#dc2626' : 'rgba(26,35,64,0.12)'}` }}
                        />
                        {emailError && (
                          <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{emailError}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="companyId" className="font-mono-label block mb-2" style={labelStyle}>
                          Company ID *
                        </label>
                        <input
                          id="companyId"
                          type="text"
                          name="companyId"
                          required
                          value={formData.companyId}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-sm"
                          style={{
                            ...inputStyle,
                            border: `1px solid ${companyIdError ? '#dc2626' : 'rgba(26,35,64,0.12)'}`,
                            fontFamily: 'JetBrains Mono, monospace',
                            letterSpacing: '0.05em',
                          }}
                        />
                        {companyIdError ? (
                          <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{companyIdError}</p>
                        ) : (
                          <p style={{ fontSize: '0.7rem', color: 'rgba(26,35,64,0.6)', marginTop: '0.4rem' }}>
                            Your employer shares this with you during onboarding.
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={handleStep1Continue}
                        className="btn-forest w-full justify-center mt-2"
                        style={{ opacity: formData.name && formData.email && formData.companyId ? 1 : 0.5 }}
                      >
                        Continue
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </>
                )}


                {/* ── STEP 2: Notifications ── */}
                {step === 1 && (
                  <form onSubmit={handleSubmit} noValidate>
                    <p className="font-mono-label mb-4" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                      Step 2 of 2 — Notifications
                    </p>
                    <h1 className="headline-md mb-2" style={{ color: 'var(--forest)', fontSize: '1.75rem' }}>
                      Choose how
                      <br />
                      <em className="italic-accent">to be reminded.</em>
                    </h1>
                    <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                      Text messages are optional. You can create your account without them.
                    </p>

                    {/* Phone */}
                    <div className="mb-5">
                      <label htmlFor="phone" className="font-mono-label block mb-2" style={labelStyle}>
                        Mobile number (only needed for text messages)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(000) 000-0000"
                        className="w-full px-4 py-3 rounded-xl text-sm"
                        style={{ ...inputStyle, border: `1px solid ${phoneError ? '#dc2626' : 'rgba(26,35,64,0.12)'}` }}
                      />
                      {phoneError && (
                        <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{phoneError}</p>
                      )}
                    </div>

                    <div className="space-y-4 mb-6">
                      {/* Transactional Account Notification (optional) */}
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          id="smsAccount"
                          checked={smsAccount}
                          onChange={e => { setSmsAccount(e.target.checked); setPhoneError(''); }}
                          className="mt-1 w-4 h-4 rounded flex-shrink-0"
                          style={{ accentColor: 'var(--olive)' }}
                        />
                        <label htmlFor="smsAccount" style={consentLabelStyle}>
                          <strong style={{ color: 'var(--forest)' }}>Transactional Account Notification</strong>
                          <br />
                          I agree to receive account notification text messages from Trulyty, such as budget check-ins, bill-due reminders I set, and account updates, at the mobile number provided. Message frequency varies. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out at any time. Consent is optional and not a condition of purchase. See our{' '}
                          <Link href="/terms" style={linkStyle}>Terms of Service</Link> and{' '}
                          <Link href="/privacy" style={linkStyle}>Privacy Policy</Link>.
                        </label>
                      </div>

                      {/* Promotional Marketing (optional) */}
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          id="smsPromo"
                          checked={smsPromo}
                          onChange={e => { setSmsPromo(e.target.checked); setPhoneError(''); }}
                          className="mt-1 w-4 h-4 rounded flex-shrink-0"
                          style={{ accentColor: 'var(--olive)' }}
                        />
                        <label htmlFor="smsPromo" style={consentLabelStyle}>
                          <strong style={{ color: 'var(--forest)' }}>Promotional Marketing</strong>
                          <br />
                          I agree to receive promotional text messages from Trulyty, such as new lessons and workshop announcements, at the mobile number provided. Message frequency varies. Message &amp; data rates may apply. Reply HELP for help or STOP to opt out at any time. Consent is optional and not a condition of purchase. See our{' '}
                          <Link href="/terms" style={linkStyle}>Terms of Service</Link> and{' '}
                          <Link href="/privacy" style={linkStyle}>Privacy Policy</Link>.
                        </label>
                      </div>


                      {/* Terms (required) */}
                      <div className="pt-4" style={{ borderTop: '1px solid rgba(26,35,64,0.1)' }}>
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            id="termsAgreement"
                            checked={termsAgreed}
                            onChange={e => { setTermsAgreed(e.target.checked); setTermsError(''); }}
                            className="mt-1 w-4 h-4 rounded flex-shrink-0"
                            style={{ accentColor: 'var(--olive)' }}
                          />
                          <label htmlFor="termsAgreement" style={{ ...consentLabelStyle, fontSize: '0.75rem' }}>
                            I agree to the Trulyty{' '}
                            <Link href="/terms" style={linkStyle}>Terms of Service</Link> and{' '}
                            <Link href="/privacy" style={linkStyle}>Privacy Policy</Link>. *
                          </label>
                        </div>
                        {termsError && (
                          <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{termsError}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="font-mono-label px-5 py-3 rounded-full transition-all"
                        style={{
                          border: '1px solid rgba(26,35,64,0.25)',
                          color: 'var(--forest)',
                          fontSize: '0.65rem',
                          background: 'transparent',
                          cursor: 'pointer',
                        }}
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-forest flex-1 justify-center"
                        style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                      >
                        {isSubmitting ? 'Creating account…' : 'Create account'}
                        {!isSubmitting && (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

