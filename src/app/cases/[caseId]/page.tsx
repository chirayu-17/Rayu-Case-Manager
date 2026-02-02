'use client';

import { AppShell } from '@/components/shared/app-shell';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDoc, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { Case, Client } from '@/lib/mock-data';
import { collection, doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { StatusBadge } from '@/components/cases/status-badge';
import { format } from 'date-fns';
import { ArrowLeft, Briefcase, Calendar, User, FileText, Banknote, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CaseDetailsPage() {
  const params = useParams();
  const caseId = params.caseId as string;
  const firestore = useFirestore();
  const router = useRouter();

  const caseRef = useMemoFirebase(() => {
    if (!caseId) return null;
    return doc(firestore, 'cases', caseId);
  }, [firestore, caseId]);

  const { data: caseItem, isLoading: isLoadingCase } = useDoc<Case>(caseRef);

  const clientRef = useMemoFirebase(() => {
    if (!caseItem?.clientId) return null;
    return doc(firestore, 'clients', caseItem.clientId);
  }, [firestore, caseItem]);

  const { data: client, isLoading: isLoadingClient } = useDoc<Client>(clientRef);
  
  const evidenceQuery = useMemoFirebase(() => {
    if (!caseId) return null;
    return collection(firestore, 'cases', caseId, 'evidence');
  }, [firestore, caseId]);

  const { data: evidence, isLoading: isLoadingEvidence } = useCollection(evidenceQuery);

  const evidenceCount = evidence?.length ?? 0;

  return (
    <AppShell>
      <div className="mb-4">
        <Button variant="ghost" asChild>
          <Link href="/cases">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cases
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
                {isLoadingCase ? (
                    <>
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-4 w-1/2 mt-2" />
                    </>
                ) : caseItem ? (
                    <>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-headline">Case Details</CardTitle>
                            <CardDescription>Offense: {caseItem.offense}</CardDescription>
                        </div>
                        <StatusBadge status={caseItem.status} />
                    </div>
                    </>
                ) : null }
            </CardHeader>
            <CardContent>
              {isLoadingCase ? (
                <div className="space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-2/3" />
                </div>
              ) : caseItem ? (
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                        <span><span className="font-semibold">Alias:</span> {caseItem.clientAlias}</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span><span className="font-semibold">Opened:</span> {caseItem.createdAt?.toDate ? format(caseItem.createdAt.toDate(), 'PP') : '...'}</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span><span className="font-semibold">Next Hearing:</span> {caseItem.nextHearingDate?.toDate ? format(caseItem.nextHearingDate.toDate(), 'PPP p') : 'Not Scheduled'}</span>
                    </div>
                </div>
              ) : (
                <p>Case not found.</p>
              )}
            </CardContent>
          </Card>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
                    <div className="flex items-center gap-4">
                        <FileText className="h-6 w-6 text-primary" />
                        <CardTitle>Evidence</CardTitle>
                    </div>
                     <Button variant="outline" size="sm" onClick={() => router.push('/documents')}>
                        Manage
                        <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                </CardHeader>
                <CardContent>
                    {isLoadingEvidence ? (
                        <Skeleton className="h-5 w-3/4" />
                    ) : (
                         <p className="text-muted-foreground text-sm">
                            {evidenceCount} piece{evidenceCount !== 1 ? 's' : ''} of evidence filed.
                        </p>
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <Banknote className="h-6 w-6 text-primary" />
                    <CardTitle>Billing</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-sm">Billing management is not yet implemented.</p>
                </CardContent>
            </Card>
          </div>

        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="flex-row items-center gap-4 space-y-0">
                <User className="h-6 w-6 text-primary"/>
                <CardTitle>Client Info</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoadingClient ? (
                    <div className="space-y-3">
                        <Skeleton className="h-5 w-4/5" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-3/4" />
                    </div>
                ): client ? (
                    <div className="space-y-2 text-sm">
                       <p><span className="font-semibold">Name:</span> {client.firstName} {client.lastName}</p>
                       <p><span className="font-semibold">Email:</span> {client.email}</p>
                       <p><span className="font-semibold">Phone:</span> {client.phone || 'N/A'}</p>
                    </div>
                ) : (
                    <p>Client information not available.</p>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
