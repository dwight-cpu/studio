
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, Loader2, Linkedin, Facebook, Instagram, Twitter, Link as LinkIcon } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { sendContactEmail } from '../actions/send-contact-email';

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phoneNumber: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

type ContactFormValues = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);
    
    const result = await sendContactEmail(values);

    if (result.success) {
        toast({
            title: "Message Sent!",
            description: "Thank you for contacting us. We will get back to you shortly.",
        });
        form.reset();
    } else {
        toast({
            title: "Submission Failed",
            description: result.error || "There was a problem sending your message. Please try again.",
            variant: "destructive",
        });
    }
    
    setIsSubmitting(false);
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Get in Touch</h1>
            <p className="text-muted-foreground">
                We’d love to hear from you. Please fill out the form below or use our contact details to reach out.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Contact Form</CardTitle>
                    <CardDescription>Send us a message directly.</CardDescription>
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
                                name="phoneNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Phone Number (Optional)</FormLabel>
                                        <FormControl>
                                            <Input type="tel" placeholder="(123) 456-7890" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="subject"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Subject</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Regarding your services..." {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Message</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Your message here..." {...field} rows={5}/>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Submit Message
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Contact Information</CardTitle>
                        <CardDescription>Reach us through any of the following channels.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div className="flex items-center gap-4">
                            <MapPin className="h-5 w-5 text-primary"/>
                            <span className="text-muted-foreground">5003 SW 168 Avenue, Miramar, FL 33027</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone className="h-5 w-5 text-primary"/>
                            <a href="tel:3107559364" className="text-muted-foreground hover:text-primary">(310) 755-9364</a>
                        </div>
                         <div className="flex items-center gap-4">
                            <Mail className="h-5 w-5 text-primary"/>
                            <span className="text-muted-foreground">contactus@letnix.com</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <LinkIcon className="h-5 w-5 text-primary"/>
                            <a href="https://www.letnix.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">www.letnix.com</a>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Follow Us</CardTitle>
                        <CardDescription>Connect with us on social media.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex gap-4">
                        <Button asChild variant="outline" size="icon">
                            <Link href="https://www.linkedin.com/company/volicron/?viewAsMember=true" target="_blank" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></Link>
                        </Button>
                         <Button asChild variant="outline" size="icon">
                            <Link href="#" target="_blank" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
                        </Button>
                         <Button asChild variant="outline" size="icon">
                            <Link href="#" target="_blank" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
                        </Button>
                         <Button asChild variant="outline" size="icon">
                            <Link href="#" target="_blank" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
