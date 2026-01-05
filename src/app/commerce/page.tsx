
'use client';

import React from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, PlusCircle, Link as LinkIcon } from 'lucide-react';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from 'next/navigation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ContractDialog } from "./components/contract-dialog";
import { useToast } from "@/hooks/use-toast";
import { highestRatedProviders } from "@/lib/providers";
import { BackButton } from "@/components/back-button";

// Mock data for cart items
const initialCartItems: CartItem[] = [];

type CartItem = {
    id: string;
    name: string;
    provider: string;
    price: number | string;
    quantity: number;
    imageUrl: string;
    imageHint: string;
}

type ToastInfo = {
    title: string;
    description: string;
};

function CommercePageContent() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [toastInfo, setToastInfo] = useState<ToastInfo | null>(null);
  
  useEffect(() => {
    if (toastInfo) {
      toast({
        title: toastInfo.title,
        description: toastInfo.description,
      });
      setToastInfo(null);
    }
  }, [toastInfo, toast]);

  useEffect(() => {
    const addItem = searchParams.get('addItem');
    const id = searchParams.get('id');
    const name = searchParams.get('name');
    const provider = searchParams.get('provider');
    const price = searchParams.get('price');
    const quantity = searchParams.get('quantity');

    if (addItem === 'true' && id && name && provider && price && quantity) {
        const newItem: CartItem = {
            id,
            name,
            provider,
            price: parseFloat(price),
            quantity: parseInt(quantity, 10),
            imageUrl: `https://picsum.photos/seed/${id}/100/100`,
            imageHint: 'custom service'
        };

        setCartItems(prevItems => {
            if (prevItems.find(item => item.id === newItem.id)) {
                return prevItems;
            }
             setToastInfo({
                title: "Service Added",
                description: `${newItem.name} by ${newItem.provider} has been added to your cart.`,
            });
            return [...prevItems, newItem];
        });
        
        router.replace('/commerce', {scroll: false});
    }
  }, [searchParams, router]);


  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (Number(item.price) || 0) * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleQuantityChange = (providerId: string, quantity: number) => {
    setQuantities(prev => ({...prev, [providerId]: quantity}));
  }

  const handleCartQuantityChange = (itemId: string, newQuantity: number) => {
    const quantity = Math.max(1, newQuantity);
    setCartItems(cartItems.map(item => 
        item.id === itemId ? { ...item, quantity } : item
    ));
  };
  
  const handlePriceChange = (itemId: string, newPrice: string) => {
    setCartItems(cartItems.map(item => 
        item.id === itemId ? { ...item, price: newPrice } : item
    ));
  };
  
  const handlePriceBlur = (itemId: string, currentPrice: string | number) => {
    const numericPrice = parseFloat(String(currentPrice));
    const price = isNaN(numericPrice) || numericPrice < 0 ? 0 : numericPrice;
    setCartItems(cartItems.map(item =>
      item.id === itemId ? { ...item, price: price } : item
    ));
  };

  const handleAddToCart = (category: any, provider: any) => {
    const quantity = quantities[provider.id] || 1;
    if (quantity <= 0) return;

    const newItem = {
        id: provider.id,
        name: category.categoryName,
        provider: provider.name,
        price: provider.price || 0,
        quantity: quantity,
        imageUrl: provider.imageUrl,
        imageHint: provider.imageHint,
    };
    
    if (cartItems.find(item => item.id === newItem.id)) {
      toast({
        variant: "destructive",
        title: "Item already in cart",
        description: `${newItem.name} by ${newItem.provider} is already in your cart.`,
      })
      return;
    }
    
    setCartItems([...cartItems, newItem]);
     toast({
        title: "Service Added",
        description: `${newItem.name} by ${newItem.provider} has been added to your cart.`,
    })
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };
  
  const handleRequestSent = () => {
    setIsContractDialogOpen(false);
    toast({
        title: "Request Sent",
        description: "Your contract request has been sent to the provider(s).",
    })
  }
  
  const getContractCartItems = () => {
    return cartItems.map(item => ({
        id: item.id,
        name: item.name,
        provider: item.provider,
        price: Number(item.price) || 0,
        quantity: item.quantity,
    }));
  }

  return (
    <>
    <BackButton />
    <div className="flex flex-col gap-8">
       <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-xl shadow-lg border">
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <ShoppingCart className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Commerce Space</h1>
                    <p className="text-muted-foreground mt-1">
                        Review your selected services, manage your cart, and initiate contracts with providers.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
            <Image 
                src="https://picsum.photos/seed/online-shopping/800/600" 
                alt="Commerce" 
                fill 
                className="object-cover" 
                data-ai-hint="online shopping"
            />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
                <CardTitle>Highest Rated Technology Providers</CardTitle>
                <CardDescription>Select from Gartner Magic Quadrant leaders.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {highestRatedProviders.map(category => (
                        <AccordionItem value={category.categoryName} key={category.categoryName}>
                            <AccordionTrigger className="text-lg font-medium">{category.categoryName}</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-4 pt-2">
                                {category.providers.map(provider => (
                                    <ProviderCard 
                                        key={provider.id} 
                                        provider={provider} 
                                        category={category}
                                        onAddToCart={handleAddToCart}
                                        quantity={quantities[provider.id] || 1}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
          </Card>
        
          <Card>
            <CardHeader>
              <CardTitle>Shopping Cart</CardTitle>
              <CardDescription>
                You have {cartItems.length} items in your cart.
              </CardDescription>
            </CardHeader>
            <CardContent>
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
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="rounded-md object-cover"
                          data-ai-hint={item.imageHint}
                        />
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
                            onChange={(e) => handleCartQuantityChange(item.id, parseInt(e.target.value, 10))}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Input
                          type="text"
                          value={item.price}
                          className="w-24 text-right"
                          onChange={(e) => handlePriceChange(item.id, e.target.value)}
                          onBlur={(e) => handlePriceBlur(item.id, e.target.value)}
                          placeholder="0.00"
                        />
                      </TableCell>
                      <TableCell className="text-right">${((Number(item.price) || 0) * item.quantity).toFixed(2)}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveFromCart(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={() => setIsContractDialogOpen(true)} disabled={cartItems.length === 0}>Initiate Contract Documents</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
    <ContractDialog 
        isOpen={isContractDialogOpen}
        onClose={() => setIsContractDialogOpen(false)}
        cartItems={getContractCartItems()}
        total={total}
        onSendRequest={handleRequestSent}
    />
    </>
  );
}

function ProviderCard({ provider, category, onAddToCart, quantity, onQuantityChange }: { provider: any, category: any, onAddToCart: Function, quantity: number, onQuantityChange: (id: string, q: number) => void }) {
    return (
        <Card className="flex items-center p-4 gap-4">
             <Image
                src={provider.imageUrl}
                alt={provider.name}
                width={50}
                height={50}
                className="rounded-md"
                data-ai-hint={provider.imageHint}
              />
            <div className="flex-1">
                <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{provider.name}</h4>
                    <Link href={provider.url} target="_blank" rel="noopener noreferrer">
                        <LinkIcon className="h-4 w-4 text-primary hover:underline"/>
                    </Link>
                </div>
                 {provider.price && <p className="text-sm text-muted-foreground">${provider.price}/user</p>}
            </div>
            <div className="flex items-center gap-2">
                <Input 
                    type="number" 
                    min="1" 
                    value={quantity} 
                    onChange={(e) => onQuantityChange(provider.id, parseInt(e.target.value, 10))} 
                    placeholder="Qty" 
                    className="w-20"
                />
                <Button size="icon" variant="ghost" onClick={() => onAddToCart(category, provider)}>
                    <PlusCircle className="h-5 w-5 text-primary" />
                </Button>
            </div>
        </Card>
    );
}

export default function CommerceSpacePage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <CommercePageContent />
        </React.Suspense>
    )
}

    

    