'use client';

import Link from 'next/link';
import { siteConfig, disclaimer } from '../../lib/siteConfig';

const linkColumns = [
  {
    heading: 'Product',
    links: [
      { label: 'Product', href: '/product' },
      { label: 'For Employers', href: '/for-employers' },
      { label: 'Get Started', href: '/signup' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Talk to Sales', href: '/talk-to-sales' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'SMS Policy', href: '/sms-policy' },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--forest)', color: 'var(--ivory)' }}>
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Top row */}
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  fontWeight: 600,
                  fontSize: '1.4rem',
                  color: 'rgba(240,244,255,0.85)',
                  letterSpacing: '-0.01em',
                }}
              >
                {siteConfig.brand}
              </span>
            </div>
            <p
              className="headline-md italic-accent mb-6"
              style={{ color: 'rgba(240,244,255,0.7)', maxWidth: '320px', fontSize: '1.4rem' }}
            >
              {siteConfig.tagline}
            </p>
            <p style={{ color: 'rgba(240,244,255,0.45)', fontSize: '0.85rem', lineHeight: '1.7', maxWidth: '280px' }}>
              Financial-literacy lessons, budgeting and bill reminders for employees.
            </p>
            <p style={{ color: 'rgba(240,244,255,0.35)', fontSize: '0.78rem', lineHeight: '1.7', maxWidth: '280px', marginTop: '0.75rem' }}>
              {siteConfig.address}
              <br />
              <a href={siteConfig.phoneHref} style={{ color: 'inherit' }}>{siteConfig.phoneDisplay}</a>
              {' · '}
              <a href={`mailto:${siteConfig.email}`} style={{ color: 'inherit' }}>{siteConfig.email}</a>
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map(col => (
            <div key={col.heading}>
              <p className="font-mono-label mb-6" style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.65rem' }}>
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map(item => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      style={{ color: 'rgba(240,244,255,0.6)', fontSize: '0.9rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = 'var(--ivory)')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240,244,255,0.6)')}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(240,244,255,0.1)', paddingTop: '2rem' }}>
          {/* Disclaimer */}
          <p style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.72rem', lineHeight: 1.7, maxWidth: '860px', marginBottom: '1.5rem' }}>
            {disclaimer}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono-label" style={{ color: 'rgba(240,244,255,0.3)', fontSize: '0.65rem' }}>
              © {new Date().getFullYear()} {siteConfig.dba}. All rights reserved.
            </p>
            <p className="font-mono-label" style={{ color: 'rgba(240,244,255,0.3)', fontSize: '0.65rem' }}>
              {siteConfig.domain}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
