'use client';
import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { currentUser, allTransactions, users } from '@/lib/data';
import type { Transaction, User } from '@/lib/types';
import { ShoppingCart, Activity, Users as UsersIcon, Sparkles, DollarSign, Loader2, Clock, Eye, MessageSquare, TrendingUp } from 'lucide-react';
import { useUser } from '@/firebase';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { format } from 'date-fns';
import Link from 'next/link';
import type { User as FirebaseUser } from 'firebase/auth';
import { cn } from '@/lib/utils';

// --- Util Functions ---

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  'In Progress': 'secondary',
  'Completed': 'default',
  'Cancelled': 'destructive',
  'Initiated': 'secondary'
};

const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('');
};

function PartnerAvatar({ partner }: { partner: User }) {
    const url = useStorageUrl(partner.avatarPath);
    return (
        <Avatar className="h-8 w-8 border">
             {url ? (
                <AvatarImage src={url} alt={partner.name} />
             ) : (
                <AvatarFallback>{getInitials(partner.name)}</AvatarFallback>
             )}
        </Avatar>
    )
}

// --- User Dashboard ---
function UserDashboard({ user }: { user: FirebaseUser | null }) {

  if (!user) {
    return (
      <div className="flex flex-col gap-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p>Please log in to view your dashboard.</p>
      </div>
    )
  }

  const userTransactions = allTransactions
    .filter(t => t.buyer.id === currentUser.id || t.service.seller.id === currentUser.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const activeProjects = userTransactions.filter(t => t.status === 'In Progress').length;
  const totalSpent = userTransactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight uppercase italic">Welcome back, {user.displayName?.split(' ')[0] || 'User'}!</h1>
        <p className="text-muted-foreground">Manage your active service requests and communications.</p>
      </div>

       <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-card/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active Orders</CardTitle>
                  <Activity className="h-4 w-4 text-chart-1" />
              </CardHeader>
              <CardContent>
                  <div className="text-3xl font-black">{activeProjects}</div>
                  <p className="text-xs text-muted-foreground">Ongoing technology projects</p>
              </CardContent>
          </Card>
          <Card className="bg-card/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Unread Messages</CardTitle>
                  <MessageSquare className="h-4 w-4 text-chart-3" />
              </CardHeader>
              <CardContent>
                  <div className="text-3xl font-black">3</div>
                  <p className="text-xs text-muted-foreground">Awaiting your response</p>
              </CardContent>
          </Card>
           <Card className="bg-card/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Marketplace Spend</CardTitle>
                  <DollarSign className="h-4 w-4 text-chart-2" />
              </CardHeader>
              <CardContent>
                  <div className="text-3xl font-black">${totalSpent.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Lifetime procurement value</p>
              </CardContent>
          </Card>
       </div>

      <Card className="border-none shadow-xl bg-card/30">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
           <CardDescription>
            The latest updates on your service procurement lifecycle.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-[10px] font-black uppercase tracking-widest">Service</TableHead>
                <TableHead className="text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                <TableHead className="hidden md:table-cell text-[10px] font-black uppercase tracking-widest">Partner</TableHead>
                <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userTransactions.length > 0 ? userTransactions.slice(0, 5).map((transaction: Transaction) => {
                const partner = transaction.buyer.id === currentUser.id ? transaction.service.seller : transaction.buyer;
                return (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-bold text-sm">{transaction.service.title}</div>
                      <div className="text-xs text-muted-foreground md:hidden">{partner.name}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[transaction.status] || 'default'} className="text-[10px] uppercase font-black px-2 py-0">
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <PartnerAvatar partner={partner} />
                        <span className="text-sm font-medium">{partner.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono font-bold">${transaction.amount.toLocaleString()}</TableCell>
                  </TableRow>
                );
              }) : (
                 <TableRow>
                    <TableCell colSpan={4} className="h-32 text-center text-muted-foreground">
                      No transactions found. Explore the marketplace to get started.
                    </TableCell>
                  </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// --- Admin Dashboard ---
function AdminDashboard({ user }: { user: FirebaseUser | null }) {
    
    const { 
        revenueChartData, 
        totalRevenue, 
        categoryChartData, 
        servicesSold, 
        activeProjects,
        recentSalesData,
        janYoYGrowth,
        febYoYGrowth,
    } = useMemo(() => {
        const revenueData = [];
        let currentRevenue = 10000;
        let currentDate = new Date('2025-01-01T08:00:00Z');

        for (let i = 0; i < 14; i++) {
            revenueData.push({
                month: format(currentDate, 'MMM yy').replace(' ', "'"),
                revenue: currentRevenue
            });
            currentDate.setMonth(currentDate.getMonth() + 1);
            currentRevenue += 15000;
        }

        const calculatedTotalRevenue = revenueData.reduce((acc, item) => acc + item.revenue, 0);
        
        const jan25Revenue = revenueData[0].revenue;
        const jan26Revenue = revenueData[12].revenue;
        const calculatedJanYoY = ((jan26Revenue - jan25Revenue) / jan25Revenue) * 100;

        const feb25Revenue = revenueData[1].revenue;
        const feb26Revenue = revenueData[13].revenue;
        const calculatedFebYoY = ((feb26Revenue - feb25Revenue) / feb25Revenue) * 100;

        const categories = [
            'SD-WAN', 
            'Data Center Services', 
            'Cloud Security Services (SSE)', 
            'VoIP Solutions', 
            'Managed Detection and Response (MDR)',
            'Internet Access'
        ];
        const proportions = [0.25, 0.20, 0.18, 0.15, 0.12, 0.10];
        
        const categoryData = categories.map((category, index) => ({
            category,
            revenue: calculatedTotalRevenue * proportions[index]
        })).sort((a, b) => b.revenue - a.revenue);

        const calculatedServicesSold = Math.floor(calculatedTotalRevenue / 7500);
        const calculatedActiveProjects = Math.floor(calculatedServicesSold * 0.4);

        const generatedRecentSales = [];
        const today = new Date();
        for (let i = 9; i >= 0; i--) {
            const fluctuation = (Math.random() - 0.5) * 0.3; 
            const avgDailySales = 10000;
            const daySales = Math.round(avgDailySales * (1 + fluctuation));
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            generatedRecentSales.push({
                day: format(date, 'MMM d'),
                sales: daySales
            });
        }

        return {
            revenueChartData: revenueData,
            totalRevenue: calculatedTotalRevenue,
            categoryChartData: categoryData,
            servicesSold: calculatedServicesSold,
            activeProjects: calculatedActiveProjects,
            recentSalesData: generatedRecentSales,
            janYoYGrowth: calculatedJanYoY,
            febYoYGrowth: calculatedFebYoY,
        };
    }, []);

    const visitsData = [
        { month: 'Jun', visits: 8241 },
        { month: 'Jul', visits: 9523 },
        { month: 'Aug', visits: 11042 },
        { month: 'Sep', visits: 10588 },
        { month: 'Oct', visits: 12492 },
        { month: 'Nov', visits: 13015 },
    ];
    const totalSiteVisits = visitsData.reduce((acc, data) => acc + data.visits, 0);

    const blueShades = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight uppercase italic">Command Center</h1>
                    <p className="text-muted-foreground">Comprehensive marketplace performance overview.</p>
                </div>
                <div className="hidden md:flex gap-2">
                    <Button variant="outline" size="sm" className="font-bold text-[10px] uppercase tracking-widest h-9">
                        Export Report
                    </Button>
                    <Button size="sm" className="font-bold text-[10px] uppercase tracking-widest h-9">
                        Sync Data
                    </Button>
                </div>
            </div>
            
            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                 <Card className="bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Net Revenue</CardTitle>
                        <TrendingUp className="h-4 w-4 text-chart-2" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">${totalRevenue.toLocaleString()}</div>
                        <p className="text-[10px] text-chart-2 font-bold">+12.5% YoY</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Total Users</CardTitle>
                        <UsersIcon className="h-4 w-4 text-chart-1" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{users.length}</div>
                        <p className="text-[10px] text-muted-foreground font-bold">Verified Identities</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Sales Vol</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-chart-3" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{servicesSold}</div>
                        <p className="text-[10px] text-chart-2 font-bold">+4% wk/wk</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active Implementation</CardTitle>
                        <Activity className="h-4 w-4 text-chart-4" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{activeProjects}</div>
                        <p className="text-[10px] text-muted-foreground font-bold">Client Deployments</p>
                    </CardContent>
                </Card>
                 <Card className="bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Traffic</CardTitle>
                        <Eye className="h-4 w-4 text-chart-5" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{totalSiteVisits.toLocaleString()}</div>
                        <p className="text-[10px] text-muted-foreground font-bold">Unique Impressions</p>
                    </CardContent>
                </Card>
                 <Card className="bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Session</CardTitle>
                        <Clock className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">8m 21s</div>
                        <p className="text-[10px] text-muted-foreground font-bold">Avg. Dwell Time</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <Card className="border-none shadow-xl bg-card/30">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">Monthly Revenue Projection</CardTitle>
                        <CardDescription>Fiscal performance over the trailing 14 months.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={revenueChartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                <Tooltip cursor={{fill: 'hsl(var(--accent))'}} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} formatter={(value: number) => `$${value.toLocaleString()}`} />
                                <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                                    {revenueChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={blueShades[index % blueShades.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                 <Card className="border-none shadow-xl bg-card/30">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">Revenue by Category</CardTitle>
                        <CardDescription>Allocation of marketplace earnings by technology domain.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <BarChart data={categoryChartData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.1} />
                                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                <YAxis type="category" dataKey="category" stroke="hsl(var(--muted-foreground))" fontSize={9} tickLine={false} axisLine={false} width={120} />
                                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} formatter={(value: number) => `$${value.toLocaleString()}`} />
                                <Bar dataKey="revenue" radius={[0, 4, 4, 0]} fill="hsl(var(--primary))" />
                            </BarChart>
                        </ResponsiveContainer>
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
