import { useEffect } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { toast } from '@/lib/toast'
import { unwrapErrorMessage } from '@/lib/utils'
import {
  clearUsersError,
  fetchUserDirectorySummary,
} from '@/features/users/store/users.slice'

export function useUserDirectorySummaryFetch() {
  const dispatch = useAppDispatch()
  useEffect(() => {
    void dispatch(fetchUserDirectorySummary())
      .unwrap()
      .catch((e) => {
        toast.error(unwrapErrorMessage(e, 'Özet yüklenemedi'))
        dispatch(clearUsersError())
      })
  }, [dispatch])
}
