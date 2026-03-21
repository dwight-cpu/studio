'use client';

import { useState, useMemo, Suspense, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams, useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Video, Rocket, ArrowRight, Star, ChevronRight, LayoutGrid, CheckCircle2, ShieldCheck, SlidersHorizontal, ChevronDown, PlayCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { sendDemoRequestEmail } from '@/app/actions/send-demo-request-email';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from '@/components/ui/checkbox';
import { ComparisonToolbar } from '@/components/comparison-toolbar';
import { BackButton } from '@/components/back-button';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';
import { categoryDetails } from '@/lib/category-data';
import { motion } from 'framer-motion';
import { BrandIdentity } from '@/components/brand-identity';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { configuratorData } from '@/lib/service-configurators';

const demoRequestSchema = z.object({
  name: z.string().min(2, "Name is required."),
  email: z.string().email("A valid email is required."),
  company: z.string().optional(),
  productName: z.string(),
});

type DemoRequestFormValues = z.infer<typeof demoRequestSchema>;

function DemoRequestDialog({ service, children }: { service: Service; children: React.ReactNode }) {
  const { user } = useUser();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<DemoRequestFormValues>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      productName: service.title,
    },
  });

  useEffect(() => {
    if (user && open) {
        form.reset({
            name: user.displayName || '',
            email: user.email || '',
            company: '',
            productName: service.title,
        });
    }
  }, [user, open, form, service.title]);


  const onSubmit = async (values: DemoRequestFormValues) => {
    setIsSubmitting(true);
    const result = await sendDemoRequestEmail(values);
    if (result.success) {
      toast({
        title: "Request Sent!",
        description: `Your demo request for ${service.title} has been submitted.`,
      });
      setOpen(false);
    } else {
      toast({
        variant: "destructive",
        title: "Request Failed",
        description: result.error || "There was an issue submitting your request.",
      });
    }
    setIsSubmitting(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="font-bold uppercase tracking-tight text-xl italic">Request Technical Demo</DialogTitle>
          <DialogDescription className="font-semibold text-xs uppercase tracking-widest mt-2">
            Schedule a session for <strong>{service.title}</strong>.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 pt-6">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Authorized Name</FormLabel>
                            <FormControl><Input className="h-12 bg-muted/20 border-none font-medium" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Corporate Email</FormLabel>
                            <FormControl><Input type="email" className="h-12 bg-muted/20 border-none font-medium" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Organization</FormLabel>
                            <FormControl><Input className="h-12 bg-muted/20 border-none font-medium" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <DialogFooter className="pt-6">
                    <Button type="submit" disabled={isSubmitting} className="w-full font-bold uppercase tracking-widest text-[11px] h-14 shadow-lg shadow-primary/20">
                         {isSubmitting ? <Loader2 className="mr-3 h-5 w-5 animate-spin" /> : <PlayCircle className="mr-3 h-5 w-5" />}
                        Initialize Session
                    </Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


function ServiceDemoCard({ service, onSelect, isSelected, selectionDisabled }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; }) {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const cartItem: CartItem = {
      id: service.id,
      name: service.title,
      provider: service.seller.name,
      price: service.price,
      quantity: 1,
      logoPath: service.logoPath,
      logoHint: service.logoHint,
  };

  return (
    <>
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl border-muted/40 group bg-card/40 backdrop-blur-sm rounded-3xl hover:border-primary/20">
        <CardHeader className="p-0">
            <div className="aspect-video relative bg-muted overflow-hidden">
              <Image
                src={service.imageUrl}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                data-ai-hint={service.imageHint}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors" />
              <div className="absolute top-4 left-4">
                  <BrandIdentity name={service.seller.name} logoPath={service.logoPath} size="xs" className="h-10 w-14 rounded-lg shadow-2xl ring-1 ring-white/10" />
              </div>
              <div className="absolute bottom-4 right-4">
                  <div className="flex items-center gap-2 bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow-xl">
                      <Star className="h-3.5 w-3.5 text-primary fill-primary" />
                      <span className="text-[11px] font-black">{service.rating.toFixed(1)}</span>
                  </div>
              </div>
            </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow space-y-5">
            <div className="space-y-1.5">
                <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2 h-14">{service.title}</CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80">{service.seller.name}</CardDescription>
            </div>
            
             <div className="space-y-3">
                {service.features.slice(0, 2).map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        <span className="line-clamp-1">{f}</span>
                    </div>
                ))}
             </div>

             <div className="flex items-baseline gap-1.5 pt-4 border-t border-white/5 mt-auto">
                {service.price > 0 ? (
                    <>
                        <p className="text-2xl font-black tracking-tighter">${service.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">/mo unit</p>
                    </>
                ) : (
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground/60">Enterprise Quote Only</p>
                )}
            </div>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex flex-col gap-4">
           <div className="grid grid-cols-2 gap-3 w-full">
             {service.demoUrl ? (
                <Button className="font-bold uppercase tracking-widest text-[10px] h-12 shadow-lg shadow-primary/20 rounded-xl" onClick={() => setIsDemoOpen(true)}>
                  <Video className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              ) : (
                <DemoRequestDialog service={service}>
                  <Button className="w-full font-bold uppercase tracking-widest text-[10px] h-12 rounded-xl" variant="outline">Request Session</Button>
                </DemoRequestDialog>
              )}
              {service.trialUrl && (
                 <Button asChild variant="secondary" className="font-bold uppercase tracking-widest text-[10px] h-12 shadow-md rounded-xl">
                    <Link href={service.trialUrl} target="_blank">
                        <Rocket className="mr-2 h-4 w-4" />
                        Start Trial
                    </Link>
                 </Button>
              )}
           </div>
          
            <CartControls item={cartItem} size="sm" className="w-full h-12 font-bold uppercase tracking-widest text-[10px] rounded-xl" />
           
            <div className="flex items-center justify-center space-x-3 pt-3 border-t border-white/5 w-full opacity-60 hover:opacity-100 transition-opacity">
                <Checkbox
                    id={`compare-${service.id}`}
                    onCheckedChange={onSelect}
                    checked={isSelected}
                    disabled={selectionDisabled && !isSelected}
                    className="h-4 w-4"
                />
                <label
                    htmlFor={`compare-${service.id}`}
                    className="text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer"
                >
                    Compare
                </label>
            </div>
        </CardFooter>
      </Card>
      {service.demoUrl && (
        <Dialog open={isDemoOpen} onOpenChange={setIsDemoOpen}>
          <DialogContent className="max-w-5xl p-0 border-none bg-black shadow-2xl overflow-hidden rounded-[2rem]">
            <DialogHeader className="sr-only">
              <DialogTitle>{service.title} Product Walkthrough</DialogTitle>
            </DialogHeader>
            <AspectRatio ratio={16 / 9}>
              <iframe
                src={service.demoUrl}
                title={service.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </AspectRatio>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

function CategoryPageContent() {
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const categorySlug = params.category as string;

    const slugify = (str: string) => str.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '').replace(/&/g, 'and');

    const { categoryName, services } = useMemo(() => {
        const name = Object.keys(categoryDetails).find(catName => slugify(catName) === categorySlug);
        
        if (!name) return { categoryName: null, services: [] };

        const filteredServices = allGeneratedServices.filter(
            service => service.category === name && (service.demoUrl || service.trialUrl)
        );
        return { categoryName: name, services: filteredServices };
    }, [categorySlug]);
    
    const [selectedServices, setSelectedServices] = useState<Service[]>([]);
    
    const configuratorCategories = Object.keys(configuratorData).sort().map(name => ({
        name: name,
        slug: slugify(name),
    }));

    if (!categoryName) {
        notFound();
    }
    
    const handleSelectService = (service: Service) => {
        setSelectedServices(prev => {
            const isSelected = prev.some(s => s.id === service.id);
            if (isSelected) {
                return prev.filter(s => s.id !== service.id);
            } else {
                if (prev.length >= 4) {
                    toast({
                        variant: 'destructive',
                        title: 'Matrix Overload',
                        description: 'You can compare a maximum of 4 solutions simultaneously.'
                    });
                    return prev;
                }
                return [...prev, service];
            }
        });
    };
    
    const handleCompare = () => {
        const ids = selectedServices.map(s => s.id).join(',');
        router.push(`/compare?ids=${ids}`);
    };

    return (
        <div className="space-y-12 pb-24 px-4 sm:px-0">
            <div className="flex flex-col gap-8">
                <nav className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
                    <Link href="/demos" className="hover:text-primary transition-colors">THE SHOWCASE</Link>
                    <ChevronRight className="h-3 w-3" />
                    <span className="text-primary">{categoryName}</span>
                </nav>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="space-y-3">
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic leading-none">{categoryName} <span className="text-primary">Showcase</span></h1>
                        <p className="text-muted-foreground text-sm font-semibold uppercase tracking-[0.15em] opacity-80">Deep-dive technical walkthroughs and instant sandbox trials from verified leaders.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-12 px-6 gap-3 border-primary/20 hover:bg-primary/5 font-bold uppercase tracking-widest text-[10px] rounded-xl shadow-lg">
                                    <SlidersHorizontal className="h-4 w-4 text-chart-4" />
                                    Launch Wizard
                                    <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[300px] max-h-[400px] overflow-y-auto rounded-xl">
                                <DropdownMenuLabel className="text-[10px] uppercase font-bold tracking-[0.3em] text-muted-foreground">Select Domain for Configuration</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {configuratorCategories.map(({ name, slug }) => (
                                    <DropdownMenuItem key={name} asChild className="text-xs font-bold uppercase tracking-wider py-3">
                                        <Link href={`/configure/${slug}`}>{name}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button asChild variant="outline" className="h-12 font-bold uppercase tracking-widest text-[10px] px-8 border-white/10 rounded-xl hover:bg-white/5">
                            <Link href={`/commerce?category=${encodeURIComponent(categoryName)}`}>
                                <LayoutGrid className="mr-3 h-4 w-4" /> View Full Domain Index
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            {services.length > 0 ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {services.map(service => {
                        const isSelected = selectedServices.some(s => s.id === service.id);
                        const selectionDisabled = selectedServices.length >= 4;
                        return (
                             <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                             >
                                <ServiceDemoCard 
                                    service={service}
                                    onSelect={() => handleSelectService(service)}
                                    isSelected={isSelected}
                                    selectionDisabled={selectionDisabled}
                                />
                             </motion.div>
                        )
                    })}
                </div>
            ) : (
                <div className="text-center py-32 space-y-10 bg-card/20 rounded-[3rem] border border-dashed border-white/5 shadow-inner">
                    <div className="bg-primary/10 p-10 rounded-full w-fit mx-auto ring-8 ring-primary/5">
                        <ShieldCheck className="h-16 w-16 text-primary opacity-30" />
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-3xl font-black uppercase italic tracking-tighter">Market Vetting in Progress</h3>
                        <p className="text-muted-foreground max-w-sm mx-auto font-semibold uppercase tracking-[0.15em] text-xs leading-relaxed">No interactive sessions are currently live for this specific technical domain. Please check back shortly or consult with our AI guide.</p>
                    </div>
                    <Button asChild className="font-bold uppercase tracking-widest text-[10px] h-12 px-12 rounded-xl shadow-lg">
                        <Link href="/demos">Return to Showcase Hub</Link>
                    </Button>
                </div>
            )}

             <ComparisonToolbar 
                selectedServices={selectedServices}
                onCompare={handleCompare}
                onClear={() => setSelectedServices([])}
            />
        </div>
    );
}

export default function CategoryDemosPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
            <CategoryPageContent />
        </Suspense>
    )
}
