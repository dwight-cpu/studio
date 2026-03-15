'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Activity, MessageSquare, DollarSign, Loader2, Clock, TrendingUp, ShoppingCart, UserPlus, FileText, CheckCircle2, Download, ExternalLink, ShieldAlert, ArrowRight } from 'lucide-react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import Link from 'next/link';
import type { User as FirebaseUser } from 'firebase/auth';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import type { JobApplication, Transaction } from '@/lib/types';
import { allTransactions } from '@/lib/data';

function UserDashboard({ user, isAdmin }: { user: FirebaseUser | null, isAdmin: boolean }) {
  const { language } = useLanguage();
  const t = translations[language];

  const userTransactions = useMemo(() => {
    if (!user) return [];
    return allTransactions
      .filter(t => t.buyer.id === user.uid || t.service.seller.id === user.uid)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [user]);
  
  const activeProjects = userTransactions.filter(t => t.status === 'In Progress').length;
  const totalSpent = userTransactions.reduce((acc, t) => acc + t.amount, 0);

  if (!user) return null;

  return (
    <div className="flex flex-col gap-8 pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase italic">{t.dashboard.welcome}, {user.displayName?.split(' ')[0] || 'User'}!</h1>
            <p className="text-muted-foreground text-sm sm:text-base font-medium">{t.dashboard.subtitle}</p>
        </div>
        {isAdmin && (
            <Button asChild variant="outline" className="h-12 border-primary/20 bg-primary/5 text-primary font-black uppercase tracking-widest text-[10px] px-6">
                <Link href="/dashboard/admin/users">
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Enter Admin Command Center
                </Link>
            </Button>
        )}
      </div>

       <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Card className="bg-card/50 border-white/5 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">Active Orders</CardTitle>
                  <Activity className="h-5 w-5 text-chart-1" />
              </CardHeader>
              <CardContent>
                  <div className="text-3xl sm:text-4xl font-black">{activeProjects}</div>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-1">Ongoing technology projects</p>
              </CardContent>
          </Card>
          <Card className="bg-card/50 border-white/5 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">Support Threads</CardTitle>
                  <MessageSquare className="h-5 w-5 text-chart-3" />
              </CardHeader>
              <CardContent>
                  <div className="text-3xl sm:text-4xl font-black">2</div>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-1">Active sync conversations</p>
              </CardContent>
          </Card>
           <Card className="bg-card/50 border-white/5 shadow-xl md:col-span-1 sm:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground">Total Value</CardTitle>
                  <DollarSign className="h-5 w-5 text-chart-2" />
              </CardHeader>
              <CardContent>
                  <div className="text-3xl sm:text-4xl font-black">${totalSpent.toLocaleString()}</div>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-1">Lifetime procurement</p>
              </CardContent>
          </Card>
       </div>

      <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
        <CardHeader className="p-8">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg sm:text-xl font-black uppercase tracking-widest flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Recent Sales & Orders
            </CardTitle>
            <Button asChild variant="ghost" className="h-8 px-3 font-bold uppercase tracking-widest text-[10px] text-primary">
                <Link href="/dashboard/orders">View All <ArrowRight className="ml-1.5 h-3 w-3" /></Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="px-0 sm:px-6">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-white/5 h-14">
                <TableHead className="px-8 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Service Identity</TableHead>
                <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Status</TableHead>
                <TableHead className="text-right px-8 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userTransactions.length > 0 ? userTransactions.slice(0, 5).map((t) => (
                <TableRow key={t.id} className="border-white/5 hover:bg-white/[0.02] h-20">
                  <TableCell className="px-8 font-black text-sm uppercase">{t.service.title}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[9px] font-black uppercase">{t.status}</Badge></TableCell>
                  <TableCell className="text-right px-8 font-mono font-black">${t.amount.toLocaleString()}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={3} className="h-40 text-center opacity-30 italic text-sm">No recent transaction activity.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  const { user, profile, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  if (!isClient || isUserLoading) {
    return (
        <div className="flex h-[80vh] w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }

  const isAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  return <UserDashboard user={user} isAdmin={isAdmin} />;
}
