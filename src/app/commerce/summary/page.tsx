'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { BackButton } from '@/components/back-button';
import { FileText, ShoppingCart, Trash2, CreditCard, Lock, Loader2, ImageIcon } from 'lucide-react';
import { useUser } from '@/firebase';
import { sendServiceRequestEmail } from '@/app/actions/send-request-email';
import { useCart } from '@/context/cart-context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ContractDialog } from '../components/contract-dialog';
import { useStorageUrl } from '@/hooks/use-storage-url';

function CartItemImage({ path, name }: { path: string, name: string }) {
    const { url, isLoading } = useStorageUrl(path);
    
    return (
        <div className="h-16 w-16 rounded-md border bg-white flex items-center justify-center p-1 overflow-hidden relative">
        {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin text-primary/30" />
        ) : url ? (
            <Image
                src={url}
                alt={name}
                width={64}
                height={64}
                className="object-contain"
            />
        ) : (
            <div className="flex flex-col items-center justify-center h-full w-full">
                <ImageIcon className="h-4 w-4 text-muted-foreground/30" />
                <span className="text-[8px] font-black uppercase text-muted-foreground/50 text-center px-1 leading-tight">No Logo</span>
            </div>
        )}
        </div>
    );
}

function SummaryPageContent() {
  const { user, profile } = useUser();
  const { cartItems, total, clearCart, removeFromCart, updateQuantity, updatePrice } = useCart();
  const [nextAction, setNextAction] = useState('finalize');
  const { toast } = useToast();
  const router = useRouter();
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const [step, setStep] = useState<'review' | 'payment'>('review');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const tax = total * 0.08;
  const finalTotal = total + tax;

  const handlePriceBlur = (itemId: string, currentPrice: string | number) => {
    const numericPrice = parseFloat(String(currentPrice));
    const price = isNaN(numericPrice) || numericPrice < 0 ? 0 : numericPrice;
    updatePrice(itemId, price);
  };

  const handleContinue = () => {
    if (!user) {
        router.push('/login');
        return;
    }
    if (nextAction === 'return') {
      router.push('/commerce');
    } else {
      setStep('payment');
    }
  };

  const handlePaymentSubmit = () => {
    setIsContractDialogOpen(true);
  };

  const handleRequestSent = async () => {
    setIsContractDialogOpen(false);
    if (user?.email) {
        try {
            await sendServiceRequestEmail({
                userEmail: user.email,
                cartItems: cartItems.map(item => ({...item, price: Number(item.price)})),
                total: finalTotal,
            });
        } catch (error) {
            console.error("Failed to send confirmation email:", error);
        }
    }

    toast({
        title: "Request Sent",
        description: "Your service request has been sent to the provider(s). A confirmation has been sent to your email.",
    });
    clearCart();
    router.push('/dashboard');
  };
  
  if (!isClient) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
        <div className="flex flex-col gap-8 max-w-2xl mx-auto text-center py-24">
            <div className="bg-muted/20 p-8 rounded-full w-fit mx-auto ring-8 ring-muted/5 mb-4">
                <ShoppingCart className="h-12 w-12 text-muted-foreground opacity-30" />
            </div>
            <h1 className="text-3xl font-black uppercase italic tracking-tight">Cart Empty</h1>
            <p className="text-muted-foreground font-medium max-w-xs mx-auto">
                Select industry-leading technology services from the marketplace to begin your procurement request.
            </p>
            <Button onClick={() => router.push('/commerce')} size="lg" className="font-black uppercase tracking-widest text-xs h-14 px-8 mt-4 shadow-lg shadow-primary/20">
                Return to Marketplace
            </Button>
        </div>
    )
  }

  const canEditPrice = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  return (
    <>
      <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <BackButton />
        <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-xl">
                <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-black tracking-tight uppercase italic">Procurement Summary</h1>
                <p className="text-muted-foreground text-sm font-medium">
                    Review selected infrastructure and finalize your service profile.
                </p>
            </div>
        </div>

        <Card className="border-none shadow-xl bg-card/30 backdrop-blur-md overflow-hidden">
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
            <CardHeader className="pb-4">
                <CardTitle className="text-lg font-black uppercase tracking-widest">Selected Inventory</CardTitle>
                <CardDescription className="font-medium">
                  Reviewing {cartItems.length} core technology components.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-white/5">
                        <TableHead className="w-[100px] text-[10px] font-black uppercase tracking-widest">Asset</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest">Identity & Provider</TableHead>
                        <TableHead className="w-[120px] text-[10px] font-black uppercase tracking-widest">Scale</TableHead>
                        <TableHead className="w-[120px] text-right text-[10px] font-black uppercase tracking-widest">Unit Val</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">Line Total</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cartItems.map((item) => (
                        <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02]">
                            <TableCell>
                                <CartItemImage path={item.logoPath} name={item.provider} />
                            </TableCell>
                            <TableCell>
                                <p className="font-black text-sm uppercase tracking-tight">{item.name}</p>
                                <p className="text-[10px] font-bold text-primary/70 uppercase tracking-widest mt-0.5">{item.provider}</p>
                            </TableCell>
                            <TableCell>
                            <Input 
                                type="number" 
                                min="1"
                                value={item.quantity} 
                                className="w-20 h-9 bg-card/50 border-none font-bold text-xs ring-1 ring-white/10" 
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                            />
                            </TableCell>
                            <TableCell className="text-right">
                            <Input
                                type="text"
                                value={item.price}
                                className="w-24 text-right h-9 bg-card/50 border-none font-bold text-xs ring-1 ring-white/10"
                                onChange={(e) => updatePrice(item.id, e.target.value)}
                                onBlur={(e) => handlePriceBlur(item.id, e.target.value)}
                                placeholder="0.00"
                                disabled={!canEditPrice}
                            />
                            </TableCell>
                            <TableCell className="text-right font-mono font-black text-sm">${((Number(item.price) || 0) * item.quantity).toLocaleString()}</TableCell>
                            <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-none shadow-xl bg-card/30">
                <CardHeader>
                    <CardTitle className="text-lg font-black uppercase tracking-widest">Financial Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm font-medium">
                        <span className="text-muted-foreground uppercase tracking-wider">Subtotal</span>
                        <span className="font-mono font-bold">${total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-medium">
                        <span className="text-muted-foreground uppercase tracking-wider">Est. Taxes (8%)</span>
                        <span className="font-mono font-bold">${tax.toLocaleString()}</span>
                    </div>
                    <Separator className="bg-white/5" />
                    <div className="flex justify-between items-end">
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Aggregate Total</span>
                        <span className="text-3xl font-black tracking-tight">${finalTotal.toLocaleString()}</span>
                    </div>
                </CardContent>
            </Card>

             {step === 'review' ? (
                <Card className="border-none shadow-xl bg-card/30">
                    <CardHeader>
                        <CardTitle className="text-lg font-black uppercase tracking-widest">Commitment Logic</CardTitle>
                        <CardDescription className="font-medium text-xs">Define your next operational step.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={nextAction} onValueChange={setNextAction} className="grid grid-cols-1 gap-3">
                            <Label 
                                htmlFor="finalize" 
                                className={cn(
                                    "flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer",
                                    nextAction === 'finalize' ? "bg-primary/10 border-primary" : "bg-card/50 border-transparent hover:border-white/10"
                                )}
                            >
                                <RadioGroupItem value="finalize" id="finalize" className="sr-only" />
                                <FileText className={cn("h-5 w-5", nextAction === 'finalize' ? "text-primary" : "text-muted-foreground")} />
                                <div className="flex flex-col">
                                    <span className="font-black text-xs uppercase tracking-widest">Execute Profile</span>
                                    <span className="text-[10px] text-muted-foreground font-medium">Proceed to secure verification and provider dispatch.</span>
                                </div>
                            </Label>
                            <Label 
                                htmlFor="return" 
                                className={cn(
                                    "flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer",
                                    nextAction === 'return' ? "bg-muted/50 border-muted-foreground/30" : "bg-card/50 border-transparent hover:border-white/10"
                                )}
                            >
                                <RadioGroupItem value="return" id="return" className="sr-only" />
                                <ShoppingCart className={cn("h-5 w-5", nextAction === 'return' ? "text-primary" : "text-muted-foreground")} />
                                <div className="flex flex-col">
                                    <span className="font-black text-xs uppercase tracking-widest">Expand Scope</span>
                                    <span className="text-[10px] text-muted-foreground font-medium">Return to ecosystem to source additional capabilities.</span>
                                </div>
                            </Label>
                        </RadioGroup>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20" onClick={handleContinue}>
                        {user ? 'Process Commitment' : 'Initialize Session to Continue'}
                        </Button>
                    </CardFooter>
                </Card>
            ) : (
                 <Card className="border-none shadow-xl bg-card/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-black uppercase tracking-widest text-lg"><CreditCard className="h-5 w-5 text-primary" /> Identity Verification</CardTitle>
                        <CardDescription className="font-medium text-xs">Simulated secure billing validation for the procurement record.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="card-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Authorized Signatory</Label>
                            <Input id="card-name" placeholder="Full Professional Name" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-bold" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="card-number" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Corporate Validation ID</Label>
                            <Input id="card-number" placeholder="XXXX XXXX XXXX XXXX" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-mono font-bold" />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="expiry" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Valid Through</Label>
                                <Input id="expiry" placeholder="MM/YY" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-bold" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cvc" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Auth Code</Label>
                                <Input id="cvc" placeholder="XXX" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-bold" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-3">
                        <Button className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20" onClick={handlePaymentSubmit}>
                           <Lock className="mr-2 h-4 w-4" /> Finalize Dispatch
                        </Button>
                         <Button variant="ghost" className="w-full font-bold uppercase tracking-widest text-[10px]" onClick={() => setStep('review')}>
                           Back to Commitment Logic
                        </Button>
                    </CardFooter>
                </Card>
            )}

        </div>
      </div>
       <ContractDialog 
        isOpen={isContractDialogOpen}
        onClose={() => setIsContractDialogOpen(false)}
        cartItems={cartItems.map(item => ({...item, price: Number(item.price)}))}
        total={finalTotal}
        onSendRequest={handleRequestSent}
      />
    </>
  );
}

export default function SummaryPage() {
    return (
        <React.Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
            <SummaryPageContent />
        </React.Suspense>
    )
}
