'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/shared/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role === 'lawyer') {
      router.replace('/dashboard/lawyer');
    } else if (role === 'client') {
      router.replace('/dashboard/client');
    } else {
      // Default redirect if no role is found
      router.replace('/');
    }
  }, [router]);

  return (
    <AppShell>
        <Card className="bg-white">
            <CardHeader>
                <CardTitle>Redirecting...</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-gray-500">Please wait while we redirect you to your dashboard.</p>
            </CardContent>
        </Card>
    </AppShell>
  );
}
