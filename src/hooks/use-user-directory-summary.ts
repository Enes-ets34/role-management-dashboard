import { useEffect } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { fetchUserDirectorySummary } from '@/features/users/store/users.slice'

export function useUserDirectorySummaryFetch() {
  const dispatch = useAppDispatch()
  useEffect(() => {
    void dispatch(fetchUserDirectorySummary())
  }, [dispatch])
}
