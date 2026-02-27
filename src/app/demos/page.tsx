'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Sparkles, PlayCircle, Layers, ArrowRight, Rocket, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

function DemoCategoryCard({ category, services, index }: { category: string; services: Service[]; index: number }) {
    const slug = useMemo(() => category.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, ''), [category]);
    const representativeService = services[0];
  
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -8 }}
        className="h-full"
      >
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl border-muted/40 group bg-card/40 backdrop-blur-sm">
          <CardHeader className="p-5 space-y-1">
            <div className="flex items-center justify-between">
                <div className="inline-flex items-center rounded-full border border-primary/20 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] bg-primary/5 text-primary">
                    {services.length} Solutions
                </div>
                <Layers className="h-4 w-4 text-muted-foreground opacity-30 group-hover:text-primary transition-colors group-hover:opacity-100" />
            </div>
            <CardTitle className="text-lg font-bold leading-tight pt-2 group-hover:text-primary transition-colors">{category}</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-grow relative aspect-video bg-muted overflow-hidden">
              <Image
                src={representativeService.imageUrl}
                alt={representativeService.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                data-ai-hint={representativeService.imageHint}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px]">
                  <PlayCircle className="h-14 w-14 text-white mb-2 scale-90 group-hover:scale-100 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Enter Showcase</span>
              </div>
          </CardContent>
          <CardFooter className="p-5">
            <Button asChild className="w-full font-black uppercase tracking-widest text-[10px] h-11 shadow-lg shadow-primary/10" variant="secondary">
                <Link href={`/demos/category/${slug}`}>
                    View Product Showcase <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    );
}

export default function DemosPage() {
  const servicesWithDemosOrTrials = useMemo(() => {
    return allGeneratedServices.filter(service => service.demoUrl || service.trialUrl);
  }, []);

  const servicesByCategory = useMemo(() => {
    return servicesWithDemosOrTrials.reduce((acc, service) => {
      if (!acc[service.category]) {
        acc[service.category] = [];
      }
      acc[service.category].push(service);
      return acc;
    }, {} as Record<string, Service[]>);
  }, [servicesWithDemosOrTrials]);

  const sortedCategories = Object.keys(servicesByCategory).sort();

  return (
    <div className="flex flex-col gap-12 max-w-6xl mx-auto pb-24">
       {/* Hero Showcase */}
       <Card className="overflow-hidden border-none bg-gradient-to-br from-card to-background shadow-2xl relative">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Video className="h-80 w-80 text-primary" strokeWidth={0.5} />
            </div>
            <div className="grid md:grid-cols-2 relative z-10">
                <div className="p-8 md:p-16 flex flex-col justify-center space-y-8">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] shadow-inner">
                        <Zap className="h-3.5 w-3.5 animate-pulse" />
                        Interactive Experiences
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.9]">
                            The <span className="text-primary">Showcase</span>
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-md font-medium">
                            Experience the world&apos;s leading technology platforms before you buy. Deep-dive demos and instant trials.
                        </p>
                    </div>
                     <div className="flex flex-col sm:flex-row gap-4 pt-6">
                        <Button asChild size="lg" className="h-14 px-10 font-black uppercase tracking-widest text-xs shadow-2xl shadow-primary/30">
                            <Link href="/commerce">
                                Browse Marketplace
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="h-14 px-10 font-black uppercase tracking-widest text-xs border-2">
                            <Link href="/match">
                                Smart Match AI
                            </Link>
                        </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-6 pt-8">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-muted/50 flex items-center justify-center"><Rocket className="h-5 w-5 text-chart-1" /></div>
                            <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Instant Trials</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-muted/50 flex items-center justify-center"><ShieldCheck className="h-5 w-5 text-chart-2" /></div>
                            <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Vetted Vendors</div>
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
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-card via-card/20 md:via-transparent to-transparent" />
                </div>
            </div>
        </Card>

        {/* Categories Grid */}
        <div className="space-y-8 px-1">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
                <div className="space-y-1">
                    <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">Solution Domains</h2>
                    <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider opacity-60">Curated showcases across 40+ technology categories.</p>
                </div>
                <div className="inline-flex items-center rounded-lg border border-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] bg-muted/20">
                    {sortedCategories.length} Categories Live
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {sortedCategories.map((category, index) => (
                    <DemoCategoryCard 
                        key={category} 
                        category={category} 
                        services={servicesByCategory[category]} 
                        index={index}
                    />
                ))}
            </div>
        </div>
    </div>
  );
}
