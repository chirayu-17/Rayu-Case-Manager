import { Badge } from '@/components/ui/badge';
import { CaseStatus } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type StatusBadgeProps = {
  status: CaseStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const baseClasses = "font-code text-xs";

  switch (status) {
    case CaseStatus.InTrouble:
      return (
        <Badge
          className={cn(baseClasses, "bg-primary text-primary-foreground hover:bg-primary/90 border-none")}
        >
          {status}
        </Badge>
      );
    case CaseStatus.AllGood:
      return (
        <Badge variant="outline" className={cn(baseClasses, "border-primary text-primary")}>
          {status}
        </Badge>
      );
    case CaseStatus.SlippinJimmy:
      return (
        <Badge
          className={cn(baseClasses, "bg-stripes text-primary border-border")}
        >
          {status}
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}
