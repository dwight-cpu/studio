'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, Loader2, Linkedin, Facebook, Instagram, Twitter, Link as LinkIcon, MessageSquare, Briefcase, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { sendContactEmail } from '../actions/send-contact-email';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { HomepageContent } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  title: z.string().min(1, "Professional title is required."),
  email: z.string().email("Please enter a valid email address."),
  phoneNumber: z.string().optional(),
  addressStreet: z.string().min(5, "Street address is required."),
  addressCity: z.string().min(2, "City is required."),
  addressState: z.string().min(2, "State is required."),
  addressZip: z.string().min(5, "Zip code is required."),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type ContactFormValues = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language];
  const firestore = useFirestore();

  // Dynamic Content Fetch
  const contactPageQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'contactPage') : null), [firestore]);
  const { data: pageData } = useDoc<HomepageContent>(contactPageQuery);

  const heroImageQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'contactHeroImage') : null), [firestore]);
  const { data: heroImageData, isLoading: isLoadingHero } = useDoc<HomepageContent>(heroImageQuery);

  const headline = pageData?.headline || t.contact.title;
  const subheadline = pageData?.subheadline || t.contact.subtitle;

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      title: "",
      email: "",
      phoneNumber: "",
      addressStreet: "",
      addressCity: "",
      addressState: "",
      addressZip: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);
    const result = await sendContactEmail(values);
    if (result.success) {
        toast({ title: "Message Sent!", description: "A consultant will contact you shortly." });
        form.reset();
    } else {
        toast({ title: "Error", description: result.error || "Failed to send message.", variant: "destructive" });
    }
    setIsSubmitting(false);
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-24">
        {/* Hero Header */}
        <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                <MessageSquare className="h-3 w-3" />
                Let's Talk Technology
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic">{headline}</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
                {subheadline}
            </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Contact Info & Values */}
            <div className="lg:col-span-5 space-y-8">
                <Card className="bg-card border shadow-xl overflow-hidden">
                    <div className="relative aspect-video w-full bg-muted">
                        {isLoadingHero ? <Skeleton className="h-full w-full" /> : (
                            <Image 
                                src={heroImageData?.imageUrl || "https://images.unsplash.com/photo-1557426272-fc759fbb7a8d?q=80&w=1470&auto=format&fit=crop"} 
                                alt="Contact Hero" 
                                fill 
                                className="object-cover" 
                                data-ai-hint={heroImageData?.imageHint || "customer support"} 
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                    </div>
                    <CardHeader className="bg-muted/30">
                        <CardTitle>Direct Channels</CardTitle>
                        <CardDescription>Reach our global headquarters directly.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        {[
                            { icon: MapPin, text: "5003 SW 168 Avenue, Miramar, FL 33027", color: "text-chart-1" },
                            { icon: Phone, text: "(310) 755-9364", href: "tel:3107559364", color: "text-chart-2" },
                            { icon: Mail, text: "contactus@letnix.com", color: "text-chart-3" },
                            { icon: Globe, text: "www.letnix.com", href: "https://www.letnix.com", color: "text-chart-4" }
                        ].map((item) => (
                            <div key={item.text} className="flex items-center gap-4">
                                <div className={cn("p-2 rounded-lg bg-background border", item.color)}>
                                    <item.icon className="h-5 w-5" />
                                </div>
                                {item.href ? (
                                    <a href={item.href} className="font-bold text-sm hover:text-primary transition-colors">{item.text}</a>
                                ) : (
                                    <span className="font-bold text-sm">{item.text}</span>
                                )}
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="grid sm:grid-cols-2 gap-4">
                    <Card className="p-6 text-center space-y-3">
                        <Briefcase className="h-8 w-8 mx-auto text-chart-5" />
                        <h3 className="font-bold text-sm uppercase">Sales Inquiry</h3>
                        <p className="text-xs text-muted-foreground">New project scopes and marketplace vendor applications.</p>
                    </Card>
                    <Card className="p-6 text-center space-y-3">
                        <Loader2 className="h-8 w-8 mx-auto text-chart-2" />
                        <h3 className="font-bold text-sm uppercase">Tech Support</h3>
                        <p className="text-xs text-muted-foreground">Platform assistance and active order management.</p>
                    </Card>
                </div>

                <div className="flex gap-4 justify-center">
                    <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12"><Link href="#"><Linkedin /></Link></Button>
                    <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12"><Link href="#"><Twitter /></Link></Button>
                    <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12"><Link href="#"><Instagram /></Link></Button>
                </div>
            </div>

            {/* Consultation Form */}
            <Card className="lg:col-span-7 border-none shadow-2xl overflow-hidden">
                <CardHeader className="bg-primary text-primary-foreground">
                    <CardTitle>{t.contact.formTitle}</CardTitle>
                    <CardDescription className="text-primary-foreground/80">{t.contact.formSubtitle}</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <FormField control={form.control} name="firstName" render={({ field }) => (
                                    <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="lastName" render={({ field }) => (
                                    <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                            </div>
                            <FormField control={form.control} name="title" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Professional Title</FormLabel><FormControl><Input placeholder="e.g. IT Director" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                             <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Professional Email</FormLabel><FormControl><Input type="email" placeholder="you@company.com" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phone Number</FormLabel><FormControl><Input type="tel" placeholder="(123) 456-7890" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            
                            <div className="space-y-4">
                                <FormLabel className="text-xs font-bold uppercase tracking-widest text-primary">Office Address</FormLabel>
                                <FormField control={form.control} name="addressStreet" render={({ field }) => (
                                    <FormItem><FormLabel className="text-[10px] font-black uppercase text-muted-foreground">Street Address</FormLabel><FormControl><Input placeholder="5003 SW 168 Avenue" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <div className="grid sm:grid-cols-3 gap-4">
                                    <FormField control={form.control} name="addressCity" render={({ field }) => (
                                        <FormItem><FormLabel className="text-[10px] font-black uppercase text-muted-foreground">City</FormLabel><FormControl><Input placeholder="Miramar" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="addressState" render={({ field }) => (
                                        <FormItem><FormLabel className="text-[10px] font-black uppercase text-muted-foreground">State</FormLabel><FormControl><Input placeholder="FL" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="addressZip" render={({ field }) => (
                                        <FormItem><FormLabel className="text-[10px] font-black uppercase text-muted-foreground">Zip Code</FormLabel><FormControl><Input placeholder="33027" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </div>
                            </div>

                            <FormField control={form.control} name="subject" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Area of Interest</FormLabel><FormControl><Input placeholder="e.g. SD-WAN Deployment" {...field} /></FormControl><FormMessage /></FormItem>
                            )} />
                            <FormField control={form.control} name="message" render={({ field }) => (
                                <FormItem><FormLabel className="text-xs font-bold uppercase tracking-widest text-muted-foreground">How can we help?</FormLabel><FormControl><Textarea placeholder="Please describe your technical goals or specific challenges..." {...field} rows={5}/></FormControl><FormMessage /></FormItem>
                            )} />
                            <Button type="submit" className="w-full h-14 text-base font-bold uppercase tracking-widest" disabled={isSubmitting}>
                                {isSubmitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <><Globe className="mr-2 h-5 w-5" /> Submit Inquiry</>}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
