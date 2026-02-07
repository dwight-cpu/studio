'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function ServicesRedirectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Preserve any query parameters from the original URL
    const queryString = searchParams.toString();
    const newPath = `/commerce${queryString ? `?${queryString}` : ''}`;
    router.replace(newPath);
  }, [router, searchParams]);

  return (
    <div className="flex h-[80vh] w-full flex-col items-center justify-center gap-4">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <h1 className="text-xl font-semibold">Redirecting to our new Marketplace...</h1>
    </div>
  );
}
