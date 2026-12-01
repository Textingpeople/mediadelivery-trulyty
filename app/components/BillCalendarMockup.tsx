import { sampleMessages } from '../../lib/siteConfig';

// Mock UI only — the bills below are illustrative, entered "by the employee".
const bills = [
  { label: 'Rent', date: 'Dec 1' },
  { label: 'Phone bill', date: 'Dec 5' },
  { label: 'Internet', date: 'Dec 9' },
  { label: 'Streaming subscription', date: 'Dec 14' },
];

export default function BillCalendarMockup() {
  return (
    <div className="app-card p-5 w-full max-w-sm mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-4" style={{ borderBottom: '1px solid rgba(26,35,64,0.08)' }}>
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--forest)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </div>
          <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--forest)' }}>Upcoming bills</p>
        </div>
        <div
          className="px-3 py-1 rounded-full font-mono-label"
          style={{ background: 'rgba(61,90,138,0.12)', color: 'var(--olive)', fontSize: '0.55rem' }}
        >
          Reminders on
        </div>
      </div>

      {/* Employee-entered bills */}
      <div className="space-y-2 mb-5">
        {bills.map(b => (
          <div
            key={b.label}
            className="flex items-center justify-between rounded-xl px-3 py-2.5"
            style={{ background: 'rgba(26,35,64,0.04)', border: '1px solid rgba(26,35,64,0.08)' }}
          >
            <span style={{ fontSize: '0.8rem', color: 'var(--charcoal)', fontWeight: 500 }}>{b.label}</span>
            <span className="font-mono-label" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>{b.date}</span>
          </div>
        ))}
      </div>

      {/* Text-message preview */}
      <p className="font-mono-label mb-2" style={{ color: 'rgba(26,35,64,0.5)', fontSize: '0.55rem' }}>
        Sample text reminder
      </p>
      <div
        className="px-3 py-2"
        style={{
          background: 'var(--forest)',
          color: 'white',
          fontSize: '0.72rem',
          lineHeight: 1.5,
          borderRadius: '16px 16px 16px 4px',
        }}
      >
        {sampleMessages[2].text}
      </div>
    </div>
  );
}
