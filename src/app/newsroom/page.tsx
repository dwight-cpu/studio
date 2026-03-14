'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { Newspaper, Megaphone, Calendar, ArrowRight, Download, Link as LinkIcon, Edit } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { useFirestore, useCollection, useMemoFirebase, useDoc, useUser } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import type { PressRelease, HomepageContent } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const defaultReleases: PressRelease[] = [
    {
        id: '1',
        title: "Letnix Announces $50M Series B Funding to Accelerate AI Procurement Engine",
        date: "Nov 12, 2024",
        category: "Corporate",
        excerpt: "The latest funding round will drive expansion into EMEA markets and further R&D into autonomous service matching.",
        imageUrl: "https://picsum.photos/seed/news1/600/400"
    },
    {
        id: '2',
        title: "Strategic Partnership with Cisco Meraki Simplifies Edge Infrastructure Sourcing",
        date: "Oct 28, 2024",
        category: "Partnership",
        excerpt: "New integration allows enterprise buyers to instantly quote Meraki hardware through the Letnix marketplace.",
        imageUrl: "https://picsum.photos/seed/news2/600/400"
    }
];

export default function NewsroomPage() {
  const { user, profile } = useUser();
  const firestore = useFirestore();
  const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

  // Fetch Newsroom Header Content
  const headerQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'newsroomHeader') : null), [firestore]);
  const { data: headerData } = useDoc<HomepageContent>(headerQuery);

  const newsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'pressReleases'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: newsFromDB, isLoading } = useCollection<PressRelease>(newsQuery);

  const news = (newsFromDB && newsFromDB.length > 0) ? newsFromDB : defaultReleases;

  const headline = headerData?.headline || "Newsroom";
  const subheadline = headerData?.subheadline || "The latest corporate announcements, media assets, and vision.";

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
      <BackButton />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-2xl shadow-inner">
                <Newspaper className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-black tracking-tight uppercase italic leading-none mb-1">{headline}</h1>
                <p className="text-muted-foreground text-sm font-semibold tracking-wide">{subheadline}</p>
            </div>
        </div>
        <Button variant="outline" className="font-black uppercase tracking-widest text-[10px] h-11 px-6 border-white/10">
            <Download className="mr-2 h-3.5 w-3.5" /> Media Kit
        </Button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
            {isLoading ? (
                [...Array(2)].map((_, i) => <Skeleton key={i} className="h-48 w-full rounded-2xl" />)
            ) : (
                news.map((release, i) => (
                    <Card key={release.id} className="bg-card/30 border-white/5 overflow-hidden group">
                        <div className="grid sm:grid-cols-3">
                            <div className="relative aspect-video sm:aspect-auto sm:h-full bg-muted">
                                <Image 
                                    src={release.imageUrl || `https://picsum.photos/seed/news${i}/600/400`} 
                                    alt={release.title} 
                                    fill 
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    data-ai-hint="news technology"
                                />
                            </div>
                            <div className="sm:col-span-2 p-6 sm:p-8 space-y-4">
                                <div className="flex items-center justify-between">
                                    <Badge variant="secondary" className="text-[9px] font-black uppercase tracking-widest px-2.5 h-5">{release.category}</Badge>
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1.5">
                                        <Calendar className="h-3 w-3" /> {release.date}
                                    </span>
                                </div>
                                <h2 className="text-xl font-black uppercase tracking-tight group-hover:text-primary transition-colors leading-tight">{release.title}</h2>
                                <p className="text-sm text-muted-foreground font-medium leading-relaxed italic">&quot;{release.excerpt}&quot;</p>
                                <Button variant="ghost" className="p-0 h-auto font-black uppercase tracking-widest text-[10px] text-primary hover:bg-transparent">
                                    Read Full Release <ArrowRight className="ml-2 h-3 w-3" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))
            )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
            <Card className="bg-card/50 border-white/5">
                <CardHeader>
                    <CardTitle className="text-xs font-black uppercase tracking-[0.2em]">Media Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {[
                        { label: "Company Fact Sheet", size: "1.2 MB" },
                        { label: "Logo & Brand Assets", size: "15.4 MB" },
                        { label: "Executive Headshots", size: "42.1 MB" }
                    ].map(asset => (
                        <div key={asset.label} className="flex items-center justify-between p-3 rounded-xl bg-background border border-white/5 group hover:border-primary/30 transition-colors">
                            <div className="flex items-center gap-3">
                                <Download className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                                <div>
                                    <p className="text-[10px] font-black uppercase leading-none">{asset.label}</p>
                                    <p className="text-[8px] font-bold text-muted-foreground/60 uppercase mt-1">{asset.size}</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100"><LinkIcon className="h-3 w-3" /></Button>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground border-none shadow-2xl">
                <CardHeader>
                    <Megaphone className="h-8 w-8 mb-2 opacity-80" />
                    <CardTitle className="text-lg font-black uppercase italic">Press Inquiry</CardTitle>
                    <CardDescription className="text-primary-foreground/80">Connect with our communications team for interviews and data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm font-bold">press@letnix.com</p>
                    <p className="text-xs opacity-60 mt-1">Typical response time: 2 hours</p>
                </CardContent>
            </Card>
        </aside>
      </div>

      {isUserAdmin && (
        <div className="fixed bottom-4 right-4 md:right-24 z-50">
            <Button asChild size="icon" className="h-12 w-12 rounded-full shadow-2xl border-2 bg-white">
                <Link href="/dashboard/admin/homepage">
                    <Edit className="h-5 w-5 text-primary" />
                    <span className="sr-only">Edit News</span>
                </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
