/**
 * Technology logos for the Skills page, rendered monochrome (currentColor).
 * - simple-icons (CC0 path data), imported per icon so only these are bundled.
 * - Devicon (MIT) for logos simple-icons does not have — see src/assets/tech/README.md.
 */
import {
  siAngular,
  siBootstrap,
  siDotnet,
  siNx,
  siReact,
  siReactivex,
  siReactquery,
  siSpring,
  siTypescript,
} from 'simple-icons'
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

export interface TechIcon {
  title: string
  viewBox: string
  path: string
  brandColor: string
  /**
   * Hover colour. Only set when the brand colour has ≥ 3:1 contrast against the
   * background it sits on (light badge #F5F5F5, dark badge #222222, pill on card #171717);
   * otherwise the icon keeps currentColor on hover.
   */
  hoverColor?: string
}

interface SimpleIcon {
  title: string
  hex: string
  path: string
}

function fromSimpleIcons(icon: SimpleIcon, title: string, hover: boolean): TechIcon {
  const brandColor = `#${icon.hex}`
  return { title, viewBox: '0 0 24 24', path: icon.path, brandColor, hoverColor: hover ? brandColor : undefined }
}

/** Devicon "plain" SVGs are a single <path>; take its viewBox and d. */
function fromDevicon(svg: string, title: string, brandColor: string, hover: boolean): TechIcon {
  const viewBox = /viewBox="([^"]+)"/.exec(svg)?.[1] ?? '0 0 128 128'
  const path = /\sd="([^"]+)"/.exec(svg)?.[1] ?? ''
  return { title, viewBox, path, brandColor, hoverColor: hover ? brandColor : undefined }
}

export const techIcons: Record<TechIconKey, TechIcon> = {
  angular: fromSimpleIcons(siAngular, 'Angular', true), // 17.6:1 on #F5F5F5
  react: fromSimpleIcons(siReact, 'React', false), // #61DAFB 1.5:1 on #F5F5F5
  typescript: fromSimpleIcons(siTypescript, 'TypeScript', true), // 3.5:1 on #222
  dotnet: fromSimpleIcons(siDotnet, '.NET', true), // 7.3:1 on #F5F5F5
  java: fromDevicon(javaSvg, 'Java', '#EA2D2E', true), // 3.7:1 on #222
  spring: fromSimpleIcons(siSpring, 'Spring', true), // 6.2:1 on #222
  sqlServer: fromDevicon(sqlServerSvg, 'Microsoft SQL Server', '#EE352C', true), // 3.9:1 on #222
  entityFramework: fromDevicon(entityFrameworkSvg, 'Entity Framework', '#512BD4', false), // 2.0:1 on #222
  rxjs: fromSimpleIcons(siReactivex, 'RxJS', false), // #B7178C 2.7:1 on #222
  reactQuery: fromSimpleIcons(siReactquery, 'TanStack Query', true), // 4.7:1 on #222
  angularMaterial: fromDevicon(angularMaterialSvg, 'Angular Material', '#FFA726', true), // pill on #171717
  bootstrap: fromSimpleIcons(siBootstrap, 'Bootstrap', true), // 3.1:1 on #171717
  nx: fromSimpleIcons(siNx, 'Nx', false), // #143055 1.4:1 on #171717
}

/** Pills that name a technology (brand names are the same in every language). */
export const pillIcons: Record<string, TechIconKey> = {
  'Angular Material': 'angularMaterial',
  Bootstrap: 'bootstrap',
  'Nx Workspace': 'nx',
}
