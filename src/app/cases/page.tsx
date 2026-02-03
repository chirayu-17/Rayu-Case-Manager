'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/shared/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useFirestore, useUser, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import { AddCaseDialog } from '@/components/cases/add-case-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Case } from '@/lib/mock-data';
import { StatusBadge } from '@/components/cases/status-badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { format } from 'date-fns';
import { EditCaseDialog } from '@/components/cases/edit-case-dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';

export default function CasesPage() {
  const [isAddCaseOpen, setIsAddCaseOpen] = useState(false);
  const [editingCase, setEditingCase] = useState<Case | null>(null);
  const [caseToDelete, setCaseToDelete] = useState<Case | null>(null);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const casesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collection(firestore, 'cases'), 
        where('ownerId', '==', user.uid)
    );
  }, [firestore, user]);

  const { data: unsortedCases, isLoading } = useCollection<Case>(casesQuery);

  const cases = useMemo(() => {
    if (!unsortedCases) return [];
    // Sort on the client-side
    return [...unsortedCases].sort((a, b) => {
        const dateA = a.createdAt?.toDate?.()?.getTime() ?? 0;
        const dateB = b.createdAt?.toDate?.()?.getTime() ?? 0;
        return dateB - dateA; // Descending order
    });
  }, [unsortedCases]);
  
  const handleViewDetails = (caseId: string) => {
    router.push(`/cases/${caseId}`);
  };

  const confirmDelete = () => {
    if (!caseToDelete) return;

    const docRef = doc(firestore, 'cases', caseToDelete.id);
    deleteDocumentNonBlocking(docRef);

    toast({
        title: "Case Deleted",
        description: `The case for "${caseToDelete.clientAlias}" has been deleted.`,
    })

    setCaseToDelete(null);
  };

  return (
    <AppShell>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>My Cases</CardTitle>
          <Button onClick={() => setIsAddCaseOpen(true)} suppressHydrationWarning>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Case
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading || isUserLoading ? (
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
                    <TableCell className="max-w-xs truncate">{caseItem.offense}</TableCell>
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
                          <DropdownMenuItem onClick={() => handleViewDetails(caseItem.id)}>View Details</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setEditingCase(caseItem)}>Edit Case</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => setCaseToDelete(caseItem)}
                            className="text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete Case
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
              <h3 className="text-xl font-semibold">No cases yet</h3>
              <p className="text-muted-foreground mt-2">
                Click "New Case" to open your first case file.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      <AddCaseDialog open={isAddCaseOpen} onOpenChange={setIsAddCaseOpen} />
      <EditCaseDialog 
        open={!!editingCase} 
        onOpenChange={(isOpen) => !isOpen && setEditingCase(null)}
        caseItem={editingCase}
      />
      <AlertDialog open={!!caseToDelete} onOpenChange={setCaseToDelete}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the case for{" "}
                <strong>{caseToDelete?.clientAlias}</strong>. Please note that associated evidence files will not be deleted.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">
                Delete Case
            </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
