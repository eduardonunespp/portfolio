/**
 * Skills page copy (EN, source of truth for the shape).
 * Card order, tech badges and counts live in src/components/skills/skillsData.ts.
 */
export interface AiCardCopy {
  title: string
  description: string
  skills: string[]
}

export interface EngineeringAreaCopy {
  title: string
  description: string
  /** Pill list: the whole content of pill cards, or extra pills under the badges (Cloud & DevOps). */
  skills?: string[]
}

export type AiCardId = 'mcp' | 'orchestration' | 'llm' | 'engineering'
export type EngineeringAreaId =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'stateData'
  | 'uiStyling'
  | 'architecture'
  | 'quality'
  | 'people'
  | 'cloudDevops'
  | 'integrations'

export interface SkillsDict {
  eyebrow: string
  title: string
  stats: { areas: string; coreStacks: string }
  /** aria-label of the tech badge lists */
  coreTechAriaLabel: string
  /** aria-label of the AI cards' pill lists */
  skillsAriaLabel: string
  /** Secondary section (id "ai", linked from Home as /skills#ai). */
  ai: {
    title: string
    intro: string
    cards: Record<AiCardId, AiCardCopy>
  }
  /** Featured section: eyebrow, big title and intro. */
  engineering: {
    eyebrow: string
    title: string
    intro: string
    count: (count: string) => string
    areas: Record<EngineeringAreaId, EngineeringAreaCopy>
  }
}

export const skills: SkillsDict = {
  eyebrow: 'Skills',
  title: 'Engineering across the stack, with AI where it counts.',
  stats: { areas: 'Areas', coreStacks: 'Core stacks' },
  coreTechAriaLabel: 'Core technologies',
  skillsAriaLabel: 'Skills',
  ai: {
    title: 'AI & agents',
    intro:
      'I connect language models to real tools, APIs and data — designing MCP servers and orchestrating agents that turn business workflows into reliable automations.',
    cards: {
      mcp: {
        title: 'Model Context Protocol',
        description: 'MCP servers that give models secure, structured access to tools, APIs and company data.',
        skills: ['MCP servers', 'Tool calling', 'API integration'],
      },
      orchestration: {
        title: 'Agent orchestration',
        description: 'Multi-agent workflows where specialized agents plan, delegate and verify each step.',
        skills: ['Multi-agent workflows', 'Planning & delegation', 'Human-in-the-loop'],
      },
      llm: {
        title: 'LLM integration',
        description: 'LLM features built into products, from structured outputs to retrieval over your own data.',
        skills: ['LLM APIs', 'Prompt engineering', 'Structured outputs', 'RAG'],
      },
      engineering: {
        title: 'AI-assisted engineering',
        description: 'AI woven into the development workflow to ship faster without losing quality.',
        skills: ['AI-assisted development', 'AI code review', 'Evaluation & testing'],
      },
    },
  },
  engineering: {
    eyebrow: 'Focus area',
    title: 'Engineering',
    intro: 'Full-stack engineering across front-end, back-end, data, cloud and integrations — the core of every delivery.',
    count: (count) => `${count} areas`,
    areas: {
      frontend: {
        title: 'Front-end',
        description: 'Scalable, performant and maintainable interfaces in Angular 20 and React, with TypeScript end to end.',
      },
      backend: {
        title: 'Back-end',
        description: 'Secure APIs and robust business rules with ASP.NET Core, Java 17/Spring Boot and Python/FastAPI.',
      },
      databases: {
        title: 'Databases',
        description: 'Data modeling and access with SQL Server, Entity Framework and multi-schema MySQL (one schema per tenant).',
      },
      stateData: {
        title: 'Front-end state & data',
        description: 'Reactive flows with RxJs, plus caching and API sync with React Query.',
      },
      uiStyling: {
        title: 'UI & styling',
        description: 'Consistent components and responsive layouts.',
        skills: ['Angular Material', 'PrimeNG', 'Bootstrap', 'Metronic'],
      },
      architecture: {
        title: 'Architecture',
        description: 'Monorepos and codebases built to grow.',
        skills: ['Nx Workspace', 'Design patterns', 'Scalable architecture', 'Performance optimization'],
      },
      quality: {
        title: 'Quality',
        description: 'Consistency, security and efficiency at every stage of development.',
        skills: ['Code review', 'Unit testing'],
      },
      people: {
        title: 'People & collaboration',
        description: 'Led the front-end team at ALED and mentored new team members during my internship.',
        skills: ['Front-end leadership', 'Mentoring', 'Cross-team communication'],
      },
      cloudDevops: {
        title: 'Cloud & DevOps',
        description:
          'Containerised services on AWS ECS Fargate, serverless Lambda jobs and S3 storage, plus Microsoft Azure, shipped through GitLab CI/CD.',
        skills: ['ECS Fargate', 'Lambda', 'S3', 'CI/CD pipelines'],
      },
      integrations: {
        title: 'Integrations & APIs',
        description: 'Third-party travel and messaging providers wired into multi-tenant products.',
        skills: [
          'WhatsApp (Evolution API, Meta Cloud API)',
          'Chatwoot',
          'Amadeus GDS',
          'NDC',
          'SOAP/XML',
          'Multi-tenant SaaS',
          'RBAC',
        ],
      },
    },
  },
}
