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
import { Activity, MessageSquare, DollarSign, Loader2, Clock, TrendingUp, ShoppingCart, UserPlus, FileText, CheckCircle2, Download, ExternalLink, ShieldAlert, ArrowRight, BarChart3, Layers, Target, ShieldCheck, Progress } from 'lucide-react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import Link from 'next/link';
import type { User as FirebaseUser } from 'firebase/auth';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import type { JobApplication, Transaction } from '@/lib/types';
import { allTransactions } from '@/lib/data';
import { Area, AreaChart, CartesianGrid, XAxis, Bar, BarChart, ResponsiveContainer } from "recharts";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from '@/lib/utils';

const performanceData = [
  { month: "Jan", value: 4500 },
  { month: "Feb", value: 5200 },
  { month: "Mar", value: 4800 },
  { month: "Apr", value: 6100 },
  { month: "May", value: 5900 },
  { month: "Jun", value: 7500 },
];

const statusData = [
  { status: "Completed", count: 12 },
  { status: "In Progress", count: 8 },
  { status: "Initiated", count: 5 },
];

const chartConfig = {
  value: {
    label: "Procurement Value",
    color: "hsl(var(--chart-1))",
  },
  count: {
    label: "Order Count",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

function UserDashboard({ user, profile, isAdmin }: { user: FirebaseUser | null, profile: any, isAdmin: boolean }) {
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

  const isBuyer = profile?.role === 'Buyer';

  return (
    <div className="flex flex-col gap-10 pb-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase italic">{t.dashboard.welcome}, {user.displayName?.split(' ')[0] || 'User'}!</h1>
            <p className="text-muted-foreground text-sm sm:text-base font-medium">{t.dashboard.subtitle}</p>
        </div>
        <div className="flex gap-3">
            {isBuyer && (
                <Badge variant="outline" className="h-12 border-primary/30 bg-primary/5 text-primary font-black uppercase tracking-[0.2em] px-6 rounded-xl gap-2">
                    <ShieldCheck className="h-4 w-4" /> Authorized Buyer
                </Badge>
            )}
            {isAdmin && (
                <Button asChild variant="outline" className="h-12 border-primary/20 bg-primary/5 text-primary font-black uppercase tracking-widest text-[10px] px-6">
                    <Link href="/dashboard/admin/users">
                        <ShieldAlert className="mr-2 h-4 w-4" />
                        Admin Command Center
                    </Link>
                </Button>
            )}
        </div>
      </div>

       <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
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
                  <div className="text-3xl sm:text-4xl font-black">${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mt-1">Lifetime procurement</p>
              </CardContent>
          </Card>
       </div>

       {/* Buyer-Specific Intelligence Section */}
       {isBuyer && (
           <Card className="border-2 border-primary/20 bg-primary/5 shadow-2xl overflow-hidden rounded-[2rem]">
               <CardHeader className="bg-primary/10 px-8 py-6">
                   <div className="flex items-center gap-4">
                       <div className="bg-primary p-3 rounded-2xl shadow-lg">
                           <Target className="h-6 w-6 text-white" />
                       </div>
                       <div>
                           <CardTitle className="text-xl font-black uppercase italic tracking-tight">Buyer Intelligence Hub</CardTitle>
                           <CardDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60">Restricted access profile: Active Procurement Stream</CardDescription>
                       </div>
                   </div>
               </CardHeader>
               <CardContent className="p-8">
                   <div className="grid md:grid-cols-2 gap-8 items-center">
                       <div className="space-y-6">
                           <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Active Lifecycle Mapping</h3>
                           <div className="space-y-4">
                               {[
                                   { label: "Requirements Defined", status: "Completed", progress: 100 },
                                   { label: "Provider Matching", status: "In Progress", progress: 65 },
                                   { label: "Contract Anchoring", status: "Pending", progress: 0 }
                               ].map((step, idx) => (
                                   <div key={idx} className="space-y-2">
                                       <div className="flex justify-between text-[10px] font-black uppercase">
                                           <span>{step.label}</span>
                                           <span className={cn(step.progress === 100 ? "text-green-500" : "text-primary")}>{step.status}</span>
                                       </div>
                                       <Progress value={step.progress} className="h-1.5" />
                                   </div>
                               ))}
                           </div>
                       </div>
                       <div className="bg-white/50 backdrop-blur-sm p-6 rounded-3xl border border-primary/10 shadow-inner space-y-4">
                           <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Procurement Strategy</h3>
                           <p className="text-sm font-semibold leading-relaxed italic text-foreground/80">
                               "Your current procurement velocity is 12% higher than last quarter. We recommend initializing a technical discovery session for SD-WAN expansion based on your recent activity."
                           </p>
                           <Button asChild size="sm" className="w-full font-black uppercase tracking-widest text-[10px] h-10 rounded-xl shadow-lg">
                               <Link href="/match">Launch New Discovery Session <ArrowRight className="ml-2 h-3 w-3" /></Link>
                           </Button>
                       </div>
                   </div>
               </CardContent>
           </Card>
       )}

       {/* Performance Intelligence Section */}
       <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-8 border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-black uppercase tracking-widest flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Procurement Velocity
                  </CardTitle>
                  <CardDescription className="text-xs font-medium">Historical procurement value over the last 6 months.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
              <ChartContainer config={chartConfig} className="h-full w-full">
                <AreaChart
                  data={performanceData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700 }}
                    dy={10}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="hsl(var(--chart-1))" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className="lg:col-span-4 border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-black uppercase tracking-widest flex items-center gap-2">
                <Layers className="h-5 w-5 text-chart-2" />
                Pipeline Health
              </CardTitle>
              <CardDescription className="text-xs font-medium">Order distribution by active lifecycle status.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
              <ChartContainer config={chartConfig} className="h-full w-full">
                <BarChart data={statusData} layout="vertical" margin={{ left: -20 }}>
                  <XAxis type="number" hide />
                  <XAxis type="category" dataKey="status" hide />
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <Bar 
                    dataKey="count" 
                    fill="hsl(var(--chart-2))" 
                    radius={[0, 4, 4, 0]}
                    barSize={32}
                  />
                </BarChart>
              </ChartContainer>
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
                  <TableCell className="text-right px-8 font-mono font-black">${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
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

  return <UserDashboard user={user} profile={profile} isAdmin={isAdmin} />;
}
