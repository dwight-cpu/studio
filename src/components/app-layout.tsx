
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Sparkles, MessageSquare, ListPlus, LogOut, User, ShoppingCart, UserPlus, LogIn } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import Logo from './logo';
import { useAuth, useUser } from '@/firebase';

const getInitials = (name: string) => {
    if (!name) return 'V';
    const parts = name.split(' ');
    if (parts.length > 1 && parts.every(p => p.length > 0)) {
        return parts.map(n => n[0]).join('');
    }
    if (name.length > 0) {
      return name.substring(0, 1).toUpperCase();
    }
    return 'V';
};

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, auth: false }, // Made public
  { href: '/services', label: 'Browse Technology Services', icon: Briefcase, auth: false },
  { href: '/match', label: 'AI Technology Providers', icon: Sparkles, auth: false },
  { href: '/commerce', label: 'Commerce Space', icon: ShoppingCart, auth: true },
  { href: '/listings/create', label: 'Create Listing', icon: ListPlus, auth: true },
  { href: '/messages', label: 'AI Chat', icon: MessageSquare, auth: true },
];

const publicNavItems = [
    { href: '/register', label: 'Register', icon: UserPlus, auth: false },
    { href: '/login', label: 'Login', icon: LogIn, auth: false },
];

function Header() {
    const { user, isUserLoading } = useUser();
    const auth = useAuth();

    const handleLogout = () => {
        auth.signOut();
    }

    if (isUserLoading) {
        return (
            <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30 md:h-20">
                 <div className="flex items-center gap-4">
                    <SidebarTrigger className="md:hidden" />
                    <div className="md:hidden">
                        <Logo />
                    </div>
                 </div>
            </header>
        )
    }

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30 md:h-20">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div className="md:hidden">
            <Logo />
        </div>
      </div>
      <div className="flex w-full items-center justify-end gap-4">
        {user ? (
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                    <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                    <AvatarFallback>{getInitials(user.displayName || user.email || '')}</AvatarFallback>
                </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                    </p>
                </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        ) : (
            <Link href="/login">
                <Button>Login</Button>
            </Link>
        )}
      </div>
    </header>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    auth.signOut();
  }

  const allNavItems = user ? navItems : [...navItems.filter(item => !item.auth), ...publicNavItems];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="p-2 hidden md:flex justify-center">
            <Logo />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {allNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/')}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        {user && (
            <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout}>
                    <LogOut />
                    <span>Log Out</span>
                </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            </SidebarFooter>
        )}
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 md:p-6 lg:p-8 flex-1">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
