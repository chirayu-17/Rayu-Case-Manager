import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function ClientsPage() {
  return (
    <AppShell>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">
            Client database is currently offline. Check back later.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
