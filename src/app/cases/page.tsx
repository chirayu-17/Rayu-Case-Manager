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

export default function CasesPage() {
  const cases = mockData.cases;

  return (
    <AppShell>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Case Files</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Case ID</TableHead>
                <TableHead>Client Alias</TableHead>
                <TableHead>Offense</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cases.map((caseItem) => (
                <TableRow key={caseItem.id}>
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
    </AppShell>
  );
}
