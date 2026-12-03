export const siteConfig = {
  brand: 'Trulyty',
  domain: 'trulyty.com',
  url: 'https://trulyty.com',
  legalName: 'Media Delivery Solutions LLC',
  dba: 'Media Delivery Solutions LLC d/b/a Trulyty',
  address: '9 Johnston Dr, Bloomsbury, NJ 08804',
  phoneDisplay: '+1 (844) 623-3905',
  phoneHref: 'tel:+18446233905',
  email: 'support@trulyty.com',
  tagline: 'Money clarity, truly.',
  subhead: 'Short lessons, a simple budget planner and bill reminders your team will actually use.',
};

export const disclaimer =
  'Trulyty provides general financial education and budgeting tools for informational purposes only. Trulyty is not a bank, lender, or financial advisor; it does not provide investment, tax, legal, or credit advice, does not access or move money, and does not offer loans. Trulyty is operated by Media Delivery Solutions LLC.';

export const noSharingSentence =
  'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.';

export const textsNeverLine =
  'Trulyty texts never ask for passwords, bank account numbers, card numbers, or Social Security numbers.';

export const sampleMessages = [
  { type: 'Account Notification', text: "Trulyty: You're subscribed to Trulyty account alerts. Msg frequency varies. Msg & data rates may apply. Reply HELP for help. Reply STOP to opt out." },
  { type: 'Account Notification', text: "Trulyty: Your weekly budget check-in is ready. Log in to review this week's spending categories. Reply STOP to opt out." },
  { type: 'Account Notification', text: 'Trulyty: Reminder: a bill you added to your Trulyty bill calendar is due in 3 days. Log in to view details. Reply STOP to opt out.' },
  { type: 'Promotional', text: 'Trulyty: New this month: a 10-minute lesson on building a simple monthly budget. Find it in your Trulyty dashboard. Reply STOP to opt out.' },
  { type: 'Promotional', text: 'Trulyty: Your Trulyty program is hosting a live Money Basics workshop next week. Save your seat in the app. Reply STOP to opt out.' },
];

export const keywordResponses = {
  START: 'Trulyty: You have been successfully subscribed to messages. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel',
  HELP: 'Trulyty: support@trulyty.com for help. Message & data rates may apply. Msg frequency varies. Reply HELP for help, STOP to cancel.',
  STOP: 'Trulyty: You have successfully been unsubscribed & will not receive any more messages from this number. Reply START to resubscribe',
};
