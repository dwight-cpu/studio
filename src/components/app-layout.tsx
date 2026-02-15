
"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Sparkles, LogOut, User, ShoppingCart, UserPlus, LogIn, Home, Bot, Mail, Users as UsersIcon, LayoutGrid, FileText, Shield, UserCog, FolderUp, Building, LifeBuoy, MessageSquare, LayoutTemplate, Video, DollarSign } from 'lucide-react';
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
  useSidebar,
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
import CompanyLogo from './company-logo';
import { useAuth, useUser } from '@/firebase';
import { useAssistant } from './assistant/assistant-context';
import { AssistantChatWindow, FloatingWidgetButton } from './assistant/assistant';
import { useCart } from '@/context/cart-context';
import { ScrollArea } from './ui/scroll-area';
import { RoleBadge } from './admin/role-badge';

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

const marketplaceNavItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/match', label: 'Find Providers', icon: Sparkles },
  { href: '/commerce', label: 'Marketplace', icon: ShoppingCart },
  { href: '/demos', label: 'Product Demos', icon: Video },
];

const dashboardNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/orders', label: 'My Orders', icon: ShoppingCart },
  { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  { href: '/dashboard/documents', label: 'Documents', icon: FileText },
];

const companyNavItems = [
  { href: '/about', label: 'About Us', icon: UsersIcon },
  { href: '/contact', label: 'Contact Sales', icon: Mail },
  { href: '/advertise', label: 'Advertise', icon: DollarSign },
];

const adminNavItems = [
    { href: '/dashboard/admin/orders', label: 'All Orders', icon: LayoutGrid },
    { href: '/dashboard/admin/users', label: 'User Management', icon: UserCog },
    { href: '/dashboard/admin/advertisements', label: 'Advertisements', icon: DollarSign },
    { href: '/dashboard/admin/homepage', label: 'Homepage', icon: LayoutTemplate },
    { href: '/dashboard/admin/company-logos', label: 'Company Logos', icon: Building },
];

function Header() {
    const { user, profile, isUserLoading } = useUser();
    const { cartItems } = useCart();
    const auth = useAuth();

    const handleLogout = () => {
        if (auth) {
          auth.signOut();
        }
    }

    if (isUserLoading) {
        return (
            <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30 md:h-20">
                 <div className="flex items-center gap-4">
                    <SidebarTrigger className="md:hidden" />
                    <div className="md:hidden">
                        <CompanyLogo />
                    </div>
                 </div>
            </header>
        )
    }

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 sticky top-0 z-30 md:h-20">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div className="md:hidden">
            <CompanyLogo />
        </div>
      </div>
      <div className="flex w-full items-center justify-end gap-1">
        <Button asChild variant="ghost" size="icon" className="md:hidden h-8 w-8">
            <Link href="/">
                <Home className="h-5 w-5" />
                <span className="sr-only">Home</span>
            </Link>
        </Button>
        <Button asChild variant="ghost" size="icon" className="relative h-8 w-8">
            <Link href="/commerce/summary">
                <ShoppingCart className="h-5 w-5" />
                {cartItems.length > 0 && (
                    <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                        {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                    </span>
                )}
                <span className="sr-only">View Cart</span>
            </Link>
        </Button>
        {user && !user.isAnonymous ? (
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border-2 border-primary">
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
                    {profile && <RoleBadge role={profile.role} className="mt-2 w-fit" />}
                </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        ) : (
            <>
                <Button asChild variant="ghost" size="icon" className="md:hidden h-8 w-8">
                    <Link href="/login">
                        <LogIn className="h-5 w-5" />
                        <span className="sr-only">Login</span>
                    </Link>
                </Button>
                <div className="hidden md:flex items-center gap-2">
                    <Button asChild>
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild variant="secondary">
                        <Link href="/register">Register</Link>
                    </Button>
                </div>
            </>
        )}
      </div>
    </header>
  );
}

function AppSidebarContent() {
    const pathname = usePathname();
    const { user, profile } = useUser();
    const auth = useAuth();
    const { setOpen } = useAssistant();
    const { isMobile, setOpenMobile } = useSidebar();

    const handleLinkClick = () => {
        if (isMobile) {
            setOpenMobile(false);
        }
    };

    const handleLogout = () => {
        if (auth) {
            auth.signOut();
        }
        handleLinkClick();
    };
    
    const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

    return (
        <>
            <SidebarHeader>
                 <div className="p-4 flex justify-center">
                    <CompanyLogo subtitleClassName="text-muted-foreground" />
                </div>
            </SidebarHeader>
            <SidebarContent>
                <ScrollArea>
                    <SidebarMenu>
                        <p className="px-4 text-xs text-sidebar-foreground/50 font-semibold tracking-wider uppercase mb-2 group-data-[collapsible=icon]:hidden">Marketplace</p>
                        {marketplaceNavItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={item.href === '/' ? pathname === item.href : pathname.startsWith(item.href)}
                                    tooltip={item.label}
                                    onClick={handleLinkClick}
                                >
                                    <Link href={item.href}>
                                        <item.icon />
                                        <span>{item.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                        <div className="px-2 my-2">
                            <div className="h-px w-full bg-sidebar-border" />
                        </div>
                        {user && !user.isAnonymous && (
                            <>
                                <p className="px-4 text-xs text-sidebar-foreground/50 font-semibold tracking-wider uppercase mb-2 group-data-[collapsible=icon]:hidden">My Account</p>
                                {dashboardNavItems.map((item) => (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={pathname.startsWith(item.href)}
                                            tooltip={item.label}
                                            onClick={handleLinkClick}
                                        >
                                            <Link href={item.href}>
                                                <item.icon />
                                                <span>{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </>
                        )}
                        {isUserAdmin && (
                            <>
                                <p className="px-4 mt-4 text-xs text-sidebar-foreground/50 font-semibold tracking-wider uppercase mb-2 group-data-[collapsible=icon]:hidden">Admin</p>
                                {adminNavItems.map((item) => (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={pathname.startsWith(item.href)}
                                            tooltip={item.label}
                                            onClick={handleLinkClick}
                                        >
                                            <Link href={item.href}>
                                                <item.icon />
                                                <span>{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </>
                        )}
                        <div className="px-2 my-2">
                            <div className="h-px w-full bg-sidebar-border" />
                        </div>
                        <p className="px-4 text-xs text-sidebar-foreground/50 font-semibold tracking-wider uppercase mb-2 group-data-[collapsible=icon]:hidden">Company</p>
                        {companyNavItems.map((item) => (
                             <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={pathname.startsWith(item.href)}
                                    tooltip={item.label}
                                    onClick={handleLinkClick}
                                >
                                    <Link href={item.href}>
                                        <item.icon />
                                        <span>{item.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                         <SidebarMenuItem>
                            <SidebarMenuButton asChild tooltip="Become a Partner" onClick={handleLinkClick}>
                                <Link href="/listings/create">
                                    <UserPlus />
                                    <span>Become a Partner</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </ScrollArea>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton onClick={() => { setOpen(true); handleLinkClick(); }} tooltip="AI Assistant">
                            <Bot />
                            <span>AI Assistant</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    {user && !user.isAnonymous ? (
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={handleLogout}>
                                <LogOut />
                                <span>Log Out</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ) : (
                        <>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild onClick={handleLinkClick} tooltip="Login">
                                    <Link href="/login">
                                        <LogIn />
                                        <span>Login</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild onClick={handleLinkClick} tooltip="Register">
                                    <Link href="/register">
                                        <UserPlus />
                                        <span>Register</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </>
                    )}
                </SidebarMenu>
            </SidebarFooter>
        </>
    );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <AppSidebarContent />
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="p-4 md:p-6 lg:p-8 flex-grow">
            {children}
            </main>
            <footer className="p-4 md:p-6 border-t bg-background">
              <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Letnix Marketplace. All rights reserved.</p>
                <div className="flex gap-4 mt-2 sm:mt-0">
                  <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
                  <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
                </div>
              </div>
            </footer>
        </div>
      </SidebarInset>
      <FloatingWidgetButton />
      <AssistantChatWindow />
    </SidebarProvider>
  );
}
