'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn, Loader, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import Link from 'next/link';
import Image from 'next/image';
import { BackButton } from '@/components/back-button';
import CompanyLogo from '@/components/company-logo';
import { doc } from 'firebase/firestore';
import type { HomepageContent } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

type LoginInput = z.infer<typeof formSchema>;

export default function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const auth = useAuth();
  const firestore = useFirestore();

  const loginImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'loginPageHeroImage') : null, [firestore]);
  const { data: loginImageData, isLoading: isLoadingLoginImage } = useDoc<HomepageContent>(loginImageQuery);

  const defaultLoginImage = {
    imageUrl: "https://picsum.photos/seed/loginpage/1470/800",
    imageHint: "secure login"
  };
  
  const loginContent = loginImageData || defaultLoginImage;

  const form = useForm<LoginInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginInput) {
    if (!auth) {
        toast({
            title: "Login Failed",
            description: "Authentication service is not available. Please try again later.",
            variant: "destructive",
        });
        return;
    }
    setIsSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
      const redirect = searchParams.get('redirect');
      router.push(redirect || '/');
    } catch (error: any) {
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = "Invalid email or password. Please try again.";
      }
      toast({
        title: "Login Failed",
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
                <div className="flex flex-col">
                    <CompanyLogo subtitleClassName="text-muted-foreground" />
                    <h1 className="text-3xl font-bold tracking-tight">Login</h1>
                    <p className="text-muted-foreground mt-1">
                        Access your Letnix IT Marketplace account.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
            {isLoadingLoginImage ? <Skeleton className="h-full w-full"/> : (
              <Image 
                  src={loginContent.imageUrl} 
                  alt="Login" 
                  fill 
                  className="object-cover" 
                  data-ai-hint={loginContent.imageHint}
              />
            )}
        </div>
      </div>
      <div className="max-w-2xl mx-auto w-full">
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to log in.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                 <div className="flex items-center justify-end">
                    <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-primary underline-offset-4 hover:underline">
                        Forgot password?
                    </Link>
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                  Login
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <p className="text-center text-sm text-muted-foreground mt-4">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="underline underline-offset-4 hover:text-primary">
              Register
            </Link>
          </p>
        </div>
    </div>
  );
}
