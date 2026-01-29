import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MotionDiv, filmNoirVariant } from '@/components/motion';

export default function BillingPage() {
  return (
    <AppShell>
      <MotionDiv variants={filmNoirVariant} initial="hidden" animate="visible">
        <Card className="bg-card border-border shadow-lg shadow-white/5">
          <CardHeader>
            <CardTitle>Billing</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-code text-muted-foreground">
              Billing services are currently unavailable. Try paying in cash.
            </p>
          </CardContent>
        </Card>
      </MotionDiv>
    </AppShell>
  );
}
