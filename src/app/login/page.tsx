'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { LogIn, Loader, Eye, EyeOff, ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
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
import { motion } from 'framer-motion';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  email: z.string().email("Please enter a valid business email."),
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
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1470&auto=format&fit=crop",
    imageHint: "secure technology"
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
            title: "Service Unavailable",
            description: "Authentication service is starting up. Please wait.",
            variant: "destructive",
        });
        return;
    }
    setIsSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      toast({
        title: "Access Granted",
        description: "Welcome to the Letnix platform.",
      });
      const redirect = searchParams.get('redirect');
      router.push(redirect || '/dashboard');
    } catch (error: any) {
      let errorMessage = "Authentication failed. Please verify your credentials.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = "The email or password provided is incorrect.";
      }
      toast({
        title: "Login Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleSocialPlaceholder = (provider: string) => {
      toast({
          title: "SSO Integration",
          description: `${provider} single sign-on is managed by your organization's IT policy. Please use your corporate email below.`
      });
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center p-4">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          {isLoadingLoginImage ? <Skeleton className="h-full w-full" /> : (
              <Image 
                src={loginContent.imageUrl} 
                alt="Background" 
                fill 
                className="object-cover grayscale" 
                data-ai-hint={loginContent.imageHint}
              />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="mb-8 flex flex-col items-center text-center">
            <div className="mb-4">
                <CompanyLogo subtitleClassName="text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-black tracking-tight uppercase italic">Secure Access</h1>
            <p className="text-muted-foreground mt-2 max-w-xs">
                Log in to manage your technology procurement and partnerships.
            </p>
        </div>

        <Card className="border-primary/10 shadow-2xl shadow-primary/5 bg-card/80 backdrop-blur-md">
          <CardHeader className="pb-8 pt-8 px-8">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Identity Provider
            </CardTitle>
            <CardDescription>Enter your professional credentials below.</CardDescription>
          </CardHeader>
          <CardContent className="px-8 space-y-6">
            {/* Social Logins - Common in Enterprise */}
            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 gap-2" onClick={() => handleSocialPlaceholder('Microsoft')}>
                    <svg className="h-4 w-4" viewBox="0 0 23 23" xmlns="http://www.w3.org/2000/svg"><path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" fill="currentColor"/></svg>
                    Microsoft
                </Button>
                <Button variant="outline" className="h-12 gap-2" onClick={() => handleSocialPlaceholder('Google')}>
                    <svg className="h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c1.61-1.48 2.54-3.67 2.54-6.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    Google
                </Button>
            </div>

            <div className="relative">
                <div className="absolute inset-0 flex items-center"><Separator /></div>
                <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                    <span className="bg-card px-2 text-muted-foreground">Or corporate email</span>
                </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</FormLabel>
                      <FormControl>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="john.doe@company.com" className="pl-10 h-12" {...field} />
                        </div>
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
                      <div className="flex items-center justify-between">
                        <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Password</FormLabel>
                        <Link href="/forgot-password" tabIndex={-1} className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline underline-offset-4">
                            Recovery
                        </Link>
                      </div>
                      <div className="relative">
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input type={showPassword ? 'text' : 'password'} placeholder="********" className="pl-10 h-12" {...field} />
                          </div>
                        </FormControl>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-14 text-sm font-black uppercase tracking-[0.1em] shadow-lg shadow-primary/20" disabled={isSubmitting}>
                  {isSubmitting ? (
                      <Loader className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                      <>Initialize Session <ArrowRight className="ml-2 h-4 w-4" /></>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="px-8 pb-8 flex flex-col gap-4">
             <div className="flex items-center justify-center gap-2 text-xs font-medium">
                <span className="text-muted-foreground">New to the marketplace?</span>
                <Link href="/register" className="font-bold text-primary hover:underline underline-offset-4 flex items-center gap-1">
                    Apply for Account <ArrowRight className="h-3 w-3" />
                </Link>
             </div>
          </CardFooter>
        </Card>
        
        <div className="mt-8 flex justify-center">
            <BackButton />
        </div>
      </motion.div>
    </div>
  );
}
