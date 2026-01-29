import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function EvidencePage() {
  return (
    <AppShell>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Evidence Locker</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">
            The evidence locker is currently sealed.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
