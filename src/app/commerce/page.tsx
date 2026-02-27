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
 * Standardized Brand Identity Mapping for the Letnix Platform.
 * Maps technology leaders to their verified corporate color palettes.
 */
const brandColorMap: Record<string, string> = {
    'verizon': 'linear-gradient(135deg, #FF0000, #CD0000)',
    't-mobile': 'linear-gradient(135deg, #E20074, #B1005C)',
    'cisco': 'linear-gradient(135deg, #00BCEB, #0096C1)',
    'microsoft': 'linear-gradient(135deg, #00A4EF, #0078D7)',
    'amazon': 'linear-gradient(135deg, #FF9900, #E47911)',
    'aws': 'linear-gradient(135deg, #FF9900, #E47911)',
    'google': 'linear-gradient(135deg, #4285F4, #34A853)',
    'crowdstrike': 'linear-gradient(135deg, #FF0000, #000000)',
    'palo alto': 'linear-gradient(135deg, #00ADEF, #008BCE)',
    'equinix': 'linear-gradient(135deg, #E31B23, #0054A6)',
    'at&t': 'linear-gradient(135deg, #00A8E0, #007EB3)',
    'comcast': 'linear-gradient(135deg, #E30613, #00529B)',
    'ringcentral': 'linear-gradient(135deg, #0073AE, #FF8B01)',
    'zscaler': 'linear-gradient(135deg, #0072C6, #005A9E)',
    'fortinet': 'linear-gradient(135deg, #ED1C24, #C1121C)',
    'checkpoint': 'linear-gradient(135deg, #CC0000, #990000)',
    'deloitte': 'linear-gradient(135deg, #86BC25, #628D19)',
    'pwc': 'linear-gradient(135deg, #D04A02, #EB8C00)',
    'ey': 'linear-gradient(135deg, #FFE600, #FFDB00)',
    'kpmg': 'linear-gradient(135deg, #00338D, #005EB8)',
    'nice': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'genesys': 'linear-gradient(135deg, #FF4F19, #E33600)',
    'talkdesk': 'linear-gradient(135deg, #4B0082, #3A006D)',
    'five9': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'salesforce': 'linear-gradient(135deg, #00A1E0, #0070D2)',
    'hubspot': 'linear-gradient(135deg, #FF7A59, #FF5C35)',
    'zoom': 'linear-gradient(135deg, #2D8CFF, #0B5FFF)',
    'ibm': 'linear-gradient(135deg, #006699, #0043ce)',
};

function getBrandColor(name: string) {
    const lowerName = name.toLowerCase();
    for (const [brand, color] of Object.entries(brandColorMap)) {
        if (lowerName.includes(brand)) return color;
    }
    
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash % 360);
    return `linear-gradient(135deg, hsl(${h}, 70%, 45%), hsl(${(h + 40) % 360}, 70%, 35%))`;
}

/**
 * Robust logo renderer that uses standard img tags to bypass cloud proxy issues.
 * Includes an "Intelligent Brand Stamp" fallback if the image fails to load.
 */
function ProviderLogoSmall({ url, name, size = "h-12 w-16" }: { url?: string, name: string, size?: string }) {
    const [hasError, setHasError] = useState(false);

    // Intelligent Brand Stamp logic (Up to 8 characters for Marketplace)
    const initials = useMemo(() => {
        const clean = name.replace(/(Inc\.|Inc|Corp\.|Corp|LLC|Ltd\.|Ltd|Networks|Systems|Solutions|Business|Platform|Services)$/i, '').trim();
        if (clean.length <= 8) return clean.toUpperCase();
        
        const words = clean.split(/[\s-]+/).filter(w => w.length > 0);
        if (words.length >= 2) {
            // Try to get a clean abbreviation from multi-word names
            const abbr = words.map(w => w[0]).join('').toUpperCase();
            if (abbr.length >= 2) return abbr.substring(0, 8);
        }
        return clean.substring(0, 8).toUpperCase();
    }, [name]);

    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    if (hasError || !url) {
        return (
            <div 
                className={cn(
                    "flex items-center justify-center rounded-lg border font-black text-white text-center uppercase p-1 leading-none shadow-lg ring-1 ring-inset ring-white/20 overflow-hidden", 
                    size,
                    initials.length > 6 ? "text-[8px] tracking-tighter" : initials.length > 4 ? "text-[10px] tracking-tight" : "text-[13px] tracking-tight"
                )}
                style={{ background: brandGradient }}
            >
                <span className="drop-shadow-md">{initials}</span>
            </div>
        );
    }
    
    return (
        <div className={cn("shrink-0 relative rounded-lg border bg-white p-1.5 shadow-sm overflow-hidden group-hover:shadow-md transition-shadow", size)}>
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
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-md border-muted/60 group bg-card/40 backdrop-blur-sm">
                <CardHeader className="p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                        <div className="space-y-1 min-w-0">
                            <Badge variant="outline" className="text-[10px] uppercase tracking-wider h-5 bg-background/50 border-primary/20 text-primary font-bold">{service.category}</Badge>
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
                        <CartControls item={cartItem} size="sm" className="w-full h-9 font-bold" />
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
                            <label htmlFor={`compare-${id}`} className="text-[11px] font-bold uppercase tracking-tight leading-none cursor-pointer opacity-70">
                                Compare
                            </label>
                        </div>
                        <Button asChild size="sm" variant="ghost" className="h-7 text-[11px] px-2 text-primary font-bold uppercase">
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
        <Card className="overflow-hidden border-muted/60 hover:shadow-sm transition-shadow bg-card/40 group">
            <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                <ProviderLogoSmall url={logoUrl} name={seller.name} size="h-14 w-20" />
                <div className="flex-grow min-w-0 text-center sm:text-left">
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px] uppercase h-5 font-bold border-primary/20 text-primary">{service.category}</Badge>
                        <div className="flex items-center text-xs font-bold text-primary">
                            <Star className="w-3 h-3 fill-primary mr-1" />
                            {rating.toFixed(1)}
                        </div>
                    </div>
                    <Link href={`/services/${id}`} className="block">
                        <h3 className="font-bold text-base hover:text-primary transition-colors truncate">{title}</h3>
                    </Link>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Provider: {seller.name}</p>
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
                        <CartControls item={cartItem} size="sm" className="w-full font-bold" />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Checkbox checked={isSelected} onCheckedChange={onSelect} disabled={selectionDisabled && !isSelected} id={`row-comp-${id}`} />
                        <label htmlFor={`row-comp-${id}`} className="text-[9px] uppercase font-black text-muted-foreground tracking-widest">Comp</label>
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
                <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2 text-primary">
                    <Filter className="h-3.5 w-3.5" /> Category
                </h3>
                <Select value={selectedCategory || 'all'} onValueChange={onCategoryChange}>
                    <SelectTrigger className="w-full h-10 font-bold text-xs uppercase tracking-wider">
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

            <Separator className="opacity-50" />

            <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2 text-primary">
                    <SlidersHorizontal className="h-3.5 w-3.5" /> Price Range
                </h3>
                <div className="px-2 space-y-4">
                    <Slider 
                        defaultValue={[0, 10000]} 
                        max={10000} 
                        step={100} 
                        value={[priceRange[0], priceRange[1]]}
                        onValueChange={(val) => onPriceChange(val as [number, number])}
                    />
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-muted-foreground">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}+</span>
                    </div>
                </div>
            </div>

            <Separator className="opacity-50" />

            <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2 text-primary">
                    <Star className="h-3.5 w-3.5" /> Rating
                </h3>
                <div className="space-y-2">
                    {[4, 3, 2].map((star) => (
                        <button
                            key={star}
                            onClick={() => onRatingChange(star)}
                            className={cn(
                                "flex items-center gap-2 w-full px-3 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all",
                                minRating === star ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-muted/50"
                            )}
                        >
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={cn("h-3 w-3", i < star ? (minRating === star ? "fill-white text-white" : "fill-primary text-primary") : "text-muted")} />
                                ))}
                            </div>
                            <span>& Up</span>
                        </button>
                    ))}
                    <button
                        onClick={() => onRatingChange(0)}
                        className={cn(
                            "w-full text-left px-3 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all",
                            minRating === 0 ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-muted/50"
                        )}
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
      
      const query = searchParams.get('q');
      if (query) setSearchTerm(query);
  }, [searchParams]);

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(allGeneratedServices.map(s => s.category)))].sort(), []);

  const filteredServices = useMemo(() => {
    let results = allGeneratedServices.map(service => {
        let score = 0;
        const lowercasedQuery = debouncedSearchTerm.toLowerCase();
        if (lowercasedQuery) {
            if (service.title.toLowerCase().includes(lowercasedQuery)) score += 10;
            if (service.seller.name.toLowerCase().includes(lowercasedQuery)) score += 8;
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
        const normalizedSelected = selectedCategory.toLowerCase().trim();
        final = final.filter(s => {
            const catName = s.category.toLowerCase().trim();
            // Lenient matching to handle acronym suffixes like (MDR) or (XDR)
            return catName === normalizedSelected || catName.includes(normalizedSelected) || normalizedSelected.includes(catName);
        });
    }
    final = final.filter(s => s.price >= priceRange[0] && (priceRange[1] >= 10000 ? true : s.price <= priceRange[1]));
    final = final.filter(s => s.rating >= minRating);

    final.sort((a, b) => {
        switch (sortBy) {
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'rating-desc': return a.rating - b.rating || b.reviews - a.reviews;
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
        
        <Card className="overflow-hidden bg-card border-none shadow-sm relative">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <ShoppingCart className="h-64 w-64 text-primary" strokeWidth={0.5} />
            </div>
            <div className="grid md:grid-cols-2 relative z-10">
                <div className="p-6 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-primary/10 p-2.5 rounded-xl">
                            <ShoppingCart className="h-6 w-6 text-primary" />
                        </div>
                        <h1 className="text-2xl md:text-4xl font-black tracking-tight uppercase italic">The Marketplace</h1>
                    </div>
                    <p className="text-muted-foreground text-sm md:text-base max-w-md mb-8 leading-relaxed">
                        The world&apos;s most intelligent procurement engine for IT hardware, connectivity, and secure cloud infrastructure.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="outline" className="h-11 px-6 gap-2 border-primary/20 hover:bg-primary/5 font-black uppercase tracking-widest text-[10px]">
                            <Link href="/match">
                                <Sparkles className="h-4 w-4 text-chart-3" />
                                Smart Match
                            </Link>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-11 px-6 gap-2 border-primary/20 hover:bg-primary/5 font-black uppercase tracking-widest text-[10px]">
                                    <SlidersHorizontal className="h-4 w-4 text-chart-4" />
                                    Launch Wizard
                                    <ChevronDown className="h-3 w-3 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[240px]">
                                <DropdownMenuLabel className="text-[10px] uppercase font-black tracking-widest text-muted-foreground">Select Domain</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {configuratorCategories.map(({ name, slug }) => (
                                    <DropdownMenuItem key={name} asChild className="text-xs font-bold uppercase tracking-wider">
                                        <Link href={`/configure/${slug}`}>{name}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="relative h-32 md:h-full w-full opacity-40 md:opacity-100 border-l border-white/5">
                    <Image src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" alt="Marketplace" fill className="object-cover" data-ai-hint="IT background" />
                    <div className="absolute inset-0 bg-gradient-to-r from-card md:from-transparent to-transparent" />
                </div>
            </div>
        </Card>

        <div className="sticky top-[65px] md:top-[80px] z-30 flex flex-col gap-4">
            <Card className="p-2 md:p-3 shadow-2xl border-primary/20 backdrop-blur-xl bg-background/80">
                <div className="flex flex-col lg:flex-row gap-2 md:gap-4 items-center">
                    <div className="relative flex-grow w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" />
                        <Input 
                            placeholder="What technology are you sourcing today?" 
                            className="pl-11 h-11 md:h-12 border-none bg-muted/20 focus-visible:ring-primary text-sm font-medium" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full lg:w-auto">
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="h-11 md:h-12 w-full lg:w-[200px] text-[10px] font-black uppercase tracking-widest bg-muted/20 border-none">
                                <SelectValue placeholder="Sort By" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="rating-desc">Top Rated (Default)</SelectItem>
                                <SelectItem value="price-asc">Budget: Low to High</SelectItem>
                                <SelectItem value="price-desc">Budget: High to Low</SelectItem>
                                <SelectItem value="reviews-desc">Most Verified Reviews</SelectItem>
                            </SelectContent>
                        </Select>
                        
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="h-11 w-11 md:h-12 md:w-12 lg:hidden shrink-0 border-primary/20 bg-muted/20">
                                    <Filter className="h-4 w-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                                <SheetHeader className="mb-8">
                                    <SheetTitle className="text-xl font-black uppercase italic">Marketplace Filters</SheetTitle>
                                    <SheetDescription className="font-medium">Refine your technology search criteria.</SheetDescription>
                                </SheetHeader>
                                <div className="overflow-y-auto max-h-[calc(100vh-150px)] pr-2">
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
                <Card className="p-6 border-muted/60 shadow-xl bg-card/30 backdrop-blur-sm">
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
                
                <Card className="p-6 bg-primary text-primary-foreground border-none shadow-2xl relative overflow-hidden">
                    <div className="absolute -bottom-4 -right-4 opacity-10">
                        <Sparkles className="h-24 w-24" />
                    </div>
                    <div className="flex items-center gap-2 mb-3 relative z-10">
                        <Sparkles className="h-5 w-5" />
                        <h4 className="font-black text-xs uppercase tracking-widest">Discovery Engine</h4>
                    </div>
                    <p className="text-xs text-primary-foreground/80 mb-6 font-medium relative z-10">Can&apos;t find what you need? Let our guided assistant build your scope.</p>
                    <Button asChild variant="secondary" className="w-full font-black uppercase tracking-widest text-[10px] h-10 shadow-lg relative z-10">
                        <Link href="/match">Launch Assistant</Link>
                    </Button>
                </Card>
            </aside>

            <main className="lg:col-span-9 space-y-6">
                <AdvertisementCard />

                <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-3">
                        <h2 className="text-sm md:text-xl font-black uppercase italic tracking-tight">Available Solutions ({filteredServices.length})</h2>
                        {selectedCategory !== 'all' && (
                            <Badge variant="secondary" className="gap-1.5 px-3 h-7 cursor-pointer text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary hover:bg-primary/20 transition-colors" onClick={() => setSelectedCategory('all')}>
                                {selectedCategory} <XSmall />
                            </Badge>
                        )}
                    </div>
                    <div className="hidden sm:flex items-center gap-1 border rounded-xl p-1.5 bg-muted/20 border-white/5">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-8 w-8 rounded-lg", viewMode === 'grid' ? "bg-background shadow-md text-primary" : "opacity-40")}
                            onClick={() => setViewMode('grid')}
                        >
                            <LayoutGrid className="h-4 w-4" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-8 w-8 rounded-lg", viewMode === 'list' ? "bg-background shadow-md text-primary" : "opacity-40")}
                            onClick={() => setViewMode('list')}
                        >
                            <List className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {filteredServices.length > 0 ? (
                    <div className={cn(
                        viewMode === 'grid' 
                            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                            : "flex flex-col gap-4"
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
                    <Card className="flex flex-col items-center justify-center p-12 md:p-24 text-center border-dashed border-2 bg-card/20">
                        <div className="bg-muted/30 p-6 rounded-full mb-6 ring-8 ring-muted/10">
                            <Search className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground opacity-50" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tight">Zero Alignment</h3>
                        <p className="text-sm text-muted-foreground max-w-xs mt-3 font-medium leading-relaxed">
                            No verified services match your current filters. Try broadening your criteria.
                        </p>
                        <Button variant="outline" className="mt-8 font-black uppercase tracking-widest text-[10px] h-11 px-8 border-primary/20" onClick={() => {
                            setSearchTerm('');
                            setSelectedCategory('all');
                            setPriceRange([0, 10000]);
                            setMinRating(0);
                        }}>
                            Reset Infrastructure Search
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
        <path d="M1 1L7 7M1 7L7 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export default function ECommercePage() {
    const slugify = (str: string) => str.toLowerCase().replace(/\s+/g, '-').replace(/\(|\)/g, '').replace(/&/g, 'and');
    const configuratorCategories = Object.keys(configuratorData).sort().map(name => ({
        name: name,
        slug: slugify(name),
    }));

    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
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
