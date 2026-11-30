import type { ExperienceDict } from '../en/experience'

/** Experience page copy (pt-BR). Must satisfy the EN shape. */
export const experience: ExperienceDict = {
  eyebrow: 'Experiência',
  title: '4+ anos construindo software de ponta a ponta.',
  present: 'Atual',
  jobs: {
    metamundi: {
      company: 'MetaMundi',
      role: 'Desenvolvedor de Software Pleno',
      highlights: [
        'Desenvolvo o CRMundi, um ERP/CRM SaaS multi-tenant para agências de viagens, com um schema MySQL isolado para cada tenant, acessado por uma API central em FastAPI, recursos liberados conforme o plano e RBAC granular.',
        'Desenvolvi o ChatMundi, um serviço em FastAPI dedicado ao atendimento pelo WhatsApp, que integra o Chatwoot (caixa de entrada, histórico, atribuição de atendentes) à Evolution API e foi projetado para incorporar a WhatsApp Cloud API oficial da Meta e um agente de atendimento com IA para cada agência.',
        'Integrei fornecedores de viagens externos: o Amadeus GDS para voos (em evolução para conteúdo NDC de múltiplos provedores, de companhias low-cost como GOL e Azul) e a Best Buy Travel (SOAP/XML) para hotéis.',
        'Entreguei módulos satélite liberados conforme o plano (portal de autoatendimento do cliente, gestão de milhas, auditoria e conciliação financeira, Super-Admin de planos, tenants e assinaturas, disparo de mensagens em massa pelo WhatsApp) usando React, Angular 20/PrimeNG e AWS (ECS Fargate, Lambda, S3), com CI/CD no GitLab.',
      ],
    },
    aled: {
      company: 'ALED',
      role: 'Full Stack · Prestador de serviços',
      highlights: [
        'Desenvolvi e mantive um ERP em React e Java/Spring voltado ao setor de iluminação, do gerenciamento de usuários ao controle do fluxo logístico.',
        'Tive papel fundamental na liderança da equipe de front-end, aprimorando a arquitetura existente e tornando o sistema escalável.',
        'Adotei práticas de arquitetura escalável e técnicas de otimização para melhorar o desempenho geral da aplicação.',
      ],
    },
    neoCode: {
      company: 'Neo Code Solutions',
      role: 'Full Stack · Freelancer',
      highlights: [
        'Desenvolvi e mantive MVPs, entregando soluções de alta qualidade sob medida para as necessidades de cada cliente.',
        'Participei ativamente das reuniões de desenvolvimento, contribuindo com ideias que impulsionaram o andamento dos projetos e a comunicação entre as equipes.',
        'Realizei revisões de código detalhadas, garantindo consistência, segurança e eficiência em todas as etapas.',
      ],
    },
    softwareCore: {
      company: 'Núcleo de Desenvolvimento de Software',
      role: 'Full Stack · Estágio',
      highlights: [
        'Colaborei no front-end da aplicação do Restaurante Acadêmico, usada por centenas de estudantes, otimizando a capacidade de atendimento.',
        'Contribuí para um ERP usado por mais de 2.000 estudantes e servidores, com entregas de alto impacto que melhoraram os processos administrativos do campus.',
        'Realizei revisões de código e testes unitários nos projetos dos colegas.',
        'Melhorei o desempenho e a arquitetura, aplicando padrões de projeto e corrigindo irregularidades.',
        'Fui mentor de novos integrantes da equipe técnica.',
      ],
    },
  },
  skillsPrompt: 'Quer conhecer as ferramentas por trás deste trabalho?',
  skillsLink: 'Explore minhas habilidades',
}
