'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';
import { 
  Loader2, 
  PlusCircle, 
  Edit, 
  Trash2, 
  Image as ImageIcon, 
  Link as LinkIcon, 
  Star, 
  Layers, 
  Sparkles, 
  Monitor, 
  Quote, 
  Users, 
  Network, 
  X, 
  BadgeCheck, 
  Type, 
  Briefcase, 
  Newspaper, 
  PieChart, 
  FileText,
  LayoutTemplate,
  CheckCircle2,
  Database,
  MessageSquare,
  Megaphone,
  Mail,
  UploadCloud,
  Search,
  Building,
  Navigation,
  Globe,
  Eye,
  EyeOff,
  ShieldCheck,
  RefreshCcw,
  Home,
  Video,
  Settings2,
  ArrowRight
} from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase, useDoc, errorEmitter, FirestorePermissionError, useStorage } from '@/firebase';
import { collection, query, orderBy, doc, writeBatch, getDocs, setDoc, deleteDoc, serverTimestamp, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import type { Testimonial, HomepageFeaturedCategory, HomepageContent, LeadershipMember, JobOpening, PressRelease, InvestorReport, NavigationItem } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';
import { categoryIconMap } from '@/lib/category-icons';
import { defaultTestimonials } from '@/lib/homepage-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { rawProviderData, allGeneratedServices } from '@/lib/providers';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

const testimonialSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  testimonial: z.string().min(10, 'Testimonial must be at least 10 characters'),
  avatar: z.string().url('Must be a valid URL'),
  imageHint: z.string().optional(),
});

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

const leadershipSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  bio: z.string().min(10, 'Bio must be at least 10 characters'),
  imageUrl: z.string().url('Must be a valid URL'),
  imageHint: z.string().optional(),
  order: z.number().int(),
});

type LeadershipFormValues = z.infer<typeof leadershipSchema>;

const jobOpeningSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, "Job title is required."),
  description: z.string().optional(),
  department: z.string().min(2, "Department is required."),
  location: z.string().min(2, "Location is required."),
  type: z.enum(["Full-time", "Part-time", "Contract"]),
});

type JobOpeningFormValues = z.infer<typeof jobOpeningSchema>;

const pressReleaseSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(5, "Title is required."),
  date: z.string().min(1, "Date is required."),
  category: z.enum(["Corporate", "Partnership", "Award"]),
  excerpt: z.string().min(10, "Excerpt is required."),
  imageUrl: z.string().url("Valid image URL required."),
});

type PressReleaseFormValues = z.infer<typeof pressReleaseSchema>;

const investorReportSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, "Title is required."),
  date: z.string().min(1, "Date is required."),
  type: z.enum(["Earnings", "Annual Report", "Fact Sheet", "Presentation"]),
  downloadUrl: z.string().url("Valid download URL required."),
  size: z.string().optional(),
});

type InvestorReportFormValues = z.infer<typeof investorReportSchema>;

const navItemSchema = z.object({
  id: z.string().optional(),
  label: z.string().min(1, "Label is required."),
  href: z.string().min(1, "Destination is required."),
  icon: z.string().min(1, "Icon name is required."),
  order: z.number().int(),
  section: z.enum(["Marketplace", "Dashboard", "Corporate", "Resources", "Admin"]),
  isActive: z.boolean(),
});

type NavItemFormValues = z.infer<typeof navItemSchema>;

const socialLinkSchema = z.object({
    icon: z.string().min(1, "Icon required"),
    href: z.string().min(1, "URL required"),
    label: z.string().min(1, "Label required")
});

const footerContentSchema = z.object({
  description: z.string().min(10, "Description is required."),
  tagline: z.string().min(5, "Tagline is required."),
  copyright: z.string().min(5, "Copyright text is required."),
  logoType: z.enum(['letter', 'image']).default('letter'),
  logoLetter: z.string().max(2).optional(),
  imageUrl: z.string().url('Must be a valid URL.').optional().or(z.literal('')),
  socialLinks: z.array(socialLinkSchema).optional(),
});

type FooterContentFormValues = z.infer<typeof footerContentSchema>;

const taxonomySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Category name is required."),
  companies: z.array(z.string()).min(1, "At least one partner must be registered."),
});

type TaxonomyFormValues = z.infer<typeof taxonomySchema>;

const allCategories = Object.keys(categoryDetails).sort();

const homepageContentSchema = z.object({
  id: z.string().min(1),
  imageUrl: z.string().url('Must be a valid URL.').optional().or(z.literal('')),
  imageHint: z.string().optional(),
  headline: z.string().optional(),
  subheadline: z.string().optional(),
});

type HomepageContentFormValues = z.infer<typeof homepageContentSchema>;

function FooterManager() {
    const { toast } = useToast();
    const firestore = useFirestore();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const footerDoc = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'footer') : null, [firestore]);
    const { data: footerData } = useDoc<HomepageContent>(footerDoc);

    const form = useForm<FooterContentFormValues>({
        resolver: zodResolver(footerContentSchema),
        defaultValues: {
            description: "Delivering verified technical excellence through AI-driven procurement and secure ecosystem matchmaking.",
            tagline: "Global Infrastructure",
            copyright: "Letnix Global Marketplace. All rights reserved.",
            logoType: 'letter',
            logoLetter: 'L',
            imageUrl: '',
            socialLinks: [
                { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
                { icon: 'Twitter', href: '#', label: 'Twitter' },
                { icon: 'Facebook', href: '#', label: 'Facebook' },
                { icon: 'Youtube', href: '#', label: 'YouTube' }
            ]
        },
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "socialLinks"
    });
    
    useEffect(() => {
        if (footerData) {
            form.reset({
                description: footerData.description || "Delivering verified technical excellence through AI-driven procurement and secure ecosystem matchmaking.",
                tagline: footerData.tagline || "Global Infrastructure",
                copyright: footerData.copyright || "Letnix Global Marketplace. All rights reserved.",
                logoType: footerData.logoType || 'letter',
                logoLetter: footerData.logoLetter || 'L',
                imageUrl: footerData.imageUrl || '',
                socialLinks: footerData.socialLinks || [
                    { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
                    { icon: 'Twitter', href: '#', label: 'Twitter' },
                    { icon: 'Facebook', href: '#', label: 'Facebook' },
                    { icon: 'Youtube', href: '#', label: 'YouTube' }
                ]
            });
        }
    }, [footerData, form]);

    const onSubmit = async (values: FooterContentFormValues) => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docRef = doc(firestore, 'homepageContent', 'footer');
        
        setDoc(docRef, { ...values, updatedAt: serverTimestamp() }, { merge: true })
            .then(() => toast({ title: 'Footer Synchronized' }))
            .catch(e => {
                console.error("Footer sync failed:", e);
                errorEmitter.emit('permission-error', new FirestorePermissionError({ path: docRef.path, operation: 'update', requestResourceData: values }));
            })
            .finally(() => setIsSubmitting(false));
    };

    const seedFooterDefaults = async () => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docRef = doc(firestore, 'homepageContent', 'footer');
        const defaults = {
            description: "Delivering verified technical excellence through AI-driven procurement and secure ecosystem matchmaking.",
            tagline: "Global Infrastructure",
            copyright: "Letnix Global Marketplace. All rights reserved.",
            logoType: 'letter',
            logoLetter: 'L',
            socialLinks: [
                { icon: 'Linkedin', href: '#', label: 'LinkedIn' },
                { icon: 'Twitter', href: '#', label: 'Twitter' },
                { icon: 'Facebook', href: '#', label: 'Facebook' },
                { icon: 'Youtube', href: '#', label: 'YouTube' }
            ],
            updatedAt: serverTimestamp()
        };
        
        setDoc(docRef, defaults, { merge: true })
            .then(() => {
                toast({ title: 'Defaults Applied', description: 'Standard footer configuration restored.' });
                form.reset(defaults);
            })
            .finally(() => setIsSubmitting(false));
    };

    return (
        <Card className="border-none shadow-xl bg-card/50">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <CardTitle className="text-lg font-black uppercase italic">Footer Orchestration</CardTitle>
                    <CardDescription className="text-xs font-bold uppercase tracking-widest text-primary/60">Manage global branding and social integrations.</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={seedFooterDefaults} disabled={isSubmitting} className="font-bold uppercase tracking-widest text-[9px] h-8 px-3 hover:bg-primary/10 shrink-0">
                    <RefreshCcw className="mr-1.5 h-3 w-3" /> Restore Standard
                </Button>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                        {/* 1. Branding Anchor */}
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 flex items-center gap-2 border-b pb-2">
                                <Monitor className="h-3 w-3" /> 1. Visual Anchor
                            </h3>
                            <div className="grid md:grid-cols-2 gap-8">
                                <FormField control={form.control} name="logoType" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase text-muted-foreground">Identity Type</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl><SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10"><SelectValue /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="letter">Stylized Letter</SelectItem>
                                                <SelectItem value="image">Corporate Image URL</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                {form.watch('logoType') === 'letter' ? (
                                    <FormField control={form.control} name="logoLetter" render={({ field }) => (
                                        <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Lettermark (1-2 chars)</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10 text-center font-black text-xl" maxLength={2} {...field} /></FormControl></FormItem>
                                    )} />
                                ) : (
                                    <FormField control={form.control} name="imageUrl" render={({ field }) => (
                                        <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Logo Asset URL</FormLabel><FormControl><Input placeholder="https://..." className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                                    )} />
                                )}
                            </div>
                        </div>

                        {/* 2. Narrative Content */}
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 flex items-center gap-2 border-b pb-2">
                                <Type className="h-3 w-3" /> 2. Narrative Assets
                            </h3>
                            <div className="grid gap-6">
                                <FormField control={form.control} name="tagline" render={({ field }) => (
                                    <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Global Tagline</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name="description" render={({ field }) => (
                                    <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Corporate Description</FormLabel><FormControl><Textarea className="min-h-[100px] bg-muted/20 border-none ring-1 ring-white/10 resize-none leading-relaxed" {...field} /></FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name="copyright" render={({ field }) => (
                                    <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Copyright Standard</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                                )} />
                            </div>
                        </div>

                        {/* 3. Social Registry */}
                        <div className="space-y-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60 flex items-center gap-2 border-b pb-2">
                                <LinkIcon className="h-3 w-3" /> 3. Social Connectivity Registry
                            </h3>
                            <div className="grid gap-4">
                                {fields.map((field, index) => (
                                    <Card key={field.id} className="bg-muted/10 border-white/5 shadow-sm overflow-hidden">
                                        <CardContent className="p-4 flex flex-col sm:flex-row items-end gap-4">
                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                                                <FormField control={form.control} name={`socialLinks.${index}.label`} render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-bold uppercase opacity-60">Label</FormLabel><FormControl><Input className="h-10 bg-white" {...field} /></FormControl></FormItem>
                                                )} />
                                                <FormField control={form.control} name={`socialLinks.${index}.icon`} render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-bold uppercase opacity-60">Icon</FormLabel>
                                                        <Select onValueChange={field.onChange} value={field.value}>
                                                            <FormControl><SelectTrigger className="h-10 bg-white"><SelectValue /></SelectTrigger></FormControl>
                                                            <SelectContent className="max-h-[300px]">
                                                                {Object.keys(categoryIconMap).sort().map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                                                            </SelectContent>
                                                        </Select>
                                                    </FormItem>
                                                )} />
                                                <FormField control={form.control} name={`socialLinks.${index}.href`} render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-bold uppercase opacity-60">Destination URL</FormLabel><FormControl><Input className="h-10 bg-white" {...field} /></FormControl></FormItem>
                                                )} />
                                            </div>
                                            <Button type="button" variant="ghost" size="icon" className="h-10 w-10 text-destructive hover:bg-destructive/10 shrink-0" onClick={() => remove(index)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                                <Button type="button" variant="outline" onClick={() => append({ icon: 'Globe', href: '#', label: 'New Link' })} className="h-12 border-dashed border-2 hover:bg-primary/5 font-bold uppercase text-[10px] tracking-widest text-primary">
                                    <PlusCircle className="mr-2 h-4 w-4" /> Add Social Integration
                                </Button>
                            </div>
                        </div>

                        <Separator className="opacity-50" />

                        <Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-xs h-16 shadow-2xl shadow-primary/30 rounded-2xl">
                            {isSubmitting ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : <ShieldCheck className="mr-3 h-5 w-5" />}
                            Sync Global Footer Records
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}

function NavigationManager() {
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingItem, setEditingItem] = useState<NavigationItem | null>(null);

    const navQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'navigationMenu'), orderBy('order')) : null), [firestore]);
    const { data: navItems, isLoading } = useCollection<NavigationItem>(navQuery);

    const form = useForm<NavItemFormValues>({
        resolver: zodResolver(navItemSchema),
        defaultValues: { label: '', href: '', icon: 'Globe', order: 0, section: 'Marketplace', isActive: true }
    });

    const handleOpenDialog = (item: NavigationItem | null = null) => {
        setEditingItem(item);
        if (item) form.reset(item);
        else form.reset({ label: '', href: '', icon: 'Globe', order: (navItems?.length || 0) + 1, section: 'Marketplace', isActive: true });
        setIsDialogOpen(true);
    };

    const handleFormSubmit = async (values: NavItemFormValues) => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docId = values.id || values.label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const docRef = doc(firestore, 'navigationMenu', docId);
        
        setDoc(docRef, { ...values, id: docId }, { merge: true })
            .then(() => {
                toast({ title: editingItem ? 'Link Updated' : 'Link Registered' });
                setIsDialogOpen(false);
            })
            .catch(e => {
                console.error("Nav sync failed:", e);
                errorEmitter.emit('permission-error', new FirestorePermissionError({ path: docRef.path, operation: 'write', requestResourceData: values }));
            })
            .finally(() => setIsSubmitting(false));
    };

    const handleDelete = async (id: string) => {
        if (!firestore || !confirm('Permanently remove this navigation anchor?')) return;
        const docRef = doc(firestore, 'navigationMenu', id);
        deleteDoc(docRef).then(() => toast({ title: 'Anchor Purged' }));
    };

    const seedNavDefaults = async () => {
        if (!firestore) return;
        setIsSubmitting(true);
        try {
            const batch = writeBatch(firestore);
            const defaults = [
                { id: 'home', label: 'Home', href: '/', icon: 'Home', order: 1, section: 'Marketplace', isActive: true },
                { id: 'find-providers', label: 'Find Providers', href: '/match', icon: 'Sparkles', order: 2, section: 'Marketplace', isActive: true },
                { id: 'marketplace', label: 'Marketplace', href: '/commerce', icon: 'ShoppingCart', order: 3, section: 'Marketplace', isActive: true },
                { id: 'product-demos', label: 'Product Demos', href: '/demos', icon: 'Video', order: 4, section: 'Marketplace', isActive: true },
                { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard', order: 5, section: 'Dashboard', isActive: true },
                { id: 'my-orders', label: 'My Orders', href: '/dashboard/orders', icon: 'ShoppingCart', order: 6, section: 'Dashboard', isActive: true },
                { id: 'messages', label: 'Messages', href: '/dashboard/messages', icon: 'MessageSquare', order: 7, section: 'Dashboard', isActive: true },
                { id: 'documents', label: 'Documents', href: '/dashboard/documents', icon: 'FileText', order: 8, section: 'Dashboard', isActive: true }
            ];

            defaults.forEach(item => {
                const docRef = doc(firestore, 'navigationMenu', item.id);
                batch.set(docRef, item, { merge: true });
            });

            await batch.commit();
            toast({ title: 'Navigation Defaults Seeded', description: 'Core system links have been registered.' });
        } catch (e) {
            console.error("Seeding failed:", e);
            toast({ variant: 'destructive', title: 'Sync Error', description: 'Check your admin permissions.' });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Navigation Hub</h3>
                    <p className="text-sm text-muted-foreground font-medium">Orchestrate sidebar links and global entry points.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" onClick={seedNavDefaults} disabled={isSubmitting} className="font-bold uppercase tracking-widest text-[10px] h-11 px-6 border-primary/20 text-primary">
                        <RefreshCcw className={cn("mr-2 h-3.5 w-3.5", isSubmitting && "animate-spin")} /> Seed Defaults
                    </Button>
                    <Button onClick={() => handleOpenDialog()} className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20">
                        <PlusCircle className="mr-2 h-4 w-4" /> Register Entry
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    [...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-2xl" />)
                ) : navItems && navItems.length > 0 ? navItems?.map(item => {
                    const Icon = categoryIconMap[item.icon] || Globe;
                    return (
                        <Card key={item.id} className={cn("bg-card/50 border-white/5 shadow-xl transition-all group", !item.isActive && "opacity-50 grayscale")}>
                            <CardHeader className="p-5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-primary/10 p-2 rounded-lg group-hover:scale-110 transition-transform"><Icon className="h-4 w-4 text-primary" /></div>
                                        <div>
                                            <p className="font-bold text-sm uppercase leading-tight group-hover:text-primary transition-colors">{item.label}</p>
                                            <p className="text-[10px] font-black uppercase text-muted-foreground/60 mt-1">{item.section} • Order {item.order}</p>
                                        </div>
                                    </div>
                                    {item.isActive ? <Eye className="h-3 w-3 text-green-500" /> : <EyeOff className="h-3 w-3 text-destructive" />}
                                </div>
                            </CardHeader>
                            <CardFooter className="bg-muted/10 p-2 justify-end gap-1">
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10" onClick={() => handleOpenDialog(item)}><Edit className="h-3.5 w-3.5" /></Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                            </CardFooter>
                        </Card>
                    );
                }) : (
                    <div className="col-span-full py-16 text-center bg-muted/10 border border-dashed rounded-[2rem] space-y-4">
                        <Navigation className="h-12 w-12 mx-auto text-muted-foreground opacity-20" />
                        <div className="space-y-1">
                            <p className="font-black uppercase tracking-widest text-xs text-muted-foreground">Registry Empty</p>
                            <p className="text-[10px] font-bold text-muted-foreground/60">Click 'Seed Defaults' to initialize common ecosystem links.</p>
                        </div>
                    </div>
                )}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-lg rounded-[2rem]">
                    <DialogHeader><DialogTitle className="uppercase italic font-black text-xl">Anchor Configuration</DialogTitle></DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-5 pt-4">
                            <FormField control={form.control} name="label" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Display Label</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                            )} />
                            <FormField control={form.control} name="href" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Destination (Path/URL)</FormLabel><FormControl><Input placeholder="/path" className="h-12 bg-muted/20 border-none ring-1 ring-white/10 font-mono" {...field} /></FormControl></FormItem>
                            )} />
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="section" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase text-muted-foreground">UI Section</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10"><SelectValue /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {["Marketplace", "Dashboard", "Corporate", "Resources", "Admin"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="icon" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase text-muted-foreground">Visual Icon</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10"><SelectValue /></SelectTrigger></FormControl>
                                            <SelectContent className="max-h-[300px]">
                                                {Object.keys(categoryIconMap).sort().map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-2 gap-4 items-end">
                                <FormField control={form.control} name="order" render={({ field }) => (
                                    <FormItem><FormLabel className="text-xs font-black uppercase text-muted-foreground">Priority Index</FormLabel><FormControl><Input type="number" className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} onChange={e => field.onChange(parseInt(e.target.value))} /></FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name="isActive" render={({ field }) => (
                                    <FormItem className="flex items-center gap-3 space-y-0 h-12 bg-muted/20 px-4 rounded-xl ring-1 ring-white/10">
                                        <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                        <FormLabel className="text-xs font-black uppercase text-muted-foreground cursor-pointer">Live in Ecosystem</FormLabel>
                                    </FormItem>
                                )} />
                            </div>
                            <DialogFooter className="pt-4"><Button type="submit" disabled={isSubmitting} className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20">Sync Navigation Anchor</Button></DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function ContentManagerCard({ 
    contentId, 
    title, 
    context,
    defaultHeadline, 
    defaultSubheadline 
}: { 
    contentId: string, 
    title: string, 
    context: string,
    defaultHeadline: string, 
    defaultSubheadline: string 
}) {
    const { toast } = useToast();
    const firestore = useFirestore();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const contentDoc = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', contentId) : null, [firestore, contentId]);
    const { data: contentData } = useDoc<HomepageContent>(contentDoc);

    const form = useForm<HomepageContentFormValues>({
        resolver: zodResolver(homepageContentSchema),
        defaultValues: {
            id: contentId,
            headline: defaultHeadline,
            subheadline: defaultSubheadline,
        },
    });
    
    useEffect(() => {
        if (contentData) {
            form.reset({
                id: contentId,
                headline: contentData.headline || defaultHeadline,
                subheadline: contentData.subheadline || defaultSubheadline,
            });
        }
    }, [contentData, form, contentId, defaultHeadline, defaultSubheadline]);

    const onSubmit = async (values: HomepageContentFormValues) => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docRef = doc(firestore, 'homepageContent', values.id);
        const dataToSave = {
            ...values,
            updatedAt: serverTimestamp(),
        };

        setDoc(docRef, dataToSave, { merge: true })
            .then(() => {
                toast({ title: 'Copy Synchronized', description: `${title} text has been updated globally.` });
            })
            .catch((error) => {
                console.error("Content sync failed:", error);
                errorEmitter.emit('permission-error', new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'update',
                    requestResourceData: dataToSave,
                }));
            })
            .finally(() => setIsSubmitting(false));
    };

    return (
         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card className="overflow-hidden border-none shadow-lg bg-card/50">
                    <CardHeader className="bg-muted/30 pb-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-base font-bold uppercase tracking-tight">{title}</CardTitle>
                                <CardDescription className="text-xs font-black uppercase text-primary/60 tracking-widest mt-1">Context: {context}</CardDescription>
                            </div>
                            <Type className="h-4 w-4 text-muted-foreground opacity-20" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        <FormField
                            control={form.control}
                            name="headline"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Main Title</FormLabel>
                                    <FormControl><Input className="h-10 text-sm" {...field} /></FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="subheadline"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Supporting Narrative</FormLabel>
                                    <FormControl><Textarea className="min-h-[100px] text-sm resize-none" {...field} /></FormControl>
                                    <FormMessage className="text-xs" />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter className="bg-muted/10 p-4">
                         <Button type="submit" disabled={isSubmitting} size="sm" className="w-full font-black uppercase tracking-widest text-[11px] h-10">
                            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <BadgeCheck className="mr-2 h-4 w-4" />}
                            Sync Corporate Copy
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </Form>
    )
}

function ImageManagerCard({ 
    contentId, 
    title, 
    context,
    defaultImageUrl, 
    defaultImageHint 
}: { 
    contentId: string, 
    title: string, 
    context: string,
    defaultImageUrl: string, 
    defaultImageHint: string 
}) {
    const { toast } = useToast();
    const firestore = useFirestore();
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const contentDoc = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', contentId) : null, [firestore, contentId]);
    const { data: contentData, isLoading } = useDoc<HomepageContent>(contentDoc);

    const form = useForm<HomepageContentFormValues>({
        resolver: zodResolver(homepageContentSchema),
        defaultValues: {
            id: contentId,
            imageUrl: defaultImageUrl,
            imageHint: defaultImageHint,
        },
    });
    
    useEffect(() => {
        if (contentData) {
            form.reset({
                id: contentId,
                imageUrl: contentData.imageUrl || defaultImageUrl,
                imageHint: contentData.imageHint || defaultImageHint,
            });
        }
    }, [contentData, form, contentId, defaultImageUrl, defaultImageHint]);

    const onSubmit = async (values: HomepageContentFormValues) => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docRef = doc(firestore, 'homepageContent', values.id);
        const dataToSave = {
            ...values,
            updatedAt: serverTimestamp(),
        };

        setDoc(docRef, dataToSave, { merge: true })
            .then(() => {
                toast({ title: 'Asset Synchronized', description: `${title} has been updated globally.` });
            })
            .catch((error) => {
                console.error("Image sync failed:", error);
                errorEmitter.emit('permission-error', new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'update',
                    requestResourceData: dataToSave,
                }));
            })
            .finally(() => setIsSubmitting(false));
    };

    const imageUrl = form.watch('imageUrl');

    return (
         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <Card className="overflow-hidden border-none shadow-lg bg-card/50">
                    <CardHeader className="bg-muted/30 pb-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-base font-bold uppercase tracking-tight">{title}</CardTitle>
                                <CardDescription className="text-xs font-black uppercase text-primary/60 tracking-widest mt-1">Context: {context}</CardDescription>
                            </div>
                            <Monitor className="h-4 w-4 text-muted-foreground opacity-20" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        {isLoading ? (
                            <Skeleton className="aspect-video w-full rounded-xl" />
                        ) : (
                            <div className="relative aspect-video w-full rounded-xl border border-white/5 bg-black/20 overflow-hidden group">
                                {imageUrl ? (
                                    <Image src={imageUrl} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                        <ImageIcon className="h-8 w-8 opacity-20" />
                                        <span className="text-xs font-bold uppercase tracking-widest mt-2">Zero Asset Detected</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Badge variant="secondary" className="font-black uppercase text-[11px] tracking-widest">Active Preview</Badge>
                                </div>
                            </div>
                        )}
                        
                        <div className="space-y-4">
                            <FormField
                                control={form.control}
                                name="imageUrl"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Source URL</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Input placeholder="https://..." className="h-10 text-sm pr-8" {...field} />
                                                <a href="https://unsplash.com/s/photos/technology" target="_blank" rel="noopener noreferrer" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors">
                                                    <LinkIcon className="h-4 w-4" />
                                                </a>
                                            </div>
                                        </FormControl>
                                        <FormMessage className="text-xs" />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="imageHint"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">SEO/AI Semantic Hint</FormLabel>
                                        <FormControl><Input placeholder="e.g. data center" className="h-10 text-sm" {...field} /></FormControl>
                                        <FormMessage className="text-xs" />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="bg-muted/10 p-4">
                         <Button type="submit" disabled={isSubmitting} size="sm" className="w-full font-black uppercase tracking-widest text-[11px] h-10">
                            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                            Apply Global Update
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </Form>
    )
}

function LeadershipManager() {
  const firestore = useFirestore();
  const storage = useStorage();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingMember, setEditingMember] = useState<LeadershipMember | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const teamQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'leadershipMembers'), orderBy('order')) : null), [firestore]);
  const { data: teamMembers } = useCollection<LeadershipMember>(teamQuery);

  const form = useForm<LeadershipFormValues>({
    resolver: zodResolver(leadershipSchema),
    defaultValues: { name: '', title: '', bio: '', imageUrl: '', order: 0 }
  });

  const handleOpenDialog = (member: LeadershipMember | null = null) => {
    setEditingMember(member);
    if (member) {
      form.reset(member);
    } else {
      form.reset({ name: '', title: '', bio: '', imageUrl: '', order: (teamMembers?.length || 0) + 1 });
    }
    setIsDialogOpen(true);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !storage) return;

    if (!file.type.startsWith('image/')) {
        toast({ variant: 'destructive', title: 'Invalid File', description: 'Please select an image file.' });
        return;
    }

    setIsUploading(true);
    const storagePath = `leadership/${crypto.randomUUID()}-${file.name}`;
    const storageRef = ref(storage, storagePath);

    try {
        await uploadBytes(storageRef, file);
        const downloadUrl = await getDownloadURL(storageRef);
        form.setValue('imageUrl', downloadUrl);
        toast({ title: 'Portrait Anchored', description: 'Visual asset registered to cloud storage.' });
    } catch (e: any) {
        toast({ variant: 'destructive', title: 'Upload Failed', description: e.message });
    } finally {
        setIsUploading(false);
    }
  };

  const handleFormSubmit = async (values: LeadershipFormValues) => {
    if (!firestore) return;
    setIsSubmitting(true);
    const docId = values.id || crypto.randomUUID();
    const docRef = doc(firestore, 'leadershipMembers', docId);
    
    setDoc(docRef, { ...values, id: docId }, { merge: true })
        .then(() => {
            toast({ title: editingMember ? 'Profile Updated' : 'Leader Added' });
            setIsDialogOpen(false);
        })
        .catch(async (e) => {
            console.error("Leadership sync failed:", e);
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: editingMember ? 'update' : 'create',
                requestResourceData: values
            }));
        })
        .finally(() => setIsSubmitting(false));
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !confirm('Permanently remove this leader?')) return;
    const docRef = doc(firestore, 'leadershipMembers', id);
    deleteDoc(docRef)
        .then(() => toast({ title: 'Profile Purged' }))
        .catch(async (e) => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete'
            }));
        });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black uppercase italic">Executive Management</h3>
        <Button onClick={() => handleOpenDialog()} size="sm" className="font-bold uppercase tracking-widest text-[11px] h-10 px-6 shadow-lg shadow-primary/20">
            <PlusCircle className="mr-2 h-4 w-4" /> Add Member
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers?.map(member => (
            <Card key={member.id} className="overflow-hidden border-none shadow-lg bg-card/50">
                <div className="relative aspect-square">
                    <Image src={member.imageUrl} alt={member.name} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500" unoptimized />
                </div>
                <CardHeader className="pb-2">
                    <CardTitle className="text-base font-bold">{member.name}</CardTitle>
                    <CardDescription className="text-xs font-black uppercase text-primary tracking-widest">{member.title}</CardDescription>
                </CardHeader>
                <CardFooter className="bg-muted/10 p-2 justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-primary/10" onClick={() => handleOpenDialog(member)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(member.id)}><Trash2 className="h-4 w-4" /></Button>
                </CardFooter>
            </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-xl rounded-3xl overflow-hidden border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="uppercase italic font-black text-2xl">Executive Profile</DialogTitle>
            <DialogDescription className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Configure professional identity and visuals.</DialogDescription>
          </DialogHeader>
          
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Name</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Corporate Title</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="bio" render={({ field }) => (
                <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Professional Narrative</FormLabel><FormControl><Textarea className="min-h-[100px] bg-muted/20 border-none ring-1 ring-white/10 resize-none" {...field} /></FormControl></FormItem>
              )} />
              
              <div className="space-y-4">
                <FormField control={form.control} name="imageUrl" render={({ field }) => (
                    <FormItem>
                        <div className="flex items-center justify-between mb-1">
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Portrait Asset URL</FormLabel>
                            <a 
                                href="https://unsplash.com/s/photos/professional-portrait" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[9px] font-bold text-primary flex items-center gap-1 uppercase hover:underline"
                            >
                                <Search className="h-3 w-3" /> Find Professional Portraits
                            </a>
                        </div>
                        <div className="flex gap-2">
                            <FormControl><Input placeholder="Paste URL from LinkedIn or Portfolios..." className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl>
                            <Button 
                                type="button" 
                                variant="secondary" 
                                className="h-12 px-6 font-bold uppercase text-[10px] tracking-widest shrink-0"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                            >
                                {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4 mr-2" />}
                                Upload
                            </Button>
                        </div>
                        <p className="text-[9px] text-muted-foreground font-medium italic mt-1.5 leading-relaxed">
                            Pro-tip: For LinkedIn images, right-click the profile picture, select &quot;Copy Image Address,&quot; and paste it here.
                        </p>
                    </FormItem>
                )} />
              </div>

              {isUploading && (
                  <div className="space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                          <span className="text-primary flex items-center gap-2">
                              <Sparkles className="h-3 w-3 animate-pulse" />
                              Anchoring Visual to Cloud...
                          </span>
                      </div>
                      <Progress value={undefined} className="h-1" />
                  </div>
              )}

              <FormField control={form.control} name="order" render={({ field }) => (
                <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Display Index (Priority)</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} /></FormControl></FormItem>
              )} />
              <DialogFooter className="pt-4"><Button type="submit" disabled={isSubmitting || isUploading} className="w-full font-black uppercase tracking-widest text-xs h-14 shadow-xl shadow-primary/20">Sync Executive Entry</Button></DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function JobManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingJob, setEditingJob] = useState<JobOpening | null>(null);

  const jobsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'jobOpenings'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: jobs, isLoading } = useCollection<JobOpening>(jobsQuery);

  const form = useForm<JobOpeningFormValues>({
    resolver: zodResolver(jobOpeningSchema),
    defaultValues: { title: '', description: '', department: '', location: '', type: 'Full-time' }
  });

  const handleOpenDialog = (job: JobOpening | null = null) => {
    setEditingJob(job);
    if (job) form.reset(job);
    else form.reset({ title: '', description: '', department: '', location: '', type: 'Full-time' });
    setIsDialogOpen(true);
  };

  const handleFormSubmit = async (values: JobOpeningFormValues) => {
    if (!firestore) return;
    setIsSubmitting(true);
    const docId = values.id || crypto.randomUUID();
    const docRef = doc(firestore, 'jobOpenings', docId);
    
    setDoc(docRef, { ...values, id: docId, createdAt: serverTimestamp() }, { merge: true })
        .then(() => {
            toast({ title: editingJob ? 'Position Updated' : 'Job Published' });
            setIsDialogOpen(false);
        })
        .catch(async (e) => {
            console.error("Job sync failed:", e);
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'write',
                requestResourceData: values
            }));
        })
        .finally(() => setIsSubmitting(false));
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !confirm('Permanently remove this opening?')) return;
    const docRef = doc(firestore, 'jobOpenings', id);
    deleteDoc(docRef)
        .then(() => toast({ title: 'Opening Removed' }))
        .catch((e) => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete'
            }));
        });
  };

  const seedSampleJobs = async () => {
      if (!firestore) return;
      setIsSubmitting(true);
      const batch = writeBatch(firestore);
      const sampleData = [
          { title: "Senior Infrastructure Architect", department: "Engineering", location: "Remote", type: "Full-time", description: "Design next-gen enterprise IT procurement engines." },
          { title: "Enterprise Account Executive", department: "Sales", location: "New York, NY", type: "Full-time", description: "Scale global marketplace revenue streams." },
          { title: "Technical Support Specialist", department: "Support", location: "London, UK", type: "Contract", description: "Provide expert-level assistance to ecosystem buyers." }
      ];

      sampleData.forEach(job => {
          const docRef = doc(collection(firestore, 'jobOpenings'));
          batch.set(docRef, { ...job, id: docRef.id, createdAt: serverTimestamp() });
      });

      await batch.commit()
        .then(() => toast({ title: 'Sample Roles Seeded', description: '3 professional roles added to the registry.' }))
        .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
            <h3 className="text-xl font-black uppercase italic tracking-tight">Career Opportunities</h3>
            <p className="text-sm text-muted-foreground font-medium">Manage the global recruitment registry.</p>
        </div>
        <div className="flex items-center gap-3">
            <Button variant="outline" onClick={seedSampleJobs} disabled={isSubmitting} className="h-10 px-6 font-bold uppercase tracking-widest text-[10px] border-primary/20 text-primary">
                {isSubmitting ? <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" /> : <Database className="mr-2 h-3.5 w-3.5" />}
                Seed Samples
            </Button>
            <Button onClick={() => handleOpenDialog()} size="sm" className="font-bold uppercase tracking-widest text-[11px] h-10 px-6 shadow-lg shadow-primary/20">
                <PlusCircle className="mr-2 h-4 w-4" /> Post Opening
            </Button>
        </div>
      </div>
      <div className="grid gap-4">
        {isLoading ? (
            [...Array(2)].map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-2xl" />)
        ) : jobs && jobs.length > 0 ? (
            jobs.map(job => (
                <Card key={job.id} className="bg-card/50 border-white/5 shadow-xl group hover:border-primary/20 transition-all">
                    <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex-1 min-w-0">
                            <h4 className="text-lg font-bold uppercase tracking-tight truncate">{job.title}</h4>
                            <div className="flex gap-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-1">
                                <span>{job.department}</span>
                                <span className="opacity-30">•</span>
                                <span>{job.location}</span>
                                <span className="opacity-30">•</span>
                                <span className="text-primary">{job.type}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 bg-muted/20 p-1.5 rounded-xl border border-white/5">
                            <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-primary/10 hover:text-primary" onClick={() => handleOpenDialog(job)}>
                                <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(job.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))
        ) : (
            <div className="py-12 text-center bg-muted/10 rounded-3xl border border-dashed border-white/10">
                <p className="text-xs font-bold uppercase text-muted-foreground/40">Zero alignment found in registry. Seed samples to begin testing.</p>
            </div>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-xl rounded-3xl">
          <DialogHeader><DialogTitle className="uppercase italic font-black">Position Details</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 pt-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                  <FormItem><FormLabel className="text-xs font-bold uppercase">Role Title</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="department" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-bold uppercase">Department</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="location" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-bold uppercase">Location</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="type" render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-xs font-bold uppercase">Employment Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="Full-time">Full-time</SelectItem>
                            <SelectItem value="Part-time">Part-time</SelectItem>
                            <SelectItem value="Contract">Contract</SelectItem>
                        </SelectContent>
                    </Select>
                </FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Job Description / Responsibilities</FormLabel><FormControl><Textarea className="min-h-[120px] bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <DialogFooter className="pt-4"><Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-[11px] h-14 shadow-xl shadow-primary/20">Sync Record</Button></DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function NewsroomManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingRelease, setEditingRelease] = useState<PressRelease | null>(null);

  const newsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'pressReleases'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: news, isLoading } = useCollection<PressRelease>(newsQuery);

  const form = useForm<PressReleaseFormValues>({
    resolver: zodResolver(pressReleaseSchema),
    defaultValues: { title: '', date: new Date().toISOString().split('T')[0], category: 'Corporate', excerpt: '', imageUrl: '' }
  });

  const handleOpenDialog = (release: PressRelease | null = null) => {
    setEditingRelease(release);
    if (release) form.reset(release);
    else form.reset({ title: '', date: new Date().toISOString().split('T')[0], category: 'Corporate', excerpt: '', imageUrl: '' });
    setIsDialogOpen(true);
  };

  const handleFormSubmit = async (values: PressReleaseFormValues) => {
    if (!firestore) return;
    setIsSubmitting(true);
    const docId = values.id || crypto.randomUUID();
    const docRef = doc(firestore, 'pressReleases', docId);
    
    setDoc(docRef, { ...values, id: docId, createdAt: serverTimestamp() }, { merge: true })
        .then(() => {
            toast({ title: editingRelease ? 'Article Updated' : 'News Published' });
            setIsDialogOpen(false);
        })
        .catch(async (e) => {
            console.error("News sync failed:", e);
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'write',
                requestResourceData: values
            }));
        })
        .finally(() => setIsSubmitting(false));
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !confirm('Permanently remove this announcement?')) return;
    const docRef = doc(firestore, 'pressReleases', id);
    deleteDoc(docRef)
        .then(() => toast({ title: 'Article Purged' }))
        .catch((e) => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete'
            }));
        });
  };

  const seedSampleNews = async () => {
      if (!firestore) return;
      setIsSubmitting(true);
      const batch = writeBatch(firestore);
      const sampleNews = [
          { title: "Letnix Announces $50M Series B Funding", category: "Corporate", excerpt: "Accelerating the AI procurement engine for global markets.", imageUrl: "https://picsum.photos/seed/news1/600/400", date: "2024-11-12" },
          { title: "Strategic Partnership with Cisco Meraki", category: "Partnership", excerpt: "Simplifying edge infrastructure sourcing for enterprises.", imageUrl: "https://picsum.photos/seed/news2/600/400", date: "2024-10-28" }
      ];

      sampleNews.forEach(article => {
          const docRef = doc(collection(firestore, 'pressReleases'));
          batch.set(docRef, { ...article, id: docRef.id, createdAt: serverTimestamp() });
      });

      await batch.commit()
        .then(() => toast({ title: 'News Samples Seeded' }))
        .finally(() => setIsSubmitting(false));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h3 className="text-xl font-black uppercase italic">Global Newsroom</h3>
        <div className="flex items-center gap-3">
            <Button variant="outline" onClick={seedSampleNews} disabled={isSubmitting} className="h-10 px-6 font-bold uppercase tracking-widest text-[10px] border-primary/20 text-primary">
                Seed News
            </Button>
            <Button onClick={() => handleOpenDialog()} size="sm" className="font-bold uppercase tracking-widest text-[11px] h-10 px-6 shadow-lg shadow-primary/20">
                <PlusCircle className="mr-2 h-4 w-4" /> New Release
            </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {isLoading ? (
            [...Array(2)].map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)
        ) : news?.map(release => (
            <Card key={release.id} className="overflow-hidden border-none shadow-lg bg-card/50 group hover:border-primary/20 transition-all">
                <div className="grid sm:grid-cols-3">
                    <div className="relative aspect-video sm:aspect-auto">
                        <Image src={release.imageUrl} alt={release.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" unoptimized />
                    </div>
                    <div className="sm:col-span-2 p-4 space-y-2">
                        <div className="flex items-center justify-between mb-1">
                            <Badge variant="secondary" className="text-[8px] font-black uppercase">{release.category}</Badge>
                            <span className="text-[9px] font-bold text-muted-foreground">{release.date}</span>
                        </div>
                        <h4 className="text-sm font-bold uppercase leading-tight line-clamp-2">{release.title}</h4>
                        <div className="flex justify-end gap-1 pt-2 bg-muted/10 rounded-lg">
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10 hover:text-primary" onClick={() => handleOpenDialog(release)}><Edit className="h-3.5 w-3.5" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(release.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                    </div>
                </div>
            </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-lg rounded-3xl">
          <DialogHeader><DialogTitle className="uppercase italic font-black">Release Editor</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 pt-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                  <FormItem><FormLabel className="text-xs font-bold uppercase">Headline</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="date" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-bold uppercase">Date</FormLabel><FormControl><Input type="date" className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-xs font-bold uppercase">Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10"><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Corporate">Corporate</SelectItem>
                                <SelectItem value="Partnership">Partnership</SelectItem>
                                <SelectItem value="Award">Award</SelectItem>
                            </SelectContent>
                        </Select>
                    </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="excerpt" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Narrative Excerpt</FormLabel><FormControl><Textarea className="min-h-[80px] bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="imageUrl" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Cover Image URL</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <DialogFooter className="pt-4"><Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-[11px] h-14 shadow-xl shadow-primary/20">Dispatch News</Button></DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function InvestorManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingReport, setEditingReport] = useState<InvestorReport | null>(null);

  const reportsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'investorReports'), orderBy('date', 'desc')) : null), [firestore]);
  const { data: reports, isLoading } = useCollection<InvestorReport>(reportsQuery);

  const form = useForm<InvestorReportFormValues>({
    resolver: zodResolver(investorReportSchema),
    defaultValues: { title: '', date: '', type: 'Earnings', downloadUrl: '', size: '' }
  });

  const handleOpenDialog = (report: InvestorReport | null = null) => {
    setEditingReport(report);
    if (report) form.reset(report);
    else form.reset({ title: '', date: '', type: 'Earnings', downloadUrl: '', size: '' });
    setIsDialogOpen(true);
  };

  const handleFormSubmit = async (values: InvestorReportFormValues) => {
    if (!firestore) return;
    setIsSubmitting(true);
    const docId = values.id || crypto.randomUUID();
    const docRef = doc(firestore, 'investorReports', docId);
    
    setDoc(docRef, { ...values, id: docId }, { merge: true })
        .then(() => {
            toast({ title: editingReport ? 'Report Updated' : 'Record Anchored' });
            setIsDialogOpen(false);
        })
        .catch(async (e) => {
            console.error("Investor sync failed:", e);
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'write',
                requestResourceData: values
            }));
        })
        .finally(() => setIsSubmitting(false));
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !confirm('Permanently remove this financial record?')) return;
    const docRef = doc(firestore, 'investorReports', id);
    deleteDoc(docRef)
        .then(() => toast({ title: 'Record Purged' }))
        .catch((e) => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete'
            }));
        });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black uppercase italic">Investor Repository</h3>
        <Button onClick={() => handleOpenDialog()} size="sm" className="font-bold uppercase tracking-widest text-[11px] h-10 px-6 shadow-lg shadow-primary/20">
            <PlusCircle className="mr-2 h-4 w-4" /> Add Report
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {isLoading ? (
            [...Array(2)].map((_, i) => <Skeleton key={i} className="h-20 w-full rounded-2xl" />)
        ) : reports?.map(report => (
            <Card key={report.id} className="bg-muted/20 border-white/5 shadow-md flex items-center justify-between p-4 group hover:border-primary/20 transition-all">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-2 rounded-lg"><FileText className="h-5 w-5 text-primary" /></div>
                    <div className="min-w-0">
                        <p className="text-sm font-bold uppercase leading-tight truncate max-w-[200px]">{report.title}</p>
                        <p className="text-[9px] font-black uppercase text-muted-foreground tracking-widest mt-1">{report.type} • {report.date}</p>
                    </div>
                </div>
                <div className="flex items-center gap-1 bg-muted/20 p-1 rounded-lg">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10" onClick={() => handleOpenDialog(report)}><Edit className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(report.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
            </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-md rounded-3xl">
          <DialogHeader><DialogTitle className="uppercase italic font-black">Financial Asset Editor</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 pt-4">
              <FormField control={form.control} name="title" render={({ field }) => (
                  <FormItem><FormLabel className="text-xs font-bold uppercase">Report Title</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="date" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-bold uppercase">Display Date</FormLabel><FormControl><Input placeholder="e.g. Oct 15, 2024" className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="type" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-xs font-bold uppercase">Asset Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="h-12 bg-muted/20 border-none ring-1 ring-white/10"><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Earnings">Earnings</SelectItem>
                                <SelectItem value="Annual Report">Annual Report</SelectItem>
                                <SelectItem value="Fact Sheet">Fact Sheet</SelectItem>
                                <SelectItem value="Presentation">Presentation</SelectItem>
                            </SelectContent>
                        </Select>
                    </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="downloadUrl" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Secure Asset URL</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="size" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Byte Scale (e.g. 1.2 MB)</FormLabel><FormControl><Input className="h-12 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <DialogFooter className="pt-4"><Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-[11px] h-14 shadow-xl shadow-primary/20">Anchor to Repository</Button></DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function TaxonomyManager() {
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [companyInput, setCompanyInput] = useState('');

    const taxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
    const { data: dynamicCats } = useCollection<any>(taxonomyQuery);

    const hiddenQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'hiddenCategories') : null), [firestore]);
    const { data: hiddenCats } = useCollection<any>(hiddenQuery);

    const form = useForm<TaxonomyFormValues>({
        resolver: zodResolver(taxonomySchema),
        defaultValues: { name: '', companies: [] }
    });

    const currentFormCompanies = form.watch('companies') || [];

    const handleAddCompany = (e?: React.KeyboardEvent) => {
        if (e && e.key !== 'Enter') return;
        if (e) e.preventDefault();
        
        const val = companyInput.trim();
        if (!val) return;
        
        if (currentFormCompanies.includes(val)) {
            toast({ variant: 'destructive', title: 'Duplicate Entry', description: `${val} is already in the list.` });
            return;
        }

        form.setValue('companies', [...currentFormCompanies, val]);
        setCompanyInput('');
    };

    const handleRemoveCompany = (name: string) => {
        form.setValue('companies', currentFormCompanies.filter(c => c !== name));
    };

    const handleEditCategory = (categoryName: string, isDynamic: boolean) => {
        if (isDynamic) {
            const dynamicEntry = dynamicCats?.find(c => c.name === categoryName);
            if (dynamicEntry) {
                const companyList = typeof dynamicEntry.companies === 'string' 
                    ? dynamicEntry.companies.split(',').map((c: string) => c.trim()) 
                    : dynamicEntry.companies;
                form.reset({
                    id: dynamicEntry.id,
                    name: dynamicEntry.name,
                    companies: companyList
                });
            }
        } else {
            const staticList = rawProviderData[categoryName] || [];
            form.reset({
                name: categoryName,
                companies: staticList
            });
        }
        setIsDialogOpen(true);
    };

    const handleFormSubmit = async (values: TaxonomyFormValues) => {
        if (!firestore) return;
        setIsSubmitting(true);
        const newId = values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        
        // 1. If ID exists and is different from new generated ID, it's a rename
        if (values.id && values.id !== newId) {
            const oldRef = doc(firestore, 'dynamicCategories', values.id);
            await deleteDoc(oldRef);
        }

        const docRef = doc(firestore, 'dynamicCategories', newId);
        const dataToSave = {
            ...values,
            id: newId,
            companies: values.companies.join(', '), 
            createdAt: serverTimestamp()
        };

        setDoc(docRef, dataToSave, { merge: true })
            .then(() => {
                toast({ title: 'Marketplace Updated', description: `Category "${values.name}" synchronized with ${values.companies.length} partners.` });
                setIsDialogOpen(false);
                form.reset();
            })
            .catch(async (e) => {
                console.error("Taxonomy sync failed:", e);
                errorEmitter.emit('permission-error', new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'write',
                    requestResourceData: dataToSave
                }));
            })
            .finally(() => setIsSubmitting(false));
    };

    const handleDeleteCategory = async (cat: { name: string, id?: string, isManaged: boolean }) => {
        if (!firestore) return;
        const msg = cat.isManaged 
            ? `Permanently remove "${cat.name}" and its associated partner ledger?` 
            : `Hide "${cat.name}" from the public marketplace? This will not delete underlying data.`;
        
        if (!confirm(msg)) return;

        setIsSubmitting(true);
        try {
            if (cat.isManaged && cat.id) {
                await deleteDoc(doc(firestore, 'dynamicCategories', cat.id));
            } else {
                // For standard categories, we register them in 'hiddenCategories'
                const docId = cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                await setDoc(doc(firestore, 'hiddenCategories', docId), { name: cat.name, hiddenAt: serverTimestamp() });
            }
            toast({ title: 'Taxonomy Purged', description: `"${cat.name}" removed from active registry.` });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Purge Failed' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRestoreDefaults = async () => {
        if (!firestore || !confirm('Restore all hidden standard categories?')) return;
        setIsSubmitting(true);
        try {
            const snapshot = await getDocs(collection(firestore, 'hiddenCategories'));
            const batch = writeBatch(firestore);
            snapshot.docs.forEach(d => batch.delete(d.ref));
            await batch.commit();
            toast({ title: 'Defaults Restored' });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Restoration Failed' });
        } finally {
            setIsSubmitting(false);
        }
    }

    const unifiedCategories = useMemo(() => {
        const hiddenNames = new Set(hiddenCats?.map(c => c.name) || []);
        const dynamicNames = new Set(dynamicCats?.map(c => c.name) || []);
        
        const categories = allCategories
            .filter(name => !hiddenNames.has(name))
            .map(name => ({
                name,
                isManaged: dynamicNames.has(name),
                isStandard: true,
                id: dynamicCats?.find(c => c.name === name)?.id
            }));

        const staticNames = new Set(allCategories);
        dynamicCats?.forEach(dc => {
            if (!staticNames.has(dc.name)) {
                categories.push({
                    name: dc.name,
                    isManaged: true,
                    isStandard: false,
                    id: dc.id
                });
            }
        });

        return categories.sort((a, b) => a.name.localeCompare(b.name));
    }, [dynamicCats, hiddenCats]);

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-8 gap-6">
                <div className="space-y-1">
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Marketplace Taxonomy</h3>
                    <p className="text-sm text-muted-foreground font-medium">Manage infrastructure domains and individual technology partners.</p>
                </div>
                <div className="flex items-center gap-3">
                    {hiddenCats && hiddenCats.length > 0 && (
                        <Button variant="ghost" onClick={handleRestoreDefaults} className="text-xs font-bold uppercase tracking-widest h-11 px-6 text-primary hover:bg-primary/5">
                            <RefreshCcw className="mr-2 h-3.5 w-3.5" /> Restore Standard List
                        </Button>
                    )}
                    <Button onClick={() => { form.reset({ name: '', companies: [] }); setIsDialogOpen(true); }} className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20">
                        <PlusCircle className="mr-2 h-4 w-4" /> Create New Domain
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {unifiedCategories.map(cat => (
                    <Card key={cat.name} className={cn(
                        "bg-card/50 border-white/5 shadow-xl flex flex-col group transition-all duration-300",
                        cat.isManaged ? "ring-1 ring-primary/20 border-primary/10" : ""
                    )}>
                        <CardHeader className="pb-4">
                            <div className="flex items-start justify-between">
                                <CardTitle className="text-base font-bold uppercase italic text-foreground group-hover:text-primary transition-colors leading-tight break-words">{cat.name}</CardTitle>
                                {cat.isManaged ? (
                                    <Badge variant="default" className="bg-primary text-[8px] font-black uppercase tracking-widest h-5 px-2">Managed</Badge>
                                ) : (
                                    <Badge variant="outline" className="text-[8px] font-black uppercase tracking-widest h-5 px-2 opacity-40">Standard</Badge>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow pt-0">
                            <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground/60 tracking-wider">
                                <Users className="h-3 w-3" />
                                {cat.isManaged 
                                    ? `${(typeof dynamicCats?.find(d => d.name === cat.name)?.companies === 'string' ? dynamicCats?.find(d => d.name === cat.name)?.companies.split(',') : dynamicCats?.find(d => d.name === cat.name)?.companies)?.length || 0} active partners`
                                    : `${rawProviderData[cat.name]?.length || 0} default partners`
                                }
                            </div>
                        </CardContent>
                        <CardFooter className="bg-muted/10 p-2 justify-end gap-1">
                            <Button variant="ghost" size="sm" className="h-8 px-3 font-black uppercase text-[9px] tracking-widest hover:bg-primary/10 hover:text-primary" onClick={() => handleEditCategory(cat.name, cat.isManaged)}>
                                <Edit className="mr-1.5 h-3.5 w-3.5" /> Manage
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => handleDeleteCategory(cat)}>
                                <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl overflow-hidden rounded-[2rem] border-none shadow-2xl">
                    <DialogHeader>
                        <DialogTitle className="uppercase italic font-black text-2xl">Ecosystem Configuration</DialogTitle>
                        <DialogDescription className="font-medium text-xs">Precisely update domain identity and associated technology partners.</DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8 pt-6">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Domain Label (Editable)</FormLabel>
                                    <FormControl><Input placeholder="e.g. Cybersecurity Audit" className="h-12 text-base font-bold bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            
                            <div className="space-y-4">
                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center justify-between">
                                    <span>Active Partner Ledger ({currentFormCompanies.length})</span>
                                    <span className="text-primary/60 italic font-medium lowercase tracking-normal">Type and press enter to register a partner</span>
                                </FormLabel>
                                <div className="flex gap-2">
                                    <Input 
                                        placeholder="Identity name (e.g. Cisco)..." 
                                        className="h-12 bg-white ring-1 ring-border" 
                                        value={companyInput} 
                                        onChange={(e) => setCompanyInput(e.target.value)}
                                        onKeyDown={handleAddCompany}
                                    />
                                    <Button type="button" variant="secondary" onClick={() => handleAddCompany()} className="h-12 px-6 font-bold uppercase text-[11px] tracking-widest">Register</Button>
                                </div>
                                <ScrollArea className="h-64 border rounded-2xl bg-muted/10 p-6">
                                    <div className="flex flex-wrap gap-3">
                                        {currentFormCompanies.map(name => (
                                            <Badge key={name} className="h-9 px-4 gap-2.5 font-bold bg-white text-foreground border-border shadow-sm hover:shadow-md transition-all whitespace-normal break-words max-w-full">
                                                <span className="text-xs leading-none">{name}</span>
                                                <button type="button" onClick={() => handleRemoveCompany(name)} className="hover:text-destructive shrink-0 transition-colors p-0.5">
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </Badge>
                                        ))}
                                        {currentFormCompanies.length === 0 && (
                                            <div className="flex flex-col items-center justify-center h-full w-full opacity-20 py-12 text-center">
                                                <Network className="h-12 w-12 mb-4" />
                                                <p className="italic text-sm">Ledger is empty.</p>
                                            </div>
                                        )}
                                    </div>
                                </ScrollArea>
                            </div>

                            <DialogFooter className="pt-4 pb-2">
                                <div className="flex flex-col w-full gap-4">
                                    <Button type="submit" disabled={isSubmitting} className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20">
                                        {isSubmitting ? <Loader2 className="animate-spin h-5 w-5 mr-3" /> : <BadgeCheck className="h-5 w-5 mr-3" />}
                                        Sync Global Marketplace Records
                                    </Button>
                                </div>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function PartnerLogosManager() {
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedPartners, setSelectedPartners] = useState<string[]>([]);
    const [searchInput, setSearchInput] = useState('');

    const marqueeDoc = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'partnerMarquee') : null, [firestore]);
    const { data: marqueeData } = useDoc<any>(marqueeDoc);

    const dynamicTaxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
    const { data: dynamicTaxonomy } = useCollection<{ name: string, companies: string | string[] }>(dynamicTaxonomyQuery);

    const allPartnersList = useMemo(() => {
        const partners = new Set<string>();
        allGeneratedServices.forEach(s => partners.add(s.seller.name));
        dynamicTaxonomy?.forEach(cat => {
            const list = Array.isArray(cat.companies) ? cat.companies : cat.companies.split(',').map(c => c.trim());
            list.forEach(c => { if(c) partners.add(c) });
        });
        return Array.from(partners).sort();
    }, [dynamicTaxonomy]);

    useEffect(() => {
        if (marqueeData?.partners) {
            setSelectedPartners(marqueeData.partners);
        } else if (!marqueeData) {
            // Default list if nothing in DB
            setSelectedPartners(['Cisco', 'AWS', 'Microsoft Azure', 'Google Cloud', 'CrowdStrike', 'Palo Alto Networks', 'Verizon', 'IBM']);
        }
    }, [marqueeData]);

    const handleTogglePartner = (name: string) => {
        setSelectedPartners(prev => {
            if (prev.includes(name)) return prev.filter(p => p !== name);
            return [...prev, name];
        });
    };

    const handleSave = async () => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docRef = doc(firestore, 'homepageContent', 'partnerMarquee');
        setDoc(docRef, { partners: selectedPartners, updatedAt: serverTimestamp() }, { merge: true })
            .then(() => toast({ title: 'Marquee Updated', description: `${selectedPartners.length} partners registered for display.` }))
            .finally(() => setIsSubmitting(false));
    };

    const filteredPartners = allPartnersList.filter(p => p.toLowerCase().includes(searchInput.toLowerCase()));

    return (
        <div className="space-y-8 pt-10 border-t border-white/5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Global Partners Marquee</h3>
                    <p className="text-sm text-muted-foreground font-medium">Select technology leaders to showcase on the landing page.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button asChild variant="outline" className="font-bold uppercase tracking-widest text-[10px] h-11 px-6 border-primary/20 text-primary hover:bg-primary/5">
                        <Link href="/dashboard/admin/company-logos">
                            <Building className="mr-2 h-4 w-4" /> Manage Brand Assets
                        </Link>
                    </Button>
                    <Button onClick={handleSave} disabled={isSubmitting} className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20 w-full sm:w-auto">
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                        Sync Marquee
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-40" />
                    <Input 
                        placeholder="Search ecosystem partners..." 
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="pl-11 h-12 bg-muted/20 border-none ring-1 ring-white/10 text-sm font-bold rounded-xl"
                    />
                </div>
                <ScrollArea className="h-64 border rounded-2xl p-6 bg-card/30">
                    <div className="flex flex-wrap gap-2">
                        {filteredPartners.map(name => {
                            const isSelected = selectedPartners.includes(name);
                            return (
                                <Badge 
                                    key={name} 
                                    variant={isSelected ? "default" : "outline"}
                                    className={cn(
                                        "h-9 px-4 cursor-pointer font-bold uppercase text-[10px] tracking-widest transition-all rounded-lg",
                                        isSelected ? "bg-primary text-white border-primary" : "opacity-60 hover:opacity-100 hover:border-primary/40"
                                    )}
                                    onClick={() => handleTogglePartner(name)}
                                >
                                    {name}
                                </Badge>
                            )
                        })}
                    </div>
                </ScrollArea>
            </div>
            
            <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 shadow-inner">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Active Display Ledger ({selectedPartners.length})</p>
                    {selectedPartners.length > 0 && (
                        <button onClick={() => setSelectedPartners([])} className="text-[9px] font-bold text-destructive uppercase hover:underline">Clear All</button>
                    )}
                </div>
                <div className="flex flex-wrap gap-2">
                    {selectedPartners.map(name => (
                        <Badge key={name} variant="secondary" className="h-8 px-4 font-black text-[10px] uppercase tracking-wider bg-white shadow-sm border-border group gap-2">
                            {name}
                            <X className="h-3 w-3 text-muted-foreground hover:text-destructive cursor-pointer" onClick={() => handleTogglePartner(name)} />
                        </Badge>
                    ))}
                    {selectedPartners.length === 0 && (
                        <p className="text-xs italic text-muted-foreground/40 py-4">No partners selected for display.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

function TestimonialsManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  const testimonialsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc')) : null), [firestore]);
  const { data: testimonialsFromDB, isLoading } = useCollection<Testimonial>(testimonialsQuery);

  const testimonials = (testimonialsFromDB && testimonialsFromDB.length > 0) ? testimonialsFromDB : defaultTestimonials as Testimonial[];

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { name: '', title: '', testimonial: '', avatar: '' }
  });

  const handleOpenDialog = (testimonial: Testimonial | null = null) => {
    setEditingMember(testimonial);
    if (testimonial) {
      form.reset(testimonial);
    } else {
      form.reset({ 
          name: '', 
          title: '', 
          testimonial: '', 
          avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=800&auto=format&fit=crop', 
          imageHint: 'person portrait' 
      });
    }
    setIsDialogOpen(true);
  };

  const handleFormSubmit = async (values: TestimonialFormValues) => {
    if (!firestore) return;
    setIsSubmitting(true);
    const docId = values.id || crypto.randomUUID();
    const docRef = doc(firestore, 'testimonials', docId);
    const dataToSave = {
        name: values.name,
        title: values.title,
        testimonial: values.testimonial,
        avatar: values.avatar,
        imageHint: values.imageHint || 'person portrait',
        createdAt: serverTimestamp(),
    };

    setDoc(docRef, dataToSave, { merge: true })
        .then(() => {
            toast({ title: editingTestimonial ? 'Story Updated' : 'Success Story Published' });
            setIsDialogOpen(false);
        })
        .catch((error) => {
            console.error("Testimonial sync failed:", error);
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: editingTestimonial ? 'update' : 'create',
                requestResourceData: dataToSave,
            }));
        })
        .finally(() => setIsSubmitting(false));
  };

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    if (!confirm('Purge this testimonial from the public index?')) return;
    setIsDeleting(id);
    const docRef = doc(firestore, 'testimonials', id);
    deleteDoc(docRef)
        .then(() => {
            toast({ title: 'Record Purged' });
        })
        .catch((error) => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete',
            }));
        })
        .finally(() => setIsDeleting(null));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h3 className="text-xl font-black uppercase italic tracking-tight">Social Proof Hub</h3>
            <p className="text-sm text-muted-foreground font-medium">Manage customer narratives.</p>
        </div>
        <Button onClick={() => handleOpenDialog()} size="sm" className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20">
            <PlusCircle className="mr-2 h-4 w-4" /> 
            Add New Story
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
              [...Array(3)].map((_, i) => <Skeleton key={i} className="h-48 w-full rounded-2xl" />)
          ) : (
              testimonials.map(t => (
                <Card key={t.id || t.name} className="overflow-hidden border-none shadow-lg bg-card/50 flex flex-col hover:border-primary/20 transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary/20 bg-muted">
                            <Image src={t.avatar} alt={t.name} fill className="object-cover" unoptimized />
                        </div>
                        <div className="min-w-0">
                            <p className="font-bold text-sm truncate leading-tight">{t.name}</p>
                            <p className="text-xs font-black uppercase text-primary/70 tracking-widest truncate">{t.title}</p>
                        </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow pt-0">
                    <div className="bg-muted/20 p-4 rounded-xl relative">
                        <Quote className="h-4 w-4 text-primary/20 absolute top-2 left-2" />
                        <p className="text-sm text-muted-foreground italic line-clamp-4 pl-4">&quot;{t.testimonial}&quot;</p>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/10 p-2 justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-primary/10" onClick={() => handleOpenDialog(t)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(t.id)} disabled={isDeleting === t.id}>
                      {isDeleting === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </Button>
                  </CardFooter>
                </Card>
              ))
          )}
      </div>

       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-md rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase italic tracking-tight">{editingTestimonial ? 'Update' : 'Capture'} Success Story</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-5 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Author Name</FormLabel><FormControl><Input placeholder="Alex Ray" className="h-11 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Professional Title</FormLabel><FormControl><Input placeholder="CTO, TechCorp" className="h-11 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="testimonial" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">The Narrative</FormLabel><FormControl><Textarea placeholder="How did Letnix help?" className="min-h-[140px] bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="avatar" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Avatar Identity URL</FormLabel><FormControl><Input className="h-11 bg-muted/20 border-none ring-1 ring-white/10" {...field} /></FormControl></FormItem>
              )} />
              <DialogFooter className="pt-4">
                <Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-xs px-8 h-14 shadow-xl shadow-primary/20">
                    Confirm Publication
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FeaturedCategoriesManager() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());

  const categoriesQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'homepageFeaturedCategories')) : null), [firestore]);
  const { data: featuredCategoriesFromDB } = useCollection<HomepageFeaturedCategory>(categoriesQuery);

  useEffect(() => {
    if (featuredCategoriesFromDB) {
        const currentFeatured = featuredCategoriesFromDB.map(c => c.name);
        setSelectedCategories(new Set(currentFeatured));
    }
  }, [featuredCategoriesFromDB]);
  
  const handleCategoryToggle = (categoryName: string, checked: boolean) => {
    setSelectedCategories(prev => {
        const newSelection = new Set(prev);
        if (checked) {
            if (newSelection.size >= 6) {
                toast({ variant: 'destructive', title: 'Selection Overload', description: 'Maximum 6 categories.' });
                return prev;
            }
            newSelection.add(categoryName);
        } else {
            newSelection.delete(categoryName);
        }
        return newSelection;
    });
  }

  const handleSaveChanges = async () => {
    if (!firestore) return;
    setIsSubmitting(true);
    
    const findIcon = (categoryName: string) => {
        const iconKeys = Object.keys(categoryIconMap);
        const searchName = categoryName.split(' ')[0].toLowerCase();
        const iconKey = iconKeys.find(key => key.toLowerCase().includes(searchName));
        return iconKey || 'Globe';
    };

    const colors = ['text-chart-1', 'text-chart-2', 'text-chart-3', 'text-chart-4', 'text-chart-5', 'text-primary'];

    try {
        const batch = writeBatch(firestore);
        const collectionRef = collection(firestore, 'homepageFeaturedCategories');

        const snapshot = await getDocs(collectionRef);
        snapshot.docs.forEach(doc => batch.delete(doc.ref));

        Array.from(selectedCategories).forEach((name, index) => {
            const docId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            const docRef = doc(collectionRef, docId);
            batch.set(docRef, { name, icon: findIcon(name), order: index, color: colors[index % colors.length] });
        });
        
        await batch.commit();
        toast({ title: 'Taxonomy Synchronized' });
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Sync Failed', description: error.message });
    } finally {
        setIsSubmitting(false);
    }
  }
  
  return (
    <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
            <div>
                <h3 className="text-xl font-black uppercase italic tracking-tighter">Strategic Spotlight</h3>
                <p className="text-sm text-muted-foreground font-medium">Select up to 6 categories for the landing page.</p>
            </div>
            <Button onClick={handleSaveChanges} disabled={isSubmitting || selectedCategories.size === 0} className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20">
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Layers className="mr-2 h-4 w-4" />}
                Sync Landing Page
            </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {allCategories.map(name => {
                const isSelected = selectedCategories.has(name);
                return (
                    <Card key={name} className={cn("cursor-pointer border-2", isSelected ? "bg-primary/10 border-primary shadow-lg" : "bg-card/30 border-transparent")} onClick={() => handleCategoryToggle(name, !isSelected)}>
                        <CardContent className="p-4 flex items-center gap-3">
                            <Checkbox checked={isSelected} onCheckedChange={(checked) => handleCategoryToggle(name, !!checked)} className="pointer-events-none" />
                            <label className="text-xs font-bold uppercase truncate">{name}</label>
                        </CardContent>
                    </Card>
                )
            })}
        </div>

        <PartnerLogosManager />
    </div>
  )
}

export function HomepageEditor() {
  return (
    <Tabs defaultValue="global" className="space-y-8">
        <TabsList className="grid grid-cols-4 sm:grid-cols-12 w-full h-auto sm:h-12 bg-card/50 border border-white/5 p-1 rounded-2xl">
            <TabsTrigger value="global" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Type className="mr-1.5 h-3 w-3" /> Global</TabsTrigger>
            <TabsTrigger value="navigation" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Navigation className="mr-1.5 h-3 w-3" /> Nav</TabsTrigger>
            <TabsTrigger value="assets" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><ImageIcon className="mr-1.5 h-3 w-3" /> Assets</TabsTrigger>
            <TabsTrigger value="brand" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Building className="mr-1.5 h-3 w-3" /> Brand</TabsTrigger>
            <TabsTrigger value="about" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Users className="mr-1.5 h-3 w-3" /> About</TabsTrigger>
            <TabsTrigger value="advertise" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Megaphone className="mr-1.5 h-3 w-3" /> Ad</TabsTrigger>
            <TabsTrigger value="contact" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Mail className="mr-1.5 h-3 w-3" /> Contact</TabsTrigger>
            <TabsTrigger value="leadership" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Users className="mr-1.5 h-3 w-3" /> Team</TabsTrigger>
            <TabsTrigger value="testimonials" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Star className="mr-1.5 h-3 w-3" /> Social</TabsTrigger>
            <TabsTrigger value="categories" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><LayoutTemplate className="mr-1.5 h-3 w-3" /> Spotlight</TabsTrigger>
            <TabsTrigger value="taxonomy" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Network className="mr-1.5 h-3 w-3" /> Domains</TabsTrigger>
            <TabsTrigger value="careers" className="rounded-xl font-black uppercase text-[10px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"><Briefcase className="mr-1.5 h-3 w-3" /> Careers</TabsTrigger>
        </TabsList>

        <TabsContent value="global" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black uppercase italic flex items-center gap-2"><Type className="h-6 w-6 text-primary" /> Global Identity</CardTitle>
                </CardHeader>
                <CardContent className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ContentManagerCard contentId="careersHeader" title="Careers" context="Recruitment" defaultHeadline="Build the Future of Procurement." defaultSubheadline="We are a team of visionaries redefining enterprise technology sourcing." />
                    <ContentManagerCard contentId="newsroomHeader" title="Newsroom" context="PR" defaultHeadline="Newsroom" defaultSubheadline="The latest announcements from the Letnix ecosystem." />
                    <ContentManagerCard contentId="investorsHeader" title="Investors" context="Shareholders" defaultHeadline="Investor Relations" defaultSubheadline="Governing global IT intelligence through transparency." />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="navigation" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md p-8">
                <NavigationManager />
            </Card>
        </TabsContent>

        <TabsContent value="assets" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <CardHeader className="p-8 pb-4"><CardTitle className="text-2xl font-black uppercase italic flex items-center gap-2"><ImageIcon className="h-6 w-6 text-primary" /> Visibility Assets</CardTitle></CardHeader>
                <CardContent className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ImageManagerCard contentId="heroImage" title="Landing Hero" context="Entry" defaultImageUrl="https://picsum.photos/seed/hero/1470/800" defaultImageHint="marketplace" />
                    <ImageManagerCard contentId="partnerCtaImage" title="Partner Drive" context="Onboarding" defaultImageUrl="https://picsum.photos/seed/partner/1470/800" defaultImageHint="meeting" />
                    <ImageManagerCard contentId="loginPageHeroImage" title="Secure Auth" context="Login" defaultImageUrl="https://picsum.photos/seed/login/1470/800" defaultImageHint="security" />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="brand" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8 space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <ContentManagerCard 
                        contentId="platformBrand" 
                        title="Platform Name & Tagline" 
                        context="App Branding" 
                        defaultHeadline="letnix" 
                        defaultSubheadline="Intelligence that connects" 
                    />
                    <ImageManagerCard 
                        contentId="platformBrand" 
                        title="Platform Logo" 
                        context="App Branding" 
                        defaultImageUrl="" 
                        defaultImageHint="app logo" 
                    />
                </div>
                <FooterManager />
            </Card>
        </TabsContent>

        <TabsContent value="about" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <ContentManagerCard contentId="aboutPage" title="About Us Copy" context="Corporate Story" defaultHeadline="We bridge the gap between Strategy and Technology." defaultSubheadline="Letnix delivers end-to-end telecommunications and security solutions through deep industry expertise and AI-driven execution." />
                    <ImageManagerCard contentId="aboutUsHeroImage" title="About Hero Visual" context="Corporate Story" defaultImageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" defaultImageHint="team meeting" />
                </div>
            </Card>
        </TabsContent>

        <TabsContent value="advertise" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <ContentManagerCard contentId="advertisePage" title="Advertise Copy" context="Partner Growth" defaultHeadline="Advertise With Us" defaultSubheadline="Connect with enterprise IT decision-makers and technology influencers across our global marketplace." />
                    <ImageManagerCard contentId="advertiseHeroImage" title="Advertise Visual" context="Partner Growth" defaultImageUrl="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop" defaultImageHint="future technology" />
                </div>
            </Card>
        </TabsContent>

        <TabsContent value="contact" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <ContentManagerCard contentId="contactPage" title="Get in Touch Copy" context="Lead Intake" defaultHeadline="Get in Touch" defaultSubheadline="Whether you're looking for enterprise infrastructure or specialized compliance audits, our consultants are ready to help." />
                    <ImageManagerCard contentId="contactHeroImage" title="Contact Visual" context="Lead Intake" defaultImageUrl="https://images.unsplash.com/photo-1557426272-fc759fbb7a8d?q=80&w=1470&auto=format&fit=crop" defaultImageHint="customer support" />
                </div>
            </Card>
        </TabsContent>

        <TabsContent value="leadership" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8"><LeadershipManager /></Card>
        </TabsContent>

        <TabsContent value="testimonials" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8"><TestimonialsManager /></Card>
        </TabsContent>

        <TabsContent value="categories" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8"><FeaturedCategoriesManager /></Card>
        </TabsContent>

        <TabsContent value="taxonomy" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8"><TaxonomyManager /></Card>
        </TabsContent>

        <TabsContent value="careers" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 p-8"><JobManager /></Card>
        </TabsContent>
    </Tabs>
  );
}
