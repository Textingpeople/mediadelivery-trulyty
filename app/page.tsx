'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Nav from './components/Nav';
import Footer from './components/Footer';
import BudgetPlannerMockup from './components/BudgetPlannerMockup';
import BillCalendarMockup from './components/BillCalendarMockup';
import ProgramOverview from './components/ProgramOverview';
import { siteConfig } from '../lib/siteConfig';

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          background: 'linear-gradient(135deg, #0D1526 0%, #1A2340 40%, #1E2D52 70%, #0D1526 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Animated grid background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(61,90,138,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(61,90,138,0.15) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Glow orbs */}
        <div
          className="absolute"
          style={{
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(61,90,138,0.25) 0%, transparent 70%)',
            top: '-100px',
            right: '-100px',
          }}
        />
        <div
          className="absolute"
          style={{
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(107,143,191,0.15) 0%, transparent 70%)',
            bottom: '100px',
            left: '-50px',
          }}
        />

        {/* Content */}
        <div
          className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-32 pb-20"
          style={{
            opacity: heroLoaded ? 1 : 0,
            transform: heroLoaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease, transform 1s ease',
          }}
        >
          <div className="max-w-3xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(61,90,138,0.2)',
                border: '1px solid rgba(61,90,138,0.4)',
              }}
            >
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#6B8FBF' }} />
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', fontWeight: 500 }}>
                Workplace Financial Literacy
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: 'white',
                marginBottom: '1.5rem',
              }}
            >
              Money clarity,
              <br />
              <span style={{ color: '#6B8FBF' }}>for every employee,</span>
              <br />
              truly.
            </h1>

            {/* Subheading */}
            <p
              style={{
                color: 'rgba(255,255,255,0.6)',
                fontSize: '1.15rem',
                lineHeight: 1.7,
                maxWidth: '520px',
                marginBottom: '2.5rem',
              }}
            >
              {siteConfig.subhead}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2"
                style={{
                  background: '#3D5A8A',
                  color: 'white',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  padding: '0.875rem 2rem',
                  borderRadius: '10px',
                  transition: 'background 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#4A6FA0'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#3D5A8A'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Get Started
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/for-employers"
                className="inline-flex items-center gap-2"
                style={{
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  padding: '0.875rem 2rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
              >
                For Employers
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* ── HERO POINTS ── */}
      <section style={{ background: 'var(--forest)', borderTop: '1px solid rgba(240,244,255,0.08)' }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
                title: 'Private by design',
                desc: 'Employees enter their own budgets and bills. Employers see participation only — never individual finances.',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                ),
                title: 'Lessons in minutes',
                desc: 'Short, plain-language lessons on budgeting, saving habits and planning ahead.',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                ),
                title: 'Reminders they choose',
                desc: 'Employees add the bills and check-ins they want reminders for, and turn them off anytime.',
              },
            ].map((pillar, i) => (
              <div key={i} className="flex items-start gap-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(240,244,255,0.1)', color: 'rgba(240,244,255,0.7)' }}
                >
                  {pillar.icon}
                </div>
                <div>
                  <p style={{ color: 'var(--ivory)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                    {pillar.title}
                  </p>
                  <p style={{ color: 'rgba(240,244,255,0.6)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDITORIAL STATEMENT ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            Why Trulyty
          </p>
          <h2 className="headline-lg mb-8" style={{ color: 'var(--forest)' }}>
            Built to help employers give their teams <em className="italic-accent">practical money skills</em> — without the jargon.
          </h2>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="pb-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                label: 'Bite-size lessons',
                body: 'Budgeting basics, building a savings habit, understanding a paycheck, planning for big purchases. Five to ten minutes each.',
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
              <div key={i} className="card-feature p-8" style={{ minHeight: '240px' }}>
                <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.6rem', lineHeight: 1.5 }}>
                  {f.label}
                </p>
                <p style={{ color: 'var(--charcoal)', fontSize: '0.95rem', lineHeight: 1.75 }}>
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── HOW IT WORKS ── */}
      <section className="py-28 px-6" style={{ background: 'var(--white)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              How It Works
            </p>
            <h2 className="headline-lg" style={{ color: 'var(--forest)' }}>
              Simple for employers,
              <br />
              <em className="italic-accent">easy for employees.</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Employer enrolls',
                desc: 'Your company signs up and shares a Company ID with employees.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M9 17h6" />
                  </svg>
                ),
              },
              {
                num: '02',
                title: 'Employees join',
                desc: 'Employees create an account with the Company ID and pick the lessons that interest them.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
              },
              {
                num: '03',
                title: 'Plan and remind',
                desc: 'They build a simple monthly plan and add the bills they want reminders for.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                ),
              },
              {
                num: '04',
                title: 'Build habits',
                desc: 'Weekly check-ins and new lessons keep good money habits going.',
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                ),
              },
            ].map((step, i) => (
              <div key={step.num} className="relative">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: 'rgba(26,35,64,0.08)', color: 'var(--forest)' }}
                >
                  {step.icon}
                </div>
                <p className="font-mono-label mb-3" style={{ color: 'rgba(26,35,64,0.45)', fontSize: '0.65rem' }}>
                  {step.num}
                </p>
                <h3 className="font-serif mb-3" style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--forest)' }}>
                  {step.title}
                </h3>
                <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                  {step.desc}
                </p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-5 -right-3 z-10">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(26,35,64,0.25)" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── APP UI DEMO ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="font-mono-label mb-6" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
              The Experience
            </p>
            <h2 className="headline-lg" style={{ color: 'var(--forest)' }}>
              A plan and a calendar,
              <br />
              <em className="italic-accent">built by the employee.</em>
            </h2>
            <p
              style={{
                color: 'rgba(26,35,64,0.7)',
                fontSize: '1rem',
                lineHeight: 1.8,
                maxWidth: '460px',
                margin: '1.5rem auto 0',
              }}
            >
              Employees type in their own categories and bills. Nothing is linked and no accounts are connected.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <p className="font-mono-label mb-4" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                Budget Planner
              </p>
              <p className="headline-md mb-6" style={{ color: 'var(--forest)', fontSize: '1.5rem' }}>
                A simple plan, in their own words
              </p>
              <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '2rem' }}>
                Employees choose their categories, set what they plan to spend, and do a quick check-in each week.
              </p>
              <div className="animate-float">
                <BudgetPlannerMockup />
              </div>
            </div>

            <div>
              <p className="font-mono-label mb-4" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                Bill Calendar
              </p>
              <p className="headline-md mb-6" style={{ color: 'var(--forest)', fontSize: '1.5rem' }}>
                Stay ahead of due dates
              </p>
              <p style={{ color: 'rgba(26,35,64,0.7)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '2rem' }}>
                Employees add the bills they want to keep track of and choose how they would like to be reminded.
              </p>
              <div className="animate-float-delay">
                <BillCalendarMockup />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ── EMPLOYER SECTION ── */}
      <section className="py-28 px-6" style={{ background: 'var(--forest)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-mono-label mb-6" style={{ color: 'rgba(240,244,255,0.5)', fontSize: '0.65rem' }}>
                For HR Teams
              </p>
              <h2 className="headline-lg text-white mb-6">
                A benefit employees
                <br />
                <em className="italic-accent">can actually use.</em>
              </h2>
              <p style={{ color: 'rgba(240,244,255,0.7)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
                Trulyty gives your team practical money skills while you see participation only — never individual finances.
              </p>
              <div className="space-y-4">
                {[
                  'Simple rollout with a Company ID',
                  'Employers see aggregate participation only',
                  'Live Money Basics workshops for your team',
                  'Dedicated onboarding support',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(240,244,255,0.15)', border: '1px solid rgba(240,244,255,0.2)' }}
                    >
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p style={{ color: 'var(--ivory)', fontSize: '0.92rem' }}>{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/for-employers" className="btn-primary">
                  Learn More for Employers
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            <ProgramOverview />
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-28 px-6" style={{ background: 'var(--ivory)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono-label mb-8" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
            Get Started
          </p>
          <h2 className="headline-lg mb-10" style={{ color: 'var(--forest)' }}>
            Ready to bring
            <br />
            <em className="italic-accent">money clarity to your team?</em>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/talk-to-sales" className="btn-forest">
              Talk to Sales
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/signup" className="btn-forest" style={{ background: 'var(--olive)' }}>
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

