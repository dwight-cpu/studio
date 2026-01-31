'use client';

import { AnimatePresence, motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Service } from "@/lib/types";
import { useStorageUrl } from "@/hooks/use-storage-url";
import { Skeleton } from "./ui/skeleton";

const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('');
}

function ToolbarAvatar({ service }: { service: Service }) {
    const url = useStorageUrl(service.seller.avatarPath);
    if (!url) {
        return <Skeleton className="h-8 w-8 rounded-full border-2 border-background" />
    }
    return (
        <Avatar className="h-8 w-8 border-2 border-background">
            <AvatarImage src={url} alt={service.seller.name} />
            <AvatarFallback>{getInitials(service.seller.name)}</AvatarFallback>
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
                className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90vw] max-w-2xl z-50"
            >
                <Card className="p-2 sm:p-3 flex items-center justify-between shadow-lg border-primary gap-2">
                    <div className="flex items-center gap-2">
                        <div className="font-bold text-xs sm:text-sm whitespace-nowrap">
                            {serviceCount} selected
                        </div>
                        <div className="hidden sm:flex items-center -space-x-2">
                            {selectedServices.map(service => (
                                <ToolbarAvatar key={service.id} service={service} />
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                        <Button variant="ghost" onClick={onClear} size="sm" className="text-xs px-2 h-8 sm:px-3">Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2} size="sm" className="text-xs px-2 h-8 sm:px-3">
                            Compare ({serviceCount})
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}
