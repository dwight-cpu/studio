
'use client';
import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Sparkles, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

function DemoCategoryCard({ category, services }: { category: string; services: Service[] }) {
    const slug = useMemo(() => category.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, ''), [category]);
    const representativeService = services[0];
  
    return (
      <motion.div
        whileHover={{ y: -5 }}
        className="h-full"
      >
        <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl">
          <CardHeader className="p-4">
            <CardTitle className="text-base font-bold line-clamp-2">{category}</CardTitle>
            <CardDescription className="text-xs">{services.length} services with demos/trials</CardDescription>
          </CardHeader>
          <CardContent className="p-4 pt-0 flex-grow">
            <div className="aspect-video relative bg-muted rounded-md overflow-hidden border">
              <Image
                src={representativeService.imageUrl}
                alt={representativeService.title}
                fill
                className="object-cover"
                data-ai-hint={representativeService.imageHint}
                loading="lazy"
              />
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button asChild className="w-full" variant="secondary">
                <Link href={`/demos/category/${slug}`}>
                    View All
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
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
       <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
                <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                        <Video className="h-8 w-8 text-primary" />
                        <h1 className="text-3xl font-bold tracking-tight">Product Demos & Trials</h1>
                    </div>
                    <p className="text-muted-foreground mt-1">
                        Watch demos, compare solutions, and start free trials all in one place.
                    </p>
                     <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Button asChild size="lg" className="transition-all hover:scale-105">
                            <Link href="/commerce">
                            <ShoppingCart className="mr-2" /> Browse Marketplace
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="secondary" className="transition-all hover:scale-105 hover:bg-accent">
                            <Link href="/match">
                            <Sparkles className="mr-2" /> Find a Provider
                            </Link>
                        </Button>
                    </div>
                </div>
                <div className="relative h-48 md:h-full w-full min-h-[150px]">
                    <Image 
                        src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1470&auto=format&fit=crop" 
                        alt="Product Demos" 
                        fill 
                        className="object-cover"
                        data-ai-hint="collaboration meeting"
                    />
                </div>
            </div>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedCategories.map((category, index) => (
                <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                    <DemoCategoryCard category={category} services={servicesByCategory[category]} />
                </motion.div>
            ))}
        </div>
    </div>
  );
}
