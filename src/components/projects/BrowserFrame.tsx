import type { Lang } from '../../i18n/types'
import type { ProjectImage } from '../../data/projects'

interface BrowserFrameProps {
  image: ProjectImage
  lang: Lang
  /** `sizes` attribute for the responsive image. */
  sizes: string
  className?: string
}

/** Screenshot inside a minimal browser window (top bar with three dots, 16:9 viewport). */
export function BrowserFrame({ image, lang, sizes, className }: BrowserFrameProps) {
  return (
    <div className={className ? `work__frame ${className}` : 'work__frame'}>
      <div className="work__bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="work__media">
        {/* key: remount on swap so the CSS fade-in replays */}
        <img
          key={image.src}
          src={image.src}
          srcSet={image.srcSet}
          sizes={sizes}
          alt={image.alt[lang]}
          width={image.w}
          height={image.h}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}
