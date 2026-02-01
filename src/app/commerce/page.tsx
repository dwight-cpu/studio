
'use client';

import React, { useState, useMemo } from "react";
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
import { ShoppingCart, Search, ChevronDown } from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useCart, type CartItem } from "@/context/cart-context";
import { highestRatedProviders } from "@/lib/providers";
import { useStorageUrl } from "@/hooks/use-storage-url";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDebounce } from 'use-debounce';
import { BackButton } from "@/components/back-button";
import { CartControls } from "@/components/cart-controls";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

function ServiceCard({ service }: { service: any }) {
    const { providerLogo, providerName, name, categoryName, price, priceModel, id } = service;
    const logoUrl = useStorageUrl(providerLogo);

    const renderUnit = (model: string) => {
        switch (model) {
            case 'per-user': return '/user/mo';
            case 'per-device': return '/device/mo';
            case 'bandwidth': return '/mo';
            case 'user': return '/user/mo';
            case 'GB': return '/GB/day';
            case 'project': return ' flat rate';
            case 'feature': return ' /mo';
            default: return '/mo';
        }
    };
    
    const cartItem: CartItem = {
        id: id,
        name: name,
        provider: providerName,
        price: price,
        quantity: 1,
        logoPath: providerLogo,
        logoHint: `logo ${providerName}`,
    };

    return (
        <Card className="flex flex-col h-full">
            <CardHeader>
                <div className="flex items-start gap-4">
                    {logoUrl ? 
                        <Image src={logoUrl} alt={providerName} width={40} height={40} className="rounded-md object-contain border p-1" />
                        : <Skeleton className="h-10 w-10 rounded-md" />
                    }
                    <div className="flex-1">
                        <CardTitle className="text-base line-clamp-2">{name}</CardTitle>
                        <CardDescription className="text-xs">{providerName}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                 <p className="text-xs text-primary font-semibold">{categoryName}</p>
                 <div className="flex items-baseline gap-1">
                    <p className="text-2xl font-bold">${price > 0 ? price.toLocaleString() : "Contact"}</p>
                    {price > 0 && <p className="text-sm text-muted-foreground">{price > 0 ? renderUnit(priceModel) : ''}</p>}
                    {price === 0 && <p className="text-sm text-muted-foreground">for quote</p>}
                 </div>
            </CardContent>
            <CardFooter>
                 <CartControls item={cartItem} size="sm" />
            </CardFooter>
        </Card>
    );
}

function ProviderLogo({ name, logoPath }: { name: string, logoPath: string }) {
    const logoUrl = useStorageUrl(logoPath);

    return (
        <div className="relative h-24 w-24 mr-6 flex-shrink-0">
            {logoUrl ? (
                 <Image
                    src={logoUrl}
                    alt={name}
                    width={96}
                    height={96}
                    className="rounded-md border-2 border-border object-contain bg-white p-2"
                />
            ) : (
                <Skeleton className="h-24 w-24 rounded-md" />
            )}
        </div>
    );
}

function ProviderGroupCard({ providerGroup }: { providerGroup: { providerName: string, logoPath: string, services: any[] } }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
            <Card className="overflow-hidden">
                 <CollapsibleTrigger asChild>
                    <div className="flex items-center p-4 cursor-pointer hover:bg-accent h-full">
                        <ProviderLogo name={providerGroup.providerName} logoPath={providerGroup.logoPath} />
                        <div className="flex-1">
                            <h3 className="text-xl font-bold">{providerGroup.providerName}</h3>
                            <CardDescription className="mt-1">
                                A leading provider in the IT space, offering a robust suite of solutions.
                            </CardDescription>
                            <p className="text-primary text-sm font-semibold mt-2">{providerGroup.services.length} services available</p>
                        </div>
                        <Button variant="link" size="sm" className="text-destructive">
                            <span className="mr-2">{isOpen ? "Hide" : "Show"} Services</span>
                            <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                        </Button>
                    </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <div className="bg-accent/50 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {providerGroup.services.map(service => (
                             <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </CollapsibleContent>
            </Card>
        </Collapsible>
    )
}

function CommercePageContent() {
  const { user } = useUser();
  const { cartItems, total } = useCart();
  const router = useRouter();
  
  const allServiceTiers = useMemo(() => {
    const services: any[] = [];
    highestRatedProviders.forEach(category => {
        category.providers.forEach(provider => {
            const common = {
                providerName: provider.name,
                providerUrl: provider.url,
                logoPath: provider.logoPath,
                categoryName: category.categoryName,
            };

            const processTiers = (tiers: any[], model: string) => {
                tiers.forEach(tier => {
                    if (tier.price !== undefined) {
                        services.push({
                            ...common,
                            id: tier.id,
                            name: `${provider.name} - ${tier.name}`,
                            description: tier.description,
                            price: tier.price,
                            priceModel: model,
                        });
                    }
                });
            };
            if (provider.pricing.model === 'tiered' && provider.pricing.sections) {
                provider.pricing.sections.forEach(section => processTiers(section.tiers, section.unit));
            } else if (provider.pricing.tiers && provider.pricing.model !== 'quote-based') {
                processTiers(provider.pricing.tiers, provider.pricing.model);
            }
        });
    });
    return services.sort((a,b) => a.name.localeCompare(b.name));
  }, []);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProvider, setSelectedProvider] = useState('all');

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(allServiceTiers.map(s => s.categoryName)))].sort(), [allServiceTiers]);
  const uniqueProviders = useMemo(() => ['all', ...Array.from(new Set(allServiceTiers.map(s => s.providerName)))].sort(), [allServiceTiers]);

  const filteredServices = useMemo(() => {
    return allServiceTiers.filter(service => {
        const term = debouncedSearchTerm.toLowerCase();
        const searchMatch = !term || service.name.toLowerCase().includes(term) || service.providerName.toLowerCase().includes(term);
        const categoryMatch = selectedCategory === 'all' || service.categoryName === selectedCategory;
        const providerMatch = selectedProvider === 'all' || service.providerName === selectedProvider;
        return searchMatch && categoryMatch && providerMatch;
    });
  }, [allServiceTiers, debouncedSearchTerm, selectedCategory, selectedProvider]);
  
  const servicesByProvider = useMemo(() => {
    return filteredServices.reduce((acc, service) => {
      const providerName = service.providerName;
      if (!acc[providerName]) {
        acc[providerName] = {
          providerName: service.providerName,
          logoPath: service.logoPath,
          services: [],
        };
      }
      acc[providerName].services.push(service);
      return acc;
    }, {} as Record<string, { providerName: string, logoPath: string, services: any[] }>);
  }, [filteredServices]);

  const providers = useMemo(() => Object.values(servicesByProvider), [servicesByProvider]);
  
  const tax = total * 0.08;
  const finalTotal = total + tax;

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
                          Browse, filter, and add services to your cart.
                      </p>
                  </div>
              </div>
          </div>
          <div className="relative h-48 md:h-full w-full rounded-lg overflow-hidden min-h-[200px]">
              <Image 
                  src="https://picsum.photos/seed/commerce-hub/800/600" 
                  alt="Commerce" 
                  fill 
                  className="object-cover" 
                  data-ai-hint="business commerce"
              />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Service Catalog</CardTitle>
                <CardDescription>Found {filteredServices.length} matching services across {providers.length} providers.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-grow">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input placeholder="Search services..." className="pl-10 h-11" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full sm:w-[200px] h-11"><SelectValue placeholder="All Categories" /></SelectTrigger>
                      <SelectContent>{uniqueCategories.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'All Categories' : c}</SelectItem>)}</SelectContent>
                  </Select>
                  <Select value={selectedProvider} onValueChange={setSelectedProvider}>
                      <SelectTrigger className="w-full sm:w-[200px] h-11"><SelectValue placeholder="All Providers" /></SelectTrigger>
                      <SelectContent>{uniqueProviders.map(p => <SelectItem key={p} value={p}>{p === 'all' ? 'All Providers' : p}</SelectItem>)}</SelectContent>
                  </Select>
              </CardContent>
            </Card>
            
            {providers.length > 0 ? (
                 <div className="space-y-6">
                    {providers.map(providerGroup => (
                        <ProviderGroupCard key={providerGroup.providerName} providerGroup={providerGroup} />
                    ))}
                 </div>
            ) : (
                <Card className="text-center p-8 min-h-[200px] flex flex-col justify-center items-center">
                    <CardTitle>No Services Found</CardTitle>
                    <CardDescription className="mt-2">Try adjusting your search or filter criteria.</CardDescription>
                </Card>
            )}

          </div>
          
          <div className="lg:sticky top-24 h-fit">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 {cartItems.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">Your cart is empty.</p>
                 ) : (
                    <>
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Taxes (8%)</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${finalTotal.toFixed(2)}</span>
                    </div>
                    </>
                 )}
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

export default function CommerceSpacePage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <CommercePageContent />
        </React.Suspense>
    )
}
