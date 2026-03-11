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
import { BrandIdentity } from "@/components/brand-identity";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";

function ServiceCard({ service, onSelect, isSelected, selectionDisabled }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; }) {
    const { seller, title, price, priceModel, id, logoPath, logoUrl, rating, reviews, features } = service;

    const cartItem: CartItem = {
        id: id,
        name: title,
        provider: seller.name,
        price: price,
        quantity: 1,
        logoPath: logoPath || "",
        logoHint: `logo ${seller.name}`,
    };

    return (
        <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/40 border-border group bg-white">
                <CardHeader className="p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                        <div className="space-y-1 min-w-0 flex-1">
                            <Badge variant="outline" className="text-[10px] uppercase tracking-wider h-5 bg-muted/50 border-border text-primary font-bold">{service.category}</Badge>
                            <Link href={`/services/${id}`} className="block">
                                <CardTitle className="text-base font-bold line-clamp-2 group-hover:text-primary transition-colors min-h-[40px] leading-tight text-foreground">
                                    {title}
                                </CardTitle>
                            </Link>
                        </div>
                        <BrandIdentity name={seller.name} logoPath={logoPath} logoUrl={logoUrl} size="sm" />
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                        <div className="flex items-center bg-primary/10 px-1.5 py-0.5 rounded text-primary font-bold" role="status" aria-label={`${rating} stars from ${reviews} reviews`}>
                            <Star className="w-4 h-4 fill-primary mr-1" aria-hidden="true" />
                            {rating.toFixed(1)}
                        </div>
                        <span className="text-muted-foreground font-semibold">({reviews} reviews)</span>
                    </div>
                </CardHeader>
                <CardContent className="p-4 pt-0 flex-grow space-y-3">
                    <div className="space-y-1.5" role="list">
                        {features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground/90 font-semibold" role="listitem">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                                <span className="line-clamp-1">{feature}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="pt-2 border-t border-border">
                        <div className="flex items-baseline gap-1" aria-label={`Price: ${price} dollars per ${priceModel}`}>
                            {price > 0 ? (
                                <>
                                    <span className="text-2xl font-bold tracking-tight text-foreground">${price.toLocaleString()}</span>
                                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">/{priceModel}</span>
                                </>
                            ) : (
                                <span className="text-sm font-bold text-muted-foreground uppercase">Contact for Quote</span>
                            )}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex flex-col gap-2">
                    <div className="w-full">
                        <CartControls item={cartItem} size="sm" className="w-full h-10 font-bold uppercase tracking-widest text-[10px]" />
                    </div>
                    <div className="flex items-center justify-between w-full pt-2 mt-auto">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id={`compare-${id}`}
                                onCheckedChange={onSelect}
                                checked={isSelected}
                                disabled={selectionDisabled && !isSelected}
                                className="h-4 w-4"
                                aria-label={`Compare ${title}`}
                            />
                            <label htmlFor={`compare-${id}`} className="text-xs font-bold uppercase tracking-wider leading-none cursor-pointer text-muted-foreground/80">
                                Compare
                            </label>
                        </div>
                        <Button asChild size="sm" variant="ghost" className="h-8 text-xs px-2 text-primary font-bold uppercase tracking-wider">
                            <Link href={`/services/${id}`}>
                                Details <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

function ServiceRow({ service, onSelect, isSelected, selectionDisabled }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; }) {
    const { seller, title, price, priceModel, id, logoPath, logoUrl, rating } = service;
    const cartItem: CartItem = { id, name: title, provider: seller.name, price, quantity: 1, logoPath: logoPath || "", logoHint: seller.name };

    return (
        <Card className="overflow-hidden border-border hover:shadow-md transition-all bg-white group">
            <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
                <BrandIdentity name={seller.name} logoPath={logoPath} logoUrl={logoUrl} size="md" className="w-20" />
                <div className="flex-grow min-w-0 text-center sm:text-left">
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px] uppercase h-5 font-bold border-border text-primary">{service.category}</Badge>
                        <div className="flex items-center text-xs font-bold text-primary" role="status">
                            <Star className="w-4 h-4 fill-primary mr-1" aria-hidden="true" />
                            {rating.toFixed(1)}
                        </div>
                    </div>
                    <Link href={`/services/${id}`} className="block">
                        <h3 className="font-bold text-base hover:text-primary transition-colors truncate text-foreground">{title}</h3>
                    </Link>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Provider: {seller.name}</p>
                </div>
                <div className="flex flex-col items-center sm:items-end sm:px-6 min-w-[120px]">
                    {price > 0 ? (
                        <div aria-label={`Price: ${price} dollars per ${priceModel}`}>
                            <p className="text-2xl font-bold tracking-tight text-foreground">${price.toLocaleString()}</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">/{priceModel}</p>
                        </div>
                    ) : (
                        <p className="text-sm font-bold text-muted-foreground uppercase">Contact Sales</p>
                    )}
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto border-t sm:border-none pt-3 sm:pt-0">
                    <div className="flex-grow sm:flex-grow-0">
                        <CartControls item={cartItem} size="sm" className="w-full font-bold uppercase text-[10px] tracking-widest" />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Checkbox checked={isSelected} onCheckedChange={onSelect} disabled={selectionDisabled && !isSelected} id={`row-comp-${id}`} aria-label={`Compare ${title}`} />
                        <label htmlFor={`row-comp-${id}`} className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest">Compare</label>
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
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-2 text-primary">
                    <Filter className="h-3.5 w-3.5" aria-hidden="true" /> Domain
                </h3>
                <Select value={selectedCategory || 'all'} onValueChange={onCategoryChange}>
                    <SelectTrigger className="w-full h-10 font-bold text-[11px] uppercase tracking-widest border-border bg-white shadow-sm" aria-label="Select Infrastructure Domain">
                        <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Domains ({totalCount})</SelectItem>
                        {categories.filter(c => c !== 'all').map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <Separator className="bg-border" />

            <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-2 text-primary">
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" /> Budget Range
                </h3>
                <div className="px-2 space-y-4">
                    <Slider 
                        defaultValue={[0, 10000]} 
                        max={10000} 
                        step={100} 
                        value={[priceRange[0], priceRange[1]]}
                        onValueChange={(val) => onPriceChange(val as [number, number])}
                        aria-label="Filter by Price Range"
                    />
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-muted-foreground uppercase" aria-hidden="true">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}+</span>
                    </div>
                </div>
            </div>

            <Separator className="bg-border" />

            <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-4 flex items-center gap-2 text-primary">
                    <Star className="h-3.5 w-3.5" aria-hidden="true" /> Sentiment
                </h3>
                <div className="space-y-2">
                    {[4, 3, 2].map((star) => (
                        <button
                            key={star}
                            onClick={() => onRatingChange(star)}
                            className={cn(
                                "flex items-center gap-2 w-full px-3 py-2 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all",
                                minRating === star ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:bg-muted"
                            )}
                            aria-label={`Filter by ${star} stars and up`}
                            aria-pressed={minRating === star}
                        >
                            <div className="flex" aria-hidden="true">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={cn("h-3 w-3", i < star ? (minRating === star ? "fill-white text-white" : "fill-primary text-primary") : "text-border")} />
                                ))}
                            </div>
                            <span>& Up</span>
                        </button>
                    ))}
                    <button
                        onClick={() => onRatingChange(0)}
                        className={cn(
                            "w-full text-left px-3 py-2 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all",
                            minRating === 0 ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:bg-muted"
                        )}
                        aria-label="Show all ratings"
                        aria-pressed={minRating === 0}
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
  const { language } = useLanguage();
  const t = translations[language];
  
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
    if (!debouncedSearchTerm) {
        let final = allGeneratedServices;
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
    }

    const query = debouncedSearchTerm.toLowerCase();
    const tokens = query.split(/\s+/).filter(t => t.length > 1);
    const noiseWords = ['solution', 'service', 'services', 'provider', 'enterprise', 'grade', 'next-gen', 'platform'];
    
    let results = allGeneratedServices.map(service => {
        let score = 0;
        const title = service.title.toLowerCase();
        const category = service.category.toLowerCase();
        const seller = service.seller.name.toLowerCase();
        const keywords = service.keywords.map(k => k.toLowerCase());
        const description = service.description.toLowerCase();

        // 1. EXACT CATEGORY MATCH (Maximum Weight)
        if (category === query) score += 100;
        else if (category.includes(query)) score += 40;

        // 2. TOKEN MATCHING WITH NOISE FILTERING
        tokens.forEach(token => {
            const isNoise = noiseWords.includes(token);
            const tokenRegex = new RegExp(`\\b${token}\\b`, 'i');
            
            // Category tokens
            if (category.includes(token)) score += isNoise ? 5 : 20;
            
            // Title tokens (Prefer whole word)
            if (tokenRegex.test(title)) score += isNoise ? 10 : 30;
            else if (title.includes(token)) score += isNoise ? 2 : 10;

            // Keyword tokens (Crucial for Wireless/VoIP disambiguation)
            if (keywords.some(k => k.includes(token))) score += isNoise ? 5 : 25;

            // Seller Name
            if (seller.includes(token)) score += 5;

            // Description
            if (description.includes(token)) score += 1;
        });

        return { service, searchScore: score };
    });

    results = results.filter(item => item.searchScore > 0);
    results.sort((a, b) => b.searchScore - a.searchScore);

    let final = results.map(item => item.service);

    if (selectedCategory && selectedCategory !== 'all') {
        final = final.filter(s => s.category === selectedCategory);
    }
    final = final.filter(s => s.price >= priceRange[0] && (priceRange[1] >= 10000 ? true : s.price <= priceRange[1]));
    final = final.filter(s => s.rating >= minRating);

    // Apply secondary sort if user selected one, otherwise maintain relevance
    if (sortBy !== 'rating-desc') {
        final.sort((a, b) => {
            switch (sortBy) {
                case 'price-asc': return a.price - b.price;
                case 'price-desc': return b.price - a.price;
                case 'reviews-desc': return b.reviews - a.reviews;
                default: return 0;
            }
        });
    }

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

  const suggestedCategories = uniqueCategories.filter(c => c !== 'all').slice(0, 4);

  return (
    <div className="flex flex-col gap-6 pb-24 md:pb-32">
        <BackButton />
        
        <Card className="overflow-hidden bg-white border-border shadow-md relative border-2">
            <div className="grid md:grid-cols-2 relative z-10">
                <div className="p-6 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20 shadow-inner">
                            <ShoppingCart className="h-10 w-10 text-primary" aria-hidden="true" />
                        </div>
                        <h1 className="text-2xl md:text-4xl font-black font-headline tracking-tight uppercase italic text-foreground">{t.marketplace.title}</h1>
                    </div>
                    <p className="text-foreground/80 text-sm md:text-base max-w-md mb-8 leading-relaxed font-semibold">
                        {t.marketplace.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild variant="outline" className="h-11 px-6 gap-2 border-border bg-white hover:bg-muted font-bold uppercase tracking-widest text-[10px] shadow-sm">
                            <Link href="/match">
                                <Sparkles className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                                {t.buttons.smartMatch}
                            </Link>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-11 px-6 gap-2 border-border bg-white hover:bg-muted font-bold uppercase tracking-widest text-[10px] shadow-sm">
                                    <SlidersHorizontal className="h-4 w-4 text-cyan-600" aria-hidden="true" />
                                    {t.buttons.launchWizard}
                                    <ChevronDown className="h-3 w-3 opacity-50" aria-hidden="true" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[280px] max-h-[400px] overflow-y-auto shadow-xl">
                                <DropdownMenuLabel className="text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground">{t.marketplace.quickJump}</DropdownMenuLabel>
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
                <div className="relative h-32 md:h-full w-full opacity-40 md:opacity-100 border-l-2 border-border">
                    <Image src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" alt="Marketplace technical environment" fill className="object-cover" data-ai-hint="IT background" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white md:from-transparent to-transparent" />
                </div>
            </div>
        </Card>

        <div className="sticky top-[65px] md:top-[80px] z-30 flex flex-col gap-4">
            <Card className="p-2 md:p-3 shadow-xl border-border border-2 backdrop-blur-xl bg-white/90">
                <div className="flex flex-col lg:grid lg:grid-cols-12 gap-2 md:gap-4 items-center">
                    <div className="relative flex-grow w-full lg:col-span-8">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" aria-hidden="true" />
                        <Input 
                            placeholder={t.marketplace.searchPlaceholder} 
                            className="pl-11 h-11 md:h-12 border-border bg-muted/30 focus-visible:ring-primary text-sm font-semibold" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            aria-label="Search Infrastructure Services"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full lg:col-span-4">
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="h-11 md:h-12 w-full text-xs font-bold uppercase tracking-widest bg-muted/30 border-border shadow-sm" aria-label="Sort marketplace results">
                                <SelectValue placeholder={t.marketplace.sortBy} />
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
                                <Button variant="outline" size="icon" className="h-11 w-11 md:h-12 md:w-12 lg:hidden shrink-0 border-border bg-muted/30" aria-label="Open filter mobile menu">
                                    <Filter className="h-4 w-4" aria-hidden="true" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px] sm:w-[400px] bg-white">
                                <SheetHeader className="mb-8">
                                    <SheetTitle className="text-xl font-black font-headline uppercase italic text-foreground">{t.marketplace.filters}</SheetTitle>
                                    <SheetDescription className="font-semibold text-xs uppercase tracking-wider">Refine your technology search criteria.</SheetDescription>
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
                <Card className="p-6 border-border border-2 shadow-lg bg-white">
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
                
                <Card className="p-6 bg-primary text-primary-foreground border-none shadow-xl relative overflow-hidden">
                    <div className="absolute -bottom-4 -right-4 opacity-10" aria-hidden="true">
                        <Sparkles className="h-24 w-24" />
                    </div>
                    <div className="flex items-center gap-2 mb-3 relative z-10">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                        <h4 className="font-bold text-xs uppercase tracking-[0.2em]">Discovery Engine</h4>
                    </div>
                    <p className="text-xs text-primary-foreground/90 mb-6 font-semibold leading-relaxed relative z-10">Can&apos;t find what you need? Let our guided assistant build your scope.</p>
                    <Button asChild variant="secondary" className="w-full font-bold uppercase tracking-widest text-[10px] h-10 shadow-md relative z-10">
                        <Link href="/match">Launch Assistant</Link>
                    </Button>
                </Card>
            </aside>

            <main className="lg:col-span-9 space-y-6">
                <AdvertisementCard />

                <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-3">
                        <h2 className="text-sm md:text-xl font-black font-headline uppercase italic tracking-tight text-foreground">Available Solutions ({filteredServices.length})</h2>
                        {selectedCategory !== 'all' && (
                            <Badge variant="secondary" className="gap-1.5 px-3 h-7 cursor-pointer text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary hover:bg-primary/20 transition-colors" onClick={() => setSelectedCategory('all')} role="button" aria-label={`Remove ${selectedCategory} filter`}>
                                {selectedCategory} <XSmall />
                            </Badge>
                        )}
                    </div>
                    <div className="hidden sm:flex items-center gap-1 border rounded-xl p-1.5 bg-muted/30 border-border" role="group" aria-label="View Mode Toggle">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-8 w-8 rounded-lg", viewMode === 'grid' ? "bg-white shadow-sm text-primary" : "opacity-40")}
                            onClick={() => setViewMode('grid')}
                            aria-label="Switch to Grid View"
                            aria-pressed={viewMode === 'grid'}
                        >
                            <LayoutGrid className="h-4 w-4" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-8 w-8 rounded-lg", viewMode === 'list' ? "bg-white shadow-sm text-primary" : "opacity-40")}
                            onClick={() => setViewMode('list')}
                            aria-label="Switch to List View"
                            aria-pressed={viewMode === 'list'}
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
                    <Card className="flex flex-col items-center justify-center p-12 md:p-24 text-center border-dashed border-2 bg-muted/10 border-border">
                        <div className="bg-muted p-6 rounded-full mb-6 ring-8 ring-muted/5">
                            <Search className="h-10 w-10 md:h-12 md:w-12 text-muted-foreground opacity-50" aria-hidden="true" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-black font-headline uppercase italic tracking-tight text-foreground">{t.marketplace.noResults.split('.')[0]}</h3>
                        <p className="text-sm text-muted-foreground max-w-xs mt-3 font-semibold uppercase tracking-wider leading-relaxed mb-8">
                            {t.marketplace.noResults.split('.')[1]}
                        </p>
                        
                        <div className="space-y-4 w-full max-w-md">
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Suggested Infrastructure Domains</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {suggestedCategories.map(cat => (
                                    <Button key={cat} variant="outline" size="sm" className="h-9 px-4 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white" onClick={() => setSelectedCategory(cat)}>
                                        {cat}
                                    </Button>
                                ))}
                            </div>
                            <Separator className="my-6" />
                            <Button variant="outline" className="w-full font-bold uppercase tracking-widest text-xs h-11 px-8 border-border bg-white" onClick={() => {
                                setSearchTerm('');
                                setSelectedCategory('all');
                                setPriceRange([0, 10000]);
                                setMinRating(0);
                            }}>
                                Reset Search Parameters
                            </Button>
                        </div>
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
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
