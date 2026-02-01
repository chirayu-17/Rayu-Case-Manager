import { Badge } from '@/components/ui/badge';
import { CaseStatus } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type StatusBadgeProps = {
  status: CaseStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const baseClasses = "capitalize";

  switch (status) {
    case CaseStatus.Open:
      return (
        <Badge
          className={cn(baseClasses, "bg-green-100 text-green-800 border-green-200 hover:bg-green-100/80")}
        >
          {status}
        </Badge>
      );
    case CaseStatus.Closed:
        return (
            <Badge variant="secondary" className={cn(baseClasses)}>
                {status}
            </Badge>
        );
    case CaseStatus.HearingScheduled:
        return (
            <Badge
                className={cn(baseClasses, "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100/80")}
            >
                {status}
            </Badge>
        );
    case CaseStatus.Urgent:
        return (
            <Badge variant="destructive" className={cn(baseClasses)}>
                {status}
            </Badge>
        );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}