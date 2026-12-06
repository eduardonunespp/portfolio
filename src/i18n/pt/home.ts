import type { HomeDict } from '../en/home'

export const home: HomeDict = {
  hero: {
    title: 'Software full stack, da ideia à produção.',
    intro:
      'Sou o Carlos Eduardo, desenvolvedor Full Stack que transforma necessidades de negócio em produtos confiáveis — do front-end ao back-end, dos dados à nuvem.',
    photoAlt: 'Retrato de Carlos Eduardo',
    ctaProjects: 'Ver projetos',
  },
  highlights: {
    ariaLabel: 'Destaques',
    frontend: { term: 'Front-end', value: 'Angular, React e TypeScript' },
    backend: { term: 'Back-end', value: '.NET, Java e Python' },
    experience: { term: 'Experiência', value: 'Mais de 4 anos em projetos de alto impacto' },
    agents: { term: 'Agentes de IA', value: 'MCP, orquestração de agentes e LLMs' },
    cloud: { term: 'Cloud', value: 'AWS, Azure e CI/CD' },
    links: { term: 'Links' },
  },
  about: {
    heading: '(01) Sobre',
    lead: 'Transformo requisitos de usuários e do negócio em soluções escaláveis, duradouras, seguras e com bom custo-benefício.',
    body: 'Sou desenvolvedor Full Stack com mais de 4 anos de experiência em projetos de software de alto impacto. Busco soluções que atendam às necessidades específicas de cada projeto, garantindo eficiência e sucesso a longo prazo.',
    link: 'Experiência completa',
  },
  ai: {
    eyebrow: '(03) IA',
    title: 'IA aplicada, onde faz diferença.',
    intro:
      'Quando o problema pede, integro modelos de linguagem a ferramentas, APIs e dados — com servidores MCP e agentes.',
    items: [
      { title: 'Servidores MCP', text: 'Acesso seguro e estruturado para que modelos usem ferramentas, APIs e dados da empresa.' },
      { title: 'Orquestração de agentes', text: 'Agentes especializados que planejam, delegam e verificam fluxos de várias etapas.' },
      { title: 'Integração com LLMs', text: 'Recursos de IA em produtos reais, de saídas estruturadas a RAG.' },
    ],
    link: 'Explorar habilidades em IA',
  },
  works: {
    number: '(02)',
    title: 'Trabalhos selecionados',
    viewAll: (count: string) => `Ver todos os projetos (${count})`,
  },
  cta: {
    number: '(04)',
  },
}
