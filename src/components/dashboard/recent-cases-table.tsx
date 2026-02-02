'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { Case } from '@/lib/mock-data';
import { StatusBadge } from '@/components/cases/status-badge';
import { Skeleton } from '../ui/skeleton';
import { format } from 'date-fns';

interface RecentCasesTableProps {
    cases: Case[] | null;
    isLoading: boolean;
    onViewDetails: (caseId: string) => void;
    onEdit: (caseItem: Case) => void;
}

export function RecentCasesTable({ cases, isLoading, onViewDetails, onEdit }: RecentCasesTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Cases</CardTitle>
        <CardDescription>An overview of your 5 most recently created cases.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
             <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
             </div>
        ) : cases && cases.length > 0 ? (
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Client Alias</TableHead>
                <TableHead>Offense</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Next Hearing</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {cases.map((caseItem) => (
                <TableRow key={caseItem.id}>
                    <TableCell className="font-medium">{caseItem.clientAlias}</TableCell>
                    <TableCell>{caseItem.offense}</TableCell>
                    <TableCell>
                    <StatusBadge status={caseItem.status} />
                    </TableCell>
                    <TableCell>
                    {caseItem.nextHearingDate?.toDate
                        ? format(caseItem.nextHearingDate.toDate(), 'PP')
                        : 'N/A'}
                    </TableCell>
                    <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => onViewDetails(caseItem.id)}>View Details</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => onEdit(caseItem)}>Edit Case</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold">No cases found</h3>
              <p className="text-muted-foreground mt-2">
                Once you add cases, your most recent ones will appear here.
              </p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
