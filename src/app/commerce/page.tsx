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
import { ShoppingCart, Search, Star, ArrowRight, Sparkles, Filter, SlidersHorizontal, ChevronDown, CheckCircle2, LayoutGrid, List } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart, type CartItem } from "@/context/cart-context";
import { allGeneratedServices } from "@/lib/providers";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDebounce } from 'use-debounce';
import { BackButton } from "@/components/back-button";
import { CartControls } from "@/components/cart-controls";
import type { Service } from "@/lib/types";
import { ComparisonToolbar } from "@/components/comparison-toolbar";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from 'framer-motion';
import { configuratorData } from '@/lib/service-configurators';
import { AdvertisementCard } from "@/components/advertisement-card";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/**
 * Robust logo renderer that uses standard img tags to bypass cloud proxy issues.
 * Includes a stylistic fallback SVG if the image fails to load.
 */
function ProviderLogoSmall({ url, name, size = "h-12 w-16" }: { url?: string, name: string, size?: string }) {
    const [hasError, setHasError] = useState(false);

    if (hasError || !url) {
        return (
            <div className={cn("flex items-center justify-center rounded border bg-muted text-[10px] font-black text-center uppercase p-1 leading-none shadow-inner", size)}>
                <span className="truncate w-full">{name.substring(0, 4)}</span>
            </div>
        );
    }
    
    return (
        <div className={cn("shrink-0 relative rounded border bg-white p-1 shadow-sm overflow-hidden", size)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
                src={url} 
                alt={name} 
                className="h-full w-full object-contain" 
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
            />
        </div>
    );
}

function ServiceCard({ service, onSelect, isSelected, selectionDisabled }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; }) {
    const { seller, title, price, priceModel, id, logoUrl, rating, reviews, features } = service;

    const cartItem: CartItem = {
        id: id,
        name: title,
        provider: seller.name,
        price: price,
        quantity: 1,
        logoPath: logoUrl || "",
        logoHint: `logo ${seller.name}`,
    };

    return (
        <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-md border-muted/60 group">
                <CardHeader className="p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                        <div className="space-y-1 min-w-0">
                            <Badge variant="outline" className="text-[10px] uppercase tracking-wider h-5">{service.category}</Badge>
                            <Link href={`/services/${id}`} className="block">
                                <CardTitle className="text-sm font-bold line-clamp-2 group-hover:text-primary transition-colors min-h-[40px] leading-tight">
                                    {title}
                                </CardTitle>
                            </Link>
                        </div>
                        <ProviderLogoSmall url={logoUrl} name={seller.name} />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                        <div className="flex items-center bg-primary/10 px-1.5 py-0.5 rounded text-primary font-bold">
                            <Star className="w-3 h-3 fill-primary mr-1" />
                            {rating.toFixed(1)}
                        </div>
                        <span className="text-muted-foreground">({reviews} reviews)</span>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0 flex-grow space-y-3">
                    <div className="space-y-1.5">
                        {features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                                <CheckCircle2 className="h-3 w-3 text-primary mt-0.5 shrink-0" />
                                <span className="line-clamp-1">{feature}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="pt-2 border-t border-muted/40">
                        <div className="flex items-baseline gap-1">
                            {price > 0 ? (
                                <>
                                    <span className="text-xl font-black">${price.toLocaleString()}</span>
                                    <span className="text-[10px] text-muted-foreground font-medium uppercase">/{priceModel}</span>
                                </>
                            ) : (
                                <span className="text-sm font-bold text-muted-foreground">Contact for Quote</span>
                            )}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex flex-col gap-2">
                    <div className="w-full">
                        <CartControls item={cartItem} size="sm" className="w-full h-9" />
                    </div>
                    <div className="flex items-center justify-between w-full pt-2 mt-auto">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id={`compare-${id}`}
                                onCheckedChange={onSelect}
                                checked={isSelected}
                                disabled={selectionDisabled && !isSelected}
                                className="h-3.5 w-3.5"
                            />
                            <label htmlFor={`compare-${id}`} className="text-[11px] font-medium leading-none cursor-pointer">
                                Compare
                            </label>
                        </div>
                        <Button asChild size="sm" variant="ghost" className="h-7 text-[11px] px-2 text-primary font-semibold">
                            <Link href={`/services/${id}`}>
                                Details <ArrowRight className="ml-1 h-3 w-3" />
                            </Link>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

function ServiceRow({ service, onSelect, isSelected, selectionDisabled }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; }) {
    const { seller, title, price, priceModel, id, logoUrl, rating } = service;
    const cartItem: CartItem = { id, name: title, provider: seller.name, price, quantity: 1, logoPath: logoUrl || "", logoHint: seller.name };

    return (
        <Card className="overflow-hidden border-muted/60 hover:shadow-sm transition-shadow">
            <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                <ProviderLogoSmall url={logoUrl} name={seller.name} size="h-14 w-20" />
                <div className="flex-grow min-w-0 text-center sm:text-left">
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px] uppercase h-5">{service.category}</Badge>
                        <div className="flex items-center text-xs font-bold text-primary">
                            <Star className="w-3 h-3 fill-primary mr-1" />
                            {rating.toFixed(1)}
                        </div>
                    </div>
                    <Link href={`/services/${id}`} className="block">
                        <h3 className="font-bold text-base hover:text-primary transition-colors truncate">{title}</h3>
                    </Link>
                    <p className="text-xs text-muted-foreground">Provider: {seller.name}</p>
                </div>
                <div className="flex flex-col items-center sm:items-end sm:px-6 min-w-[120px]">
                    {price > 0 ? (
                        <>
                            <p className="text-xl font-black">${price.toLocaleString()}</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold">/{priceModel}</p>
                        </>
                    ) : (
                        <p className="text-sm font-bold text-muted-foreground">Contact Sales</p>
                    )}
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto border-t sm:border-none pt-3 sm:pt-0">
                    <div className="flex-grow sm:flex-grow-0">
                        <CartControls item={cartItem} size="sm" className="w-full" />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Checkbox checked={isSelected} onCheckedChange={onSelect} disabled={selectionDisabled && !isSelected} id={`row-comp-${id}`} />
                        <label htmlFor={`row-comp-${id}`} className="text-[9px] uppercase font-bold text-muted-foreground">Comp</label>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function FilterSidebar({ 
    categories, 
    selectedCategory, 
    onCategoryChange,
    priceRange,
    onPriceChange,
    minRating,
    onRatingChange,
    totalCount
}: { 
    categories: string[]; 
    selectedCategory: string; 
    onCategoryChange: (val: string) => void;
    priceRange: [number, number];
    onPriceChange: (val: [number, number]) => void;
    minRating: number;
    onRatingChange: (val: number) => void;
    totalCount: number;
}) {
    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Filter className="h-4 w-4 text-chart-1" /> Category
                </h3>
                <Select value={selectedCategory || 'all'} onValueChange={onCategoryChange}>
                    <SelectTrigger className="w-full h-10">
                        <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Categories ({totalCount})</SelectItem>
                        {categories.filter(c => c !== 'all').map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <Separator />

            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-6 flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-chart-3" /> Price Range
                </h3>
                <div className="px-2 space-y-4">
                    <Slider 
                        defaultValue={[0, 10000]} 
                        max={10000} 
                        step={100} 
                        value={[priceRange[0], priceRange[1]]}
                        onValueChange={(val) => onPriceChange(val as [number, number])}
                    />
                    <div className="flex items-center justify-between text-xs font-mono font-bold">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}+</span>
                    </div>
                </div>
            </div>

            <Separator />

            <div>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Star className="h-4 w-4 text-chart-2" /> Minimum Rating
                </h3>
                <div className="space-y-2">
                    {[4, 3, 2].map((star) => (
                        <button
                            key={star}
                            onClick={() => onRatingChange(star)}
                            className={`flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-sm transition-colors ${minRating === star ? 'bg-accent font-bold' : 'text-muted-foreground hover:bg-accent/50'}`}
                        >
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-3 w-3 ${i < star ? 'fill-primary text-primary' : 'text-muted'}`} />
                                ))}
                            </div>
                            <span>& Up</span>
                        </button>
                    ))}
                    <button
                        onClick={() => onRatingChange(0)}
                        className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${minRating === 0 ? 'bg-accent font-bold' : 'text-muted-foreground hover:bg-accent/50'}`}
                    >
                        Any Rating
                    </button>
                </div>
            </div>
        </div>
    );
}

function CommercePageContent({ configuratorCategories }: { configuratorCategories: { name: string, slug: string }[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating-desc');
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
      const cat = searchParams.get('category');
      if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(allGeneratedServices.map(s => s.category)))].sort(), []);

  const filteredServices = useMemo(() => {
    let results = allGeneratedServices.map(service => {
        let score = 0;
        const lowercasedQuery = debouncedSearchTerm.toLowerCase();
        if (lowercasedQuery) {
            if (service.title.toLowerCase().includes(lowercasedQuery)) score += 10;
            if (service.category.toLowerCase().includes(lowercasedQuery)) score += 5;
            if (service.description.toLowerCase().includes(lowercasedQuery)) score += 1;
        }
        return { service, searchScore: score };
    });

    if (debouncedSearchTerm) {
        results = results.filter(item => item.searchScore > 0);
    }

    let final = results.map(item => item.service);

    if (selectedCategory && selectedCategory !== 'all') {
        final = final.filter(s => s.category === selectedCategory);
    }
    final = final.filter(s => s.price >= priceRange[0] && (priceRange[1] >= 10000 ? true : s.price <= priceRange[1]));
    final = final.filter(s => s.rating >= minRating);

    final.sort((a, b) => {
        switch (sortBy) {
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'rating-desc': return b.rating - a.rating || b.reviews - a.reviews;
            case 'reviews-desc': return b.reviews - a.reviews;
            default: return 0;
        }
    });

    return final;
  }, [debouncedSearchTerm, selectedCategory, priceRange, minRating, sortBy]);

  const handleSelectService = (service: Service) => {
    const isSelected = selectedServices.some(s => s.id === service.id);
    if (isSelected) {
        setSelectedServices(selectedServices.filter(s => s.id !== service.id));
    } else {
        if (selectedServices.length >= 4) {
            toast({ variant: 'destructive', title: 'Limit Reached', description: 'Maximum 4 services for comparison.' });
            return;
        }
        setSelectedServices([...selectedServices, service]);
    }
  };

  const handleConfiguratorSelect = (slug: string) => {
    if (slug) router.push(`/configure/${slug}`);
  };

  return (
    <div className="flex flex-col gap-6 pb-24 md:pb-32">
        <BackButton />
        
        <Card className="overflow-hidden bg-card border-none shadow-sm">
            <div className="grid md:grid-cols-2">
                <div className="p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                            <ShoppingCart className="h-5 w-5 md:h-6 md:w-6 text-chart-1" />
                        </div>
                        <h1 className="text-xl md:text-2xl font-black tracking-tight uppercase italic">The Marketplace</h1>
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm max-w-md mb-6">
                        The world&apos;s most intelligent procurement engine for IT hardware, connectivity, and security.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="outline" size="sm" className="h-9 gap-2 border-primary/20 hover:bg-primary/5">
                            <Link href="/match">
                                <Sparkles className="h-4 w-4 text-chart-3" />
                                Smart Match
                            </Link>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className="h-9 gap-2 border-primary/20 hover:bg-primary/5">
                                    <SlidersHorizontal className="h-4 w-4 text-chart-4" />
                                    Configure
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[240px]">
                                <DropdownMenuLabel>Choose Category</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {configuratorCategories.map(({ name, slug }) => (
                                    <DropdownMenuItem key={name} asChild>
                                        <Link href={`/configure/${slug}`}>{name}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="relative h-24 md:h-full w-full opacity-60 md:opacity-80">
                    <Image src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" alt="Marketplace" fill className="object-cover" data-ai-hint="IT background" />
                </div>
            </div>
        </Card>

        <div className="sticky top-[65px] md:top-[80px] z-30 flex flex-col gap-4">
            <Card className="p-2 md:p-3 shadow-lg border-primary/20 backdrop-blur-md bg-background/90">
                <div className="flex flex-col lg:flex-row gap-2 md:gap-4 items-center">
                    <div className="relative flex-grow w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="What technology are you looking for?" 
                            className="pl-10 h-10 md:h-11 border-muted focus-visible:ring-primary text-sm" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full lg:w-auto">
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="h-10 md:h-11 w-full lg:w-[180px] text-sm">
                                <SelectValue placeholder="Sort By" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="rating-desc">Top Rated</SelectItem>
                                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                                <SelectItem value="reviews-desc">Most Reviews</SelectItem>
                            </SelectContent>
                        </Select>
                        
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="h-10 w-10 md:h-11 md:w-11 lg:hidden shrink-0">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                                <SheetHeader>
                                    <SheetTitle>Filter Services</SheetTitle>
                                    <SheetDescription>Narrow down your search</SheetDescription>
                                </SheetHeader>
                                <div className="mt-8 overflow-y-auto max-h-[calc(100vh-150px)] pr-2">
                                    <FilterSidebar 
                                        categories={uniqueCategories}
                                        selectedCategory={selectedCategory}
                                        onCategoryChange={setSelectedCategory}
                                        priceRange={priceRange}
                                        onPriceChange={setPriceRange}
                                        minRating={minRating}
                                        onRatingChange={setMinRating}
                                        totalCount={allGeneratedServices.length}
                                    />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-3 space-y-6 sticky top-[160px]">
                <Card className="p-6 border-muted/60 shadow-sm">
                    <FilterSidebar 
                        categories={uniqueCategories}
                        selectedCategory={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        priceRange={priceRange}
                        onPriceChange={setPriceRange}
                        minRating={minRating}
                        onRatingChange={setMinRating}
                        totalCount={allGeneratedServices.length}
                    />
                </Card>
                
                <Card className="p-6 bg-primary/5 border-primary/20">
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="h-5 w-5 text-chart-3" />
                        <h4 className="font-bold text-sm uppercase">Wizard Search</h4>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">Can&apos;t find what you need? Let our guided configurator build it for you.</p>
                    <Select onValueChange={handleConfiguratorSelect}>
                        <SelectTrigger className="w-full bg-background"><SelectValue placeholder="Launch Wizard..." /></SelectTrigger>
                        <SelectContent>
                            {configuratorCategories.map(({ name, slug }) => (
                                <SelectItem key={name} value={slug}>{name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Card>
            </aside>

            <main className="lg:col-span-9 space-y-6">
                <AdvertisementCard />

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <h2 className="text-sm md:text-lg font-bold">Results ({filteredServices.length})</h2>
                        {selectedCategory !== 'all' && (
                            <Badge variant="secondary" className="gap-1 px-2 h-6 cursor-pointer text-[10px]" onClick={() => setSelectedCategory('all')}>
                                {selectedCategory} <XSmall />
                            </Badge>
                        )}
                    </div>
                    <div className="hidden sm:flex items-center gap-1 border rounded-md p-1 bg-muted/30">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-7 w-7", viewMode === 'grid' ? "bg-background shadow-sm" : "opacity-50")}
                            onClick={() => setViewMode('grid')}
                        >
                            <LayoutGrid className="h-3.5 w-3.5" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-7 w-7", viewMode === 'list' ? "bg-background shadow-sm" : "opacity-50")}
                            onClick={() => setViewMode('list')}
                        >
                            <List className="h-3.5 w-3.5" />
                        </Button>
                    </div>
                </div>

                {filteredServices.length > 0 ? (
                    <div className={cn(
                        viewMode === 'grid' 
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4"
                            : "flex flex-col gap-3"
                    )}>
                        <AnimatePresence mode="popLayout">
                            {filteredServices.map((service) => {
                                const isSelected = selectedServices.some(s => s.id === service.id);
                                return viewMode === 'grid' ? (
                                    <ServiceCard 
                                        key={service.id} 
                                        service={service} 
                                        onSelect={() => handleSelectService(service)}
                                        isSelected={isSelected}
                                        selectionDisabled={selectedServices.length >= 4}
                                    />
                                ) : (
                                    <ServiceRow 
                                        key={service.id} 
                                        service={service} 
                                        onSelect={() => handleSelectService(service)}
                                        isSelected={isSelected}
                                        selectionDisabled={selectedServices.length >= 4}
                                    />
                                );
                            })}
                        </AnimatePresence>
                    </div>
                ) : (
                    <Card className="flex flex-col items-center justify-center p-8 md:p-12 text-center border-dashed">
                        <div className="bg-muted p-4 rounded-full mb-4">
                            <Search className="h-6 w-6 md:h-8 md:w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-base md:text-lg font-bold">No results found</h3>
                        <p className="text-xs md:text-sm text-muted-foreground max-w-xs mt-2">
                            Try adjusting your filters or search terms.
                        </p>
                        <Button variant="outline" className="mt-6" onClick={() => {
                            setSearchTerm('');
                            setSelectedCategory('all');
                            setPriceRange([0, 10000]);
                            setMinRating(0);
                        }}>
                            Clear All Filters
                        </Button>
                    </Card>
                )}
            </main>
        </div>
      <ComparisonToolbar 
        selectedServices={selectedServices}
        onCompare={() => router.push(`/compare?ids=${selectedServices.map(s => s.id).join(',')}`)}
        onClear={() => setSelectedServices([])}
      />
    </div>
  );
}

const XSmall = () => (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L7 7M1 7L7 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export default function ECommercePage() {
    const slugify = (str: string) => str.toLowerCase().replace(/\s+/g, '-').replace(/\(|\)/g, '').replace(/&/g, 'and');
    const configuratorCategories = Object.keys(configuratorData).sort().map(name => ({
        name: name,
        slug: slugify(name),
    }));

    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <CommercePageContent configuratorCategories={configuratorCategories} />
        </Suspense>
    )
}

function Loader2(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
    )
}
