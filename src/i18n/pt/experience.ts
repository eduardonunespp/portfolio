import type { ExperienceDict } from '../en/experience'

/** Experience page copy (pt-BR). Must satisfy the EN shape. */
export const experience: ExperienceDict = {
  eyebrow: 'Experiência',
  title: 'Do estágio à liderança de front-end.',
  downloadCv: 'Baixar currículo completo',
  present: 'Atual',
  monthPlaceholder: '[MM.YYYY]',
  jobs: {
    metamundi: {
      company: 'MetaMundi',
      role: '[Cargo] · [Tipo de contrato]',
      highlights: [
        'Desenvolvo o CRMundi, um ERP/CRM SaaS multi-tenant para agências de viagem, com um schema MySQL isolado por tenant atrás de uma API central em FastAPI, recursos liberados por plano e RBAC granular.',
        'Desenvolvi o ChatMundi, um serviço FastAPI dedicado ao atendimento via WhatsApp, integrando o Chatwoot (caixa de entrada, histórico, atribuição de atendentes) à Evolution API, projetado para evoluir para a WhatsApp Cloud API oficial da Meta e para um agente de atendimento com IA por agência.',
        'Integrei fornecedores externos de viagem: Amadeus GDS para voos (evoluindo para conteúdo NDC de múltiplos provedores, de companhias low-cost como GOL e Azul) e Best Buy Travel (SOAP/XML) para hotéis.',
        'Entreguei módulos satélites liberados por plano (portal de autoatendimento do cliente, gestão de milhas, auditoria e conciliação financeira, Super-Admin de planos/tenants/assinaturas, disparo de mensagens em massa no WhatsApp) com React, Angular 20/PrimeNG e AWS (ECS Fargate, Lambda, S3), com CI/CD no GitLab.',
      ],
    },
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
