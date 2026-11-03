import { techIconColor, techIcons, type TechIconKey, type TechSurface } from './techIcons'

interface TechIconSvgProps {
  icon: TechIconKey
  surface: TechSurface
}

/** Decorative 16px logo in brand colour; the label next to it stays the accessible name. */
export function TechIconSvg({ icon, surface }: TechIconSvgProps) {
  const { viewBox, path } = techIcons[icon]
  return (
    <svg
      className="tech-icon"
      viewBox={viewBox}
      width="16"
      height="16"
      fill={techIconColor(icon, surface)}
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
}
