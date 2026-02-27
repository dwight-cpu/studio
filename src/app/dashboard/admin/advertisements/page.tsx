'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, Check, X, MoreHorizontal, Trash2, Loader2, ExternalLink, Megaphone, Eye } from "lucide-react";
import { Advertisement } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { updateAdvertisementStatus, deleteAdvertisement } from '@/app/actions/admin-actions';
import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' } = {
  pending: 'secondary',
  approved: 'default',
  rejected: 'destructive',
};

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

export default function AdManagementPage() {
    const firestore = useFirestore();
    const adsCollection = useMemoFirebase(() => firestore ? query(collection(firestore, 'advertisements'), orderBy('createdAt', 'desc')) : null, [firestore]);
    const { data: ads, isLoading } = useCollection<Advertisement>(adsCollection);

    return (
        <div className="space-y-8">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl">
                        <Megaphone className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight uppercase italic">Ad Management</h1>
                        <p className="text-muted-foreground text-sm font-medium">Review and moderate sponsored marketplace placements.</p>
                    </div>
                </div>
                {ads && ads.length > 0 && (
                    <Badge variant="outline" className="h-8 font-black uppercase text-[10px] tracking-widest px-4 border-2">
                        {ads.filter(a => a.status === 'pending').length} Pending Review
                    </Badge>
                )}
            </div>

            <Card className="border-none shadow-2xl bg-card/30">
                <CardHeader>
                    <CardTitle className="text-xl font-bold">Campaign Inventory</CardTitle>
                    <CardDescription>
                        {isLoading ? 'Fetching latest submissions...' : `A total of ${ads?.length || 0} advertisements discovered.`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Brand & Preview</TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Ad Narrative</TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Status</TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest">Date</TableHead>
                                <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">Manage</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-48 text-center">
                                        <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
                                        <p className="mt-2 text-sm text-muted-foreground font-bold uppercase tracking-widest">Synchronizing Database...</p>
                                    </TableCell>
                                </TableRow>
                            ) : ads && ads.length > 0 ? (
                                ads.map(ad => (
                                    <TableRow key={ad.id} className="group transition-colors">
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <div className="relative h-12 w-12 rounded-lg overflow-hidden border bg-white p-1 cursor-zoom-in group-hover:border-primary/50 transition-colors">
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
                                            <p className="text-xs text-muted-foreground max-w-[300px] leading-relaxed italic">&quot;{ad.adCopy}&quot;</p>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={statusVariant[ad.status] || 'secondary'} className="text-[9px] uppercase font-black px-2 py-0">
                                                {ad.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-mono text-[10px]">
                                            {ad.createdAt ? format(ad.createdAt.toDate(), 'yyyy-MM-dd') : 'N/A'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <AdActions ad={ad} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-48 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <Megaphone className="h-16 w-16 text-muted-foreground/20" />
                                            <h3 className="text-xl font-bold uppercase italic text-muted-foreground">No Campaigns Found</h3>
                                            <p className="text-sm text-muted-foreground max-w-xs">New advertisement submissions will appear here for review and approval.</p>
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
