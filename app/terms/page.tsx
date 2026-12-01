import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, {
  LegalSection,
  LegalList,
  KeywordList,
  ContactBlock,
  DisclaimerBox,
  legalLinkStyle,
} from '../components/LegalPage';
import SampleMessages from '../components/SampleMessages';
import { siteConfig, keywordResponses, noSharingSentence, textsNeverLine, disclaimer } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'Terms of Service — Trulyty',
  description: 'The terms that govern your use of Trulyty, including optional text messaging.',
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 1, 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of the website at{' '}
        <strong>{siteConfig.domain}</strong> and related services (collectively, the &quot;Service&quot;), operated by{' '}
        <strong>{siteConfig.dba}</strong>. By accessing or using the Service, you agree to be bound by these Terms. If you do
        not agree, you may not use the Service.
      </p>

      <LegalSection title="1. Description of Service">
        <p>
          Trulyty is a workplace money-habits program offered by participating employers. The Service includes:
        </p>
        <LegalList
          items={[
            'Short financial-literacy lessons',
            'A budget planner in which you enter your own spending categories',
            'A bill-due calendar in which you add your own bills and choose reminders',
            'Optional email and text message reminders and notifications',
            'Live Money Basics workshops offered through participating employers',
          ]}
        />
      </LegalSection>

      <LegalSection title="2. Eligibility">
        <p>
          To use the Service, you must be at least 18 years of age and have a Company ID provided by your employer. The
          Service is intended for use through an employer that has enrolled in Trulyty.
        </p>
      </LegalSection>

      <LegalSection title="3. Account registration">
        <p>
          To create an account, you provide accurate and complete information, including your name, email address and Company
          ID, and a mobile number only if you choose to receive text messages. Trulyty does not ask you to create a password
          during this request. You are responsible for the information you provide.
        </p>
        <p>
          Please contact us at{' '}
          <a href={`mailto:${siteConfig.email}`} style={legalLinkStyle}>{siteConfig.email}</a> if you suspect unauthorized
          use of your account.
        </p>
      </LegalSection>

      <LegalSection title="4. Not advice">
        <p>{disclaimer}</p>
        <p>
          Trulyty does not connect to bank, investment or loan accounts. The budget categories and bills in the Service are
          entered by you. Consult a qualified professional for decisions specific to your situation.
        </p>
      </LegalSection>

      <LegalSection title="5. SMS terms">
        <p>
          Trulyty offers optional text messaging. Each message type below requires its own separate, optional opt-in, and
          you may choose one, both or neither. See also our{' '}
          <Link href="/sms-policy" style={legalLinkStyle}>SMS Policy</Link>.
        </p>
        <LegalList
          items={[
            'Account Notifications: budget check-ins, bill-due reminders you set, and account updates.',
            'Promotional Marketing: new lessons and workshop announcements.',
            'Consent is optional and is not a condition of purchase.',
            'Message frequency varies. Message & data rates may apply.',
            'Reply STOP at any time to opt out. Reply HELP for help.',
            'Carriers are not liable for delayed or undelivered messages.',
          ]}
        />
        <p>
          For help, email <a href={`mailto:${siteConfig.email}`} style={legalLinkStyle}>{siteConfig.email}</a> or call{' '}
          <a href={siteConfig.phoneHref} style={legalLinkStyle}>{siteConfig.phoneDisplay}</a>.
        </p>

        <p className="font-mono-label" style={{ color: 'var(--olive)', fontSize: '0.65rem', paddingTop: '0.5rem' }}>
          Keyword responses
        </p>
        <KeywordList responses={keywordResponses} />

        <p className="font-mono-label" style={{ color: 'var(--olive)', fontSize: '0.65rem', paddingTop: '0.5rem' }}>
          Sample messages
        </p>
        <SampleMessages />

        <p>{textsNeverLine}</p>
        <p>{noSharingSentence}</p>
      </LegalSection>

      <LegalSection title="6. Privacy">
        <p>
          Your use of the Service is also governed by our{' '}
          <Link href="/privacy" style={legalLinkStyle}>Privacy Policy</Link>, which is incorporated into these Terms by
          reference. Employers receive aggregate participation information only and never see your individual budgets,
          bills or messages.
        </p>
      </LegalSection>

      <LegalSection title="7. Acceptable use">
        <p>You agree not to:</p>
        <LegalList
          items={[
            'Use the Service for any unlawful purpose',
            'Attempt to gain unauthorized access to any part of the Service',
            'Provide false or misleading information during registration',
            "Use another person's Company ID or account",
            'Interfere with or disrupt the integrity or performance of the Service',
          ]}
        />
      </LegalSection>

      <LegalSection title="8. Termination">
        <p>
          We may suspend or terminate your access at any time for violation of these Terms or at the request of your
          employer. You may also ask us to delete your account at any time by contacting{' '}
          <a href={`mailto:${siteConfig.email}`} style={legalLinkStyle}>{siteConfig.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="9. Limitation of liability">
        <p>
          To the fullest extent permitted by law, Trulyty shall not be liable for any indirect, incidental, special,
          consequential or punitive damages arising from your use of or inability to use the Service, including any
          decisions you make based on information provided through the Service.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes to these Terms">
        <p>
          We may update these Terms from time to time. We will update the &quot;Last updated&quot; date at the top of this
          page when we do. Continued use of the Service after changes constitutes acceptance of the updated Terms.
        </p>
      </LegalSection>

      <LegalSection title="11. Contact us">
        <p>For questions about these Terms, please contact us:</p>
        <ContactBlock />
      </LegalSection>

      <DisclaimerBox />
    </LegalPage>
  );
}

