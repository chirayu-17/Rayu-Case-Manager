'use client';

import { AppShell } from '@/components/shared/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CasesPage() {
  return (
    <AppShell>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Case Files</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Case management is temporarily unavailable.
            </p>
            <p className="text-sm text-muted-foreground">
              This feature will be re-enabled once Firestore is configured.
            </p>
          </div>
        </CardContent>
      </Card>
    </AppShell>
  );
}
