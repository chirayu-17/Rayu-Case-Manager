'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, File, Download, Trash2 } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase, deleteDocumentNonBlocking, useStorage } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { Case } from '@/lib/mock-data';
import { Skeleton } from '@/components/ui/skeleton';
import { AddEvidenceDialog } from './add-evidence-dialog';
import { format } from 'date-fns';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ref, deleteObject } from "firebase/storage";
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';


type EvidenceListProps = {
  caseItem: Case;
};

type Evidence = {
  id: string;
  description: string;
  url: string;
  fileName: string;
  filePath: string;
  dateAdded: any; // Firestore Timestamp
};

export function EvidenceList({ caseItem }: EvidenceListProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();

  const evidenceQuery = useMemoFirebase(() => {
    return query(
      collection(firestore, 'cases', caseItem.id, 'evidence'),
      orderBy('dateAdded', 'desc')
    );
  }, [firestore, caseItem.id]);

  const { data: evidence, isLoading } = useCollection<Evidence>(evidenceQuery);

  const handleDelete = (evidenceItem: Evidence) => {
    // Delete file from Storage
    const fileRef = ref(storage, evidenceItem.filePath);
    deleteObject(fileRef).catch((error) => {
        console.error("Error removing file from storage: ", error);
        toast({
            variant: "destructive",
            title: "Storage Error",
            description: "Could not delete the file from storage, but removing record."
        })
    });

    // Delete doc from Firestore
    const docRef = doc(firestore, 'cases', caseItem.id, 'evidence', evidenceItem.id);
    deleteDocumentNonBlocking(docRef);

    toast({
        title: "Evidence Deleted",
        description: `"${evidenceItem.fileName}" has been deleted.`
    })
  };

  return (
    <>
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Evidence Locker</CardTitle>
            <CardDescription>Case: {caseItem.clientAlias} - {caseItem.offense}</CardDescription>
        </div>
        <Button onClick={() => setIsAddOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Evidence
        </Button>
      </CardHeader>
      <CardContent className="flex-grow">
        <ScrollArea className="h-full">
            {isLoading ? (
            <div className="space-y-4 pr-4">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
            </div>
            ) : evidence && evidence.length > 0 ? (
            <div className="space-y-3 pr-4">
                {evidence.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                    <div className="flex items-center gap-4 overflow-hidden">
                        <File className="h-6 w-6 text-primary flex-shrink-0" />
                        <div className="overflow-hidden">
                            <p className="font-semibold truncate">{item.description}</p>
                            <p className="text-sm text-muted-foreground truncate">
                                {item.fileName} - Added on {item.dateAdded?.toDate ? format(item.dateAdded.toDate(), 'PPP') : '...'}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href={item.url} target="_blank" download>
                                <Download className="h-4 w-4" />
                            </Link>
                        </Button>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="icon">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the evidence file
                                    "{item.fileName}" from the records.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete(item)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
                ))}
            </div>
            ) : (
            <div className="text-center py-16 text-muted-foreground">
                <p>No evidence has been added for this case yet.</p>
            </div>
            )}
        </ScrollArea>
      </CardContent>
    </Card>
    <AddEvidenceDialog
        open={isAddOpen}
        onOpenChange={setIsAddOpen}
        caseItem={caseItem}
    />
    </>
  );
}
