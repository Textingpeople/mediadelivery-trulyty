// Non-numeric employer card. Designed to sit on a dark (navy) section background.
const lessons = ['Budgeting', 'Saving habits', 'Paycheck basics', 'Planning ahead'];

export default function ProgramOverview() {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ background: 'rgba(240,244,255,0.06)', border: '1px solid rgba(240,244,255,0.1)' }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-mono-label" style={{ color: 'rgba(240,244,255,0.4)', fontSize: '0.6rem' }}>
            Employer view
          </p>
          <p style={{ color: 'var(--ivory)', fontWeight: 600, marginTop: '0.25rem' }}>Program Overview</p>
        </div>
        <div
          className="px-3 py-1 rounded-full font-mono-label"
          style={{ background: 'rgba(107,143,191,0.2)', color: '#6B8FBF', fontSize: '0.6rem' }}
        >
          Participation only
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="rounded-xl p-4" style={{ background: 'rgba(240,244,255,0.05)' }}>
          <p className="font-mono-label mb-3" style={{ color: 'rgba(240,244,255,0.35)', fontSize: '0.55rem' }}>
            Lessons available
          </p>
          <div className="flex flex-wrap gap-2">
            {lessons.map(l => (
              <span
                key={l}
                className="px-3 py-1 rounded-full"
                style={{ background: 'rgba(240,244,255,0.1)', color: 'var(--ivory)', fontSize: '0.78rem' }}
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl p-4" style={{ background: 'rgba(240,244,255,0.05)' }}>
          <p className="font-mono-label mb-2" style={{ color: 'rgba(240,244,255,0.35)', fontSize: '0.55rem' }}>
            Next workshop
          </p>
          <p style={{ color: 'var(--ivory)', fontSize: '1.1rem', fontWeight: 600 }}>Money Basics</p>
        </div>
      </div>

      <div
        className="rounded-xl p-4 flex items-start gap-3"
        style={{ background: 'rgba(107,143,191,0.12)', border: '1px solid rgba(107,143,191,0.25)' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B8FBF" strokeWidth="2" className="flex-shrink-0 mt-0.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        <p style={{ color: 'rgba(240,244,255,0.75)', fontSize: '0.75rem', lineHeight: 1.5 }}>
          <strong style={{ color: 'var(--ivory)' }}>Privacy protected:</strong> individual budgets are never visible to employers.
        </p>
      </div>
    </div>
  );
}
