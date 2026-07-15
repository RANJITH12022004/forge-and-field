const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const site = {
  name: 'Forge & Field',
  wordmark: 'FORGE & FIELD',
  logoMark: asset('brand/forge-and-field-logo-mark.svg'),
  logoPrimary: asset('brand/forge-and-field-logo-primary.svg'),
  email: 'weareforgeandfield@gmail.com',
  phones: [
    { display: '+91 99450 68803', href: 'tel:+919945068803' },
    { display: '+91 63602 86938', href: 'tel:+916360286938' },
  ],
  social: [
    { label: 'Instagram', href: '#', comingSoon: true },
    { label: 'LinkedIn', href: '#', comingSoon: true },
  ],
} as const

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const

export const hero = {
  lineThin: 'We build the software that',
  lineBold: 'actually solves it.',
  subhead:
    'Forge & Field — custom software and AI engineering for your businesses.',
  cta: 'Get in Touch',
} as const

export const statement =
  "We don't sell software. We solve the problem you actually have." as const

export const services = [
  {
    number: '01',
    title: 'Custom Software',
    description:
      'Full-stack web and mobile systems built around how a business actually operates, not around a generic template.',
  },
  {
    number: '02',
    title: 'AI Integration',
    description:
      'Practical AI built into real workflows: automation, data intelligence, and decision support, not AI for its own sake.',
  },
  {
    number: '03',
    title: 'Operations Dashboards',
    description:
      'Live visibility into orders, stock, revenue, and performance — the numbers a business owner actually needs, in one place.',
  },
  {
    number: '04',
    title: 'Process Automation',
    description:
      "Removing the manual, repetitive work that quietly eats a team's time every day.",
  },
] as const

export const caseStudies = [
  {
    id: 'crederelink',
    label: 'Long-term Client',
    title: 'Crederelink Fintech',
    description:
      'Built and delivered fintech systems for Crederelink — and we continue to maintain and evolve them as a long-term partner.',
    href: 'https://crederelinkfintech.com',
    weight: 'standard' as const,
    logo: asset('work/crederelink/logo-mark.png'),
    favicon: asset('work/crederelink/favicon.png'),
  },
  {
    id: 'raise-cortex',
    label: 'Long-term Client',
    title: 'RAISE Lab Equipment',
    description:
      'Built and delivered Cortex, an inventory and warehouse management system under pharma-grade (21 CFR Part 11) requirements — maintained ongoing as a long-term client.',
    href: 'https://raiselabequip.com/',
    weight: 'featured' as const,
    logo: asset('work/raise/logo.png'),
    favicon: asset('work/raise/favicon.png'),
  },
] as const

export const contact = {
  heading: 'Tell us the problem.',
  cta: 'Get in Touch',
} as const
