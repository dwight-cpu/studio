
'use client';

import { useUser } from "@/firebase";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ShieldAlert } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  // If we're on the files page, don't apply any protection.
  if (pathname === '/dashboard/admin/files') {
    return <>{children}</>;
  }

  // Existing protection logic for other admin pages (like /users)
  useEffect(() => {
    if (!isUserLoading && profile?.role !== 'Admin') {
      router.replace('/dashboard');
    }
  }, [profile, isUserLoading, router]);

  if (isUserLoading) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (profile?.role !== 'Admin') {
    return (
        <div className="flex h-[80vh] w-full items-center justify-center">
            <Card className="max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto bg-destructive/10 p-3 rounded-full">
                        <ShieldAlert className="h-8 w-8 text-destructive" />
                    </div>
                    <CardTitle className="mt-4">Access Denied</CardTitle>
                    <CardDescription>
                        You do not have permission to view this page. You are being redirected.
                    </CardDescription>
                </CardHeader>
            </Card>
      </div>
    );
  }

  return <>{children}</>;
}
