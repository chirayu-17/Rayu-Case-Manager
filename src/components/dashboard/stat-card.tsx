"use client";

import { ShineBorder } from "@/components/ui/shine-border";
import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend: string;
};

export function StatCard({ title, value, icon: Icon, trend }: StatCardProps) {
  return (
    <ShineBorder
      className="w-full"
      color={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
      borderRadius={8}
      borderWidth={1}
    >
      <div className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="text-sm font-medium">{title}</div>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{trend}</p>
      </div>
    </ShineBorder>
  );
}
