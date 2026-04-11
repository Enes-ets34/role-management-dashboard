import { useEffect } from 'react'

export function useResetPageOnDeps(
  setPage: (page: number) => void,
  trigger: unknown
) {
  useEffect(() => {
    const id = window.setTimeout(() => setPage(1), 0)
    return () => window.clearTimeout(id)
  }, [setPage, trigger])
}
