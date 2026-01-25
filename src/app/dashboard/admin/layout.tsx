'use client';

import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // The security is now handled by Firestore and Storage security rules at the data access layer.
  // This layout will no longer redirect.
  return <>{children}</>;
}
