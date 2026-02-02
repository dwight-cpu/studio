
'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2, ShieldCheck, Loader2 } from "lucide-react";
import { UserProfile } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { updateUserRole, deleteUser } from "@/app/actions/admin-actions";

interface UserActionsProps {
  user: UserProfile;
}

const roles: NonNullable<UserProfile['role']>[] = ['Admin', 'Seller', 'Buyer', 'Support'];

export function UserActions({ user }: UserActionsProps) {
  const [isPending, setIsPending] = useState(false);
  const { toast } = useToast();
  
  const handleRoleChange = async (role: string) => {
    setIsPending(true);
    const result = await updateUserRole(user.id, role);
    if (result.success) {
      toast({ title: 'Success', description: `Role for ${user.displayName} updated to ${role}.` });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsPending(false);
  };
  
  const handleDeleteUser = async () => {
    if (!confirm(`Are you sure you want to delete user ${user.displayName}? This action is irreversible.`)) {
        return;
    }
    setIsPending(true);
    const result = await deleteUser(user.id);
    if (result.success) {
        toast({ title: 'Success', description: `User ${user.displayName} has been deleted.` });
    } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setIsPending(false);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0" disabled={isPending}>
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MoreHorizontal className="h-4 w-4" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSub>
            <DropdownMenuSubTrigger>
                <ShieldCheck className="mr-2 h-4 w-4" />
                <span>Change Role</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
                <DropdownMenuRadioGroup value={user.role} onValueChange={handleRoleChange}>
                    {roles.map(role => (
                         <DropdownMenuRadioItem key={role} value={role}>{role}</DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive" onClick={handleDeleteUser}>
          <Trash2 className="mr-2 h-4 w-4" />
          <span>Delete User</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

    