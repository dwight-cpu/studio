
'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from '@/hooks/use-toast';
import { DollarSign, Loader2, ArrowLeft, ArrowRight, CreditCard, Lock, CheckCircle, FileText } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { submitAdvertisement } from '../actions/advertisement-actions';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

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

const formSchema = z.object({
  ad: adSchema,
  payment: paymentSchema,
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the terms." }),
  }),
});

type AdFormValues = z.infer<typeof adSchema>;
type PaymentFormValues = z.infer<typeof paymentSchema>;

export default function AdvertisePage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, startTransition] = useTransition();
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();

  const adForm = useForm<AdFormValues>({
    resolver: zodResolver(adSchema),
    defaultValues: { imageUrl: 'https://picsum.photos/seed/ad-placeholder/600/400' }
  });

  const paymentForm = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
  });

  const [termsAgreed, setTermsAgreed] = useState(false);

  if (!user) {
      router.push('/login?redirect=/advertise');
      return (
        <div className="flex h-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="ml-2">Redirecting to login...</p>
        </div>
      );
  }

  const handleNextStep = async () => {
    const isValid = await adForm.trigger();
    if (isValid) setStep(2);
  };

  const handlePreviousStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const onSubmit = async () => {
    const isPaymentValid = await paymentForm.trigger();
    if (!isPaymentValid) return;
    if (!termsAgreed) {
        toast({ variant: 'destructive', title: 'Terms Required', description: 'You must agree to the terms and conditions.' });
        return;
    }

    startTransition(async () => {
        const adValues = adForm.getValues();
        const result = await submitAdvertisement({ ...adValues, advertiserId: user.uid });
        if (result.success) {
            setStep(3); // Go to success step
        } else {
            toast({ variant: 'destructive', title: 'Submission Failed', description: result.error || 'An unexpected error occurred.' });
        }
    });
  };

  const adPreview = adForm.watch();

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <DollarSign className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Advertise With Us</h1>
          <p className="text-muted-foreground mt-1">Reach a targeted audience of IT professionals and decision-makers.</p>
        </div>
      </div>
      
      {step === 3 ? (
        <Card className="text-center p-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <CardTitle>Advertisement Submitted!</CardTitle>
            <CardDescription className="mt-2 mb-6">Your ad has been submitted for review. You will be notified once it is approved.</CardDescription>
            <Button asChild>
                <Link href="/dashboard/admin/advertisements">View My Ads</Link>
            </Button>
        </Card>
      ) : (
        <div className="grid md:grid-cols-5 gap-8 items-start">
            <div className="md:col-span-3">
                {step === 1 && (
                    <Card>
                        <CardHeader><CardTitle>Step 1: Create Your Ad</CardTitle></CardHeader>
                        <CardContent>
                            <Form {...adForm}>
                                <form className="space-y-4">
                                     <FormField control={adForm.control} name="companyName" render={({ field }) => (
                                        <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={adForm.control} name="adCopy" render={({ field }) => (
                                        <FormItem><FormLabel>Ad Copy (Max 150 chars)</FormLabel><FormControl><Textarea {...field} maxLength={150} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={adForm.control} name="imageUrl" render={({ field }) => (
                                        <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={adForm.control} name="imageHint" render={({ field }) => (
                                        <FormItem><FormLabel>Image AI Hint (e.g. "company logo")</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={adForm.control} name="targetUrl" render={({ field }) => (
                                        <FormItem><FormLabel>Target URL (where users are sent)</FormLabel><FormControl><Input {...field} placeholder="https://yourcompany.com" /></FormControl><FormMessage /></FormItem>
                                    )} />
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                )}
                {step === 2 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" /> Step 2: Secure Payment</CardTitle>
                            <CardDescription>Enter payment details. This is a simulation and no charge will be made.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <Form {...paymentForm}>
                                <form className="space-y-4">
                                    <div className="flex gap-4">
                                        <Button type="button" variant="outline" className="w-full">Pay with PayPal</Button>
                                        <Button type="button" variant="outline" className="w-full">Pay with Google Pay</Button>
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
                                      <div className="flex items-start space-x-3 pt-4">
                                        <Checkbox id="terms" checked={termsAgreed} onCheckedChange={(c) => setTermsAgreed(c as boolean)} />
                                        <div className="grid gap-1.5 leading-none">
                                            <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                Agree to terms and conditions
                                            </label>
                                            <p className="text-sm text-muted-foreground">
                                                You agree to our <Link href="/terms" className="underline">Advertising Terms</Link>. All ads are subject to review.
                                            </p>
                                        </div>
                                    </div>
                                </form>
                           </Form>
                        </CardContent>
                    </Card>
                )}

                 <div className="flex justify-between mt-8">
                    <Button variant="outline" onClick={handlePreviousStep} disabled={step === 1}>
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back
                    </Button>
                    {step === 1 && <Button onClick={handleNextStep}>Next: Payment <ArrowRight className="ml-2 h-4 w-4" /></Button>}
                    {step === 2 && <Button onClick={onSubmit} disabled={isSubmitting}>{isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Submit for Review"}</Button>}
                </div>
            </div>
             <div className="md:col-span-2 space-y-4">
                <h3 className="font-semibold">Live Preview</h3>
                <Card className="overflow-hidden">
                    <CardContent className="p-4">
                        <div className="grid md:grid-cols-3 gap-6 items-center">
                            <div className="relative h-40 md:h-full w-full rounded-md overflow-hidden col-span-1 bg-muted">
                                {adPreview.imageUrl && adForm.formState.isValid ? (
                                    <Image src={adPreview.imageUrl} alt={adPreview.imageHint || adPreview.companyName || 'Ad preview'} fill className="object-cover" />
                                ): <div className="flex items-center justify-center h-full text-muted-foreground text-sm">Image Preview</div>}
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <Badge variant="secondary" className="text-xs">Sponsored</Badge>
                                <h3 className="text-xl font-bold">{adPreview.companyName || "Your Company Name"}</h3>
                                <p className="text-muted-foreground">{adPreview.adCopy || "Your compelling ad copy will appear here. Make it short, punchy, and relevant to our audience of IT professionals."}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
             </div>
        </div>
      )}
    </div>
  );
}
