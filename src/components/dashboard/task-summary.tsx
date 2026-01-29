import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { dashboardData } from '@/lib/mock-data';


export function TaskSummary() {
  const { taskSummary } = dashboardData;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {taskSummary.map((task, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>{task.title}</span>
              <span className="text-muted-foreground">{task.progress}/{task.total}</span>
            </div>
            <Progress value={(task.progress / task.total) * 100} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
