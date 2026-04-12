import type { ReactNode } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  userRoleBadgeVariant,
  userStatusBadgeVariant,
} from '../lib/user-badge-variants'
import { userRoleLabel } from '../lib/user-role-label'
import {
  USER_ACCOUNT_STATUS,
  USER_GENDER_LABELS,
  type User,
  type UserPermission,
} from '../types/user.types'

const PERM_LABELS: Record<UserPermission, string> = {
  read: 'Okuma',
  write: 'Yazma',
  delete: 'Silme',
  manage_users: 'Kullanıcı yönetimi',
}

function formatIsoDate(iso: string | undefined): string {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return '—'
  }
}

function DetailRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className='grid gap-1 border-b border-border py-3 last:border-b-0 sm:grid-cols-[8.5rem_1fr] sm:gap-4'>
      <dt className='text-xs font-semibold uppercase tracking-wide text-muted-foreground'>
        {label}
      </dt>
      <dd className='text-sm text-foreground'>{children}</dd>
    </div>
  )
}

export type UserDetailSheetVariant = 'admin' | 'doctor'

export type UserDetailSheetProps = {
  user: User | null
  open: boolean
  onClose: () => void
  variant?: UserDetailSheetVariant
}

export function UserDetailSheet({
  user,
  open,
  onClose,
  variant = 'admin',
}: UserDetailSheetProps) {
  const showAdminOnlyFields = variant === 'admin'
  return (
    <Dialog open={open} onClose={onClose} className='relative z-[60]'>
      <DialogBackdrop
        transition
        className='fixed inset-0 bg-black/40 duration-300 ease-out data-[closed]:opacity-0'
      />
      <div className='fixed inset-0 flex justify-end'>
        <DialogPanel
          transition
          className='flex h-full w-[min(100vw,22rem)] max-w-[calc(100vw-0.5rem)] flex-col border-l border-border bg-card shadow-2xl duration-300 ease-in-out data-[closed]:translate-x-full data-[closed]:opacity-0 sm:w-full sm:max-w-md'
        >
          <div className='flex shrink-0 items-start justify-between gap-3 border-b border-border p-4 pt-[max(1rem,env(safe-area-inset-top))]'>
            <div className='min-w-0'>
              <DialogTitle className='text-lg font-semibold text-foreground'>
                Kullanıcı detayı
              </DialogTitle>
              {user ? (
                <p
                  className='mt-1 truncate text-sm text-muted-foreground'
                  title={user.name}
                >
                  {user.name}
                </p>
              ) : null}
            </div>
            <Button
              type='button'
              variant='ghost'
              size='sm'
              className='shrink-0 rounded-md p-2'
              onClick={onClose}
              aria-label='Paneli kapat'
            >
              <X className='h-4 w-4' aria-hidden />
            </Button>
          </div>

          <div className='min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 pb-[max(1rem,env(safe-area-inset-bottom))]'>
            {user ? (
              <dl className='py-2'>
                <DetailRow label='E-posta'>{user.email}</DetailRow>
                <DetailRow label='Durum'>
                  <Badge variant={userStatusBadgeVariant(user.status)}>
                    {user.status === USER_ACCOUNT_STATUS.active
                      ? 'Aktif'
                      : 'Pasif'}
                  </Badge>
                </DetailRow>
                <DetailRow label='Rol'>
                  <Badge variant={userRoleBadgeVariant(user.role)}>
                    {userRoleLabel(user.role)}
                  </Badge>
                </DetailRow>
                <DetailRow label='Bölüm'>{user.department ?? '—'}</DetailRow>
                <DetailRow label='Yaş'>{user.age ?? '—'}</DetailRow>
                <DetailRow label='Cinsiyet'>
                  {user.gender ? USER_GENDER_LABELS[user.gender] : '—'}
                </DetailRow>
                <DetailRow label='Son giriş'>
                  {formatIsoDate(user.lastLoginAt)}
                </DetailRow>
                <DetailRow label='Son ziyaret'>
                  {formatIsoDate(user.lastVisitAt)}
                </DetailRow>
                {showAdminOnlyFields ? (
                  <DetailRow label='İzinler'>
                    <ul className='list-inside list-disc space-y-1'>
                      {user.permissions.map((p) => (
                        <li key={p}>{PERM_LABELS[p]}</li>
                      ))}
                    </ul>
                  </DetailRow>
                ) : null}
                {showAdminOnlyFields ? (
                  <DetailRow label='Kayıt no.'>
                    <span className='font-mono text-xs text-muted-foreground'>
                      {user.id}
                    </span>
                  </DetailRow>
                ) : null}
              </dl>
            ) : (
              <p className='py-8 text-center text-sm text-muted-foreground'>
                Kayıt bulunamadı.
              </p>
            )}
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
