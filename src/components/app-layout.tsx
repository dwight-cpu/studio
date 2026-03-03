
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, Sparkles, LogOut, User, ShoppingCart, UserPlus, LogIn, Home, Bot, Mail, Users as UsersIcon, LayoutGrid, FileText, Shield, UserCog, FolderUp, Building, LifeBuoy, MessageSquare, LayoutTemplate, Video, DollarSign, Facebook, Linkedin, Twitter, Youtube, Award, ShieldCheck, Globe } from 'lucide-react';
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
import { cn } from '@/lib/utils';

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
  { href: '/investors', label: 'Investors', icon: LayoutGrid },
  { href: '/careers', label: 'Careers', icon: Briefcase },
  { href: '/contact', label: 'Contact Sales', icon: Mail },
  { href: '/advertise', label: 'Advertise', icon: DollarSign },
];

const resourcesNavItems = [
  { href: '/newsroom', label: 'Newsroom', icon: MessageSquare },
  { href: '/success-stories', label: 'Success Stories', icon: Award },
  { href: '/trust-center', label: 'Trust Center', icon: ShieldCheck },
];

const adminNavItems = [
    { href: '/dashboard/admin/orders', label: 'All Orders', icon: LayoutGrid },
    { href: '/dashboard/admin/users', label: 'User Management', icon: UserCog },
    { href: '/dashboard/admin/advertisements', label: 'Advertisements', icon: DollarSign },
    { href: '/dashboard/admin/homepage', label: 'Homepage', icon: LayoutTemplate },
    { href: '/dashboard/admin/company-logos', label: 'Company Logos', icon: Building },
    { href: '/dashboard/admin/public-files', label: 'Public Files', icon: FolderUp },
];

function Header() {
    const { user, profile, isUserLoading } = useUser();
    const { cartItems } = useCart();
    const auth = useAuth();
    const pathname = usePathname();

    const handleLogout = () => {
        if (auth) {
          auth.signOut();
        }
    }

    if (isUserLoading) {
        return (
            <header className="flex h-16 items-center gap-4 border-b bg-card px-4 lg:px-6 sticky top-0 z-30 lg:h-20">
                 <div className="flex items-center gap-4">
                    <SidebarTrigger className="lg:hidden" />
                    <div className="lg:hidden">
                        <CompanyLogo />
                    </div>
                 </div>
            </header>
        )
    }

  return (
    <header className="flex h-16 items-center gap-2 sm:gap-4 border-b bg-background/80 backdrop-blur-xl px-2 sm:px-4 lg:px-8 sticky top-0 z-30 lg:h-24">
      <div className="flex items-center gap-2 sm:gap-4">
        <SidebarTrigger className="lg:hidden" />
        <div className="lg:hidden">
            <CompanyLogo />
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-8 ml-4">
        {marketplaceNavItems.slice(1).map((item) => (
          <Link 
            key={item.href} 
            href={item.href} 
            className={cn(
              "text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-primary hover:translate-y-[-1px]",
              pathname === item.href ? "text-primary" : "text-foreground/80"
            )}
          >
            {item.label}
          </Link>
        ))}
        <div className="h-4 w-px bg-white/20 mx-2" />
        <Link 
            href="/about" 
            className={cn(
              "text-[11px] font-black uppercase tracking-[0.15em] transition-all hover:text-primary",
              pathname === "/about" ? "text-primary" : "text-foreground/80"
            )}
        >
            Our Story
        </Link>
      </nav>

      <div className="flex w-full items-center justify-end gap-1 sm:gap-4">
        <Button asChild variant="ghost" size="icon" className="lg:hidden h-10 w-10">
            <Link href="/">
                <Home className="h-5 w-5" />
                <span className="sr-only">Home</span>
            </Link>
        </Button>
        
        <Button asChild variant="ghost" className="relative h-10 px-2 sm:px-3 gap-1 sm:gap-2 border border-transparent hover:border-white/10 hover:bg-white/5">
            <Link href="/commerce/summary">
                <ShoppingCart className="h-5 w-5 text-primary" />
                {cartItems.length > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground shadow-lg shadow-primary/20">
                        {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                    </span>
                )}
                <span className="hidden md:inline text-[11px] font-black uppercase tracking-widest text-foreground/80">Portfolio</span>
            </Link>
        </Button>

        {user && !user.isAnonymous && (
            <div className="h-8 w-px bg-white/5 hidden lg:block mx-2" />
        )}

        {user && !user.isAnonymous ? (
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 sm:h-12 gap-2 sm:gap-3 px-1 sm:pl-2 sm:pr-4 rounded-xl border border-white/5 hover:bg-white/5">
                    <Avatar className="h-7 w-7 sm:h-8 sm:h-8 border-2 border-primary shadow-lg">
                        <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                        <AvatarFallback className="font-black text-[10px]">{getInitials(user.displayName || user.email || '')}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start text-left hidden md:flex">
                        <span className="text-[11px] font-black uppercase tracking-widest line-clamp-1">{user.displayName?.split(' ')[0]}</span>
                        <span className="text-[9px] font-bold text-muted-foreground/80 uppercase tracking-[0.1em]">{profile?.role || 'User'}</span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-2" align="end" forceMount>
                <DropdownMenuLabel className="font-normal px-4 py-4">
                    <div className="flex flex-col space-y-2">
                        <p className="text-sm font-black uppercase tracking-tight leading-none">{user.displayName}</p>
                        <p className="text-[10px] font-bold leading-none text-muted-foreground truncate opacity-60 italic">
                            {user.email}
                        </p>
                        {profile && <RoleBadge role={profile.role} className="mt-2 w-fit" />}
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="h-11 rounded-lg">
                  <Link href="/profile">
                    <User className="mr-3 h-4 w-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">My Identity</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="h-11 rounded-lg">
                  <Link href="/dashboard">
                    <LayoutDashboard className="mr-3 h-4 w-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider">Command Center</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="h-11 rounded-lg text-destructive focus:text-destructive">
                    <LogOut className="mr-3 h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Initialize Logout</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        ) : (
            <div className="flex items-center gap-1 sm:gap-2">
                <Button asChild variant="ghost" className="h-9 sm:h-10 px-2 sm:px-4 text-[10px] sm:text-[11px] font-black uppercase tracking-widest">
                    <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="h-9 sm:h-10 px-3 sm:px-6 text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                    <Link href="/register">Join</Link>
                </Button>
            </div>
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
                    <SidebarMenu className="px-3">
                        <p className="px-4 text-[9px] text-sidebar-foreground/40 font-black tracking-[0.3em] uppercase mb-4 mt-2 group-data-[collapsible=icon]:hidden">Marketplace</p>
                        {marketplaceNavItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={item.href === '/' ? pathname === item.href : pathname.startsWith(item.href)}
                                    tooltip={item.label}
                                    onClick={handleLinkClick}
                                    className="h-11 rounded-xl"
                                >
                                    <Link href={item.href}>
                                        <item.icon className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                        <div className="px-2 my-6">
                            <div className="h-px w-full bg-sidebar-border/50" />
                        </div>
                        {user && !user.isAnonymous && (
                            <>
                                <p className="px-4 text-[9px] text-sidebar-foreground/40 font-black tracking-[0.3em] uppercase mb-4 group-data-[collapsible=icon]:hidden">My Account</p>
                                {dashboardNavItems.map((item) => (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={pathname.startsWith(item.href)}
                                            tooltip={item.label}
                                            onClick={handleLinkClick}
                                            className="h-11 rounded-xl"
                                        >
                                            <Link href={item.href}>
                                                <item.icon className="h-4 w-4" />
                                                <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </>
                        )}
                        <p className="px-4 mt-8 text-[9px] text-sidebar-foreground/40 font-black tracking-[0.3em] uppercase mb-4 group-data-[collapsible=icon]:hidden">Corporate</p>
                        {companyNavItems.map((item) => (
                             <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={pathname.startsWith(item.href)}
                                    tooltip={item.label}
                                    onClick={handleLinkClick}
                                    className="h-11 rounded-xl"
                                >
                                    <Link href={item.href}>
                                        <item.icon className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                        <p className="px-4 mt-8 text-[9px] text-sidebar-foreground/40 font-black tracking-[0.3em] uppercase mb-4 group-data-[collapsible=icon]:hidden">Resources</p>
                        {resourcesNavItems.map((item) => (
                             <SidebarMenuItem key={item.href}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={pathname.startsWith(item.href)}
                                    tooltip={item.label}
                                    onClick={handleLinkClick}
                                    className="h-11 rounded-xl"
                                >
                                    <Link href={item.href}>
                                        <item.icon className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                        {isUserAdmin && (
                            <>
                                <p className="px-4 mt-8 text-[9px] text-sidebar-foreground/40 font-black tracking-[0.3em] uppercase mb-4 group-data-[collapsible=icon]:hidden">Administration</p>
                                {adminNavItems.map((item) => (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={pathname.startsWith(item.href)}
                                            tooltip={item.label}
                                            onClick={handleLinkClick}
                                            className="h-11 rounded-xl"
                                        >
                                            <Link href={item.href}>
                                                <item.icon className="h-4 w-4" />
                                                <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </>
                        )}
                    </SidebarMenu>
                </ScrollArea>
            </SidebarContent>
            <SidebarFooter className="p-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton 
                            onClick={() => { setOpen(true); handleLinkClick(); }} 
                            tooltip="AI Assistant"
                            className="h-14 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary rounded-2xl mb-2"
                        >
                            <Bot className="h-6 w-6" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Consult Assistant</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    {user && !user.isAnonymous ? (
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={handleLogout} className="h-11 rounded-xl text-muted-foreground/60">
                                <LogOut className="h-4 w-4" />
                                <span className="text-xs font-bold uppercase tracking-wider">Log Out</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ) : (
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild onClick={handleLinkClick} tooltip="Login" className="h-11 justify-center bg-muted/30 rounded-xl">
                                    <Link href="/login">
                                        <LogIn className="h-4 w-4" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Login</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild onClick={handleLinkClick} tooltip="Register" className="h-11 justify-center bg-primary rounded-xl text-primary-foreground">
                                    <Link href="/register">
                                        <UserPlus className="h-4 w-4" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Join</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </div>
                    )}
                </SidebarMenu>
            </SidebarFooter>
        </>
    );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar variant="sidebar" collapsible="icon">
        <AppSidebarContent />
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="p-4 lg:p-8 xl:p-12 flex-grow">
            {children}
            </main>
            <footer className="p-12 lg:p-24 border-t bg-card/30">
              <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    <div className="lg:col-span-2 space-y-8">
                        <CompanyLogo />
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm font-medium">
                            Letnix is the world&apos;s most intelligent procurement engine for IT hardware, connectivity, and secure cloud infrastructure.
                        </p>
                        <div className="flex gap-4">
                            <Button asChild variant="outline" size="icon" className="rounded-full h-10 w-10 border-white/5 bg-white/5 hover:bg-primary transition-colors">
                                <Link href="#"><Linkedin className="h-4 w-4" /></Link>
                            </Button>
                            <Button asChild variant="outline" size="icon" className="rounded-full h-10 w-10 border-white/5 bg-white/5 hover:bg-primary transition-colors">
                                <Link href="#"><Twitter className="h-4 w-4" /></Link>
                            </Button>
                            <Button asChild variant="outline" size="icon" className="rounded-full h-10 w-10 border-white/5 bg-white/5 hover:bg-primary transition-colors">
                                <Link href="#"><Facebook className="h-4 w-4" /></Link>
                            </Button>
                            <Button asChild variant="outline" size="icon" className="rounded-full h-10 w-10 border-white/5 bg-white/5 hover:bg-primary transition-colors">
                                <Link href="#"><Youtube className="h-4 w-4" /></Link>
                            </Button>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Marketplace</h4>
                        <ul className="space-y-3">
                            {marketplaceNavItems.map(item => (
                                <li key={item.href}><Link href={item.href} className="text-xs text-muted-foreground hover:text-primary transition-colors font-semibold uppercase tracking-wider">{item.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Company</h4>
                        <ul className="space-y-3">
                            {companyNavItems.map(item => (
                                <li key={item.href}><Link href={item.href} className="text-xs text-muted-foreground hover:text-primary transition-colors font-semibold uppercase tracking-wider">{item.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Resources</h4>
                        <ul className="space-y-3">
                            {resourcesNavItems.map(item => (
                                <li key={item.href}><Link href={item.href} className="text-xs text-muted-foreground hover:text-primary transition-colors font-semibold uppercase tracking-wider">{item.label}</Link></li>
                            ))}
                            <li><Link href="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors font-semibold uppercase tracking-wider">Terms</Link></li>
                            <li><Link href="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors font-semibold uppercase tracking-wider">Privacy</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center pt-12 border-t border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">
                    <p>&copy; {new Date().getFullYear()} Letnix Marketplace Global. All rights reserved.</p>
                    <div className="flex gap-8 mt-6 sm:mt-0">
                        <span className="flex items-center gap-2"><Shield className="h-3 w-3" /> Identity Sync: Active</span>
                        <span className="flex items-center gap-2"><Globe className="h-3 w-3" /> Region: US-EAST-1</span>
                    </div>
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
