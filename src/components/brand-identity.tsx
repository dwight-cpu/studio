'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { getBrandColor, getBrandInitials } from '@/lib/brand-utils';

/**
 * Ultra-performance Branding Component.
 * STRICTLY PROP-DRIVEN: Removes all internal Firestore lookups to achieve <0.1s navigation.
 * Uses deterministic fallback gradients and initials when logoUrl is missing.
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
    const initials = getBrandInitials(name, 20);
    const brandGradient = getBrandColor(name);

    if (!logoUrl) {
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
            "shrink-0 relative rounded-lg border bg-white shadow-sm overflow-hidden flex items-center justify-center", 
            sizeMap[size], 
            className
        )}>
            <img 
                src={logoUrl} 
                alt={name} 
                className={cn(
                    "h-full w-full object-contain p-0 transition-all duration-500",
                    grayscale ? "filter grayscale group-hover:grayscale-0" : ""
                )}
                loading="lazy"
            />
        </div>
    );
}
