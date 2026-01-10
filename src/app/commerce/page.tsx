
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
import { ShoppingCart, Trash2, PlusCircle, Link as LinkIcon, ChevronDown, Users, Database } from 'lucide-react';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ContractDialog } from "./components/contract-dialog";
import { useToast } from "@/hooks/use-toast";
import { highestRatedProviders } from "@/lib/providers";
import { BackButton } from "@/components/back-button";
import { useUser } from "@/firebase";
import { sendServiceRequestEmail } from "@/app/actions/send-request-email";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils";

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

function CommercePageContent() {
  const { user } = useUser();
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [quantities, setQuantities] = useState<{[key: string]: number}>({});
  const [isContractDialogOpen, setIsContractDialogOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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

  const handleAddToCart = (item: {id: string, name: string, provider: string, price: number, imageUrl: string, imageHint: string}, quantity: number = 1) => {
    if (quantity <= 0) return;

    const newItem = {
        ...item,
        quantity: quantity,
    };
    
    if (cartItems.find(cartItem => cartItem.id === newItem.id)) {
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
  
  const handleRequestSent = async () => {
    setIsContractDialogOpen(false);

    if (user?.email) {
        try {
            await sendServiceRequestEmail({
                userEmail: user.email,
                cartItems: getContractCartItems(),
                total,
            });
        } catch (error) {
            console.error("Failed to send confirmation email:", error);
            // Optionally, inform the user that the email failed to send, but the request was still processed.
        }
    }
    
    toast({
        title: "Request Sent",
        description: "Your contract request has been sent to the provider(s). A confirmation has been sent to your email.",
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

  if (!isClient) {
    return null; // Render nothing on the server
  }

  return (
    <>
    <BackButton />
    <div className="flex flex-col gap-8">
       <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-4 sm:p-8 rounded-xl shadow-lg border">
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
        <div className="relative h-48 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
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
                                {category.providers.map(provider => {
                                    if (category.categoryName === 'Dedicated Internet Access' && provider.bandwidthOptions) {
                                        return <BandwidthProviderCard key={provider.id} provider={provider} onAddToCart={handleAddToCart} />
                                    }
                                     if (['Managed Detection and Response (MDR)', 'Extended Detection and Response (XDR)'].includes(category.categoryName)) {
                                        return <TieredProviderCard key={provider.id} provider={provider} onAddToCart={handleAddToCart} />;
                                    }
                                    return <ProviderCard 
                                        key={provider.id} 
                                        provider={provider} 
                                        category={category}
                                        onAddToCart={handleAddToCart}
                                        quantity={quantities[provider.id] || 1}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                })}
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
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card className="sticky top-24">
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
              <Button className="w-full" size="lg" onClick={() => user ? setIsContractDialogOpen(true) : router.push('/login')} disabled={cartItems.length === 0}>
                {user ? 'Initiate Contract Documents' : 'Login to Continue'}
              </Button>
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
        <Card className="flex flex-col sm:flex-row items-center p-4 gap-4">
             <Image
                src={provider.imageUrl}
                alt={provider.name}
                width={50}
                height={50}
                className="rounded-md"
                data-ai-hint={provider.imageHint}
              />
            <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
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
                <Button size="icon" variant="ghost" onClick={() => onAddToCart({
                    id: provider.id,
                    name: category.categoryName,
                    provider: provider.name,
                    price: provider.price,
                    imageUrl: provider.imageUrl,
                    imageHint: provider.imageHint
                }, quantity)}>
                    <PlusCircle className="h-5 w-5 text-primary" />
                </Button>
            </div>
        </Card>
    );
}

function BandwidthProviderCard({ provider, onAddToCart }: { provider: any; onAddToCart: Function }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <Card className="flex flex-col p-4 gap-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Image
                        src={provider.imageUrl}
                        alt={provider.name}
                        width={50}
                        height={50}
                        className="rounded-md"
                        data-ai-hint={provider.imageHint}
                    />
                    <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                            <h4 className="font-semibold">{provider.name}</h4>
                            <Link href={provider.url} target="_blank" rel="noopener noreferrer">
                                <LinkIcon className="h-4 w-4 text-primary hover:underline"/>
                            </Link>
                        </div>
                        <p className="text-sm text-muted-foreground">Select a bandwidth option to add to cart</p>
                    </div>
                    <CollapsibleTrigger asChild>
                       <Button variant="ghost">
                            Show Options
                            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isOpen && "rotate-180")} />
                        </Button>
                    </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="space-y-2">
                    <Separator />
                    {provider.bandwidthOptions.map((option: any) => (
                        <div key={option.id} className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50">
                            <div>
                                <p className="font-medium">{option.speed}</p>
                                <p className="text-sm text-muted-foreground">${option.price}/month</p>
                            </div>
                            <Button size="sm" variant="ghost" onClick={() => onAddToCart({
                                id: option.id,
                                name: `${provider.name} - ${option.speed}`,
                                provider: provider.name,
                                price: option.price,
                                imageUrl: provider.imageUrl,
                                imageHint: provider.imageHint
                            }, 1)}>
                                <PlusCircle className="h-5 w-5 text-primary mr-2" />
                                Add
                            </Button>
                        </div>
                    ))}
                </CollapsibleContent>
            </Card>
        </Collapsible>
    );
}

function TieredProviderCard({ provider, onAddToCart }: { provider: any; onAddToCart: Function }) {
    const [openSection, setOpenSection] = useState<string | null>(null);

    return (
        <Card className="flex flex-col p-4 gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <Image
                    src={provider.imageUrl}
                    alt={provider.name}
                    width={50}
                    height={50}
                    className="rounded-md"
                    data-ai-hint={provider.imageHint}
                />
                <div className="flex-1 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                        <h4 className="font-semibold">{provider.name}</h4>
                        <Link href={provider.url} target="_blank" rel="noopener noreferrer">
                            <LinkIcon className="h-4 w-4 text-primary hover:underline"/>
                        </Link>
                    </div>
                    <p className="text-sm text-muted-foreground">Select a pricing model and tier</p>
                </div>
            </div>
            <Separator />
            <div className="space-y-2">
                 <Collapsible open={openSection === 'users'} onOpenChange={(isOpen) => setOpenSection(isOpen ? 'users' : null)}>
                    <CollapsibleTrigger className="w-full">
                        <div className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50 w-full">
                            <div className="flex items-center gap-2">
                                <Users className="h-5 w-5 text-primary" />
                                <span className="font-medium">Per User Pricing</span>
                            </div>
                            <ChevronDown className={cn("h-5 w-5 transition-transform", openSection === 'users' && "rotate-180")} />
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2 pl-4 pr-2">
                        {provider.userOptions.map((option: any) => (
                            <div key={option.id} className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50">
                                <div>
                                    <p className="font-medium">{option.count} {option.unit}</p>
                                    <p className="text-sm text-muted-foreground">${option.price}/month</p>
                                </div>
                                <Button size="sm" variant="ghost" onClick={() => onAddToCart({
                                    id: option.id,
                                    name: `${provider.name} - ${option.count} ${option.unit}`,
                                    provider: provider.name,
                                    price: option.price,
                                    imageUrl: provider.imageUrl,
                                    imageHint: provider.imageHint
                                }, 1)}>
                                    <PlusCircle className="h-5 w-5 text-primary mr-2" /> Add
                                </Button>
                            </div>
                        ))}
                    </CollapsibleContent>
                </Collapsible>

                <Collapsible open={openSection === 'data'} onOpenChange={(isOpen) => setOpenSection(isOpen ? 'data' : null)}>
                    <CollapsibleTrigger className="w-full">
                         <div className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50 w-full">
                            <div className="flex items-center gap-2">
                                <Database className="h-5 w-5 text-primary" />
                                <span className="font-medium">Per GB Pricing</span>
                            </div>
                            <ChevronDown className={cn("h-5 w-5 transition-transform", openSection === 'data' && "rotate-180")} />
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="space-y-2 pl-4 pr-2">
                        {provider.dataOptions.map((option: any) => (
                            <div key={option.id} className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50">
                                <div>
                                    <p className="font-medium">{option.size} Data</p>
                                    <p className="text-sm text-muted-foreground">${option.price}/month</p>
                                </div>
                                <Button size="sm" variant="ghost" onClick={() => onAddToCart({
                                    id: option.id,
                                    name: `${provider.name} - ${option.size} Data`,
                                    provider: provider.name,
                                    price: option.price,
                                    imageUrl: provider.imageUrl,
                                    imageHint: provider.imageHint
                                }, 1)}>
                                    <PlusCircle className="h-5 w-5 text-primary mr-2" /> Add
                                </Button>
                            </div>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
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
