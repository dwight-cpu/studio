'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ContractDialog } from '../commerce/components/contract-dialog';
import { useToast } from '@/hooks/use-toast';
import { BackButton } from '@/components/back-button';
import { FileText, CreditCard, Lock } from 'lucide-react';
import { useUser } from '@/firebase';
import { sendServiceRequestEmail } from '../actions/send-request-email';

type ServiceItem = {
  id: string;
  name: string;
  provider: string;
  price: number;
  quantity: number;
};

function ContractPageContent() {
  const { user } = useUser();
  const [serviceItem, setServiceItem] = useState<ServiceItem | null>(null);
  const [nextAction, setNextAction] = useState('finalize');
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState<'review' | 'payment'>('review');


  useEffect(() => {
    const id = searchParams.get('id');
    const name = searchParams.get('name');
    const provider = searchParams.get('provider');
    const price = searchParams.get('price');
    const quantity = searchParams.get('quantity');

    if (id && name && provider && price && quantity) {
      setServiceItem({
        id,
        name,
        provider,
        price: parseFloat(price),
        quantity: parseInt(quantity, 10),
      });
    } else {
      router.push('/commerce');
    }
  }, [searchParams, router]);

  const subtotal = serviceItem ? serviceItem.price * serviceItem.quantity : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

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

     if (user?.email && serviceItem) {
        try {
            await sendServiceRequestEmail({
                userEmail: user.email,
                cartItems: contractCartItems,
                total,
            });
        } catch (error) {
            console.error("Failed to send confirmation email:", error);
        }
    }

    toast({
        title: "Request Sent",
        description: "Your contract request has been sent to the provider. A confirmation email has been sent.",
    });
    router.push('/dashboard');
  }
  
  if (!serviceItem) {
    return <div className="flex justify-center items-center h-full">Loading service details...</div>;
  }
  
  const contractCartItems = [{
    id: serviceItem.id,
    name: serviceItem.name,
    provider: serviceItem.provider,
    price: serviceItem.price,
    quantity: serviceItem.quantity
  }];

  return (
    <>
      <div className="flex flex-col gap-8 max-w-2xl mx-auto">
        <BackButton />
        <div className="flex items-center gap-4">
            <FileText className="h-8 w-8 text-primary" />
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Initiate Service Request</h1>
                <p className="text-muted-foreground mt-1">
                    Review the service and choose your next step.
                </p>
            </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <Image
                src={`https://source.unsplash.com/random/100x100/?logo,${serviceItem.provider}&sig=${serviceItem.id}`}
                alt={serviceItem.name}
                width={100}
                height={100}
                className="rounded-md object-cover"
                data-ai-hint="company logo"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{serviceItem.name}</h3>
                <p className="text-muted-foreground">Provider: {serviceItem.provider}</p>
                <p className="text-muted-foreground">Quantity: {serviceItem.quantity}</p>
              </div>
              <p className="font-bold text-lg">${serviceItem.price.toFixed(2)}</p>
            </div>
            <Separator />
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-xl">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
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
      <ContractDialog 
        isOpen={isContractDialogOpen}
        onClose={() => setIsContractDialogOpen(false)}
        cartItems={contractCartItems}
        total={total}
        onSendRequest={handleRequestSent}
    />
    </>
  );
}

export default function ContractPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ContractPageContent />
        </Suspense>
    )
}
