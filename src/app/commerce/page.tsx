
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
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, PlusCircle, Link as LinkIcon, ChevronDown, Users, Database, Star, Contact } from 'lucide-react';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { highestRatedProviders } from "@/lib/providers";
import { BackButton } from "@/components/back-button";
import { useUser } from '@/firebase';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils";
import { useCart, type CartItem } from "@/context/cart-context";
import { categoryIconMap } from '@/lib/category-icons';
import { useStorageUrl } from "@/hooks/use-storage-url";
import { Skeleton } from "@/components/ui/skeleton";


function ProviderLogo({ path, name }: { path: string, name: string }) {
    const url = useStorageUrl(path);
    if (!url) return <Skeleton className="h-[50px] w-[50px] rounded-md" />;
    return <Image src={url} alt={name} width={50} height={50} className="rounded-md object-contain" />;
}

function CommercePageContent() {
  const { user } = useUser();
  const { cartItems, addToCart, total } = useCart();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleAddToCart = (item: CartItem) => {
    addToCart({ ...item, quantity: 1 });
  };
  
  const tax = total * 0.08;
  const finalTotal = total + tax;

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
                        const Icon = category.categoryIcon ? categoryIconMap[category.categoryIcon] : Users;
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
        </div>
        
        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg" onClick={() => user ? router.push('/commerce/summary') : router.push('/login')} disabled={cartItems.length === 0}>
                {user ? 'Proceed to Summary' : 'Login to Continue'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
    </>
  );
}

function ProviderCard({ provider, onAddToCart }: { provider: any; onAddToCart: (item: CartItem) => void }) {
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
            logoPath: provider.logoPath,
            logoHint: `logo ${provider.name}`,
            quantity: 1,
        });
    }
    
    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <Card className="flex flex-col p-4 gap-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <ProviderLogo path={provider.logoPath} name={provider.name} />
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

    