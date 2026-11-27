export const site = {
  name: 'Mekhane Systems',
  domain: 'mekhanesystems.com',
  url: 'https://mekhanesystems.com',
  tagline: 'Systems that run the business, so you don’t have to.',
  description:
    'Mekhane Systems documents, builds, and installs the SOPs, playbooks, and operational workflows that let a growing B2B company scale without everything running through the founder’s head.',
  email: 'hello@mekhanesystems.com',
} as const;

export const nav = [
  { href: '#approach', label: 'Approach' },
  { href: '#fit', label: 'Who We Work With' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
] as const;

export const hero = {
  eyebrow: 'Operations Systems for Scaling B2B Companies',
  body: 'We document, build, and install the SOPs, playbooks, and operational workflows that let your team run without every decision passing through you.',
  ctaPrimary: { label: 'Start a Systems Audit', href: '#contact' },
  ctaSecondary: { label: 'See What We Build', href: '#approach' },
} as const;

export const stats = [
  { value: '120+', label: 'SOPs documented per engagement' },
  { value: '6–8 wks', label: 'average build time' },
  { value: '0→1', label: 'systems built from scratch' },
] as const;

export const valueAdd = [
  { title: 'We document how you actually work', body: 'Not a generic template. We shadow your team and write down the real process, including the exceptions.' },
  { title: 'Playbooks your team will actually use', body: 'Built in the tools you already use, so adoption doesn’t require a new piece of software nobody opens.' },
  { title: 'Built to survive you going on vacation', body: 'The test of a real system is whether the business runs for two weeks without you answering Slack.' },
  { title: 'Systems, not just a Notion page', body: 'We install checkpoints, owners, and review cadences, so documentation doesn’t quietly go stale in a month.' },
] as const;

export const fit = {
  heading: 'Who We Work With',
  intro: 'A strong fit usually looks like this:',
  items: [
    'B2B company with $1M–$15M in annual revenue',
    'Founder or ops lead still personally in the weeds of daily operations',
    'Hiring faster than documented process can keep up',
    'Key workflows exist only in one person’s head',
    'Based in the US or Canada',
  ],
} as const;

export const process = {
  heading: 'How We Install a System',
  steps: [
    { step: '01', title: 'Operations Audit', body: 'We map every recurring workflow in the business and flag where things break or bottleneck on one person.' },
    { step: '02', title: 'Process Mapping', body: 'We document the real process for each core workflow, including the exceptions your team handles informally.' },
    { step: '03', title: 'SOP Build', body: 'We write the playbooks, checklists, and templates your team will use day to day, in your existing tools.' },
    { step: '04', title: 'Systems Install', body: 'We set up the checkpoints, ownership, and review cadence that keep the system alive after we leave.' },
    { step: '05', title: 'Training & Handoff', body: 'We train your team directly on the new system, and hand off a maintenance plan for keeping it current.' },
  ],
} as const;

export const contact = {
  heading: 'Start a Systems Audit',
  body: 'Tell us where things keep breaking, and we’ll tell you plainly whether it’s a hiring problem or a systems problem.',
  email: site.email,
  formNote: 'We personally review every inquiry, usually within one business day.',
} as const;
