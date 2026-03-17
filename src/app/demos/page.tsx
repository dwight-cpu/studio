'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { allGeneratedServices, slugify } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Video, Sparkles, PlayCircle, Layers, ArrowRight, Search, X, SlidersHorizontal, ChevronDown, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useRouter } from 'next/navigation';

function DemoCategoryCard({ category, services, index }: { category: string; services: Service[]; index: number }) {
    const { language } = useLanguage();
    const t = translations[language];
    const slug = useMemo(() => slugify(category), [category]);
    const representativeService = services[0];
  
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3, delay: index * 0.03 }}
        className="h-full"
      >
        <Link href={`/demos/category/${slug}`}>
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl border-muted/40 group bg-card/40 backdrop-blur-sm cursor-pointer hover:border-primary/20 rounded-[2rem]">
                <CardHeader className="p-6 space-y-1">
                    <div className="flex items-center justify-between">
                        <div className="inline-flex items-center rounded-xl border border-primary/20 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] bg-primary/5 text-primary shadow-inner">
                            {services.length} {t.showcase.liveSolutions}
                        </div>
                        <Monitor className="h-5 w-5 text-muted-foreground opacity-20 group-hover:text-primary transition-colors group-hover:opacity-100" />
                    </div>
                    <CardTitle className="text-xl font-black leading-tight pt-4 group-hover:text-primary transition-colors h-14 line-clamp-2 uppercase italic tracking-tighter">{category}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex-grow relative aspect-video bg-muted overflow-hidden">
                    <Image
                        src={representativeService.imageUrl}
                        alt={representativeService.title}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        data-ai-hint={representativeService.imageHint}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[3px]">
                        <motion.div 
                            className="bg-primary p-5 rounded-full shadow-2xl mb-4"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <PlayCircle className="h-10 w-10 text-white" />
                        </motion.div>
                        <span className="text-[11px] font-black uppercase tracking-[0.3em] text-white">Enter Domain Showcase</span>
                    </div>
                </CardContent>
                <CardFooter className="p-6 bg-muted/10 border-t border-white/5">
                    <div className="flex items-center justify-between w-full">
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{t.showcase.interactiveAvailable}</span>
                        <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-2 transition-transform" />
                    </div>
                </CardFooter>
            </Card>
        </Link>
      </motion.div>
    );
}

export default function DemosPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { language } = useLanguage();
  const t = translations[language];

  const servicesWithDemosOrTrials = useMemo(() => {
    return allGeneratedServices.filter(service => service.demoUrl || service.trialUrl);
  }, []);

  const categoriesMap = useMemo(() => {
    return servicesWithDemosOrTrials.reduce((acc, service) => {
      if (!acc[service.category]) {
        acc[service.category] = [];
      }
      acc[service.category].push(service);
      return acc;
    }, {} as Record<string, Service[]>);
  }, [servicesWithDemosOrTrials]);

  const filteredCategories = useMemo(() => {
    const sorted = Object.keys(categoriesMap).sort();
    if (!searchQuery) return sorted;
    return sorted.filter(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [categoriesMap, searchQuery]);

  const configuratorCategories = useMemo(() => {
      return Array.from(new Set(allGeneratedServices.map(s => s.category))).sort().map(name => ({
          name,
          slug: slugify(name)
      }));
  }, []);

  return (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto pb-24 px-4 sm:px-0">
       {/* Hero Showcase */}
       <Card className="overflow-hidden border-none bg-card shadow-2xl relative rounded-[2.5rem]">
            <div className="grid md:grid-cols-2 relative z-10">
                <div className="p-8 md:p-16 flex flex-col justify-center space-y-8">
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-[0.2em] shadow-inner border border-primary/5">
                        <Sparkles className="h-4 w-4 animate-pulse" />
                        {t.nav.demos}
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.95]">
                            {t.showcase.titleStart} <span className="text-primary">{t.showcase.titleHighlight}</span>
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-md font-bold uppercase tracking-widest opacity-70">
                            {t.showcase.subtitle}
                        </p>
                    </div>
                     <div className="flex flex-wrap gap-4 pt-6">
                        <Button asChild size="lg" className="h-14 px-10 font-black uppercase tracking-widest text-[11px] shadow-xl shadow-primary/30 rounded-2xl">
                            <Link href="/commerce">
                                {t.nav.marketplace}
                            </Link>
                        </Button>
                        
                        <div className="w-[320px]">
                            <Select onValueChange={(slug) => router.push(`/configure/${slug}`)}>
                                <SelectTrigger className="h-14 px-8 gap-3 border-primary/20 hover:bg-primary/5 font-black uppercase tracking-widest text-[11px] shadow-lg rounded-2xl bg-white/50 backdrop-blur-sm">
                                    <div className="flex items-center gap-2">
                                        <SlidersHorizontal className="h-4 w-4 text-primary" />
                                        {t.buttons.launchWizard}
                                    </div>
                                </SelectTrigger>
                                <SelectContent className="max-h-[400px]">
                                    {configuratorCategories.map(({ name, slug }) => (
                                        <SelectItem key={name} value={slug} className="text-[11px] font-black uppercase tracking-widest py-3">
                                            {name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
                <div className="relative h-64 md:h-full w-full min-h-[400px] border-l border-white/5 overflow-hidden">
                    <Image 
                        src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1470&auto=format&fit=crop" 
                        alt="Product Demos" 
                        fill 
                        className="object-cover"
                        data-ai-hint="collaboration meeting"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-card via-card/20 md:via-transparent to-transparent" />
                </div>
            </div>
        </Card>

        {/* Categories Grid Header */}
        <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-border pb-10">
                <div className="space-y-3">
                    <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">{t.showcase.categoriesTitle}</h2>
                    <p className="text-[11px] text-muted-foreground font-black uppercase tracking-[0.3em] opacity-70">{t.showcase.categoriesDesc}</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-5">
                    <div className="relative w-full sm:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-primary opacity-50" />
                        <Input 
                            placeholder={t.showcase.searchPlaceholder} 
                            className="pl-11 h-14 bg-muted/20 border-none ring-1 ring-white/10 focus-visible:ring-primary text-xs font-black uppercase tracking-widest placeholder:opacity-50 rounded-xl"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <Button 
                                variant="ghost" 
                                size="icon" 
                                className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 hover:bg-transparent"
                                onClick={() => setSearchQuery('')}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                    </div>
                    <div className="inline-flex items-center h-14 rounded-xl border border-primary/30 px-6 text-[11px] font-black uppercase tracking-[0.3em] bg-primary/5 text-primary whitespace-nowrap shadow-inner">
                        {filteredCategories.length} Domains Live
                    </div>
                </div>
            </div>
            
            {filteredCategories.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredCategories.map((category, index) => (
                            <DemoCategoryCard 
                                key={category} 
                                category={category} 
                                services={categoriesMap[category]} 
                                index={index}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            ) : (
                <div className="py-32 text-center space-y-8 bg-muted/10 rounded-[3rem] border border-dashed border-border shadow-inner">
                    <div className="bg-primary/10 p-10 rounded-full w-fit mx-auto ring-8 ring-primary/5">
                        <Search className="h-14 w-14 text-muted-foreground opacity-20" />
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-3xl font-black uppercase italic text-muted-foreground/40 tracking-tighter">Zero Domains Discovery</h3>
                        <p className="text-sm text-muted-foreground max-w-xs mx-auto font-black uppercase tracking-widest leading-relaxed">Modify your technical filter or explore the global service marketplace.</p>
                    </div>
                    <Button variant="outline" onClick={() => setSearchQuery('')} className="font-black uppercase tracking-widest text-[11px] h-12 px-10 border-border bg-white hover:bg-muted shadow-sm rounded-xl">Clear Global Search</Button>
                </div>
            )}
        </div>
    </div>
  );
}
