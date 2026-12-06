/**
 * Technology logos for the Skills page, always shown in brand colour (per surface).
 * - simple-icons (CC0 path data), imported per icon so only these are bundled.
 * - Devicon (MIT) for logos simple-icons does not have — see src/assets/tech/README.md.
 */
import {
  siAngular,
  siBootstrap,
  siChatwoot,
  siClaude,
  siDotnet,
  siFastapi,
  siGitlab,
  siModelcontextprotocol,
  siMysql,
  siNx,
  siPrimeng,
  siPython,
  siReact,
  siReactivex,
  siReactquery,
  siSpring,
  siTypescript,
  siWhatsapp,
} from 'simple-icons'
import awsSvg from '../../assets/tech/amazonwebservices.svg?raw'
import azureSvg from '../../assets/tech/azure.svg?raw'
import angularMaterialSvg from '../../assets/tech/angularmaterial.svg?raw'
import entityFrameworkSvg from '../../assets/tech/entityframeworkcore.svg?raw'
import javaSvg from '../../assets/tech/java.svg?raw'
import sqlServerSvg from '../../assets/tech/microsoftsqlserver.svg?raw'

export type TechIconKey =
  | 'angular'
  | 'react'
  | 'typescript'
  | 'dotnet'
  | 'java'
  | 'spring'
  | 'sqlServer'
  | 'entityFramework'
  | 'rxjs'
  | 'reactQuery'
  | 'angularMaterial'
  | 'bootstrap'
  | 'nx'
  | 'python'
  | 'fastapi'
  | 'mysql'
  | 'aws'
  | 'mcp'
  | 'claude'
  | 'azure'
  | 'gitlab'
  | 'primeng'
  | 'whatsapp'
  | 'chatwoot'

/** Background the icon sits on: light = #F5F5F5 primary badge; dark = #222 badge or pill on the #131313/#171717 card. */
export type TechSurface = 'light' | 'dark'

export interface TechIcon {
  title: string
  viewBox: string
  path: string
  /** Primary brand colour, used wherever it reads (≥ ~2:1) on the surface. */
  brandColor: string
  /** The brand's own alternate shade for light / dark surfaces where the primary is too faint. */
  onLight?: string
  onDark?: string
}

interface SimpleIcon {
  title: string
  hex: string
  path: string
}

type Shades = Pick<TechIcon, 'brandColor' | 'onLight' | 'onDark'>

function fromSimpleIcons(icon: SimpleIcon, title: string, shades: Partial<Shades> = {}): TechIcon {
  return { title, viewBox: '0 0 24 24', path: icon.path, brandColor: `#${icon.hex}`, ...shades }
}

/** Devicon "plain" SVGs are a single <path>; take its viewBox and d. */
function fromDevicon(svg: string, title: string, shades: Shades): TechIcon {
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 128 128'
  const path = /\sd="([^"]+)"/.exec(svg)?.[1] ?? ''
  return { title, viewBox, path, ...shades }
}

// Contrast notes: light badge #F5F5F5, dark badge #222222, pill on card #171717.
export const techIcons: Record<TechIconKey, TechIcon> = {
  angular: fromSimpleIcons(siAngular, 'Angular', { onLight: '#DD0031' }), // #0F0F11 reads as black → Angular red #DD0031 4.9:1 on light
  react: fromSimpleIcons(siReact, 'React', { onLight: '#087EA4' }), // #61DAFB 1.5:1 on light → react.dev #087EA4 4.3:1
  typescript: fromSimpleIcons(siTypescript, 'TypeScript'), // #3178C6 3.5:1 on dark
  dotnet: fromSimpleIcons(siDotnet, '.NET'), // #512BD4 7.3:1 on light
  java: fromDevicon(javaSvg, 'Java', { brandColor: '#ED8B00', onLight: '#5382A1' }), // 6.3:1 on dark
  spring: fromSimpleIcons(siSpring, 'Spring'), // #6DB33F 6.2:1 on dark
  sqlServer: fromDevicon(sqlServerSvg, 'Microsoft SQL Server', { brandColor: '#CC2927' }), // 3.0:1 on dark
  entityFramework: fromDevicon(entityFrameworkSvg, 'Entity Framework', { brandColor: '#512BD4', onDark: '#9B7CF5' }), // 2.0 → 5.0:1 on dark
  rxjs: fromSimpleIcons(siReactivex, 'RxJS'), // #B7178C 2.7:1 on dark
  reactQuery: fromSimpleIcons(siReactquery, 'TanStack Query'), // #FF4154 4.7:1 on dark
  angularMaterial: fromDevicon(angularMaterialSvg, 'Angular Material', { brandColor: '#FFA726' }), // 9.2:1 on pill
  bootstrap: fromSimpleIcons(siBootstrap, 'Bootstrap'), // #7952B3 3.1:1 on pill
  nx: fromSimpleIcons(siNx, 'Nx', { onDark: '#FFFFFF' }), // #143055 1.4:1 on dark → official reversed (white) logo
  python: fromSimpleIcons(siPython, 'Python'), // #3776AB 3.3:1 on dark
  fastapi: fromSimpleIcons(siFastapi, 'FastAPI'), // #009688 4.3:1 on dark
  mysql: fromSimpleIcons(siMysql, 'MySQL'), // #4479A1 3.4:1 on dark
  aws: fromDevicon(awsSvg, 'Amazon Web Services', { brandColor: '#FF9900' }), // 7.4:1 on dark
  azure: fromDevicon(azureSvg, 'Microsoft Azure', { brandColor: '#0078D4', onDark: '#3A9BEB' }), // #0078D4 4.2:1 on light, 3.5 → 6.2:1 on dark
  mcp: fromSimpleIcons(siModelcontextprotocol, 'Model Context Protocol'), // #000000 18:1 on light
  claude: fromSimpleIcons(siClaude, 'Claude'), // #D97757 2.7:1 on light
  gitlab: fromSimpleIcons(siGitlab, 'GitLab'), // #FC6D26 5.6:1 on dark
  primeng: fromSimpleIcons(siPrimeng, 'PrimeNG'), // #DD0031 3.1:1 on pill
  whatsapp: fromSimpleIcons(siWhatsapp, 'WhatsApp'), // #25D366 8.0:1 on pill
  chatwoot: fromSimpleIcons(siChatwoot, 'Chatwoot'), // #1F93FF 5.1:1 on pill
}

/** Fill for an icon on a given surface. */
export function techIconColor(key: TechIconKey, surface: TechSurface): string {
  const icon = techIcons[key]
  return (surface === 'light' ? icon.onLight : icon.onDark) ?? icon.brandColor
}

/** Pills that name a technology (keyed by the exact pill text in each language). */
export const pillIcons: Record<string, TechIconKey> = {
  'Angular Material': 'angularMaterial',
  Bootstrap: 'bootstrap',
  'Nx Workspace': 'nx',
  PrimeNG: 'primeng',
  'WhatsApp (Evolution API, Meta Cloud API)': 'whatsapp',
  'WhatsApp (Evolution API, Cloud API oficial da Meta)': 'whatsapp',
  Chatwoot: 'chatwoot',
}
