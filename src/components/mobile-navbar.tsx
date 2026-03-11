'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingCart, Sparkles, LayoutDashboard, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';

/**
 * Native-style Bottom Navigation Bar for Mobile.
 * Only visible on small screens to provide a native app experience.
 */
export function MobileNavbar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const t = translations[language];

  const navItems = [
    { href: '/', label: t.nav.home, icon: Home },
    { href: '/commerce', label: t.nav.marketplace, icon: ShoppingCart },
    { href: '/match', label: t.nav.match, icon: Sparkles },
    { href: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-t border-border px-6 pb-[env(safe-area-inset-bottom)] pt-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = item.href === '/' ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-300 active:scale-90",
                isActive ? "text-primary" : "text-muted-foreground/60"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-xl transition-colors",
                isActive ? "bg-primary/10" : "bg-transparent"
              )}>
                <item.icon className={cn("h-5 w-5", isActive && "fill-primary/10")} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}