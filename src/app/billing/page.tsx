import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function BillingPage() {
  return (
    <AppShell>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Billing</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500">
            Billing services are currently unavailable. Try paying in cash.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
