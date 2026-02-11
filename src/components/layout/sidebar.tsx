'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Home,
  FolderKanban,
  Calendar,
  FileText,
  Users,
  Settings,
} from 'lucide-react';
import type { NavLink } from '@/lib/mock-data';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';


const navLinks: NavLink[] = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/cases', label: 'My Cases', icon: FolderKanban },
  { href: '/clients', label: 'Client Management', icon: Users },
  { href: '/calendar', label: 'Calendar', icon: Calendar },
  { href: '/documents', label: 'Documents', icon: FileText },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  
  const lightLogo = PlaceHolderImages.find((img) => img.id === 'app-logo-light');
  const darkLogo = PlaceHolderImages.find((img) => img.id === 'app-logo-dark');

  return (
    <aside className="hidden md:flex fixed left-0 top-0 z-50 h-full w-64 flex-col border-r bg-background">
      <div className="p-6 h-[104px] flex items-center justify-center">
        <Link href="/dashboard" className="block">
           {lightLogo && (
            <Image
              className="dark:hidden"
              src={lightLogo.imageUrl}
              alt="RayuSH Case Manager Logo"
              width={160}
              height={56}
              data-ai-hint={lightLogo.imageHint}
              priority
            />
          )}
          {darkLogo && (
            <Image
              className="hidden dark:block"
              src={darkLogo.imageUrl}
              alt="RayuSH Case Manager Logo"
              width={160}
              height={56}
              data-ai-hint={darkLogo.imageHint}
              priority
            />
          )}
          {!lightLogo && !darkLogo && (
            <>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-primary font-headline">RayuSH</h1>
              </div>
              <p className="text-sm text-muted-foreground">
                Case Management System
              </p>
            </>
          )}
        </Link>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                  )}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: isActive ? 0 : -5 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  >
                    <link.icon className="h-5 w-5" />
                  </motion.div>
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
