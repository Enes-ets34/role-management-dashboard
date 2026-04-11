import { useState } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { ROUTES } from '@/routes'
import { Link, useLocation, useNavigate } from 'react-router-dom'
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
import { loginSuccess } from '@/features/session/session.slice'
import { LOGIN_FORM_FIELDS } from '@/features/users/form-configs/login.fields'
import {
  loginFormSchema,
  type LoginFormValues,
} from '@/features/users/schemas/login.schema'
import { authenticateByEmail } from '@/features/users/services/fake-users-api'

export function LoginPage() {
  useDocumentTitle('Giriş')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } } | null)?.from
    ?.pathname

  const [rootError, setRootError] = useState<string | null>(null)

  const handleLogin = async (data: LoginFormValues) => {
    setRootError(null)
    try {
      const user = await authenticateByEmail(data.email)
      if (!user) {
        setRootError(
          'Bu e-posta ile kayıtlı aktif kullanıcı yok. Demo: ayse.yilmaz@kurum.demo (Yönetici), mehmet.kaya@kurum.demo (Doktor), can.arslan@kurum.demo (Hasta)'
        )
        return
      }
      dispatch(loginSuccess(user))
      navigate(from && from !== ROUTES.LOGIN ? from : ROUTES.DASHBOARD, {
        replace: true,
      })
    } catch {
      setRootError('Giriş yapılamadı. Tekrar deneyin.')
    }
  }

  return (
    <AuthLayout>
      <Card className='border-border shadow-lg'>
        <CardHeader className='space-y-1 text-center'>
          <CardTitle className='text-2xl font-semibold'>Giriş yap</CardTitle>
          <CardDescription>
            Kurum paneline erişmek için kayıtlı e-posta adresinizi girin (mock).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form<LoginFormValues>
            schema={loginFormSchema}
            defaultValues={{ email: '' }}
            onSubmit={handleLogin}
            fields={LOGIN_FORM_FIELDS}
            idPrefix='login'
            aria-describedby={rootError ? 'login-root-error' : undefined}
          >
            {(m) => (
              <>
                {rootError ? (
                  <p
                    id='login-root-error'
                    className='text-sm text-destructive'
                    role='alert'
                  >
                    {rootError}
                  </p>
                ) : null}
                <FormActions
                  submitLabel='Giriş yap'
                  submittingLabel='Giriş yapılıyor…'
                  isSubmitting={m.formState.isSubmitting}
                />
              </>
            )}
          </Form>

          <p className='mt-6 text-center text-sm text-muted-foreground'>
            Hesabınız yok mu?{' '}
            <Link
              to={ROUTES.REGISTER}
              className='font-medium text-primary underline-offset-4 hover:underline'
            >
              Kayıt ol
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
