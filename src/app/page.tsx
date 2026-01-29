"use client";

import { AppShell } from '@/components/shared/app-shell';
import { Button } from '@/components/ui/button';
import { mockData } from '@/lib/mock-data';
import { StatCard } from '@/components/dashboard/stat-card';
import { BookUser, Clock, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const stats = mockData.stats;

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="text-4xl md:text-5xl font-headline text-primary">
            The Docket
          </h1>
          <p className="mt-2 text-lg text-muted-foreground font-code">
            A summary of your current legal predicaments.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Active Cases"
            value={stats.activeCases}
            icon={BookUser}
          />
          <StatCard
            title="Billable Hours"
            value={stats.billableHours}
            icon={Clock}
          />
          <StatCard
            title="Success Rate"
            value={`${stats.successRate}%`}
            icon={CheckCircle}
          />
        </div>

        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-headline text-primary">New Client?</h2>
          <Button
            variant="outline"
            size="lg"
            className="font-code text-lg border-primary hover:bg-primary hover:text-primary-foreground shadow-[0_0_0_1px_hsl(var(--primary)),_0_0_0_4px_hsl(var(--border))] transition-shadow"
          >
            Open New Case File
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
