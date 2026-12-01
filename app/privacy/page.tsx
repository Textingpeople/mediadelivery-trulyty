import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, {
  LegalSection,
  LegalList,
  ContactBlock,
  DisclaimerBox,
  legalLinkStyle,
} from '../components/LegalPage';
import SampleMessages from '../components/SampleMessages';
import { siteConfig, noSharingSentence, textsNeverLine } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy — Trulyty',
  description: 'How Trulyty collects, uses and protects your information, including optional text messaging.',
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 1, 2026">
      <p>
        <strong>{siteConfig.dba}</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates Trulyty at{' '}
        <strong>{siteConfig.domain}</strong>. This Privacy Policy explains what information we collect, how we use it and the
        choices you have.
      </p>

      <LegalSection title="1. Information we collect">
        <LegalList
          items={[
            'Your name and email address',
            'The Company ID you use to join through your employer',
            'Information you choose to enter, such as budget categories and bills',
            'Your mobile number, only if you provide it for text messages',
            'Basic usage data, such as pages visited and lessons completed',
          ]}
        />
        <p>
          <strong>Trulyty does not connect to bank, investment or loan accounts.</strong> Everything in your budget planner
          and bill calendar is information you type in yourself.
        </p>
      </LegalSection>

      <LegalSection title="2. How we use your information">
        <LegalList
          items={[
            'To create and manage your Trulyty account',
            'To connect your account to your employer’s Trulyty program using your Company ID',
            'To provide lessons, your budget planner and your bill calendar',
            'To send the email and text reminders you choose',
            'To provide aggregate participation information to your employer',
            'To improve the Service and to comply with legal obligations',
          ]}
        />
      </LegalSection>

      <LegalSection title="3. Employers">
        <p>
          Employers receive aggregate participation information only and never see individual budgets, bills or messages.
        </p>
      </LegalSection>

      <LegalSection title="4. Text messaging (SMS)">
        <p>
          If you opt in, we send two types of text messages, each with its own separate, optional opt-in: Account
          Notifications (budget check-ins, bill-due reminders you set, and account updates) and Promotional Marketing (new
          lessons and workshop announcements).
        </p>
        <LegalList
          items={[
            'You opt in by checking the optional SMS box(es) at signup and providing a mobile number.',
            'Consent is optional and is not a condition of purchase.',
            'Message frequency varies. Message & data rates may apply.',
            'Reply STOP at any time to opt out. Reply HELP for help.',
          ]}
        />
        <p>
          Read our full{' '}
          <Link href="/sms-policy" style={legalLinkStyle}>SMS Policy</Link>. Sample messages:
        </p>
        <SampleMessages />
        <p>{textsNeverLine}</p>
      </LegalSection>

      <LegalSection title="5. How we share information">
        <p>
          We share information with your employer only as described above (aggregate participation information), with service
          providers who help us run the Service under appropriate obligations, and where required by law. We do not sell your
          personal information.
        </p>
        <p>{noSharingSentence}</p>
        <p>
          Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.
        </p>
      </LegalSection>

      <LegalSection title="6. Your choices">
        <p>You can:</p>
        <LegalList
          items={[
            'Ask to access the personal information we hold about you',
            'Ask us to correct inaccurate information',
            'Ask us to delete your account and associated data',
            'Opt out of text messages at any time by replying STOP',
            'Turn off email or text reminders you have set',
          ]}
        />
        <p>
          To make a request, contact us at{' '}
          <a href={`mailto:${siteConfig.email}`} style={legalLinkStyle}>{siteConfig.email}</a>.
        </p>
      </LegalSection>

      <LegalSection title="7. Data security">
        <p>
          We use reasonable administrative, technical and organizational safeguards to protect your information. No method of
          transmission over the internet or electronic storage is completely secure, so we cannot promise absolute security.
        </p>
      </LegalSection>

      <LegalSection title="8. Children">
        <p>Trulyty is not directed to children under 13, and we do not knowingly collect information from them.</p>
      </LegalSection>

      <LegalSection title="9. Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. We will update the &quot;Last updated&quot; date at the top of
          this page when we do. See also our <Link href="/terms" style={legalLinkStyle}>Terms of Service</Link>.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact us">
        <p>For questions about this Privacy Policy, please contact us:</p>
        <ContactBlock />
      </LegalSection>

      <DisclaimerBox />
    </LegalPage>
  );
}

