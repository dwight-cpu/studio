'use client';

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserCog, UserPlus, Search, Loader2 } from "lucide-react";
import { UserProfile } from "@/lib/types";
import { RoleBadge } from "@/components/admin/role-badge";
import { UserActions } from "@/components/admin/user-actions";
import { Button } from "@/components/ui/button";
import { useState, useMemo } from "react";
import { InviteUserDialog } from "@/components/admin/invite-user-dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const getInitials = (name: string | null | undefined): string => {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length > 1) {
        return parts.map(n => n[0]).join('');
    }
    return name.substring(0, 1).toUpperCase();
};

export default function UserManagementPage() {
    const firestore = useFirestore();
    const usersCollection = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
    const { data: users, isLoading } = useCollection<UserProfile>(usersCollection);
    const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredUsers = useMemo(() => {
        if (!users) return [];
        return users.filter(u => 
            u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) || 
            u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.companyName?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    return (
        <div className="space-y-8 pb-24">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-2xl shadow-inner">
                        <UserCog className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black tracking-tight uppercase italic leading-none mb-1">User Management</h1>
                        <p className="text-muted-foreground text-base font-semibold tracking-wide">Assign roles and govern platform identity access.</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary opacity-50" />
                        <Input 
                            placeholder="Filter identities..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 h-12 w-full md:w-72 border-none bg-card/50 px-4 py-2 text-sm font-bold uppercase tracking-wider ring-1 ring-white/5 focus-visible:ring-primary shadow-xl"
                        />
                    </div>
                    <Button onClick={() => setIsInviteDialogOpen(true)} className="h-12 font-black uppercase tracking-widest text-xs px-8 shadow-lg shadow-primary/20">
                        <UserPlus className="mr-2 h-5 w-5" />
                        Invite Partner
                    </Button>
                </div>
            </div>

            <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1.5 w-full" />
                <CardHeader className="pb-4 px-8 pt-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-xl font-black uppercase tracking-widest">Global Directory</CardTitle>
                            <CardDescription className="font-medium text-sm">
                                {isLoading ? 'Synchronizing with identity provider...' : `A total of ${users?.length || 0} verified identities discovered.`}
                            </CardDescription>
                        </div>
                        {!isLoading && users && (
                            <Badge variant="outline" className="h-8 font-black uppercase text-[10px] tracking-[0.2em] border-primary/20 px-4 bg-primary/5 text-primary">
                                Active Sync Ready
                            </Badge>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="px-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-white/5 h-14">
                                <TableHead className="px-8 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">Identity & Contact</TableHead>
                                <TableHead className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">Assigned Role</TableHead>
                                <TableHead className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">Position</TableHead>
                                <TableHead className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">Organization</TableHead>
                                <TableHead className="text-right px-8 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-64 text-center">
                                        <Loader2 className="h-10 w-10 animate-spin mx-auto text-primary" />
                                        <p className="mt-4 text-sm font-black uppercase tracking-[0.2em] text-muted-foreground">Hydrating Directory...</p>
                                    </TableCell>
                                </TableRow>
                            ) : filteredUsers.length > 0 ? (
                                filteredUsers.map(user => (
                                    <TableRow key={user.id} className="group border-white/5 hover:bg-white/[0.02] transition-colors h-20">
                                        <TableCell className="px-8 py-4">
                                            <div className="flex items-center gap-4">
                                                <Avatar className="h-12 w-12 border-2 border-background shadow-lg ring-1 ring-white/10">
                                                    <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.displayName} />
                                                    <AvatarFallback className="font-bold text-lg">{getInitials(user.displayName)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-black text-base group-hover:text-primary transition-colors">{user.displayName}</p>
                                                    <p className="text-xs font-bold text-muted-foreground/60 uppercase tracking-wider">{user.email}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <RoleBadge role={user.role} className="h-7 px-4 text-[10px]" />
                                        </TableCell>
                                        <TableCell className="text-sm font-semibold text-muted-foreground truncate max-w-[200px]">
                                            {user.title || <span className="opacity-30 italic">Not Disclosed</span>}
                                        </TableCell>
                                        <TableCell className="text-sm font-black uppercase tracking-wider text-muted-foreground">
                                            {user.companyName || <span className="opacity-30 italic">None</span>}
                                        </TableCell>
                                        <TableCell className="text-right px-8">
                                            <UserActions user={user} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-64 text-center">
                                        <div className="flex flex-col items-center gap-4 py-12">
                                            <div className="bg-muted/20 p-6 rounded-full">
                                                <Search className="h-12 w-12 text-muted-foreground opacity-20" />
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-2xl font-black uppercase italic text-muted-foreground/40">Zero Alignment</h3>
                                                <p className="text-sm text-muted-foreground/60 font-bold uppercase tracking-widest">No users matched your current directory filters.</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <InviteUserDialog isOpen={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen} />
        </div>
    )
}
