export function UsersManagementView() {
  return (
    <section
      aria-labelledby='users-feature-title'
      className='rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm'
    >
      <h2
        id='users-feature-title'
        className='text-lg font-medium text-foreground'
      >
        Kullanıcılar
      </h2>
      <p className='mt-2 text-sm text-muted-foreground'>
        Liste, arama, rol filtresi, sayfalama ve CRUD akışları bu feature
        altında bağlanacak.
      </p>
    </section>
  )
}
