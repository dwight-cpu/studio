'use client';

import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Service } from "@/lib/types";
import { useStorageUrl } from "@/hooks/use-storage-url";
import { Skeleton } from "./ui/skeleton";
import { cn } from "@/lib/utils";
import { Loader2, ImageIcon } from "lucide-react";

/**
 * Standardized Brand Identity Mapping for the Letnix Platform.
 */
const brandColorMap: Record<string, string> = {
    'verizon': 'linear-gradient(135deg, #FF0000, #CD0000)',
    't-mobile': 'linear-gradient(135deg, #E20074, #B1005C)',
    'cisco': 'linear-gradient(135deg, #00BCEB, #0096C1)',
    'microsoft': 'linear-gradient(135deg, #00A4EF, #0078D7)',
    'amazon': 'linear-gradient(135deg, #FF9900, #E47911)',
    'aws': 'linear-gradient(135deg, #FF9900, #E47911)',
    'google': 'linear-gradient(135deg, #4285F4, #34A853)',
    'crowdstrike': 'linear-gradient(135deg, #FF0000, #000000)',
    'palo alto': 'linear-gradient(135deg, #00ADEF, #008BCE)',
    'equinix': 'linear-gradient(135deg, #E31B23, #0054A6)',
    'at&t': 'linear-gradient(135deg, #00A8E0, #007EB3)',
    'comcast': 'linear-gradient(135deg, #E30613, #00529B)',
    'ringcentral': 'linear-gradient(135deg, #0073AE, #FF8B01)',
    'zscaler': 'linear-gradient(135deg, #0072C6, #005A9E)',
    'fortinet': 'linear-gradient(135deg, #ED1C24, #C1121C)',
    'checkpoint': 'linear-gradient(135deg, #CC0000, #990000)',
    'deloitte': 'linear-gradient(135deg, #86BC25, #628D19)',
    'pwc': 'linear-gradient(135deg, #D04A02, #EB8C00)',
    'ey': 'linear-gradient(135deg, #FFE600, #FFDB00)',
    'kpmg': 'linear-gradient(135deg, #00338D, #005EB8)',
    'nice': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'genesys': 'linear-gradient(135deg, #FF4F19, #E33600)',
    'talkdesk': 'linear-gradient(135deg, #4B0082, #3A006D)',
    'five9': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'salesforce': 'linear-gradient(135deg, #00A1E0, #0070D2)',
    'hubspot': 'linear-gradient(135deg, #FF7A59, #FF5C35)',
    'zoom': 'linear-gradient(135deg, #2D8CFF, #0B5FFF)',
};

function getBrandColor(name: string) {
    const lowerName = name.toLowerCase();
    for (const [brand, color] of Object.entries(brandColorMap)) {
        if (lowerName.includes(brand)) return color;
    }
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash % 360);
    return `linear-gradient(135deg, hsl(${h}, 70%, 45%), hsl(${(h + 40) % 360}, 70%, 35%))`;
}

function ToolbarAvatar({ service }: { service: Service }) {
    const name = service.seller.name;
    const { url, isLoading } = useStorageUrl(service.logoUrl || service.logoPath);

    const initials = useMemo(() => {
        const clean = name.replace(/(Inc\.|Inc|Corp\.|Corp|LLC|Ltd\.|Ltd|Networks|Systems|Solutions|Business|Platform|Services)$/i, '').trim();
        if (clean.length <= 8) return clean.toUpperCase();
        const words = clean.split(/[\s-]+/).filter(w => w.length > 0);
        if (words.length >= 2) {
            const abbr = words.map(w => w[0]).join('').toUpperCase();
            if (abbr.length >= 2) return abbr.substring(0, 8);
        }
        return clean.substring(0, 8).toUpperCase();
    }, [name]);

    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    return (
        <Avatar className="h-6 w-6 md:h-8 md:w-8 border-2 border-background shadow-sm bg-white overflow-hidden relative">
            {isLoading ? (
                <AvatarFallback className="animate-pulse bg-muted" />
            ) : url ? (
                <AvatarImage 
                    src={url} 
                    alt={name} 
                    className="object-contain p-0.5" 
                />
            ) : (
                <AvatarFallback 
                    className={cn(
                        "font-black text-white uppercase text-center leading-none px-0.5 h-full w-full flex items-center justify-center",
                        initials.length > 4 ? "text-[6px]" : "text-[8px]"
                    )}
                    style={{ background: brandGradient }}
                >
                    {initials}
                </AvatarFallback>
            )}
        </Avatar>
    )
}

export function ComparisonToolbar({ selectedServices, onCompare, onClear }: {
    selectedServices: Service[],
    onCompare: () => void,
    onClear: () => void
}) {
    const serviceCount = selectedServices.length;

    return (
        <AnimatePresence>
        {serviceCount > 0 && (
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-4 md:bottom-6 left-0 right-0 z-50 flex justify-center px-4"
            >
                <Card className="p-2 flex items-center justify-between shadow-2xl border-primary/50 backdrop-blur-md bg-background/95 gap-3 w-full max-w-lg md:w-auto">
                    {/* Left section */}
                    <div className="flex items-center gap-2">
                        <div className="font-black text-[10px] md:text-xs whitespace-nowrap bg-primary/10 text-primary px-3 py-1.5 rounded-full uppercase tracking-widest shadow-inner">
                            {serviceCount} Selected
                        </div>
                        <div className="hidden xs:flex items-center -space-x-2">
                            {selectedServices.map(service => (
                                <ToolbarAvatar key={service.id} service={service} />
                            ))}
                        </div>
                    </div>
                    {/* Right section */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                        <Button variant="ghost" onClick={onClear} size="sm" className="text-[10px] md:text-xs px-2 h-9 font-bold uppercase tracking-widest hover:bg-accent">Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2} size="sm" className="text-[10px] md:text-xs px-4 h-9 font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                            Compare Matrix ({serviceCount})
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}
