import type { ReactNode } from 'react';
import Link from 'next/link';
import Nav from './Nav';
import Footer from './Footer';
import { siteConfig, disclaimer } from '../../lib/siteConfig';

export const legalLinkStyle = { color: 'var(--olive)', textDecoration: 'underline' } as const;

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-serif mb-4" style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--forest)' }}>
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2">
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Keyword auto-replies, rendered word for word from siteConfig.keywordResponses.
export function KeywordList({ responses }: { responses: Record<string, string> }) {
  return (
    <div className="space-y-3">
      {Object.entries(responses).map(([keyword, text]) => (
        <div
          key={keyword}
          className="rounded-xl p-4"
          style={{ background: 'rgba(26,35,64,0.04)', border: '1px solid rgba(26,35,64,0.12)' }}
        >
          <p className="font-mono-label mb-2" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            {keyword}
          </p>
          <p style={{ color: 'var(--charcoal)', fontSize: '0.9rem', lineHeight: 1.7 }}>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function ContactBlock() {
  return (
    <div>
      <p>
        <strong>{siteConfig.dba}</strong>
      </p>
      <p>{siteConfig.address}</p>
      <p>
        Phone: <a href={siteConfig.phoneHref} style={legalLinkStyle}>{siteConfig.phoneDisplay}</a>
      </p>
      <p>
        Email: <a href={`mailto:${siteConfig.email}`} style={legalLinkStyle}>{siteConfig.email}</a>
      </p>
    </div>
  );
}

export function DisclaimerBox() {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ border: '1px solid rgba(26,35,64,0.15)', background: 'rgba(255,255,255,0.6)' }}
    >
      <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.82rem', lineHeight: 1.8 }}>{disclaimer}</p>
    </div>
  );
}

export function LegalCrossLinks() {
  return (
    <p>
      Related:{' '}
      <Link href="/sms-policy" style={legalLinkStyle}>SMS Policy</Link>,{' '}
      <Link href="/terms" style={legalLinkStyle}>Terms of Service</Link> and{' '}
      <Link href="/privacy" style={legalLinkStyle}>Privacy Policy</Link>.
    </p>
  );
}

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      {/* ── HERO ── */}
      <section className="pt-40 pb-20 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-4xl mx-auto">
          <p className="font-mono-label mb-6" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
            Legal
          </p>
          <h1 className="headline-xl text-white mb-4" style={{ maxWidth: '560px' }}>
            {title}
          </h1>
          {updated && (
            <p style={{ color: 'rgba(240,244,255,0.65)', fontSize: '0.85rem' }}>Last updated: {updated}</p>
          )}
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section className="py-20 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-10" style={{ fontSize: '0.92rem', lineHeight: 1.8, color: 'rgba(26,35,64,0.85)' }}>
            {children}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
