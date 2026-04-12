import { useRef, useState } from 'react'
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  MenuSeparator,
} from '@headlessui/react'
import { Eye, MoreHorizontal, Shield, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/hooks/use-media-query'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import type { User, UserRole } from '../types/user.types'
import { UserRoleUpdateDialog } from './user-role-update-dialog'

const MOBILE_ROLE_UPDATE_MQ = '(max-width: 1099px)'

export type UserRowActionsMenuProps = {
  user: User
  disabled?: boolean
  onViewUser: (user: User) => void
  onDelete?: () => Promise<void>
  onUpdateRole?: (role: UserRole) => void | Promise<void>
}

export function UserRowActionsMenu({
  user,
  disabled,
  onViewUser,
  onDelete,
  onUpdateRole,
}: UserRowActionsMenuProps) {
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [roleOpen, setRoleOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const isNarrowViewport = useMediaQuery(MOBILE_ROLE_UPDATE_MQ)
  const showMobileRoleItem = Boolean(onUpdateRole) && isNarrowViewport

  const handleConfirmDelete = async () => {
    if (!onDelete) return
    setPending(true)
    try {
      await onDelete()
      setDeleteOpen(false)
    } finally {
      setPending(false)
    }
  }

  const itemClass = (focus: boolean, danger?: boolean) =>
    cn(
      'flex w-full items-center gap-2 px-3 py-2 text-left text-sm outline-none transition-colors',
      danger
        ? cn('text-destructive', focus && 'bg-destructive/10')
        : cn('text-foreground', focus && 'bg-muted')
    )

  return (
    <>
      <div className='flex justify-end'>
        <Menu>
          <MenuButton
            disabled={disabled}
            className={cn(
              'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md font-medium transition-colors',
              'text-muted-foreground hover:bg-muted hover:text-foreground',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              'disabled:pointer-events-none disabled:opacity-50'
            )}
            aria-label={`${user.name} için işlemler`}
          >
            <MoreHorizontal className='h-4 w-4' aria-hidden />
          </MenuButton>
          <MenuItems
            transition
            anchor='bottom end'
            modal={false}
            className={cn(
              'z-[70] w-48 origin-top-right rounded-xl border border-border bg-card py-1 shadow-lg outline-none [--anchor-gap:0.25rem]',
              'transition duration-100 ease-out data-[closed]:scale-95 data-[closed]:opacity-0'
            )}
          >
            <MenuItem>
              {({ focus, close }) => (
                <button
                  type='button'
                  className={itemClass(focus)}
                  onClick={() => {
                    close()
                    onViewUser(user)
                  }}
                >
                  <Eye className='h-4 w-4 shrink-0 opacity-70' aria-hidden />
                  Görüntüle
                </button>
              )}
            </MenuItem>
            {showMobileRoleItem ? (
              <MenuItem>
                {({ focus, close }) => (
                  <button
                    type='button'
                    className={itemClass(focus)}
                    onClick={() => {
                      close()
                      setRoleOpen(true)
                    }}
                  >
                    <Shield
                      className='h-4 w-4 shrink-0 opacity-70'
                      aria-hidden
                    />
                    Rolü güncelle
                  </button>
                )}
              </MenuItem>
            ) : null}
            {onDelete ? (
              <>
                <MenuSeparator className='my-1 h-px bg-border' />
                <MenuItem>
                  {({ focus, close }) => (
                    <button
                      type='button'
                      className={itemClass(focus, true)}
                      onClick={() => {
                        close()
                        setDeleteOpen(true)
                      }}
                    >
                      <Trash2 className='h-4 w-4 shrink-0' aria-hidden />
                      Sil
                    </button>
                  )}
                </MenuItem>
              </>
            ) : null}
          </MenuItems>
        </Menu>
      </div>

      {onUpdateRole ? (
        <UserRoleUpdateDialog
          open={roleOpen}
          onClose={() => setRoleOpen(false)}
          user={user}
          disabled={disabled}
          onSave={async (role) => {
            await onUpdateRole(role)
          }}
        />
      ) : null}

      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title='Kullanıcıyı sil'
        description={`${user.name} kalıcı olarak listeden kaldırılacak. Bu işlem geri alınamaz.`}
        role='alertdialog'
        initialFocus={cancelRef}
      >
        <div className='flex justify-end gap-2'>
          <Button
            ref={cancelRef}
            type='button'
            variant='secondary'
            onClick={() => setDeleteOpen(false)}
            disabled={pending}
          >
            Vazgeç
          </Button>
          <Button
            type='button'
            variant='danger'
            onClick={handleConfirmDelete}
            disabled={pending}
            aria-busy={pending}
          >
            {pending ? 'Siliniyor...' : 'Evet, sil'}
          </Button>
        </div>
      </Dialog>
    </>
  )
}
