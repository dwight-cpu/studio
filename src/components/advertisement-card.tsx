
'use client';

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Advertisement } from "@/lib/types";
import Image from 'next/image';
import { Skeleton } from "./ui/skeleton";
import { Badge } from "./ui/badge";

export function AdvertisementCard() {
    const firestore = useFirestore();

    const adQuery = useMemoFirebase(() => 
        firestore 
            ? query(
                collection(firestore, 'advertisements'), 
                where('status', '==', 'approved'),
                limit(1)
              ) 
            : null, 
    [firestore]);
    
    const { data: ads, isLoading } = useCollection<Advertisement>(adQuery);
    
    const ad = ads?.[0];

    if (isLoading) {
        return (
            <Card>
                <CardContent className="p-4">
                    <Skeleton className="h-40 w-full" />
                </CardContent>
            </Card>
        );
    }

    if (!ad) {
        return null; // Don't render anything if there's no approved ad
    }

    return (
        <Card className="overflow-hidden">
            <Link href={ad.targetUrl} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90 transition-opacity">
                <CardContent className="p-4">
                     <div className="grid md:grid-cols-3 gap-6 items-center">
                        <div className="relative h-40 md:h-full w-full rounded-md overflow-hidden col-span-1">
                            <Image src={ad.imageUrl} alt={ad.imageHint || ad.companyName} fill className="object-cover" />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                             <Badge variant="secondary" className="text-xs">Sponsored</Badge>
                             <h3 className="text-xl font-bold">{ad.companyName}</h3>
                             <p className="text-muted-foreground">{ad.adCopy}</p>
                        </div>
                     </div>
                </CardContent>
            </Link>
        </Card>
    );
}
