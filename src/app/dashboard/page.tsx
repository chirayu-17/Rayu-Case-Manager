'use client';

import { AppShell } from '@/components/shared/app-shell';
import { StatCard } from '@/components/dashboard/stat-card';
import { RecentCasesTable } from '@/components/dashboard/recent-cases-table';
import { dashboardStats } from '@/lib/mock-data';
import { Briefcase, CalendarClock, ListTodo } from 'lucide-react';

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatCard 
            title="Total Active Cases"
            value={dashboardStats.totalActiveCases.value}
            icon={Briefcase}
            trend={dashboardStats.totalActiveCases.trend}
          />
          <StatCard 
            title="Upcoming Hearings"
            value={dashboardStats.upcomingHearings.value}
            icon={CalendarClock}
            trend={dashboardStats.upcomingHearings.trend}
          />
          <StatCard 
            title="Pending Tasks"
            value={dashboardStats.pendingTasks.value}
            icon={ListTodo}
            trend={dashboardStats.pendingTasks.trend}
          />
        </div>

        <div>
          <RecentCasesTable />
        </div>
      </div>
    </AppShell>
  );
}
