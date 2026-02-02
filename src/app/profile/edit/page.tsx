
'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUser, useFirestore, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  title: z.string().min(2, "Title must be at least 2 characters."),
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  phoneNumber: z.string().optional(),
  location: z.string().optional(),
});

type EditProfileInput = z.infer<typeof formSchema>;

export default function EditProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<EditProfileInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      title: '',
      companyName: '',
      phoneNumber: '',
      location: '',
    },
  });

  useEffect(() => {
    if (isUserLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }

    async function fetchProfileData() {
      if (!firestore) return;
      setIsLoading(true);
      const userDocRef = doc(firestore, 'users', user.uid);
      try {
        const docSnap = await getDoc(userDocRef);
        
        const nameParts = user.displayName?.split(' ') || [];
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ');

        if (docSnap.exists()) {
          const data = docSnap.data();
          form.reset({
            firstName: data.firstName || firstName,
            lastName: data.lastName || lastName,
            title: data.title || '',
            companyName: data.companyName || '',
            phoneNumber: data.phoneNumber || '',
            location: data.location || '',
          });
        } else {
          form.reset({
              firstName: firstName,
              lastName: lastName,
              title: '',
              companyName: '',
              phoneNumber: '',
              location: '',
          });
        }
      } catch (e) {
          console.error("Failed to fetch profile", e);
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfileData();
  }, [user, isUserLoading, firestore, router, form]);

  async function onSubmit(values: EditProfileInput) {
    if (!user || !firestore) {
        toast({
            title: "Update Failed",
            description: "User or database service not available.",
            variant: "destructive"
        });
        return;
    };
    setIsSubmitting(true);
    const displayName = `${values.firstName} ${values.lastName}`;

    try {
        await updateProfile(user, {
            displayName: displayName
        });

        const userDocRef = doc(firestore, 'users', user.uid);
        const updatedData = {
            id: user.uid, // This field is required by security rules for updates
            displayName: displayName,
            firstName: values.firstName,
            lastName: values.lastName,
            title: values.title,
            companyName: values.companyName,
            phoneNumber: values.phoneNumber || null,
            location: values.location || null,
        };

        setDoc(userDocRef, updatedData, { merge: true })
            .then(async () => {
                toast({
                    title: "Profile Updated",
                    description: "Your profile has been successfully updated.",
                });
                
                await user.reload();
                router.push('/profile');
            })
            .catch((serverError) => {
                const permissionError = new FirestorePermissionError({
                    path: userDocRef.path,
                    operation: 'update',
                    requestResourceData: updatedData,
                });
                errorEmitter.emit('permission-error', permissionError);
            })
            .finally(() => {
                setIsSubmitting(false);
            });

    } catch (authError: any) {
        console.error('Error updating auth profile:', authError);
        toast({
            title: "Auth Update Failed",
            description: authError.message || "Could not update your display name.",
            variant: "destructive",
        });
        setIsSubmitting(false);
    }
  }

  if (isLoading || isUserLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
        <BackButton />
        <Card>
            <CardHeader>
                <CardTitle>Edit Profile</CardTitle>
                <CardDescription>Update your personal and company information.</CardDescription>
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
                                        <Input placeholder="(123) 456-7890" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Location</FormLabel>
                                    <FormControl>
                                        <Input placeholder="City, State" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex flex-col sm:flex-row gap-2">
                             <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
                                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                             <Button variant="outline" className="w-full sm:w-auto" asChild>
                                <Link href="/profile">Cancel</Link>
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    </div>
  );
}
