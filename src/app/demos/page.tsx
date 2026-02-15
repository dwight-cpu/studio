
'use client';
import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { useUser } from '@/firebase';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Video } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { sendDemoRequestEmail } from '../actions/send-demo-request-email';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";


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
      name: user?.displayName || '',
      email: user?.email || '',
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

function ServiceDemoCard({ service }: { service: Service }) {
  const isDemoAvailable = !!service.demoUrl;
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-4">
          <CardTitle className="text-base font-bold line-clamp-2">{service.title}</CardTitle>
          <CardDescription className="text-xs">by {service.seller.name}</CardDescription>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow">
          <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden border">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.imageHint}
              loading="lazy"
            />
          </AspectRatio>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          {isDemoAvailable ? (
            <Button className="w-full" onClick={() => setIsDemoOpen(true)}>
              <Video className="mr-2 h-4 w-4" />
              Watch Demo
            </Button>
          ) : (
            <DemoRequestDialog service={service}>
              <Button className="w-full">Request a Demo</Button>
            </DemoRequestDialog>
          )}
        </CardFooter>
      </Card>
      {isDemoAvailable && (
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


export default function DemosPage() {
  const servicesByCategory = useMemo(() => {
    return allGeneratedServices.reduce((acc, service) => {
      if (!acc[service.category]) {
        acc[service.category] = [];
      }
      acc[service.category].push(service);
      return acc;
    }, {} as Record<string, Service[]>);
  }, []);

  const sortedCategories = Object.keys(servicesByCategory).sort();

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4">
        <Video className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product Demos</h1>
          <p className="text-muted-foreground mt-1">
            Watch live demos or request one for services you're interested in.
          </p>
        </div>
      </div>

      <Accordion type="single" collapsible defaultValue={sortedCategories[0]} className="w-full space-y-2">
        {sortedCategories.map(category => (
          <AccordionItem key={category} value={category} className="border-b-0">
             <Card>
                <CardHeader className="p-0">
                     <AccordionTrigger className="text-xl font-semibold p-6 hover:no-underline">
                        {category}
                     </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 pt-0">
                        {servicesByCategory[category].map(service => (
                        <ServiceDemoCard key={service.id} service={service} />
                        ))}
                    </div>
                </AccordionContent>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
