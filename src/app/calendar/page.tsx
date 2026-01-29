import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function CalendarPage() {
  return (
    <AppShell>
      <Card>
        <CardHeader>
          <CardTitle>Calendar</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Calendar functionality will be implemented here.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
