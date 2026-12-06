export const home = {
  hero: {
    title: 'Full-stack software, from idea to production.',
    intro:
      "I'm Carlos Eduardo, a Full Stack Developer who turns business needs into reliable products — front end to back end, data to cloud.",
    photoAlt: 'Portrait of Carlos Eduardo',
    ctaProjects: 'View projects',
  },
  highlights: {
    ariaLabel: 'Highlights',
    frontend: { term: 'Front-end', value: 'Angular, React and TypeScript' },
    backend: { term: 'Back-end', value: '.NET, Java and Python' },
    experience: { term: 'Experience', value: '4+ years on high-impact projects' },
    agents: { term: 'AI agents', value: 'MCP, agent orchestration and LLMs' },
    cloud: { term: 'Cloud', value: 'AWS, Azure and CI/CD' },
    links: { term: 'Links' },
  },
  about: {
    heading: '(01) About',
    lead: 'I turn user and business requirements into scalable, durable, secure and cost-effective solutions.',
    body: "I'm a Full Stack developer with over 4 years of experience in high-impact software projects. I'm committed to solutions that meet each project's specific needs, ensuring efficiency and long-term success.",
    link: 'Full experience',
  },
  ai: {
    eyebrow: '(03) AI',
    title: 'Applied AI, where it counts.',
    intro:
      'When the problem calls for it, I connect language models to tools, APIs and data — with MCP servers and agents.',
    items: [
      { title: 'MCP servers', text: 'Secure, structured access for models to tools, APIs and company data.' },
      { title: 'Agent orchestration', text: 'Specialized agents that plan, delegate and verify multi-step workflows.' },
      { title: 'LLM integration', text: 'AI features inside real products, from structured outputs to RAG.' },
    ],
    link: 'Explore AI skills',
  },
  works: {
    number: '(02)',
    title: 'Selected work',
    viewAll: (count: string) => `View all projects (${count})`,
  },
  cta: {
    number: '(04)',
  },
}

export type HomeDict = typeof home
