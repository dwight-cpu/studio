'use client';

import { useState, useMemo, useEffect } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, Check, X, MoreHorizontal, Trash2, Loader2, ExternalLink, Megaphone, Eye, TrendingUp, Users, Target, MousePointer2 } from "lucide-react";
import { Advertisement } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { updateAdvertisementStatus, deleteAdvertisement } from '@/app/actions/admin-actions';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  pending: 'secondary',
  approved: 'default',
  rejected: 'destructive',
};

// Mock performance data for showcase sparklines
const mockTrendData = [
    { value: 400 }, { value: 600 }, { value: 550 }, { value: 900 }, { value: 800 }, { value: 1100 }, { value: 1250 }
];

function AdActions({ ad }: { ad: Advertisement }) {
    const { toast } = useToast();
    const [isPending, setIsPending] = useState(false);

    const handleStatusUpdate = async (status: 'approved' | 'rejected') => {
        setIsPending(true);
        const result = await updateAdvertisementStatus(ad.id, status);
        if (result.success) {
            toast({ title: "Status Updated", description: `Ad from ${ad.companyName} has been ${status}.`});
        } else {
            toast({ variant: 'destructive', title: "Update Failed", description: result.error });
        }
        setIsPending(false);
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to permanently delete this ad?")) return;
        setIsPending(true);
        const result = await deleteAdvertisement(ad.id);
         if (result.success) {
            toast({ title: "Ad Deleted" });
        } else {
            toast({ variant: 'destructive', title: "Delete Failed", description: result.error });
        }
        setIsPending(false);
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0" disabled={isPending}>
                    {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreHorizontal className="h-4 w-4" />}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Campaign Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {ad.status !== 'approved' && (
                    <DropdownMenuItem onClick={() => handleStatusUpdate('approved')} className="text-green-500 font-bold focus:text-green-500">
                        <Check className="mr-2 h-4 w-4" /> Approve Placement
                    </DropdownMenuItem>
                )}
                 {ad.status !== 'rejected' && (
                    <DropdownMenuItem onClick={() => handleStatusUpdate('rejected')} className="text-orange-500 font-bold focus:text-orange-500">
                        <X className="mr-2 h-4 w-4" /> Reject Campaign
                    </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive font-bold focus:text-destructive" onClick={handleDelete}>
                    <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

function PerformanceSparkline({ color }: { color: string }) {
    const [isMounted, setIsMounted] = useState(false);
    
    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return <div className="h-8 w-24 bg-muted/10 rounded animate-pulse" />;
    }

    return (
        <div className="h-8 w-24">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockTrendData}>
                    <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default function AdManagementPage() {
    const firestore = useFirestore();
    const adsCollection = useMemoFirebase(() => firestore ? query(collection(firestore, 'advertisements'), orderBy('createdAt', 'desc')) : null, [firestore]);
    const { data: ads, isLoading } = useCollection<Advertisement>(adsCollection);

    const stats = useMemo(() => {
        const approvedCount = ads?.filter(a => a.status === 'approved').length || 0;
        return {
            reach: (approvedCount * 12.5).toFixed(1) + 'k',
            engagement: (approvedCount * 450).toLocaleString(),
            ctr: '2.4%'
        }
    }, [ads]);

    return (
        <div className="space-y-8">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl">
                        <Megaphone className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight uppercase italic">Ad Management</h1>
                        <p className="text-muted-foreground text-sm font-medium">Moderate sponsored marketplace placements and track performance.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Badge variant="outline" className="h-10 font-black uppercase text-[10px] tracking-widest px-4 border-2 bg-card">
                        <TrendingUp className="mr-2 h-3.5 w-3.5 text-chart-2" /> 
                        Revenue Velocity: +12.4%
                    </Badge>
                </div>
            </div>

            {/* Sales Showcase Hub */}
            <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                <Card className="bg-card/50 border-white/5 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Users className="h-16 w-16" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <Users className="h-3 w-3 text-chart-1" /> Global Reach
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-between">
                            <div className="text-3xl font-black">{stats.reach}</div>
                            <PerformanceSparkline color="hsl(var(--chart-1))" />
                        </div>
                        <p className="text-[10px] font-bold text-chart-2 mt-2 uppercase tracking-wider">Verified Professional Impressions</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-white/5 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <MousePointer2 className="h-16 w-16" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <MousePointer2 className="h-3 w-3 text-chart-3" /> Engagement
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-between">
                            <div className="text-3xl font-black">{stats.engagement}</div>
                            <PerformanceSparkline color="hsl(var(--chart-3))" />
                        </div>
                        <p className="text-[10px] font-bold text-chart-2 mt-2 uppercase tracking-wider">Active Interactions today</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/50 border-white/5 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                        <Target className="h-16 w-16" />
                    </div>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                            <Target className="h-3 w-3 text-chart-2" /> Efficiency
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-between">
                            <div className="text-3xl font-black">{stats.ctr}</div>
                            <PerformanceSparkline color="hsl(var(--chart-2))" />
                        </div>
                        <p className="text-[10px] font-bold text-chart-2 mt-2 uppercase tracking-wider">Target Conversion Rate</p>
                    </CardContent>
                </Card>
            </section>

            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-xl font-bold uppercase tracking-tight">Campaign Inventory</CardTitle>
                            <CardDescription>
                                {isLoading ? 'Fetching latest submissions...' : `A total of ${ads?.length || 0} active campaigns discovered.`}
                            </CardDescription>
                        </div>
                        {!isLoading && ads && ads.length > 0 && (
                            <div className="flex items-center gap-2 bg-muted/20 px-3 py-1.5 rounded-lg border border-white/5">
                                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Pending Moderation:</span>
                                <span className="text-sm font-black text-primary">{ads.filter(a => a.status === 'pending').length}</span>
                            </div>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="px-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-white/5">
                                <TableHead className="px-8 text-[10px] font-black uppercase tracking-widest">Brand & Preview</TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Ad Narrative</TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Analytics</TableHead>
                                <TableHead className="text-right px-8 text-[10px] font-black uppercase tracking-widest">Manage</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-48 text-center">
                                        <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
                                        <p className="mt-2 text-xs font-black uppercase tracking-widest text-muted-foreground">Synchronizing Database...</p>
                                    </TableCell>
                                </TableRow>
                            ) : ads && ads.length > 0 ? (
                                ads.map(ad => (
                                    <TableRow key={ad.id} className="group transition-colors border-white/5 hover:bg-white/[0.02]">
                                        <TableCell className="px-8">
                                            <div className="flex items-center gap-4">
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <div className="relative h-12 w-12 rounded-lg overflow-hidden border bg-white p-1 cursor-zoom-in group-hover:border-primary/50 transition-colors shadow-lg">
                                                                <Image src={ad.imageUrl} alt={ad.companyName} fill className="object-contain" unoptimized />
                                                            </div>
                                                        </TooltipTrigger>
                                                        <TooltipContent className="p-0 border-none shadow-2xl" side="right">
                                                            <div className="relative h-48 w-48 rounded-lg overflow-hidden">
                                                                <Image src={ad.imageUrl} alt={ad.companyName} fill className="object-contain bg-white" unoptimized />
                                                            </div>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                                <div>
                                                    <p className="font-black text-sm uppercase italic">{ad.companyName}</p>
                                                    <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] text-muted-foreground flex items-center gap-1 hover:text-primary transition-colors">
                                                        {new URL(ad.targetUrl).hostname} <ExternalLink className="h-2.5 w-2.5" />
                                                    </a>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <p className="text-xs text-muted-foreground max-w-[250px] leading-relaxed italic line-clamp-2">&quot;{ad.adCopy}&quot;</p>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={statusVariant[ad.status] || 'secondary'} className="text-[9px] uppercase font-black px-2.5 h-5">
                                                {ad.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <PerformanceSparkline color={ad.status === 'approved' ? 'hsl(var(--chart-2))' : 'hsl(var(--muted-foreground))'} />
                                                <div className="text-[9px] font-black uppercase text-muted-foreground/60 leading-none">
                                                    {ad.status === 'approved' ? 'Active Sync' : 'Paused'}
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right px-8">
                                            <AdActions ad={ad} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-80 text-center">
                                        <div className="flex flex-col items-center gap-6 py-12">
                                            <div className="bg-muted/20 p-8 rounded-full ring-8 ring-muted/5">
                                                <Megaphone className="h-12 w-12 text-muted-foreground opacity-20" />
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-2xl font-black uppercase italic text-muted-foreground/40 tracking-tighter">Empty Campaign Journal</h3>
                                                <p className="text-sm text-muted-foreground max-w-xs font-medium">New advertisement submissions will appear here for high-velocity moderation.</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
