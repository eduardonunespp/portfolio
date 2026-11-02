import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow: string
  title: string
  /** Optional right-hand slot (CV link, stats…). */
  aside?: ReactNode
}

/** Mono eyebrow + big h1 + optional right slot, used by the inner pages. */
export function PageHeader({ eyebrow, title, aside }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="page-header__main">
        <p className="page-header__eyebrow">{eyebrow}</p>
        <h1 className="page-header__title">{title}</h1>
      </div>
      {aside}
    </div>
  )
}
