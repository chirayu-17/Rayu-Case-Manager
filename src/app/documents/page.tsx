import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function DocumentsPage() {
  return (
    <AppShell>
      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Document management will be implemented here.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
