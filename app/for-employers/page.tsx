import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import ProgramOverview from '../components/ProgramOverview';

export const metadata: Metadata = {
  title: 'For Employers — Trulyty',
  description:
    'Offer your team practical money skills: short lessons, a budget planner and bill reminders. Employers see aggregate participation only.',
};

const Check = () => (
  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export default function ForEmployersPage() {
  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      {/* ── HERO ── */}
      <section className="relative pt-48 pb-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
            For Employers
          </p>
          <h1 className="headline-xl text-white mb-8">
            Practical money skills
            <br />
            <em className="italic-accent">for your team.</em>
          </h1>
          <p style={{ color: 'rgba(240,244,255,0.7)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto 2.5rem' }}>
            Built to help employers give their teams practical money skills — without the jargon.
          </p>
          <Link href="/talk-to-sales" className="btn-primary">
            Talk to Sales
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ── WHY IT MATTERS ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            Why It Matters
          </p>
          <h2 className="headline-lg mb-8" style={{ color: 'var(--forest)' }}>
            Everyday money skills
            <br />
            <em className="italic-accent">are worth teaching.</em>
          </h2>
          <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '1.05rem', lineHeight: 1.8 }}>
            Most people were never taught how to make a simple plan, read a paycheck or keep track of due dates. Trulyty offers
            those basics in plain language, in short lessons, without judgment and without jargon.
          </p>
        </div>
      </section>

      {/* ── WHAT EMPLOYEES GET ── */}
      <section className="pb-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono-label" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              What Employees Get
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                label: 'Bite-size lessons',
                body: 'Budgeting basics, building a savings habit, understanding a paycheck and planning for big purchases. Five to ten minutes each.',
              },
              {
                label: 'A budget planner they own',
                body: 'Employees create their own categories and plans. Nothing is linked and no accounts are connected.',
              },
              {
                label: 'Bill-due reminders',
                body: 'Employees add their bills and choose whether to get email or text reminders before each due date.',
              },
            ].map((f, i) => (
              <div key={i} className="card-feature p-8" style={{ minHeight: '220px' }}>
                <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.6rem', lineHeight: 1.5 }}>
                  {f.label}
                </p>
                <p style={{ color: 'var(--charcoal)', fontSize: '0.95rem', lineHeight: 1.75 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT EMPLOYERS SEE ── */}
      <section className="py-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-mono-label mb-6" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
                What Employers See
              </p>
              <h2 className="headline-lg text-white mb-6">
                Participation,
                <br />
                <em className="italic-accent">never individual finances.</em>
              </h2>
              <p style={{ color: 'rgba(240,244,255,0.7)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
                Employers see aggregate participation — for example, how many lessons have been completed. Individual budgets and bills are never visible to employers.
              </p>
              <div className="space-y-4">
                {[
                  'Aggregate participation only',
                  'Lessons completed across your team',
                  'No individual budgets or bills',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(240,244,255,0.15)', border: '1px solid rgba(240,244,255,0.2)' }}
                    >
                      <Check />
                    </div>
                    <p style={{ color: 'var(--ivory)', fontSize: '0.92rem' }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <ProgramOverview />
          </div>
        </div>
      </section>

      {/* ── ROLLOUT ── */}
      <section className="py-28 px-6" style={{ background: 'var(--white)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              Rollout
            </p>
            <h2 className="headline-lg" style={{ color: 'var(--forest)' }}>
              Simple to
              <br />
              <em className="italic-accent">get started.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Share a Company ID',
                desc: 'Your company signs up and shares a Company ID with employees so they can join.',
              },
              {
                num: '02',
                title: 'Onboarding support',
                desc: 'Our team helps you introduce the program to your employees and answer their questions.',
              },
              {
                num: '03',
                title: 'Optional live workshops',
                desc: 'Add live Money Basics workshops for your team to go along with the on-demand lessons.',
              },
            ].map(step => (
              <div key={step.num}>
                <p className="font-mono-label mb-4" style={{ color: 'rgba(26,35,64,0.45)', fontSize: '0.65rem' }}>
                  {step.num}
                </p>
                <h3 className="font-serif mb-3" style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--forest)' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.9rem', lineHeight: 1.75 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING + CTA ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            Pricing
          </p>
          <h2 className="headline-lg mb-6" style={{ color: 'var(--forest)' }}>
            Ready to talk
            <br />
            <em className="italic-accent">about your team?</em>
          </h2>
          <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '1rem', lineHeight: 1.8, maxWidth: '460px', margin: '0 auto 2.5rem' }}>
            Pricing scales with the size of your team. Talk to us for a quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/talk-to-sales" className="btn-forest">
              Talk to Sales
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/product" className="btn-outline" style={{ color: 'var(--forest)', borderColor: 'rgba(26,35,64,0.3)' }}>
              See the Product
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

