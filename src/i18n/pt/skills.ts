import type { SkillsDict } from '../en/skills'

/** Skills page copy (pt-BR). Must satisfy the EN shape. */
export const skills: SkillsDict = {
  eyebrow: 'Habilidades',
  title: 'Engenharia em toda a stack, com IA onde faz diferença.',
  stats: { areas: 'Áreas', coreStacks: 'Stacks principais' },
  coreTechAriaLabel: 'Tecnologias principais',
  skillsAriaLabel: 'Habilidades',
  ai: {
    title: 'IA e agentes',
    intro:
      'Conecto modelos de linguagem a ferramentas, APIs e dados reais — projetando servidores MCP e orquestrando agentes que transformam fluxos de negócio em automações confiáveis.',
    cards: {
      mcp: {
        title: 'Model Context Protocol',
        description:
          'Servidores MCP que dão aos modelos acesso seguro e estruturado a ferramentas, APIs e dados da empresa.',
        skills: ['Servidores MCP', 'Tool calling', 'Integração de APIs'],
      },
      orchestration: {
        title: 'Orquestração de agentes',
        description: 'Fluxos multiagente em que agentes especializados planejam, delegam e verificam cada etapa.',
        skills: ['Fluxos multiagente', 'Planejamento e delegação', 'Human-in-the-loop'],
      },
      llm: {
        title: 'Integração de LLMs',
        description: 'Recursos de LLM integrados aos produtos, de saídas estruturadas a buscas nos seus próprios dados.',
        skills: ['APIs de LLM', 'Engenharia de prompt', 'Saídas estruturadas', 'RAG'],
      },
      engineering: {
        title: 'Engenharia assistida por IA',
        description: 'IA integrada ao fluxo de desenvolvimento para entregar mais rápido sem perder qualidade.',
        skills: ['Desenvolvimento assistido por IA', 'Code review com IA', 'Avaliação e testes'],
      },
    },
  },
  engineering: {
    eyebrow: 'Área de foco',
    title: 'Engenharia',
    intro: 'Engenharia full stack em front-end, back-end, dados, cloud e integrações — a base de cada entrega.',
    count: (count) => `${count} áreas`,
    areas: {
      frontend: {
        title: 'Front-end',
        description: 'Interfaces escaláveis, de alto desempenho e fáceis de manter em Angular 20 e React, com TypeScript de ponta a ponta.',
      },
      backend: {
        title: 'Back-end',
        description: 'APIs seguras e regras de negócio robustas com ASP.NET Core, Java 17/Spring Boot e Python/FastAPI.',
      },
      databases: {
        title: 'Bancos de dados',
        description: 'Modelagem e acesso a dados com SQL Server, Entity Framework e MySQL multi-schema (um schema por tenant).',
      },
      stateData: {
        title: 'Estado e dados no front-end',
        description: 'Fluxos reativos com RxJS, além de cache e sincronização com APIs usando React Query.',
      },
      uiStyling: {
        title: 'UI e estilização',
        description: 'Componentes consistentes e layouts responsivos.',
        skills: ['Angular Material', 'PrimeNG', 'Bootstrap', 'Metronic'],
      },
      architecture: {
        title: 'Arquitetura',
        description: 'Monorepos e bases de código pensados para crescer.',
        skills: ['Nx Workspace', 'Padrões de projeto', 'Arquitetura escalável', 'Otimização de desempenho'],
      },
      quality: {
        title: 'Qualidade',
        description: 'Consistência, segurança e eficiência em todas as etapas do desenvolvimento.',
        skills: ['Code review', 'Testes unitários'],
      },
      people: {
        title: 'Pessoas e colaboração',
        description: 'Liderei a equipe de front-end na ALED e fui mentor de novos integrantes durante o estágio.',
        skills: ['Liderança de front-end', 'Mentoria', 'Comunicação entre equipes'],
      },
      cloudDevops: {
        title: 'Cloud & DevOps',
        description:
          'Serviços conteinerizados no AWS ECS Fargate, jobs serverless no Lambda e armazenamento no S3, além de Microsoft Azure, com deploy pelo GitLab CI/CD.',
        skills: ['ECS Fargate', 'Lambda', 'S3', 'Pipelines de CI/CD'],
      },
      integrations: {
        title: 'Integrações e APIs',
        description: 'Fornecedores de viagens e provedores de mensageria integrados a produtos multi-tenant.',
        skills: [
          'WhatsApp (Evolution API, Cloud API oficial da Meta)',
          'Chatwoot',
          'Amadeus GDS',
          'NDC',
          'SOAP/XML',
          'SaaS multi-tenant',
          'RBAC',
        ],
      },
    },
  },
}
