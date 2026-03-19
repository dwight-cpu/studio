'use client';

import { cn } from "@/lib/utils";
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { HomepageContent } from '@/lib/types';
import Image from 'next/image';

/**
 * High-fidelity Company Logo component.
 * Features a dominant 80px icon that fits the entire frame.
 * Tagline is centered vertically and wrapped next to the icon.
 * The wordmark "letnix" is removed for a cleaner aesthetic.
 */
export default function CompanyLogo({ 
  className,
  subtitleClassName 
}: { 
  className?: string;
  subtitleClassName?: string 
}) {
  const firestore = useFirestore();
  const brandDoc = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'platformBrand') : null, [firestore]);
  const { data: brandData } = useDoc<HomepageContent>(brandDoc);

  const logoUrl = brandData?.imageUrl;
  const brandName = brandData?.headline || "letnix";
  const brandSubtitle = (brandData?.subheadline || "Intelligence that connects")
    .replace(/letnix/gi, '')
    .trim();

  return (
    <div className={cn("flex items-center p-0", className)}>
      <div className="flex items-center gap-5 group">
        {/* Dominant 80px Icon Container */}
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          {logoUrl ? (
             <Image 
                src={logoUrl} 
                alt={brandName} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
             />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-white/5">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-500 group-hover:rotate-12"
              >
                <defs>
                  <linearGradient id="letnixGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#9333EA', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#06B6D4', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                <path
                  d="M30 75C10 65 15 30 40 20C65 10 90 25 90 55C90 85 60 95 30 75Z"
                  stroke="url(#letnixGradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M40 20C70 10 95 40 80 70"
                  stroke="url(#letnixGradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: 0.8 }}
                />
              </svg>
            </div>
          )}
        </div>

        {/* Small, Centered, Wrapped Tagline (Wordmark Removed) */}
        <div className="flex items-center group-data-[collapsible=icon]:hidden">
            <span className={cn(
                "text-[12px] font-black uppercase tracking-[0.25em] leading-tight max-w-[160px] text-foreground/80", 
                subtitleClassName
            )}>
                {brandSubtitle}
            </span>
        </div>
      </div>
    </div>
  );
}
