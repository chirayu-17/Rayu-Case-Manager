'use client';

import { useState, useMemo } from 'react';
import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Case } from '@/lib/mock-data';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { EvidenceList } from '@/components/evidence/evidence-list';
import { FileSearch } from 'lucide-react';

export default function DocumentsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);

  const casesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'cases'),
      where('ownerId', '==', user.uid)
    );
  }, [firestore, user]);

  const { data: unsortedCases, isLoading: isLoadingCases } = useCollection<Case>(casesQuery);

  const cases = useMemo(() => {
    if (!unsortedCases) return [];
    // Sort on the client-side
    return [...unsortedCases].sort((a, b) => {
        const dateA = a.createdAt?.toDate?.()?.getTime() ?? 0;
        const dateB = b.createdAt?.toDate?.()?.getTime() ?? 0;
        return dateB - dateA; // Descending order
    });
  }, [unsortedCases]);

  const isLoading = isUserLoading || isLoadingCases;

  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-[300px_1fr] h-[calc(100vh-100px)]">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Select a Case</CardTitle>
            <CardDescription>View documents for a specific case.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ScrollArea className="h-full">
              {isLoading ? (
                <div className="space-y-3 pr-4">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              ) : cases && cases.length > 0 ? (
                <div className="space-y-2 pr-4">
                  {cases.map((caseItem) => (
                    <button
                      key={caseItem.id}
                      onClick={() => setSelectedCase(caseItem)}
                      className={cn(
                        'w-full text-left p-3 rounded-lg border transition-colors',
                        selectedCase?.id === caseItem.id
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'hover:bg-accent'
                      )}
                    >
                      <p className="font-semibold truncate">{caseItem.clientAlias}</p>
                      <p className={cn("text-sm truncate", selectedCase?.id === caseItem.id ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{caseItem.offense}</p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm text-center py-10">No cases found.</p>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {selectedCase ? (
          <EvidenceList caseItem={selectedCase} />
        ) : (
          <Card className="flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <FileSearch className="h-16 w-16 mx-auto mb-4" />
              <p className="text-lg font-semibold">Select a case</p>
              <p>Choose a case from the list to view its documents.</p>
            </div>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
