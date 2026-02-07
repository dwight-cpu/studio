'use client';

import React, { useState, useMemo, Suspense, useEffect } from "react";
import Image from "next/image";
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Search, Star } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart, type CartItem } from "@/context/cart-context";
import { highestRatedProviders } from "@/lib/providers";
import { useStorageUrl } from "@/hooks/use-storage-url";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDebounce } from 'use-debounce';
import { BackButton } from "@/components/back-button";
import { CartControls } from "@/components/cart-controls";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { Service, User } from "@/lib/types";
import { categoryDetails } from "@/lib/category-data";

// New Service Card with truncated description
function ServiceCard({ service }: { service: Service }) {
    const { providerName, name, price, priceModel, id, logoPath, rating, reviews, description } = service;

    const shortDescription = useMemo(() => {
        return description.split('. ')[0] + '.';
    }, [description]);
    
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
        logoPath: logoPath,
        logoHint: `logo ${providerName}`,
    };

    return (
        <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
            <CardHeader className="p-4">
                <Link href={`/services/${id}`} className="block">
                    <CardTitle className="text-base line-clamp-2 font-bold h-12">{name}</CardTitle>
                </Link>
                <div className="flex items-center gap-1 text-xs text-muted-foreground pt-1">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="font-bold text-foreground">{rating.toFixed(1)}</span>
                    <span>({reviews})</span>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-grow">
                 <p className="text-xs text-muted-foreground line-clamp-3 h-[45px]">{shortDescription}</p>
                 <div className="flex items-baseline gap-1 pt-2">
                    <p className="text-2xl font-bold">${price > 0 ? price.toLocaleString() : "Contact"}</p>
                    {price > 0 && <p className="text-sm text-muted-foreground">{renderUnit(priceModel)}</p>}
                    {price === 0 && <p className="text-sm text-muted-foreground">for quote</p>}
                 </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                 <CartControls item={cartItem} size="sm" />
            </CardFooter>
        </Card>
    );
}

// New ProviderLogo with text fallback
function ProviderLogo({ name, logoPath }: { name: string, logoPath: string }) {
    const logoUrl = useStorageUrl(logoPath);

    return (
        <div className="relative h-24 w-24 flex-shrink-0 flex items-center justify-center rounded-md border bg-white p-2">
            {logoUrl ? (
                 <Image
                    src={logoUrl}
                    alt={name}
                    width={96}
                    height={96}
                    className="object-contain"
                />
            ) : (
                <div className="text-center font-bold text-primary p-2 truncate">{name}</div>
            )}
        </div>
    );
}

// New component for a provider's service carousel
function ProviderCarousel({ providerGroup }: { providerGroup: { providerName: string, logoPath: string, services: Service[] } }) {
    return (
        <div className="space-y-4">
             <div className="flex items-center gap-4">
                <ProviderLogo name={providerGroup.providerName} logoPath={providerGroup.logoPath} />
                <div>
                    <h3 className="text-2xl font-bold">{providerGroup.providerName}</h3>
                    <p className="text-primary text-sm font-semibold">{providerGroup.services.length} services available</p>
                </div>
             </div>
            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-4">
                    {providerGroup.services.map((service, index) => (
                        <CarouselItem key={index} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 pl-4">
                             <ServiceCard service={service as Service} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="ml-14" />
                <CarouselNext className="mr-14"/>
            </Carousel>
        </div>
    );
}


function CommercePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const allServiceTiers: Service[] = useMemo(() => {
    const services: any[] = [];
    highestRatedProviders.forEach(category => {
        category.providers.forEach(provider => {
            const common = {
                providerName: provider.name,
                providerUrl: provider.url,
                logoPath: provider.logoPath,
                categoryName: category.categoryName,
            };

            const processTiers = (tiers: any[], model: string, baseId: string) => {
                tiers.forEach(tier => {
                    if (tier.price !== undefined) {
                        services.push({
                            ...common,
                            id: tier.id || `${baseId}-${tier.name.toLowerCase().replace(/ /g, '-')}`,
                            name: tier.name,
                            description: tier.description,
                            price: tier.price,
                            priceModel: model,
                            // Use existing service properties or generate them
                            rating: tier.rating || 4.5,
                            reviews: tier.reviews || 100,
                            features: tier.features || [],
                            benefits: tier.benefits || '',
                            imageUrl: tier.imageUrl || 'https://picsum.photos/seed/default/600/400',
                            imageHint: tier.imageHint || 'service',
                            keywords: categoryDetails[category.categoryName]?.keywords || [],
                            category: category.categoryName,
                            seller: {
                                id: `user-${provider.id}`,
                                name: provider.name,
                                avatarPath: provider.logoPath,
                                isSeller: true,
                                url: provider.url,
                            }
                        });
                    }
                });
            };

            if (provider.pricing.model === 'tiered' && provider.pricing.sections) {
                provider.pricing.sections.forEach(section => processTiers(section.tiers, section.unit, provider.id));
            } else if (provider.pricing.tiers && provider.pricing.model !== 'quote-based') {
                processTiers(provider.pricing.tiers, provider.pricing.model, provider.id);
            }
        });
    });
    return services as Service[];
  }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category') || 'all';
    if (categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [searchParams, selectedCategory]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (category === 'all') {
      current.delete('category');
    } else {
      current.set('category', category);
    }
    const search = current.toString();
    router.push(`/commerce${search ? `?${search}` : ''}`);
  };


  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(allServiceTiers.map(s => s.category)))].sort(), [allServiceTiers]);

  const filteredServices = useMemo(() => {
    return allServiceTiers.filter(service => {
        const term = debouncedSearchTerm.toLowerCase();
        const searchMatch = !term || service.name.toLowerCase().includes(term) || service.providerName.toLowerCase().includes(term);
        const categoryMatch = selectedCategory === 'all' || service.category === selectedCategory;
        return searchMatch && categoryMatch;
    });
  }, [allServiceTiers, debouncedSearchTerm, selectedCategory]);
  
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
    }, {} as Record<string, { providerName: string, logoPath: string, services: Service[] }>);
  }, [filteredServices]);

  const providers = useMemo(() => Object.values(servicesByProvider).sort((a,b) => a.providerName.localeCompare(b.providerName)), [servicesByProvider]);

  return (
    <>
      <BackButton />
      <div className="flex flex-col gap-8">
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <ShoppingCart className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Marketplace</h1>
                    <p className="text-muted-foreground mt-1">
                        Browse, filter, and add services to your cart.
                    </p>
                </div>
            </div>
        </div>
        <Card className="sticky top-[65px] md:top-[80px] z-20 shadow-md bg-background/80 backdrop-blur-sm p-4">
          <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Search services..." className="pl-10 h-11" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                  <SelectTrigger className="w-full sm:w-[240px] h-11"><SelectValue placeholder="All Categories" /></SelectTrigger>
                  <SelectContent>{uniqueCategories.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'All Categories' : c}</SelectItem>)}</SelectContent>
              </Select>
          </div>
        </Card>
            
        {providers.length > 0 ? (
             <div className="space-y-12">
                {providers.map(providerGroup => (
                    <ProviderCarousel key={providerGroup.providerName} providerGroup={providerGroup} />
                ))}
             </div>
        ) : (
            <Card className="text-center p-8 min-h-[200px] flex flex-col justify-center items-center">
                <CardTitle>No Services Found</CardTitle>
                <CardDescription className="mt-2">Try adjusting your search or filter criteria.</CardDescription>
            </Card>
        )}
      </div>
    </>
  );
}

export default function ECommercePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CommercePageContent />
        </Suspense>
    )
}
