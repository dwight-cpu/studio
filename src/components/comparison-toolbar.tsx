'use client';

import React from 'react';
import { AnimatePresence, motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Service } from "@/lib/types";
import { BrandIdentity } from "@/components/brand-identity";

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
                // Positioned bottom-center with safe area for mobile AI assistant
                className="fixed bottom-24 lg:bottom-10 left-0 right-0 z-40 flex justify-center px-4"
            >
                <Card className="p-2 flex items-center justify-between shadow-2xl border-primary/20 backdrop-blur-md bg-white/95 gap-3 w-full max-w-lg md:w-auto overflow-hidden">
                    {/* Left section */}
                    <div className="flex items-center gap-2 overflow-hidden">
                        <div className="font-black text-[9px] sm:text-xs whitespace-nowrap bg-primary/10 text-primary px-3 py-1.5 rounded-full uppercase tracking-widest shadow-inner shrink-0">
                            {serviceCount} Selected
                        </div>
                        <div className="hidden sm:flex items-center -space-x-2 shrink-0">
                            {selectedServices.map(service => (
                                <BrandIdentity 
                                    key={service?.id || Math.random()} 
                                    name={service?.seller?.name || 'Unknown'} 
                                    logoPath={service?.logoPath} 
                                    size="xs" 
                                    className="h-8 w-8 border-2 border-white shadow-sm" 
                                />
                            ))}
                        </div>
                    </div>
                    {/* Right section */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                        <Button variant="ghost" onClick={onClear} size="sm" className="text-[9px] sm:text-xs px-2 h-9 font-bold uppercase tracking-widest hover:bg-muted text-muted-foreground">Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2} size="sm" className="text-[9px] sm:text-xs px-4 h-9 font-black uppercase tracking-widest shadow-lg shadow-primary/20">
                            Compare ({serviceCount})
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}
