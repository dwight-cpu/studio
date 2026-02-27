'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Sparkles, ShoppingCart, PlayCircle, Layers, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

function DemoCategoryCard({ category, services, index }: { category: string; services: Service[]; index: number }) {
    const slug = useMemo(() => category.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, ''), [category]);
    const representativeService = services[0];
  
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -5 }}
        className="h-full"
      >
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-2xl border-muted/40 group">
          <CardHeader className="p-5 space-y-1">
            <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest bg-primary/5 text-primary border-primary/20">
                    {services.length} Solutions
                </Badge>
                <Layers className="h-4 w-4 text-muted-foreground opacity-50 group-hover:text-primary transition-colors" />
            </div>
            <CardTitle className="text-lg font-bold leading-tight pt-2">{category}</CardTitle>
          </CardHeader>
          <CardContent className="p-0 flex-grow relative aspect-video bg-muted overflow-hidden">
              <Image
                src={representativeService.imageUrl}
                alt={representativeService.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={representativeService.imageHint}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="h-12 w-12 text-white" />
              </div>
          </CardContent>
          <CardFooter className="p-5">
            <Button asChild className="w-full font-black uppercase tracking-widest text-[10px] h-10" variant="secondary">
                <Link href={`/demos/category/${slug}`}>
                    View Product Showcase <ArrowRight className="ml-2 h-3 w-3" />
                </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    );
}

const Badge = ({ children, variant, className }: any) => (
    <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors", variant === 'outline' ? 'border-border text-foreground' : 'bg-primary text-primary-foreground', className)}>
        {children}
    </div>
);

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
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
            <div className="absolute top-0 right-0 p-8 opacity-10">
                <Video className="h-64 w-64 text-primary" strokeWidth={0.5} />
            </div>
            <div className="grid md:grid-cols-2 relative z-10">
                <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">
                        <PlayCircle className="h-3.5 w-3.5" />
                        Interactive Experiences
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase italic leading-none">
                        Product <span className="text-primary">Showcase</span>
                    </h1>
                    <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                        Experience the world&apos;s leading technology platforms before you buy. Watch deep-dive demos and start instant free trials.
                    </p>
                     <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button asChild size="lg" className="h-14 px-8 font-bold shadow-xl shadow-primary/20">
                            <Link href="/commerce">
                                Browse All Services
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="h-14 px-8 font-bold border-2">
                            <Link href="/match">
                                Get a Smart Match
                            </Link>
                        </Button>
                    </div>
                </div>
                <div className="relative h-64 md:h-full w-full min-h-[300px] border-l">
                    <Image 
                        src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1470&auto=format&fit=crop" 
                        alt="Product Demos" 
                        fill 
                        className="object-cover"
                        data-ai-hint="collaboration meeting"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-card md:from-transparent to-transparent" />
                </div>
            </div>
        </Card>

        {/* Categories Grid */}
        <div className="space-y-8">
            <div className="flex items-end justify-between border-b pb-4">
                <div className="space-y-1">
                    <h2 className="text-2xl font-black uppercase italic tracking-tight">Solution Domains</h2>
                    <p className="text-sm text-muted-foreground font-medium">Browse showcases across our vetted technology stack.</p>
                </div>
                <Badge variant="outline" className="h-8 font-bold text-[10px] uppercase tracking-widest">{sortedCategories.length} Categories</Badge>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
