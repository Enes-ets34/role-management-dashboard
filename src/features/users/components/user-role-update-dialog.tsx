import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Select } from '@/components/ui/select'
import {
  USER_ROLES,
  USER_ROLE_LABELS,
  type User,
  type UserRole,
} from '../types/user.types'

const roleOptions = USER_ROLES.map((r) => ({
  value: r,
  label: USER_ROLE_LABELS[r],
}))

export type UserRoleUpdateDialogProps = {
  open: boolean
  onClose: () => void
  user: User
  disabled?: boolean
  onSave: (role: UserRole) => Promise<void>
}

export function UserRoleUpdateDialog({
  open,
  onClose,
  user,
  disabled,
  onSave,
}: UserRoleUpdateDialogProps) {
  const roleListboxRef = useRef<HTMLButtonElement | null>(null)
  const [draftRole, setDraftRole] = useState<UserRole>(user.role)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (open) setDraftRole(user.role)
  }, [open, user.id, user.role])

  const busy = Boolean(disabled || saving)
  const unchanged = draftRole === user.role

  const handleSave = async () => {
    if (unchanged) {
      onClose()
      return
    }
    setSaving(true)
    try {
      await onSave(draftRole)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog
      open={open}
      onClose={() => {
        if (!busy) onClose()
      }}
      title='Rolü güncelle'
      description={`${user.name} için yeni rol seçin.`}
      initialFocus={roleListboxRef}
      className='max-w-md'
    >
      <div className='space-y-5'>
        <Select<UserRole>
          id={`mobile-user-role-${user.id}`}
          label='Rol'
          value={draftRole}
          onChange={setDraftRole}
          options={roleOptions}
          disabled={busy}
          buttonClassName='min-h-12 rounded-xl py-3 text-base sm:text-sm'
          listboxButtonRef={roleListboxRef}
        />
        <div className='flex flex-col-reverse gap-2 sm:flex-row sm:justify-end'>
          <Button
            type='button'
            variant='secondary'
            className='w-full sm:w-auto'
            onClick={onClose}
            disabled={busy}
          >
            Vazgeç
          </Button>
          <Button
            type='button'
            variant='primary'
            className='w-full sm:w-auto'
            onClick={() => void handleSave()}
            disabled={busy}
            aria-busy={saving}
          >
            {saving ? 'Kaydediliyor…' : 'Kaydet'}
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
