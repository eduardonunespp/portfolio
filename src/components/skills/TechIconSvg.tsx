import type { CSSProperties } from 'react'
import { techIcons, type TechIconKey } from './techIcons'

/** Decorative 16px logo; the label next to it stays the accessible name. */
export function TechIconSvg({ icon }: { icon: TechIconKey }) {
  const { viewBox, path, hoverColor } = techIcons[icon]
  return (
    <svg
      className={hoverColor ? 'tech-icon tech-icon--brand' : 'tech-icon'}
      style={hoverColor ? ({ '--tech-brand': hoverColor } as CSSProperties) : undefined}
      viewBox={viewBox}
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
}
