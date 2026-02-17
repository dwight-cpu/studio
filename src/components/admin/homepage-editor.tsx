
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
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
import { Loader2, PlusCircle, Edit, Trash2, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase, useDoc } from '@/firebase';
import { collection, query, orderBy, doc, writeBatch, getDocs } from 'firebase/firestore';
import type { Testimonial, HomepageFeaturedCategory, HomepageContent } from '@/lib/types';
import { addOrUpdateTestimonial, deleteTestimonial, updateHomepageContent } from '@/app/actions/homepage-actions';
import { categoryDetails } from '@/lib/category-data';
import { categoryIconMap } from '@/lib/category-icons';
import { defaultTestimonials } from '@/lib/homepage-data';
import Image from 'next/image';
import { Skeleton } from '../ui/skeleton';

const testimonialSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  testimonial: z.string().min(10, 'Testimonial must be at least 10 characters'),
  avatar: z.string().url('Must be a valid URL'),
  imageHint: z.string().optional(),
});

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

const allCategories = Object.keys(categoryDetails).sort();

const homepageContentSchema = z.object({
  id: z.string().min(1),
  imageUrl: z.string().url('Must be a valid URL.'),
  imageHint: z.string().min(1, 'Image hint is required.'),
});

type HomepageContentFormValues = z.infer<typeof homepageContentSchema>;


function ImageManagerCard({ contentId, title, defaultImageUrl, defaultImageHint }: { contentId: string, title: string, defaultImageUrl: string, defaultImageHint: string }) {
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
        setIsSubmitting(true);
        const result = await updateHomepageContent(values);
        if (result.success) {
            toast({ title: 'Success', description: `${title} image has been updated.` });
        } else {
            toast({ variant: 'destructive', title: 'Error', description: result.error });
        }
        setIsSubmitting(false);
    };

    const imageUrl = form.watch('imageUrl');

    return (
         <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>{title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isLoading ? (
                            <Skeleton className="h-40 w-full" />
                        ) : (
                            <div className="relative h-40 w-full rounded-md border bg-muted overflow-hidden">
                                {imageUrl ? (
                                    <Image src={imageUrl} alt={title} fill className="object-cover" />
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                        <ImageIcon className="h-8 w-8" />
                                        <span className="text-xs mt-1">No image</span>
                                    </div>
                                )}
                            </div>
                        )}
                         <div>
                            <a href="https://unsplash.com/s/photos/business" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline flex items-center gap-1">
                                Find images on Unsplash <LinkIcon className="h-3 w-3"/>
                            </a>
                            <p className="text-xs text-muted-foreground">Right-click on an image and select &quot;Copy Image Address&quot; to get the URL.</p>
                        </div>
                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image URL</FormLabel>
                                    <FormControl><Input placeholder="https://images.unsplash.com/..." {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="imageHint"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image AI Hint</FormLabel>
                                    <FormControl><Input placeholder="e.g. business meeting" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                         <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </Form>
    )
}

function HomepageContentManager() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Manage Page Images</CardTitle>
            <CardDescription>Update the main hero images displayed on various pages.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
            <ImageManagerCard 
                contentId="heroImage"
                title="Homepage Hero"
                defaultImageUrl="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop"
                defaultImageHint="IT services marketplace"
            />
            <ImageManagerCard 
                contentId="partnerCtaImage"
                title="Homepage Partner CTA"
                defaultImageUrl="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1470&auto=format&fit=crop"
                defaultImageHint="business partnership meeting"
            />
             <ImageManagerCard 
                contentId="aboutUsHeroImage"
                title="About Us Page Hero"
                defaultImageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                defaultImageHint="team meeting"
            />
             <ImageManagerCard 
                contentId="listingsCreateHeroImage"
                title="Partner Page Hero"
                defaultImageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop"
                defaultImageHint="business handshake"
            />
             <ImageManagerCard 
                contentId="loginPageHeroImage"
                title="Login Page Hero"
                defaultImageUrl="https://picsum.photos/seed/loginpage/1470/800"
                defaultImageHint="secure login"
            />
        </CardContent>
    </Card>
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
      form.reset({ name: '', title: '', testimonial: '', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=800&auto=format&fit=crop', imageHint: 'person portrait' });
    }
    setIsDialogOpen(true);
  };

  const handleFormSubmit = async (values: TestimonialFormValues) => {
    setIsSubmitting(true);
    const result = await addOrUpdateTestimonial(values);
    if (result.success) {
      toast({ title: result.id ? 'Testimonial Updated' : 'Testimonial Added' });
      setIsDialogOpen(false);
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    setIsDeleting(id);
    const result = await deleteTestimonial(id);
    if (result.success) {
      toast({ title: 'Testimonial Deleted' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsDeleting(null);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Manage Testimonials</CardTitle>
          <CardDescription>Add, edit, or delete testimonials shown on the homepage.</CardDescription>
        </div>
        <Button onClick={() => handleOpenDialog()}><PlusCircle className="mr-2 h-4 w-4" /> Add New</Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoading && <p>Loading testimonials...</p>}
          {testimonials.map(t => (
            <Card key={t.id || t.name} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{t.name} <span className="font-normal text-muted-foreground">- {t.title}</span></p>
                <p className="text-sm text-muted-foreground italic">&quot;{t.testimonial.substring(0, 50)}...&quot;</p>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(t)}><Edit className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(t.id)} disabled={isDeleting === t.id}>
                  {isDeleting === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4 text-destructive" />}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </CardContent>
       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingTestimonial ? 'Edit' : 'Add'} Testimonial</DialogTitle>
            <DialogDescription>Fill in the details for the customer testimonial.</DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Author Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="title" render={({ field }) => (
                <FormItem><FormLabel>Author Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="testimonial" render={({ field }) => (
                <FormItem><FormLabel>Testimonial</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="avatar" render={({ field }) => (
                <FormItem><FormLabel>Avatar URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <DialogFooter>
                <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
                <Button type="submit" disabled={isSubmitting}>{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </Card>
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
                toast({ variant: 'destructive', title: 'Limit Reached', description: 'You can only feature up to 6 categories.' });
                return prev; // Return previous state without changes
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
        toast({ variant: 'destructive', title: 'Error', description: 'Firestore service is not available.' });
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
        toast({ title: 'Featured Categories Updated'});

    } catch (error: any) {
        console.error("Error saving featured categories:", error);
        toast({ variant: 'destructive', title: 'Save Failed', description: error.message || 'An unexpected error occurred.' });
    } finally {
        setIsSubmitting(false);
    }
  }
  
  return (
    <Card>
        <CardHeader>
            <CardTitle>Manage Featured Categories</CardTitle>
            <CardDescription>Select up to 6 service categories to feature on the homepage.</CardDescription>
        </CardHeader>
        <CardContent>
            {isLoading ? (
                <p>Loading categories...</p>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {allCategories.map(name => (
                        <div key={name} className="flex items-center space-x-2">
                            <Checkbox 
                                id={name}
                                checked={selectedCategories.has(name)}
                                onCheckedChange={(checked) => handleCategoryToggle(name, !!checked)}
                            />
                            <label htmlFor={name} className="text-sm font-medium leading-none cursor-pointer">{name}</label>
                        </div>
                    ))}
                </div>
            )}
        </CardContent>
        <CardFooter>
            <Button onClick={handleSaveChanges} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
            </Button>
        </CardFooter>
    </Card>
  )
}


export function HomepageEditor() {
  return (
    <div className="space-y-8">
      <HomepageContentManager />
      <TestimonialsManager />
      <FeaturedCategoriesManager />
    </div>
  );
}
