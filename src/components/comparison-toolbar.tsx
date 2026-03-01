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
                // Shifted horizontally on mobile to avoid overlap with AI Assistant
                className="fixed bottom-24 md:bottom-6 left-0 right-0 z-40 flex justify-center px-4"
            >
                <Card className="p-2 flex items-center justify-between shadow-2xl border-primary/50 backdrop-blur-md bg-background/95 gap-3 w-full max-w-lg md:w-auto">
                    {/* Left section */}
                    <div className="flex items-center gap-2">
                        <div className="font-black text-[10px] md:text-xs whitespace-nowrap bg-primary/10 text-primary px-3 py-1.5 rounded-full uppercase tracking-widest shadow-inner">
                            {serviceCount} Selected
                        </div>
                        <div className="hidden xs:flex items-center -space-x-2">
                            {selectedServices.map(service => (
                                <BrandIdentity 
                                    key={service.id} 
                                    name={service.seller.name} 
                                    logoPath={service.logoPath} 
                                    size="xs" 
                                    className="h-8 w-8 border-2" 
                                />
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
