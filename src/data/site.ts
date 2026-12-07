/**
 * Site-wide facts. Edit here and every page updates.
 */
export const site = {
  name: 'Monika Singh',
  firstName: 'Monika',
  title: 'Senior Scrum Master & Agile Project Manager',
  headline: 'Senior Scrum Master · Agile Project Manager · Digital Transformation Lead',
  defaultTitle: 'Monika Singh — Senior Scrum Master & Agile Project Manager',
  description:
    'Hey, I’m Monika: Senior Scrum Master and Agile Project Manager. 7+ years shipping web and IT programs for US and UK clients, ex-developer, open to remote roles.',
  valueProp:
    'I turn messy, multi-client programs into calm, on-time delivery. And since I started out writing code, your engineers and I already speak the same language.',
  email: 'monikasb910@gmail.com',
  linkedin: 'https://www.linkedin.com/in/monika-singh-749855192/',
  location: 'Delhi, India',
  availability: 'open to remote',
  resume: '/Monika_Singh_Resume.pdf',
  headshot: '/images/monika.jpg',
  ogImage: '/og-image.png',
} as const;

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Let's talk")}`;

export interface Metric {
  value: string;
  label: string;
}

export const impactMetrics: Metric[] = [
  { value: '7+', label: 'Years shipping web & IT programs' },
  { value: '15+', label: 'Programs running in parallel' },
  { value: '$500K+', label: 'Portfolio in my hands' },
  { value: '~40%', label: 'Faster escalation fixes' },
  { value: '30%+', label: 'Prep time saved with AI' },
  { value: '20%+', label: 'Velocity boost for my team' },
  { value: '100%', label: 'Sprints delivered on time' },
];

export const navLinks = [
  { href: '/case-studies/', label: 'Case Studies' },
  { href: '/experience/', label: 'Experience' },
  { href: '/skills/', label: 'Skills' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const services = [
  {
    title: 'Agile delivery, minus the drama',
    body: 'Scrum, Kanban or a hybrid of Agile and Waterfall: I pick what fits the work, not the other way round. Teams across time zones get clear sprint goals, honest burndown and releases that land when promised.',
  },
  {
    title: 'Stakeholders who never get blindsided',
    body: 'US and UK clients, execs and partners always know where things stand. I call out risks early, report straight, and stay calm when an escalation lands on my desk.',
  },
  {
    title: 'Process people actually follow',
    body: 'I turn “ask the one person who knows” into SOPs anyone can pick up on day one. Onboarding gets shorter, and escalations get resolved ~40% faster.',
  },
  {
    title: 'AI as my co-pilot',
    body: 'Claude, ChatGPT and Gemini draft the onboarding docs and documentation, I make them right. My team spends 30%+ less time on prep and more time shipping.',
  },
] as const;
