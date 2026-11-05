import { techIconColor, techIcons, type TechIconKey, type TechSurface } from './techIcons'

interface TechIconSvgProps {
  icon: TechIconKey
  surface: TechSurface
  /** Rendered size in px: 28 on tech badges, 22 on pills. */
  size: number
}

/** Decorative logo in brand colour; the label next to it stays the accessible name. */
export function TechIconSvg({ icon, surface, size }: TechIconSvgProps) {
  const { viewBox, path } = techIcons[icon]
  return (
    <svg
      className="tech-icon"
      viewBox={viewBox}
      width={size}
      height={size}
      fill={techIconColor(icon, surface)}
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
}
