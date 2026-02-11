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
import { motion } from 'framer-motion';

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

  const { data: cases, isLoading: isLoadingCases } = useCollection<Case>(casesQuery);

  const sortedCases = useMemo(() => {
    if (!cases) return [];
    return [...cases].sort((a, b) => {
        const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0;
        const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0;
        return timeB - timeA; // Descending order
    });
  }, [cases]);

  const isLoading = isUserLoading || isLoadingCases;

  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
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
              ) : sortedCases && sortedCases.length > 0 ? (
                <div className="space-y-2 pr-4">
                  {sortedCases.map((caseItem) => (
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
              <motion.div
                animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.7, 1, 0.7]
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
              >
                <FileSearch className="h-16 w-16 mx-auto mb-4" />
              </motion.div>
              <p className="text-lg font-semibold">Select a case</p>
              <p>Choose a case from the list to view its documents.</p>
            </div>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
