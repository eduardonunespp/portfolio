import { useEffect } from 'react'

/** Sets document.title while the calling page is mounted (re-runs when the title/language changes). */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
