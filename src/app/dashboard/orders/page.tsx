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
import { Badge } from '@/components/ui/badge';
import { allTransactions, currentUser } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { ShoppingCart, LogIn, Loader2, ArrowRight, FileText, Search } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { format } from 'date-fns';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
  'In Progress': 'secondary',
  'Completed': 'default',
  'Cancelled': 'destructive',
  'Initiated': 'outline'
};

export default function MyOrdersPage() {
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const userTransactions = useMemo(() => {
      return allTransactions
        .filter(t => t.buyer.id === currentUser.id || t.service.seller.id === currentUser.id)
        .filter(t => 
            t.service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
            t.service.seller.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [searchTerm]);

  if (isUserLoading || !isClient) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
         <div className="flex h-full items-center justify-center p-4">
          <Card className="w-full max-w-md text-center p-8 border-dashed">
            <CardHeader className="space-y-4">
              <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                <LogIn className="h-8 w-8 text-muted-foreground" />
              </div>
              <CardTitle className="text-2xl font-black uppercase italic">Session Expired</CardTitle>
              <CardDescription className="text-sm font-medium">Please authenticate to view your procurement history and active contracts.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full h-12 font-bold uppercase tracking-widest text-xs">
                <Link href="/login">Initialize Session</Link>
              </Button>
            </CardContent>
          </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto pb-24">
      <BackButton />
      
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-xl">
            <ShoppingCart className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none">Order Repository</h1>
          <p className="text-muted-foreground mt-1 font-medium">
            Historical log of all service requests, contracts, and deployments.
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-none shadow-2xl bg-card/30">
            <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <CardTitle className="text-xl font-bold">Transaction History</CardTitle>
                    <CardDescription>
                        Displaying {userTransactions.length} unique procurement records.
                    </CardDescription>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input 
                        type="text" 
                        placeholder="Search orders or vendors..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 h-10 w-full md:w-64 rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    />
                </div>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow className="hover:bg-transparent">
                    <TableHead className="text-[10px] font-black uppercase tracking-widest">Service Profile</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest">Ecosystem Partner</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest">Timestamp</TableHead>
                    <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">Value</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {userTransactions.length > 0 ? userTransactions.map((transaction: Transaction) => {
                    const partner = transaction.buyer.id === currentUser.id ? transaction.service.seller : transaction.buyer;
                    return (
                    <TableRow key={transaction.id} className="group">
                        <TableCell>
                            <div className="font-bold text-sm group-hover:text-primary transition-colors">{transaction.service.title}</div>
                            <div className="text-[10px] font-mono text-muted-foreground">ID: {transaction.id.split('-')[1]}</div>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold">{partner.name}</span>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant={statusVariant[transaction.status] || 'default'} className="text-[9px] uppercase font-black px-2 py-0">
                                {transaction.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-xs font-medium text-muted-foreground">
                            {format(new Date(transaction.date), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold text-sm">
                            ${transaction.amount.toLocaleString()}
                        </TableCell>
                        <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                <Link href={`/dashboard/messages?recipient=${partner.id}`} title="Contact Partner">
                                    <FileText className="h-4 w-4" />
                                </Link>
                            </Button>
                        </TableCell>
                    </TableRow>
                    );
                }) : (
                    <TableRow>
                        <TableCell colSpan={6} className="h-64 text-center">
                            <div className="flex flex-col items-center gap-4">
                                <Search className="h-16 w-16 text-muted-foreground/20" />
                                <h3 className="text-xl font-bold uppercase italic text-muted-foreground">Empty Repository</h3>
                                <p className="text-sm text-muted-foreground max-w-xs">No procurement records found matching your criteria.</p>
                                <Button asChild variant="outline" className="mt-4 font-black uppercase tracking-widest text-[10px]" onClick={() => setSearchTerm('')}>
                                    Clear Filters
                                </Button>
                            </div>
                        </TableCell>
                    </TableRow>
                )}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
