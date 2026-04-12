import { useAppSelector } from '@/app/hooks'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { PageHeader } from '@/components/layout/page-header'
import { selectCurrentUser } from '@/features/session/session.selectors'
import {
  DOCTOR_USERS_MANAGEMENT_CAPABILITIES,
  FULL_USERS_MANAGEMENT_CAPABILITIES,
  UsersManagementView,
} from '@/features/users'
import { USER_ROLE } from '@/features/users/types/user.types'

export function UsersPage() {
  useDocumentTitle('Kullanıcı yönetimi')
  const me = useAppSelector(selectCurrentUser)
  const capabilities =
    me?.role === USER_ROLE.Doctor
      ? DOCTOR_USERS_MANAGEMENT_CAPABILITIES
      : FULL_USERS_MANAGEMENT_CAPABILITIES

  return (
    <div className='space-y-8'>
      <PageHeader
        title='Kullanıcı yönetimi'
        description={
          me?.role === USER_ROLE.Doctor
            ? 'Kayıtlı kullanıcıları görüntüleyin ve arayın; düzenleme ve silme yetkisi yoktur.'
            : 'Kayıtlı kullanıcıları görüntüleyin, arayın, filtreleyin ve yönetin.'
        }
      />
      <UsersManagementView capabilities={capabilities} />
    </div>
  )
}
