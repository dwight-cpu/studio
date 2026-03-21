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
import { FileText, ShoppingCart, Trash2, CreditCard, Lock, Loader2, ImageIcon, Search, ShieldCheck, Database, Info } from 'lucide-react';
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

  const formatCurrency = (val: number) => {
      return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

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
        <Loader2 className="h-10 w-10 animate-spin" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
        <div className="flex flex-col gap-10 max-w-2xl mx-auto text-center py-32">
            <div className="bg-muted/20 p-10 rounded-full w-fit mx-auto ring-8 ring-muted/5 mb-6">
                <ShoppingCart className="h-16 w-16 text-muted-foreground opacity-30" aria-hidden="true" />
            </div>
            <h1 className="text-4xl font-black font-headline uppercase italic tracking-tighter">{t.cart.emptyTitle}</h1>
            <p className="text-lg text-muted-foreground font-bold max-w-sm mx-auto leading-relaxed uppercase tracking-widest">
                {t.cart.emptyDesc}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-5 pt-6">
                <Button onClick={() => router.push('/commerce')} size="lg" className="font-black uppercase tracking-widest text-xs h-16 px-10 shadow-2xl shadow-primary/20 rounded-xl">
                    {t.buttons.browseMarketplace}
                </Button>
                <Button onClick={() => router.push('/match')} variant="outline" size="lg" className="font-black uppercase tracking-widest text-xs h-16 px-10 border-2 rounded-xl">
                    {t.buttons.smartMatchAI}
                </Button>
            </div>
        </div>
    )
  }

  const canEditPrice = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';

  return (
    <>
      <div className="flex flex-col gap-10 max-w-6xl mx-auto pb-32">
        <BackButton />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-center gap-6">
                <div className="bg-primary/10 p-4 rounded-2xl shadow-inner border border-primary/20">
                    <ShoppingCart className="h-10 w-10 text-primary" aria-hidden="true" />
                </div>
                <div>
                    <h1 className="text-4xl font-black font-headline tracking-tight uppercase italic leading-none">{t.cart.title}</h1>
                    <p className="text-muted-foreground text-base font-bold mt-2 uppercase tracking-wide">
                        {t.cart.subtitle}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <Badge variant="outline" className="h-11 px-6 font-black uppercase text-xs tracking-[0.2em] border-primary/30 bg-primary/5 text-primary gap-3 rounded-xl shadow-sm">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    256-Bit Cryptographic Sync
                </Badge>
            </div>
        </div>

        <Card className="border-none shadow-2xl bg-card/30 backdrop-blur-xl overflow-hidden rounded-[2rem]">
            <div className="bg-gradient-to-r from-primary/20 via-transparent to-transparent h-1.5 w-full" />
            <CardHeader className="pb-6 px-10 pt-10">
                <CardTitle className="text-xl font-black uppercase tracking-widest">{t.cart.inventory}</CardTitle>
                <CardDescription className="font-bold text-sm text-muted-foreground mt-1">
                  Reviewing {cartItems.length} core technology components for ledger anchoring.
                </CardDescription>
            </CardHeader>
            <CardContent className="px-6">
                <div className="overflow-x-auto">
                    <Table>
                    <TableHeader className="bg-muted/10">
                        <TableRow className="hover:bg-transparent border-white/10 h-14">
                        <TableHead className="w-[120px] px-6 text-xs font-black uppercase tracking-widest text-muted-foreground/80">{t.cart.table.asset}</TableHead>
                        <TableHead className="text-xs font-black uppercase tracking-widest text-muted-foreground/80">{t.cart.table.identity}</TableHead>
                        <TableHead className="w-[140px] text-xs font-black uppercase tracking-widest text-muted-foreground/80">{t.cart.table.scale}</TableHead>
                        <TableHead className="w-[140px] text-right text-xs font-black uppercase tracking-widest text-muted-foreground/80">{t.cart.table.unitVal}</TableHead>
                        <TableHead className="text-right px-6 text-xs font-black uppercase tracking-widest text-muted-foreground/80">{t.cart.table.lineTotal}</TableHead>
                        <TableHead className="w-[60px]"><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cartItems.map((item) => (
                        <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.03] transition-colors h-24">
                            <TableCell className="px-6">
                                <BrandIdentity name={item.provider} logoPath={item.logoPath} logoUrl={`https://logo.clearbit.com/${item.provider.toLowerCase().replace(/\s+/g, '')}.com`} size="sm" />
                            </TableCell>
                            <TableCell>
                                <p className="font-black text-base uppercase tracking-tight leading-tight">{item.name}</p>
                                <p className="text-xs font-bold text-primary/80 uppercase tracking-widest mt-1">{item.provider}</p>
                            </TableCell>
                            <TableCell>
                            <Input 
                                type="number" 
                                min="1"
                                value={item.quantity} 
                                className="w-24 h-11 bg-card/50 border-none font-black text-sm ring-2 ring-white/10 text-center rounded-xl" 
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10) || 1)}
                                aria-label={`Quantity for ${item.name}`}
                            />
                            </TableCell>
                            <TableCell className="text-right">
                            <Input
                                type="text"
                                value={item.price}
                                className="w-28 text-right h-11 bg-card/50 border-none font-black text-sm ring-2 ring-white/10 rounded-xl"
                                onChange={(e) => updatePrice(item.id, e.target.value)}
                                onBlur={(e) => handlePriceBlur(item.id, e.target.value)}
                                placeholder="0.00"
                                disabled={!canEditPrice}
                                aria-label={`Unit price for ${item.name}`}
                            />
                            </TableCell>
                            <TableCell className="text-right px-6 font-mono font-black text-lg">
                                <span className="sr-only">Total: </span>
                                ${formatCurrency((Number(item.price) || 0) * item.quantity)}
                            </TableCell>
                            <TableCell>
                            <Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-destructive/10 hover:text-destructive rounded-xl" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name} from procurement session`}>
                                <Trash2 className="h-5 w-5" />
                            </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-10">
            <Card className="border-none shadow-2xl bg-card/30 rounded-[2rem] flex flex-col">
                <CardHeader className="px-10 pt-10">
                    <CardTitle className="text-xl font-black uppercase tracking-widest">{t.cart.financial.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 px-10 pb-6 flex-grow">
                    <div className="flex justify-between text-base font-bold">
                        <span className="text-muted-foreground uppercase tracking-widest">{t.cart.financial.subtotal}</span>
                        <span className="font-mono font-black">${formatCurrency(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold">
                        <span className="text-muted-foreground uppercase tracking-widest">{t.cart.financial.tax}</span>
                        <span className="font-mono font-black">${formatCurrency(tax)}</span>
                    </div>
                    <Separator className="bg-white/10" />
                    <div className="flex justify-between items-end pt-2">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">{t.cart.financial.total}</span>
                        <span className="text-4xl font-black tracking-tighter leading-none" role="status" aria-label={`Grand Total: ${formatCurrency(finalTotal)}`}>
                            ${formatCurrency(finalTotal)}
                        </span>
                    </div>
                </CardContent>
                <CardFooter className="px-10 pb-10">
                    <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-xl border border-primary/10">
                        <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <p className="text-[10px] font-semibold text-muted-foreground leading-relaxed italic">
                            {t.common.disclaimer}
                        </p>
                    </div>
                </CardFooter>
            </Card>

             {step === 'review' ? (
                <Card className="border-none shadow-2xl bg-card/30 rounded-[2rem]">
                    <CardHeader className="px-10 pt-10">
                        <CardTitle className="text-xl font-black uppercase tracking-widest">{t.cart.logic.title}</CardTitle>
                        <CardDescription className="font-bold text-sm text-muted-foreground/60">{t.cart.logic.subtitle}</CardDescription>
                    </CardHeader>
                    <CardContent className="px-10">
                        <RadioGroup value={nextAction} onValueChange={setNextAction} className="grid grid-cols-1 gap-4" aria-label="Commitment Options">
                            <Label 
                                htmlFor="finalize" 
                                className={cn(
                                    "flex items-center space-x-5 p-6 rounded-2xl border-2 transition-all cursor-pointer",
                                    nextAction === 'finalize' ? "bg-primary/10 border-primary shadow-lg shadow-primary/10" : "bg-card/50 border-transparent hover:border-white/10"
                                )}
                            >
                                <RadioGroupItem value="finalize" id="finalize" className="sr-only" />
                                <Lock className={cn("h-6 w-6", nextAction === 'finalize' ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                                <div className="flex flex-col gap-1">
                                    <span className="font-black text-sm uppercase tracking-widest">Finalize & Anchor</span>
                                    <span className="text-xs text-muted-foreground/80 font-bold uppercase tracking-tight">Generate 256-bit hash and register to ecosystem ledger.</span>
                                </div>
                            </Label>
                            <Label 
                                htmlFor="return" 
                                className={cn(
                                    "flex items-center space-x-5 p-6 rounded-2xl border-2 transition-all cursor-pointer",
                                    nextAction === 'return' ? "bg-muted/50 border-muted-foreground/30 shadow-md" : "bg-card/50 border-transparent hover:border-white/10"
                                )}
                            >
                                <RadioGroupItem value="return" id="return" className="sr-only" />
                                <ShoppingCart className={cn("h-6 w-6", nextAction === 'return' ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
                                <div className="flex flex-col gap-1">
                                    <span className="font-black text-sm uppercase tracking-widest">{t.cart.logic.expand}</span>
                                    <span className="text-xs text-muted-foreground/80 font-bold uppercase tracking-tight">{t.cart.logic.expandDesc}</span>
                                </div>
                            </Label>
                        </RadioGroup>
                    </CardContent>
                    <CardFooter className="px-10 pb-10 pt-6">
                        <Button className="w-full h-16 font-black uppercase tracking-[0.15em] text-xs shadow-2xl shadow-primary/30 rounded-2xl" onClick={handleContinue}>
                        {user ? t.cart.logic.process : t.cart.logic.loginToContinue}
                        </Button>
                    </CardFooter>
                </Card>
            ) : (
                 <Card className="border-none shadow-2xl bg-card/30 rounded-[2rem]">
                    <CardHeader className="px-10 pt-10">
                        <CardTitle className="flex items-center gap-3 font-black uppercase tracking-widest text-xl">
                            <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" /> 
                            Security Verification
                        </CardTitle>
                        <CardDescription className="font-bold text-sm text-muted-foreground/60">Verify your corporate identity to finalize the immutable procurement record.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 px-10 pb-6">
                        <div className="space-y-2">
                            <Label htmlFor="card-name" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Authorized Signatory Name</Label>
                            <Input id="card-name" placeholder="Full Professional Name" className="bg-card/50 border-none h-12 ring-2 ring-white/10 font-bold rounded-xl" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="card-number" className="text-xs font-black uppercase tracking-widest text-muted-foreground">{t.cart.payment.cardId}</Label>
                            <Input id="card-number" placeholder="XXXX XXXX XXXX XXXX" className="bg-card/50 border-none h-12 ring-2 ring-white/10 font-mono font-black rounded-xl" />
                        </div>
                         <div className="grid grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <Label htmlFor="expiry" className="text-xs font-black uppercase tracking-widest text-muted-foreground">{t.cart.payment.validThrough}</Label>
                                <Input id="expiry" placeholder="MM/YY" className="bg-card/50 border-none h-12 ring-2 ring-white/10 font-black rounded-xl" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cvc" className="text-xs font-black uppercase tracking-widest text-muted-foreground">{t.cart.payment.authCode}</Label>
                                <Input id="cvc" placeholder="XXX" className="bg-card/50 border-none h-12 ring-2 ring-white/10 font-black rounded-xl" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-4 px-10 pb-10 pt-4">
                        <Button className="w-full h-16 font-black uppercase tracking-[0.15em] text-xs shadow-2xl shadow-primary/30 rounded-2xl" onClick={handlePaymentSubmit}>
                           <Database className="mr-3 h-5 w-5" aria-hidden="true" /> {t.cart.payment.finalize}
                        </Button>
                         <Button variant="ghost" className="w-full font-black uppercase tracking-widest text-xs h-12 hover:bg-white/5" onClick={() => setStep('review')}>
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
        <React.Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-10 w-10 animate-spin text-primary" /></div>}>
            <SummaryPageContent />
        </React.Suspense>
    )
}
