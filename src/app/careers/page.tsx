'use client';

import { useState, useMemo, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/back-button';
import { Rocket, Zap, Globe, Heart, ArrowRight, CheckCircle2, Loader2, FileText, Search, Filter, ShieldCheck, Users, UploadCloud, Link as LinkIcon, Edit, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase, useUser, useDoc, useStorage } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL, UploadTaskSnapshot } from 'firebase/storage';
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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

const applicationSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  resumeSource: z.enum(['file', 'link']),
  resumeUrl: z.string().optional(),
  resumeStoragePath: z.string().optional(),
  coverLetter: z.string().min(10, 'Cover letter must be at least 10 characters'),
}).refine(data => {
    if (data.resumeSource === 'link') return !!data.resumeUrl && data.resumeUrl.length > 0;
    if (data.resumeSource === 'file') return !!data.resumeStoragePath && data.resumeStoragePath.length > 0;
    return false;
}, {
    message: "Resume asset is required.",
    path: ["resumeSource"]
});

type ApplicationValues = z.infer<typeof applicationSchema>;

function ApplyDialog({ job }: { job: JobOpening }) {
    const { user } = useUser();
    const storage = useStorage();
    const { toast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const [uploadStatus, setUploadStatus] = useState<string>('');
    const [resumeSource, setResumeSource] = useState<'file' | 'link'>('file');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<ApplicationValues>({
        resolver: zodResolver(applicationSchema),
        defaultValues: {
            name: user?.displayName || '',
            email: user?.email || '',
            resumeSource: 'file',
            resumeUrl: '',
            resumeStoragePath: '',
            coverLetter: '',
        }
    });

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !storage || !user) {
            if (!user) toast({ variant: 'destructive', title: 'Session Required', description: 'Log in to initialize upload.' });
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            toast({ variant: 'destructive', title: 'File Too Large', description: 'Resume must be under 10MB.' });
            return;
        }

        setUploadProgress(1);
        setUploadStatus('Handshaking...');
        const storagePath = `resumes/${user.uid}/${crypto.randomUUID()}-${file.name}`;
        const storageRef = ref(storage, storagePath);
        const uploadTask = uploadBytesResumable(storageRef, file);

        const handshakeTimeout = setTimeout(() => {
            if (uploadProgress !== null && uploadProgress <= 1) {
                uploadTask.cancel();
                setUploadProgress(null);
                setUploadStatus('');
                toast({ variant: 'destructive', title: 'Connection Timeout', description: 'Handshake failed. Check your network or identity session.' });
            }
        }, 10000);

        uploadTask.on('state_changed',
            (snapshot: UploadTaskSnapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(Math.max(1, Math.round(progress)));
                if (progress > 0) {
                    clearTimeout(handshakeTimeout);
                    setUploadStatus(progress < 100 ? 'Transferring...' : 'Anchoring...');
                }
            },
            (error) => {
                clearTimeout(handshakeTimeout);
                console.error("Upload error:", error);
                toast({ variant: 'destructive', title: 'Sync Failed', description: error.message });
                setUploadProgress(null);
                setUploadStatus('');
            },
            async () => {
                clearTimeout(handshakeTimeout);
                const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
                form.setValue('resumeUrl', downloadUrl);
                form.setValue('resumeStoragePath', storagePath);
                setUploadProgress(null);
                setUploadStatus('');
                toast({ title: 'Resume Anchored', description: 'Document successfully registered to deployment stream.' });
            }
        );
    };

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
                <Button className="w-full sm:w-auto font-black uppercase tracking-widest text-[10px] h-11 px-8 shadow-lg shadow-primary/20">
                    Apply for this Role
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md rounded-3xl overflow-hidden">
                <DialogHeader>
                    <DialogTitle className="font-black uppercase italic tracking-tight text-2xl">Apply: {job.title}</DialogTitle>
                    <DialogDescription className="font-bold text-[10px] uppercase tracking-widest text-primary/60">
                        Join the Letnix global recruitment stream.
                    </DialogDescription>
                </DialogHeader>
                
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    className="hidden" 
                    accept=".pdf,.doc,.docx" 
                />

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem><FormLabel className="text-[10px] font-black uppercase">Full Name</FormLabel><FormControl><Input placeholder="Jane Doe" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem><FormLabel className="text-[10px] font-black uppercase">Email</FormLabel><FormControl><Input type="email" placeholder="jane@company.com" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                        </div>

                        <div className="space-y-3">
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Resume Specification</FormLabel>
                            
                            <Tabs value={resumeSource} onValueChange={(v) => { setResumeSource(v as 'file' | 'link'); form.setValue('resumeSource', v as 'file' | 'link'); }} className="w-full">
                                <TabsList className="grid grid-cols-2 w-full mb-4 bg-muted/20 rounded-xl p-1">
                                    <TabsTrigger value="file" className="rounded-lg font-bold text-[10px] uppercase tracking-wider h-9"><UploadCloud className="mr-2 h-3.5 w-3.5" /> Hard Drive</TabsTrigger>
                                    <TabsTrigger value="link" className="rounded-lg font-bold text-[10px] uppercase tracking-wider h-9"><LinkIcon className="mr-2 h-3.5 w-3.5" /> LinkedIn/Cloud</TabsTrigger>
                                </TabsList>
                                <TabsContent value="file" className="mt-0">
                                    <div 
                                        className={cn(
                                            "relative border-2 border-dashed rounded-2xl p-6 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer",
                                            form.watch('resumeStoragePath') ? "bg-primary/5 border-primary/30" : "bg-muted/5 border-white/10"
                                        )}
                                        onClick={() => !uploadProgress && fileInputRef.current?.click()}
                                    >
                                        {uploadProgress !== null ? (
                                            <div className="w-full space-y-2">
                                                <Progress value={uploadProgress} className="h-1.5" />
                                                <p className="text-[9px] font-black uppercase text-center text-primary flex items-center justify-center gap-2">
                                                    <Sparkles className="h-3 w-3 animate-pulse" />
                                                    {uploadStatus}: {Math.round(uploadProgress)}%
                                                </p>
                                            </div>
                                        ) : form.watch('resumeStoragePath') ? (
                                            <>
                                                <div className="bg-primary/10 p-2 rounded-lg"><FileText className="h-6 w-6 text-primary" /></div>
                                                <p className="text-[10px] font-bold text-primary uppercase">Resume Attached Successfully</p>
                                                <p className="text-[8px] font-black text-muted-foreground uppercase">Click to replace file</p>
                                            </>
                                        ) : (
                                            <>
                                                <UploadCloud className="h-8 w-8 text-muted-foreground/30" />
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase text-center">Click to browse your hard drive</p>
                                                <p className="text-[8px] font-black text-muted-foreground/40 uppercase">PDF or DOCX preferred</p>
                                            </>
                                        )}
                                    </div>
                                </TabsContent>
                                <TabsContent value="link" className="mt-0">
                                    <FormField control={form.control} name="resumeUrl" render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <div className="relative">
                                                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" />
                                                    <Input placeholder="https://linkedin.com/in/yourprofile" className="pl-10 h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} />
                                                </div>
                                            </FormControl>
                                            <FormDescription className="text-[9px] font-bold uppercase tracking-widest pt-1">Provide a link to your LinkedIn profile or a public Dropbox/Drive file.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </TabsContent>
                            </Tabs>
                        </div>

                        <FormField control={form.control} name="coverLetter" render={({ field }) => (
                            <FormItem><FormLabel className="text-[10px] font-black uppercase">Statement of Interest</FormLabel><FormControl><Textarea placeholder="Why Letnix?" className="min-h-[80px] resize-none" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        
                        <DialogFooter className="pt-4">
                            <Button type="submit" disabled={isSubmitting || !!uploadProgress} className="w-full font-black uppercase tracking-widest text-xs h-14 shadow-xl shadow-primary/20">
                                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Rocket className="mr-2 h-4 w-4" />}
                                Submit to Registry
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

const benefits = [
    { title: "Global Impact", desc: "Redefining how the world sources critical infrastructure.", icon: Globe, color: "text-chart-1", bg: "bg-chart-1/10" },
    { title: "AI-First Culture", desc: "Work with cutting-edge GenAI and predictive matching engines.", icon: Zap, color: "text-chart-2", bg: "bg-chart-2/10" },
    { title: "Health & Vitality", desc: "Comprehensive global wellness packages and flexible remote-first policy.", icon: Heart, color: "text-chart-3", bg: "bg-chart-3/10" },
    { title: "Growth Velocity", desc: "Rapid advancement paths in a high-growth scale-up environment.", icon: Rocket, color: "text-chart-4", bg: "bg-chart-4/10" }
];

export default function CareersPage() {
  const { user, profile } = useUser();
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  
  const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

  const headerQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'careersHeader') : null), [firestore]);
  const { data: headerData } = useDoc<HomepageContent>(headerQuery);

  const jobsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'jobOpenings'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: jobsFromDB, isLoading } = useCollection<JobOpening>(jobsQuery);

  const sampleJobs: JobOpening[] = [
    {
        id: 'sample-1',
        title: "Senior Infrastructure Architect",
        department: "Engineering",
        location: "Remote (Global)",
        type: "Full-time",
        description: "We are seeking a visionary architect to lead the design of our next-gen IT procurement engine. You will be responsible for scaling our distributed systems and integrating multi-cloud infrastructure solutions.",
        createdAt: new Date()
    },
    {
        id: 'sample-2',
        title: "Enterprise Account Executive",
        department: "Sales",
        location: "New York, NY",
        type: "Full-time",
        description: "Drive growth by connecting Fortune 500 decision-makers with the Letnix ecosystem. You should have a proven track record in high-stakes technology sales and a deep understanding of the SaaS procurement landscape.",
        createdAt: new Date()
    },
    {
        id: 'sample-3',
        title: "Technical Support Specialist",
        department: "Support",
        location: "London, UK",
        type: "Contract",
        description: "Provide white-glove technical assistance to our enterprise buyers. You will troubleshoot platform integrations, manage service requests, and ensure a seamless post-purchase experience.",
        createdAt: new Date()
    }
  ];

  const jobs = useMemo(() => {
      if (isLoading) return [];
      if (!jobsFromDB || jobsFromDB.length === 0) return sampleJobs;
      return jobsFromDB;
  }, [jobsFromDB, isLoading]);

  const filteredJobs = useMemo(() => {
      return jobs.filter(job => {
          const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || (job.location && job.location.toLowerCase().includes(searchTerm.toLowerCase()));
          const matchesDept = selectedDept === 'all' || job.department === selectedDept;
          return matchesSearch && matchesDept;
      });
  }, [jobs, searchTerm, selectedDept]);

  const departments = useMemo(() => {
      const depts = new Set(jobs.map(j => j.department));
      return ['all', ...Array.from(depts)];
  }, [jobs]);

  const headline = headerData?.headline || "Build the Future of Procurement.";
  const subheadline = headerData?.subheadline || "Join a team of visionaries, engineers, and strategists redefining enterprise technology sourcing.";

  return (
    <div className="max-w-6xl mx-auto space-y-24 pb-32 px-4 sm:px-0">
      <BackButton />
      
      <section className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] shadow-inner border border-primary/5">
                <Rocket className="h-4 w-4" />
                Join the Registry
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] uppercase italic">
                {headline.includes('Procurement') ? (
                    <>Build the Future of <span className="text-primary">Procurement</span>.</>
                ) : headline}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl font-medium">
                {subheadline}
            </p>
            <div className="flex gap-4">
                <Button asChild size="lg" className="h-16 px-10 font-black uppercase tracking-widest text-xs shadow-2xl shadow-primary/30 rounded-2xl">
                    <Link href="#open-roles">View Open Roles <ArrowRight className="ml-3 h-5 w-5" /></Link>
                </Button>
            </div>
        </div>
        <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white bg-muted ring-1 ring-black/5">
            <Image 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop" 
                alt="Letnix Culture" 
                fill 
                className="object-cover"
                data-ai-hint="team office"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 right-10">
                <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-2xl">
                    <p className="text-white text-lg font-bold italic leading-tight">"We don't just build software; we build the intelligence that connects global ecosystems."</p>
                    <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mt-4">Letnix Leadership Vision</p>
                </div>
            </div>
        </div>
      </section>

      <section className="space-y-12">
          <div className="text-center space-y-4">
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">The Letnix Advantage</h2>
              <p className="text-muted-foreground font-bold uppercase tracking-widest text-xs">A world-class environment for technical and strategic excellence.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, i) => (
                  <Card key={i} className="border-none shadow-xl bg-card/50 hover:bg-card transition-colors rounded-3xl overflow-hidden group">
                      <CardHeader>
                          <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", benefit.bg)}>
                              <benefit.icon className={cn("h-7 w-7", benefit.color)} />
                          </div>
                          <CardTitle className="text-lg font-bold uppercase italic tracking-tight">{benefit.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <p className="text-xs text-muted-foreground leading-relaxed font-semibold">{benefit.desc}</p>
                      </CardContent>
                  </Card>
              ))}
          </div>
      </section>

      <section id="open-roles" className="space-y-10 pt-12 border-t border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
            <div className="space-y-2">
                <h2 className="text-4xl font-black uppercase italic tracking-tighter">Open Opportunities</h2>
                <div className="flex items-center gap-3">
                    <Badge variant="outline" className="h-7 px-4 font-black uppercase text-[10px] tracking-widest border-primary/20 bg-primary/5 text-primary">
                        {isLoading ? "Syncing..." : `${filteredJobs.length} Positions Available`}
                    </Badge>
                </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                <div className="relative flex-grow sm:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" />
                    <Input 
                        placeholder="Search roles or locations..." 
                        className="pl-11 h-14 bg-muted/20 border-none ring-1 ring-white/10 focus-visible:ring-primary text-xs font-bold uppercase tracking-widest"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Select value={selectedDept} onValueChange={setSelectedDept}>
                    <SelectTrigger className="h-14 w-full sm:w-48 bg-muted/20 border-none ring-1 ring-white/10 text-[10px] font-black uppercase tracking-widest">
                        <Filter className="mr-2 h-3.5 w-3.5 opacity-50" />
                        <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                        {departments.map(dept => (
                            <SelectItem key={dept} value={dept} className="text-xs font-bold uppercase tracking-wider">{dept === 'all' ? "All Departments" : dept}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>

        <div className="grid gap-6">
            {isLoading ? (
                [...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-3xl" />)
            ) : filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                    <Card key={job.id} className="bg-card/30 border-white/5 hover:bg-card/50 transition-all group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl">
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1" className="border-none">
                                <div className="px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-8">
                                    <div className="space-y-2 text-center sm:text-left flex-1">
                                        <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-primary transition-colors leading-none">{job.title}</h3>
                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2">
                                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
                                                <Users className="h-3 w-3" />
                                                <span>{job.department}</span>
                                            </div>
                                            <span className="opacity-20">•</span>
                                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground">
                                                <Globe className="h-3 w-3" />
                                                <span>{job.location}</span>
                                            </div>
                                            <span className="opacity-20">•</span>
                                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-primary">
                                                <ShieldCheck className="h-3 w-3" />
                                                <span>{job.type}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <AccordionTrigger className="hover:no-underline font-black uppercase text-[10px] tracking-widest text-muted-foreground/60 h-11 px-6 border border-white/10 rounded-xl hover:bg-white/5 transition-all">
                                            Role Details
                                        </AccordionTrigger>
                                        <ApplyDialog job={job} />
                                    </div>
                                </div>
                                <AccordionContent className="px-8 pb-10">
                                    <div className="grid lg:grid-cols-3 gap-12 pt-6 border-t border-white/5">
                                        <div className="lg:col-span-2 space-y-6">
                                            <h4 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                                <FileText className="h-4 w-4" />
                                                Role Specification
                                            </h4>
                                            <div className="prose prose-sm prose-invert max-w-none">
                                                <p className="text-muted-foreground text-base leading-relaxed font-medium">
                                                    {job.description || "As a key member of the Letnix team, you will contribute to the growth and refinement of our global IT marketplace."}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="space-y-6 bg-muted/20 p-8 rounded-3xl border border-white/5">
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Candidate Alignment</h4>
                                            <ul className="space-y-4">
                                                {[
                                                    "Industry expertise in IT or Telecom",
                                                    "Proven growth track record",
                                                    "Strategic critical thinking",
                                                    "Collaborative DNA"
                                                ].map((req, idx) => (
                                                    <li key={idx} className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                                                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                                        {req}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </Card>
                ))
            ) : (
                <div className="py-24 text-center space-y-8 bg-muted/10 rounded-[3rem] border border-dashed border-white/10">
                    <div className="bg-muted/20 p-8 rounded-full w-fit mx-auto ring-8 ring-muted/5">
                        <Search className="h-14 w-14 text-muted-foreground opacity-20" />
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-3xl font-black uppercase italic text-muted-foreground/40 tracking-tighter">Zero Roles Discovered</h3>
                        <p className="text-sm text-muted-foreground max-w-xs mx-auto font-semibold uppercase tracking-widest leading-relaxed">Modify your search filters or check back shortly for new registry entries.</p>
                    </div>
                    <Button variant="outline" onClick={() => { setSearchTerm(''); setSelectedDept('all'); }} className="font-black uppercase tracking-widest text-xs h-12 px-10 border-white/10 hover:bg-white/5">Reset Job Filters</Button>
                </div>
            )}
        </div>
      </section>

      <section className="bg-primary p-12 md:p-24 rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10"><Users className="h-64 w-64 text-white" /></div>
          <div className="relative z-10 max-w-3xl space-y-8">
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none">Don't see the right role?</h2>
              <p className="text-white/80 text-xl font-medium leading-relaxed">We are always scouting for elite talent in technology architecture, enterprise sales, and AI engineering. Reach out directly to join our talent database.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild variant="secondary" size="lg" className="h-16 px-10 font-black uppercase tracking-widest text-xs shadow-xl">
                      <Link href="/contact">Join Talent Database</Link>
                  </Button>
                  <Button asChild variant="ghost" size="lg" className="h-16 px-10 font-black uppercase tracking-widest text-xs text-white hover:bg-white/10">
                      <Link href="/about">Our Vision <ArrowRight className="ml-3 h-5 w-5" /></Link>
                  </Button>
              </div>
          </div>
      </section>

      {isUserAdmin && (
        <div className="fixed bottom-4 right-4 md:right-24 z-50">
            <Button asChild size="icon" className="h-12 w-12 rounded-full shadow-2xl border-2 bg-white">
                <Link href="/dashboard/admin/homepage">
                    <Edit className="h-5 w-5 text-primary" />
                    <span className="sr-only">Edit Careers</span>
                </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
