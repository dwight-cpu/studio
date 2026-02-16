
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
import { currentUser, allTransactions, users } from '@/lib/data';
import type { Transaction, User } from '@/lib/types';
import { ShoppingCart, Activity, Users as UsersIcon, Sparkles, DollarSign, Loader2, Clock, Eye, MessageSquare } from 'lucide-react';
import { useUser } from '@/firebase';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { format, parseISO } from 'date-fns';
import Link from 'next/link';
import type { User as FirebaseUser } from 'firebase/auth';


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

  // NOTE: This uses mock data filtered by a hardcoded `currentUser`.
  // A real implementation would fetch transactions for the logged-in `user` from a database.
  const userTransactions = allTransactions
    .filter(t => t.buyer.id === currentUser.id || t.service.seller.id === currentUser.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const activeProjects = userTransactions.filter(t => t.status === 'In Progress').length;
  const totalSpent = userTransactions.reduce((acc, t) => acc + t.amount, 0);


  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.displayName?.split(' ')[0] || 'User'}!</h1>
       {/* KPI Cards */}
       <div className="grid gap-4 md:grid-cols-3">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{activeProjects}</div>
                  <p className="text-xs text-muted-foreground">Projects currently in progress</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">+2 since last login</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Lifetime Spend</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">${totalSpent.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Total value of all completed orders</p>
              </CardContent>
          </Card>
       </div>

      <Card>
        <CardHeader>
          <CardTitle>My Latest Transactions</CardTitle>
           <CardDescription>
            Your most recent service requests and their status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Partner</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userTransactions.length > 0 ? userTransactions.slice(0, 5).map((transaction: Transaction) => {
                const partner = transaction.buyer.id === currentUser.id ? transaction.service.seller : transaction.buyer;
                return (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-medium">{transaction.service.title}</div>
                      <div className="text-sm text-muted-foreground md:hidden">{partner.name}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[transaction.status] || 'default'}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <PartnerAvatar partner={partner} />
                        <span>{partner.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">${transaction.amount.toFixed(2)}</TableCell>
                  </TableRow>
                );
              }) : (
                 <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      No transactions yet.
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
    
    // --- Data Processing ---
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

        // Generate Recent Sales Data
        const feb2026Revenue = revenueData.find(d => d.month === "Feb'26")?.revenue || 205000;
        const avgDailySales = feb2026Revenue / 20; // Assume 20 business days in Feb
        
        const generatedRecentSales = [];
        const today = new Date();
        for (let i = 9; i >= 0; i--) {
            // Fluctuate by +/- 15%
            const fluctuation = (Math.random() - 0.5) * 0.3; 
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

    const totalUsers = users.length;
    
    const visitsData = [
        { month: 'Jun', visits: 8241 },
        { month: 'Jul', visits: 9523 },
        { month: 'Aug', visits: 11042 },
        { month: 'Sep', visits: 10588 },
        { month: 'Oct', visits: 12492 },
        { month: 'Nov', visits: 13015 },
    ];
    const totalSiteVisits = visitsData.reduce((acc, data) => acc + data.visits, 0);
    const avgSessionDuration = '8m 21s';

    const chartColors = [
        'hsl(var(--chart-1))',
        'hsl(var(--chart-2))',
        'hsl(var(--chart-3))',
        'hsl(var(--chart-4))',
        'hsl(var(--chart-5))',
    ];

    const blueShades = ['hsl(220 70% 85%)', 'hsl(220 70% 70%)', 'hsl(220 70% 55%)', 'hsl(220 70% 40%)'];

    return (
        <div className="flex flex-col gap-8">
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.displayName?.split(' ')[0] || 'Admin'}!</h1>
            <p className="text-muted-foreground -mt-6">You are viewing the Admin Dashboard.</p>
            
            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-chart-1" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">All-time marketplace earnings</p>
                    </CardContent>
                </Card>
                <Link href="/dashboard/admin/users">
                  <Card>
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                          <UsersIcon className="h-4 w-4 text-chart-2" />
                      </CardHeader>
                      <CardContent>
                          <div className="text-2xl font-bold">{totalUsers}</div>
                          <p className="text-xs text-muted-foreground">+5 since last month</p>
                      </CardContent>
                  </Card>
                </Link>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Services Sold</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-chart-3" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{servicesSold}</div>
                        <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                        <Activity className="h-4 w-4 text-chart-4" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{activeProjects}</div>
                        <p className="text-xs text-muted-foreground">Currently in progress</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Site Visits</CardTitle>
                        <Eye className="h-4 w-4 text-chart-5" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalSiteVisits.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">Last 6 months</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Session Duration</CardTitle>
                        <Clock className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{avgSessionDuration}</div>
                        <p className="text-xs text-muted-foreground">Average across all users</p>
                    </CardContent>
                </Card>
            </div>
            
            {/* Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Revenue Over Time</CardTitle>
                        <CardDescription>Monthly revenue from all transactions.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={revenueChartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                                <Legend />
                                <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                                    {revenueChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={blueShades[index % blueShades.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                         <div className="mt-6 flex justify-around p-4 border-t">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Jan YoY Growth</p>
                                <p className="text-2xl font-bold text-chart-2">+{janYoYGrowth.toFixed(0)}%</p>
                            </div>
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Feb YoY Growth</p>
                                <p className="text-2xl font-bold text-chart-2">+{febYoYGrowth.toFixed(0)}%</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Sales by Category</CardTitle>
                        <CardDescription>Total revenue generated per service category.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                             <BarChart data={categoryChartData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                                <YAxis type="category" dataKey="category" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} width={120} />
                                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                                <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
                                    {categoryChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Sales Trend</CardTitle>
                        <CardDescription>Sales activity over the last 10 business days.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                            <LineChart data={recentSalesData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="day" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Math.round(value / 1000)}k`} />
                                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                                <Legend />
                                <Line type="monotone" dataKey="sales" name="Sales" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--chart-3))" }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Site Visits Over Time</CardTitle>
                        <CardDescription>Monthly site visits for the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                           <LineChart data={visitsData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k`} />
                                <Tooltip formatter={(value: number) => value.toLocaleString()} />
                                <Legend />
                                <Line type="monotone" dataKey="visits" stroke="hsl(var(--chart-5))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--chart-5))" }} activeDot={{ r: 8 }} />
                           </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

            </div>
        </div>
    );
}

// --- Main Page Component ---

export default function DashboardPage() {
  const { user, profile, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  if (!isClient || isUserLoading) {
    // Render a loading state on the server and during initial client render
    return (
        <div className="flex h-[80vh] w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  if (profile?.role === 'Admin' || user?.email === 'dwight@volicron.com') {
    return <AdminDashboard user={user} />;
  }

  return <UserDashboard user={user} />;
}
