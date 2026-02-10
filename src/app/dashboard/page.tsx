'use client';

import { AppShell } from '@/components/shared/app-shell';
import { StatCard } from '@/components/dashboard/stat-card';
import { Briefcase, CalendarClock, Users } from 'lucide-react';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { RecentCasesTable } from '@/components/dashboard/recent-cases-table';
import { useMemo, useState } from 'react';
import { addDays, isWithinInterval } from 'date-fns';
import { Case } from '@/lib/mock-data';
import { useRouter } from 'next/navigation';
import { EditCaseDialog } from '@/components/cases/edit-case-dialog';
import { HandWrittenTitle } from '@/components/ui/hand-writing-text';

export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const [editingCase, setEditingCase] = useState<Case | null>(null);

  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'clients'), where('ownerId', '==', user.uid));
  }, [firestore, user]);
  const { data: clients, isLoading: isLoadingClients } = useCollection(clientsQuery);

  const casesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'cases'), where('ownerId', '==', user.uid));
  }, [firestore, user]);
  const { data: cases, isLoading: isLoadingCases } = useCollection<Case>(casesQuery);
  
  const recentCasesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collection(firestore, 'cases'),
        where('ownerId', '==', user.uid)
    );
  }, [firestore, user]);
  const { data: recentCases, isLoading: isLoadingRecentCases } = useCollection<Case>(recentCasesQuery);

  const sortedRecentCases = useMemo(() => {
    if (!recentCases) return null;
    return [...recentCases]
        .sort((a, b) => {
            const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0;
            const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0;
            return timeB - timeA;
        })
        .slice(0, 5);
  }, [recentCases]);

  const { upcomingHearingsCount } = useMemo(() => {
    if (!cases) return { upcomingHearingsCount: '...' };
    const now = new Date();
    const sevenDaysFromNow = addDays(now, 7);
    const count = cases.filter(c => {
      if (!c.nextHearingDate || !c.nextHearingDate.toDate) return false;
      const hearingDate = c.nextHearingDate.toDate();
      return isWithinInterval(hearingDate, { start: now, end: sevenDaysFromNow });
    }).length;
    return { upcomingHearingsCount: count };
  }, [cases]);


  const totalClients = isLoadingClients ? '...' : clients?.length ?? 0;
  const totalCases = isLoadingCases ? '...' : cases?.length ?? 0;

  const handleViewDetails = (caseId: string) => {
    router.push(`/cases/${caseId}`);
  };

  const handleEditCase = (caseItem: Case) => {
    setEditingCase(caseItem);
  };
  
  const welcomeMessage = useMemo(() => {
    if (isUserLoading) return "Loading your dashboard...";
    if (user) return `Welcome, ${user.displayName || user.email}`;
    return "Welcome to your dashboard";
  }, [user, isUserLoading]);

  return (
    <AppShell>
      <div className="space-y-6">
        <HandWrittenTitle title="Dashboard" subtitle={welcomeMessage} />
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard 
            title="Total Clients"
            value={totalClients}
            icon={Users}
            trend={isLoadingClients ? 'Loading...' : `You have ${totalClients} clients`}
          />
          <StatCard 
            title="Total Active Cases"
            value={totalCases}
            icon={Briefcase}
            trend={isLoadingCases ? 'Loading...' : `You have ${totalCases} active cases`}
          />
          <StatCard 
            title="Upcoming Hearings (7 days)"
            value={isLoadingCases ? '...' : upcomingHearingsCount}
            icon={CalendarClock}
            trend={isLoadingCases ? 'Loading...' : `${upcomingHearingsCount} hearings scheduled`}
          />
        </div>

        <div>
          <RecentCasesTable 
            cases={sortedRecentCases} 
            isLoading={isLoadingRecentCases}
            onEdit={handleEditCase}
            onViewDetails={handleViewDetails}
          />
        </div>
      </div>
      <EditCaseDialog 
        open={!!editingCase} 
        onOpenChange={(isOpen) => !isOpen && setEditingCase(null)}
        caseItem={editingCase}
      />
    </AppShell>
  );
}
