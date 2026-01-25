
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
import { allTransactions } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { LayoutGrid } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { format } from 'date-fns';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  'In Progress': 'secondary',
  'Completed': 'default',
  'Cancelled': 'destructive',
  'Initiated': 'secondary'
};

export default function OrdersDashboardPage() {
  const transactions = allTransactions;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <BackButton />
      <div className="flex items-center gap-4">
        <LayoutGrid className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All Customer Orders</h1>
          <p className="text-muted-foreground mt-1">
            A comprehensive list of all transactions in the marketplace.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
          <CardDescription>
            Showing {transactions.length} total transactions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Partner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction: Transaction) => {
                return (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="font-medium">{transaction.service.title}</div>
                    </TableCell>
                    <TableCell>{transaction.buyer.name}</TableCell>
                    <TableCell>{transaction.service.seller.name}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant[transaction.status] || 'default'}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{isClient ? format(new Date(transaction.date), 'PP') : null}</TableCell>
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
