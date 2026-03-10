"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Handshake, Zap, Target, BarChart3, Edit, ArrowRight, CheckCircle2, ShieldCheck, Rocket } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import Image from 'next/image';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import type { HomepageContent } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const benefits = [
    {
        title: "AI-Powered Matchmaking",
        description: "Our intelligence engine maps your unique capabilities to high-intent buyer requirements automatically.",
        icon: Zap,
        color: "text-chart-3",
        bg: "bg-chart-3/10"
    },
    {
        title: "Verified Global Leads",
        description: "Gain direct access to a curated stream of enterprise leads actively seeking your specialized technology solutions.",
        icon: Target,
        color: "text-chart-1",
        bg: "bg-chart-1/10"
    },
    {
        title: "Closed-Loop Sales",
        description: "From initial matching to contract finalization, our platform handles the heavy lifting of the procurement lifecycle.",
        icon: BarChart3,
        color: "text-chart-2",
        bg: "bg-chart-2/10"
    }
];

export default function BecomePartnerPage() {
  const { user, profile } = useUser();
  const firestore = useFirestore();
  const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

  const listingsImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'listingsCreateHeroImage') : null, [firestore]);
  const { data: listingsImageData, isLoading: isLoadingListingsImage } = useDoc<HomepageContent>(listingsImageQuery);

  const defaultListingsImage = {
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop",
    imageHint: "business handshake"
  };
  
  const listingsContent = listingsImageData || defaultListingsImage;

  return (
    <div className="flex flex-col gap-16 max-w-6xl mx-auto pb-24">
      <BackButton />
      
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
                <Handshake className="h-3 w-3" />
                Partner Program
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Scale Your Sales with <span className="text-primary italic">Intelligence</span>.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Letnix is revolutionizing IT procurement. Join our exclusive network of vetted agents and gain access to a high-performance sales engine.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-14 px-8 font-bold">
                    <Link href="/register">Apply to Join <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-8 font-bold border-2">
                    <Link href="/contact">Speak with a Representative</Link>
                </Button>
            </div>
        </div>
        <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border">
            {isLoadingListingsImage ? <Skeleton className="h-full w-full" /> : (
                <Image src={listingsContent.imageUrl} alt="Business Partnership" fill className="object-cover" data-ai-hint={listingsContent.imageHint} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </section>

      {/* Advantage Grid */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tight">The Letnix Advantage</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">We provide the tools and data you need to outperform the market.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((item, i) => (
                <Card key={item.title} className="h-full border-none shadow-md bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", item.bg)}>
                            <item.icon className={cn("h-8 w-8", item.color)} />
                        </div>
                        <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </section>

      {/* Qualifications */}
      <section className="grid lg:grid-cols-2 gap-12 items-center bg-muted/20 p-8 md:p-16 rounded-3xl">
        <div className="space-y-6">
            <h2 className="text-3xl font-black uppercase italic">Who We Work With</h2>
            <p className="text-muted-foreground">We maintain a curated marketplace of high-performing technology experts.</p>
            <ul className="space-y-4">
                {[
                    "Proven track record in IT solutions or telecom",
                    "Commitment to technical excellence and client satisfaction",
                    "Financial stability and industry certifications",
                    "Transparent pricing and response time SLAs"
                ].map((text) => (
                    <li key={text} className="flex items-start gap-3">
                        <CheckCircle2 className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                        <span className="font-medium">{text}</span>
                    </li>
                ))}
            </ul>
        </div>
        <Card className="bg-primary text-primary-foreground border-none shadow-2xl">
            <CardHeader>
                <ShieldCheck className="h-16 w-16 mb-6 opacity-80" />
                <CardTitle className="text-2xl font-bold">Vetting Process</CardTitle>
                <CardDescription className="text-primary-foreground/80">Every partner is rigorously screened to ensure the integrity of our marketplace.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 bg-white/10 rounded-xl">
                    <p className="text-sm font-bold">Step 1: Application Submission</p>
                </div>
                <div className="p-4 bg-white/10 rounded-xl">
                    <p className="text-sm font-bold">Step 2: Technical & Financial Review</p>
                </div>
                <div className="p-4 bg-white/10 rounded-xl">
                    <p className="text-sm font-bold">Step 3: Certification Verification</p>
                </div>
                <div className="p-4 bg-white/10 rounded-xl">
                    <p className="text-sm font-bold">Step 4: Platform Onboarding</p>
                </div>
            </CardContent>
        </Card>
      </section>

      {/* Final Call to Action */}
      <section className="text-center space-y-8">
          <div className="inline-flex items-center justify-center p-6 bg-primary/10 rounded-full mb-4">
            <Rocket className="h-12 w-12 text-primary animate-pulse" />
          </div>
          <h2 className="text-4xl font-black tracking-tight">Accelerate your business today.</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Join the next generation of IT technology agents and close more deals with the power of LetnixAI.</p>
          <div className="flex justify-center pt-4">
            <Button asChild size="lg" className="h-16 px-12 text-lg font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                <Link href="/register">Start Application</Link>
            </Button>
          </div>
      </section>

       {isUserAdmin && (
            <div className="fixed bottom-4 right-24 z-50">
                <Button asChild size="icon" className="h-12 w-12 shadow-2xl">
                    <Link href="/dashboard/admin/homepage">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit Page Content</span>
                    </Link>
                </Button>
            </div>
      )}
    </div>
  );
}
