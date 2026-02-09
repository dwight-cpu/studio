"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { UserPlus, Loader, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import Image from 'next/image';
import { BackButton } from '@/components/back-button';
import CompanyLogo from '@/components/company-logo';
import type { UserProfile } from '@/lib/types';
import { sendRegistrationEmail } from '../actions/send-registration-email';

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  title: z.string().min(1, "Title is required."),
  email: z.string().email("Please enter a valid email address."),
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  phoneNumber: z.string().optional(),
  address: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters."),
  captcha: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you are not a robot." }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type RegisterInput = z.infer<typeof formSchema>;

export default function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();

  const form = useForm<RegisterInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      title: "",
      email: "",
      companyName: "",
      phoneNumber: "",
      address: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: RegisterInput) {
    if (!auth || !firestore) {
        toast({
            title: "Registration Failed",
            description: "Authentication service is not available. Please try again later.",
            variant: "destructive",
        });
        return;
    }
    setIsSubmitting(true);
    const displayName = `${values.firstName} ${values.lastName}`;
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      
      if (userCredential.user) {
        const user = userCredential.user;
        await updateProfile(user, {
          displayName: displayName
        });

        await sendEmailVerification(user);

        const userDocRef = doc(firestore, "users", user.uid);
        
        // Assign 'Admin' role if email matches, otherwise default to 'Buyer'
        const userRole = values.email.toLowerCase() === 'dwight@volicron.com' ? 'Admin' : 'Buyer';

        const profileData: UserProfile = {
            id: user.uid,
            displayName: displayName,
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            role: userRole,
            title: values.title,
            companyName: values.companyName,
            phoneNumber: values.phoneNumber || undefined,
            address: values.address || undefined,
        };

        await setDoc(userDocRef, profileData);

        // Send registration notification email to admin
        await sendRegistrationEmail({
          displayName: displayName,
          email: values.email,
          companyName: values.companyName,
        });
      }

      toast({
        title: "Registration Successful",
        description: "Please check your email to verify your account.",
      });
      router.push('/login');
    } catch (error: any) {
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = "This email is already in use. Please try another one.";
      }
      toast({
        title: "Registration Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <BackButton />
      <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-xl shadow-lg border">
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <div>
                    <CompanyLogo subtitleClassName="text-muted-foreground" />
                    <h1 className="text-3xl font-bold tracking-tight">Create an Account</h1>
                    <p className="text-muted-foreground mt-1">
                      Join the Letnix IT Marketplace to buy and sell services.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
            <Image 
                src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1470&auto=format&fit=crop" 
                alt="Registration" 
                fill 
                className="object-cover" 
                data-ai-hint="business collaboration"
            />
        </div>
      </div>
      <div className="max-w-2xl mx-auto w-full">
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Register</CardTitle>
            <CardDescription>Fill out the form below to create your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
                 <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. CEO, Manager" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="you@company.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Company Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="Your Phone Number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="123 Main St, Anytown, USA" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                       <div className="relative">
                          <FormControl>
                            <Input type={showPassword ? 'text' : 'password'} placeholder="********" {...field} />
                          </FormControl>
                          <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                              onClick={() => setShowPassword(!showPassword)}
                          >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </Button>
                       </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                       <div className="relative">
                          <FormControl>
                            <Input type={showConfirmPassword ? 'text' : 'password'} placeholder="********" {...field} />
                          </FormControl>
                          <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </Button>
                       </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="captcha"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                       <FormControl>
                          <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                          />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          I am not a robot
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                  Create Account
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <p className="text-center text-sm text-muted-foreground mt-4">
            Already have an account?{" "}
            <Link href="/login" className="underline underline-offset-4 hover:text-primary">
              Login
            </Link>
          </p>
      </div>
    </div>
  );
}
