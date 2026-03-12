'use client';

import { Badge, type BadgeProps } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";

interface RoleBadgeProps extends BadgeProps {
    role?: 'Admin' | 'Seller' | 'Buyer' | 'Support' | null;
}

const roleStyles: Record<string, string> = {
    Admin: "bg-red-500/10 text-red-500 border-red-500/20",
    Seller: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    Buyer: "bg-chart-1/10 text-chart-1 border-chart-1/20",
    Support: "bg-chart-3/10 text-chart-3 border-chart-3/20",
}

export function RoleBadge({ role, className, ...props }: RoleBadgeProps) {
    if (!role) {
        return (
            <Badge 
                variant="outline" 
                className={cn(
                    "font-black uppercase tracking-widest text-[10px] gap-1 px-3 h-7 border-destructive/30 bg-destructive/5 text-destructive", 
                    className
                )} 
                {...props}
            >
                <AlertCircle className="h-3.5 w-3.5" />
                No Role
            </Badge>
        );
    }

    return (
        <Badge
            variant="outline"
            className={cn(
                "font-black uppercase tracking-widest text-[10px] h-7 px-4", 
                roleStyles[role], 
                className
            )}
            {...props}
        >
            {role}
        </Badge>
    );
}
