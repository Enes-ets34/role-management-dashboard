import { useEffect } from 'react'

const APP_SUFFIX = 'Kurum Paneli'

export function useDocumentTitle(pageTitle: string) {
  useEffect(() => {
    const previous = document.title
    const next = `${pageTitle} | ${APP_SUFFIX}`
    document.title = next
    return () => {
      document.title = previous
    }
  }, [pageTitle])
}
