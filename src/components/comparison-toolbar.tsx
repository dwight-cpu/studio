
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
                className="fixed bottom-24 lg:bottom-10 left-0 right-0 z-40 flex justify-center px-4"
            >
                <Card className="p-3 flex items-center justify-between shadow-2xl border-primary/20 backdrop-blur-xl bg-white/95 gap-4 w-full max-w-lg md:w-auto overflow-hidden rounded-2xl">
                    {/* Left section */}
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="font-black text-[11px] sm:text-xs whitespace-nowrap bg-primary/10 text-primary px-4 py-2 rounded-full uppercase tracking-widest shadow-inner shrink-0">
                            {serviceCount} Selected
                        </div>
                        <div className="hidden sm:flex items-center -space-x-2.5 shrink-0">
                            {selectedServices.map(service => (
                                <BrandIdentity 
                                    key={service?.id || Math.random()} 
                                    name={service?.seller?.name || 'Unknown'} 
                                    logoPath={service?.logoPath} 
                                    size="xs" 
                                    className="h-9 w-9 border-2 border-white shadow-md ring-1 ring-black/5" 
                                />
                            ))}
                        </div>
                    </div>
                    {/* Right section */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <Button variant="ghost" onClick={onClear} size="sm" className="text-xs px-3 h-10 font-bold uppercase tracking-widest hover:bg-muted text-muted-foreground">Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2} size="sm" className="text-xs px-5 h-10 font-black uppercase tracking-widest shadow-lg shadow-primary/20 rounded-xl">
                            Compare Matrix
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}
