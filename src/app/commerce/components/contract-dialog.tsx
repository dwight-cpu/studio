'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { FileText, ShieldCheck, Lock, Database, Sparkles } from 'lucide-react';
import type { CartItem } from '@/context/cart-context';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ContractDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  total: number;
  onSendRequest: () => void;
  ledgerHash?: string;
}

export function ContractDialog({ isOpen, onClose, cartItems, total, onSendRequest, ledgerHash }: ContractDialogProps) {

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl overflow-hidden rounded-[2rem] border-none shadow-2xl">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-600 via-primary to-cyan-500" />
        
        <DialogHeader className="pt-4">
            <div className="flex items-center justify-between mb-4">
                <Badge variant="outline" className="text-[10px] font-black uppercase tracking-[0.2em] gap-1.5 px-3 h-7 bg-primary/5 text-primary border-primary/20">
                    <Lock className="h-3 w-3" />
                    256-Bit Encrypted
                </Badge>
                <Badge variant="outline" className="text-[10px] font-black uppercase tracking-[0.2em] gap-1.5 px-3 h-7 bg-indigo-500/5 text-indigo-600 border-indigo-500/20">
                    <Database className="h-3 w-3" />
                    Blockchain Anchored
                </Badge>
            </div>
            <DialogTitle className="flex items-center gap-3 text-3xl font-black font-headline uppercase italic tracking-tight">
                <FileText className="h-8 w-8 text-primary"/>
                Procurement Profile
            </DialogTitle>
          <DialogDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
            Cryptographically verified service agreement for ecosystem dispatch.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[50vh] mt-6">
          <div className="pr-6 space-y-8">
            {/* Cryptographic Proof Section */}
            <div className="p-6 rounded-2xl bg-muted/30 border-2 border-dashed border-primary/20 space-y-4">
                <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Cryptographic Integrity Hash</h3>
                </div>
                <div className="font-mono text-[11px] break-all bg-white/50 p-3 rounded-lg border border-primary/10 text-muted-foreground select-all">
                    {ledgerHash || "Initializing Registry..."}
                </div>
                <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest leading-relaxed">
                    This SHA-256 fingerprint represents the unique digital identity of this procurement profile. Any modification to the services, quantities, or pricing will invalidate this cryptographic anchor.
                </p>
            </div>

            <div className="space-y-3">
                <h3 className="text-sm font-black uppercase tracking-widest">Parties Involved</h3>
                <p className="text-sm text-muted-foreground font-medium italic">
                    This Preliminary Service Agreement (&quot;Agreement&quot;) is anchored between **Your Organization** (&quot;Client&quot;) and the vetted ecosystem partners detailed below.
                </p>
            </div>
            
            <div className="space-y-4">
                <h3 className="text-sm font-black uppercase tracking-widest">Technical Inventory</h3>
                <div className="border-2 border-border rounded-2xl overflow-hidden">
                    <Table>
                    <TableHeader className="bg-muted/20">
                        <TableRow className="hover:bg-transparent border-border">
                        <TableHead className="text-[9px] font-black uppercase tracking-widest">Service</TableHead>
                        <TableHead className="text-[9px] font-black uppercase tracking-widest">Provider</TableHead>
                        <TableHead className="text-[9px] font-black uppercase tracking-widest">Scale</TableHead>
                        <TableHead className="text-right text-[9px] font-black uppercase tracking-widest">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cartItems.map((item) => (
                        <TableRow key={item.id} className="border-border hover:bg-transparent">
                            <TableCell className="text-xs font-bold uppercase">{item.name}</TableCell>
                            <TableCell className="text-[10px] font-black text-primary uppercase">{item.provider}</TableCell>
                            <TableCell className="text-xs font-medium">{item.quantity}</TableCell>
                            <TableCell className="text-right font-mono font-bold">${(Number(item.price) * item.quantity).toLocaleString()}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
            </div>

             <div className="space-y-4 pt-4 border-t-2 border-border">
                <div className="flex justify-between items-end">
                    <div>
                        <h3 className="text-sm font-black uppercase tracking-widest leading-none">Financial Finality</h3>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase mt-1">Aggregate Ledger Value</p>
                    </div>
                    <div className="text-right">
                        <p className="text-3xl font-black tracking-tighter leading-none">${total.toLocaleString()}</p>
                    </div>
                </div>
                <p className="text-[11px] text-muted-foreground font-medium leading-relaxed italic">
                    The total value above is cryptographically locked within the ledger hash. Official contracts will be dispatched by each provider to finalize fiscal execution.
                </p>
            </div>

            <div className="space-y-2 text-center pt-8">
                <div className="flex justify-center gap-4">
                    <ShieldCheck className="h-10 w-10 text-primary/20" />
                    <Database className="h-10 w-10 text-primary/20" />
                </div>
                <p className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em] py-4">
                    Letnix Secure Lifecycle v2.0
                </p>
            </div>
          </div>
        </ScrollArea>
        <DialogFooter className="pt-6 gap-3">
          <Button variant="ghost" onClick={onClose} className="font-bold uppercase tracking-widest text-[10px]">
            Abort Request
          </Button>
          <Button onClick={onSendRequest} size="lg" className="h-14 px-8 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20">
            Anchor to Ledger & Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
