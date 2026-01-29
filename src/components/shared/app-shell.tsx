import type { ReactNode } from 'react';
import { MainNav } from '@/components/navigation/main-nav';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-background min-h-screen">
      <MainNav />
      <main className="transition-all duration-300 md:pl-56 pb-20 md:pb-0">
        <div className="p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
