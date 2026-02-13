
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
import { ShoppingCart, Search, Star, ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart, type CartItem } from "@/context/cart-context";
import { allGeneratedServices } from "@/lib/providers";
import { useStorageUrl } from "@/hooks/use-storage-url";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDebounce } from 'use-debounce';
import { BackButton } from "@/components/back-button";
import { CartControls } from "@/components/cart-controls";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { Service } from "@/lib/types";
import { categoryDetails } from "@/lib/category-data";
import { Skeleton } from "@/components/ui/skeleton";
import { ComparisonToolbar } from "@/components/comparison-toolbar";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { motion } from 'framer-motion';

function ServiceCard({ service, onSelect, isSelected, selectionDisabled }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; }) {
    const { seller, title, price, priceModel, id, logoPath, rating, reviews, description } = service;

    const shortDescription = useMemo(() => {
        const words = description.split(/\s+/);
        if (words.length > 20) {
            return words.slice(0, 20).join(' ') + '...';
        }
        return description;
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
        name: title,
        provider: seller.name,
        price: price,
        quantity: 1,
        logoPath: logoPath,
        logoHint: `logo ${seller.name}`,
    };

    return (
        <motion.div whileHover={{ scale: 1.03, y: -5 }} className="h-full">
            <Card className="flex flex-col h-full overflow-hidden transition-shadow duration-300 hover:shadow-xl">
                <CardHeader className="p-4">
                    <div className="flex items-start justify-between gap-2">
                        <Link href={`/services/${id}`} className="block flex-grow min-w-0">
                            <CardTitle className="text-base line-clamp-2 font-bold">{title}</CardTitle>
                        </Link>
                        <Button asChild size="sm" variant="ghost" className="h-7 w-auto px-2 text-xs shrink-0">
                            <Link href={`/services/${id}`}>
                                View <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                        </Button>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground pt-1">
                        <Star className="w-4 h-4 text-primary fill-primary" />
                        <span className="font-bold text-foreground">{rating.toFixed(1)}</span>
                        <span>({reviews})</span>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0 flex-grow">
                    <p className="text-xs text-muted-foreground line-clamp-3">{shortDescription}</p>
                    <div className="flex items-baseline gap-1 pt-2">
                        {price > 0 && (
                            <>
                                <p className="text-2xl font-bold">${price.toLocaleString()}</p>
                                <p className="text-sm text-muted-foreground">{renderUnit(priceModel)}</p>
                            </>
                        )}
                    </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                    <div className="w-full flex flex-col gap-3">
                         <div className="flex flex-col gap-2">
                            <CartControls item={cartItem} size="sm" />
                             <Button asChild size="sm" variant="secondary" className="w-full">
                                <Link href={`/dashboard/messages?recipient=${seller.id}`}>
                                    <MessageSquare className="mr-2 h-4 w-4" />
                                    Chat with Seller
                                </Link>
                            </Button>
                        </div>
                        {price <= 0 && (
                            <Button asChild size="sm" className="w-full">
                                <Link href="/contact">Contact Sales</Link>
                            </Button>
                        )}
                        <Separator />
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id={`compare-${id}`}
                                onCheckedChange={onSelect}
                                checked={isSelected}
                                disabled={selectionDisabled && !isSelected}
                            />
                            <label
                                htmlFor={`compare-${id}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                Compare
                            </label>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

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

function ProviderCarousel({ providerGroup, onSelectService, selectedServices }: { 
    providerGroup: { providerName: string, logoPath: string, services: Service[] };
    onSelectService: (service: Service) => void;
    selectedServices: Service[];
}) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);
    
    return (
        <div className="space-y-4">
             <div className="flex items-center gap-4">
                <ProviderLogo name={providerGroup.providerName} logoPath={providerGroup.logoPath} />
                <div>
                    <h3 className="text-2xl font-bold">{providerGroup.providerName}</h3>
                    <p className="text-primary text-sm font-semibold">{providerGroup.services.length} services available</p>
                </div>
             </div>
             {isClient ? (
                <Carousel
                    opts={{
                        align: "start",
                    }}
                    className="w-full"
                >
                    <CarouselContent className="-ml-4">
                        {providerGroup.services.map((service, index) => {
                            const isSelected = selectedServices.some(s => s.id === service.id);
                            const selectionDisabled = selectedServices.length >= 4;
                            return (
                                <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 2xl:basis-1/5 pl-4 py-2">
                                    <ServiceCard 
                                        service={service as Service} 
                                        onSelect={() => onSelectService(service)}
                                        isSelected={isSelected}
                                        selectionDisabled={selectionDisabled}
                                    />
                                </CarouselItem>
                            )
                        })}
                    </CarouselContent>
                    <CarouselPrevious className="-left-2" />
                    <CarouselNext className="-right-2"/>
                </Carousel>
             ) : (
                <div className="h-[340px] w-full animate-pulse rounded-md bg-muted" />
             )}
        </div>
    );
}


function CommercePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const allServiceTiers: Service[] = allGeneratedServices;

  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const selectedCategory = searchParams.get('category') || '';
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const handleCategoryChange = (category: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (category === 'all' || category === '') {
      current.delete('category');
    } else {
      current.set('category', category);
    }
    const search = current.toString();
    router.push(`/commerce${search ? `?${search}` : ''}`);
  };

  const handleSelectService = (service: Service) => {
    const isSelected = selectedServices.some(s => s.id === service.id);

    if (isSelected) {
        setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
        if (selectedServices.length > 0 && selectedServices[0].category !== service.category) {
            toast({
                variant: 'destructive',
                title: 'Selection Error',
                description: 'You can only compare services from the same category.'
            });
            return;
        }
        if (selectedServices.length >= 4) {
            toast({
                variant: 'destructive',
                title: 'Selection Limit Reached',
                description: 'You can compare a maximum of 4 services.'
            });
            return;
        }
        setSelectedServices([...selectedServices, service]);
    }
  };

  const handleCompare = () => {
    const ids = selectedServices.map(s => s.id).join(',');
    router.push(`/compare?ids=${ids}`);
  };

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(allServiceTiers.map(s => s.category)))].sort(), [allServiceTiers]);

    const filteredServices = useMemo(() => {
        const lowercasedQuery = debouncedSearchTerm.toLowerCase();
        
        const servicesWithScores = allServiceTiers
            .map(service => {
                let score = 0;
                const title = service.title.toLowerCase();
                const category = service.category.toLowerCase();
                const description = service.description.toLowerCase();
                const keywords = service.keywords.join(' ').toLowerCase();

                if (title.includes(lowercasedQuery)) score += 10;
                if (category.includes(lowercasedQuery)) score += 5;
                if (keywords.includes(lowercasedQuery)) score += 2;
                if (description.includes(lowercasedQuery)) score += 1;

                return { service, score };
            })
            .filter(item => item.score > 0 || !lowercasedQuery);

        servicesWithScores.sort((a, b) => b.score - a.score);

        return servicesWithScores
            .map(item => item.service)
            .filter(service => {
                const categoryMatch = !selectedCategory || selectedCategory === 'all' || service.category === selectedCategory;
                return categoryMatch;
            });
    }, [allServiceTiers, debouncedSearchTerm, selectedCategory]);
  
  const servicesByProvider = useMemo(() => {
    return filteredServices.reduce((acc, service) => {
      const providerName = service.seller.name;
      if (!acc[providerName]) {
        acc[providerName] = {
          providerName: service.seller.name,
          logoPath: service.logoPath,
          services: [],
        };
      }
      acc[providerName].services.push(service);
      return acc;
    }, {} as Record<string, { providerName: string, logoPath: string, services: Service[] }>);
  }, [filteredServices]);

  const { multiServiceProviders, singleServiceProviders } = useMemo(() => {
      const allProviders = Object.values(servicesByProvider).sort((a, b) => a.providerName.localeCompare(b.providerName));
      return {
          multiServiceProviders: allProviders.filter(p => p.services.length > 1),
          singleServiceProviders: allProviders.filter(p => p.services.length === 1),
      };
  }, [servicesByProvider]);

  const singleServices = useMemo(() => {
      return singleServiceProviders.flatMap(p => p.services);
  }, [singleServiceProviders]);

  const selectionDisabled = selectedServices.length >= 4;
  const showConfiguratorPrompt = selectedCategory === 'Firewall';

  return (
    <>
      <BackButton />
      <div className="flex flex-col gap-8 pb-24">
        <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
                <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                        <ShoppingCart className="h-8 w-8 text-primary" />
                        <h1 className="text-3xl font-bold tracking-tight">Marketplace</h1>
                    </div>
                    <p className="text-muted-foreground mt-1">
                        Browse, filter, and add services to your cart.
                    </p>
                </div>
                <div className="relative h-48 md:h-full w-full min-h-[150px]">
                    <Image 
                        src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" 
                        alt="Marketplace" 
                        fill 
                        className="object-cover"
                        data-ai-hint="IT services"
                    />
                </div>
            </div>
        </Card>

        <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <CardTitle>Need Help Choosing?</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Use our guided wizards to configure the perfect solution for your specific needs.
                </p>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-2">
                <Button asChild>
                    <Link href="/configure/firewall">
                        Configure Firewall <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                <Button asChild variant="secondary">
                    <Link href="/configure/data-center">
                        Configure Data Center <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                <Button asChild variant="secondary">
                    <Link href="/configure/internet-access">
                        Configure Internet Access <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                 <Button asChild variant="secondary">
                    <Link href="/configure/voip-solutions">
                        Configure VoIP <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                 <Button asChild variant="secondary">
                    <Link href="/configure/cpe">
                        Configure CPE <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                <Button asChild variant="secondary">
                    <Link href="/configure/contact-center">
                        Configure Contact Center <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                 <Button asChild variant="secondary">
                    <Link href="/configure/managed-detection-and-response">
                        Configure MDR <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                  <Button asChild variant="secondary">
                    <Link href="/configure/extended-detection-and-response-xdr">
                        Configure XDR <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
                 <Button asChild variant="secondary">
                    <Link href="/configure/cloud-hosting-services-iaas-paas">
                        Configure Cloud <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>

        <Card className="sticky top-[65px] md:top-[80px] z-20 shadow-md bg-background/80 backdrop-blur-sm p-4">
          <div className="flex flex-col sm:flex-row gap-4">
              <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                  <SelectTrigger className="w-full sm:w-[240px] h-11"><SelectValue placeholder="Search Categories" /></SelectTrigger>
                  <SelectContent>{uniqueCategories.map(c => <SelectItem key={c} value={c}>{c === 'all' ? 'All Categories' : c}</SelectItem>)}</SelectContent>
              </Select>
              <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Search by keyword or service..." className="pl-10 h-11" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
          </div>
        </Card>
        
        {showConfiguratorPrompt && (
             <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <Sparkles className="h-6 w-6 text-primary" />
                            <CardTitle>Need Help Choosing a Firewall?</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            Use our step-by-step wizard to find the perfect firewall for your needs.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Button asChild>
                            <Link href="/configure/firewall">
                                Launch Firewall Wizard <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            </motion.div>
        )}

        {(multiServiceProviders.length > 0 || singleServices.length > 0) ? (
             <div className="space-y-12">
                {multiServiceProviders.map(providerGroup => (
                    <ProviderCarousel 
                        key={providerGroup.providerName} 
                        providerGroup={providerGroup}
                        onSelectService={handleSelectService}
                        selectedServices={selectedServices}
                    />
                ))}

                {singleServices.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold">More Services</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
                        {singleServices.map(service => {
                           const isSelected = selectedServices.some(s => s.id === service.id);
                           return (
                            <ServiceCard 
                                key={service.id} 
                                service={service as Service}
                                onSelect={() => handleSelectService(service)}
                                isSelected={isSelected}
                                selectionDisabled={selectionDisabled}
                            />
                           )
                        })}
                    </div>
                  </div>
                )}
             </div>
        ) : (
            <Card className="text-center p-8 min-h-[200px] flex flex-col justify-center items-center">
                <CardTitle>No Services Found</CardTitle>
                <CardDescription className="mt-2">Try adjusting your search or filter criteria.</CardDescription>
            </Card>
        )}
      </div>
      <ComparisonToolbar 
        selectedServices={selectedServices}
        onCompare={handleCompare}
        onClear={() => setSelectedServices([])}
      />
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
