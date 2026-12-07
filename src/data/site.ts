/**
 * Site-wide facts. Edit here and every page updates.
 */
export const site = {
  name: 'Monika Singh',
  title: 'Senior Scrum Master & Agile Project Manager',
  headline: 'Senior Scrum Master · Agile Project Manager · Digital Transformation Lead',
  defaultTitle: 'Monika Singh — Senior Scrum Master & Agile Project Manager',
  description:
    'Senior Scrum Master and Agile Project Manager with 7+ years delivering web and IT programs for US and UK clients. Former developer. Open to remote roles.',
  valueProp:
    'I run complex, multi-client delivery that lands on time, and because I started as a developer, I speak your engineers’ language.',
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
  { value: '7+', label: 'Years delivering web & IT programs' },
  { value: '15+', label: 'Simultaneous programs managed' },
  { value: '$500K+', label: 'Portfolio under management' },
  { value: '~40%', label: 'Faster escalation resolution' },
  { value: '30%+', label: 'Less project prep time with AI' },
  { value: '20%+', label: 'Team velocity improvement' },
  { value: '100%', label: 'On-time sprint completion' },
];

export const navLinks = [
  { href: '/case-studies/', label: 'Case Studies' },
  { href: '/experience/', label: 'Experience' },
  { href: '/skills/', label: 'Skills' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const services = [
  {
    title: 'Agile delivery',
    body: 'I run Scrum, Kanban and hybrid Agile-Waterfall programs for cross-functional teams across time zones, with clear sprint goals, honest burndown and releases that land when promised.',
  },
  {
    title: 'Stakeholder & client management',
    body: 'I keep US and UK clients, executives and partners aligned: clear reporting, early risk calls and calm ownership when escalations land.',
  },
  {
    title: 'Process & SOP design',
    body: 'I turn tribal knowledge into SOPs and change frameworks that teams actually follow, which cuts onboarding time and speeds up escalations.',
  },
  {
    title: 'AI-powered workflows',
    body: 'I build Claude, ChatGPT and Gemini into onboarding and documentation so my teams spend less time on prep and more on delivery.',
  },
] as const;
