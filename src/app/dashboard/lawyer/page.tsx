'use client';

import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { mockData } from '@/lib/mock-data';
import { StatusBadge } from '@/components/cases/status-badge';
import { BookUser, FilePlus, Receipt, type LucideIcon } from 'lucide-react';

export default function LawyerDashboardPage() {
  const { stats, cases } = mockData;

  const dashboardStats = [
    { title: 'Total Cases', value: stats.activeCases, iconName: 'BookUser' },
    { title: 'Billable Hours', value: stats.billableHours, iconName: 'FilePlus' },
    { title: 'Success Rate', value: `${stats.successRate}%`, iconName: 'Receipt' },
  ];
  
  const icons: { [key: string]: LucideIcon } = {
    BookUser,
    FilePlus,
    Receipt,
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardStats.map((stat) => {
            const Icon = icons[stat.iconName];
            return (
              <Card key={stat.title} className="bg-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">{stat.title}</CardTitle>
                  {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-gray-800">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Case Load</CardTitle>
                <p className="text-sm text-muted-foreground pt-1">Your currently assigned cases.</p>
            </div>
            <div className="space-x-2">
                <Button variant="outline">
                    <FilePlus className="mr-2 h-4 w-4" />
                    New Billing Entry
                </Button>
            </div>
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
      </div>
    </AppShell>
  );
}
