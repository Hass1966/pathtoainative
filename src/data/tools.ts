// The open source tools shown on the site.
// status: 'live' shows a repo link, 'coming' shows a "coming soon" label.
export type Tool = {
  slug: string;
  name: string;
  summary: string;
  stage: string;
  block: string;
  status: 'live' | 'coming';
  repo?: string;
  link?: string;
  features: string[];
};

export const TOOLS: Tool[] = [
  {
    slug: 'self-check',
    name: 'AI Native Self Check',
    summary: 'Ten questions that place your organisation on the path and point you to the next step.',
    stage: 'curious',
    block: 'governance',
    status: 'live',
    link: '/self-check/',
    repo: 'https://github.com/Hass1966/pathtoainative',
    features: [
      'Runs in the browser, no data leaves your machine',
      'Scores you across the five stages',
      'Links each result to the stage guide and tools',
    ],
  },
  {
    slug: 'finopsmind',
    name: 'FinOpsMind: TBM for AI',
    summary: 'See what AI and cloud really cost, mapped to the business units and use cases that consume it.',
    stage: 'assisted',
    block: 'tbm-for-ai',
    status: 'live',
    repo: 'https://github.com/Hass1966/finopsmind-py',
    features: [
      'Token, compute and licence spend in one view',
      'Showback by business unit and use case',
      'MCP server so agents can query cost data',
    ],
  },
  {
    slug: 'underwriting-copilot',
    name: 'Underwriting Copilot',
    summary: 'A reference RAG plus fine tuning build for a regulated industry, using an open Llama model and synthetic insurance data.',
    stage: 'augmented',
    block: 'data-foundation',
    status: 'live',
    repo: 'https://github.com/Hass1966/underwriting-copilot-llama',
    features: [
      'LoRA fine tuning of an open model',
      'Retrieval with source citations',
      'Tests and evaluation included',
    ],
  },
  {
    slug: 'insurance-reference',
    name: 'Specialty Insurance AI Reference',
    summary: 'A reference architecture for AI in specialty insurance underwriting, with underwriter agents working on synthetic data.',
    stage: 'orchestrated',
    block: 'agents-and-integration',
    status: 'live',
    repo: 'https://github.com/Hass1966/specialty-insurance-ai-reference',
    features: [
      'Underwriter agents with human approval steps',
      'Synthetic data, no client code',
      'Documented architecture decisions',
    ],
  },
  {
    slug: 'ai-architecture-playbook',
    name: 'AI Architecture Playbook',
    summary: 'Principles, standards, governance and reference architectures for building AI the right way.',
    stage: 'augmented',
    block: 'governance',
    status: 'live',
    repo: 'https://github.com/Hass1966/ai-architecture-playbook',
    features: [
      'Architecture principles and standards',
      'Governance and review checklists',
      'Reference architectures by use case',
    ],
  },
  {
    slug: 'agent-huddle',
    name: 'Agent Huddle',
    summary: 'An AI developer team: persona agents that review and approve code before check in, working inside Teams, Slack or Jira.',
    stage: 'orchestrated',
    block: 'operating-model',
    status: 'coming',
    features: [
      'Reviewer, architect and tester agents',
      'Works in the tools teams already use',
      'Human makes the final call',
    ],
  },
];
