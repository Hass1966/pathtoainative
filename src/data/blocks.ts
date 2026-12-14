// The six building blocks under the stages.
export type Block = {
  slug: string;
  name: string;
  summary: string;
  covers: string[];
  firstNeeded: string; // stage slug
  architecture: string[]; // AWS reference components, tier by tier
};

export const BLOCKS: Block[] = [
  {
    slug: 'data-foundation',
    name: 'Data foundation',
    summary: 'AI is only as good as the data it can reach. This block makes your data trustworthy, findable and safe to use.',
    covers: ['Data quality', 'Classification', 'Lineage', 'A governed store AI can draw on'],
    firstNeeded: 'augmented',
    architecture: [
      'Ingestion: AWS Glue, Amazon Kinesis',
      'Storage: Amazon S3 data lake with AWS Lake Formation permissions',
      'Catalogue and lineage: AWS Glue Data Catalog, Amazon DataZone',
      'Vector store: Amazon OpenSearch Serverless or Aurora PostgreSQL with pgvector',
    ],
  },
  {
    slug: 'ai-platform',
    name: 'AI platform and gateway',
    summary: 'One way in to every model, with routing, logging and limits, so teams build on shared ground instead of their own stacks.',
    covers: ['Model access', 'Routing between models', 'Prompt and response logging', 'Rate and cost limits'],
    firstNeeded: 'augmented',
    architecture: [
      'Edge: Amazon CloudFront and AWS WAF',
      'Gateway: Amazon API Gateway behind an Application Load Balancer',
      'Models: Amazon Bedrock, plus self hosted models on Amazon EKS across availability zones',
      'Logging: Amazon CloudWatch and S3 for prompt and response audit',
    ],
  },
  {
    slug: 'agents-and-integration',
    name: 'Agents and integration',
    summary: 'Agents that do real work need safe access to real systems, with people approving the steps that matter.',
    covers: ['Agent orchestration', 'MCP tool access', 'APIs into core systems', 'Human approval steps'],
    firstNeeded: 'orchestrated',
    architecture: [
      'Orchestration: Amazon Bedrock Agents or containerised agents on Amazon ECS',
      'Workflow and approvals: AWS Step Functions',
      'Tool access: MCP servers behind Amazon API Gateway',
      'Events: Amazon EventBridge and Amazon SQS',
    ],
  },
  {
    slug: 'tbm-for-ai',
    name: 'TBM for AI',
    summary: 'Technology Business Management applied to AI: what AI costs, who uses it, and whether it pays back.',
    covers: [
      'Token, compute and licence spend by business unit and use case',
      'Unit costs, showback and chargeback',
      'Value against cost',
      'When self hosting pays off',
    ],
    firstNeeded: 'assisted',
    architecture: [
      'Cost data: AWS Cost and Usage Reports in Amazon S3',
      'Processing: AWS Glue and Amazon Athena',
      'Application: containers on Amazon ECS behind an Application Load Balancer',
      'Database: Amazon Aurora PostgreSQL, Multi AZ',
    ],
  },
  {
    slug: 'governance',
    name: 'Governance and guardrails',
    summary: 'Rules that let people move fast safely: what is allowed, how risk is assessed, and how you prove it later.',
    covers: ['Acceptable use', 'Risk assessment', 'Evaluation and model cards', 'Audit trail', 'Regulatory alignment'],
    firstNeeded: 'curious',
    architecture: [
      'Guardrails: Amazon Bedrock Guardrails',
      'Evaluation: Amazon Bedrock model evaluation',
      'Audit: AWS CloudTrail and AWS Config',
      'Secrets and keys: AWS Secrets Manager and AWS KMS',
    ],
  },
  {
    slug: 'operating-model',
    name: 'Operating model and skills',
    summary: 'The people side: who owns AI, how it is funded, and how people and agents work together.',
    covers: ['Roles and funding', 'A platform team or centre of excellence', 'Training', 'Ways of working between people and agents'],
    firstNeeded: 'orchestrated',
    architecture: [
      'This block is about people and process rather than infrastructure.',
      'See the AI operating model canvas in Downloads.',
    ],
  },
];
