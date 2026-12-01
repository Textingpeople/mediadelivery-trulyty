'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const inputStyle: CSSProperties = {
  background: 'rgba(26,35,64,0.04)',
  border: '1px solid rgba(26,35,64,0.12)',
  color: 'var(--charcoal)',
  outline: 'none',
  fontFamily: 'Inter, sans-serif',
};

const labelStyle: CSSProperties = { color: 'var(--olive)', fontSize: '0.6rem' };

const points = [
  { title: 'A quick walkthrough', desc: 'See the lessons, budget planner and bill calendar in action.' },
  { title: 'Simple pricing', desc: 'Pricing scales with the size of your team. Talk to us for a quote.' },
  { title: 'Onboarding support', desc: 'We help you share a Company ID and introduce the program to your team.' },
];

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-mono-label block mb-2" style={labelStyle}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default function TalkToSalesPage() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', companySize: '', phone: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              Talk to Sales
            </p>
            <h2 className="headline-lg text-white mb-6" style={{ maxWidth: '380px' }}>
              Bring Trulyty
              <br />
              <em className="italic-accent">to your team.</em>
            </h2>
            <p style={{ color: 'rgba(240,244,255,0.7)', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '320px' }}>
              Tell us about your company and we&apos;ll set up a quick walkthrough.
            </p>
          </div>

          <div className="relative z-10 space-y-6">
            {points.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: 'rgba(240,244,255,0.5)' }} />
                <div>
                  <p style={{ color: 'var(--ivory)', fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.2rem' }}>{item.title}</p>
                  <p style={{ color: 'rgba(240,244,255,0.6)', fontSize: '0.8rem', lineHeight: 1.6 }}>{item.desc}</p>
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
                  Thanks — we&apos;ll be in touch within one business day.
                </p>
                <Link href="/" className="btn-forest">
                  Back to home
                </Link>
              </div>
            ) : (
              <>
                <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                  Talk to Sales
                </p>
                <h1 className="headline-md mb-3" style={{ color: 'var(--forest)', fontSize: '2rem' }}>
                  Bring Trulyty
                  <br />
                  <em className="italic-accent">to your team.</em>
                </h1>
                <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                  Tell us about your company and we&apos;ll set up a quick walkthrough.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Field id="name" label="Full Name *">
                    <input id="name" type="text" name="name" required value={formData.name} onChange={handleChange}
                      placeholder="Jane Smith" className="w-full px-4 py-3 rounded-xl text-sm" style={inputStyle} />
                  </Field>

                  <Field id="email" label="Work Email *">
                    <input id="email" type="email" name="email" required value={formData.email} onChange={handleChange}
                      placeholder="jane@company.com" className="w-full px-4 py-3 rounded-xl text-sm" style={inputStyle} />
                  </Field>

                  <Field id="company" label="Company *">
                    <input id="company" type="text" name="company" required value={formData.company} onChange={handleChange}
                      placeholder="Acme Corp" className="w-full px-4 py-3 rounded-xl text-sm" style={inputStyle} />
                  </Field>

                  <Field id="companySize" label="Company Size *">
                    <select
                      id="companySize"
                      name="companySize"
                      required
                      value={formData.companySize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm"
                      style={{ ...inputStyle, color: formData.companySize ? 'var(--charcoal)' : 'rgba(26,35,64,0.55)' }}
                    >
                      <option value="" disabled>Select company size</option>
                      <option value="1-50">1–50 employees</option>
                      <option value="51-200">51–200 employees</option>
                      <option value="201-500">201–500 employees</option>
                      <option value="501-1000">501–1,000 employees</option>
                      <option value="1001+">More than 1,000 employees</option>
                    </select>
                  </Field>

                  <Field id="phone" label="Phone (optional)">
                    <input id="phone" type="tel" name="phone" value={formData.phone} onChange={handleChange}
                      placeholder="(000) 000-0000" className="w-full px-4 py-3 rounded-xl text-sm" style={inputStyle} />
                  </Field>

                  <Field id="message" label="Message">
                    <textarea id="message" name="message" rows={3} value={formData.message} onChange={handleChange}
                      placeholder="Anything else we should know?" className="w-full px-4 py-3 rounded-xl text-sm resize-none" style={inputStyle} />
                  </Field>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-forest w-full justify-center mt-2"
                    style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                  >
                    {isSubmitting ? 'Submitting…' : 'Talk to Sales'}
                    {!isSubmitting && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

