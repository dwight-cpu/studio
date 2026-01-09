
'use client';
import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { transactions as initialTransactions, currentUser } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { ShoppingCart, Activity, Users, Sparkles } from 'lucide-react';
import { useUser } from '@/firebase';
import { allGeneratedServices } from '@/lib/providers';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  'In Progress': 'secondary',
  'Completed': 'default',
  'Cancelled': 'destructive',
  'Initiated': 'secondary'
};

const getInitials = (name: string) => {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return name.substring(0, 1).toUpperCase();
};


export default function DashboardPage() {
  const { user } = useUser();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // This logic was moved from data.ts to prevent hydration errors.
    // It runs only on the client-side.
    const services = allGeneratedServices || [];
    const hydratedTransactions = [
        { id: 'tran-1', service: services.find(s => s.id === 'mdr-crowdstrike')!, buyer: { id: 'user-11', name: 'Alex Ray', avatarUrl: 'https://picsum.photos/seed/103/100/100', isSeller: false }, status: 'Completed', date: '2023-10-15', amount: 1500 },
        { id: 'tran-2', service: services.find(s => s.id === 'voip-ringcentral')!, buyer: { id: 'user-12', name: 'Mike Chan', avatarUrl: 'https://picsum.photos/seed/105/100/100', isSeller: false }, status: 'In Progress', date: '2023-11-01', amount: 12000 },
        { id: 'tran-3', service: services.find(s => s.id === 'mdr-redcanary')!, buyer: currentUser, status: 'In Progress', date: '2023-11-05', amount: 3200 },
        { id: 'tran-4', service: services.find(s => s.id === 'cc-nice')!, buyer: { id: 'user-11', name: 'Alex Ray', avatarUrl: 'https://picsum.photos/seed/103/100/100', isSeller: false }, status: 'Completed', date: '2023-09-20', amount: 3500 },
        { id: 'tran-5', service: services.find(s => s.id === 'cc-genesys')!, buyer: currentUser, status: 'Completed', date: '2023-10-28', amount: 500 },
        { id: 'tran-6', service: services.find(s => s.id === 'voip-ringcentral')!, buyer: { id: 'user-12', name: 'Mike Chan', avatarUrl: 'https://picsum.photos/seed/105/100/100', isSeller: false }, status: 'Initiated', date: '2023-11-10', amount: 12000 },
        { id: 'tran-7', service: services.find(s => s.id === 'cloudsec-zscaler')!, buyer: currentUser, status: 'Cancelled', date: '2023-08-12', amount: 1500 },
    ].filter(t => t.service);
    setTransactions(hydratedTransactions);
  }, []);
  
  if (!user) {
    return (
      <div className="flex flex-col gap-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p>Please log in to view your dashboard.</p>
      </div>
    )
  }
  const userTransactions = transactions.filter(t => t.buyer.id === currentUser.id || t.service.seller.id === currentUser.id);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Site Visits</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,492</div>
            <p className="text-xs text-muted-foreground">
              +15.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Matches Generated</CardTitle>
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,204</div>
            <p className="text-xs text-muted-foreground">
              +22% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Services Sold</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">
              +180.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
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
              {userTransactions.slice(0, 5).map((transaction: Transaction) => {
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
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={partner.avatarUrl} alt={partner.name} />
                          <AvatarFallback>{getInitials(partner.name)}</AvatarFallback>
                        </Avatar>
                        <span>{partner.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">${transaction.amount.toFixed(2)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
