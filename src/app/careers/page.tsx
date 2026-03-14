
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { Rocket, Zap, Globe, Heart, Users, ArrowRight, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { JobOpening } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const defaultJobs: JobOpening[] = [
    { id: '1', title: "AI Solutions Architect", type: "Full-time", location: "Remote / FL", department: "Engineering" },
    { id: '2', title: "Enterprise Account Executive", type: "Full-time", location: "Global", department: "Sales" },
    { id: '3', title: "Technical Support Engineer", type: "Full-time", location: "Remote", department: "Operations" },
    { id: '4', title: "Product Marketing Manager", type: "Full-time", location: "Remote", department: "Marketing" },
];

export default function CareersPage() {
  const firestore = useFirestore();
  const jobsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'jobOpenings'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: jobsFromDB, isLoading } = useCollection<JobOpening>(jobsQuery);

  const jobs = (jobsFromDB && jobsFromDB.length > 0) ? jobsFromDB : defaultJobs;

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-24">
      <BackButton />
      
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
                <Rocket className="h-3 w-3" />
                Join the Mission
            </div>
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter leading-[1] uppercase italic">
                Build the Future of <span className="text-primary">Procurement</span>.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                We are a team of visionaries, engineers, and strategists redefining how the world sources enterprise technology. Come build with us.
            </p>
            <div className="flex gap-4">
                <Button asChild size="lg" className="h-14 px-8 font-bold shadow-lg shadow-primary/20">
                    <Link href="#open-roles">View Open Roles <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
            </div>
        </div>
        <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl border bg-muted">
            <Image 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop" 
                alt="Letnix Culture" 
                fill 
                className="object-cover"
                data-ai-hint="team office"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        {[
            { icon: Zap, title: "Speed to Impact", desc: "No red tape. We value execution and high-velocity problem solving." },
            { icon: Globe, title: "Remote-First", desc: "We are a global team working from everywhere to connect everything." },
            { icon: Heart, title: "Owner Mindset", desc: "Every employee is an owner with direct stake in our ecosystem's growth." }
        ].map((item) => (
            <Card key={item.title} className="bg-card/50 border-white/5 shadow-xl">
                <CardHeader>
                    <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                        <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold uppercase italic">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </CardContent>
            </Card>
        ))}
      </section>

      <section id="open-roles" className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
            <div className="space-y-1">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter">Open Positions</h2>
                <p className="text-sm text-muted-foreground font-medium">Join our world-class team of technology experts.</p>
            </div>
            <div className="inline-flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-xl border border-white/5">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{jobs.length} Active Openings</span>
            </div>
        </div>

        <div className="grid gap-4">
            {isLoading ? (
                [...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-2xl" />)
            ) : (
                jobs.map((job) => (
                    <Card key={job.id} className="bg-card/30 border-white/5 hover:bg-card/50 transition-colors group">
                        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="space-y-1 text-center sm:text-left">
                                <h3 className="text-xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">{job.title}</h3>
                                <div className="flex items-center justify-center sm:justify-start gap-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                                    <span>{job.department}</span>
                                    <span className="opacity-30">•</span>
                                    <span>{job.location}</span>
                                    <span className="opacity-30">•</span>
                                    <span>{job.type}</span>
                                </div>
                            </div>
                            <Button variant="outline" className="font-black uppercase tracking-widest text-[10px] h-10 px-6 border-white/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                                Apply Now
                            </Button>
                        </CardContent>
                    </Card>
                ))
            )}
        </div>
      </section>

      <Card className="bg-muted/20 border-white/5 overflow-hidden">
        <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12 space-y-6">
                <h2 className="text-2xl font-black uppercase italic">Our Benefits</h2>
                <ul className="space-y-4">
                    {[
                        "Competitive Base + Equity Packages",
                        "Flexible Remote Work Environment",
                        "Unlimited PTO & Mental Health Days",
                        "Health, Dental, & Vision Insurance",
                        "Professional Development Stipend"
                    ].map(benefit => (
                        <li key={benefit} className="flex items-center gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                            <span className="font-medium text-sm">{benefit}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="relative h-full min-h-[300px] bg-black/20">
                <Image 
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1474&auto=format&fit=crop" 
                    alt="Life at Letnix" 
                    fill 
                    className="object-cover grayscale opacity-50"
                    data-ai-hint="happy office"
                />
            </div>
        </div>
      </Card>
    </div>
  );
}
