'use client';

import { useState } from 'react';
import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import { useAuth, useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { AddClientDialog } from '@/components/clients/add-client-dialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function ClientsPage() {
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'clients'), where('ownerId', '==', user.uid));
  }, [firestore, user]);

  const { data: clients, isLoading } = useCollection(clientsQuery);

  return (
    <AppShell>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Clients</CardTitle>
          <Button onClick={() => setIsAddClientOpen(true)} suppressHydrationWarning>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Client
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading || isUserLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : clients && clients.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>First Name</TableHead>
                  <TableHead>Last Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell>{client.firstName}</TableCell>
                    <TableCell>{client.lastName}</TableCell>
                    <TableCell>{client.email}</TableCell>
                    <TableCell>{client.phone || 'N/A'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold">No clients yet</h3>
              <p className="text-muted-foreground mt-2">
                Click "New Client" to add your first client record.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      <AddClientDialog open={isAddClientOpen} onOpenChange={setIsAddClientOpen} />
    </AppShell>
  );
}
