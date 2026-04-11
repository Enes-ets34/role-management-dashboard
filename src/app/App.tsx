import { UsersPage } from '../pages/users-page'

export default function App() {
  return (
    <div className='min-h-svh bg-background text-foreground'>
      <header className='border-b border-border bg-card px-6 py-4 shadow-sm'>
        <h1 className='text-xl font-semibold tracking-tight text-primary'>
          Kullanıcı yönetimi
        </h1>
        <p className='mt-0.5 text-sm text-secondary'>Rol ve izin paneli</p>
      </header>

      <main className='container py-8'>
        <UsersPage />
      </main>
    </div>
  )
}
