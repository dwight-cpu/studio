'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import Image from 'next/image';
import { useStorageUrl } from '@/hooks/use-storage-url';

/**
 * Production-Grade Branding Component with Double-Buffered Rendering.
 * PRIORITIZES: Immediate rendering of brand-calibrated fallback to achieve <0.1s response.
 * STRATEGY: Renders the logo in the background and swaps only after successful load.
 */
interface BrandIdentityProps {
    name: string;
    logoUrl?: string; 
    logoPath?: string;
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
    logoPath,
    size = 'md', 
    className, 
    fallbackClassName, 
    grayscale = false 
}: BrandIdentityProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    
    const { url: storageUrl } = useStorageUrl(logoPath);
    const activeUrl = logoUrl || storageUrl;

    const initials = getBrandInitials(name, 20);
    const brandGradient = getBrandColor(name);

    useEffect(() => {
        setIsLoaded(false);
        setHasError(false);
    }, [activeUrl]);

    const renderFallback = () => {
        const getFontSizeClass = () => {
            if (size === 'xs') return 'text-[6px]';
            if (size === 'sm') return 'text-[8px]';
            return 'text-[10px]';
        };

        return (
            <div 
                className={cn(
                    "flex items-center justify-center rounded-lg border font-black text-white text-center uppercase p-1 leading-none shadow-lg ring-1 ring-inset ring-white/10 overflow-hidden shrink-0 transition-opacity duration-300", 
                    sizeMap[size],
                    getFontSizeClass(),
                    className,
                    fallbackClassName,
                    isLoaded ? "opacity-0 absolute inset-0" : "opacity-100"
                )}
                style={{ background: brandGradient }}
                role="img"
                aria-label={`${name} identity placeholder`}
            >
                <span className="drop-shadow-md break-all px-0.5 tracking-tighter">{initials}</span>
            </div>
        );
    };

    return (
        <div className={cn(
            "shrink-0 relative rounded-lg border bg-white shadow-sm overflow-hidden flex items-center justify-center", 
            sizeMap[size], 
            className
        )}>
            {renderFallback()}
            {activeUrl && !hasError && (
                <div className={cn(
                    "relative w-full h-full transition-opacity duration-500",
                    isLoaded ? "opacity-100" : "opacity-0"
                )}>
                    <Image 
                        src={activeUrl} 
                        alt={`${name} corporate logo`} 
                        fill
                        unoptimized
                        onLoad={() => setIsLoaded(true)}
                        onError={() => setHasError(true)}
                        className={cn(
                            "object-contain p-1",
                            grayscale ? "filter grayscale group-hover:grayscale-0" : ""
                        )}
                    />
                </div>
            )}
        </div>
    );
}
