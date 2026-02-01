'use client';

import { AppShell } from '@/components/shared/app-shell';
import { StatCard } from '@/components/dashboard/stat-card';
import { Briefcase, CalendarClock, ListTodo, Users } from 'lucide-react';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export default function DashboardPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'clients'), where('ownerId', '==', user.uid));
  }, [firestore, user]);
  const { data: clients, isLoading: isLoadingClients } = useCollection(clientsQuery);

  // NOTE: We will add cases back once that feature is fully implemented.
  const casesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'cases'), where('ownerId', '==', user.uid));
  }, [firestore, user]);
  const { data: cases, isLoading: isLoadingCases } = useCollection(casesQuery);

  const totalClients = isLoadingClients ? '...' : clients?.length ?? 0;
  const totalCases = isLoadingCases ? '...' : cases?.length ?? 0;

  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        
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
            trend={isLoadingCases ? 'Loading...' : `You have ${totalCases} cases`}
          />
          <StatCard 
            title="Upcoming Hearings"
            value="0"
            icon={CalendarClock}
            trend="Feature coming soon"
          />
        </div>

        <div>
          <p className="text-center text-muted-foreground p-8">
            The recent cases table will be re-enabled here once the "My Cases" feature is complete.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
