import { useEffect, useRef } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { toast } from '@/lib/toast'
import { unwrapErrorMessage } from '@/lib/utils'
import { clearUsersError, fetchUsers } from '@/features/users/store/users.slice'
import type { ListUsersParams } from '@/features/users/types/user.types'

type UseUsersListFetchOptions = {
  onServerPage?: (page: number) => void
}

export function useUsersListFetch(
  listParams: ListUsersParams,
  options?: UseUsersListFetchOptions
) {
  const dispatch = useAppDispatch()
  const onServerPageRef = useRef(options?.onServerPage)

  useEffect(() => {
    onServerPageRef.current = options?.onServerPage
  }, [options?.onServerPage])

  useEffect(() => {
    const req = dispatch(fetchUsers(listParams))
    void req
      .unwrap()
      .then((res) => {
        if (res.list.page !== listParams.page) {
          onServerPageRef.current?.(res.list.page)
        }
      })
      .catch((e) => {
        toast.error(unwrapErrorMessage(e, 'Liste yüklenemedi'))
        dispatch(clearUsersError())
      })
  }, [dispatch, listParams])
}
