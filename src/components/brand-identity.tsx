'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import { Loader2 } from 'lucide-react';

/**
 * High-performance Branding Component.
 * Optimized for maximum velocity by prioritizing static URLs and eliminating per-instance network lookups.
 * This resolves the 10-15 second navigation lag caused by simultaneous Firestore/Storage storms.
 */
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

export function BrandIdentity({ 
    name, 
    logoUrl, 
    size = 'md', 
    className, 
    fallbackClassName, 
    grayscale = false 
}: BrandIdentityProps) {
    const [hasError, setHasError] = useState(false);
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    
    // In high-velocity list views (Marketplace/Demos), we use the provided logoUrl directly
    // to avoid triggering 400+ background Firestore/Storage requests simultaneously.
    const resolvedUrl = logoUrl;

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
            return 'text-[10px]';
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
