'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { useFirestore, useDoc, useMemoFirebase, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { slugify } from '@/lib/providers';
import type { CompanyIdentity } from '@/lib/types';

/**
 * Global visual cache to survive navigation and component unmounts.
 * This ensures that once a logo is resolved, it persists across the entire user session.
 */
const globalVisualCache: Record<string, string> = {};

interface BrandIdentityProps {
    name: string;
    logoPath?: string;
    logoUrl?: string; 
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
    className?: string;
    fallbackClassName?: string;
    grayscale?: boolean;
}

/**
 * Expanded size map optimized for high-visibility corporate identities.
 * Adjusted to ensure logos feel "large" and professional within their outlines.
 */
const sizeMap = {
    xs: 'h-6 w-6',
    sm: 'h-12 w-12 sm:h-12 sm:w-16', // Increased for better marketplace visibility
    md: 'h-16 w-24 md:h-20 md:w-32',
    lg: 'h-24 w-36 md:h-32 md:w-48',
    xl: 'h-32 w-48 md:h-40 md:w-64',
    custom: '',
};

/**
 * High-fidelity component for consistent provider branding.
 * Optimized to fit logos of all shapes and sizes within their designated frames.
 * Hardened with global caching and referrer-stripping for reliable loading.
 * Maximum fit achieved by removing internal padding.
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
    const { url: storageUrl, isLoading: isStorageLoading } = useStorageUrl(logoPath);
    
    const companyId = useMemo(() => slugify(name), [name]);
    const companyDoc = useMemoFirebase(() => (firestore && companyId) ? doc(firestore, 'companies', companyId) : null, [firestore, companyId]);
    const { data: customIdentity, isLoading: isIdentityLoading } = useDoc<CompanyIdentity>(companyDoc);

    const [hasError, setHasError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    
    // Resolution Priority: Custom URL (Firestore) -> Cloud Storage -> Prop URL (Default)
    const finalUrl = customIdentity?.customLogoUrl || storageUrl || logoUrl;

    // Synchronize with the global visual cache to prevent flickers during navigation
    useEffect(() => {
        if (finalUrl && finalUrl !== logoUrl) {
            globalVisualCache[name] = finalUrl;
        }
    }, [finalUrl, logoUrl, name]);

    // Use cached URL if the current fetch is still pending or momentarily null
    const displayUrl = finalUrl || globalVisualCache[name];

    const initials = useMemo(() => getBrandInitials(name, size === 'sm' ? 8 : 20), [name, size]);
    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    // Anti-flicker: Reset error/load state if the URL actually changes
    useEffect(() => {
        setHasError(false);
        setIsImageLoaded(false);
    }, [displayUrl]);

    // Safety Failsafe: 30s timeout for high-res corporate assets
    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        if (displayUrl && !isImageLoaded && !hasError) {
            timeoutId = setTimeout(() => {
                if (!isImageLoaded) {
                    setHasError(true);
                }
            }, 30000);
        }
        return () => clearTimeout(timeoutId);
    }, [displayUrl, isImageLoaded, hasError]);

    const isLoading = (isStorageLoading || isIdentityLoading) && !isImageLoaded && !hasError && !displayUrl;
    const noUrl = !displayUrl && !isLoading;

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
            return 'text-[12px]';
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
                aria-label={`${name} identity`}
            >
                <span className="drop-shadow-md break-all px-0.5">{initials}</span>
            </div>
        );
    }

    const isVettedStorage = displayUrl?.includes('firebasestorage.googleapis.com');

    return (
        <div className={cn(
            "shrink-0 relative rounded-lg border bg-white shadow-sm overflow-hidden flex items-center justify-center transition-all duration-300", 
            sizeMap[size], 
            className
        )}>
            {!isImageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted/5" aria-hidden="true">
                    <Loader2 className="h-4 w-4 animate-spin text-primary/10" />
                </div>
            )}
            
            {!isVettedStorage ? (
                /* Standard img tag with no-referrer policy to bypass corporate hotlink protection */
                <img 
                    src={displayUrl!} 
                    alt={`${name} logo`} 
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    className={cn(
                        "h-full w-full object-contain p-0 transition-all duration-500", // Zero padding for maximum fit
                        grayscale ? "filter grayscale group-hover:grayscale-0" : "",
                        !isImageLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    )}
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setHasError(true)}
                />
            ) : (
                /* Next.js Image for vetted cloud storage assets */
                <Image 
                    src={displayUrl!} 
                    alt={name} 
                    fill
                    className={cn(
                        "object-contain p-0 transition-all duration-500", // Zero padding for maximum fit
                        grayscale ? "filter grayscale group-hover:grayscale-0" : "",
                        !isImageLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                    )} 
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setHasError(true)}
                    unoptimized={true} 
                />
            )}
        </div>
    );
}
