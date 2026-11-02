import type { ExperienceDict } from '../en/experience'

/** Experience page copy (pt-BR). Must satisfy the EN shape. */
export const experience: ExperienceDict = {
  eyebrow: 'Experiência',
  title: 'Do estágio à liderança de front-end.',
  downloadCv: 'Baixar currículo completo',
  jobs: {
    aled: {
      company: 'ALED',
      role: 'Full Stack · Prestador de serviços',
      highlights: [
        'Desenvolvi e mantive um ERP em React e Java/Spring voltado ao setor de iluminação, do gerenciamento de usuários ao controle do fluxo logístico.',
        'Tive papel fundamental na liderança da equipe de Front-End, aprimorando a arquitetura existente e tornando o sistema escalável.',
        'Adotei práticas de arquitetura escalável e técnicas de otimização para melhorar o desempenho geral da aplicação.',
      ],
    },
    neoCode: {
      company: 'Neo Code Solutions',
      role: 'Full Stack · Freelancer',
      highlights: [
        'Desenvolvi e mantive aplicações MVP, entregando soluções de alta qualidade sob medida para as necessidades de cada cliente.',
        'Participei ativamente das reuniões de desenvolvimento, contribuindo com ideias que impulsionaram o andamento dos projetos e a comunicação entre as equipes.',
        'Realizei revisões de código detalhadas, garantindo consistência, segurança e eficiência em todas as etapas.',
      ],
    },
    softwareCore: {
      company: 'Núcleo de Desenvolvimento de Software',
      role: 'Full Stack · Estágio',
      highlights: [
        'Colaborei no front-end da aplicação do Restaurante Acadêmico, que atende centenas de estudantes, otimizando a capacidade de atendimento.',
        'Contribuí com um ERP usado por mais de 2.000 estudantes e servidores, entregando tarefas de alto impacto que melhoraram os processos administrativos do campus.',
        'Realizei revisões de código e testes unitários nos projetos dos colegas.',
        'Melhorei o desempenho e a arquitetura aplicando padrões de projeto e corrigindo irregularidades.',
        'Fui mentor de novos integrantes da equipe técnica.',
      ],
    },
  },
  skillsPrompt: 'Quer conhecer as ferramentas por trás deste trabalho?',
  skillsLink: 'Explore minhas habilidades',
}
