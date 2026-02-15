
'use client';

import { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, Check, X, MoreHorizontal, Trash2, Loader2 } from "lucide-react";
import { Advertisement } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { updateAdvertisementStatus, deleteAdvertisement } from '@/app/actions/admin-actions';
import Image from 'next/image';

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
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                {ad.status !== 'approved' && (
                    <DropdownMenuItem onClick={() => handleStatusUpdate('approved')}>
                        <Check className="mr-2 h-4 w-4 text-green-500" /> Approve
                    </DropdownMenuItem>
                )}
                 {ad.status !== 'rejected' && (
                    <DropdownMenuItem onClick={() => handleStatusUpdate('rejected')}>
                        <X className="mr-2 h-4 w-4 text-red-500" /> Reject
                    </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive" onClick={handleDelete}>
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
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
             <div className="flex items-center gap-4">
                <DollarSign className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Advertisement Management</h1>
                    <p className="text-muted-foreground mt-1">Review, approve, and reject submitted advertisements.</p>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Submitted Ads</CardTitle>
                    <CardDescription>
                        {isLoading ? 'Loading ads...' : `A total of ${ads?.length || 0} ads found.`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Company</TableHead>
                                <TableHead>Ad Copy</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Submitted</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">Loading...</TableCell>
                                </TableRow>
                            ) : ads && ads.length > 0 ? (
                                ads.map(ad => (
                                    <TableRow key={ad.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="relative h-10 w-10 rounded-md overflow-hidden border bg-muted">
                                                    <Image src={ad.imageUrl} alt={ad.companyName} fill className="object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-medium">{ad.companyName}</p>
                                                    <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:underline">
                                                        {ad.targetUrl}
                                                    </a>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell><p className="text-sm text-muted-foreground max-w-xs truncate">{ad.adCopy}</p></TableCell>
                                        <TableCell>
                                            <Badge variant={statusVariant[ad.status] || 'secondary'} className="capitalize">
                                                {ad.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {ad.createdAt ? format(ad.createdAt.toDate(), 'PP') : 'N/A'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <AdActions ad={ad} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-24 text-center">No advertisements found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
