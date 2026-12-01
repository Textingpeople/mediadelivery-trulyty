// Mock UI only — the categories and amounts below are illustrative, entered "by the employee".
const categories = [
  { label: 'Groceries', planned: 400, spent: 320 },
  { label: 'Rent', planned: 900, spent: 900 },
  { label: 'Transportation', planned: 150, spent: 85 },
  { label: 'Phone & Internet', planned: 120, spent: 110 },
  { label: 'Savings goal (self-set)', planned: 100, spent: 50 },
];

export default function BudgetPlannerMockup() {
  return (
    <div className="app-card p-6 w-full max-w-sm mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="font-mono-label" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>Budget Planner</p>
          <p style={{ fontWeight: 600, color: 'var(--forest)', fontSize: '1rem' }}>This month&apos;s plan</p>
        </div>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold"
          style={{ background: 'var(--forest)', color: 'white' }}
        >
          A
        </div>
      </div>

      <p className="font-mono-label mb-3" style={{ color: 'rgba(26,35,64,0.5)', fontSize: '0.55rem' }}>
        Spent / planned
      </p>

      {/* Employee-entered categories */}
      <div className="space-y-3 mb-5">
        {categories.map(c => (
          <div key={c.label}>
            <div className="flex justify-between items-center mb-1">
              <span style={{ fontSize: '0.78rem', color: 'var(--charcoal)', fontWeight: 500 }}>{c.label}</span>
              <span className="font-mono-label" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                ${c.spent} / ${c.planned}
              </span>
            </div>
            <div className="rounded-full h-1.5" style={{ background: 'rgba(26,35,64,0.1)' }}>
              <div
                className="h-1.5 rounded-full"
                style={{ width: `${Math.round((c.spent / c.planned) * 100)}%`, background: 'var(--olive)', transition: 'width 1s ease' }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Lesson tip */}
      <div
        className="rounded-xl p-3 flex items-start gap-3"
        style={{ background: 'rgba(61,90,138,0.1)', border: '1px solid rgba(61,90,138,0.2)' }}
      >
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: 'var(--olive)' }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </div>
        <div>
          <p className="font-mono-label mb-1" style={{ color: 'var(--olive)', fontSize: '0.55rem' }}>Lesson tip</p>
          <p style={{ fontSize: '0.72rem', color: 'var(--forest)', lineHeight: 1.5 }}>
            Review your categories once a week — small adjustments add up.
          </p>
        </div>
      </div>
    </div>
  );
}
