'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';
import Image from 'next/image';

/**
 * High-performance Branding Component with Visual Resilience.
 * PRIORITIZES: Immediate rendering from props to achieve <0.1s navigation.
 * FALLBACK: Automatically detects broken image loads and falls back to initials/gradient.
 */
interface BrandIdentityProps {
    name: string;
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
    
    // Immediate compute for zero-latency feedback
    const initials = getBrandInitials(name, 20);
    const brandGradient = getBrandColor(name);

    // Reset error state if logoUrl changes (e.g. during admin edit)
    useEffect(() => {
        setHasError(false);
    }, [logoUrl]);

    const renderFallback = () => {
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
    };

    if (!logoUrl || hasError) {
        return renderFallback();
    }

    return (
        <div className={cn(
            "shrink-0 relative rounded-lg border bg-white shadow-sm overflow-hidden flex items-center justify-center", 
            sizeMap[size], 
            className
        )}>
            <Image 
                src={logoUrl} 
                alt={name} 
                fill
                unoptimized
                onError={() => setHasError(true)}
                className={cn(
                    "object-contain p-1 transition-all duration-500",
                    grayscale ? "filter grayscale group-hover:grayscale-0" : ""
                )}
            />
        </div>
    );
}
