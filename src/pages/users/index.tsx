import { PageHeader } from '@/components/layout/page-header'
import { UsersManagementView } from '@/features/users'

export function UsersPage() {
  return (
    <div className='space-y-8'>
      <PageHeader
        title='Kullanıcı yönetimi'
        description='Kayıtlı kullanıcıları görüntüleyin, arayın, filtreleyin ve yönetin.'
      />
      <UsersManagementView />
    </div>
  )
}
