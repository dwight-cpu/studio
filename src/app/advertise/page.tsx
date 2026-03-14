'use client';

import { useState, useTransition, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from '@/hooks/use-toast';
import { DollarSign, Loader2, ArrowLeft, ArrowRight, CreditCard, Lock, CheckCircle, FileText, Megaphone, Eye, Users, BarChart3, Video, Layers, Sparkles, MousePointer2, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { submitAdvertisement } from '../actions/advertisement-actions';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { motion } from 'framer-motion';
import type { HomepageContent } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const adSchema = z.object({
  companyName: z.string().min(2, "Company name is required."),
  adCopy: z.string().min(20, "Ad copy must be at least 20 characters.").max(150, "Ad copy cannot exceed 150 characters."),
  imageUrl: z.string().url("Please enter a valid image URL."),
  imageHint: z.string().optional(),
  targetUrl: z.string().url("Please enter a valid target URL for your ad."),
});

const paymentSchema = z.object({
  cardName: z.string().min(2, "Name on card is required."),
  cardNumber: z.string().min(16, "Card number must be 16 digits.").max(16, "Card number must be 16 digits."),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, "Invalid expiry date (MM/YY)."),
  cvc: z.string().min(3, "CVC must be 3 digits.").max(4, "CVC can be up to 4 digits."),
});

type AdFormValues = z.infer<typeof adSchema>;
type PaymentFormValues = z.infer<typeof paymentSchema>;

const showcaseFormats = [
    {
        title: "Video Authority",
        description: "Engage decision-makers with high-fidelity technical walkthroughs.",
        icon: Video,
        stat: "3.8% Avg CTR",
        color: "text-chart-1",
        bg: "bg-chart-1/10",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
        imageHint: "future technology",
        template: {
            companyName: "RoboSystems Global",
            adCopy: "Scale your automation with high-fidelity technical walkthroughs and AI-driven precision.",
            imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
            targetUrl: "https://letnix.com/showcase/video"
        }
    },
    {
        title: "Interactive Discovery",
        description: "Direct user engagement via dynamic multi-tier product callouts.",
        icon: MousePointer2,
        stat: "5.2x Engagement",
        color: "text-chart-3",
        bg: "bg-chart-3/10",
        imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
        imageHint: "network security",
        template: {
            companyName: "NetShield Solutions",
            adCopy: "Interactive network discovery tools designed to identify and stop threats in real-time.",
            imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
            targetUrl: "https://letnix.com/showcase/discovery"
        }
    },
    {
        title: "Minimalist Trust",
        description: "High-impact placements designed for elite brand recognition.",
        icon: Sparkles,
        stat: "Top 1% Visibility",
        color: "text-chart-2",
        bg: "bg-chart-2/10",
        imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
        imageHint: "computer hardware",
        template: {
            companyName: "Aether Silicon",
            adCopy: "The gold standard in enterprise infrastructure. Performance redefined for the modern data center.",
            imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
            targetUrl: "https://letnix.com/showcase/trust"
        }
    }
];

export default function AdvertisePage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, startTransition] = useTransition();
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  // Dynamic Content Fetch
  const advertisePageQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'advertisePage') : null), [firestore]);
  const { data: pageData } = useDoc<HomepageContent>(advertisePageQuery);

  const heroImageQuery = useMemoFirebase(() => (firestore ? doc(firestore, 'homepageContent', 'advertiseHeroImage') : null), [firestore]);
  const { data: heroImageData, isLoading: isLoadingHero } = useDoc<HomepageContent>(heroImageQuery);

  const headline = pageData?.headline || "Advertise With Us";
  const subheadline = pageData?.subheadline || "Connect with enterprise IT decision-makers and technology influencers across our global marketplace.";

  const adForm = useForm<AdFormValues>({
    resolver: zodResolver(adSchema),
    defaultValues: { imageUrl: '', companyName: '', adCopy: '', targetUrl: '' }
  });

  const paymentForm = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
  });

  const [termsAgreed, setTermsAgreed] = useState(false);

  if (!user) {
      router.push('/login?redirect=/advertise');
      return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  const handleApplyTemplate = (template: any) => {
      adForm.reset(template);
      toast({
          title: "Template Applied",
          description: "Form populated with expert-curated content.",
      });
  };

  const handleNextStep = async () => {
    const isValid = await adForm.trigger();
    if (isValid) setStep(2);
  };

  const onSubmit = async () => {
    const isPaymentValid = await paymentForm.trigger();
    if (!isPaymentValid) return;
    if (!termsAgreed) {
        toast({ variant: 'destructive', title: 'Terms Required', description: 'Agree to advertising terms.' });
        return;
    }

    startTransition(async () => {
        const adValues = adForm.getValues();
        const result = await submitAdvertisement({ ...adValues, advertiserId: user.uid });
        if (result.success) setStep(3);
        else toast({ variant: 'destructive', title: 'Submission Failed', description: result.error });
    });
  };

  const adPreview = adForm.watch();

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-24">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
            <Megaphone className="h-3 w-3" />
            Grow Your Business
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic">{headline}</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {subheadline}
        </p>
      </div>

      {/* Format Showcase Section */}
      <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-1 border-b border-white/5 pb-6">
              <div className="space-y-1">
                  <h2 className="text-2xl font-black uppercase italic tracking-tighter">High-Performance Formats</h2>
                  <p className="text-sm text-muted-foreground font-medium">Select a format below to use as a starting template for your campaign.</p>
              </div>
              <Badge variant="outline" className="font-black uppercase text-[10px] tracking-widest px-3 h-7 border-primary/20 bg-primary/5 text-primary">Interactive Templates</Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {showcaseFormats.map((format, i) => (
                  <motion.div
                    key={format.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="cursor-pointer group"
                    onClick={() => handleApplyTemplate(format.template)}
                  >
                      <Card className="h-full overflow-hidden border-none shadow-xl bg-card/50 backdrop-blur-sm group hover:ring-2 ring-primary transition-all">
                          <div className="relative aspect-video w-full overflow-hidden">
                              {isLoadingHero ? <Skeleton className="h-full w-full" /> : (
                                <Image src={heroImageData?.imageUrl || format.imageUrl} alt={format.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" data-ai-hint={heroImageData?.imageHint || format.imageHint} />
                              )}
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                  <div className="bg-primary p-3 rounded-full shadow-2xl">
                                      <Wand2 className="h-6 w-6 text-white" />
                                  </div>
                              </div>
                              <div className="absolute bottom-3 right-3">
                                  <Badge className="bg-primary font-black uppercase text-[10px] tracking-widest">{format.stat}</Badge>
                              </div>
                          </div>
                          <CardHeader className="p-6">
                              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4", format.bg)}>
                                  <format.icon className={cn("h-5 w-5", format.color)} />
                              </div>
                              <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{format.title}</CardTitle>
                              <CardDescription className="text-xs leading-relaxed font-medium">{format.description}</CardDescription>
                          </CardHeader>
                      </Card>
                  </motion.div>
              ))}
          </div>
      </section>
      
      {step === 3 ? (
        <Card className="text-center p-16 shadow-2xl border-primary/20">
            <div className="bg-green-500/10 p-6 rounded-full w-fit mx-auto mb-6">
                <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-3xl font-black">Campaign Submitted!</CardTitle>
            <CardDescription className="mt-4 mb-8 text-lg">Your advertisement has been sent to our review team. You'll receive a notification within 24 hours.</CardDescription>
            <Button asChild size="lg" className="px-12 h-14 font-bold">
                <Link href="/dashboard/admin/advertisements">Track My Campaigns</Link>
            </Button>
        </Card>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Form Side */}
            <div className="lg:col-span-7 space-y-8">
                {step === 1 && (
                    <Card className="shadow-xl border-none">
                        <CardHeader className="bg-muted/30">
                            <CardTitle>Step 1: Campaign Creative</CardTitle>
                            <CardDescription>Design your featured placement. Choose a template above to start fast.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8">
                            <Form {...adForm}>
                                <form className="space-y-6">
                                     <FormField control={adForm.control} name="companyName" render={({ field }) => (
                                        <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input placeholder="Your Brand Inc." {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={adForm.control} name="adCopy" render={({ field }) => (
                                        <FormItem><FormLabel>Ad Copy (Max 150 chars)</FormLabel><FormControl><Textarea placeholder="Highlight your unique value proposition..." {...field} maxLength={150} /></FormControl><FormDescription>This text appears next to your logo in results.</FormDescription><FormMessage /></FormItem>
                                    )} />
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <FormField control={adForm.control} name="imageUrl" render={({ field }) => (
                                            <FormItem><FormLabel>Logo/Image URL</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={adForm.control} name="targetUrl" render={({ field }) => (
                                            <FormItem><FormLabel>Destination URL</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                    </div>
                                </form>
                            </Form>
                        </CardContent>
                        <CardFooter className="bg-muted/30 p-6 flex justify-between items-center">
                            <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Review your preview on the right &rarr;</p>
                            <Button onClick={handleNextStep} className="font-bold">Next: Secure Checkout <ArrowRight className="ml-2 h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                )}
                {step === 2 && (
                    <Card className="shadow-xl border-none overflow-hidden">
                        <CardHeader className="bg-primary text-primary-foreground">
                            <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Step 2: Secure Payment</CardTitle>
                            <CardDescription className="text-primary-foreground/80">Configure your campaign budget and finalize placement.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8">
                           <Form {...paymentForm}>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-3 gap-4 mb-8">
                                        <div className="border p-4 rounded-xl text-center space-y-1 bg-primary/5 border-primary">
                                            <p className="text-[10px] font-black uppercase text-primary">Daily Reach</p>
                                            <p className="text-xl font-black">5k+</p>
                                        </div>
                                        <div className="border p-4 rounded-xl text-center space-y-1">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground">Est. CTR</p>
                                            <p className="text-xl font-black">2.4%</p>
                                        </div>
                                        <div className="border p-4 rounded-xl text-center space-y-1">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground">Cost/Day</p>
                                            <p className="text-xl font-black">$49</p>
                                        </div>
                                    </div>
                                    <FormField control={paymentForm.control} name="cardName" render={({ field }) => (
                                        <FormItem><FormLabel>Name on Card</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={paymentForm.control} name="cardNumber" render={({ field }) => (
                                        <FormItem><FormLabel>Card Number</FormLabel><FormControl><Input icon={CreditCard} {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <div className="grid grid-cols-2 gap-4">
                                        <FormField control={paymentForm.control} name="expiry" render={({ field }) => (
                                            <FormItem><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={paymentForm.control} name="cvc" render={({ field }) => (
                                            <FormItem><FormLabel>CVC</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                     </div>
                                      <div className="flex items-start space-x-3 pt-4 p-4 bg-muted/30 rounded-xl">
                                        <Checkbox id="terms" checked={termsAgreed} onCheckedChange={(c) => setTermsAgreed(c as boolean)} />
                                        <div className="grid gap-1.5 leading-none">
                                            <label htmlFor="terms" className="text-sm font-bold leading-none cursor-pointer">
                                                Agree to Advertising Guidelines
                                            </label>
                                            <p className="text-xs text-muted-foreground">
                                                You certify that you have the right to use the provided brand assets and content.
                                            </p>
                                        </div>
                                    </div>
                                </form>
                           </Form>
                        </CardContent>
                        <CardFooter className="bg-muted/30 p-6 flex justify-between">
                            <Button variant="ghost" onClick={() => setStep(1)}><ArrowLeft className="mr-2 h-4 w-4" /> Back to Edit</Button>
                            <Button onClick={onSubmit} disabled={isSubmitting} size="lg" className="font-bold px-8">
                                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Launch Campaign"}
                            </Button>
                        </CardFooter>
                    </Card>
                )}
            </div>

            {/* Preview Side */}
            <div className="lg:col-span-5 space-y-8 sticky top-[100px]">
                <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <Eye className="h-3.5 w-3.5" /> Result-Page Preview
                    </h3>
                    <Card className="overflow-hidden border-2 border-primary shadow-2xl ring-4 ring-primary/10">
                        <CardContent className="p-0">
                            <div className="bg-primary/10 p-3 flex items-center justify-between border-b border-primary/20">
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Live Identity Sync</span>
                                <Badge variant="default" className="text-[9px] uppercase font-black bg-primary">Sponsored</Badge>
                            </div>
                            <div className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                                    <div className="md:col-span-4 aspect-square relative rounded-2xl overflow-hidden bg-muted border border-white/5">
                                        {adPreview.imageUrl ? (
                                            <Image src={adPreview.imageUrl} alt="Ad preview" fill className="object-cover" />
                                        ): <div className="flex flex-col items-center justify-center h-full text-muted-foreground/40 text-[10px] font-bold uppercase p-4 text-center">
                                            <ImageIcon className="h-6 w-6 mb-2" />
                                            Asset Pending
                                        </div>}
                                    </div>
                                    <div className="md:col-span-8 space-y-3">
                                        <h3 className="text-2xl font-black tracking-tight leading-none truncate">{adPreview.companyName || "Your Brand Name"}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 italic">
                                            {adPreview.adCopy || "Your compelling advertisement narrative will appear here. Focus on the value you bring to IT professionals."}
                                        </p>
                                        <div className="pt-2">
                                            <Button variant="outline" size="sm" className="h-8 text-[10px] font-black uppercase tracking-widest border-primary/20 text-primary">
                                                Visit Partner Site <ArrowRight className="ml-2 h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Separator />

                {/* Why Advertise Section */}
                <div className="grid grid-cols-1 gap-4">
                    {[
                        { icon: Users, title: "Targeted Audience", text: "Reach verified CIOs, CTOs, and IT Managers." },
                        { icon: BarChart3, title: "Deep Analytics", text: "Track impressions, clicks, and conversion data." },
                    ].map((feature) => (
                        <div key={feature.title} className="flex gap-4 p-4 rounded-2xl bg-card border">
                            <div className="bg-primary/10 p-2 rounded-lg h-fit"><feature.icon className="h-5 w-5 text-primary" /></div>
                            <div>
                                <h4 className="font-bold text-sm uppercase tracking-tight">{feature.title}</h4>
                                <p className="text-xs text-muted-foreground">{feature.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      )}
    </div>
  );
}

function ImageIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
    )
}
