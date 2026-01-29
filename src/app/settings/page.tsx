import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <AppShell>
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Settings page will be implemented here.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
