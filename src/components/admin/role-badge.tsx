
'use client';

import { Badge, type BadgeProps } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RoleBadgeProps extends BadgeProps {
    role?: 'Admin' | 'Seller' | 'Buyer' | 'Support' | null;
}

const roleStyles: Record<string, string> = {
    Admin: "bg-red-100 text-red-800 border-red-200",
    Seller: "bg-green-100 text-green-800 border-green-200",
    Buyer: "bg-blue-100 text-blue-800 border-blue-200",
    Support: "bg-yellow-100 text-yellow-800 border-yellow-200",
}

export function RoleBadge({ role, className, ...props }: RoleBadgeProps) {
    if (!role) {
        return <Badge variant="outline" className={cn("font-medium", className)} {...props}>No Role</Badge>;
    }

    return (
        <Badge
            className={cn("font-medium", roleStyles[role], className)}
            {...props}
        >
            {role}
        </Badge>
    );
}

    