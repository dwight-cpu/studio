'use client';

import React, { useState, useMemo, useEffect } from "react";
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
import { ShoppingCart, Search, Star, ArrowRight, Sparkles, Filter, SlidersHorizontal, ChevronDown, CheckCircle2, LayoutGrid, List, Info, X, Loader2, Layers, ChevronsUpDown, ChevronsDownUp, Edit } from 'lucide-react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCart, type CartItem } from "@/context/cart-context";
import { allGeneratedServices, buildDynamicService, slugify } from "@/lib/providers";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDebounce } from 'use-debounce';
import { BackButton } from "@/components/back-button";
import { CartControls } from "@/components/cart-controls";
import type { Service, CompanyIdentity } from "@/lib/types";
import { ComparisonToolbar } from "@/components/comparison-toolbar";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from 'framer-motion';
import { AdvertisementCard } from "@/components/advertisement-card";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { BrandIdentity } from "@/components/brand-identity";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection } from "firebase/firestore";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LogoEditDialog } from "@/components/admin/logo-edit-dialog";

function ServiceCard({ 
    service, 
    onSelect, 
    isSelected, 
    selectionDisabled, 
    onEditLogo, 
    isAdmin,
    customLogoUrl 
}: { 
    service: Service; 
    onSelect: () => void; 
    isSelected: boolean; 
    selectionDisabled: boolean; 
    onEditLogo: (s: Service) => void; 
    isAdmin: boolean;
    customLogoUrl?: string;
}) {
    const { seller, title, price, priceModel, id, logoUrl, rating, reviews, features } = service;

    const cartItem: CartItem = {
        id: id,
        name: title,
        provider: seller.name,
        price: price,
        quantity: 1,
        logoPath: service.logoPath,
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
                    >
                        <Edit className="h-3.5 w-3.5" />
                    </Button>
                )}
                <CardHeader className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-3">
                        <div className="space-y-2 min-w-0 flex-1">
                            <Badge variant="outline" className="text-[10px] h-auto py-1 px-2.5 leading-tight uppercase tracking-widest bg-muted/50 border-border text-primary font-black inline-flex">
                                {service.category}
                            </Badge>
                            <Link href={`/services/${id}`} className="block">
                                <CardTitle className="text-base font-bold line-clamp-2 group-hover:text-primary transition-colors min-h-[3rem] leading-tight text-foreground break-words uppercase italic">
                                    {title}
                                </CardTitle>
                            </Link>
                        </div>
                        <BrandIdentity name={seller.name} logoUrl={customLogoUrl || logoUrl} size="sm" className="mt-1 shrink-0 shadow-sm" />
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center bg-primary/10 px-2 py-0.5 rounded text-primary font-black">
                            <Star className="w-4 h-4 fill-primary mr-1" />
                            {rating.toFixed(1)}
                        </div>
                        <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">({reviews} REVIEWS)</span>
                    </div>
                </CardHeader>
                <CardContent className="p-5 pt-0 flex-grow space-y-4">
                    <div className="space-y-2">
                        {features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-[11px] text-muted-foreground/90 font-bold uppercase tracking-tight">
                                <CheckCircle2 className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                                <span className="line-clamp-1">{feature}</span>
                            </div>
                        ))}
                    </div>
                    <div className="pt-3 border-t border-border">
                        <div className="flex items-baseline gap-1.5">
                            {price > 0 ? (
                                <>
                                    <span className="text-2xl font-black tracking-tighter text-foreground">${price.toLocaleString()}</span>
                                    <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">/{priceModel}</span>
                                </>
                            ) : (
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Contact for Quote</span>
                            )}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-5 pt-0 flex flex-col gap-3">
                    <CartControls item={cartItem} className="w-full h-11 font-black uppercase tracking-widest text-[11px]" />
                    <div className="flex items-center justify-between w-full pt-2 mt-auto">
                        <div className="flex items-center space-x-3">
                            <Checkbox id={`compare-${id}`} onCheckedChange={onSelect} checked={isSelected} disabled={selectionDisabled && !isSelected} className="h-4 w-4" />
                            <label htmlFor={`compare-${id}`} className="text-[10px] font-black uppercase tracking-widest leading-none cursor-pointer text-muted-foreground/80">Compare</label>
                        </div>
                        <Button asChild size="sm" variant="ghost" className="h-9 text-[10px] px-3 text-primary font-black uppercase tracking-widest">
                            <Link href={`/services/${id}`}>Details <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

function ServiceRow({ 
    service, 
    onSelect, 
    isSelected, 
    selectionDisabled, 
    onEditLogo, 
    isAdmin,
    customLogoUrl 
}: { 
    service: Service; 
    onSelect: () => void; 
    isSelected: boolean; 
    selectionDisabled: boolean; 
    onEditLogo: (s: Service) => void; 
    isAdmin: boolean;
    customLogoUrl?: string;
}) {
    const { seller, title, price, priceModel, id, logoUrl, rating } = service;
    const cartItem: CartItem = { id, name: title, provider: seller.name, price, quantity: 1, logoPath: service.logoPath, logoHint: seller.name };

    return (
        <Card className="overflow-hidden border-border hover:shadow-md transition-all bg-white group relative">
            {isAdmin && (
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-10 h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => { e.preventDefault(); onEditLogo(service); }}>
                    <Edit className="h-3 w-3" />
                </Button>
            )}
            <CardContent className="p-5 flex flex-col sm:flex-row items-center gap-6">
                <BrandIdentity name={seller.name} logoUrl={customLogoUrl || logoUrl} size="md" className="shrink-0" />
                <div className="flex-grow min-w-0 text-center sm:text-left">
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3 mb-1.5">
                        <Badge variant="outline" className="text-[10px] uppercase h-auto py-1 font-black border-border text-primary tracking-widest">
                            {service.category}
                        </Badge>
                        <div className="flex items-center text-xs font-black text-primary">
                            <Star className="w-3.5 h-3.5 fill-primary mr-1" />
                            {rating.toFixed(1)}
                        </div>
                    </div>
                    <Link href={`/services/${id}`} className="block">
                        <h3 className="font-bold text-lg hover:text-primary transition-colors truncate text-foreground uppercase italic">{title}</h3>
                    </Link>
                    <p className="text-[10px] font-black uppercase tracking-widest mt-1 text-muted-foreground/60">Provider: {seller.name}</p>
                </div>
                <div className="flex flex-col items-center sm:items-end sm:px-8 min-w-[140px]">
                    {price > 0 ? (
                        <div>
                            <p className="text-3xl font-black tracking-tighter text-foreground">${price.toLocaleString()}</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest text-right">/{priceModel}</p>
                        </div>
                    ) : (
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Contact Sales</p>
                    )}
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto border-t sm:border-none pt-4 sm:pt-0">
                    <CartControls item={cartItem} className="w-full h-11 font-black uppercase text-[11px] tracking-widest" />
                    <div className="flex flex-col items-center gap-1.5">
                        <Checkbox checked={isSelected} onCheckedChange={onSelect} disabled={selectionDisabled && !isSelected} id={`row-comp-${id}`} />
                        <label htmlFor={`row-comp-${id}`} className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Compare</label>
                    </div>
                </div>
            </CardContent>
        </Card>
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
  const { profile } = useUser();
  const isAdmin = profile?.role === 'Admin';
  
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

  // FETCH COLLECTION ONCE FOR ULTRA-PERFORMANCE
  const identitiesQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'companies') : null), [firestore]);
  const { data: companyIdentities } = useCollection<CompanyIdentity>(identitiesQuery);

  const identityMap = useMemo(() => {
      const map = new Map<string, string>();
      companyIdentities?.forEach(id => {
          if (id.customLogoUrl) map.set(id.id, id.customLogoUrl);
      });
      return map;
  }, [companyIdentities]);

  const dynamicTaxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
  const { data: dynamicTaxonomy } = useCollection<{ name: string, companies: string | string[] }>(dynamicTaxonomyQuery);

  const combinedCatalog = useMemo(() => {
    let baseServices = [...allGeneratedServices];
    if (!dynamicTaxonomy) return baseServices;
    const dynamicServices = dynamicTaxonomy.flatMap(cat => {
        const companyList = Array.isArray(cat.companies) ? cat.companies : cat.companies.split(',').map(c => c.trim()).filter(c => c.length > 0);
        return companyList.map((companyName, index) => buildDynamicService(cat.name, companyName, index));
    });
    return [...baseServices, ...dynamicServices];
  }, [dynamicTaxonomy]);

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(combinedCatalog.map(s => s.category)))].sort(), [combinedCatalog]);

  const filteredServices = useMemo(() => {
    let final = combinedCatalog;
    if (debouncedSearchTerm) {
        const queryStr = debouncedSearchTerm.toLowerCase();
        final = final.filter(s => s.title.toLowerCase().includes(queryStr) || s.seller.name.toLowerCase().includes(queryStr) || s.category.toLowerCase().includes(queryStr));
    }
    if (selectedCategory && selectedCategory !== 'all') final = final.filter(s => s.category === selectedCategory);
    final = final.filter(s => s.price >= priceRange[0] && (priceRange[1] >= 10000 ? true : s.price <= priceRange[1]));
    final = final.filter(s => s.rating >= minRating);
    return final.sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return b.rating - a.rating;
    });
  }, [combinedCatalog, debouncedSearchTerm, selectedCategory, priceRange, minRating, sortBy]);

  const groupedServices = useMemo(() => {
    const groups: Record<string, Service[]> = {};
    filteredServices.forEach(s => { if (!groups[s.category]) groups[s.category] = []; groups[s.category].push(s); });
    return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filteredServices]);

  useEffect(() => { setExpandedCategories(groupedServices.map(([name]) => name)); }, [groupedServices]);

  const allCategoriesList = useMemo(() => uniqueCategories.filter(c => c !== 'all').map(name => ({ name, slug: slugify(name) })), [uniqueCategories]);

  return (
    <div className="flex flex-col gap-4 pb-24 md:pb-32">
        <BackButton />
        <Card className="overflow-hidden bg-white border-border shadow-lg relative border-2 rounded-[2rem]">
            <div className="grid grid-cols-1 md:grid-cols-12 relative z-10">
                <div className="p-8 md:p-12 lg:p-16 md:col-span-7 flex flex-col justify-center">
                    <div className="flex items-center gap-5 mb-6">
                        <div className="bg-primary/10 p-5 rounded-3xl border border-primary/20 shadow-inner">
                            <ShoppingCart className="h-12 w-12 text-primary" />
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black font-headline tracking-tight uppercase italic text-foreground leading-tight">
                            {t.marketplace.title}
                        </h1>
                    </div>
                    <p className="text-foreground/80 text-base md:text-lg mb-10 leading-relaxed font-black uppercase tracking-widest opacity-70">
                        {t.marketplace.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button asChild size="lg" className="h-14 px-8 gap-3 font-black uppercase tracking-widest text-[11px] shadow-lg rounded-xl">
                            <Link href="/match"><Sparkles className="h-5 w-5" /> {t.buttons.smartMatch}</Link>
                        </Button>
                        <div className="w-[320px]">
                            <Select onValueChange={(slug) => router.push(`/configure/${slug}`)}>
                                <SelectTrigger className="h-14 px-6 gap-3 border-border bg-white hover:bg-muted font-black uppercase tracking-widest text-[11px] shadow-md rounded-xl">
                                    <div className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-primary" /> {t.buttons.launchWizard}</div>
                                </SelectTrigger>
                                <SelectContent className="max-h-[400px]">
                                    {allCategoriesList.map(({ name, slug }) => (
                                        <SelectItem key={name} value={slug} className="text-[11px] font-black uppercase tracking-widest py-3">{name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
                <div className="relative h-48 md:h-full w-full md:col-span-5 opacity-40 md:opacity-100 md:border-l-2 border-border">
                    <Image src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" alt="IT" fill className="object-cover" />
                </div>
            </div>
        </Card>

        <div className="sticky top-[100px] z-30 flex flex-col gap-4">
            <Card className="p-3 md:p-4 shadow-2xl border-border border-2 backdrop-blur-2xl bg-white/95 rounded-2xl">
                <div className="flex flex-col lg:grid lg:grid-cols-12 gap-3 md:gap-6 items-center">
                    <div className="relative flex-grow w-full lg:col-span-8">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-primary opacity-50" />
                        <Input placeholder={t.marketplace.searchPlaceholder} className="pl-12 h-14 border-border bg-muted/20 focus-visible:ring-primary text-base font-bold rounded-xl" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                    <div className="flex items-center gap-3 w-full lg:col-span-4">
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="h-14 w-full text-[11px] font-black uppercase tracking-widest bg-muted/20 border-border shadow-sm rounded-xl">
                                <SelectValue placeholder={t.marketplace.sortBy} />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                <SelectItem value="rating-desc" className="text-[11px] font-black uppercase py-2.5">Top Rated</SelectItem>
                                <SelectItem value="price-asc" className="text-[11px] font-black uppercase py-2.5">Budget: Low to High</SelectItem>
                                <SelectItem value="price-desc" className="text-[11px] font-black uppercase py-2.5">Budget: High to Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <main className="lg:col-span-12 space-y-8">
                <AdvertisementCard />
                {filteredServices.length > 0 ? (
                    <div className="space-y-12">
                        <Accordion type="multiple" value={expandedCategories} onValueChange={setExpandedCategories} className="w-full space-y-6">
                            {groupedServices.map(([category, services]) => (
                                <AccordionItem key={category} value={category} className="border-none">
                                    <AccordionTrigger className="hover:no-underline py-4 px-6 bg-muted/30 rounded-2xl border-2 border-border group transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 p-2 rounded-xl"><Layers className="h-5 w-5 text-primary" /></div>
                                            <div className="text-left">
                                                <h3 className="text-lg font-black uppercase italic tracking-tight">{category}</h3>
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{services.length} Vetted Solutions</p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="p-6 bg-card/20 rounded-b-2xl border-x-2 border-b-2 border-border">
                                        <div className={cn("grid gap-8", viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "flex flex-col gap-6")}>
                                            {services.map((service) => (
                                                <ServiceCard key={service.id} service={service} onSelect={() => {}} isSelected={false} selectionDisabled={false} onEditLogo={setEditingProvider} isAdmin={isAdmin} customLogoUrl={identityMap.get(slugify(service.seller.name))} />
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                ) : (
                    <Card className="flex flex-col items-center justify-center p-32 text-center border-dashed border-4 bg-muted/10 border-border rounded-[3rem]">
                        <Search className="h-20 w-24 text-muted-foreground opacity-30 mb-10" />
                        <h3 className="text-4xl font-black font-headline uppercase italic tracking-tighter text-foreground">Zero Alignment</h3>
                    </Card>
                )}
            </main>
        </div>
      <ComparisonToolbar selectedServices={selectedServices} onCompare={() => {}} onClear={() => {}} />
      <LogoEditDialog service={editingProvider} onClose={() => setEditingProvider(null)} />
    </div>
  );
}
