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
import { FileText, ShoppingCart, Trash2, CreditCard, Lock, Loader2 } from 'lucide-react';
import { useUser } from '@/firebase';
import { sendServiceRequestEmail } from '@/app/actions/send-request-email';
import { useCart } from '@/context/cart-context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ContractDialog } from '../components/contract-dialog';
import { useStorageUrl } from '@/hooks/use-storage-url';

function CartItemImage({ path, name }: { path: string, name: string }) {
    const url = useStorageUrl(path);
    return (
        <div className="h-16 w-16 rounded-md border bg-white flex items-center justify-center p-1">
        {url ? (
            <Image
                src={url}
                alt={name}
                width={64}
                height={64}
                className="object-contain"
            />
        ) : (
            <div className="text-center font-bold text-xs text-primary p-1 truncate">{name.split(' ')[0]}</div>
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
    // In a real app, you would process payment here.
    // For now, we'll just proceed to the contract dialog.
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
        <div className="flex flex-col gap-8 max-w-2xl mx-auto text-center">
            <h1 className="text-3xl font-bold tracking-tight">Your Cart is Empty</h1>
            <p className="text-muted-foreground">
                Looks like you haven't added any services yet.
            </p>
            <Button onClick={() => router.push('/commerce')}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Return to Shopping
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
            <FileText className="h-8 w-8 text-primary" />
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Service Request Summary</h1>
                <p className="text-muted-foreground mt-1">
                    Review your selected services and choose your next step.
                </p>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Selected Services</CardTitle>
                <CardDescription>
                  You have {cartItems.length} items in your cart. Review and edit before finalizing.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[100px]">Product</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead className="w-[120px]">Quantity</TableHead>
                        <TableHead className="w-[120px] text-right">Unit Price</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cartItems.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell>
                                <CartItemImage path={item.logoPath} name={item.provider} />
                            </TableCell>
                            <TableCell>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">Provider: {item.provider}</p>
                            </TableCell>
                            <TableCell>
                            <Input 
                                type="number" 
                                min="1"
                                value={item.quantity} 
                                className="w-24" 
                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                            />
                            </TableCell>
                            <TableCell className="text-right">
                            <Input
                                type="text"
                                value={item.price}
                                className="w-24 text-right"
                                onChange={(e) => updatePrice(item.id, e.target.value)}
                                onBlur={(e) => handlePriceBlur(item.id, e.target.value)}
                                placeholder="0.00"
                                disabled={!canEditPrice}
                            />
                            </TableCell>
                            <TableCell className="text-right">${((Number(item.price) || 0) * item.quantity).toFixed(2)}</TableCell>
                            <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.id)}>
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
            <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Taxes (8%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-xl">
                        <span>Total</span>
                        <span>${finalTotal.toFixed(2)}</span>
                    </div>
                </CardContent>
            </Card>

             {step === 'review' ? (
                <Card>
                    <CardHeader>
                        <CardTitle>Next Steps</CardTitle>
                        <CardDescription>What would you like to do next?</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={nextAction} onValueChange={setNextAction}>
                        <div className="flex items-center space-x-2 border p-4 rounded-md">
                            <RadioGroupItem value="finalize" id="finalize" />
                            <Label htmlFor="finalize" className="flex-1 cursor-pointer">Finalize Service Request</Label>
                        </div>
                        <div className="flex items-center space-x-2 border p-4 rounded-md mt-2">
                            <RadioGroupItem value="return" id="return" />
                            <Label htmlFor="return" className="flex-1 cursor-pointer">Return to Shopping</Label>
                        </div>
                        </RadioGroup>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" size="lg" onClick={handleContinue}>
                        {user ? 'Continue' : 'Login to Continue'}
                        </Button>
                    </CardFooter>
                </Card>
            ) : (
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CreditCard /> Payment Details</CardTitle>
                        <CardDescription>Enter your payment information. This is a simulation.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="card-name">Name on Card</Label>
                            <Input id="card-name" placeholder="John M. Doe" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="card-number">Card Number</Label>
                            <Input id="card-number" placeholder="1234 5678 9012 3456" />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="expiry">Expiration</Label>
                                <Input id="expiry" placeholder="MM/YY" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cvc">CVC</Label>
                                <Input id="cvc" placeholder="123" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex-col gap-4">
                        <Button className="w-full" size="lg" onClick={handlePaymentSubmit}>
                           <Lock className="mr-2 h-4 w-4" /> Review & Confirm Request
                        </Button>
                         <Button variant="outline" className="w-full" onClick={() => setStep('review')}>
                           Back to Review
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
        <React.Suspense fallback={<div>Loading...</div>}>
            <SummaryPageContent />
        </React.Suspense>
    )
}
