// The five stages of the Path to AI Native.
export type Stage = {
  slug: string;
  number: number;
  name: string;
  oneLine: string;
  feelsLike: string;
  goodLooksLike: string[];
  capabilities: string[];
  traps: string[];
  moveOn: string;
  downloads: string[];
};

export const STAGES: Stage[] = [
  {
    slug: 'curious',
    number: 1,
    name: 'Curious',
    oneLine: 'People experiment on their own.',
    feelsLike:
      'People are trying public chatbots on their own. Leaders are asking "what is our AI strategy?" and nobody has a clear answer yet.',
    goodLooksLike: [
      'A short list of use cases ranked by value and risk',
      'An acceptable use policy that everyone knows about',
      'A named sponsor who owns the AI agenda',
    ],
    capabilities: ['AI literacy for leaders and staff', 'Use case triage', 'A basic usage policy'],
    traps: [
      'Buying a platform before knowing which problems it should solve',
      'Banning AI outright and driving its use underground',
    ],
    moveOn:
      'Pick two or three use cases, each with a named business owner and a measurable outcome.',
    downloads: ['One page poster', 'Use case prioritisation workbook', 'Acceptable use policy template'],
  },
  {
    slug: 'assisted',
    number: 2,
    name: 'Assisted',
    oneLine: 'Approved copilots in daily use.',
    feelsLike:
      'Approved copilots and chat tools are in daily use and the first pilots are running. Nobody is quite sure what it all costs.',
    goodLooksLike: [
      'Licensed tools with data protection in place',
      'Usage and spend visible by team',
      'Pilots with clear success measures',
    ],
    capabilities: [
      'Identity and access management',
      'Data classification',
      'Vendor due diligence',
      'Token and licence spend tracking',
    ],
    traps: [
      'Pilot purgatory: many demos, nothing in production',
      'No idea what AI is costing or saving',
    ],
    moveOn: 'Take one pilot into production with monitoring, an owner and a cost line.',
    downloads: ['Executive briefing deck', 'AI token cost calculator', 'Vendor due diligence checklist'],
  },
  {
    slug: 'augmented',
    number: 3,
    name: 'Augmented',
    oneLine: 'AI built into core processes.',
    feelsLike:
      'AI is built into a few core processes using your own data: document handling, retrieval, triage. The benefits are real but each project is built differently.',
    goodLooksLike: [
      'Governed data feeding AI',
      'Evaluation and guardrails in place before go live',
      'Benefits measured against a baseline',
    ],
    capabilities: [
      'Data foundation',
      'Retrieval and evaluation',
      'AI gateway',
      'Guardrails',
      'TBM for AI',
    ],
    traps: [
      'Bolting AI onto broken processes',
      'Poor data quality producing confident wrong answers',
    ],
    moveOn: 'Build a shared AI platform so each new use case reuses the same components.',
    downloads: ['RAG evaluation checklist', 'Reference architecture diagrams', 'Business case template'],
  },
  {
    slug: 'orchestrated',
    number: 4,
    name: 'Orchestrated',
    oneLine: 'Agents work across systems.',
    feelsLike:
      'Agents carry out multi step work across systems, with people approving the key steps. The question shifts from "can AI do this?" to "should it, and who checks?"',
    goodLooksLike: [
      'A shared platform for agent orchestration',
      'Tool access through MCP and governed APIs',
      'Observability and clear approval points',
    ],
    capabilities: [
      'Agent platform',
      'Integration and APIs',
      'Observability',
      'Human in the loop design',
      'Model choice by cost and risk',
    ],
    traps: [
      'Agents with more access than they need',
      'No audit trail of what an agent did and why',
      'Every team building its own stack',
    ],
    moveOn: 'Redesign roles and processes around teams of people and agents, not just tasks.',
    downloads: ['Agent risk and access checklist', 'Human in the loop design patterns'],
  },
  {
    slug: 'ai-native',
    number: 5,
    name: 'AI Native',
    oneLine: 'Designed around AI from the start.',
    feelsLike:
      'Products, processes and teams are designed with AI from the start. AI is funded, governed and measured like any other core capability.',
    goodLooksLike: [
      'AI is part of the operating model',
      'Value tracked across the whole portfolio',
      'Governance that keeps pace with change',
    ],
    capabilities: [
      'AI operating model',
      'Skills and roles',
      'Continuous evaluation',
      'Portfolio level value tracking',
    ],
    traps: [
      'Treating AI native as a finish line',
      'Letting governance fall behind the pace of change',
    ],
    moveOn: 'Keep improving: review models, costs and value every quarter.',
    downloads: ['AI operating model canvas', '90 day roadmap template', 'Quarterly AI value review template'],
  },
];
