import type { ReactNode } from 'react';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex flex-col sm:pl-64">
        <Header />
        <main className="relative flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
