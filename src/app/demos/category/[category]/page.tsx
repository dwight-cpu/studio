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
import { Loader2, Video, Rocket, ArrowRight, Star, ChevronRight, LayoutGrid, CheckCircle2, ShieldCheck, SlidersHorizontal, ChevronDown } from 'lucide-react';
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
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-black uppercase italic">Request a Demo</DialogTitle>
          <DialogDescription className="font-medium">
            Schedule a technical deep-dive for <strong>{service.title}</strong>.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
                            <FormControl><Input className="h-11" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Work Email</FormLabel>
                            <FormControl><Input type="email" className="h-11" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Organization</FormLabel>
                            <FormControl><Input className="h-11" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <DialogFooter className="pt-4">
                    <Button type="submit" disabled={isSubmitting} className="w-full font-black uppercase tracking-widest text-[10px] h-12">
                         {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Initialize Request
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
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl border-muted/40 group bg-card/40 backdrop-blur-sm">
        <CardHeader className="p-0">
            <div className="aspect-video relative bg-muted overflow-hidden">
              <Image
                src={service.imageUrl}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint={service.imageHint}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute top-3 left-3">
                  <BrandIdentity name={service.seller.name} logoPath={service.logoPath} size="xs" className="h-8 w-8 rounded-lg shadow-xl" />
              </div>
              <div className="absolute bottom-3 right-3">
                  <div className="flex items-center gap-1.5 bg-background/80 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                      <Star className="h-3 w-3 text-primary fill-primary" />
                      <span className="text-[10px] font-black">{service.rating.toFixed(1)}</span>
                  </div>
              </div>
            </div>
        </CardHeader>
        <CardContent className="p-5 flex-grow space-y-4">
            <div className="space-y-1">
                <CardTitle className="text-lg font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2 h-12">{service.title}</CardTitle>
                <CardDescription className="text-[10px] font-black uppercase tracking-widest text-primary/70">{service.seller.name}</CardDescription>
            </div>
            
             <div className="space-y-2">
                {service.features.slice(0, 2).map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-muted-foreground font-medium">
                        <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                        <span className="line-clamp-1">{f}</span>
                    </div>
                ))}
             </div>

             <div className="flex items-baseline gap-1 pt-2 border-t border-white/5 mt-auto">
                {service.price > 0 ? (
                    <>
                        <p className="text-2xl font-black">${service.price.toLocaleString()}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">/mo</p>
                    </>
                ) : (
                    <p className="text-sm font-black uppercase tracking-widest text-muted-foreground">Custom Quote</p>
                )}
            </div>
        </CardContent>
        <CardFooter className="p-5 pt-0 flex flex-col gap-3">
           <div className="grid grid-cols-2 gap-2 w-full">
             {service.demoUrl ? (
                <Button className="font-black uppercase tracking-widest text-[9px] h-10 shadow-lg shadow-primary/20" onClick={() => setIsDemoOpen(true)}>
                  <Video className="mr-1.5 h-3.5 w-3.5" />
                  Watch Demo
                </Button>
              ) : (
                <DemoRequestDialog service={service}>
                  <Button className="w-full font-black uppercase tracking-widest text-[9px] h-10" variant="outline">Request Demo</Button>
                </DemoRequestDialog>
              )}
              {service.trialUrl && (
                 <Button asChild variant="secondary" className="font-black uppercase tracking-widest text-[9px] h-10 shadow-md">
                    <Link href={service.trialUrl} target="_blank">
                        <Rocket className="mr-1.5 h-3.5 w-3.5" />
                        Start Trial
                    </Link>
                 </Button>
              )}
           </div>
          
            <CartControls item={cartItem} size="sm" className="w-full h-10 font-black uppercase tracking-widest text-[9px]" />
           
            <div className="flex items-center justify-center space-x-2 pt-2 border-t border-white/5 w-full">
                <Checkbox
                    id={`compare-${service.id}`}
                    onCheckedChange={onSelect}
                    checked={isSelected}
                    disabled={selectionDisabled && !isSelected}
                    className="h-3.5 w-3.5"
                />
                <label
                    htmlFor={`compare-${service.id}`}
                    className="text-[10px] font-black uppercase tracking-widest cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
                >
                    Compare Specs
                </label>
            </div>
        </CardFooter>
      </Card>
      {service.demoUrl && (
        <Dialog open={isDemoOpen} onOpenChange={setIsDemoOpen}>
          <DialogContent className="max-w-4xl p-0 border-none bg-black shadow-2xl overflow-hidden rounded-2xl">
            <DialogHeader className="sr-only">
              <DialogTitle>{service.title} Demo</DialogTitle>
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
                        title: 'Selection Limit Reached',
                        description: 'You can compare a maximum of 4 services.'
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
        <div className="space-y-12 pb-24">
            <div className="flex flex-col gap-6">
                <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                    <Link href="/demos" className="hover:text-primary transition-colors">The Showcase</Link>
                    <ChevronRight className="h-3 w-3" />
                    <span className="text-primary">{categoryName}</span>
                </nav>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase italic leading-none">{categoryName} <span className="text-primary">Showcase</span></h1>
                        <p className="text-muted-foreground text-sm font-medium">Deep-dive demos and instant trials from verified ecosystem leaders.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-12 px-6 gap-2 border-primary/20 hover:bg-primary/5 font-black uppercase tracking-widest text-[10px]">
                                    <SlidersHorizontal className="h-4 w-4 text-chart-4" />
                                    Launch Wizard
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-[300px] max-h-[400px] overflow-y-auto">
                                <DropdownMenuLabel className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Switch Domain Showcase</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {configuratorCategories.map(({ name, slug }) => (
                                    <DropdownMenuItem key={name} asChild className="text-xs font-bold uppercase tracking-wider">
                                        <Link href={`/demos/category/${slug}`}>{name}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button asChild variant="outline" className="h-12 font-black uppercase tracking-widest text-[10px] px-6 border-white/10">
                            <Link href={`/commerce?category=${encodeURIComponent(categoryName)}`}>
                                <LayoutGrid className="mr-2 h-4 w-4" /> Full Category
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
                <div className="text-center py-24 space-y-6 bg-card/20 rounded-3xl border border-dashed border-white/5">
                    <div className="bg-primary/10 p-6 rounded-full w-fit mx-auto">
                        <ShieldCheck className="h-12 w-12 text-primary opacity-30" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-black uppercase italic">Vetting in Progress</h3>
                        <p className="text-muted-foreground max-w-xs mx-auto">No interactive demos are currently live for this domain. Please check back shortly or consult with our AI assistant.</p>
                    </div>
                    <Button asChild className="font-black uppercase tracking-widest text-[10px] h-11 px-8">
                        <Link href="/demos">Return to Showcase</Link>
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
