import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MotionDiv, filmNoirVariant } from '@/components/motion';

export default function EvidencePage() {
  return (
    <AppShell>
      <MotionDiv variants={filmNoirVariant} initial="hidden" animate="visible">
        <Card className="bg-card border-border shadow-lg shadow-white/5">
          <CardHeader>
            <CardTitle>Evidence Locker</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-code text-muted-foreground">
              The evidence locker is currently sealed.
            </p>
          </CardContent>
        </Card>
      </MotionDiv>
    </AppShell>
  );
}
