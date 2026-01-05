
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
import { FileText } from 'lucide-react';

export type CartItem = {
    id: string;
    name: string;
    provider: string;
    price: number;
    quantity: number;
}

interface ContractDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  total: number;
  onSendRequest: () => void;
}

export function ContractDialog({ isOpen, onClose, cartItems, total, onSendRequest }: ContractDialogProps) {

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
            <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-primary"/>
                <DialogTitle className="text-2xl">Preliminary Service Agreement</DialogTitle>
            </div>
          <DialogDescription>
            This document outlines the services to be rendered. This is a preliminary agreement and not legally binding.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh]">
          <div className="pr-6 space-y-6">
            <div className="space-y-2">
                <h3 className="font-semibold">Parties Involved</h3>
                <p className="text-sm text-muted-foreground">
                    This Preliminary Service Agreement (&quot;Agreement&quot;) is made between **[Your Company Name]** (&quot;Client&quot;) and the service providers listed below (&quot;Providers&quot;).
                </p>
            </div>
            
            <div className="space-y-2">
                <h3 className="font-semibold">Scope of Services</h3>
                <p className="text-sm text-muted-foreground">
                    The Providers agree to render the services as detailed in the following table.
                </p>
                <div className="border rounded-md">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Service</TableHead>
                        <TableHead>Provider</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead className="text-right">Unit Price</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cartItems.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>{item.provider}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                            <TableCell className="text-right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
            </div>

             <div className="space-y-2">
                <h3 className="font-semibold">Payment Terms</h3>
                 <div className="flex justify-between items-center border-t pt-4 mt-4">
                    <p className="text-lg font-bold">Estimated Total Cost:</p>
                    <p className="text-lg font-bold">${total.toFixed(2)}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                    Payment will be made according to the terms specified in the final, official contract provided by each service provider. This total is an estimate and may be subject to taxes and additional fees.
                </p>
            </div>

            <div className="space-y-2">
                <h3 className="font-semibold">Next Steps</h3>
                <p className="text-sm text-muted-foreground">
                    By clicking &quot;Send Request to Provider,&quot; the Client initiates a formal request for the Providers to draft and present an official, legally binding contract for the services detailed above. The Providers will contact the Client directly to finalize terms.
                </p>
            </div>
             <div className="space-y-2 text-center pt-4">
                <p className="text-xs text-muted-foreground italic">
                    This is not a legally binding contract. It is a request for a formal agreement.
                </p>
            </div>
          </div>
        </ScrollArea>
        <DialogFooter className="pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onSendRequest}>Send Request to Provider(s)</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


    