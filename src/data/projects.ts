/**
 * Project data (from the design's Projects renderVals).
 * Localized fields are `Record<Lang, string>`; placeholders stay bracketed.
 * Public URLs go in each item's optional `url` field.
 */
import type { Lang } from '../i18n/types'
import sysled from '../assets/projects/sysled.png'
import sysra from '../assets/projects/sysra.png'
import pecaBoa from '../assets/projects/peca-boa.png'
import cafeFresco from '../assets/projects/cafe-fresco.png'
import todo from '../assets/projects/todo.png'
import locacoes from '../assets/projects/locacoes.png'
import ifceProject from '../assets/projects/ifce-project.png'
import taskProject from '../assets/projects/task-project.png'

export type Localized = Record<Lang, string>

export const techFilters = ['React', 'Angular', '.NET', 'Java'] as const
export type Tech = (typeof techFilters)[number]

export type ProjectId =
  | 'sysled'
  | 'sysra'
  | 'peca-boa'
  | 'cafe-fresco'
  | 'todo'
  | 'locacoes'
  | 'ifce-project'
  | 'task-project'

export interface Project {
  id: ProjectId
  /** Two-digit display number, e.g. "01". */
  num: string
  name: Localized
  kind: Localized
  img: string
  alt: Localized
  cats: Tech[]
  hasLink: boolean
  /** Public URL; the link renders when `hasLink` is true, href = `url ?? "#"`. */
  url?: string
  linkLabel: Localized
  desc: Localized
  tech: Localized
}

const placeholderDesc: Localized = { en: '[Project description]', pt: '[Descrição do projeto]' }
const placeholderTech: Localized = { en: '[Technologies]', pt: '[Tecnologias]' }
const placeholderKind: Localized = { en: '[Category]', pt: '[Categoria]' }
const visitProject: Localized = { en: 'Visit project', pt: 'Ver projeto' }
const same = (value: string): Localized => ({ en: value, pt: value })

const data: Omit<Project, 'num'>[] = [
  {
    id: 'sysled',
    name: same('SysLed'),
    kind: same('ERP'),
    img: sysled,
    alt: { en: 'SysLed login screen', pt: 'Tela de login do SysLed' },
    cats: ['React', 'Java'],
    hasLink: true,
    linkLabel: { en: 'Visit SysLed', pt: 'Visitar SysLed' },
    desc: {
      en: 'Platform built for ALED in the lighting sector, covering user management, logistics and financial management.',
      pt: 'Plataforma desenvolvida para a ALED, do setor de iluminação, cobrindo gestão de usuários, logística e gestão financeira.',
    },
    tech: same('React.JS · Bootstrap · Java 17 · Spring Boot · SQL Server · Metronic'),
  },
  {
    id: 'sysra',
    name: same('SysRa'),
    kind: { en: 'Management', pt: 'Gestão' },
    img: sysra,
    alt: { en: 'SysRa home page', pt: 'Página inicial do SysRa' },
    cats: ['React', '.NET'],
    hasLink: true,
    linkLabel: { en: 'Visit SysRa', pt: 'Visitar SysRa' },
    desc: {
      en: 'School food management app built for IFCE Campus Maracanaú and later other campuses. I worked on the front-end.',
      pt: 'Aplicação de gestão da alimentação escolar criada para o IFCE Campus Maracanaú e depois adotada por outros campi. Atuei no front-end.',
    },
    tech: same('React · TypeScript · Bootstrap · ASP.NET Core 6 · React Query · Nx Workspace'),
  },
  {
    id: 'peca-boa',
    name: same('Peça Boa'),
    kind: same('Marketplace'),
    img: pecaBoa,
    alt: { en: 'Peça Boa login screen', pt: 'Tela de login do Peça Boa' },
    cats: ['Angular', '.NET'],
    hasLink: false,
    linkLabel: same(''),
    desc: {
      en: 'Automotive marketplace connecting buyers and sellers of vehicle parts and services.',
      pt: 'Marketplace automotivo que conecta compradores e vendedores de peças e serviços para veículos.',
    },
    tech: same('Angular 16 · Angular Material · RxJs · .NET · Entity Framework · SQL Server'),
  },
  {
    id: 'cafe-fresco',
    name: same('Café Fresco da Manhã'),
    kind: same('Landing page'),
    img: cafeFresco,
    alt: {
      en: 'Coffee shop landing page with a cup of coffee beans',
      pt: 'Landing page de cafeteria com uma xícara de grãos de café',
    },
    cats: [],
    hasLink: true,
    linkLabel: visitProject,
    desc: placeholderDesc,
    tech: placeholderTech,
  },
  {
    id: 'todo',
    name: same('Todo'),
    kind: placeholderKind,
    img: todo,
    alt: { en: 'Todo app sign-in screen', pt: 'Tela de login do app Todo' },
    cats: [],
    hasLink: true,
    linkLabel: visitProject,
    desc: placeholderDesc,
    tech: placeholderTech,
  },
  {
    id: 'locacoes',
    name: same('Locações'),
    kind: placeholderKind,
    img: locacoes,
    alt: { en: 'Vehicle rental search page', pt: 'Página de busca de aluguel de veículos' },
    cats: [],
    hasLink: true,
    linkLabel: visitProject,
    desc: placeholderDesc,
    tech: placeholderTech,
  },
  {
    id: 'ifce-project',
    name: { en: '[IFCE project]', pt: '[Projeto IFCE]' },
    kind: placeholderKind,
    img: ifceProject,
    alt: {
      en: 'Sign-in screen over a photo of the IFCE campus',
      pt: 'Tela de login sobre uma foto do campus do IFCE',
    },
    cats: [],
    hasLink: true,
    linkLabel: visitProject,
    desc: placeholderDesc,
    tech: placeholderTech,
  },
  {
    id: 'task-project',
    name: { en: '[Task project]', pt: '[Projeto de tarefas]' },
    kind: placeholderKind,
    img: taskProject,
    alt: { en: 'Task list grouped by status', pt: 'Lista de tarefas agrupadas por status' },
    cats: [],
    hasLink: true,
    linkLabel: visitProject,
    desc: placeholderDesc,
    tech: placeholderTech,
  },
]

export const projects: Project[] = data.map((p, i) => ({
  ...p,
  num: String(i + 1).padStart(2, '0'),
}))

/** Zero-padded count, as shown in the design ("08"). */
export const pad2 = (n: number): string => String(n).padStart(2, '0')

/** Filter value for the Projects page: every project, or those using one technology. */
export type TechFilter = 'All' | Tech

export const projectFilters: readonly TechFilter[] = ['All', ...techFilters]

/** Projects matching a filter ('All' keeps every project, in order). */
export function filterProjects(list: readonly Project[], filter: TechFilter): Project[] {
  return filter === 'All' ? [...list] : list.filter((p) => p.cats.includes(filter))
}
