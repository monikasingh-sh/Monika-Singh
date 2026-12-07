export interface SkillGroupData {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroupData[] = [
  {
    title: 'Agile & Frameworks',
    skills: [
      'Scrum',
      'Kanban',
      'SAFe',
      'Lean',
      'Waterfall',
      'Hybrid',
      'Sprint Planning & Retros',
      'Backlog Refinement',
      'Release Planning',
      'Definition of Done',
      'User Story Mapping',
    ],
  },
  {
    title: 'Delivery',
    skills: [
      'Risk Management',
      'Change Management',
      'OKR/KPI Tracking',
      'Velocity & Burndown',
      'Budget & Scope',
      'SOP Development',
      'Stakeholder Reporting',
      'Continuous Delivery',
    ],
  },
  {
    title: 'Stakeholders',
    skills: [
      'Executive Communication',
      'Escalation Resolution',
      'Requirements Gathering',
      'SLA Ownership',
      'Cross-Cultural Leadership',
      'Conflict Resolution',
    ],
  },
  {
    title: 'Tools',
    skills: [
      'Jira',
      'Confluence',
      'ClickUp',
      'Asana',
      'Trello',
      'Monday.com',
      'Smartsheet',
      'Basecamp',
      'MS Project',
      'Salesforce',
      'Slack',
      'Teams',
      'GitHub',
      'Google Analytics',
    ],
  },
  {
    title: 'AI',
    skills: [
      'Claude',
      'ChatGPT',
      'Gemini',
      'AI-assisted documentation',
      'Workflow automation',
      'Prompt engineering',
    ],
  },
];
