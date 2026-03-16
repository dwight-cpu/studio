
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { slugify } from '@/lib/providers';
import type { CompanyIdentity } from '@/lib/types';

/**
 * Global visual cache to survive navigation and component unmounts.
 * Optimized for high-velocity resolution.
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

const sizeMap = {
    xs: 'h-6 w-6',
    sm: 'h-12 w-12 sm:h-14 sm:w-20', 
    md: 'h-16 w-24 md:h-20 md:w-32',
    lg: 'h-24 w-36 md:h-32 md:w-48',
    xl: 'h-32 w-48 md:h-40 md:w-64',
    custom: '',
};

/**
 * High-fidelity branding engine.
 * Refactored for near-instant resolution using visual caching and non-blocking Firestore sync.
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
    const { url: storageUrl } = useStorageUrl(logoPath);
    
    const companyId = useMemo(() => slugify(name), [name]);
    
    // We prioritize the global visual cache to eliminate navigation lag
    const cachedUrl = globalVisualCache[name];
    
    // We fetch the custom identity in the background but don't block render on it
    const companyDoc = useMemoFirebase(() => (firestore && companyId) ? doc(firestore, 'companies', companyId) : null, [firestore, companyId]);
    const { data: customIdentity } = useDoc<CompanyIdentity>(companyDoc);

    const [hasError, setHasError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    
    // Final URL Resolution: Firestore Sync -> Cloud Storage -> Default Prop -> Global Cache
    const resolvedUrl = customIdentity?.customLogoUrl || storageUrl || logoUrl || cachedUrl;

    useEffect(() => {
        if (resolvedUrl) {
            globalVisualCache[name] = resolvedUrl;
        }
    }, [resolvedUrl, name]);

    // Reset error if URL changes
    useEffect(() => {
        setHasError(false);
        setIsImageLoaded(false);
    }, [resolvedUrl]);

    const initials = useMemo(() => getBrandInitials(name, 20), [name]);
    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    if (hasError || !resolvedUrl) {
        const getFontSizeClass = () => {
            if (size === 'xs') return 'text-[6px]';
            if (size === 'sm') return 'text-[8px]';
            return 'text-[11px]';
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
                <span className="drop-shadow-md break-all px-0.5 tracking-tighter">{initials}</span>
            </div>
        );
    }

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
            
            <img 
                src={resolvedUrl} 
                alt={name} 
                className={cn(
                    "h-full w-full object-contain p-0 transition-all duration-500",
                    grayscale ? "filter grayscale group-hover:grayscale-0" : "",
                    !isImageLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                )}
                onLoad={() => setIsImageLoaded(true)}
                onError={() => setHasError(true)}
            />
        </div>
    );
}
