'use client';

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
import { StatusBadge } from '@/components/cases/status-badge';
import { useCollection, useUser, useFirestore } from '@/firebase';
import { collectionGroup, query, where } from 'firebase/firestore';
import { useMemo } from 'react';
import type { Case } from '@/lib/mock-data';

export default function CasesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const casesQuery = useMemo(() => {
    if (!user) return null;
    return query(
      collectionGroup(firestore, 'cases'),
      where('ownerId', '==', user.uid)
    );
  }, [firestore, user]);

  const { data: cases, isLoading } = useCollection<Case>(casesQuery);

  return (
    <AppShell>
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Case Files</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && <p>Loading cases...</p>}
          {!isLoading && (!cases || cases.length === 0) && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No cases found.</p>
              <p className="text-sm text-muted-foreground">
                Add a new client and case to see it here.
              </p>
            </div>
          )}
          {cases && cases.length > 0 && (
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
                    <TableCell className="text-muted-foreground">
                      {caseItem.offense}
                    </TableCell>
                    <TableCell className="text-right">
                      <StatusBadge status={caseItem.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </AppShell>
  );
}
