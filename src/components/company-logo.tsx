'use client';

import { cn } from "@/lib/utils";
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { HomepageContent } from '@/lib/types';
import Image from 'next/image';

/**
 * High-fidelity Company Logo component.
 * Replicates the provided Letnix brand identity with custom SVG orbit mark.
 * Now dynamic: Supports remote asset overrides from the Admin Identity Hub.
 * Enhanced: Upscaled dimensions for high visibility.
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
  const brandSubtitle = brandData?.subheadline || "Intelligence that connects";

  return (
    <div className={cn("flex items-center p-0", className)}>
      <div className="flex items-center gap-4 group">
        {logoUrl ? (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-lg bg-white/5">
             <Image 
                src={logoUrl} 
                alt={brandName} 
                fill 
                className="object-contain transition-transform duration-500 group-hover:scale-110"
                unoptimized
             />
          </div>
        ) : (
          <svg
            width="56"
            height="56"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 transition-transform duration-500 group-hover:rotate-12 -ml-1"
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
        )}

        <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="font-black text-4xl lowercase tracking-tighter leading-none text-foreground">
                {brandName}
            </span>
            <span className={cn(
                "text-[11px] font-black uppercase tracking-[0.2em] leading-tight mt-1.5", 
                subtitleClassName
            )}>
                {brandSubtitle}
            </span>
        </div>
      </div>
    </div>
  );
}
