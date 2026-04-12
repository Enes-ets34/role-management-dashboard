import { useRef, useState } from 'react'
import { FormProvider, type DefaultValues } from 'react-hook-form'
import { useZodForm } from '@/hooks/use-zod-form'
import { Button } from '@/components/ui/button'
import { ConfigFormFields } from '@/components/ui/config-form-fields'
import { Dialog } from '@/components/ui/dialog'
import { FormActions } from '@/components/ui/form-actions'
import { FormSection } from '@/components/ui/form-section'
import { createNewUserFormFields } from '@/features/users/form-configs/new-user.fields'
import { newUserInputSchema } from '@/features/users/schemas/user.schema'
import {
  USER_ACCOUNT_STATUS,
  type NewUserInput,
} from '@/features/users/types/user.types'

export type UserFormModalProps = {
  open: boolean
  onClose: () => void
  onSubmit: (data: NewUserInput) => Promise<void>
}

export function UserFormModal({ open, onClose, onSubmit }: UserFormModalProps) {
  const nameRef = useRef<HTMLInputElement>(null)
  const [rootError, setRootError] = useState<string | null>(null)

  const [fields] = useState(() => createNewUserFormFields(nameRef)) // eslint-disable-line react-hooks/refs -- ref kimliği

  const methods = useZodForm<NewUserInput>(newUserInputSchema, {
    name: '',
    email: '',
    role: 'Patient',
    status: USER_ACCOUNT_STATUS.active,
    age: undefined,
    gender: '',
    department: '',
    permissions: [],
  } as unknown as DefaultValues<NewUserInput>)

  const { handleSubmit, reset, formState } = methods

  const closeModal = () => {
    reset()
    setRootError(null)
    onClose()
  }

  const submit = handleSubmit(async (data) => {
    setRootError(null)
    try {
      await onSubmit(data)
      reset()
      setRootError(null)
      onClose()
    } catch (e) {
      setRootError(
        typeof e === 'string'
          ? e
          : e instanceof Error
            ? e.message
            : 'Kayıt başarısız'
      )
    }
  })

  return (
    <Dialog
      open={open}
      onClose={closeModal}
      title='Yeni kullanıcı'
      description='Ad, e-posta, rol ve izinleri girin. Zorunlu alanlar işaretlenmiştir.'
      initialFocus={nameRef}
    >
      <FormProvider {...methods}>
        <form
          onSubmit={submit}
          noValidate
          aria-label='Yeni kullanıcı formu'
          aria-describedby={rootError ? 'user-form-root-error' : undefined}
        >
          <FormSection className='space-y-5'>
            <ConfigFormFields<NewUserInput>
              fields={fields}
              idPrefix='new-user'
            />

            {rootError ? (
              <p
                id='user-form-root-error'
                className='text-sm text-destructive'
                role='alert'
                aria-live='assertive'
              >
                {rootError}
              </p>
            ) : null}

            <FormActions
              variant='modal'
              submitLabel='Kaydet'
              submittingLabel='Kaydediliyor…'
              isSubmitting={formState.isSubmitting}
              secondary={
                <Button type='button' variant='secondary' onClick={closeModal}>
                  Vazgeç
                </Button>
              }
            />
          </FormSection>
        </form>
      </FormProvider>
    </Dialog>
  )
}
