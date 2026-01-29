"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type StatCardProps = {
  title: string;
  value: string | number;
};

export function StatCard({ title, value }: StatCardProps) {
    if (title.trim() === '') {
        return null;
      }
  return (
    <Card className="bg-white shadow-sm">
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <p className="text-4xl font-bold text-gray-800">{value}</p>
        <Button variant="outline" size="sm" className="mt-4 text-gray-600 border-gray-300 hover:bg-gray-100 text-xs">
          VIEW DETAILS
        </Button>
      </CardContent>
    </Card>
  );
}
