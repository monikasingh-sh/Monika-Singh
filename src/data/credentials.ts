export type CredentialStatus = 'earned' | 'planned';

export interface Credential {
  name: string;
  issuer: string;
  detail: string;
  status: CredentialStatus;
}

export const certifications: Credential[] = [
  {
    name: 'Certified Scrum Product Owner (CSPO)',
    issuer: 'Scrum Alliance',
    detail: 'Valid until 2028',
    status: 'earned',
  },
  {
    name: 'Generative AI for Project Managers',
    issuer: 'IBM',
    detail: 'March 2026',
    status: 'earned',
  },
  {
    name: 'Project Management Professional (PMP)',
    issuer: 'PMI',
    detail: 'In progress / planned',
    status: 'planned',
  },
  {
    name: 'Certified ScrumMaster (CSM)',
    issuer: 'Scrum Alliance',
    detail: 'In progress / planned',
    status: 'planned',
  },
  {
    name: 'PMI Agile Certified Practitioner (PMI-ACP)',
    issuer: 'PMI',
    detail: 'In progress / planned',
    status: 'planned',
  },
];

export interface Education {
  degree: string;
  field: string;
  school?: string;
  period: string;
}

export const education: Education[] = [
  {
    degree: 'MBA',
    field: 'Operations & Data Sciences',
    period: '2026 – present',
  },
  {
    degree: 'B.Tech',
    field: 'Computer Science Engineering',
    school: 'JIMS, GGSIPU',
    period: '2018',
  },
];
