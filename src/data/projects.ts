/**
 * Project data shown on Projects and in Home's "Selected work".
 * Localized fields are `Record<Lang, string>`.
 *
 * Screenshots: src/assets/projects/<id>.webp (2400w) + <id>-1200.webp (1200w),
 * ~16:9, shown in a browser frame cropped to 16:9 from the top. See README → Project screenshots.
 */
import type { Lang } from '../i18n/types'
import sysled from '../assets/projects/sysled.webp'
import sysled1200 from '../assets/projects/sysled-1200.webp'
import sysra from '../assets/projects/sysra.webp'
import sysra1200 from '../assets/projects/sysra-1200.webp'

export type Localized = Record<Lang, string>

export type Tech = 'React' | 'Angular' | '.NET' | 'Java'

export type ProjectId = 'sysled' | 'sysra'

export interface Project {
  id: ProjectId
  /** Two-digit display number, e.g. "01". */
  num: string
  name: Localized
  kind: Localized
  /** Full-size screenshot (2400px wide). */
  img: string
  /** `srcset` with the 1200w and 2400w variants. */
  srcSet: string
  /** Intrinsic size of `img`, for width/height attributes (prevents layout shift). */
  imgWidth: number
  imgHeight: number
  alt: Localized
  cats: Tech[]
  desc: Localized
  tech: Localized
}

const same = (value: string): Localized => ({ en: value, pt: value })

const data: Omit<Project, 'num'>[] = [
  {
    id: 'sysled',
    name: same('SysLed'),
    kind: same('ERP'),
    img: sysled,
    srcSet: `${sysled1200} 1200w, ${sysled} 2400w`,
    imgWidth: 2400,
    imgHeight: 1364,
    alt: { en: 'SysLed sign-in screen', pt: 'Tela de login do SysLed' },
    cats: ['React', 'Java'],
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
    srcSet: `${sysra1200} 1200w, ${sysra} 2400w`,
    imgWidth: 2400,
    imgHeight: 1363,
    alt: { en: 'SysRa landing page', pt: 'Página inicial do SysRa' },
    cats: ['React', '.NET'],
    desc: {
      en: 'School food management app built for IFCE Campus Maracanaú and later other campuses. I worked on the front-end.',
      pt: 'Aplicação de gestão da alimentação escolar criada para o IFCE Campus Maracanaú e depois adotada por outros campi. Atuei no front-end.',
    },
    tech: same('React · TypeScript · Bootstrap · ASP.NET Core 6 · React Query · Nx Workspace'),
  },
]

export const projects: Project[] = data.map((p, i) => ({
  ...p,
  num: String(i + 1).padStart(2, '0'),
}))

/** Zero-padded count, as shown in the design ("02"). */
export const pad2 = (n: number): string => String(n).padStart(2, '0')
