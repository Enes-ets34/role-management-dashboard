import { useDocumentTitle } from '@/hooks/use-document-title'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/layout/page-header'

export function PermissionsPage() {
  useDocumentTitle('İzinler')

  return (
    <div className='space-y-8'>
      <PageHeader
        title='İzinler'
        description='İzin şablonları ve politikalar bu modülde yönetilecek.'
      />
      <Card>
        <CardHeader>
          <CardTitle>Yakında</CardTitle>
          <CardDescription>Bu modül henüz uygulanmadı.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            Teknik vaka kapsamında öncelik kullanıcı listesindedir.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
