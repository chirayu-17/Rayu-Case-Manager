import { AppShell } from '@/components/shared/app-shell';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockData } from '@/lib/mock-data';
import { StatusBadge } from '@/components/cases/status-badge';
import { MotionDiv, filmNoirVariant } from '@/components/motion';

export default function CasesPage() {
  const cases = mockData.cases;

  return (
    <AppShell>
      <MotionDiv variants={filmNoirVariant} initial="hidden" animate="visible">
        <Card className="bg-card border-border shadow-lg shadow-white/5">
          <CardHeader>
            <CardTitle>Case Files</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-card">
                  <TableHead className="w-[120px]">Case ID</TableHead>
                  <TableHead>Client Alias</TableHead>
                  <TableHead>Offense</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cases.map((caseItem) => (
                  <TableRow key={caseItem.id} className="border-border hover:bg-accent/10">
                    <TableCell className="font-medium">{caseItem.id}</TableCell>
                    <TableCell>{caseItem.clientAlias}</TableCell>
                    <TableCell className="text-muted-foreground">{caseItem.offense}</TableCell>
                    <TableCell className="text-right">
                      <StatusBadge status={caseItem.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </MotionDiv>
    </AppShell>
  );
}
