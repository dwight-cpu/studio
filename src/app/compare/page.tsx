'use client';

import React, { Suspense } from 'react';
import Image from "next/image";
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, CheckCircle, ArrowRight, XCircle, Loader2, ImageIcon } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

function ServiceLogo({ path, name }: { path: string, name: string }) {
    const { url, isLoading } = useStorageUrl(path);
    return (
        <div className="relative h-16 w-32 flex items-center justify-center bg-white border rounded-md p-2 overflow-hidden">
            {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin text-primary/30" />
            ) : url ? (
                <Image
                    src={url}
                    alt={name}
                    width={128}
                    height={64}
                    className="object-contain"
                />
            ) : (
                 <div className="flex flex-col items-center justify-center text-center px-1">
                    <ImageIcon className="h-4 w-4 text-muted-foreground/30 mb-1" />
                    <span className="text-[10px] font-black uppercase text-primary leading-none truncate w-full">{name}</span>
                 </div>
            )}
        </div>
    );
}

function MobileServiceLogo({ path, name }: { path: string, name: string }) {
    const { url, isLoading } = useStorageUrl(path);
    return (
        <div className="relative h-12 w-20 flex-shrink-0 flex items-center justify-center bg-white border rounded-md p-1 overflow-hidden">
            {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-primary/30" />
            ) : url ? (
                <Image
                    src={url}
                    alt={name}
                    width={80}
                    height={48}
                    className="object-contain"
                />
            ) : (
                 <div className="flex flex-col items-center justify-center text-center px-1">
                    <ImageIcon className="h-3 w-3 text-muted-foreground/20" />
                    <span className="text-[8px] font-black uppercase text-primary leading-tight truncate w-full">{name}</span>
                 </div>
            )}
        </div>
    );
}


// Function to get all unique features from the services being compared
const getAllFeatures = (services: Service[]): string[] => {
    const allFeatures = new Set<string>();
    services.forEach(service => {
        service.features.forEach(feature => {
            allFeatures.add(feature);
        });
    });
    return Array.from(allFeatures).sort();
};

function ComparePageContent() {
  const searchParams = useSearchParams();
  const ids = searchParams.get('ids')?.split(',') || [];
  const servicesToCompare = allGeneratedServices.filter(service => ids.includes(service.id));

  if (servicesToCompare.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="bg-muted/20 p-8 rounded-full w-fit mx-auto mb-6">
            <XCircle className="h-12 w-12 text-muted-foreground opacity-30" />
        </div>
        <h2 className="text-2xl font-black uppercase italic tracking-tight">Comparison Repository Empty</h2>
        <p className="text-muted-foreground font-medium mt-3 max-w-xs mx-auto">Please select at least two ecosystem services from the marketplace to initialize an analysis.</p>
         <Button asChild className="mt-8 font-black uppercase tracking-widest text-xs h-12 px-8">
          <Link href="/commerce">
            Explore Ecosystem <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  const allFeatures = getAllFeatures(servicesToCompare);

  return (
    <div className="flex flex-col gap-8 pb-24">
      <BackButton />
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-xl">
            <Star className="h-8 w-8 text-primary" />
        </div>
        <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight uppercase italic">Service Alignment Matrix</h1>
            <p className="text-muted-foreground text-sm font-medium">
              Comparing {servicesToCompare.length} verified solutions from the &quot;{servicesToCompare[0].category}&quot; category.
            </p>
        </div>
      </div>

      {/* --- Desktop Table View --- */}
      <Card className="hidden lg:block border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1 w-full" />
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="min-w-full divide-y divide-white/5 table-fixed">
              <TableHeader>
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="w-[250px] font-black uppercase text-[10px] tracking-[0.2em] sticky left-0 bg-card z-10">Analytical Vectors</TableHead>
                  {servicesToCompare.map(service => (
                    <TableHead key={service.id} className="w-64 p-6 text-center border-l border-white/5">
                      <div className="flex flex-col items-center gap-4">
                        <ServiceLogo path={service.logoPath} name={service.seller.name} />
                        <div className="flex flex-col justify-start items-center">
                          <h3 className="font-black text-sm uppercase tracking-tight line-clamp-2 leading-tight h-10">{service.title}</h3>
                          <p className="text-[10px] font-black text-primary/70 uppercase tracking-[0.2em] mt-2">{service.seller.name}</p>
                        </div>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-white/5">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground/60 sticky left-0 bg-card z-10 align-middle">Financial Profile</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-center align-middle p-6 border-l border-white/5">
                      <div className="text-2xl font-black tracking-tight">${service.price.toLocaleString()}</div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">per {service.priceModel}</div>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow className="hover:bg-transparent border-white/5">
                  <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground/60 sticky left-0 bg-card z-10 align-middle">Market Sentiment</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-center align-middle p-6 border-l border-white/5">
                       <div className="flex items-center justify-center gap-1.5">
                            <Star className="w-4 h-4 text-primary fill-primary" />
                            <span className="font-black text-lg">{service.rating.toFixed(1)}</span>
                        </div>
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">({service.reviews} verified reviews)</div>
                    </TableCell>
                  ))}
                </TableRow>
                
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableCell className="font-black uppercase text-[10px] tracking-widest text-muted-foreground/60 sticky left-0 bg-card z-10 align-top pt-6">Strategic Value</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-xs text-muted-foreground font-medium leading-relaxed align-top p-6 border-l border-white/5 italic">
                       &quot;{service.benefits}&quot;
                    </TableCell>
                  ))}
                </TableRow>

                {allFeatures.map(feature => (
                  <TableRow key={feature} className="hover:bg-white/[0.02] border-white/5">
                    <TableCell className="font-bold text-xs text-muted-foreground sticky left-0 bg-card z-10 align-middle">{feature}</TableCell>
                    {servicesToCompare.map(service => (
                      <TableCell key={service.id} className="text-center align-middle p-4 border-l border-white/5">
                        {service.features.includes(feature) ? (
                          <div className="bg-green-500/10 p-1.5 rounded-full w-fit mx-auto"><CheckCircle className="h-4 w-4 text-green-500" /></div>
                        ) : (
                          <XCircle className="h-4 w-4 text-muted-foreground/20 mx-auto" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                 <TableRow className="hover:bg-transparent">
                  <TableCell className="sticky left-0 bg-card z-10"></TableCell>
                  {servicesToCompare.map(service => {
                    const serviceAsCartItem: CartItem = {
                        id: service.id,
                        name: service.title,
                        provider: service.seller.name,
                        price: service.price,
                        quantity: 1,
                        logoPath: service.logoPath,
                        logoHint: service.logoHint,
                    };
                    return (
                        <TableCell key={service.id} className="p-6 align-bottom border-l border-white/5">
                            <div className="flex flex-col gap-3 items-center">
                                <CartControls item={serviceAsCartItem} className="w-full h-10 font-black text-[10px]" />
                                <Button asChild className="w-full font-black uppercase tracking-widest text-[10px] h-10" variant="secondary">
                                    <Link href={`/services/${service.id}`}>
                                        View Capability Map
                                    </Link>
                                </Button>
                            </div>
                        </TableCell>
                    )
                  })}
                 </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      
      {/* --- Mobile Stacked View --- */}
      <div className="lg:hidden space-y-6">
        <Card className="bg-card/30 border-white/5">
            <CardHeader className="pb-4">
                <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground/60">Candidate Assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 divide-y divide-white/5">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex items-center gap-4 pt-4 first:pt-0">
                        <MobileServiceLogo path={service.logoPath} name={service.seller.name} />
                        <div className="min-w-0 flex-1">
                            <h3 className="font-black text-xs sm:text-sm uppercase tracking-tight truncate leading-tight">{service.title}</h3>
                            <p className="text-[9px] font-bold text-primary/70 uppercase tracking-[0.2em] truncate mt-1">{service.seller.name}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card className="bg-card/30 border-white/5">
            <CardHeader className="pb-4">
                <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground/60">Financial Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 divide-y divide-white/5">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex justify-between items-center pt-3 first:pt-0">
                        <span className="font-bold text-[10px] sm:text-xs uppercase tracking-tight truncate pr-4 text-muted-foreground/80">{service.seller.name}</span>
                        <div className="text-right flex-shrink-0">
                            <div className="text-lg font-black">${service.price.toLocaleString()}</div>
                            <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">per {service.priceModel}</div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
        
        <Card className="bg-card/30 border-white/5">
            <CardHeader className="pb-4">
                <CardTitle className="text-xs font-black uppercase tracking-widest text-muted-foreground/60">Sentiment Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 divide-y divide-white/5">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex justify-between items-center pt-3 first:pt-0">
                        <span className="font-bold text-[10px] sm:text-xs uppercase tracking-tight truncate pr-4 text-muted-foreground/80">{service.seller.name}</span>
                        <div className="text-right flex-shrink-0">
                            <div className="flex items-center justify-end gap-1.5">
                                <Star className="w-3 h-3 text-primary fill-primary" />
                                <span className="font-black text-base">{service.rating.toFixed(1)}</span>
                            </div>
                            <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">({service.reviews} reviews)</div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 px-1">Capability Mapping</h3>
            <div className="grid gap-4">
                {allFeatures.slice(0, 12).map(feature => (
                    <Card key={feature} className="bg-card/30 border-white/5 overflow-hidden">
                        <CardHeader className="py-2.5 bg-muted/20 border-b border-white/5">
                            <CardTitle className="text-[9px] font-black uppercase tracking-widest text-primary/80">{feature}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3">
                            <div className="grid grid-cols-2 gap-2">
                                {servicesToCompare.map(service => (
                                    <div key={service.id} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-background/40 border border-white/5">
                                        <span className="font-bold text-[8px] uppercase truncate text-muted-foreground/70">{service.seller.name}</span>
                                        {service.features.includes(feature) ? 
                                            <CheckCircle className="h-3 w-3 text-green-500 shrink-0" /> : 
                                            <XCircle className="h-3 w-3 text-muted-foreground/10 shrink-0" />
                                        }
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>

        <div className="space-y-4 pt-4">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 px-1">Operational Dispatch</h3>
            <div className="grid gap-4">
                {servicesToCompare.map(service => {
                    const serviceAsCartItem: CartItem = {
                        id: service.id,
                        name: service.title,
                        provider: service.seller.name,
                        price: service.price,
                        quantity: 1,
                        logoPath: service.logoPath,
                        logoHint: service.logoHint,
                    };
                    return (
                        <Card key={service.id} className="bg-card/30 border-white/5">
                            <CardHeader className="py-4">
                                <h4 className="font-black text-xs uppercase tracking-tight truncate text-primary">{service.title}</h4>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <CartControls item={serviceAsCartItem} className="w-full h-12" />
                                <Button asChild variant="outline" className="w-full h-12 font-black uppercase tracking-widest text-[10px] border-white/10">
                                    <Link href={`/services/${service.id}`}>Capabilities Map</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
      </div>

    </div>
  );
}


export default function ComparePage() {
    return (
        <Suspense fallback={
          <div className="flex h-[80vh] w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        }>
            <ComparePageContent />
        </Suspense>
    );
}
