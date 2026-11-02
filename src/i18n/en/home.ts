export const home = {
  hero: {
    eyebrow: 'Portfolio — 2026',
    title: 'I build scalable software and AI agents, end to end.',
    intro:
      "Hi, I'm Carlos Eduardo — a Full Stack Developer working with Angular, React and .NET, and building AI agents with MCP.",
    photoAlt: '[Photo of Carlos Eduardo]',
    photoPlaceholder: '[Your photo · full width, color]',
  },
  highlights: {
    ariaLabel: 'Highlights',
    stacks: { term: 'Stacks', value: 'Angular, React, .NET and Java' },
    experience: { term: 'Experience', value: '2+ years on high-impact projects' },
    ai: { term: 'AI', value: 'MCP servers, agent orchestration, LLMs' },
    links: { term: 'Links', downloadCv: 'Download CV' },
  },
  about: {
    heading: '(01) About',
    lead: 'I turn user and business requirements into scalable, durable, secure and cost-effective solutions.',
    body: "I'm a Full Stack developer with over 2 years of experience in high-impact software projects, now also building AI agents and MCP integrations. I'm committed to solutions that meet each project's specific needs, ensuring efficiency and long-term success.",
    link: 'Full experience',
  },
  ai: {
    eyebrow: '(02) AI & agents',
    title: 'Beyond the stack: AI agents that do real work.',
    intro:
      'I design MCP servers and orchestrate agents that connect language models to real tools, APIs and data — turning business workflows into reliable automations.',
    items: [
      { title: 'MCP servers', text: 'Secure, structured access for models to tools, APIs and company data.' },
      { title: 'Agent orchestration', text: 'Specialized agents that plan, delegate and verify multi-step workflows.' },
      { title: 'LLM integration', text: 'AI features inside real products, from structured outputs to RAG.' },
    ],
    link: 'Explore AI skills',
  },
  works: {
    number: '(03)',
    title: 'Selected work',
    viewAll: (count: string) => `View all projects (${count})`,
  },
  cta: {
    number: '(04)',
  },
}

export type HomeDict = typeof home
