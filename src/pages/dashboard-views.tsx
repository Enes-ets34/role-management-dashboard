import {
  Activity,
  HeartPulse,
  Stethoscope,
  UserCheck,
  UserRound,
  Users,
} from 'lucide-react'
import { formatLoginAtShort } from '@/lib/format-login-at'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { LoadingState } from '@/components/ui/loading-state'
import { StatCard } from '@/components/ui/stat-card'
import { userRoleLabel } from '@/features/users/lib/user-role-label'
import {
  USER_ACCOUNT_STATUS,
  USER_GENDER_LABELS,
  type User,
  type UserDirectorySummary,
} from '@/features/users/types/user.types'

export function AdminDashboardContent({
  summary,
  loading,
}: {
  summary: UserDirectorySummary | null
  loading: boolean
}) {
  return (
    <>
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
              description='Durumu aktif olan hesaplar'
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
                        {formatLoginAtShort(u.lastLoginAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      ) : null}
    </>
  )
}

function ProfileRow({ label, children }: { label: string; children: string }) {
  return (
    <div className='grid gap-1 border-b border-border py-3 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-4'>
      <dt className='text-xs font-semibold uppercase tracking-wide text-muted-foreground'>
        {label}
      </dt>
      <dd className='text-sm text-foreground'>{children}</dd>
    </div>
  )
}

export function PatientDashboardContent({ user }: { user: User }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profilim</CardTitle>
        <CardDescription>
          Hesabınıza bağlı bilgiler (salt okunur).
        </CardDescription>
      </CardHeader>
      <CardContent>
        <dl>
          <ProfileRow label='Ad soyad'>{user.name}</ProfileRow>
          <ProfileRow label='E-posta'>{user.email}</ProfileRow>
          <ProfileRow label='Yaş'>
            {user.age != null ? String(user.age) : '—'}
          </ProfileRow>
          <ProfileRow label='Cinsiyet'>
            {user.gender ? USER_GENDER_LABELS[user.gender] : '—'}
          </ProfileRow>
          <ProfileRow label='Bölüm'>
            {user.department?.trim() || '—'}
          </ProfileRow>
          <ProfileRow label='Rol'>{userRoleLabel(user.role)}</ProfileRow>
          <ProfileRow label='Durum'>
            {user.status === USER_ACCOUNT_STATUS.active ? 'Aktif' : 'Pasif'}
          </ProfileRow>
          <ProfileRow label='Son giriş'>
            {formatLoginAtShort(user.lastLoginAt)}
          </ProfileRow>
          <ProfileRow label='Son ziyaret'>
            {formatLoginAtShort(user.lastVisitAt)}
          </ProfileRow>
        </dl>
      </CardContent>
    </Card>
  )
}

export function DoctorDashboardContent({
  user,
  summary,
  loading,
}: {
  user: User
  summary: UserDirectorySummary | null
  loading: boolean
}) {
  return (
    <>
      {loading && !summary ? <LoadingState label='Özet yükleniyor…' /> : null}
      {summary ? (
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <StatCard
            title='Kayıtlı hasta sayısı'
            value={summary.patientCount}
            description='Sistemdeki hasta rolündeki kullanıcılar'
            icon={<UserRound className='h-4 w-4' />}
          />
        </div>
      ) : null}
      <Card>
        <CardHeader>
          <CardTitle>Hesabım</CardTitle>
          <CardDescription>
            Bölüm ve iletişim bilgileriniz (salt okunur).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl>
            <ProfileRow label='Ad soyad'>{user.name}</ProfileRow>
            <ProfileRow label='E-posta'>{user.email}</ProfileRow>
            <ProfileRow label='Bölüm'>
              {user.department?.trim() || '—'}
            </ProfileRow>
            <ProfileRow label='Rol'>{userRoleLabel(user.role)}</ProfileRow>
          </dl>
        </CardContent>
      </Card>
    </>
  )
}
