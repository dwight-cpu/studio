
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
import { ShoppingCart, Trash2, PlusCircle, Link as LinkIcon, ChevronDown, Users, Database, Star, Contact, Globe, Router, Smartphone, TabletSmartphone, Phone, Headset, Shield, Server, Wrench, BarChart, Settings, Signal, Flame, Users2, Building, ShieldAlert, Lock, Cloud, ShieldCheck } from 'lucide-react';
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

const iconMap: { [key: string]: React.ElementType } = {
    Globe,
    Router,
    Smartphone,
    TabletSmartphone,
    Phone,
    Headset,
    Shield,
    Server,
    Wrench,
    BarChart,
    Settings,
    Signal,
    Flame,
    Users2,
    Building,
    Database,
    ShieldAlert,
    Lock,
    Cloud,
    Users,
    ShieldCheck,
};

function CommercePageContent() {
  const { user } = useUser();
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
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
                    {highestRatedProviders.map(category => {
                        const Icon = category.categoryIcon ? iconMap[category.categoryIcon] : Users;
                        return (
                            <AccordionItem value={category.categoryName} key={category.categoryName}>
                                <AccordionTrigger className="text-lg font-medium">
                                    <div className="flex items-center gap-3">
                                        <Icon className="h-5 w-5 text-primary" />
                                        <span>{category.categoryName}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-4 pt-2">
                                    {category.providers.map(provider => (
                                       <ProviderCard 
                                            key={provider.id} 
                                            provider={provider} 
                                            onAddToCart={handleAddToCart}
                                        />
                                    ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        )
                    })}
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

function ProviderCard({ provider, onAddToCart }: { provider: any; onAddToCart: Function }) {
    const [isOpen, setIsOpen] = useState(false);
    const { pricing } = provider;

    const renderPrice = (price: number) => {
        if (price === 0) return "Included";
        return `$${price.toFixed(2)}`;
    }

    const renderUnit = (model: string) => {
        switch (model) {
            case 'per-user': return '/user/mo';
            case 'per-device': return '/device/mo';
            case 'bandwidth': return '/mo';
            default: return '/mo';
        }
    }

    const handleTierAddToCart = (tier: any) => {
        onAddToCart({
            id: tier.id,
            name: `${provider.name} - ${tier.name}`,
            provider: provider.name,
            price: tier.price,
            imageUrl: `https://logo.clearbit.com/${new URL(provider.url).hostname}`,
            imageHint: provider.imageHint,
        }, 1);
    }
    
    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <Card className="flex flex-col p-4 gap-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Image src={`https://logo.clearbit.com/${new URL(provider.url).hostname}`} alt={provider.name} width={50} height={50} className="rounded-md" data-ai-hint={provider.imageHint} />
                    <div className="flex-1 text-center sm:text-left">
                        <div className="flex items-center justify-center sm:justify-start gap-2">
                            <h4 className="font-semibold">{provider.name}</h4>
                            <Link href={provider.url} target="_blank" rel="noopener noreferrer">
                                <LinkIcon className="h-4 w-4 text-primary hover:underline"/>
                            </Link>
                        </div>
                        <p className="text-sm text-muted-foreground">Select an option to add to cart</p>
                    </div>
                    {pricing && <CollapsibleTrigger asChild>
                       <Button variant="ghost">
                            Show Options
                            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", isOpen && "rotate-180")} />
                        </Button>
                    </CollapsibleTrigger>}
                </div>
                {pricing && (
                    <CollapsibleContent className="space-y-2">
                        <Separator />
                        {pricing.model === 'tiered' && pricing.sections.map((section: any, index: number) => (
                             <Collapsible key={index} className="space-y-2 pt-2">
                                 <CollapsibleTrigger className="w-full">
                                    <div className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50 w-full">
                                        <div className="flex items-center gap-2">
                                            {section.unit === 'user' ? <Users className="h-5 w-5 text-primary" /> : <Database className="h-5 w-5 text-primary" />}
                                            <span className="font-medium">{section.title}</span>
                                        </div>
                                        <ChevronDown className="h-5 w-5 transition-transform" />
                                    </div>
                                </CollapsibleTrigger>
                                <CollapsibleContent className="space-y-2 pl-4 pr-2">
                                    {section.tiers.map((tier: any) => (
                                        <div key={tier.id} className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50">
                                            <div>
                                                <p className="font-medium">{tier.name}</p>
                                                <p className="text-sm text-muted-foreground">{renderPrice(tier.price)}/month</p>
                                            </div>
                                            <Button size="sm" variant="ghost" onClick={() => handleTierAddToCart(tier)}>
                                                <PlusCircle className="h-5 w-5 text-primary mr-2" /> Add
                                            </Button>
                                        </div>
                                    ))}
                                </CollapsibleContent>
                            </Collapsible>
                        ))}

                        {['per-user', 'per-device', 'bandwidth', 'feature', 'project'].includes(pricing.model) && pricing.tiers.map((tier: any) => (
                            <div key={tier.id} className="flex justify-between items-center p-2 rounded-md hover:bg-muted/50">
                                <div>
                                    <p className="font-medium">{tier.name}</p>
                                    <p className="text-sm text-muted-foreground">{renderPrice(tier.price)}{tier.price > 0 ? renderUnit(pricing.model) : ''}</p>
                                </div>
                                <Button size="sm" variant="ghost" onClick={() => handleTierAddToCart(tier)}>
                                    <PlusCircle className="h-5 w-5 text-primary mr-2" /> Add
                                </Button>
                            </div>
                        ))}
                        
                         {pricing.model === 'quote-based' && pricing.tiers.map((tier: any) => (
                            <div key={tier.id} className="flex justify-between items-center p-2">
                                <div>
                                    <p className="font-medium">{tier.name}</p>
                                    <p className="text-sm text-muted-foreground">{tier.description}</p>
                                </div>
                                <Button asChild size="sm" variant="outline">
                                    <Link href="/contact">
                                        <Contact className="h-4 w-4 mr-2" />
                                        Contact Sales
                                    </Link>
                                </Button>
                            </div>
                        ))}

                    </CollapsibleContent>
                )}
            </Card>
        </Collapsible>
    );
}

export default function CommerceSpacePage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <CommercePageContent />
        </React.Suspense>
    )
}
