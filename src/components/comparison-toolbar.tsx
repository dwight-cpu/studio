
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
    if (!url && service.seller.avatarPath.startsWith('companies/')) {
        return <Skeleton className="h-6 w-6 md:h-8 md:w-8 rounded-full border-2 border-background" />
    }
    return (
        <Avatar className="h-6 w-6 md:h-8 md:w-8 border-2 border-background">
            <AvatarImage src={url || service.seller.avatarPath} alt={service.seller.name} />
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
                className="fixed bottom-4 md:bottom-6 left-0 right-0 z-50 flex justify-center px-4"
            >
                <Card className="p-2 flex items-center justify-between shadow-2xl border-primary/50 backdrop-blur-md bg-background/95 gap-3 w-full max-w-lg md:w-auto">
                    {/* Left section */}
                    <div className="flex items-center gap-2">
                        <div className="font-bold text-[10px] md:text-xs whitespace-nowrap bg-primary/10 text-primary px-2 py-1 rounded-full">
                            {serviceCount} selected
                        </div>
                        <div className="hidden xs:flex items-center -space-x-2">
                            {selectedServices.map(service => (
                                <ToolbarAvatar key={service.id} service={service} />
                            ))}
                        </div>
                    </div>
                    {/* Right section */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                        <Button variant="ghost" onClick={onClear} size="sm" className="text-[10px] md:text-xs px-2 h-8 hover:bg-accent">Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2} size="sm" className="text-[10px] md:text-xs px-3 h-8 font-bold">
                            Compare ({serviceCount})
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}
