import type { Metadata } from 'next';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { siteConfig, disclaimer } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'About Trulyty — Money Clarity for Every Employee',
  description:
    'Trulyty helps employers give their teams practical, judgment-free money skills: short lessons, a budget planner and bill reminders.',
};

const doItems = [
  'Short financial-literacy lessons',
  'An employee-owned budget planner',
  'Bill-due reminders',
  'Live Money Basics workshops',
];

const dontItems = [
  'Give investment, tax, legal or credit advice',
  'Connect to or move money from accounts',
  'Offer loans or credit',
  'Share individual employee data with employers',
];

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      {/* ── HERO ── */}
      <section className="relative pt-48 pb-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'rgba(240,244,255,0.45)', fontSize: '0.65rem' }}>
            Our Story
          </p>
          <h1 className="headline-xl text-white mb-8">
            About <em className="italic-accent">Trulyty</em>
          </h1>
          <p style={{ color: 'rgba(240,244,255,0.65)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '560px', margin: '0 auto' }}>
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            Our Mission
          </p>
          <p
            className="headline-md"
            style={{ color: 'var(--forest)', fontSize: 'clamp(1.35rem, 2.6vw, 1.9rem)', lineHeight: 1.5 }}
          >
            Trulyty helps employers give their teams practical, judgment-free money skills. We focus on the everyday
            basics — making a plan, staying ahead of bills, and building habits that stick.
          </p>
        </div>
      </section>

      {/* ── DO / DON'T ── */}
      <section className="py-28 px-6" style={{ background: 'var(--white)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              Clear Boundaries
            </p>
            <h2 className="headline-lg" style={{ color: 'var(--forest)' }}>
              What we do,
              <br />
              <em className="italic-accent">and what we don&apos;t.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* What we do */}
            <div className="card-feature p-8">
              <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                What we do
              </p>
              <ul className="space-y-4">
                {doItems.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'var(--olive)' }}
                    >
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span style={{ color: 'var(--charcoal)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What we don't do */}
            <div className="card-feature p-8">
              <p className="font-mono-label mb-6" style={{ color: 'var(--forest)', fontSize: '0.65rem' }}>
                What we don&apos;t do
              </p>
              <ul className="space-y-4">
                {dontItems.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'var(--forest)' }}
                    >
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    </div>
                    <span style={{ color: 'var(--charcoal)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPANY ── */}
      <section className="py-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.65rem' }}>
            The Company
          </p>
          <h2 className="headline-md text-white mb-8">
            Trulyty is operated by {siteConfig.legalName}.
          </h2>
          <address style={{ color: 'rgba(240,244,255,0.7)', fontSize: '1rem', lineHeight: 2, fontStyle: 'normal' }}>
            {siteConfig.address}
            <br />
            <a href={siteConfig.phoneHref} style={{ color: 'var(--ivory)', textDecoration: 'underline' }}>
              {siteConfig.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${siteConfig.email}`} style={{ color: 'var(--ivory)', textDecoration: 'underline' }}>
              {siteConfig.email}
            </a>
          </address>
        </div>
      </section>

      {/* ── DISCLAIMER ── */}
      <section className="py-16 px-6" style={{ background: 'var(--ivory)' }}>
        <div
          className="max-w-3xl mx-auto rounded-2xl p-6"
          style={{ border: '1px solid rgba(26,35,64,0.15)', background: 'rgba(255,255,255,0.6)' }}
        >
          <p style={{ color: 'rgba(26,35,64,0.65)', fontSize: '0.82rem', lineHeight: 1.8 }}>{disclaimer}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

