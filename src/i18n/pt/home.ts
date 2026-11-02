import type { HomeDict } from '../en/home'

export const home: HomeDict = {
  hero: {
    eyebrow: 'Portfólio — 2026',
    title: 'Construo software escalável e agentes de IA, de ponta a ponta.',
    intro:
      'Olá, eu sou o Carlos Eduardo — desenvolvedor Full Stack que trabalha com Angular, React e .NET e constrói agentes de IA com MCP.',
    photoAlt: '[Foto de Carlos Eduardo]',
    photoPlaceholder: '[Sua foto · largura total, colorida]',
  },
  highlights: {
    ariaLabel: 'Destaques',
    stacks: { term: 'Stacks', value: 'Angular, React, .NET e Java' },
    experience: { term: 'Experiência', value: 'Mais de 2 anos em projetos de alto impacto' },
    ai: { term: 'IA', value: 'Servidores MCP, orquestração de agentes, LLMs' },
    links: { term: 'Links', downloadCv: 'Baixar CV' },
  },
  about: {
    heading: '(01) Sobre',
    lead: 'Transformo requisitos de usuários e de negócio em soluções escaláveis, duradouras, seguras e com ótimo custo-benefício.',
    body: 'Sou desenvolvedor Full Stack com mais de 2 anos de experiência em projetos de software de alto impacto e, hoje, também construo agentes de IA e integrações MCP. Busco soluções que atendam às necessidades específicas de cada projeto, garantindo eficiência e sucesso a longo prazo.',
    link: 'Experiência completa',
  },
  ai: {
    eyebrow: '(02) IA e agentes',
    title: 'Além da stack: agentes de IA que fazem trabalho de verdade.',
    intro:
      'Projeto servidores MCP e orquestro agentes que conectam modelos de linguagem a ferramentas, APIs e dados reais — transformando fluxos de negócio em automações confiáveis.',
    items: [
      { title: 'Servidores MCP', text: 'Acesso seguro e estruturado dos modelos a ferramentas, APIs e dados da empresa.' },
      { title: 'Orquestração de agentes', text: 'Agentes especializados que planejam, delegam e verificam fluxos de várias etapas.' },
      { title: 'Integração com LLMs', text: 'Recursos de IA dentro de produtos reais, de saídas estruturadas a RAG.' },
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
