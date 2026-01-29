import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { dashboardData } from '@/lib/mock-data';

export function UpcomingHearings() {
  const { upcomingHearings } = dashboardData;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Hearings</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        {upcomingHearings.map((hearing, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="text-center w-12 shrink-0">
              <p className="text-sm font-medium text-muted-foreground">{hearing.day}</p>
              <p className="text-2xl font-bold">{hearing.date}</p>
            </div>
            <div className="border-l pl-4">
              <p className="font-semibold">{hearing.title}</p>
              {hearing.clients.map((client, i) => (
                <p key={i} className="text-sm text-muted-foreground">Client: {client}</p>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
