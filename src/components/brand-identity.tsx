'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { useFirestore, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { slugify } from '@/lib/providers';
import type { CompanyIdentity } from '@/lib/types';

interface BrandIdentityProps {
    name: string;
    logoPath?: string;
    logoUrl?: string; 
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
    className?: string;
    fallbackClassName?: string;
    grayscale?: boolean;
}

const sizeMap = {
    xs: 'h-6 w-6',
    sm: 'h-10 w-10 md:h-10 md:w-14',
    md: 'h-16 w-24',
    lg: 'h-24 w-32',
    xl: 'h-32 w-48',
    custom: '',
};

/**
 * High-fidelity component for consistent provider branding.
 * Hardened with referrer-stripping and anti-flicker logic to ensure
 * external corporate assets (LinkedIn, etc.) persist reliably across session syncs.
 */
export function BrandIdentity({ 
    name, 
    logoPath, 
    logoUrl, 
    size = 'md', 
    className, 
    fallbackClassName, 
    grayscale = false 
}: BrandIdentityProps) {
    const firestore = useFirestore();
    const { isUserLoading } = useUser();
    const { url: storageUrl, isLoading: isStorageLoading } = useStorageUrl(logoPath);
    
    // Check global identity ledger for custom pasted URLs
    const companyId = useMemo(() => slugify(name), [name]);
    const companyDoc = useMemoFirebase(() => (firestore && companyId) ? doc(firestore, 'companies', companyId) : null, [firestore, companyId]);
    const { data: customIdentity, isLoading: isIdentityLoading } = useDoc<CompanyIdentity>(companyDoc);

    const [hasError, setHasError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    
    // Memory Ref to prevent flickering back to initials while data is re-syncing from Firestore
    const lastGoodUrlRef = useRef<string | null>(null);

    // Resolution Priority: Custom URL -> Storage -> Prop URL
    const finalUrl = customIdentity?.customLogoUrl || storageUrl || logoUrl;

    if (finalUrl && finalUrl !== lastGoodUrlRef.current) {
        lastGoodUrlRef.current = finalUrl;
    }

    const initials = useMemo(() => getBrandInitials(name, size === 'sm' ? 8 : 20), [name, size]);
    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    // Anti-flicker: Reset error state if the URL actually changes
    useEffect(() => {
        setHasError(false);
        setIsImageLoaded(false);
    }, [finalUrl]);

    // Safety Failsafe: Increased to 30s for maximum reliability on high-res corporate assets.
    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        if (finalUrl && !isImageLoaded && !hasError) {
            timeoutId = setTimeout(() => {
                if (!isImageLoaded) {
                    console.info(`Visual timeout for ${name}. Triggering fallback initials.`);
                    setHasError(true);
                }
            }, 30000);
        }
        return () => clearTimeout(timeoutId);
    }, [finalUrl, isImageLoaded, hasError, name]);

    // We don't show the spinner if we have a "last good URL" to show during refreshes
    const isLoading = (isUserLoading || isStorageLoading || isIdentityLoading) && !isImageLoaded && !hasError && !lastGoodUrlRef.current;
    const noUrl = !finalUrl && !isLoading;

    if (isLoading) {
        return (
            <div className={cn("rounded-lg bg-muted/10 border flex items-center justify-center shrink-0", sizeMap[size], className)} aria-hidden="true">
                <Loader2 className="h-4 w-4 animate-spin text-primary/20" />
            </div>
        );
    }

    if (hasError || noUrl) {
        const getFontSizeClass = () => {
            const length = initials.length;
            if (size === 'xs') return length > 2 ? 'text-[5px]' : 'text-[8px]';
            if (size === 'sm') {
                if (length > 10) return 'text-[5px] tracking-tighter';
                if (length > 6) return 'text-[7px] tracking-tight';
                return 'text-[9px]';
            }
            if (size === 'md') {
                if (length > 15) return 'text-[7px] tracking-tighter';
                if (length > 12) return 'text-[9px] tracking-tighter';
                if (length > 8) return 'text-[11px] tracking-tight';
                return 'text-[13px]';
            }
            if (size === 'lg') return length > 12 ? 'text-[12px]' : 'text-[16px]';
            if (size === 'xl') return length > 12 ? 'text-[16px]' : 'text-[20px]';
            if (size === 'custom') {
                if (length > 15) return 'text-[10px] tracking-tighter';
                if (length > 10) return 'text-[12px] tracking-tight';
                return 'text-[16px]';
            }
            return '';
        };

        return (
            <div 
                className={cn(
                    "flex items-center justify-center rounded-lg border font-black text-white text-center uppercase p-1 leading-none shadow-lg ring-1 ring-inset ring-white/10 overflow-hidden shrink-0", 
                    sizeMap[size],
                    getFontSizeClass(),
                    className,
                    fallbackClassName
                )}
                style={{ background: brandGradient }}
                role="img"
                aria-label={`${name} corporate identity`}
            >
                <span className="drop-shadow-md break-all px-0.5">{initials}</span>
            </div>
        );
    }

    // We use a standard img tag for all external URLs to bypass hotlink protection
    // and provide maximum stability across different browser sessions.
    const isVettedStorage = finalUrl?.includes('firebasestorage.googleapis.com');

    const handleLoad = () => {
        setIsImageLoaded(true);
    };

    return (
        <div className={cn(
            "shrink-0 relative rounded-lg border bg-white p-1.5 shadow-sm overflow-hidden flex items-center justify-center transition-all duration-300", 
            sizeMap[size], 
            className
        )}>
            {!isImageLoaded && !lastGoodUrlRef.current && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted/5" aria-hidden="true">
                    <Loader2 className="h-4 w-4 animate-spin text-primary/10" />
                </div>
            )}
            
            {!isVettedStorage ? (
                /* Standard img tag for external/custom URLs to ensure maximum compatibility */
                <img 
                    src={finalUrl!} 
                    alt={`${name} identity`} 
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    className={cn(
                        "h-full w-full object-contain p-1.5 transition-all duration-500",
                        grayscale ? "filter grayscale group-hover:grayscale-0" : "",
                        !isImageLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    )}
                    onLoad={handleLoad}
                    onError={() => setHasError(true)}
                />
            ) : (
                /* Next.js optimized Image for internal vetted storage assets */
                <Image 
                    src={finalUrl!} 
                    alt={`${name} professional logo`} 
                    fill
                    className={cn(
                        "object-contain p-1.5 transition-all duration-500",
                        grayscale ? "filter grayscale group-hover:grayscale-0" : "",
                        !isImageLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    )} 
                    onLoad={handleLoad}
                    onError={() => setHasError(true)}
                    unoptimized={true} 
                />
            )}
        </div>
    );
}
