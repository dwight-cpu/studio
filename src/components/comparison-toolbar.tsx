
'use client';

import { AnimatePresence, motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Service } from "@/lib/types";

const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('');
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
                className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90vw] max-w-2xl z-50"
            >
                <Card className="p-4 flex justify-between items-center shadow-lg border-primary">
                    <div className="flex items-center gap-4">
                        <div className="font-bold text-lg">{serviceCount} {serviceCount > 1 ? 'services' : 'service'} selected</div>
                        <div className="flex items-center -space-x-2">
                            {selectedServices.map(service => (
                                <Avatar key={service.id} className="h-8 w-8 border-2 border-background">
                                    <AvatarImage src={service.seller.avatarUrl} alt={service.seller.name} />
                                    <AvatarFallback>{getInitials(service.seller.name)}</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" onClick={onClear}>Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2}>
                            Compare ({serviceCount})
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}
