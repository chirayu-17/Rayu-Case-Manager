import {
  ActiveCasesChart,
} from '@/components/dashboard/active-cases-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { TaskSummary } from '@/components/dashboard/task-summary';
import {
  UpcomingHearings,
} from '@/components/dashboard/upcoming-hearings';
import { AppShell } from '@/components/shared/app-shell';
import { Component as EtheralShadow } from "@/components/ui/etheral-shadow";

export default function DashboardPage() {
  return (
    <AppShell>
        <div className="absolute inset-0 -m-6 -z-10 overflow-hidden">
            <EtheralShadow
              color="rgba(128, 128, 128, 0.1)"
              animation={{ scale: 40, speed: 40 }}
              noise={{ opacity: 0.1, scale: 1.0 }}
              sizing="fill"
            />
        </div>
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ActiveCasesChart />
            <UpcomingHearings />
            <TaskSummary />
            <RecentActivity />
        </div>
    </AppShell>
  );
}
