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
import { MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase, useUser, deleteDocumentNonBlocking } from '@/firebase';
import { collection, query, where, doc, getDocs, limit } from 'firebase/firestore';
import { AddClientDialog } from '@/components/clients/add-client-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Client } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import SlideToDeleteButton from '@/components/ui/ruixen-btn04-1';
import { ShimmerButton } from '@/components/ui/shimmer-button';

export default function ClientsPage() {
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null);
  const [isCheckingCases, setIsCheckingCases] = useState(false);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'clients'), where('ownerId', '==', user.uid));
  }, [firestore, user]);

  const { data: clients, isLoading } = useCollection<Client>(clientsQuery);

  const handleDeleteRequest = async (client: Client) => {
    if (!user) return;
    setIsCheckingCases(true);
    // Check if client has any associated cases
    const casesQuery = query(
        collection(firestore, 'cases'),
        where('ownerId', '==', user.uid),
        where('clientId', '==', client.id),
        limit(1)
    );
    const caseSnapshot = await getDocs(casesQuery);
    
    setIsCheckingCases(false);

    if (!caseSnapshot.empty) {
        toast({
            variant: "destructive",
            title: "Cannot Delete Client",
            description: `${client.firstName} ${client.lastName} has one or more associated cases. Please reassign or delete the cases first.`,
        });
    } else {
        setClientToDelete(client);
    }
  };

  const confirmDelete = () => {
    if (!clientToDelete) return;

    const docRef = doc(firestore, 'clients', clientToDelete.id);
    deleteDocumentNonBlocking(docRef);

    toast({
        title: "Client Deleted",
        description: `${clientToDelete.firstName} ${clientToDelete.lastName} has been removed.`,
    })

    setClientToDelete(null);
  };

  return (
    <AppShell>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Clients</CardTitle>
          <ShimmerButton onClick={() => setIsAddClientOpen(true)} background='hsl(var(--primary))' className='h-9 px-4 py-2'>
            <span className='flex items-center justify-center text-sm'>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Client
            </span>
          </ShimmerButton>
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
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell>{client.firstName}</TableCell>
                    <TableCell>{client.lastName}</TableCell>
                    <TableCell>{client.email}</TableCell>
                    <TableCell>{client.phone || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" disabled={isCheckingCases}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleDeleteRequest(client)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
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

      <AlertDialog open={!!clientToDelete} onOpenChange={() => setClientToDelete(null)}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the client record for{" "}
                <strong>{clientToDelete?.firstName} {clientToDelete?.lastName}</strong>.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <SlideToDeleteButton onConfirm={confirmDelete} />
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </AppShell>
  );
}
