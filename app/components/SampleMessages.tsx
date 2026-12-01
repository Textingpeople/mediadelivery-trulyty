import { sampleMessages } from '../../lib/siteConfig';

export default function SampleMessages() {
  return (
    <ol className="space-y-3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {sampleMessages.map((msg, i) => (
        <li
          key={i}
          className="rounded-xl p-4"
          style={{ background: 'rgba(26,35,64,0.04)', border: '1px solid rgba(26,35,64,0.12)' }}
        >
          <p className="font-mono-label mb-2" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            {i + 1}. {msg.type}
          </p>
          <p style={{ color: 'var(--charcoal)', fontSize: '0.9rem', lineHeight: 1.7 }}>{msg.text}</p>
        </li>
      ))}
    </ol>
  );
}
