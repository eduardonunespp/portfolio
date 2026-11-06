import type { HomeDict } from '../en/home'

export const home: HomeDict = {
  hero: {
    eyebrow: 'Portfólio — 2026',
    title: 'Construo software escalável e agentes de IA, de ponta a ponta.',
    intro:
      'Olá, sou o Carlos Eduardo — desenvolvedor Full Stack. Trabalho com Angular, React e .NET e construo agentes de IA com MCP.',
    photoAlt: 'Retrato de Carlos Eduardo',
  },
  highlights: {
    ariaLabel: 'Destaques',
    stacks: { term: 'Stacks', value: 'Angular, React, .NET e Java' },
    experience: { term: 'Experiência', value: 'Mais de 4 anos em projetos de alto impacto' },
    ai: { term: 'IA', value: 'Servidores MCP, orquestração de agentes, LLMs' },
    links: { term: 'Links' },
  },
  about: {
    heading: '(01) Sobre',
    lead: 'Transformo requisitos de usuários e do negócio em soluções escaláveis, duradouras, seguras e com bom custo-benefício.',
    body: 'Sou desenvolvedor Full Stack com mais de 4 anos de experiência em projetos de software de alto impacto e, hoje, também construo agentes de IA e integrações MCP. Busco soluções que atendam às necessidades específicas de cada projeto, garantindo eficiência e sucesso a longo prazo.',
    link: 'Experiência completa',
  },
  ai: {
    eyebrow: '(02) IA e agentes',
    title: 'Além da stack: agentes de IA que trabalham de verdade.',
    intro:
      'Projeto servidores MCP e orquestro agentes que conectam modelos de linguagem a ferramentas, APIs e dados reais — transformando fluxos de negócio em automações confiáveis.',
    items: [
      { title: 'Servidores MCP', text: 'Acesso seguro e estruturado para que modelos usem ferramentas, APIs e dados da empresa.' },
      { title: 'Orquestração de agentes', text: 'Agentes especializados que planejam, delegam e verificam fluxos de várias etapas.' },
      { title: 'Integração com LLMs', text: 'Recursos de IA em produtos reais, de saídas estruturadas a RAG.' },
    ],
    link: 'Explorar habilidades em IA',
  },
  works: {
    number: '(03)',
    title: 'Trabalhos selecionados',
    viewAll: (count: string) => `Ver todos os projetos (${count})`,
  },
  cta: {
    number: '(04)',
  },
}
