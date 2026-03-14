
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
import { Activity, MessageSquare, DollarSign, Loader2, Clock, TrendingUp, ShoppingCart, UserPlus, FileText, CheckCircle2, Download, ExternalLink } from 'lucide-react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import Link from 'next/link';
import type { User as FirebaseUser } from 'firebase/auth';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import type { JobApplication, Transaction } from '@/lib/types';
import { allTransactions } from '@/lib/data';

function UserDashboard({ user }: { user: FirebaseUser | null }) {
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
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase italic">{t.dashboard.welcome}, {user.displayName?.split(' ')[0] || 'User'}!</h1>
        <p className="text-muted-foreground text-sm sm:text-base font-medium">{t.dashboard.subtitle}</p>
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
          <CardTitle className="text-lg sm:text-xl font-black uppercase tracking-widest flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Recent Lifecycle Activity
          </CardTitle>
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
              {userTransactions.slice(0, 5).map((t) => (
                <TableRow key={t.id} className="border-white/5 hover:bg-white/[0.02] h-20">
                  <TableCell className="px-8 font-black text-sm uppercase">{t.service.title}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[9px] font-black uppercase">{t.status}</Badge></TableCell>
                  <TableCell className="text-right px-8 font-mono font-black">${t.amount.toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function AdminDashboard({ user }: { user: FirebaseUser | null }) {
    const firestore = useFirestore();
    const appsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'jobApplications'), orderBy('createdAt', 'desc'), limit(5)) : null, [firestore]);
    const { data: applications, isLoading: isLoadingApps } = useCollection<JobApplication>(appsQuery);

    return (
        <div className="flex flex-col gap-8 pb-24">
            <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase italic">Admin Command Center</h1>
                <p className="text-muted-foreground text-base font-medium">Platform governance and recruitment oversight.</p>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                 <Card className="bg-card/50 border-white/5 shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Recruitment</CardTitle>
                        <UserPlus className="h-4 w-4 text-chart-3" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black">12</div>
                        <p className="text-[9px] text-muted-foreground font-bold uppercase">Pending Applications</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-white/5 shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Support</CardTitle>
                        <MessageSquare className="h-4 w-4 text-chart-1" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black">4</div>
                        <p className="text-[9px] text-muted-foreground font-bold uppercase">Unresolved Threads</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-white/5 shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Transactions</CardTitle>
                        <DollarSign className="h-4 w-4 text-chart-2" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black">$42k</div>
                        <p className="text-[9px] text-muted-foreground font-bold uppercase">Volume (24h)</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-white/5 shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Assets</CardTitle>
                        <FileText className="h-4 w-4 text-chart-4" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-black">156</div>
                        <p className="text-[9px] text-muted-foreground font-bold uppercase">Secure Specifications</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                    <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                    <CardHeader className="p-8">
                        <CardTitle className="text-xl font-black uppercase tracking-widest flex items-center gap-2">
                            <UserPlus className="h-5 w-5 text-primary" />
                            Recent Job Applications
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-white/5 bg-muted/10 h-12">
                                    <TableHead className="px-8 text-[9px] font-black uppercase tracking-widest">Candidate</TableHead>
                                    <TableHead className="text-[9px] font-black uppercase tracking-widest">Target Role</TableHead>
                                    <TableHead className="text-right px-8 text-[9px] font-black uppercase tracking-widest">Resume</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {applications?.map(app => (
                                    <TableRow key={app.id} className="border-white/5 h-16 group hover:bg-white/5">
                                        <TableCell className="px-8">
                                            <div className="font-bold text-sm">{app.name}</div>
                                            <div className="text-[10px] text-muted-foreground uppercase">{app.email}</div>
                                        </TableCell>
                                        <TableCell className="text-xs font-black uppercase text-primary/80">{app.jobTitle}</TableCell>
                                        <TableCell className="text-right px-8">
                                            <Button size="sm" variant="ghost" className="h-8 font-black text-[9px] uppercase tracking-widest" asChild>
                                                <Link href={app.resumeUrl || '#'} target="_blank">
                                                    {app.resumeSource === 'file' ? (
                                                        <><Download className="mr-1.5 h-3 w-3" /> Download</>
                                                    ) : (
                                                        <><ExternalLink className="mr-1.5 h-3 w-3" /> View Profile</>
                                                    )}
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {(!applications || applications.length === 0) && (
                                    <TableRow><TableCell colSpan={3} className="h-32 text-center opacity-30 italic text-xs">No new applications.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                    <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                    <CardHeader className="p-8">
                        <CardTitle className="text-xl font-black uppercase tracking-widest flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-primary" />
                            Global Support Queue
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 flex flex-col items-center justify-center h-64 text-center opacity-30">
                        <MessageSquare className="h-12 w-12 mb-4" />
                        <p className="text-xs font-black uppercase tracking-widest">All threads currently synced.</p>
                        <Button asChild size="sm" variant="outline" className="mt-4 font-black uppercase text-[10px] tracking-widest border-primary/20">
                            <Link href="/dashboard/messages">Enter Console</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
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

  if (profile?.role === 'Admin' || user?.email === 'dwight@volicron.com') {
    return <AdminDashboard user={user} />;
  }

  return <UserDashboard user={user} />;
}
