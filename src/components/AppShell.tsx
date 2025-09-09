'use client';

import { usePathname } from 'next/navigation';
import type { FC, ReactNode } from 'react';
import { Home, FilePlus, BrainCircuit, User, Bell } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/report', label: 'Report', icon: FilePlus },
  { href: '/match', label: 'Match', icon: BrainCircuit },
  { href: '/profile', label: 'Profile', icon: User },
];

const BottomNavItem: FC<{ href: string; label: string; icon: React.ElementType; isActive: boolean; }> = ({ href, label, icon: Icon, isActive }) => {
    return (
        <Link href={href} className={cn("flex flex-col items-center justify-center gap-1 w-full pt-2 pb-1 transition-colors duration-200", isActive ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary")}>
            <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-xs">{label}</span>
        </Link>
    );
};

export const AppShell: FC<{ children: ReactNode }> = ({ children }) => {
  const pathname = usePathname();

  if (pathname === '/login') {
    return (
      <main className="bg-background min-h-screen">
        {children}
      </main>
    );
  }

  return (
    <div className="bg-neutral-200 dark:bg-neutral-900 min-h-screen flex justify-center">
      <div className="w-full max-w-md bg-background dark:bg-card flex flex-col relative shadow-2xl">
        <header className="sticky top-0 z-10 bg-background/80 dark:bg-card/80 backdrop-blur-sm flex items-center justify-between p-4 border-b">
          <h1 className="text-xl font-bold font-headline text-primary">Guardian Angel</h1>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/notifications">
                <Bell className="h-6 w-6 text-muted-foreground" />
                <span className="sr-only">Notifications</span>
            </Link>
          </Button>
        </header>
        <main className="flex-grow overflow-y-auto p-4 pb-24 bg-background">
            {children}
        </main>
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-card border-t shadow-[0_-2px_10px_-5px_rgba(0,0,0,0.1)]">
            <div className="flex justify-around">
                {navItems.map(item => (
                    <BottomNavItem 
                        key={item.href}
                        href={item.href}
                        label={item.label}
                        icon={item.icon}
                        isActive={pathname === item.href}
                    />
                ))}
            </div>
        </nav>
      </div>
    </div>
  );
};
