'use client';

import React, { useState, useMemo } from 'react';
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
 */
export function BrandIdentity({ name, logoPath, logoUrl, size = 'md', className, fallbackClassName, grayscale = false }: BrandIdentityProps) {
    const { url: storageUrl, isLoading } = useStorageUrl(logoPath);
    const [hasError, setHasError] = useState(false);

    // Prioritize Storage URL, then provided logoUrl (Clearbit/External)
    const finalUrl = storageUrl || logoUrl;

    const initials = useMemo(() => getBrandInitials(name), [name]);
    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    if (isLoading) {
        return (
            <div className={cn("rounded-lg bg-muted/20 border flex items-center justify-center animate-pulse", sizeMap[size], className)}>
                <Loader2 className="h-4 w-4 animate-spin text-primary/20" />
            </div>
        );
    }

    if (hasError || (!finalUrl && !isLoading)) {
        return (
            <div 
                className={cn(
                    "flex items-center justify-center rounded-lg border font-black text-white text-center uppercase p-1 leading-none shadow-lg ring-1 ring-inset ring-white/10 overflow-hidden shrink-0", 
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
            "shrink-0 relative rounded-lg border bg-white p-1.5 shadow-sm overflow-hidden flex items-center justify-center", 
            sizeMap[size], 
            className
        )}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
                src={finalUrl!} 
                alt={name} 
                className={cn(
                    "h-full w-full object-contain transition-all duration-500",
                    grayscale ? "filter grayscale group-hover:grayscale-0" : ""
                )} 
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
            />
        </div>
    );
}
