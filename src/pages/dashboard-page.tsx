import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/layout/page-header'

export function DashboardPage() {
  return (
    <div className='space-y-8'>
      <PageHeader
        title='Özet'
        description='Kurum paneline genel bakış. Bu bölüm yakında genişletilecek.'
      />
      <Card>
        <CardHeader>
          <CardTitle>Hoş geldiniz</CardTitle>
          <CardDescription>
            Kullanıcı ve izin yönetimi için sol menüden ilgili modüllere gidin.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            Bu sayfa yer tutucudur; metrikler ve özet kartları eklenebilir.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
