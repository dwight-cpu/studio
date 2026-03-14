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
import { ShoppingCart, Search, Star, ArrowRight, Sparkles, Filter, SlidersHorizontal, ChevronDown, CheckCircle2, LayoutGrid, List, Info, X, Loader2, PanelsTopLeft, Layers, ChevronsUpDown, ChevronsDownUp, Edit } from 'lucide-react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCart, type CartItem } from "@/context/cart-context";
import { allGeneratedServices, getCompanyLogoUrl, slugify } from "@/lib/providers";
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
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection } from "firebase/firestore";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LogoEditDialog } from "@/components/admin/logo-edit-dialog";

function ServiceCard({ service, onSelect, isSelected, selectionDisabled, onEditLogo, isAdmin }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; onEditLogo: (s: Service) => void; isAdmin: boolean; }) {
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
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/40 border-border group bg-white relative">
                {isAdmin && (
                    <Button 
                        variant="secondary" 
                        size="icon" 
                        className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        onClick={(e) => { e.preventDefault(); onEditLogo(service); }}
                        title="Edit Provider Logo"
                    >
                        <Edit className="h-3.5 w-3.5" />
                    </Button>
                )}
                <CardHeader className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-3">
                        <div className="space-y-2 min-w-0 flex-1">
                            <Badge variant="outline" className="text-[10px] h-auto py-1 px-2.5 leading-tight uppercase tracking-wider bg-muted/50 border-border text-primary font-bold inline-flex">
                                {service.category}
                            </Badge>
                            <Link href={`/services/${id}`} className="block">
                                <CardTitle className="text-lg font-bold line-clamp-2 group-hover:text-primary transition-colors min-h-[3rem] leading-tight text-foreground break-words">
                                    {title}
                                </CardTitle>
                            </Link>
                        </div>
                        <BrandIdentity name={seller.name} logoPath={logoPath} logoUrl={logoUrl} size="sm" className="mt-1 shrink-0" />
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center bg-primary/10 px-2 py-0.5 rounded text-primary font-bold" role="status" aria-label={`${rating} stars from ${reviews} reviews`}>
                            <Star className="w-4 h-4 fill-primary mr-1" aria-hidden="true" />
                            {rating.toFixed(1)}
                        </div>
                        <span className="text-muted-foreground font-semibold">({reviews})</span>
                    </div>
                </CardHeader>
                <CardContent className="p-5 pt-0 flex-grow space-y-4">
                    <div className="space-y-2" role="list">
                        {features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground/90 font-medium" role="listitem">
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                                <span className="line-clamp-1 break-all">{feature}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="pt-3 border-t border-border">
                        <div className="flex items-baseline gap-1.5" aria-label={`Price: ${price} dollars per ${priceModel}`}>
                            {price > 0 ? (
                                <>
                                    <span className="text-2xl font-bold tracking-tight text-foreground">${price.toLocaleString()}</span>
                                    <span className="text-xs text-muted-foreground font-bold uppercase tracking-wider">/{priceModel}</span>
                                </>
                            ) : (
                                <span className="text-sm font-bold text-muted-foreground uppercase">Contact for Quote</span>
                            )}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-5 pt-0 flex flex-col gap-3">
                    <div className="w-full">
                        <CartControls item={cartItem} size="sm" className="w-full h-11 font-bold uppercase tracking-widest text-xs" />
                    </div>
                    <div className="flex items-center justify-between w-full pt-2 mt-auto">
                        <div className="flex items-center space-x-3">
                            <Checkbox
                                id={`compare-${id}`}
                                onCheckedChange={onSelect}
                                checked={isSelected}
                                disabled={selectionDisabled && !isSelected}
                                className="h-4 w-4"
                                aria-label={`Compare ${title}`}
                            />
                            <label htmlFor={`compare-${id}`} className="text-xs font-bold uppercase tracking-widest leading-none cursor-pointer text-muted-foreground/80">
                                Compare
                            </label>
                        </div>
                        <Button asChild size="sm" variant="ghost" className="h-9 text-xs px-3 text-primary font-bold uppercase tracking-wider">
                            <Link href={`/services/${id}`}>
                                Details <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                            </Link>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

function ServiceRow({ service, onSelect, isSelected, selectionDisabled, onEditLogo, isAdmin }: { service: Service; onSelect: () => void; isSelected: boolean; selectionDisabled: boolean; onEditLogo: (s: Service) => void; isAdmin: boolean; }) {
    const { seller, title, price, priceModel, id, logoPath, logoUrl, rating } = service;
    const cartItem: CartItem = { id, name: title, provider: seller.name, price, quantity: 1, logoPath: logoPath || "", logoHint: seller.name };

    return (
        <Card className="overflow-hidden border-border hover:shadow-md transition-all bg-white group relative">
            {isAdmin && (
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 z-10 h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => { e.preventDefault(); onEditLogo(service); }}
                >
                    <Edit className="h-3 w-3" />
                </Button>
            )}
            <CardContent className="p-5 flex flex-col sm:flex-row items-center gap-6">
                <BrandIdentity name={seller.name} logoPath={logoPath} logoUrl={logoUrl} size="md" className="w-24" />
                <div className="flex-grow min-w-0 text-center sm:text-left">
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 mb-1.5">
                        <Badge variant="outline" className="text-xs uppercase h-auto py-1 font-bold border-border text-primary">{service.category}</Badge>
                        <div className="flex items-center text-sm font-bold text-primary" role="status">
                            <Star className="w-4 h-4 fill-primary mr-1" aria-hidden="true" />
                            {rating.toFixed(1)}
                        </div>
                    </div>
                    <Link href={`/services/${id}`} className="block">
                        <h3 className="font-bold text-lg hover:text-primary transition-colors truncate text-foreground break-words">{title}</h3>
                    </Link>
                    <p className="text-xs font-bold uppercase tracking-widest mt-1 text-muted-foreground break-words">Provider: {seller.name}</p>
                </div>
                <div className="flex flex-col items-center sm:items-end sm:px-8 min-w-[140px]">
                    {price > 0 ? (
                        <div aria-label={`Price: ${price} dollars per ${priceModel}`}>
                            <p className="text-3xl font-black tracking-tighter text-foreground">${price.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest text-right">/{priceModel}</p>
                        </div>
                    ) : (
                        <p className="text-sm font-bold text-muted-foreground uppercase">Contact Sales</p>
                    )}
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto border-t sm:border-none pt-4 sm:pt-0">
                    <div className="flex-grow sm:flex-grow-0">
                        <CartControls item={cartItem} size="sm" className="w-full h-11 font-bold uppercase text-xs tracking-widest" />
                    </div>
                    <div className="flex flex-col items-center gap-1.5">
                        <Checkbox checked={isSelected} onCheckedChange={onSelect} disabled={selectionDisabled && !isSelected} id={`row-comp-${id}`} aria-label={`Compare ${title}`} />
                        <label htmlFor={`row-comp-${id}`} className="text-[11px] uppercase font-black text-muted-foreground tracking-widest">Compare</label>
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
                <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-5 flex items-center justify-between text-primary">
                    <span className="flex items-center gap-2"><Filter className="h-4 w-4" /> Domain</span>
                    {selectedCategory !== 'all' && (
                        <button 
                            onClick={() => onCategoryChange('all')}
                            className="text-[9px] font-black text-muted-foreground hover:text-primary transition-colors border-b border-muted-foreground/30 hover:border-primary"
                        >
                            RESET
                        </button>
                    )}
                </h3>
                <Select value={selectedCategory || 'all'} onValueChange={onCategoryChange}>
                    <SelectTrigger className="w-full h-11 font-bold text-xs uppercase tracking-widest border-border bg-white shadow-sm" aria-label="Select Infrastructure Domain">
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
                <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-2 text-primary">
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Budget Range
                </h3>
                <div className="px-2 space-y-5">
                    <Slider 
                        defaultValue={[0, 10000]} 
                        max={10000} 
                        step={100} 
                        value={[priceRange[0], priceRange[1]]}
                        onValueChange={(val) => onPriceChange(val as [number, number])}
                        aria-label="Filter by Price Range"
                    />
                    <div className="flex items-center justify-between text-xs font-mono font-black text-muted-foreground uppercase" aria-hidden="true">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}+</span>
                    </div>
                </div>
            </div>

            <Separator className="bg-border" />

            <div>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-5 flex items-center gap-2 text-primary">
                    <Star className="h-4 w-4" aria-hidden="true" /> Sentiment
                </h3>
                <div className="space-y-2.5">
                    {[4, 3, 2].map((star) => (
                        <button
                            key={star}
                            onClick={() => onRatingChange(star)}
                            className={cn(
                                "flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                                minRating === star ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-muted"
                            )}
                            aria-label={`Filter by ${star} stars and up`}
                            aria-pressed={minRating === star}
                        >
                            <div className="flex gap-0.5" aria-hidden="true">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={cn("h-3.5 w-3.5", i < star ? (minRating === star ? "fill-white text-white" : "fill-primary text-primary") : "text-border")} />
                                ))}
                            </div>
                            <span>& Up</span>
                        </button>
                    ))}
                    <button
                        onClick={() => onRatingChange(0)}
                        className={cn(
                            "w-full text-left px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                            minRating === 0 ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-muted"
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

export default function CommercePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language];
  const firestore = useFirestore();
  const { user, profile } = useUser();
  const isAdmin = profile?.role === 'Admin' || user?.email === 'dwight@volicron.com';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating-desc');
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [editingProvider, setEditingProvider] = useState<Service | null>(null);

  const handleCategoryChange = (val: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (val === 'all') {
      params.delete('category');
    } else {
      params.set('category', val);
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const dynamicTaxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
  const { data: dynamicTaxonomy } = useCollection<{ name: string, companies: string | string[] }>(dynamicTaxonomyQuery);

  useEffect(() => {
      const cat = searchParams.get('category');
      setSelectedCategory(cat || 'all');
      
      const query = searchParams.get('q');
      if (query) setSearchTerm(query);
  }, [searchParams]);

  const combinedCatalog = useMemo(() => {
    let baseServices = [...allGeneratedServices];
    
    if (!dynamicTaxonomy || dynamicTaxonomy.length === 0) return baseServices;

    const dynamicNames = new Set(dynamicTaxonomy.map(cat => cat.name));
    baseServices = baseServices.filter(s => !dynamicNames.has(s.category));

    const dynamicServices = dynamicTaxonomy.flatMap(cat => {
        const companyList = Array.isArray(cat.companies) 
            ? cat.companies 
            : cat.companies.split(',').map(c => c.trim()).filter(c => c.length > 0);

        return companyList.map((companyName, index) => {
            const id = `dynamic-${slugify(cat.name)}-${slugify(companyName)}`;
            const logoUrl = getCompanyLogoUrl(companyName);
            
            return {
                id,
                seller: { id: `user-${slugify(companyName)}`, name: companyName, avatarPath: logoUrl, isSeller: true, url: '#' },
                title: `${companyName} ${cat.name} Portfolio`,
                description: `High-fidelity ${cat.name.toLowerCase()} solutions powered by ${companyName}. This dynamic placement allows for rapid deployment and strategic alignment.`,
                category: cat.name as any,
                price: 150 + (index * 50),
                rating: 4.8,
                reviews: 120,
                logoPath: `companies/${slugify(companyName)}/logo.png`,
                logoUrl: logoUrl,
                logoHint: `logo ${companyName}`,
                keywords: [cat.name, "Custom Solution", "Vetted"],
                features: ["Real-time Sync", "Priority Access", "Standard SLA"],
                benefits: "Accelerate your infrastructure goals with this newly integrated ecosystem partner.",
                imageUrl: `https://picsum.photos/seed/${id}/600/400`,
                imageHint: "technology domain",
                priceModel: "site/mo",
            } as Service;
        });
    });

    return [...baseServices, ...dynamicServices];
  }, [dynamicTaxonomy]);

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(combinedCatalog.map(s => s.category)))].sort(), [combinedCatalog]);

  const filteredServices = useMemo(() => {
    let final = combinedCatalog;

    if (debouncedSearchTerm) {
        const queryStr = debouncedSearchTerm.toLowerCase();
        const tokens = queryStr.split(/\s+/).filter(t => t.length > 1);
        const noiseWords = ['solution', 'service', 'services', 'provider', 'enterprise', 'grade', 'next-gen', 'platform'];
        
        const synonyms: Record<string, string[]> = {
            'voip': ['desk phones', 'managed pbx', 'ucaas', 'voip solutions'],
            'security': ['firewall', 'mdr', 'xdr', 'cloud security services (sse)', 'managed security services'],
            'internet': ['broadband', 'internet access', 'internet aggregators', 'sd-wan'],
            'storage': ['neo cloud providers', 'cloud hosting services (iaas & paas)', 'data center services'],
        };

        let scoredResults = combinedCatalog.map(service => {
            let score = 0;
            const title = service.title.toLowerCase();
            const category = service.category.toLowerCase();
            const seller = service.seller.name.toLowerCase();
            const keywords = service.keywords.map(k => k.toLowerCase());
            
            const wordRegex = (word: string) => new RegExp(`\\b${word}\\b`, 'i');

            if (category === queryStr) score += 1000;
            else if (category.includes(queryStr)) score += 200;

            tokens.forEach(token => {
                const isNoise = noiseWords.includes(token);
                if (isNoise) return;

                const regex = wordRegex(token);
                if (regex.test(category)) score += 500;
                if (regex.test(title)) score += 300;
                if (keywords.some(k => regex.test(k))) score += 400; 
                if (regex.test(seller)) score += 100;
                
                if (synonyms[token]) {
                    if (synonyms[token].some(syn => category.includes(syn))) {
                        score += 450; 
                    }
                }

                if (title.includes(token) && !regex.test(title)) score += 10;
            });
            return { service, searchScore: score };
        });

        final = scoredResults.filter(item => item.searchScore > 0).sort((a, b) => b.searchScore - a.searchScore).map(i => i.service);
    }

    if (selectedCategory && selectedCategory !== 'all') {
        final = final.filter(s => s.category === selectedCategory);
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
  }, [combinedCatalog, debouncedSearchTerm, selectedCategory, priceRange, minRating, sortBy]);

  const groupedServices = useMemo(() => {
    const groups: Record<string, Service[]> = {};
    filteredServices.forEach(s => {
        if (!groups[s.category]) groups[s.category] = [];
        groups[s.category].push(s);
    });
    return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filteredServices]);

  useEffect(() => {
    setExpandedCategories(groupedServices.map(([name]) => name));
  }, [groupedServices]);

  const handleExpandAll = () => {
    setExpandedCategories(groupedServices.map(([name]) => name));
  };

  const handleCollapseAll = () => {
    setExpandedCategories([]);
  };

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

  const configuratorCategories = useMemo(() => Object.keys(configuratorData).sort().map(name => ({
      name: name,
      slug: slugify(name),
  })), []);

  const suggestedCategories = uniqueCategories.filter(c => c !== 'all').slice(0, 4);

  return (
    <div className="flex flex-col gap-4 pb-24 md:pb-32">
        <BackButton />
        
        {/* Marketplace Hero */}
        <Card className="overflow-hidden bg-white border-border shadow-lg relative border-2 rounded-[2rem]">
            <div className="grid grid-cols-1 md:grid-cols-12 relative z-10">
                <div className="p-8 md:p-12 lg:p-16 md:col-span-7 flex flex-col justify-center">
                    <div className="flex items-center gap-5 mb-6">
                        <div className="bg-primary/10 p-5 rounded-3xl border border-primary/20 shadow-inner">
                            <ShoppingCart className="h-12 w-12 text-primary" aria-hidden="true" />
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black font-headline tracking-tight uppercase italic text-foreground leading-tight">
                            {t.marketplace.title}
                        </h1>
                    </div>
                    <p className="text-foreground/80 text-base md:text-lg max-w-md mb-10 leading-relaxed font-semibold">
                        {t.marketplace.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button asChild variant="outline" className="h-12 px-8 gap-3 border-border bg-white hover:bg-muted font-black uppercase tracking-widest text-xs shadow-md rounded-xl">
                            <Link href="/match">
                                <Sparkles className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                                {t.buttons.smartMatch}
                            </Link>
                        </Button>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-12 px-8 gap-3 border-border bg-white hover:bg-muted font-black uppercase tracking-widest text-xs shadow-md rounded-xl">
                                    <SlidersHorizontal className="h-5 w-5 text-cyan-600" aria-hidden="true" />
                                    {t.buttons.launchWizard}
                                    <ChevronDown className="h-4 w-4 opacity-50" aria-hidden="true" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[320px] max-h-[400px] overflow-y-auto shadow-2xl p-2 rounded-2xl">
                                <DropdownMenuLabel className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60 px-3 py-3">{t.marketplace.quickJump}</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {configuratorCategories.map(({ name, slug }) => (
                                    <DropdownMenuItem key={name} asChild className="text-sm font-bold uppercase tracking-wider h-11 px-3 rounded-xl cursor-pointer">
                                        <Link href={`/configure/${slug}`}>{name}</Link>
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="relative h-48 md:h-full w-full md:col-span-5 opacity-40 md:opacity-100 md:border-l-2 border-border">
                    <Image src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" alt="Marketplace technical environment" fill className="object-cover" data-ai-hint="IT background" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white md:from-transparent to-transparent" />
                </div>
            </div>
        </Card>

        <div className="sticky top-[65px] md:top-[100px] z-30 flex flex-col gap-4">
            <Card className="p-3 md:p-4 shadow-2xl border-border border-2 backdrop-blur-2xl bg-white/95 rounded-2xl">
                <div className="flex flex-col lg:grid lg:grid-cols-12 gap-3 md:gap-6 items-center">
                    <div className="relative flex-grow w-full lg:col-span-8">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-primary opacity-50" aria-hidden="true" />
                        <Input 
                            placeholder={t.marketplace.searchPlaceholder} 
                            className="pl-12 h-14 border-border bg-muted/20 focus-visible:ring-primary text-base font-bold rounded-xl" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            aria-label="Search Infrastructure Services"
                        />
                    </div>
                    <div className="flex items-center gap-3 w-full lg:col-span-4">
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="h-14 w-full text-xs font-black uppercase tracking-widest bg-muted/20 border-border shadow-sm rounded-xl" aria-label="Sort marketplace results">
                                <SelectValue placeholder={t.marketplace.sortBy} />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                <SelectItem value="rating-desc">Top Rated (Default)</SelectItem>
                                <SelectItem value="price-asc">Budget: Low to High</SelectItem>
                                <SelectItem value="price-desc">Budget: High to Low</SelectItem>
                                <SelectItem value="reviews-desc">Most Verified Reviews</SelectItem>
                            </SelectContent>
                        </Select>
                        
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="h-14 w-14 lg:hidden shrink-0 border-border bg-muted/20 rounded-xl" aria-label="Open filter mobile menu">
                                    <Filter className="h-5 w-5" aria-hidden="true" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[320px] sm:w-[450px] bg-white p-8">
                                <SheetHeader className="mb-10">
                                    <SheetTitle className="text-2xl font-black font-headline uppercase italic text-foreground">{t.marketplace.filters}</SheetTitle>
                                    <SheetDescription className="font-bold text-xs uppercase tracking-widest">Refine your technology search criteria.</SheetDescription>
                                </SheetHeader>
                                <div className="overflow-y-auto max-h-[calc(100vh-180px)] pr-4">
                                    <FilterSidebar 
                                        categories={uniqueCategories}
                                        selectedCategory={selectedCategory}
                                        onCategoryChange={handleCategoryChange}
                                        priceRange={priceRange}
                                        onPriceChange={setPriceRange}
                                        minRating={minRating}
                                        onRatingChange={setMinRating}
                                        totalCount={combinedCatalog.length}
                                    />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 space-y-8 sticky top-[180px]">
                <Card className="p-8 border-border border-2 shadow-xl bg-white rounded-2xl">
                    <FilterSidebar 
                        categories={uniqueCategories}
                        selectedCategory={selectedCategory}
                        onCategoryChange={handleCategoryChange}
                        priceRange={priceRange}
                        onPriceChange={setPriceRange}
                        minRating={minRating}
                        onRatingChange={setMinRating}
                        totalCount={combinedCatalog.length}
                    />
                </Card>
                
                <Card className="p-8 bg-primary text-primary-foreground border-none shadow-2xl relative overflow-hidden rounded-2xl">
                    <div className="absolute -bottom-6 -right-6 opacity-10" aria-hidden="true">
                        <Sparkles className="h-32 w-32" />
                    </div>
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                        <Sparkles className="h-6 w-6" aria-hidden="true" />
                        <h4 className="font-black text-xs uppercase tracking-[0.2em]">Discovery Engine</h4>
                    </div>
                    <p className="text-sm text-primary-foreground/90 mb-8 font-bold leading-relaxed relative z-10">Can&apos;t find what you need? Let our guided assistant build your scope.</p>
                    <Button asChild variant="secondary" className="w-full font-black uppercase tracking-widest text-[11px] h-12 shadow-xl relative z-10 rounded-xl">
                        <Link href="/match">Launch Assistant</Link>
                    </Button>
                </Card>
            </aside>

            <main className="lg:col-span-9 space-y-8">
                <AdvertisementCard />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between px-2 gap-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-4 flex-wrap">
                            <h2 className="text-base md:text-2xl font-black font-headline uppercase italic tracking-tight text-foreground">
                                {t.marketplace.availableSolutions} ({filteredServices.length})
                            </h2>
                            {selectedCategory !== 'all' && (
                                <Badge variant="secondary" className="gap-2 px-4 h-8 cursor-pointer text-xs font-black uppercase tracking-widest bg-primary/10 text-primary hover:bg-primary/20 transition-colors rounded-xl" onClick={() => handleCategoryChange('all')} role="button" aria-label={`Remove ${selectedCategory} filter`}>
                                    {selectedCategory} <X className="h-3 w-3" />
                                </Badge>
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:bg-primary/5 rounded-lg border border-primary/10"
                                onClick={handleExpandAll}
                            >
                                <ChevronsUpDown className="mr-1.5 h-3.5 w-3.5" />
                                Expand All
                            </Button>
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:bg-muted rounded-lg border border-border"
                                onClick={handleCollapseAll}
                            >
                                <ChevronsDownUp className="mr-1.5 h-3.5 w-3.5" />
                                Collapse All
                            </Button>
                        </div>
                    </div>
                    <div className="flex items-center gap-1.5 border-2 rounded-2xl p-1.5 bg-muted/20 border-border" role="group" aria-label="View Mode Toggle">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-10 w-10 rounded-xl transition-all", viewMode === 'grid' ? "bg-white shadow-md text-primary" : "opacity-40")}
                            onClick={() => setViewMode('grid')}
                            aria-label="Switch to Grid View"
                            aria-pressed={viewMode === 'grid'}
                        >
                            <LayoutGrid className="h-5 w-5" />
                        </Button>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className={cn("h-10 w-10 rounded-xl transition-all", viewMode === 'list' ? "bg-white shadow-md text-primary" : "opacity-40")}
                            onClick={() => setViewMode('list')}
                            aria-label="Switch to List View"
                            aria-pressed={viewMode === 'list'}
                        >
                            <List className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {filteredServices.length > 0 ? (
                    <div className="space-y-12">
                        <Accordion 
                            type="multiple" 
                            value={expandedCategories} 
                            onValueChange={setExpandedCategories}
                            className="w-full space-y-6"
                        >
                            {groupedServices.map(([category, services]) => (
                                <AccordionItem key={category} value={category} className="border-none">
                                    <AccordionTrigger className="hover:no-underline py-4 px-6 bg-muted/30 rounded-2xl border-2 border-border group data-[state=open]:rounded-b-none transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 p-2 rounded-xl">
                                                <Layers className="h-5 w-5 text-primary" />
                                            </div>
                                            <div className="text-left">
                                                <h3 className="text-lg font-black uppercase italic tracking-tight">{category}</h3>
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{services.length} Vetted Solutions</p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="p-6 bg-card/20 rounded-b-2xl border-x-2 border-b-2 border-border">
                                        <div className={cn(
                                            "grid gap-8",
                                            viewMode === 'grid' 
                                                ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" 
                                                : "flex flex-col gap-6"
                                        )}>
                                            <AnimatePresence mode="popLayout">
                                                {services.map((service) => {
                                                    const isSelected = selectedServices.some(s => s.id === service.id);
                                                    return viewMode === 'grid' ? (
                                                        <ServiceCard 
                                                            key={service.id} 
                                                            service={service} 
                                                            onSelect={() => handleSelectService(service)}
                                                            isSelected={isSelected}
                                                            selectionDisabled={selectedServices.length >= 4}
                                                            onEditLogo={setEditingProvider}
                                                            isAdmin={isAdmin}
                                                        />
                                                    ) : (
                                                        <ServiceRow 
                                                            key={service.id} 
                                                            service={service} 
                                                            onSelect={() => handleSelectService(service)}
                                                            isSelected={isSelected}
                                                            selectionDisabled={selectedServices.length >= 4}
                                                            onEditLogo={setEditingProvider}
                                                            isAdmin={isAdmin}
                                                        />
                                                    );
                                                })}
                                            </AnimatePresence>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                        
                        <Card className="bg-primary/5 border-2 border-primary/10 p-6 rounded-3xl">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 p-3 rounded-2xl shrink-0">
                                    <Info className="h-6 w-6 text-primary" />
                                </div>
                                <p className="text-xs font-semibold text-muted-foreground leading-relaxed">
                                    {t.common.disclaimer}
                                </p>
                            </div>
                        </Card>
                    </div>
                ) : (
                    <Card className="flex flex-col items-center justify-center p-12 md:p-32 text-center border-dashed border-4 bg-muted/10 border-border rounded-[3rem]">
                        <div className="bg-muted p-10 rounded-full mb-10 ring-8 ring-muted/5">
                            <Search className="h-14 w-14 md:h-20 md:w-24 text-muted-foreground opacity-30" aria-hidden="true" />
                        </div>
                        <h3 className="text-2xl md:text-4xl font-black font-headline uppercase italic tracking-tighter text-foreground">
                            {t.marketplace.noResults.includes('.') ? t.marketplace.noResults.split('.')[0] : t.marketplace.noResults}
                        </h3>
                        <p className="text-base text-muted-foreground max-sm mt-5 font-bold uppercase tracking-widest leading-relaxed mb-12">
                            {t.marketplace.noResults.includes('.') ? t.marketplace.noResults.split('.')[1] : "Try adjusting your search or filters."}
                        </p>
                        
                        <div className="space-y-6 w-full max-w-lg">
                            <p className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground/60">Suggested Infrastructure Domains</p>
                            <div className="flex flex-wrap justify-center gap-3">
                                {suggestedCategories.map(cat => (
                                    <Button key={cat} variant="outline" size="sm" className="h-11 px-6 rounded-full text-xs font-black uppercase tracking-widest bg-white border-2 hover:bg-muted" onClick={() => handleCategoryChange(cat)}>
                                        {cat}
                                    </Button>
                                ))}
                            </div>
                            <Separator className="my-8" />
                            <Button variant="outline" className="w-full font-black uppercase tracking-[0.2em] text-xs h-14 px-10 border-2 bg-white rounded-xl" onClick={() => {
                                setSearchTerm('');
                                handleCategoryChange('all');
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
      <LogoEditDialog 
        service={editingProvider} 
        onClose={() => setEditingProvider(null)} 
      />
    </div>
  );
}
