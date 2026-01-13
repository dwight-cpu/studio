
'use client';

import Image from "next/image";
import Link from "next/link";
import { allGeneratedServices } from "@/lib/providers";
import type { Service, User } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Search, ArrowRight, ChevronDown, PlusCircle, MinusCircle, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React, { useState, useMemo, useEffect } from 'react';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useDebounce } from "use-debounce";
import { useCart, type CartItem } from "@/context/cart-context";
import { CartControls } from "@/components/cart-controls";


const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('');
}

function ServiceCard({ 
    service, 
    onSelect, 
    isSelected,
    selectionDisabled,
}: { 
    service: Service,
    onSelect: (service: Service) => void,
    isSelected: boolean,
    selectionDisabled: boolean
}) {
  const { addToCart } = useCart();
  const serviceAsCartItem: CartItem = {
      id: service.id,
      name: service.title,
      provider: service.seller.name,
      price: service.price,
      quantity: 1,
      imageUrl: service.imageUrl,
      imageHint: service.imageHint,
  };

  return (
    <Card className={cn(
        "flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg w-full bg-background",
        isSelected && "ring-2 ring-primary",
        selectionDisabled && !isSelected && "opacity-50"
    )}>
        <div className="flex flex-col p-4 w-full h-full">
            <p className="text-sm text-primary font-semibold">{service.category}</p>
            <CardTitle className="mt-1 text-lg font-bold line-clamp-2">{service.title}</CardTitle>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-grow">{service.description}</p>
            
            <div className="mt-auto pt-4 space-y-3">
                <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                    <span className="font-bold">{service.rating.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({service.reviews})</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                    <CartControls item={serviceAsCartItem} size="sm" />
                    <div className="flex items-center gap-2">
                        <div className="flex items-center space-x-2">
                            <Checkbox 
                                id={`compare-${service.id}`} 
                                onCheckedChange={() => onSelect(service)}
                                checked={isSelected}
                                disabled={selectionDisabled && !isSelected}
                            />
                            <label
                                htmlFor={`compare-${service.id}`}
                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                                Compare
                            </label>
                        </div>
                        <Link href={`/services/${service.id}`} passHref>
                            <Button variant="secondary" size="sm">
                                View <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </Card>
  );
}


function ProviderServiceCard({ provider, services, selectedServices, onSelect, selectionDisabled }: { 
    provider: User, 
    services: Service[],
    selectedServices: Service[],
    onSelect: (service: Service) => void,
    selectionDisabled: boolean,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const representativeService = services[0];

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
            <Card className="overflow-hidden">
                 <div className="grid md:grid-cols-3">
                    <div className="md:col-span-1 relative h-40 md:h-full w-full min-h-[150px] flex items-center justify-center bg-card">
                         {representativeService && (
                            <Image
                                src={representativeService.imageUrl}
                                alt={representativeService.title}
                                width={100}
                                height={40}
                                className="object-contain"
                                data-ai-hint={representativeService.imageHint}
                            />
                         )}
                    </div>
                    <div className="md:col-span-2">
                        <CollapsibleTrigger asChild>
                            <div className="flex items-center p-4 cursor-pointer hover:bg-muted/50 h-full">
                                <Avatar className="h-12 w-12 mr-4 border">
                                    <AvatarImage src={provider.avatarUrl} alt={provider.name} />
                                    <AvatarFallback>{getInitials(provider.name)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold">{provider.name}</h3>
                                    <p className="text-muted-foreground text-sm">{services.length} services available</p>
                                </div>
                                <Button variant="ghost" size="sm">
                                    <span className="mr-2">{isOpen ? "Hide" : "Show"} Services</span>
                                    <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                                </Button>
                            </div>
                        </CollapsibleTrigger>
                    </div>
                </div>
                <CollapsibleContent>
                    <div className="bg-muted/30 p-4 space-y-4">
                        {services.map(service => (
                             <ServiceCard 
                                key={service.id} 
                                service={service} 
                                onSelect={onSelect}
                                isSelected={selectedServices.some(s => s.id === service.id)}
                                selectionDisabled={selectionDisabled}
                            />
                        ))}
                    </div>
                </CollapsibleContent>
            </Card>
        </Collapsible>
    )
}

function ComparisonToolbar({ selectedServices, onCompare, onClear }: {
    selectedServices: Service[],
    onCompare: () => void,
    onClear: () => void
}) {
    const serviceCount = selectedServices.length;

    return (
        <AnimatePresence>
        {serviceCount > 0 && (
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90vw] max-w-2xl z-50"
            >
                <Card className="p-4 flex justify-between items-center shadow-lg border-primary">
                    <div className="flex items-center gap-4">
                        <div className="font-bold text-lg">{serviceCount} {serviceCount > 1 ? 'services' : 'service'} selected</div>
                        <div className="flex items-center -space-x-2">
                            {selectedServices.map(service => (
                                <Avatar key={service.id} className="h-8 w-8 border-2 border-background">
                                    <AvatarImage src={service.seller.avatarUrl} alt={service.seller.name} />
                                    <AvatarFallback>{getInitials(service.seller.name)}</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" onClick={onClear}>Clear</Button>
                        <Button onClick={onCompare} disabled={serviceCount < 2}>
                            Compare ({serviceCount})
                        </Button>
                    </div>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>
    )
}


export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('provider');
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    setServices(allGeneratedServices);
  }, []);

  const categories = useMemo(() => {
    return [...new Set(allGeneratedServices.map(s => s.category))].sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredAndSortedServices = useMemo(() => {
    let filtered = services;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(service => service.category === selectedCategory);
    }
    
    // Filter by search term
    if (debouncedSearchTerm) {
        const lowercasedTerm = debouncedSearchTerm.toLowerCase();
        filtered = filtered.filter(service => 
            service.title.toLowerCase().includes(lowercasedTerm) ||
            service.description.toLowerCase().includes(lowercasedTerm) ||
            service.seller.name.toLowerCase().includes(lowercasedTerm) ||
            (service.keywords && service.keywords.some(k => k.toLowerCase().includes(lowercasedTerm)))
        );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      if (sortOrder === 'highest-rated') {
        return b.rating - a.rating;
      } else if (sortOrder === 'alphabetical') {
        return a.title.localeCompare(b.title);
      } else if (sortOrder === 'provider') {
        const providerCompare = a.seller.name.localeCompare(b.seller.name);
        if (providerCompare !== 0) return providerCompare;
        return a.title.localeCompare(b.title);
      }
      return 0;
    });

    return sorted;
  }, [selectedCategory, sortOrder, debouncedSearchTerm, services]);

  const groupedServicesByProvider = useMemo(() => {
    return filteredAndSortedServices.reduce((acc, service) => {
      const providerId = service.seller.id;
      if (!acc[providerId]) {
        acc[providerId] = { provider: service.seller, services: [] };
      }
      acc[providerId].services.push(service);
      return acc;
    }, {} as Record<string, { provider: User, services: Service[] }>);
  }, [filteredAndSortedServices]);

  const providers = Object.values(groupedServicesByProvider).sort((a, b) => a.provider.name.localeCompare(b.provider.name));
  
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

  const selectionDisabled = selectedServices.length >= 4;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Browse Technology Services</h1>
        <p className="text-muted-foreground mt-2 text-base sm:text-lg">Find the perfect IT service for your business needs, organized by provider.</p>
      </div>

      <Card className="p-4 sticky top-[65px] md:top-[80px] z-20 shadow-md bg-background/80 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Search services, providers..." 
                className="pl-10 h-11 text-base"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[200px] h-11 text-base">
                <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
            </SelectContent>
            </Select>
            <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-full sm:w-[200px] h-11 text-base">
                <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="provider">Provider (A-Z)</SelectItem>
                <SelectItem value="alphabetical">Service (A-Z)</SelectItem>
                <SelectItem value="highest-rated">Highest Rating</SelectItem>
            </SelectContent>
            </Select>
        </div>
      </Card>

      <div className="space-y-6">
        {providers.length > 0 ? (
          providers.map(({ provider, services }) => (
            <ProviderServiceCard 
                key={`${provider.id}-${services[0]?.category || ''}`} 
                provider={provider} 
                services={services}
                selectedServices={selectedServices}
                onSelect={handleSelectService}
                selectionDisabled={selectionDisabled || (selectedServices.length > 0 && selectedServices[0].category !== services[0].category)}
            />
          ))
        ) : (
          <Card className="text-center p-8">
            <CardTitle>No Services Found</CardTitle>
            <CardDescription>Try adjusting your search or filter criteria.</CardDescription>
          </Card>
        )}
      </div>

       <ComparisonToolbar 
        selectedServices={selectedServices}
        onCompare={handleCompare}
        onClear={() => setSelectedServices([])}
      />
    </div>
  );
}
