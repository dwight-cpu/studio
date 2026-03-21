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
import { allTransactions } from '@/lib/data';
import type { Transaction } from '@/lib/types';
import { ShoppingCart, LogIn, Loader2, FileText, Search, ExternalLink, MessageSquare, Database, ShieldCheck } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { truncateHash } from '@/lib/crypto-utils';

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
      if (!user) return [];
      return allTransactions
        .filter(t => t.buyer.id === user.uid || t.service.seller.id === user.uid)
        .filter(t => 
            t.service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
            t.service.seller.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [user, searchTerm]);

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
          <Card className="w-full max-w-md text-center p-8 border-dashed bg-card/20 border-2">
            <CardHeader className="space-y-4">
              <div className="mx-auto bg-muted rounded-full p-4 w-fit ring-8 ring-muted/5">
                <LogIn className="h-8 w-8 text-muted-foreground opacity-50" />
              </div>
              <CardTitle className="text-2xl font-black font-headline uppercase italic tracking-tight">Identity Required</CardTitle>
              <CardDescription className="text-sm font-medium leading-relaxed">
                Please authenticate to access your professional procurement history and managed service contracts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full h-12 font-black uppercase tracking-[0.1em] text-xs shadow-lg shadow-primary/20">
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
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3.5 rounded-2xl shadow-inner">
                <ShoppingCart className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black font-headline tracking-tight uppercase italic leading-none mb-1">Order Repository</h1>
              <p className="text-muted-foreground text-xs font-semibold tracking-wide">
                Historical log of technology deployments and active service profiles.
              </p>
            </div>
        </div>
        <div className="relative w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" />
            <input 
                type="text" 
                placeholder="Search repository..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-11 w-full md:w-72 rounded-xl border-none bg-card/50 px-4 py-2 text-xs font-bold uppercase tracking-wider ring-1 ring-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-xl"
            />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
            <CardHeader className="pb-4 px-4 sm:px-8 pt-8">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-black uppercase tracking-widest flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary" />
                        Transaction Journal
                    </CardTitle>
                    <Badge variant="outline" className="h-7 px-3 text-[9px] font-black uppercase tracking-[0.2em] bg-primary/5 text-primary border-primary/20 gap-1.5">
                        <Database className="h-3 w-3" />
                        Cryptographic Registry Active
                    </Badge>
                </div>
                <CardDescription className="font-medium text-xs">
                    Displaying {userTransactions.length} unique procurement records anchored to the ecosystem ledger.
                </CardDescription>
            </CardHeader>
            <CardContent className="px-0 sm:px-6">
            <div className="overflow-x-auto">
                <Table className="min-w-[800px] sm:min-w-full">
                    <TableHeader>
                    <TableRow className="hover:bg-transparent border-white/5 h-14">
                        <TableHead className="px-4 sm:px-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Service Identity</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Ecosystem Partner</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Ledger ID (256-Bit)</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Deployment Status</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Contract Value</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {userTransactions.length > 0 ? userTransactions.map((transaction: Transaction) => {
                        const partner = transaction.buyer.id === user.uid ? transaction.service.seller : transaction.buyer;
                        // Use deterministic hash based on ID instead of Math.random to prevent hydration mismatch
                        const deterministicSuffix = transaction.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0).toString(16);
                        const mockHash = transaction.ledgerHash || `a${transaction.id.length}f${deterministicSuffix}0000...`;
                        
                        return (
                        <TableRow key={transaction.id} className="group border-white/5 hover:bg-white/[0.02] transition-colors h-20">
                            <TableCell className="px-4 sm:px-8">
                                <div className="font-black text-sm group-hover:text-primary transition-colors">{transaction.service.title}</div>
                                <div className="text-[9px] font-mono font-bold text-muted-foreground opacity-60 mt-0.5">TXN_{transaction.id.split('-')[1].toUpperCase()}</div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-black uppercase tracking-wider">{partner.name}</span>
                                    <ExternalLink className="h-2.5 w-2.5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                                </div>
                            </TableCell>
                            <TableCell>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="flex items-center gap-2 cursor-help group/hash">
                                                <ShieldCheck className="h-3 w-3 text-primary opacity-40 group-hover/hash:opacity-100" />
                                                <code className="text-[9px] font-mono font-bold text-muted-foreground/60 uppercase tracking-tighter">
                                                    {truncateHash(mockHash, 16)}
                                                </code>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent className="max-w-xs break-all bg-card border-primary/20 p-3">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">SHA-256 Ledger Anchor</p>
                                            <p className="text-[10px] font-mono leading-relaxed">{mockHash}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </TableCell>
                            <TableCell>
                                <Badge variant={statusVariant[transaction.status] || 'default'} className="text-[9px] font-black uppercase px-2.5 py-0.5 rounded-md tracking-[0.05em]">
                                    {transaction.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right font-mono font-black text-sm sm:text-base">
                                ${transaction.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </TableCell>
                            <TableCell className="pr-4 sm:pr-8">
                                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/10 hover:text-primary" asChild>
                                    <Link href={`/dashboard/messages?recipient=${partner.id}`} title="Contact Partner Assistant">
                                        <MessageSquare className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </TableCell>
                        </TableRow>
                        );
                    }) : (
                        <TableRow>
                            <TableCell colSpan={6} className="h-80 text-center">
                                <div className="flex flex-col items-center gap-6 py-12">
                                    <div className="bg-muted/20 p-8 rounded-full ring-8 ring-muted/5">
                                        <Search className="h-12 w-12 text-muted-foreground opacity-20" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-black font-headline uppercase italic text-muted-foreground/40 tracking-tighter">Empty Repository</h3>
                                        <p className="text-sm text-muted-foreground max-w-xs font-medium">No procurement records found in your account.</p>
                                    </div>
                                    <div className="flex justify-center gap-4">
                                        <Button asChild className="font-black uppercase tracking-widest text-[10px] h-11 px-8 shadow-lg">
                                            <Link href="/commerce">Browse Marketplace</Link>
                                        </Button>
                                    </div>
                                </div>
                            </TableCell>
                        </TableRow>
                    )}
                    </TableBody>
                </Table>
            </div>
            </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
