'use client';

import { useUser } from "@/firebase";
import { Loader2, ShieldAlert } from "lucide-react";
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';

/**
 * Admin Layout with non-disruptive loading states.
 * Hardened to prevent full-page flickering during background session syncs.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, profile, isUserLoading } = useUser();

  // Only show the full-page loader if we don't have a user yet and we are loading.
  // This prevents the page from disappearing during background session refreshes.
  if (isUserLoading && !user) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  if (!user && !isUserLoading) {
    return (
      <div className="flex h-full items-center justify-center p-4">
          <Card className="w-full max-w-md text-center p-6 border-dashed bg-card/20">
            <CardHeader>
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>You must be logged in to view this admin page.</CardDescription>
            </CardHeader>
            <Button asChild>
                <Link href="/login?redirect=/dashboard/admin/advertisements">Login</Link>
            </Button>
          </Card>
      </div>
    );
  }

  const isUserAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  if (!isUserAdmin && !isUserLoading) {
    return (
       <div className="flex h-full items-center justify-center p-4">
          <Card className="w-full max-w-md text-center p-6">
            <CardHeader>
              <div className="mx-auto bg-destructive/10 rounded-full p-4 w-fit mb-4">
                <ShieldAlert className="h-8 w-8 text-destructive" />
              </div>
              <CardTitle>Access Denied</CardTitle>
              <CardDescription>You do not have the required permissions to view this page.</CardDescription>
            </CardHeader>
          </Card>
      </div>
    );
  }

  return <>{children}</>;
}
