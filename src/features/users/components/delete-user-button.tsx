import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'

export type DeleteUserButtonProps = {
  userId: string
  userName: string
  disabled?: boolean
  onConfirm: () => Promise<void>
}

export function DeleteUserButton({
  userId: _userId,
  userName,
  disabled,
  onConfirm,
}: DeleteUserButtonProps) {
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const cancelRef = useRef<HTMLButtonElement>(null)

  const handleConfirm = async () => {
    setPending(true)
    try {
      await onConfirm()
      setOpen(false)
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <Button
        type='button'
        variant='danger'
        size='sm'
        disabled={disabled}
        onClick={() => setOpen(true)}
        aria-label={`${userName} kullanıcısını sil`}
      >
        Sil
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title='Kullanıcıyı sil'
        description={`${userName} kalıcı olarak listeden kaldırılacak. Bu işlem geri alınamaz.`}
        role='alertdialog'
        initialFocus={cancelRef}
      >
        <div className='flex justify-end gap-2'>
          <Button
            ref={cancelRef}
            type='button'
            variant='secondary'
            onClick={() => setOpen(false)}
            disabled={pending}
          >
            Vazgeç
          </Button>
          <Button
            type='button'
            variant='danger'
            onClick={handleConfirm}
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
