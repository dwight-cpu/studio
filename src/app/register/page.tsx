"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { UserPlus, Loader, Eye, EyeOff, Building, User, Lock, ShieldCheck, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import Image from 'next/image';
import { BackButton } from '@/components/back-button';
import CompanyLogo from '@/components/company-logo';
import type { UserProfile } from '@/lib/types';
import { sendRegistrationEmail } from '../actions/send-registration-email';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  title: z.string().min(1, "Job title is required."),
  email: z.string().email("Please enter a valid email address."),
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  phoneNumber: z.string().optional(),
  addressStreet: z.string().min(5, "Street address is required."),
  addressCity: z.string().min(2, "City is required."),
  addressState: z.string().min(2, "State is required."),
  addressZip: z.string().min(5, "Zip code is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters."),
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must agree to the Terms of Service." }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type RegisterInput = z.infer<typeof formSchema>;

export default function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();

  async function onSubmit(values: RegisterInput) {
    if (!auth || !firestore) {
        toast({
            title: "Service Error",
            description: "Authentication services are currently unavailable.",
            variant: "destructive",
        });
        return;
    }
    setIsSubmitting(true);
    const displayName = `${values.firstName} ${values.lastName}`;
    const cleanEmail = values.email.toLowerCase();

    try {
      // 1. Check for invitation in ledger
      const invitationId = cleanEmail.replace(/[^a-z0-9]+/g, '-');
      const invitationRef = doc(firestore, 'invitations', invitationId);
      const invitationSnap = await getDoc(invitationRef);
      
      let assignedRole: UserProfile['role'] = 'Buyer'; // Default
      if (invitationSnap.exists() && invitationSnap.data().status === 'pending') {
          assignedRole = invitationSnap.data().role;
      }

      // Hardcoded admin override
      if (cleanEmail === 'dwight@volicron.com') {
          assignedRole = 'Admin';
      }

      // 2. Create Auth User
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      
      if (userCredential.user) {
        const user = userCredential.user;
        await updateProfile(user, { displayName: displayName });
        await sendEmailVerification(user);

        const profileData: UserProfile = {
            id: user.uid,
            displayName: displayName,
            firstName: values.firstName,
            lastName: values.lastName,
            email: cleanEmail,
            role: assignedRole,
            title: values.title,
            companyName: values.companyName,
            phoneNumber: values.phoneNumber || undefined,
            addressStreet: values.addressStreet,
            addressCity: values.addressCity,
            addressState: values.addressState,
            addressZip: values.addressZip,
            address: `${values.addressStreet}, ${values.addressCity}, ${values.addressState} ${values.addressZip}`,
        };

        // 3. Create Firestore Profile
        await setDoc(doc(firestore, "users", user.uid), profileData);

        // 4. Mark invitation as accepted if it existed
        if (invitationSnap.exists()) {
            await updateDoc(invitationRef, { status: 'accepted' });
        }

        await sendRegistrationEmail({
          displayName: displayName,
          email: cleanEmail,
          companyName: values.companyName,
          title: values.title,
          addressStreet: values.addressStreet,
          addressCity: values.addressCity,
          addressState: values.addressState,
          addressZip: values.addressZip,
        });
      }

      toast({ title: "Identity Registered", description: "Your professional profile has been anchored. Verification email sent." });
      router.push('/login');
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({
        title: "Registration Failed",
        description: error.code === 'auth/email-already-in-use' ? "This email is already registered." : "An unexpected error occurred during profile anchoring.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const form = useForm<RegisterInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      title: "",
      email: "",
      companyName: "",
      phoneNumber: "",
      addressStreet: "",
      addressCity: "",
      addressState: "",
      addressZip: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-24">
      <BackButton />
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Onboarding Content */}
        <div className="lg:col-span-5 space-y-8">
            <div className="bg-card p-8 rounded-3xl border shadow-xl space-y-6">
                <CompanyLogo subtitleClassName="text-muted-foreground" />
                <h1 className="text-3xl font-black tracking-tight leading-tight">Join the Marketplace</h1>
                <p className="text-muted-foreground">Create your business account to access vetted providers and intelligent matchmaking.</p>
                <div className="space-y-4 pt-4">
                    {[
                        { icon: ShieldCheck, text: "Vetted Technology Partners", color: "text-chart-2" },
                        { icon: Building, text: "Business-Grade Infrastructure", color: "text-chart-1" },
                        { icon: UserPlus, text: "Consultative Sales Process", color: "text-chart-3" }
                    ].map((item) => (
                        <div key={item.text} className="flex items-center gap-3">
                            <item.icon className={cn("h-5 w-5", item.color)} />
                            <span className="text-sm font-semibold">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="relative h-64 rounded-3xl overflow-hidden border shadow-inner">
                <Image src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1470&auto=format&fit=crop" alt="Business Onboarding" fill className="object-cover" />
            </div>
        </div>

        {/* Right Side: Registration Form */}
        <Card className="lg:col-span-7 border-none shadow-2xl overflow-hidden">
          <CardHeader className="bg-muted/30 pb-8">
            <CardTitle>Register Your Profile</CardTitle>
            <CardDescription>Complete your professional and company profile below.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Personal Information */}
                <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                        <User className="h-3 w-3" /> 1. Personal Details
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <FormField control={form.control} name="firstName" render={({ field }) => (
                            <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="lastName" render={({ field }) => (
                            <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                    <FormField control={form.control} name="title" render={({ field }) => (
                        <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input placeholder="e.g. IT Manager" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>

                <Separator />

                {/* Company Information */}
                <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                        <Building className="h-3 w-3" /> 2. Organization Details
                    </h3>
                    <FormField control={form.control} name="companyName" render={({ field }) => (
                        <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input placeholder="Acme Technologies" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    
                    <div className="space-y-4">
                        <FormLabel className="text-xs font-bold uppercase tracking-widest text-primary">Office Address</FormLabel>
                        <FormField control={form.control} name="addressStreet" render={({ field }) => (
                            <FormItem><FormLabel className="text-[10px] font-black uppercase text-muted-foreground">Street Address</FormLabel><FormControl><div className="relative"><MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input placeholder="5003 SW 168 Avenue" className="pl-10" {...field} /></div></FormControl><FormMessage /></FormItem>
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

                    <div className="grid sm:grid-cols-2 gap-6">
                        <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem><FormLabel>Work Email</FormLabel><FormControl><Input type="email" placeholder="john@acme.com" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                            <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 (555) 000-0000" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                </div>

                <Separator />

                {/* Security */}
                <div className="space-y-6">
                    <h3 className="text-xs font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                        <Lock className="h-3 w-3" /> 3. Security Credentials
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <FormField control={form.control} name="password" render={({ field }) => (
                            <FormItem><FormLabel>Password</FormLabel>
                                <div className="relative"><FormControl><Input type={showPassword ? 'text' : 'password'} placeholder="********" {...field} /></FormControl>
                                <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                </Button></div>
                            <FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                            <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" placeholder="********" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                </div>

                <FormField control={form.control} name="terms" render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-xl border p-4 bg-muted/20">
                       <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                       <div className="space-y-1 leading-none">
                        <FormLabel className="text-xs font-bold uppercase cursor-pointer">I agree to the Terms of Service & Privacy Policy</FormLabel>
                        <FormDescription className="text-[10px]">Your data is handled securely as per our enterprise compliance standards.</FormDescription>
                        <FormMessage />
                      </div>
                    </FormItem>
                )} />

                <Button type="submit" className="w-full h-14 text-base font-black uppercase tracking-widest" disabled={isSubmitting}>
                  {isSubmitting ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <><UserPlus className="mr-2 h-5 w-5" /> Create Account</>}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-center border-t">
            <p className="text-sm text-muted-foreground">
                Already have a Letnix account?{" "}
                <Link href="/login" className="font-bold text-primary hover:underline">Log in here</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
