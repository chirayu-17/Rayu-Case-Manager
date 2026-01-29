"use client";

import { AppShell } from '@/components/shared/app-shell';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { StatCard } from '@/components/dashboard/stat-card';
import { dashboardStats } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <AppShell>
      <Breadcrumb />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
          />
        ))}
      </div>
    </AppShell>
  );
}
