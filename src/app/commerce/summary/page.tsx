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
import { FileText, ShoppingCart, Trash2, CreditCard, Lock, Loader2, ImageIcon, Search, ShieldCheck, Database } from 'lucide-react';
import { useUser } from '@/firebase';
import { sendServiceRequestEmail } from '@/app/actions/send-request-email';
import { useCart } from '@/context/cart-context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ContractDialog } from '../components/contract-dialog';
import { BrandIdentity } from '@/components/brand-identity';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { generateContractHash } from '@/lib/crypto-utils';
import { Badge } from '@/components/ui/badge';

function SummaryPageContent() {
  const { user, profile } = useUser();
  const { cartItems, total, clearCart, removeFromCart, updateQuantity, updatePrice } = useCart();
  const [nextAction, setNextAction] = useState('finalize');
  const { toast } = useToast();
  const router = useRouter();
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const [step, setStep] = useState<'review' | 'payment'>('review');
  const [isClient, setIsClient] = useState(false);
  const [ledgerHash, setLedgerHash] = useState<string>('');
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    setIsClient(true);
  }, []);

  const subtotal = Number(total) || 0;
  const tax = subtotal * 0.08;
  const finalTotal = subtotal + tax;

  const handlePriceBlur = (itemId: string, currentPrice: string | number) => {
    const numericPrice = parseFloat(String(currentPrice).replace(/[^0-9.]/g, ''));
    const price = isNaN(numericPrice) || numericPrice < 0 ? 0 : numericPrice;
    updatePrice(itemId, price);
  };

  const handleContinue = async () => {
    if (!user) {
        router.push('/login');
        return;
    }
    if (nextAction === 'return') {
      router.push('/commerce');
    } else {
      // Pre-generate the 256-bit cryptographic hash for the contract integrity
      const hash = await generateContractHash({
          items: cartItems,
          total: finalTotal,
          userId: user.uid,
          timestamp: Date.now()
      });
      setLedgerHash(hash);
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
        title: "Ledger Registry Updated",
        description: "Your procurement profile has been cryptographically anchored. Dispatch confirmation sent.",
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
                <ShoppingCart className="h-12 w-12 text-muted-foreground opacity-30" aria-hidden="true" />
            </div>
            <h1 className="text-3xl font-black font-headline uppercase italic tracking-tight">{t.cart.emptyTitle}</h1>
            <p className="text-muted-foreground font-medium max-w-xs mx-auto leading-relaxed">
                {t.cart.emptyDesc}
            </p>
            <div className="flex justify-center gap-4 pt-4">
                <Button onClick={() => router.push('/commerce')} size="lg" className="font-black uppercase tracking-widest text-xs h-14 px-8 shadow-lg shadow-primary/20">
                    {t.buttons.browseMarketplace}
                </Button>
                <Button onClick={() => router.push('/match')} variant="outline" size="lg" className="font-black uppercase tracking-widest text-xs h-14 px-8">
                    {t.buttons.smartMatchAI}
                </Button>
            </div>
        </div>
    )
  }

  const canEditPrice = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  return (
    <>
      <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <BackButton />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl shadow-inner">
                    <FileText className="h-8 w-8 text-primary" aria-hidden="true" />
                </div>
                <div>
                    <h1 className="text-3xl font-black font-headline tracking-tight uppercase italic leading-none">{t.cart.title}</h1>
                    <p className="text-muted-foreground text-sm font-medium mt-1">
                        {t.cart.subtitle}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <Badge variant="outline" className="h-9 px-4 font-black uppercase text-[9px] tracking-[0.2em] border-primary/20 bg-primary/5 text-primary gap-2">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    256-Bit Cryptographic Sync
                </Badge>
            </div>
        </div>

        <Card className="border-none shadow-xl bg-card/30 backdrop-blur-md overflow-hidden">
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
            <CardHeader className="pb-4">
                <CardTitle className="text-lg font-black uppercase tracking-widest">{t.cart.inventory}</CardTitle>
                <CardDescription className="font-medium">
                  Reviewing {cartItems.length} core technology components for ledger anchoring.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-white/5">
                        <TableHead className="w-[100px] text-[10px] font-black uppercase tracking-widest">{t.cart.table.asset}</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest">{t.cart.table.identity}</TableHead>
                        <TableHead className="w-[120px] text-[10px] font-black uppercase tracking-widest">{t.cart.table.scale}</TableHead>
                        <TableHead className="w-[120px] text-right text-[10px] font-black uppercase tracking-widest">{t.cart.table.unitVal}</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase tracking-widest">{t.cart.table.lineTotal}</TableHead>
                        <TableHead className="w-[50px]"><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cartItems.map((item) => (
                        <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02]">
                            <TableCell>
                                <BrandIdentity name={item.provider} logoPath={item.logoPath} logoUrl={`https://logo.clearbit.com/${item.provider.toLowerCase().replace(/\s+/g, '')}.com`} size="sm" />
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
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10) || 1)}
                                aria-label={`Quantity for ${item.name}`}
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
                                aria-label={`Unit price for ${item.name}`}
                            />
                            </TableCell>
                            <TableCell className="text-right font-mono font-black text-sm">
                                <span className="sr-only">Total: </span>
                                ${((Number(item.price) || 0) * item.quantity).toLocaleString()}
                            </TableCell>
                            <TableCell>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from procurement session`}>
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
                    <CardTitle className="text-lg font-black uppercase tracking-widest">{t.cart.financial.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm font-medium">
                        <span className="text-muted-foreground uppercase tracking-wider">{t.cart.financial.subtotal}</span>
                        <span className="font-mono font-bold">${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-medium">
                        <span className="text-muted-foreground uppercase tracking-wider">{t.cart.financial.tax}</span>
                        <span className="font-mono font-bold">${tax.toLocaleString()}</span>
                    </div>
                    <Separator className="bg-white/5" />
                    <div className="flex justify-between items-end">
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">{t.cart.financial.total}</span>
                        <span className="text-3xl font-black tracking-tight" role="status" aria-label={`Grand Total: ${finalTotal.toLocaleString()}`}>
                            ${finalTotal.toLocaleString()}
                        </span>
                    </div>
                </CardContent>
            </Card>

             {step === 'review' ? (
                <Card className="border-none shadow-xl bg-card/30">
                    <CardHeader>
                        <CardTitle className="text-lg font-black uppercase tracking-widest">{t.cart.logic.title}</CardTitle>
                        <CardDescription className="font-medium text-xs">{t.cart.logic.subtitle}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={nextAction} onValueChange={setNextAction} className="grid grid-cols-1 gap-3" aria-label="Commitment Options">
                            <Label 
                                htmlFor="finalize" 
                                className={cn(
                                    "flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer",
                                    nextAction === 'finalize' ? "bg-primary/10 border-primary" : "bg-card/50 border-transparent hover:border-white/10"
                                )}
                            >
                                <RadioGroupItem value="finalize" id="finalize" className="sr-only" />
                                <Lock className={cn("h-5 w-5", nextAction === 'finalize' ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                                <div className="flex flex-col">
                                    <span className="font-black text-xs uppercase tracking-widest">Finalize & Anchor</span>
                                    <span className="text-[10px] text-muted-foreground font-medium">Generate 256-bit hash and register to ecosystem ledger.</span>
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
                                <ShoppingCart className={cn("h-5 w-5", nextAction === 'return' ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                                <div className="flex flex-col">
                                    <span className="font-black text-xs uppercase tracking-widest">{t.cart.logic.expand}</span>
                                    <span className="text-[10px] text-muted-foreground font-medium">{t.cart.logic.expandDesc}</span>
                                </div>
                            </Label>
                        </RadioGroup>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20" onClick={handleContinue}>
                        {user ? t.cart.logic.process : t.cart.logic.loginToContinue}
                        </Button>
                    </CardFooter>
                </Card>
            ) : (
                 <Card className="border-none shadow-xl bg-card/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-black uppercase tracking-widest text-lg">
                            <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" /> 
                            Security Verification
                        </CardTitle>
                        <CardDescription className="font-medium text-xs">Verify your corporate identity to finalize the immutable procurement record.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="card-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Authorized Signatory Name</Label>
                            <Input id="card-name" placeholder="Full Professional Name" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-bold" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="card-number" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{t.cart.payment.cardId}</Label>
                            <Input id="card-number" placeholder="XXXX XXXX XXXX XXXX" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-mono font-bold" />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="expiry" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{t.cart.payment.validThrough}</Label>
                                <Input id="expiry" placeholder="MM/YY" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-bold" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cvc" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{t.cart.payment.authCode}</Label>
                                <Input id="cvc" placeholder="XXX" className="bg-card/50 border-none h-11 ring-1 ring-white/10 font-bold" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-3">
                        <Button className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-lg shadow-primary/20" onClick={handlePaymentSubmit}>
                           <Database className="mr-2 h-4 w-4" aria-hidden="true" /> {t.cart.payment.finalize}
                        </Button>
                         <Button variant="ghost" className="w-full font-bold uppercase tracking-widest text-[10px]" onClick={() => setStep('review')}>
                           {t.common.back}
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
        ledgerHash={ledgerHash}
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