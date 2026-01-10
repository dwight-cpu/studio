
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
import { Star, Search, ArrowRight, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React, { useState, useMemo, useEffect } from 'react';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('');
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex flex-col md:flex-row overflow-hidden transition-shadow duration-300 ease-in-out hover:shadow-lg w-full">
      <div className="md:w-1/3">
          <div className="relative h-40 md:h-full w-full">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.imageHint}
            />
          </div>
      </div>
      <div className="flex flex-col p-4 md:w-2/3">
        <p className="text-sm text-primary font-semibold">{service.category}</p>
        <CardTitle className="mt-1 text-lg font-bold line-clamp-2">{service.title}</CardTitle>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-grow">{service.description}</p>
        <div className="w-full flex justify-between items-center mt-4">
            <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-primary fill-primary" />
                <span className="font-bold">{service.rating.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground">({service.reviews})</span>
            </div>
            <Link href={`/services/${service.id}`} className="w-fit" passHref>
                <Button variant="secondary">
                    View <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </Link>
        </div>
      </div>
    </Card>
  );
}


function ProviderServiceCard({ provider, services }: { provider: User, services: Service[] }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
            <Card className="overflow-hidden">
                <CollapsibleTrigger asChild>
                    <div className="flex items-center p-4 cursor-pointer hover:bg-muted/50">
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
                <CollapsibleContent>
                    <div className="bg-muted/30 p-4 space-y-4">
                        {services.map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </CollapsibleContent>
            </Card>
        </Collapsible>
    )
}

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('provider');
  const [services, setServices] = useState<Service[]>([]);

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
    if (searchTerm) {
        const lowercasedTerm = searchTerm.toLowerCase();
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
  }, [selectedCategory, sortOrder, searchTerm, services]);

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

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Browse Technology Services</h1>
        <p className="text-muted-foreground mt-2 text-base sm:text-lg">Find the perfect IT service for your business needs, organized by provider.</p>
      </div>

      <Card className="p-4 sticky top-[65px] md:top-[80px] z-10 shadow-md bg-background/80 backdrop-blur-sm">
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
            <ProviderServiceCard key={provider.id} provider={provider} services={services} />
          ))
        ) : (
          <Card className="text-center p-8">
            <CardTitle>No Services Found</CardTitle>
            <CardDescription>Try adjusting your search or filter criteria.</CardDescription>
          </Card>
        )}
      </div>

    </div>
  );
}
