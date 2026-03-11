
'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Loader2 } from 'lucide-react';

interface BrandIdentityProps {
    name: string;
    logoPath?: string;
    logoUrl?: string; // High-fidelity external fallback
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
    className?: string;
    fallbackClassName?: string;
    grayscale?: boolean;
}

const sizeMap = {
    xs: 'h-6 w-6',
    sm: 'h-10 w-14',
    md: 'h-16 w-24',
    lg: 'h-24 w-32',
    xl: 'h-32 w-48',
    custom: '',
};

const fontMap = {
    xs: 'text-[6px]',
    sm: 'text-[10px]',
    md: 'text-[12px]',
    lg: 'text-[16px]',
    xl: 'text-[20px]',
    custom: '',
};

/**
 * Reusable component for consistent provider branding across the platform.
 * Handles Storage URLs, external URLs, and high-fidelity typographic fallbacks.
 * Improved robustness for image loading state to prevent stuck spinners.
 */
export function BrandIdentity({ name, logoPath, logoUrl, size = 'md', className, fallbackClassName, grayscale = false }: BrandIdentityProps) {
    const { url: storageUrl, isLoading: isStorageLoading } = useStorageUrl(logoPath);
    const [hasError, setHasError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);

    // Prioritize Storage URL, then provided logoUrl (Clearbit/External)
    const finalUrl = storageUrl || logoUrl;

    const initials = useMemo(() => getBrandInitials(name), [name]);
    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    // Handle initial mount and cache scenarios
    useEffect(() => {
        if (imgRef.current?.complete) {
            setIsImageLoaded(true);
        }
    }, [finalUrl]);

    // Reset load state if the URL changes
    useEffect(() => {
        if (finalUrl) {
            setIsImageLoaded(false);
            setHasError(false);
        }
    }, [finalUrl]);

    if (isStorageLoading) {
        return (
            <div className={cn("rounded-lg bg-muted/20 border flex items-center justify-center animate-pulse", sizeMap[size], className)}>
                <Loader2 className="h-4 w-4 animate-spin text-primary/20" />
            </div>
        );
    }

    // Explicitly show the typographic fallback if there's an error or no URL
    if (hasError || (!finalUrl && !isStorageLoading)) {
        return (
            <div 
                className={cn(
                    "flex items-center justify-center rounded-lg border font-black text-white text-center uppercase p-1 leading-none shadow-lg ring-1 ring-inset ring-white/10 overflow-hidden shrink-0 transition-opacity duration-300", 
                    sizeMap[size],
                    fontMap[size],
                    initials.length > 6 && size === 'sm' ? "text-[8px] tracking-tighter" : "",
                    className,
                    fallbackClassName
                )}
                style={{ background: brandGradient }}
            >
                <span className="drop-shadow-md">{initials}</span>
            </div>
        );
    }

    return (
        <div className={cn(
            "shrink-0 relative rounded-lg border bg-white p-1.5 shadow-sm overflow-hidden flex items-center justify-center transition-all duration-300", 
            sizeMap[size], 
            className
        )}>
            {!isImageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted/10 animate-pulse">
                    <Loader2 className="h-4 w-4 animate-spin text-primary/20" />
                </div>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
                ref={imgRef}
                src={finalUrl!} 
                alt={name} 
                className={cn(
                    "h-full w-full object-contain transition-all duration-500",
                    grayscale ? "filter grayscale group-hover:grayscale-0" : "",
                    !isImageLoaded ? "opacity-0 scale-95" : "opacity-100 scale-100"
                )} 
                onLoad={() => setIsImageLoaded(true)}
                onError={() => {
                    console.warn(`BrandIdentity: Failed to load logo for ${name}. Falling back to typography.`);
                    setHasError(true);
                }}
            />
        </div>
    );
}
