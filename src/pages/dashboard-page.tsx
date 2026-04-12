import { useAppSelector } from '@/app/hooks'
import { useDocumentTitle } from '@/hooks/use-document-title'
import { useUserDirectorySummaryFetch } from '@/hooks/use-user-directory-summary'
import { PageHeader } from '@/components/layout/page-header'
import { selectCurrentUser } from '@/features/session/session.selectors'
import {
  selectUserDirectorySummary,
  selectUsersFetchLoading,
} from '@/features/users/store/users.selectors'
import { USER_ROLE } from '@/features/users/types/user.types'
import {
  AdminDashboardContent,
  DoctorDashboardContent,
  PatientDashboardContent,
} from './dashboard-views'

export function DashboardPage() {
  useDocumentTitle('Özet')
  const user = useAppSelector(selectCurrentUser)
  const role = user?.role ?? USER_ROLE.Admin
  const summary = useAppSelector(selectUserDirectorySummary)
  const loading = useAppSelector(selectUsersFetchLoading)

  useUserDirectorySummaryFetch()

  const header =
    role === USER_ROLE.Patient
      ? {
          title: 'Özet',
          description: 'Profil ve hesap bilgileriniz.',
        }
      : role === USER_ROLE.Doctor
        ? {
            title: 'Özet',
            description:
              'Bölümünüz, iletişim bilgileriniz ve hasta sayısı özeti.',
          }
        : {
            title: 'Özet',
            description:
              'Kullanıcı dağılımı ve son oturum hareketleri (mock veri).',
          }

  return (
    <div className='space-y-8'>
      <PageHeader title={header.title} description={header.description} />

      {role === USER_ROLE.Admin ? (
        <AdminDashboardContent summary={summary} loading={loading} />
      ) : null}
      {role === USER_ROLE.Patient && user ? (
        <PatientDashboardContent user={user} />
      ) : null}
      {role === USER_ROLE.Doctor && user ? (
        <DoctorDashboardContent
          user={user}
          summary={summary}
          loading={loading}
        />
      ) : null}
    </div>
  )
}
