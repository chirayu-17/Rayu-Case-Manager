import {
  ActiveCasesChart,
} from '@/components/dashboard/active-cases-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { TaskSummary } from '@/components/dashboard/task-summary';
import {
  UpcomingHearings,
} from '@/components/dashboard/upcoming-hearings';
import { AppShell } from '@/components/shared/app-shell';

export default function DashboardPage() {
  return (
    <AppShell>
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
