'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { Rocket, Zap, Globe, Heart, ArrowRight, CheckCircle2, Sparkles, Loader2, FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase, useUser, useDoc } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import type { JobOpening, HomepageContent } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { submitJobApplication } from '@/app/actions/career-actions';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const applicationSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  resumeUrl: z.string().url('Please provide a link to your resume (Drive, Dropbox, etc.)'),
  coverLetter: z.string().min(10, 'Cover letter must be at least 10 characters'),
});

type ApplicationValues = z.infer<typeof applicationSchema>;

function ApplyDialog({ job }: { job: JobOpening }) {
    const { user } = useUser();
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<ApplicationValues>({
        resolver: zodResolver(applicationSchema),
        defaultValues: {
            name: user?.displayName || '',
            email: user?.email || '',
            resumeUrl: '',
            coverLetter: '',
        }
    });

    const onSubmit = async (values: ApplicationValues) => {
        if (!user) {
            toast({ variant: 'destructive', title: 'Authentication Required', description: 'Please log in to apply.' });
            return;
        }
        setIsSubmitting(true);
        const result = await submitJobApplication({
            ...values,
            jobId: job.id,
            jobTitle: job.title,
            applicantUid: user.uid
        });

        if (result.success) {
            toast({ title: 'Application Sent!', description: `You have successfully applied for ${job.title}. A confirmation has been registered.` });
            setIsOpen(false);
            form.reset();
        } else {
            toast({ variant: 'destructive', title: 'Submission Failed', description: result.error });
        }
        setIsSubmitting(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="font-black uppercase tracking-widest text-[10px] h-10 px-6 border-white/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                    Apply Now
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rounded-3xl">
                <DialogHeader>
                    <DialogTitle className="font-black uppercase italic tracking-tight">Apply for {job.title}</DialogTitle>
                    <DialogDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60">
                        Join our mission at Letnix Global.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem><FormLabel className="text-[10px] font-black uppercase">Your Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel className="text-[10px] font-black uppercase">Contact Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="resumeUrl" render={({ field }) => (
                            <FormItem><FormLabel className="text-[10px] font-black uppercase">Resume Link (PDF/URL)</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="coverLetter" render={({ field }) => (
                            <FormItem><FormLabel className="text-[10px] font-black uppercase">Cover Letter / Intro</FormLabel><FormControl><Textarea className="min-h-[100px]" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <DialogFooter className="pt-4">
                            <Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-xs h-12 shadow-xl shadow-primary/20">
                                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Submit Application"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

const defaultJobs: JobOpening[] = [
    { id: '1', title: "AI Solutions Architect", type: "Full-time", location: "Remote / FL", department: "Engineering" },
    { id: '2', title: "Enterprise Account Executive", type: "Full-time", location: "Global", department: "Sales" },
    { id: '3', title: "Technical Support Engineer", type: "Full-time", location: "Remote", department: "Operations" },
];

export default function CareersPage() {
  const firestore = useFirestore();
  
  // Fetch Careers Header Content
  const headerQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'careersHeader') : null), [firestore]);
  const { data: headerData } = useDoc<HomepageContent>(headerQuery);

  const jobsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'jobOpenings'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: jobsFromDB, isLoading } = useCollection<JobOpening>(jobsQuery);

  const jobs = (jobsFromDB && jobsFromDB.length > 0) ? jobsFromDB : defaultJobs;

  const headline = headerData?.headline || "Build the Future of Procurement.";
  const subheadline = headerData?.subheadline || "We are a team of visionaries, engineers, and strategists redefining how the world sources enterprise technology.";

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
                {headline.includes('Procurement') ? (
                    <>Build the Future of <span className="text-primary">Procurement</span>.</>
                ) : headline}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl font-medium">
                {subheadline}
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
                            <ApplyDialog job={job} />
                        </CardContent>
                    </Card>
                ))
            )}
        </div>
      </section>
    </div>
  );
}
