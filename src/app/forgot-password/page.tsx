
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MailQuestion, Loader } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';
import { BackButton } from '@/components/back-button';
import Link from 'next/link';

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type ForgotPasswordInput = z.infer<typeof formSchema>;

export default function ForgotPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const { toast } = useToast();
  const auth = useAuth();

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: ForgotPasswordInput) {
    if (!auth) {
        toast({
            title: "Request Failed",
            description: "Authentication service is not available. Please try again later.",
            variant: "destructive",
        });
        return;
    }
    setIsSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, values.email);
      setEmailSent(true);
    } catch (error: any) {
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.code === 'auth/user-not-found') {
        // To prevent email enumeration, we show a success message even if the user doesn't exist.
        setEmailSent(true);
      } else {
        toast({
            title: "Request Failed",
            description: errorMessage,
            variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-8 max-w-md mx-auto">
      <BackButton />
        <Card>
            {emailSent ? (
                <>
                <CardHeader className="text-center">
                    <div className="flex justify-center">
                        <MailQuestion className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="mt-4">Check Your Email</CardTitle>
                    <CardDescription>
                        If an account exists for the email you entered, we have sent a link to reset your password.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/login">Return to Login</Link>
                    </Button>
                </CardContent>
                </>
            ) : (
                <>
                <CardHeader className="text-center">
                    <div className="flex justify-center">
                        <MailQuestion className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="mt-4">Forgot Password</CardTitle>
                    <CardDescription>
                    Enter your email address below and we&apos;ll send you a link to reset your password.
                    </CardDescription>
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
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                        Send Reset Link
                        </Button>
                    </form>
                    </Form>
                </CardContent>
                </>
            )}
        </Card>
    </div>
  );
}
