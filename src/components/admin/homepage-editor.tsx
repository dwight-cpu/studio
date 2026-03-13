'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2, PlusCircle, Edit, Trash2, Image as ImageIcon, Link as LinkIcon, Star, Layers, Sparkles, Monitor, Quote, Users, LayoutTemplate, Building, Network, X, ArrowRight, Download } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase, useDoc, errorEmitter, FirestorePermissionError } from '@/firebase';
import { collection, query, orderBy, doc, writeBatch, getDocs, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import type { Testimonial, HomepageFeaturedCategory, HomepageContent, LeadershipMember } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';
import { categoryIconMap } from '@/lib/category-icons';
import { defaultTestimonials } from '@/lib/homepage-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { rawProviderData } from '@/lib/providers';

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

const taxonomySchema = z.object({
    id: z.string().optional(),
    name: z.string().min(2, "Category name is required."),
    companies: z.array(z.string()).min(1, "Provide at least one example company."),
});

type TaxonomyFormValues = z.infer<typeof taxonomySchema>;

const allCategories = Object.keys(categoryDetails).sort();

const homepageContentSchema = z.object({
  id: z.string().min(1),
  imageUrl: z.string().url('Must be a valid URL.'),
  imageHint: z.string().min(1, 'Image hint is required.'),
});

type HomepageContentFormValues = z.infer<typeof homepageContentSchema>;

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
                imageUrl: contentData.imageUrl,
                imageHint: contentData.imageHint,
            });
        }
    }, [contentData, form, contentId]);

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
                const permissionError = new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'update',
                    requestResourceData: dataToSave,
                });
                errorEmitter.emit('permission-error', permissionError);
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
                                    <Image src={imageUrl} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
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
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingMember, setEditingMember] = useState<LeadershipMember | null>(null);

  const teamQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'leadershipMembers'), orderBy('order')) : null), [firestore]);
  const { data: teamMembers, isLoading } = useCollection<LeadershipMember>(teamQuery);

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
        <Button onClick={() => handleOpenDialog()} size="sm" className="font-bold uppercase tracking-widest text-[11px] h-10 px-6">
            <PlusCircle className="mr-2 h-4 w-4" /> Add Member
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers?.map(member => (
            <Card key={member.id} className="overflow-hidden border-none shadow-lg bg-card/50">
                <div className="relative aspect-square">
                    <Image src={member.imageUrl} alt={member.name} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <CardHeader className="pb-2">
                    <CardTitle className="text-base font-bold">{member.name}</CardTitle>
                    <CardDescription className="text-xs font-black uppercase text-primary tracking-widest">{member.title}</CardDescription>
                </CardHeader>
                <CardFooter className="bg-muted/10 p-2 justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => handleOpenDialog(member)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive" onClick={() => handleDelete(member.id)}><Trash2 className="h-4 w-4" /></Button>
                </CardFooter>
            </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle className="uppercase italic font-black">Executive Profile</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-bold uppercase">Name</FormLabel><FormControl><Input className="h-11" {...field} /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-bold uppercase">Title</FormLabel><FormControl><Input className="h-11" {...field} /></FormControl></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="bio" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Bio</FormLabel><FormControl><Textarea className="min-h-[100px]" {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="imageUrl" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Portrait URL</FormLabel><FormControl><Input className="h-11" {...field} /></FormControl></FormItem>
              )} />
              <FormField control={form.control} name="order" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-bold uppercase">Display Order</FormLabel><FormControl><Input className="h-11" type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} /></FormControl></FormItem>
              )} />
              <DialogFooter><Button type="submit" disabled={isSubmitting} className="font-bold uppercase tracking-widest text-[11px] h-11 px-8">Save Profile</Button></DialogFooter>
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
    const { data: dynamicCats, isLoading } = useCollection<TaxonomyFormValues>(taxonomyQuery);

    const form = useForm<TaxonomyFormValues>({
        resolver: zodResolver(taxonomySchema),
        defaultValues: { name: '', companies: [] }
    });

    const companies = form.watch('companies') || [];

    const handleAddCompany = (e?: React.KeyboardEvent) => {
        if (e && e.key !== 'Enter') return;
        if (e) e.preventDefault();
        
        const val = companyInput.trim();
        if (!val) return;
        
        if (companies.includes(val)) {
            toast({ variant: 'destructive', title: 'Duplicate Entry', description: `${val} is already in the list.` });
            return;
        }

        form.setValue('companies', [...companies, val]);
        setCompanyInput('');
    };

    const handleRemoveCompany = (name: string) => {
        form.setValue('companies', companies.filter(c => c !== name));
    };

    const handleImportStatic = (categoryName: string) => {
        const staticList = rawProviderData[categoryName] || [];
        form.setValue('name', categoryName);
        form.setValue('companies', staticList);
        setIsDialogOpen(true);
    };

    const handleFormSubmit = async (values: TaxonomyFormValues) => {
        if (!firestore) return;
        setIsSubmitting(true);
        const docId = values.id || values.name.toLowerCase().replace(/\s+/g, '-');
        const docRef = doc(firestore, 'dynamicCategories', docId);
        
        // Convert array to comma-separated string for persistence if needed, 
        // but keeping as array is better for the UI. The schema uses array.
        const dataToSave = {
            ...values,
            id: docId,
            companies: values.companies.join(', '), // Keeping it as a string in DB for compatibility with previous version
            createdAt: serverTimestamp()
        };

        setDoc(docRef, dataToSave, { merge: true })
            .then(() => {
                toast({ title: 'Marketplace Updated', description: `Category "${values.name}" is now live with ${values.companies.length} partners.` });
                setIsDialogOpen(false);
                form.reset();
            })
            .catch(async (e) => {
                errorEmitter.emit('permission-error', new FirestorePermissionError({
                    path: docRef.path,
                    operation: 'write',
                    requestResourceData: dataToSave
                }));
            })
            .finally(() => setIsSubmitting(false));
    };

    const handleDelete = async (id: string) => {
        if (!firestore || !confirm('Permanently remove this category override?')) return;
        const docRef = doc(firestore, 'dynamicCategories', id);
        deleteDoc(docRef).then(() => toast({ title: 'Taxonomy Override Purged' }));
    };

    return (
        <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-8 gap-6">
                <div className="space-y-1">
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter">Marketplace Taxonomy</h3>
                    <p className="text-sm text-muted-foreground font-medium">Manage infrastructure domains and individual technology partners.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="font-black uppercase tracking-widest text-[11px] h-11 px-6 border-white/10">
                                <Download className="mr-2 h-4 w-4" /> Import Standard Domain
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                            <DialogHeader>
                                <DialogTitle className="uppercase italic font-black">Import Domain Index</DialogTitle>
                                <DialogDescription>Select a standard domain to unlock its provider list for individual management.</DialogDescription>
                            </DialogHeader>
                            <ScrollArea className="h-[400px] mt-4 pr-4">
                                <div className="grid grid-cols-2 gap-2">
                                    {allCategories.map(cat => (
                                        <Button 
                                            key={cat} 
                                            variant="ghost" 
                                            className="justify-start text-xs font-bold uppercase h-10 px-4 hover:bg-primary/10 hover:text-primary rounded-lg"
                                            onClick={() => handleImportStatic(cat)}
                                        >
                                            {cat}
                                        </Button>
                                    ))}
                                </div>
                            </ScrollArea>
                        </DialogContent>
                    </Dialog>
                    <Button onClick={() => { form.reset({ name: '', companies: [] }); setIsDialogOpen(true); }} className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20">
                        <PlusCircle className="mr-2 h-4 w-4" /> Create New Domain
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dynamicCats?.map(cat => {
                    const companyList = typeof cat.companies === 'string' ? cat.companies.split(',').map(c => c.trim()) : cat.companies;
                    return (
                        <Card key={cat.id} className="bg-card/50 border-white/5 shadow-xl flex flex-col group">
                            <CardHeader className="pb-4">
                                <CardTitle className="text-lg font-bold uppercase italic text-primary">{cat.name}</CardTitle>
                                <CardDescription className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/60 flex items-center gap-2">
                                    <Network className="h-3 w-3" /> Managed Ecosystem
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                                <div className="flex flex-wrap gap-1.5">
                                    {companyList.slice(0, 12).map((comp, idx) => (
                                        <Badge key={idx} variant="secondary" className="bg-muted/30 text-[10px] uppercase font-bold px-2 py-0.5 border-white/5">{comp}</Badge>
                                    ))}
                                    {companyList.length > 12 && (
                                        <Badge variant="outline" className="text-[10px] uppercase font-bold">+{companyList.length - 12} More</Badge>
                                    )}
                                </div>
                            </CardContent>
                            <CardFooter className="bg-muted/10 p-3 justify-end gap-2">
                                <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-primary/10 hover:text-primary" onClick={() => {
                                    form.reset({
                                        id: cat.id,
                                        name: cat.name,
                                        companies: companyList
                                    });
                                    setIsDialogOpen(true);
                                }}><Edit className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(cat.id!)}><Trash2 className="h-4 w-4" /></Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle className="uppercase italic font-black text-xl">Manage Domain Ecosystem</DialogTitle>
                        <DialogDescription className="font-medium text-xs">Precisely add or remove technology partners from this domain.</DialogDescription>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8 pt-6">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Domain Title</FormLabel><FormControl><Input placeholder="e.g. SASE Security" className="h-12 text-base font-bold" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            
                            <div className="space-y-4">
                                <FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Active Partner List ({companies.length})</FormLabel>
                                <div className="flex gap-2">
                                    <Input 
                                        placeholder="Add company name..." 
                                        className="h-12" 
                                        value={companyInput} 
                                        onChange={(e) => setCompanyInput(e.target.value)}
                                        onKeyDown={handleAddCompany}
                                    />
                                    <Button type="button" variant="secondary" onClick={() => handleAddCompany()} className="h-12 px-6 font-bold">Add</Button>
                                </div>
                                <ScrollArea className="h-48 border rounded-xl bg-muted/20 p-4">
                                    <div className="flex flex-wrap gap-2">
                                        {companies.map(name => (
                                            <Badge key={name} className="h-8 px-3 gap-2 font-bold bg-white text-foreground border-border shadow-sm">
                                                {name}
                                                <button type="button" onClick={() => handleRemoveCompany(name)} className="hover:text-destructive"><X className="h-3 w-3" /></button>
                                            </Badge>
                                        ))}
                                        {companies.length === 0 && (
                                            <div className="flex items-center justify-center h-full w-full opacity-20 italic text-sm py-12">No partners added yet...</div>
                                        )}
                                    </div>
                                </ScrollArea>
                            </div>

                            <DialogFooter className="pt-4 gap-3">
                                <Button type="submit" disabled={isSubmitting} className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20">
                                    {isSubmitting ? <Loader2 className="animate-spin h-5 w-5 mr-3" /> : <Network className="h-5 w-5 mr-3" />}
                                    Sync Marketplace Records
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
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
    setEditingTestimonial(testimonial);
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
            const permissionError = new FirestorePermissionError({
                path: docRef.path,
                operation: editingTestimonial ? 'update' : 'create',
                requestResourceData: dataToSave,
            });
            errorEmitter.emit('permission-error', permissionError);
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
            const permissionError = new FirestorePermissionError({
                path: docRef.path,
                operation: 'delete',
            });
            errorEmitter.emit('permission-error', permissionError);
        })
        .finally(() => setIsDeleting(null));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h3 className="text-xl font-black uppercase italic tracking-tight">Social Proof Hub</h3>
            <p className="text-sm text-muted-foreground font-medium">Manage verified customer narratives and testimonials.</p>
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
                <Card key={t.id || t.name} className="overflow-hidden border-none shadow-lg bg-card/50 flex flex-col">
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary/20 bg-muted">
                            <Image src={t.avatar} alt={t.name} fill className="object-cover" />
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
                  <CardFooter className="bg-muted/10 p-3 flex justify-end gap-2">
                    <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-primary/10 hover:text-primary" onClick={() => handleOpenDialog(t)}><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDelete(t.id)} disabled={isDeleting === t.id}>
                      {isDeleting === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </Button>
                  </CardFooter>
                </Card>
              ))
          )}
      </div>

       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase italic tracking-tight">{editingTestimonial ? 'Update' : 'Capture'} Success Story</DialogTitle>
            <DialogDescription className="font-medium text-xs">Define the customer persona and their specific feedback narrative.</DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-5 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Author Name</FormLabel><FormControl><Input placeholder="Alex Ray" className="h-11 text-sm" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Professional Title</FormLabel><FormControl><Input placeholder="CTO, TechCorp" className="h-11 text-sm" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="testimonial" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">The Narrative</FormLabel><FormControl><Textarea placeholder="How did Letnix help their business?" className="min-h-[140px] text-sm resize-none" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="avatar" render={({ field }) => (
                <FormItem><FormLabel className="text-xs font-black uppercase tracking-widest text-muted-foreground">Avatar Identity URL</FormLabel><FormControl><Input placeholder="https://..." className="h-11 text-sm" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <DialogFooter className="pt-4">
                <DialogClose asChild><Button type="button" variant="ghost" className="font-bold uppercase tracking-widest text-xs h-11">Cancel</Button></DialogClose>
                <Button type="submit" disabled={isSubmitting} className="font-black uppercase tracking-widest text-xs px-8 h-11 shadow-lg shadow-primary/20">
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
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
  const { data: featuredCategoriesFromDB, isLoading } = useCollection<HomepageFeaturedCategory>(categoriesQuery);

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
                toast({ variant: 'destructive', title: 'Selection Overload', description: 'The homepage layout is optimized for a maximum of 6 featured categories.' });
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
    if (!firestore) {
        toast({ variant: 'destructive', title: 'Connection Failure', description: 'Database service unavailable.' });
        return;
    }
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
        snapshot.docs.forEach(doc => {
            batch.delete(doc.ref);
        });

        Array.from(selectedCategories).forEach((name, index) => {
            const docId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            const docRef = doc(collectionRef, docId);
            batch.set(docRef, {
                name: name,
                icon: findIcon(name),
                order: index,
                color: colors[index % colors.length]
            });
        });
        
        await batch.commit();
        toast({ title: 'Taxonomy Synchronized', description: 'Featured homepage domains updated successfully.' });

    } catch (error: any) {
        console.error("Error saving featured categories:", error);
        toast({ variant: 'destructive', title: 'Sync Failed', description: error.message || 'Check your permissions.' });
    } finally {
        setIsSubmitting(false);
    }
  }
  
  return (
    <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
            <div>
                <h3 className="text-xl font-black uppercase italic tracking-tighter">Strategic Spotlight</h3>
                <p className="text-sm text-muted-foreground font-medium">Select exactly 6 high-traffic categories to spotlight on the landing page.</p>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-muted/20 px-4 py-2 rounded-xl border border-white/5 shadow-inner">
                    <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Allocation:</span>
                    <span className={cn("text-base font-black", selectedCategories.size === 6 ? "text-primary" : "text-chart-2")}>{selectedCategories.size} / 6</span>
                </div>
                <Button onClick={handleSaveChanges} disabled={isSubmitting || selectedCategories.size === 0} className="font-black uppercase tracking-widest text-[11px] h-11 px-8 shadow-lg shadow-primary/20">
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Layers className="mr-2 h-4 w-4" />}
                    Sync Landing Page
                </Button>
            </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {allCategories.map(name => {
                const isSelected = selectedCategories.has(name);
                return (
                    <Card 
                        key={name} 
                        className={cn(
                            "cursor-pointer transition-all duration-300 border-2",
                            isSelected ? "bg-primary/10 border-primary shadow-lg shadow-primary/10" : "bg-card/30 border-transparent hover:bg-card/50"
                        )}
                        onClick={() => handleCategoryToggle(name, !isSelected)}
                    >
                        <CardContent className="p-4 flex items-center gap-3">
                            <Checkbox 
                                id={`cat-${name}`}
                                checked={isSelected}
                                onCheckedChange={(checked) => handleCategoryToggle(name, !!checked)}
                                className="pointer-events-none"
                            />
                            <label htmlFor={`cat-${name}`} className="text-xs font-bold uppercase tracking-wider cursor-pointer select-none truncate">
                                {name}
                            </label>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    </div>
  )
}

export function HomepageEditor() {
  return (
    <Tabs defaultValue="assets" className="space-y-8">
        <TabsList className="grid grid-cols-5 w-full max-w-4xl h-12 bg-card/50 border border-white/5 p-1 rounded-2xl backdrop-blur-xl">
            <TabsTrigger value="assets" className="rounded-xl font-black uppercase text-[11px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <ImageIcon className="mr-2 h-4 w-4" /> Brand
            </TabsTrigger>
            <TabsTrigger value="leadership" className="rounded-xl font-black uppercase text-[11px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Users className="mr-2 h-4 w-4" /> Team
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="rounded-xl font-black uppercase text-[11px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Star className="mr-2 h-4 w-4" /> Social
            </TabsTrigger>
            <TabsTrigger value="categories" className="rounded-xl font-black uppercase text-[11px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <LayoutTemplate className="mr-2 h-4 w-4" /> Spotlight
            </TabsTrigger>
            <TabsTrigger value="taxonomy" className="rounded-xl font-black uppercase text-[11px] tracking-widest data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Network className="mr-2 h-4 w-4" /> Taxonomy
            </TabsTrigger>
        </TabsList>

        <TabsContent value="assets" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black uppercase italic tracking-tighter flex items-center gap-2">
                        <ImageIcon className="h-6 w-6 text-primary" />
                        Global Visibility Assets
                    </CardTitle>
                    <CardDescription className="font-medium text-sm">Define the primary high-fidelity imagery used across the platform's core conversion funnels.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <ImageManagerCard 
                        contentId="heroImage"
                        title="Primary Hero"
                        context="Landing Page Entry"
                        defaultImageUrl="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop"
                        defaultImageHint="IT services marketplace"
                    />
                    <ImageManagerCard 
                        contentId="partnerCtaImage"
                        title="Partner Drive"
                        context="Vendor Onboarding CTA"
                        defaultImageUrl="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1470&auto=format&fit=crop"
                        defaultImageHint="business partnership meeting"
                    />
                    <ImageManagerCard 
                        contentId="aboutUsHeroImage"
                        title="Mission Vision"
                        context="About Us Page Identity"
                        defaultImageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                        defaultImageHint="team meeting"
                    />
                    <ImageManagerCard 
                        contentId="listingsCreateHeroImage"
                        title="Seller Gateway"
                        context="Listing Creation Workspace"
                        defaultImageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop"
                        defaultImageHint="business handshake"
                    />
                    <ImageManagerCard 
                        contentId="loginPageHeroImage"
                        title="Secure Auth"
                        context="Login Page Identity"
                        defaultImageUrl="https://picsum.photos/seed/loginpage/1470/800"
                        defaultImageHint="secure login"
                    />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="leadership" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                <CardContent className="p-8">
                    <LeadershipManager />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="testimonials" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                <CardContent className="p-8">
                    <TestimonialsManager />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="categories" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                <CardContent className="p-8">
                    <FeaturedCategoriesManager />
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="taxonomy" className="mt-0">
            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
                <CardContent className="p-8">
                    <TaxonomyManager />
                </CardContent>
            </Card>
        </TabsContent>
    </Tabs>
  );
}
