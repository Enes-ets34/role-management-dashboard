import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import {
  Activity,
  HeartPulse,
  Stethoscope,
  UserCheck,
  UserRound,
  Users,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { LoadingState } from '@/components/ui/loading-state'
import { StatCard } from '@/components/ui/stat-card'
import { PageHeader } from '@/components/layout/page-header'
import {
  selectUserDirectorySummary,
  selectUsersFetchLoading,
} from '@/features/users/store/users.selectors'
import { fetchUserDirectorySummary } from '@/features/users/store/users.slice'

function formatLoginAt(iso: string | undefined): string {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString('tr-TR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return '—'
  }
}

export function DashboardPage() {
  const dispatch = useAppDispatch()
  const summary = useAppSelector(selectUserDirectorySummary)
  const loading = useAppSelector(selectUsersFetchLoading)

  useEffect(() => {
    void dispatch(fetchUserDirectorySummary())
  }, [dispatch])

  return (
    <div className='space-y-8'>
      <PageHeader
        title='Özet'
        description='Kullanıcı dağılımı ve son oturum hareketleri (mock veri).'
      />

      {loading && !summary ? <LoadingState label='Özet yükleniyor…' /> : null}

      {summary ? (
        <>
          <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
            <StatCard
              title='Toplam kullanıcı'
              value={summary.totalUsers}
              description='Sistemdeki tüm kayıtlar'
              icon={<Users className='h-4 w-4' />}
            />
            <StatCard
              title='Aktif kullanıcı'
              value={summary.activeUsers}
              description='Hesabı pasif olmayanlar'
              icon={<UserCheck className='h-4 w-4' />}
            />
            <StatCard
              title='Yönetici'
              value={summary.adminCount}
              icon={<HeartPulse className='h-4 w-4' />}
            />
            <StatCard
              title='Doktor'
              value={summary.doctorCount}
              icon={<Stethoscope className='h-4 w-4' />}
            />
            <StatCard
              title='Hasta'
              value={summary.patientCount}
              icon={<UserRound className='h-4 w-4' />}
            />
            <StatCard
              title='Son giriş (örnek)'
              value={summary.recentLogins.length}
              description='Listelenen son oturumlar'
              icon={<Activity className='h-4 w-4' />}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Son giriş hareketi</CardTitle>
              <CardDescription>
                En son oturum açan kullanıcılar (mock API özeti).
              </CardDescription>
            </CardHeader>
            <CardContent>
              {summary.recentLogins.length === 0 ? (
                <p className='text-sm text-muted-foreground'>
                  Kayıtlı son giriş yok.
                </p>
              ) : (
                <ul className='divide-y divide-border text-sm'>
                  {summary.recentLogins.map((u) => (
                    <li
                      key={u.id}
                      className='flex flex-col gap-0.5 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between'
                    >
                      <span className='font-medium text-foreground'>
                        {u.name}
                      </span>
                      <span className='tabular-nums text-muted-foreground'>
                        {formatLoginAt(u.lastLoginAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  )
}
