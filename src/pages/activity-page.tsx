import { useDocumentTitle } from '@/hooks/use-document-title'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { PageHeader } from '@/components/layout/page-header'

export function ActivityPage() {
  useDocumentTitle('Aktivite')

  return (
    <div className='space-y-8'>
      <PageHeader
        title='Aktivite'
        description='Denetim kayıtları ve son işlemler burada listelenecek.'
      />
      <Card>
        <CardHeader>
          <CardTitle>Yakında</CardTitle>
          <CardDescription>Bu modül henüz uygulanmadı.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className='text-sm text-muted-foreground'>
            Gelecekte denetim günlükleri ve filtreler eklenebilir.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
