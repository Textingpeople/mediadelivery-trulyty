'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { siteConfig, noSharingSentence } from '../../lib/siteConfig';

const inputStyle: CSSProperties = {
  background: 'rgba(26,35,64,0.04)',
  border: '1px solid rgba(26,35,64,0.12)',
  color: 'var(--charcoal)',
  outline: 'none',
  fontFamily: 'Inter, sans-serif',
};

const labelStyle: CSSProperties = { color: 'var(--olive)', fontSize: '0.6rem' };

const infoLabelStyle: CSSProperties = { color: 'rgba(26,35,64,0.55)', fontSize: '0.6rem' };

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1200);
  };

  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      {/* ── HERO ── */}
      <section className="pt-40 pb-20 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-4xl mx-auto">
          <p className="font-mono-label mb-6" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
            Contact
          </p>
          <h1 className="headline-xl text-white mb-6" style={{ maxWidth: '560px' }}>
            We&apos;re here
            <br />
            <em className="italic-accent">to help.</em>
          </h1>
          <p style={{ color: 'rgba(240,244,255,0.7)', fontSize: '1rem', lineHeight: 1.8, maxWidth: '420px' }}>
            Reach out with any questions or feedback. We respond within one to two business days.
          </p>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="py-20 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">

            {/* ── LEFT: Form ── */}
            <div>
              <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                Send a Message
              </p>

              {submitted ? (
                <div
                  className="rounded-2xl p-10 text-center"
                  style={{ background: 'rgba(61,90,138,0.08)', border: '1px solid rgba(61,90,138,0.15)' }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(61,90,138,0.12)' }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-serif mb-3" style={{ fontSize: '1.4rem', color: 'var(--forest)' }}>
                    Message sent.
                  </h3>
                  <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    Thank you for reaching out. We&apos;ll get back to you within one to two business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="font-mono-label block mb-2" style={labelStyle}>Full Name *</label>
                    <input id="name" type="text" name="name" required value={formData.name} onChange={handleChange}
                      placeholder="Jane Smith" className="w-full px-4 py-3 rounded-xl text-sm" style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="email" className="font-mono-label block mb-2" style={labelStyle}>Email Address *</label>
                    <input id="email" type="email" name="email" required value={formData.email} onChange={handleChange}
                      placeholder="jane@example.com" className="w-full px-4 py-3 rounded-xl text-sm" style={inputStyle} />
                  </div>
                  <div>
                    <label htmlFor="message" className="font-mono-label block mb-2" style={labelStyle}>Message *</label>
                    <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange}
                      placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl text-sm resize-none" style={inputStyle} />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-forest w-full justify-center"
                    style={{ opacity: submitting ? 0.6 : 1, cursor: submitting ? 'not-allowed' : 'pointer' }}
                  >
                    {submitting ? 'Sending…' : 'Send Message'}
                    {!submitting && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* ── RIGHT: Contact info ── */}
            <div>
              <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                Contact Information
              </p>

              <div className="space-y-8">
                {/* Company */}
                <div>
                  <p className="font-mono-label mb-2" style={infoLabelStyle}>Company</p>
                  <p style={{ color: 'var(--charcoal)', fontSize: '0.95rem', fontWeight: 600 }}>{siteConfig.dba}</p>
                </div>

                {/* Address */}
                <div>
                  <p className="font-mono-label mb-2" style={infoLabelStyle}>Address</p>
                  <p style={{ color: 'var(--charcoal)', fontSize: '0.9rem', lineHeight: 1.6 }}>{siteConfig.address}</p>
                </div>

                {/* Phone */}
                <div>
                  <p className="font-mono-label mb-2" style={infoLabelStyle}>Phone</p>
                  <a href={siteConfig.phoneHref} style={{ color: 'var(--forest)', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'underline' }}>
                    {siteConfig.phoneDisplay}
                  </a>
                </div>

                {/* Email */}
                <div>
                  <p className="font-mono-label mb-2" style={infoLabelStyle}>Email</p>
                  <a href={`mailto:${siteConfig.email}`} style={{ color: 'var(--forest)', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'underline' }}>
                    {siteConfig.email}
                  </a>
                </div>

                {/* Text messaging */}
                <div style={{ borderTop: '1px solid rgba(26,35,64,0.1)', paddingTop: '2rem' }}>
                  <p className="font-mono-label mb-3" style={infoLabelStyle}>Text messaging</p>
                  <p style={{ color: 'var(--charcoal)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                    To stop text messages, reply STOP to any message. For help, reply HELP or email {siteConfig.email}.
                  </p>
                  <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.82rem', lineHeight: 1.7, marginTop: '0.6rem' }}>
                    See our{' '}
                    <Link href="/sms-policy" style={{ color: 'var(--olive)', textDecoration: 'underline' }}>SMS Policy</Link>.
                  </p>
                </div>

                {/* Your privacy */}
                <div
                  className="rounded-2xl p-5"
                  style={{ border: '1px solid rgba(26,35,64,0.15)', background: 'rgba(255,255,255,0.6)' }}
                >
                  <p className="font-mono-label mb-3" style={infoLabelStyle}>Your privacy</p>
                  <p style={{ color: 'rgba(26,35,64,0.75)', fontSize: '0.8rem', lineHeight: 1.7 }}>
                    {noSharingSentence}{' '}
                    <Link href="/privacy" style={{ color: 'var(--olive)', textDecoration: 'underline' }}>Privacy Policy</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

