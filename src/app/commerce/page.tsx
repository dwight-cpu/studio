'use client';

import React, { useState, useMemo, useEffect, useDeferredValue } from "react";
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
import { ShoppingCart, Search, Star, ArrowRight, Sparkles, Filter, SlidersHorizontal, CheckCircle2, Layers, Edit, X, MessageSquare } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { motion } from 'framer-motion';
import { AdvertisementCard } from "@/components/advertisement-card";
import { Badge } from "@/components/ui/badge";
import { BrandIdentity } from "@/components/brand-identity";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/translations";
import { useFirestore, useCollection, useMemoFirebase, useUser, useMetadata } from "@/firebase";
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

    const cartItem: CartItem = useMemo(() => ({
        id: id,
        name: title,
        provider: seller.name,
        price: price,
        quantity: 1,
        logoPath: service.logoPath,
        logoHint: `logo ${seller.name}`,
    }), [id, title, seller.name, price, service.logoPath]);

    return (
        <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/40 border-border group bg-white relative">
                {isAdmin && (
                    <Button 
                        variant="secondary" 
                        size="icon" 
                        className="absolute top-2 right-2 z-10 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        onClick={(e) => { e.preventDefault(); onEditLogo(service); }}
                        aria-label={`Edit ${seller.name} logo`}
                    >
                        <Edit className="h-3.5 w-3.5" />
                    </Button>
                )}
                <CardHeader className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-3">
                        <div className="space-y-2 min-w-0 flex-1">
                            <Badge variant="outline" className="text-[11px] h-auto py-1 px-2.5 leading-tight uppercase tracking-widest bg-muted/50 border-border text-primary font-black inline-flex">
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
                        <span className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">({reviews} REVIEWS)</span>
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
                                    <span className="text-2xl font-black tracking-tighter text-foreground">${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                    <span className="text-[11px] text-muted-foreground font-black uppercase tracking-widest">/{priceModel}</span>
                                </>
                            ) : (
                                <span className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Contact for Quote</span>
                            )}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-5 pt-0 flex flex-col gap-3">
                    <CartControls item={cartItem} className="w-full h-11 font-black uppercase tracking-widest text-[11px]" />
                    <div className="flex items-center justify-between w-full pt-2 mt-auto border-t border-border/50">
                        <div className="flex items-center space-x-3">
                            <Checkbox id={`compare-${id}`} onCheckedChange={onSelect} checked={isSelected} disabled={selectionDisabled && !isSelected} className="h-4 w-4" />
                            <label htmlFor={`compare-${id}`} className="text-[11px] font-black uppercase tracking-widest leading-none cursor-pointer text-muted-foreground/80">Compare</label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button asChild size="sm" variant="ghost" className="h-9 px-2 text-primary font-black uppercase tracking-widest" title="Consult Assistant">
                                <Link href={`/dashboard/messages?recipient=${seller.id}&serviceId=${id}`}>
                                    <MessageSquare className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button asChild size="sm" variant="ghost" className="h-9 text-[11px] px-3 text-primary font-black uppercase tracking-widest">
                                <Link href={`/services/${id}`}>Details <ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link>
                            </Button>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </motion.div>
    );
}

export default function CommercePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = translations[language];
  const { profile } = useUser();
  const { companyIdentities, dynamicCategories } = useMetadata();
  const isAdmin = profile?.role === 'Admin';
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('rating-desc');
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [editingProvider, setEditingProvider] = useState<Service | null>(null);

  const identityMap = useMemo(() => {
      const map = new Map<string, string>();
      companyIdentities?.forEach(id => {
          if (id.customLogoUrl) map.set(id.id, id.customLogoUrl);
      });
      return map;
  }, [companyIdentities]);

  const combinedCatalog = useMemo(() => {
    let baseServices = [...allGeneratedServices];
    if (!dynamicCategories) return baseServices;
    const dynamicServices = dynamicCategories.flatMap(cat => {
        const companyList = Array.isArray(cat.companies) ? cat.companies : cat.companies.split(',').map((c: any) => c.trim()).filter((c: any) => c.length > 0);
        return companyList.map((companyName: string, index: number) => buildDynamicService(cat.name, companyName, index));
    });
    return [...baseServices, ...dynamicServices];
  }, [dynamicCategories]);

  const uniqueCategories = useMemo(() => ['all', ...Array.from(new Set(combinedCatalog.map(s => s.category)))].sort(), [combinedCatalog]);

  const filteredServices = useMemo(() => {
    let final = combinedCatalog;
    if (deferredSearchTerm) {
        const queryStr = deferredSearchTerm.toLowerCase();
        const tokens = queryStr.split(/\s+/).filter(t => t.length > 1);
        
        final = final.filter(s => {
            const searchPile = [
                s.title, 
                s.seller.name, 
                s.category, 
                s.description, 
                ...s.features, 
                ...s.keywords
            ].join(' ').toLowerCase();
            
            return tokens.every(token => searchPile.includes(token));
        });
    }
    if (selectedCategory && selectedCategory !== 'all') final = final.filter(s => s.category === selectedCategory);
    
    return final.sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return b.rating - a.rating;
    });
  }, [combinedCatalog, deferredSearchTerm, selectedCategory, sortBy]);

  const groupedServices = useMemo(() => {
    const groups: Record<string, Service[]> = {};
    filteredServices.forEach(s => { if (!groups[s.category]) groups[s.category] = []; groups[s.category].push(s); });
    return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filteredServices]);

  useEffect(() => { 
    if (deferredSearchTerm || (selectedCategory !== 'all' && selectedCategory !== '')) {
        setExpandedCategories(groupedServices.map(([name]) => name)); 
    } else {
        setExpandedCategories(groupedServices.slice(0, 8).map(([name]) => name));
    }
  }, [groupedServices, selectedCategory, deferredSearchTerm]);

  const allCategoriesList = useMemo(() => uniqueCategories.filter(c => c !== 'all').map(name => ({ name, slug: slugify(name) })), [uniqueCategories]);

  const handleSelectService = (service: Service) => {
    setSelectedServices(prev => {
        const isSelected = prev.some(s => s.id === service.id);
        if (isSelected) return prev.filter(s => s.id !== service.id);
        if (prev.length >= 4) {
            toast({ variant: 'destructive', title: 'Matrix Overload', description: 'Maximum 4 services can be compared.' });
            return prev;
        }
        return [...prev, service];
    });
  };

  return (
    <div className="flex flex-col gap-10 pb-24 md:pb-32">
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
                        <Button asChild size="lg" className="h-14 px-10 gap-3 font-black uppercase tracking-widest text-[11px] shadow-xl shadow-primary/20 rounded-2xl">
                            <Link href="/match"><Sparkles className="h-5 w-5" /> {t.buttons.smartMatch}</Link>
                        </Button>
                        <div className="w-[320px]">
                            <Select onValueChange={(slug) => router.push(`/configure/${slug}`)}>
                                <SelectTrigger className="h-14 px-8 gap-3 border-border bg-white hover:bg-muted font-black uppercase tracking-widest text-[11px] shadow-lg rounded-2xl" aria-label="Select domain wizard">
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
                <div className="relative h-48 md:h-full w-full md:col-span-5 opacity-40 md:opacity-100 md:border-l-2 border-border overflow-hidden">
                    <Image 
                        src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop" 
                        alt="IT Procurement Interface" 
                        fill 
                        className="object-cover" 
                        priority
                        sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
                </div>
            </div>
        </Card>

        <div className="sticky top-[100px] z-30 flex flex-col gap-4">
            <Card className="p-3 md:p-4 shadow-2xl border-border border-2 backdrop-blur-xl bg-white/95 rounded-[1.5rem]">
                <div className="flex flex-col lg:grid lg:grid-cols-12 gap-3 md:gap-6 items-center">
                    <div className="relative flex-grow w-full lg:col-span-6">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-primary opacity-50" />
                        <Input 
                            placeholder={t.marketplace.searchPlaceholder} 
                            className="pl-12 h-14 border-border bg-muted/20 focus-visible:ring-primary text-base font-bold rounded-xl pr-12" 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            aria-label="Search Marketplace"
                        />
                        {searchTerm && (
                            <button 
                                onClick={() => setSearchTerm('')} 
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary p-1"
                                aria-label="Clear search"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                    <div className="flex items-center gap-3 w-full lg:col-span-6">
                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                            <SelectTrigger className="h-14 w-full text-[11px] font-black uppercase tracking-widest bg-muted/20 border-border shadow-sm rounded-xl" aria-label="Filter by Category">
                                <div className="flex items-center gap-2"><Filter className="h-4 w-4 opacity-50" /><SelectValue placeholder="All Categories" /></div>
                            </SelectTrigger>
                            <SelectContent className="max-h-[400px]">
                                <SelectItem value="all" className="text-[11px] font-black uppercase py-2.5">All Domains</SelectItem>
                                {allCategoriesList.map(({ name }) => (
                                    <SelectItem key={name} value={name} className="text-[11px] font-black uppercase py-2.5">{name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="h-14 w-full text-[11px] font-black uppercase tracking-widest bg-muted/20 border-border shadow-sm rounded-xl" aria-label="Sort options">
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
            <main className="lg:col-span-12 space-y-12">
                <AdvertisementCard />
                {filteredServices.length > 0 ? (
                    <div className="space-y-12">
                        <Accordion type="multiple" value={expandedCategories} onValueChange={setExpandedCategories} className="w-full space-y-8">
                            {groupedServices.map(([category, services]) => (
                                <AccordionItem key={category} value={category} className="border-none">
                                    <AccordionTrigger className="hover:no-underline py-6 px-8 bg-muted/30 rounded-[2rem] border-2 border-border group transition-all data-[state=open]:rounded-b-none data-[state=open]:border-b-transparent shadow-sm">
                                        <div className="flex items-center gap-5">
                                            <div className="bg-primary/10 p-3 rounded-2xl group-hover:scale-110 transition-transform"><Layers className="h-6 w-6 text-primary" /></div>
                                            <div className="text-left">
                                                <h3 className="text-2xl font-black uppercase italic tracking-tighter text-foreground">{category}</h3>
                                                <p className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-1">{services.length} Vetted Solutions</p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="p-8 bg-card/20 rounded-b-[2rem] border-x-2 border-b-2 border-border shadow-inner">
                                        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
                                            {services.map((service) => (
                                                <ServiceCard 
                                                    key={service.id} 
                                                    service={service} 
                                                    onSelect={() => handleSelectService(service)} 
                                                    isSelected={selectedServices.some(s => s.id === service.id)} 
                                                    selectionDisabled={selectedServices.length >= 4} 
                                                    onEditLogo={setEditingProvider} 
                                                    isAdmin={isAdmin} 
                                                    customLogoUrl={identityMap.get(slugify(service.seller.name))} 
                                                />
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
                        <h3 className="text-4xl font-black font-headline uppercase italic tracking-tighter text-foreground/40">Zero Alignment</h3>
                        <p className="text-muted-foreground font-black uppercase tracking-widest mt-4">Try adjusting your filters or searching for specific technology providers.</p>
                    </Card>
                )}
            </main>
        </div>
      <ComparisonToolbar 
        selectedServices={selectedServices} 
        onCompare={() => {
            const ids = selectedServices.map(s => s.id).join(',');
            router.push(`/compare?ids=${ids}`);
        }} 
        onClear={() => setSelectedServices([])} 
      />
      <LogoEditDialog service={editingProvider} onClose={() => setEditingProvider(null)} />
    </div>
  );
}
