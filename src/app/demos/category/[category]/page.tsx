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
import { Loader2, Video, Rocket, ArrowRight } from 'lucide-react';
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
          <DialogTitle>Request a Demo</DialogTitle>
          <DialogDescription>
            Request a personalized demo for <strong>{service.title}</strong>. Our team will get back to you shortly.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                 <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl><Input {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl><Input type="email" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Company (Optional)</FormLabel>
                            <FormControl><Input {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <DialogFooter>
                    <Button type="submit" disabled={isSubmitting}>
                         {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Submit Request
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
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-4">
            <div className="aspect-video relative bg-muted rounded-md overflow-hidden border">
              <Image
                src={service.imageUrl}
                alt={service.title}
                fill
                className="object-cover"
                data-ai-hint={service.imageHint}
                loading="lazy"
              />
            </div>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow space-y-2">
            <CardTitle className="text-base font-bold line-clamp-2">{service.title}</CardTitle>
            <CardDescription className="text-xs">by {service.seller.name}</CardDescription>
             <div className="flex items-baseline gap-1 pt-2">
                {service.price > 0 ? (
                    <>
                        <p className="text-2xl font-bold">${service.price.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">/mo</p>
                    </>
                ) : (
                    <p className="text-lg font-semibold">Contact for Price</p>
                )}
            </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex flex-col items-start gap-3">
           <div className="w-full flex flex-col gap-2">
             {service.demoUrl ? (
                <Button className="w-full" onClick={() => setIsDemoOpen(true)}>
                  <Video className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              ) : (
                <DemoRequestDialog service={service}>
                  <Button className="w-full">Request a Demo</Button>
                </DemoRequestDialog>
              )}
              {service.trialUrl && (
                 <Button asChild variant="secondary" className="w-full">
                    <Link href={service.trialUrl} target="_blank">
                        <Rocket className="mr-2 h-4 w-4" />
                        Start Free Trial
                    </Link>
                 </Button>
              )}
           </div>
          
            <CartControls item={cartItem} />
           
            <div className="flex items-center space-x-2 pt-2 border-t w-full">
                <Checkbox
                    id={`compare-${service.id}`}
                    onCheckedChange={onSelect}
                    checked={isSelected}
                    disabled={selectionDisabled && !isSelected}
                />
                <label
                    htmlFor={`compare-${service.id}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    Compare
                </label>
            </div>
        </CardFooter>
      </Card>
      {service.demoUrl && (
        <Dialog open={isDemoOpen} onOpenChange={setIsDemoOpen}>
          <DialogContent className="max-w-4xl p-0 border-0">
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
                className="w-full h-full rounded-lg"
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

    const { categoryName, services } = useMemo(() => {
        const slugify = (str: string) => str.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '');
        const name = Object.keys(categoryDetails).find(catName => slugify(catName) === categorySlug);
        
        if (!name) return { categoryName: null, services: [] };

        const filteredServices = allGeneratedServices.filter(
            service => service.category === name && (service.demoUrl || service.trialUrl)
        );
        return { categoryName: name, services: filteredServices };
    }, [categorySlug]);
    
    const [selectedServices, setSelectedServices] = useState<Service[]>([]);
    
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
        <div className="space-y-8">
            <BackButton />
            <h1 className="text-3xl font-bold tracking-tight">Demos for {categoryName}</h1>

            {services.length > 0 ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {services.map(service => {
                        const isSelected = selectedServices.some(s => s.id === service.id);
                        const selectionDisabled = selectedServices.length >= 4;
                        return (
                             <ServiceDemoCard 
                                key={service.id} 
                                service={service}
                                onSelect={() => handleSelectService(service)}
                                isSelected={isSelected}
                                selectionDisabled={selectionDisabled}
                            />
                        )
                    })}
                </div>
            ) : (
                <Card className="text-center p-8">
                    <CardTitle>No Demos Available</CardTitle>
                    <CardDescription>There are currently no demos or trials for this category.</CardDescription>
                </Card>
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
        <Suspense fallback={<Loader2 className="h-8 w-8 animate-spin" />}>
            <CategoryPageContent />
        </Suspense>
    )
}
