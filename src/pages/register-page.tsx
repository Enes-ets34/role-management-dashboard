import { useState } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { ROUTES } from '@/routes'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from '@/lib/toast'
import { unwrapErrorMessage } from '@/lib/utils'
import { useDocumentTitle } from '@/hooks/use-document-title'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { FormActions } from '@/components/ui/form-actions'
import { AuthLayout } from '@/components/layout/auth-layout'
import { registerSuccess } from '@/features/session/session.slice'
import { REGISTER_FORM_FIELDS } from '@/features/users/form-configs/register.fields'
import { normalizeRegisterFormValues } from '@/features/users/lib/normalize-auth-forms'
import {
  registerFormSchema,
  registerFormValuesToNewUserInput,
  type RegisterFormValues,
} from '@/features/users/schemas/register.schema'
import { addUser, clearUsersError } from '@/features/users/store/users.slice'

export function RegisterPage() {
  useDocumentTitle('Kayıt')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [rootError, setRootError] = useState<string | null>(null)

  const handleRegister = async (raw: RegisterFormValues) => {
    setRootError(null)
    const values = normalizeRegisterFormValues(raw)
    try {
      const payload = registerFormValuesToNewUserInput(values)
      const user = await dispatch(addUser(payload)).unwrap()
      dispatch(registerSuccess(user))
      toast.success('Kayıt tamamlandı', {
        description: 'Panele yönlendiriliyorsunuz.',
      })
      navigate(ROUTES.DASHBOARD, { replace: true })
    } catch (e) {
      const msg = unwrapErrorMessage(e, 'Kayıt tamamlanamadı. Tekrar deneyin.')
      setRootError(msg)
      toast.error(msg)
      dispatch(clearUsersError())
    }
  }

  return (
    <AuthLayout>
      <Card className='border-border shadow-lg'>
        <CardHeader className='space-y-1 text-center'>
          <CardTitle className='text-2xl font-semibold'>Kayıt ol</CardTitle>
          <CardDescription>
            Ad, e-posta ve rol ile hesap oluşturun; hesap varsayılan olarak
            aktif ve rolünüze uygun izinlerle kaydedilir.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form<RegisterFormValues>
            schema={registerFormSchema}
            defaultValues={{
              name: '',
              email: '',
              role: 'Patient',
            }}
            onSubmit={handleRegister}
            fields={REGISTER_FORM_FIELDS}
            idPrefix='register'
            aria-describedby={rootError ? 'register-root-error' : undefined}
          >
            {(m) => (
              <>
                {rootError ? (
                  <p
                    id='register-root-error'
                    className='text-sm text-destructive'
                    role='alert'
                  >
                    {rootError}
                  </p>
                ) : null}
                <FormActions
                  submitLabel='Hesap oluştur'
                  submittingLabel='Kaydediliyor…'
                  isSubmitting={m.formState.isSubmitting}
                />
              </>
            )}
          </Form>

          <p className='mt-6 text-center text-sm text-muted-foreground'>
            Zaten hesabınız var mı?{' '}
            <Link
              to={ROUTES.LOGIN}
              className='font-medium text-primary underline-offset-4 hover:underline'
            >
              Giriş yap
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
