"use client";

import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MotionDiv, filmNoirVariant } from '@/components/motion';

type StatCardProps = {
  title: string;
  value: string | number;
  icon: LucideIcon;
};

export function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <MotionDiv variants={filmNoirVariant} initial="hidden" animate="visible">
      <Card className="bg-card border-border shadow-lg shadow-white/5">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold font-code text-primary">
            {value}
          </div>
        </CardContent>
      </Card>
    </MotionDiv>
  );
}
