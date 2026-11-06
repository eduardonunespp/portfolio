/**
 * Project data shown on Projects and in Home's "Selected work".
 * Localized fields are `Record<Lang, string>`.
 *
 * Screenshots: src/assets/projects/<name>.webp (2400w) + <name>-1200.webp (1200w),
 * ~16:9, shown in a browser frame cropped to 16:9 from the top. See README → Project screenshots.
 * CRMundi screenshots are real production screens: redact them with scripts/redact-crmundi.py first.
 */
import type { Lang } from '../i18n/types'
import crmundiChat from '../assets/projects/crmundi-chat.webp'
import crmundiChat1200 from '../assets/projects/crmundi-chat-1200.webp'
import crmundiSelfbooking from '../assets/projects/crmundi-selfbooking.webp'
import crmundiSelfbooking1200 from '../assets/projects/crmundi-selfbooking-1200.webp'
import crmundiGerente from '../assets/projects/crmundi-gerente.webp'
import crmundiGerente1200 from '../assets/projects/crmundi-gerente-1200.webp'
import sysled from '../assets/projects/sysled.webp'
import sysled1200 from '../assets/projects/sysled-1200.webp'
import sysra from '../assets/projects/sysra.webp'
import sysra1200 from '../assets/projects/sysra-1200.webp'

export type Localized = Record<Lang, string>

export type Tech = 'React' | 'Angular' | '.NET' | 'Java'

export type ProjectId = 'crmundi' | 'sysled' | 'sysra'

export interface ProjectImage {
  /** Full-size screenshot (2400px wide). */
  src: string
  /** `srcset` with the 1200w and 2400w variants. */
  srcSet: string
  alt: Localized
  /** Intrinsic size of `src`, for width/height attributes (prevents layout shift). */
  w: number
  h: number
}

/** Extra labelled paragraph under a featured project's lead (e.g. "Integrations"). */
export interface ProjectSection {
  label: Localized
  body: Localized
}

export interface Project {
  id: ProjectId
  /** Two-digit display number, e.g. "01". */
  num: string
  name: Localized
  kind: Localized
  /** Screenshots; the first one is the cover. */
  images: ProjectImage[]
  /** Cover shortcuts (= images[0]), kept for existing consumers. */
  img: string
  srcSet: string
  imgWidth: number
  imgHeight: number
  alt: Localized
  cats: Tech[]
  /** Lead description (the only text shown on Home). */
  desc: Localized
  sections?: ProjectSection[]
  tech: Localized
  /** Rendered as the large gallery block at the top of /projects. */
  featured?: boolean
}

const same = (value: string): Localized => ({ en: value, pt: value })

const image = (src: string, small: string, w: number, h: number, alt: Localized): ProjectImage => ({
  src,
  srcSet: `${small} 1200w, ${src} 2400w`,
  alt,
  w,
  h,
})

type ProjectInput = Omit<Project, 'num' | 'img' | 'srcSet' | 'imgWidth' | 'imgHeight' | 'alt'>

const data: ProjectInput[] = [
  {
    id: 'crmundi',
    featured: true,
    name: same('CRMundi'),
    kind: { en: 'SaaS / Travel CRM', pt: 'SaaS / CRM de turismo' },
    images: [
      image(crmundiChat, crmundiChat1200, 2400, 1358, {
        en: 'CRMundi ChatMundi inbox (phone numbers blurred)',
        pt: 'Caixa de entrada do ChatMundi no CRMundi (telefones desfocados)',
      }),
      image(crmundiSelfbooking, crmundiSelfbooking1200, 2400, 1360, {
        en: 'CRMundi Self Booking requests',
        pt: 'Solicitações de Self Booking no CRMundi',
      }),
      image(crmundiGerente, crmundiGerente1200, 2400, 1359, {
        en: 'CRMundi Gerente Mundi AI assistant (data blurred)',
        pt: 'Assistente de IA Gerente Mundi no CRMundi (dados desfocados)',
      }),
    ],
    cats: ['React', 'Angular'],
    desc: {
      en: 'Multi-tenant SaaS platform for travel agencies, with one isolated MySQL schema per tenant behind a central FastAPI API. Covers the full sales lifecycle — customer management, sales, financials and reporting — gated by subscription plan and fine-grained RBAC.',
      pt: 'Plataforma SaaS multi-tenant para agências de viagem, com um schema MySQL isolado por tenant, acessado por meio de uma API central em FastAPI. Cobre todo o ciclo de vendas — gestão de clientes, vendas, financeiro e relatórios — com acesso controlado por plano de assinatura e RBAC granular.',
    },
    sections: [
      {
        label: { en: 'Customer service', pt: 'Atendimento' },
        body: {
          en: "ChatMundi, a dedicated FastAPI service, handles WhatsApp support: it separates high-throughput chat traffic from the main backend, combining Chatwoot (inbox, conversation history, agent assignment) with the Evolution API (WhatsApp session/QR connection). Architecture designed to extend to a multi-connector model — Evolution for Basic plans, Meta's official WhatsApp Cloud API for Pro/CEO plans — plus a per-agency AI service agent.",
          pt: 'O ChatMundi, um serviço dedicado em FastAPI, cuida do atendimento via WhatsApp: isola o alto volume de tráfego de chat do back-end principal e combina o Chatwoot (caixa de entrada, histórico de conversas, atribuição de atendentes) com a Evolution API (sessão e conexão do WhatsApp via QR code). A arquitetura foi pensada para evoluir para um modelo multiconector — Evolution nos planos Basic e a WhatsApp Cloud API oficial da Meta nos planos Pro/CEO — e para incluir um agente de atendimento com IA por agência.',
        },
      },
      {
        label: { en: 'Integrations', pt: 'Integrações' },
        body: {
          en: "Flight and hotel search connect to external suppliers: Amadeus as the primary GDS for flights, evolving toward a multi-provider model (aggregating NDC content from low-cost carriers like GOL/Azul, which GDS alone doesn't cover) to widen fare coverage; Best Buy Travel (SOAP/XML) for hotel inventory.",
          pt: 'A busca de voos e hotéis se conecta a fornecedores externos: o Amadeus é o GDS principal para voos, em evolução para um modelo multifornecedor (que agrega conteúdo NDC de companhias low-cost como GOL/Azul, não coberto apenas pelo GDS) para ampliar a cobertura de tarifas; o Best Buy Travel (SOAP/XML) fornece o inventário de hotéis.',
        },
      },
      {
        label: { en: 'Modules', pt: 'Módulos' },
        body: {
          en: 'Plan-gated satellite modules extend the core: Self-Mundi (customer self-service portal), Milhas-Mundi (mileage management), Auditoria-Mundi (financial audit/reconciliation) and a Super-Admin panel for plans, tenants and subscriptions — plus a broadcast messaging module (CEO plan) for controlled mass WhatsApp dispatch.',
          pt: 'Módulos satélites, liberados conforme o plano, complementam o núcleo: Self-Mundi (portal de autoatendimento do cliente), Milhas-Mundi (gestão de milhas), Auditoria-Mundi (auditoria e conciliação financeira) e um painel Super-Admin para planos, tenants e assinaturas — além de um módulo de disparo de mensagens (plano CEO) para envios em massa pelo WhatsApp de forma controlada.',
        },
      },
    ],
    tech: same(
      'React.JS · Angular 20 · PrimeNG · Python 3.12 · FastAPI · MySQL (multi-schema) · AWS (ECS Fargate, Lambda, S3) · GitLab CI/CD',
    ),
  },
  {
    id: 'sysled',
    name: same('SysLed'),
    kind: same('ERP'),
    images: [image(sysled, sysled1200, 2400, 1364, { en: 'SysLed sign-in screen', pt: 'Tela de login do SysLed' })],
    cats: ['React', 'Java'],
    desc: {
      en: 'Platform built for ALED in the lighting sector, covering user management, logistics and financial management.',
      pt: 'Plataforma desenvolvida para a ALED, empresa do setor de iluminação, que abrange gestão de usuários, logística e gestão financeira.',
    },
    tech: same('React.JS · Bootstrap · Java 17 · Spring Boot · SQL Server · Metronic'),
  },
  {
    id: 'sysra',
    name: same('SysRa'),
    kind: { en: 'Management', pt: 'Gestão' },
    images: [image(sysra, sysra1200, 2400, 1363, { en: 'SysRa landing page', pt: 'Página inicial do SysRa' })],
    cats: ['React', '.NET'],
    desc: {
      en: 'School food management app built for IFCE Campus Maracanaú and later other campuses. I worked on the front-end.',
      pt: 'Sistema de gestão da alimentação escolar criado para o IFCE Campus Maracanaú e, depois, adotado por outros campi. Atuei no front-end.',
    },
    tech: same('React · TypeScript · Bootstrap · ASP.NET Core 6 · React Query · Nx Workspace'),
  },
]

export const projects: Project[] = data.map((p, i) => {
  const cover = p.images[0]
  return {
    ...p,
    num: String(i + 1).padStart(2, '0'),
    img: cover.src,
    srcSet: cover.srcSet,
    imgWidth: cover.w,
    imgHeight: cover.h,
    alt: cover.alt,
  }
})

/** Zero-padded count, as shown in the design ("03"). */
export const pad2 = (n: number): string => String(n).padStart(2, '0')
