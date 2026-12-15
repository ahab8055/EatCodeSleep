/** MVP offer and buyer FAQ (decided 2026-12-15, see docs/redesign/PLAN.md). Numbers here are public promises. */

export const mvpPackage = {
  label: 'Typical engagement',
  headingLines: ['MVP from $10k,', 'live in 6–10 weeks.'] as const,
  description:
    'A fixed-scope build with a written spec, so you know the price and timeline before we start.',
  facts: [
    { value: '$10k+', label: 'Fixed price, written scope' },
    { value: '6–10 wks', label: 'Kickoff to launch' },
    { value: '30 days', label: 'Support after launch' },
    { value: '100%', label: 'Code & IP yours' },
  ],
  includes: ['Product design', 'Web or mobile build', 'Deployment', '30 days post-launch support'],
} as const;

export const faqs = [
  {
    q: 'How much does an MVP cost?',
    a: 'Our MVPs start at $10k. After the discovery call we send a written scope with a fixed price, so you know the cost before any work starts.',
  },
  {
    q: 'How long does it take?',
    a: 'Typically 6–10 weeks from kickoff to launch, depending on scope. You see a working demo halfway through.',
  },
  {
    q: 'How does payment work?',
    a: 'Milestone billing: 30% to start, 40% at the mid-build demo and 30% at launch.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. All code and IP transfer to you on final payment, and the repository lives in your account.',
  },
  {
    q: 'Will you sign an NDA?',
    a: 'Yes. We are happy to sign your NDA before the first call. Every project runs on a fixed-scope contract with a written spec.',
  },
  {
    q: 'Do you work in my time zone?',
    a: 'Yes. We keep daily overlap with US and UK working hours for calls, demos and updates.',
  },
  {
    q: 'What happens after launch?',
    a: '30 days of support are included. After that you can keep us on for new features, AI work and maintenance, or take the code in-house.',
  },
] as const;
