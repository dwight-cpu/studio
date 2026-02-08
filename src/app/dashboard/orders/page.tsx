
'use client';
import { useState, useEffect } from 'react';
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
import { Badge } from '@/components/ui/badge';
import { allTransactions, currentUser } from '@/lib/data';
import type { Transaction, User } from '@/lib/types';
import { ShoppingCart, LogIn } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { format } from 'date-fns';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  'In Progress': 'secondary',
  'Completed': 'default',
  'Cancelled': 'destructive',
  'Initiated': 'secondary'
};

export default function MyOrdersPage() {
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);

  // For demonstration, we filter based on a hardcoded "currentUser".
  // A real implementation would filter based on the logged-in user's ID
  // against transaction data stored in a database.
  const userTransactions = allTransactions
    .filter(t => t.buyer.id === currentUser.id || t.service.seller.id === currentUser.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


  useEffect(() => {
    setIsClient(true);
  }, []);

  if (isUserLoading) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
         <div className="flex flex-col gap-8 max-w-2xl mx-auto items-center text-center">
          <Card className="w-full max-w-md">
            <CardHeader>
              <div className="mx-auto bg-muted rounded-full p-3">
                <LogIn className="h-8 w-8 text-muted-foreground" />
              </div>
              <CardTitle className="mt-4">Authentication Required</CardTitle>
              <CardDescription>Please log in to view your order history.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/login">Login</Link>
              </Button>
            </CardContent>
          </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <BackButton />
      <div className="flex items-center gap-4">
        <ShoppingCart className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Orders</h1>
          <p className="text-muted-foreground mt-1">
            A history of all your service requests and their status.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>My Transactions</CardTitle>
          <CardDescription>
            Showing {userTransactions.length} total transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Partner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userTransactions.map((transaction: Transaction) => {
                const partner = transaction.buyer.id === currentUser.id ? transaction.service.seller : transaction.buyer;
                return (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-medium">{transaction.service.title}</div>
                    </TableCell>
                    <TableCell>{partner.name}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[transaction.status] || 'default'}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{isClient ? format(new Date(transaction.date), 'PP') : ''}</TableCell>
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
