import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { disclaimer } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'Product — Trulyty',
  description:
    'Short financial-literacy lessons, an employee-owned budget planner and a bill calendar with reminders employees choose.',
};

const lessons = [
  'Budgeting basics',
  'Building a savings habit',
  'Understanding your paycheck',
  'Planning for big purchases',
  'Avoiding late fees',
];

const Check = ({ stroke = 'white' }: { stroke?: string }) => (
  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="3">
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export default function ProductPage() {
  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      {/* ── HERO ── */}
      <section className="relative pt-48 pb-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
            The Product
          </p>
          <h1 className="headline-xl text-white mb-8">
            One simple place for
            <br />
            <em className="italic-accent">everyday money habits.</em>
          </h1>
          <p style={{ color: 'rgba(240,244,255,0.7)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto 2.5rem' }}>
            Three simple tools: short lessons, a budget planner and a bill calendar with reminders.
          </p>
          <Link href="/signup" className="btn-primary">
            Get Started
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ── LESSONS LIBRARY ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              Lessons Library
            </p>
            <h2 className="headline-lg mb-6" style={{ color: 'var(--forest)' }}>
              Short lessons,
              <br />
              <em className="italic-accent">plain language.</em>
            </h2>
            <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '1rem', lineHeight: 1.8 }}>
              Each lesson takes about five to ten minutes. Employees pick the topics that matter to them and learn at their own pace.
            </p>
          </div>
          <div className="card-feature p-8">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
              Lesson topics
            </p>
            <ul className="space-y-4">
              {lessons.map(l => (
                <li key={l} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--olive)' }}>
                    <Check />
                  </div>
                  <span style={{ color: 'var(--charcoal)', fontSize: '0.95rem' }}>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── BUDGET PLANNER ── */}
      <section className="py-28 px-6" style={{ background: 'var(--white)' }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="card-feature p-8 md:order-1 order-2">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
              How the planner works
            </p>
            <ul className="space-y-4">
              {[
                'Employees type in their own spending categories',
                'They set a plan for each category for the month',
                'A weekly check-in reminds them to review',
                'Nothing is linked — every entry is typed in by the employee',
              ].map(item => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'var(--olive)' }}>
                    <Check />
                  </div>
                  <span style={{ color: 'var(--charcoal)', fontSize: '0.95rem', lineHeight: 1.6 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:order-2 order-1">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              Budget Planner
            </p>
            <h2 className="headline-lg mb-6" style={{ color: 'var(--forest)' }}>
              A plan
              <br />
              <em className="italic-accent">they own.</em>
            </h2>
            <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '1rem', lineHeight: 1.8 }}>
              A simple monthly planner built from the employee&apos;s own categories, with a weekly check-in to keep it fresh.
            </p>
          </div>
        </div>
      </section>

      {/* ── BILL CALENDAR ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              Bill Calendar &amp; Reminders
            </p>
            <h2 className="headline-lg mb-6" style={{ color: 'var(--forest)' }}>
              Stay ahead
              <br />
              <em className="italic-accent">of due dates.</em>
            </h2>
            <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '1rem', lineHeight: 1.8 }}>
              Employees add their own bills and choose email or optional SMS reminders before each due date. They can turn reminders off at any time.
            </p>
          </div>
          <div className="card-feature p-8">
            <p className="font-mono-label mb-4" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
              About SMS reminders
            </p>
            <p style={{ color: 'var(--charcoal)', fontSize: '0.95rem', lineHeight: 1.75 }}>
              SMS reminders are optional and only sent to employees who opt in.
            </p>
          </div>
        </div>
      </section>

      {/* ── YOUR DATA, YOUR CHOICE ── */}
      <section className="py-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-6" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
            Privacy First
          </p>
          <h2 className="headline-lg text-white mb-8">
            Your data,
            <br />
            <em className="italic-accent">your choice.</em>
          </h2>
          <p style={{ color: 'rgba(240,244,255,0.75)', fontSize: '1.05rem', lineHeight: 1.8 }}>
            Employees enter their own information. Trulyty does not connect to bank, investment or loan accounts, and employers never see individual budgets.
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="headline-lg mb-8" style={{ color: 'var(--forest)' }}>
            Ready for
            <br />
            <em className="italic-accent">money peace of mind?</em>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup" className="btn-forest">
              Get Started
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/for-employers" className="btn-outline" style={{ color: 'var(--forest)', borderColor: 'rgba(26,35,64,0.3)' }}>
              For Employers
            </Link>
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER ── */}
      <section className="pb-16 px-6" style={{ background: 'var(--ivory)' }}>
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

