import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, {
  LegalSection,
  KeywordList,
  ContactBlock,
  DisclaimerBox,
  legalLinkStyle,
} from '../components/LegalPage';
import SampleMessages from '../components/SampleMessages';
import { siteConfig, keywordResponses, noSharingSentence, textsNeverLine } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'SMS Policy — Trulyty',
  description:
    'How Trulyty text messaging works: message types, opt-in, opt-out, keyword responses and sample messages.',
};

export default function SmsPolicyPage() {
  return (
    <LegalPage title="SMS Policy" updated="December 1, 2026">
      <LegalSection title="1. Program description">
        <p>
          Trulyty sends two types of text messages to users who opt in: (1) Account Notifications — budget check-ins,
          bill-due reminders you set, and account updates; and (2) Promotional Marketing — new lessons and workshop
          announcements. Each requires separate opt-in.
        </p>
      </LegalSection>

      <LegalSection title="2. How to opt in">
        <p>
          You opt in by checking the optional SMS box(es) at{' '}
          <Link href="/signup" style={legalLinkStyle}>trulyty.com/signup</Link> and providing a mobile number. Consent is
          not a condition of purchase.
        </p>
      </LegalSection>

      <LegalSection title="3. Message frequency and rates">
        <p>Message frequency varies. Message &amp; data rates may apply.</p>
      </LegalSection>

      <LegalSection title="4. Opt out and help">
        <p>
          Reply STOP at any time to opt out. For help, reply HELP, email{' '}
          <a href={`mailto:${siteConfig.email}`} style={legalLinkStyle}>{siteConfig.email}</a> or call{' '}
          <a href={siteConfig.phoneHref} style={legalLinkStyle}>{siteConfig.phoneDisplay}</a>.
        </p>
      </LegalSection>

      <LegalSection title="5. Keyword responses">
        <KeywordList responses={keywordResponses} />
      </LegalSection>

      <LegalSection title="6. Sample messages">
        <SampleMessages />
      </LegalSection>

      <LegalSection title="7. What our texts never ask for">
        <p>{textsNeverLine}</p>
      </LegalSection>

      <LegalSection title="8. Carriers">
        <p>Carriers are not liable for delayed or undelivered messages.</p>
      </LegalSection>

      <LegalSection title="9. Privacy">
        <p>{noSharingSentence}</p>
        <p>
          See our <Link href="/privacy" style={legalLinkStyle}>Privacy Policy</Link> and{' '}
          <Link href="/terms" style={legalLinkStyle}>Terms of Service</Link>.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact">
        <ContactBlock />
      </LegalSection>

      <DisclaimerBox />
    </LegalPage>
  );
}
