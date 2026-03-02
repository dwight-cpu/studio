'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Loader2, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { updateUserRole } from '@/app/actions/admin-actions';

export default function MakeAdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<'loading' | 'promoting' | 'success' | 'denied' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isUserLoading) {
      return;
    }

    if (!user) {
      router.push('/login?redirect=/make-me-admin');
      return;
    }

    if (user.email?.toLowerCase() === 'dwight@volicron.com') {
      setStatus('promoting');
      
      const promoteUser = async () => {
        const result = await updateUserRole(user.uid, 'Admin');
        if (result.success) {
            // It can take a few seconds for the custom claim to propagate to the user's ID token.
            // We need to force a refresh of the token for the new permissions to take effect on the client.
            await user.getIdToken(true);
            setStatus('success');
            toast({
              title: 'Success!',
              description: 'You have been promoted to Admin.',
            });
            // Redirect to a valid existing admin page
            setTimeout(() => router.push('/dashboard/admin/users'), 2000);
        } else {
            setErrorMessage(result.error || 'Unknown error');
            setStatus('error');
            toast({
                variant: 'destructive',
                title: 'Promotion Failed',
                description: result.error || 'An unexpected error occurred while setting your permissions.',
            })
        }
      };

      promoteUser();

    } else {
      setStatus('denied');
    }

  }, [user, isUserLoading, router, toast]);

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <>
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <CardTitle className="mt-4">Verifying User...</CardTitle>
            <CardDescription>Checking your credentials.</CardDescription>
          </>
        );
      case 'promoting':
        return (
          <>
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <CardTitle className="mt-4">Promoting to Admin...</CardTitle>
            <CardDescription>Please wait while we update your permissions.</CardDescription>
          </>
        );
      case 'success':
        return (
          <>
            <ShieldCheck className="h-12 w-12 text-green-500" />
            <CardTitle className="mt-4">Promotion Successful!</CardTitle>
            <CardDescription>You are now an Administrator. Redirecting...</CardDescription>
          </>
        );
      case 'denied':
        return (
           <>
            <ShieldAlert className="h-12 w-12 text-destructive" />
            <CardTitle className="mt-4">Access Denied</CardTitle>
            <CardDescription>This page is for administrative purposes only.</CardDescription>
          </>
        );
      case 'error':
        return (
           <>
            <ShieldAlert className="h-12 w-12 text-destructive" />
            <CardTitle className="mt-4">An Error Occurred</CardTitle>
            <CardDescription>Could not update permissions: {errorMessage}</CardDescription>
          </>
        );
    }
  };

  return (
    <div className="flex h-[80vh] items-center justify-center">
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                 <div className="flex flex-col items-center justify-center gap-2">
                    {renderContent()}
                 </div>
            </CardHeader>
        </Card>
    </div>
  );
}