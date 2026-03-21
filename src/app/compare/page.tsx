'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, CheckCircle, ArrowRight, XCircle, Loader2 } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BrandIdentity } from '@/components/brand-identity';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';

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
  const { language } = useLanguage();
  const t = translations[language];
  const ids = searchParams.get('ids')?.split(',') || [];
  const servicesToCompare = allGeneratedServices.filter(service => ids.includes(service.id));

  if (servicesToCompare.length === 0) {
    return (
      <div className="text-center py-24">
        <div className="bg-muted/20 p-8 rounded-full w-fit mx-auto mb-6">
            <XCircle className="h-12 w-12 text-muted-foreground opacity-30" />
        </div>
        <h2 className="text-2xl font-black uppercase italic tracking-tight">{t.comparison.emptyTitle}</h2>
        <p className="text-muted-foreground font-semibold mt-3 max-w-xs mx-auto text-sm uppercase tracking-wider">{t.comparison.emptyDesc}</p>
         <Button asChild className="mt-8 font-bold uppercase tracking-widest text-xs h-12 px-8">
          <Link href="/commerce">
            {t.buttons.browseMarketplace} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  const allFeatures = getAllFeatures(servicesToCompare);

  return (
    <div className="flex flex-col gap-8 pb-24 px-4 sm:px-0">
      <BackButton />
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-2xl shadow-inner">
            <Star className="h-8 w-8 text-primary" />
        </div>
        <div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight uppercase italic leading-none">{t.comparison.title}</h1>
            <p className="text-muted-foreground text-sm font-semibold mt-1 uppercase tracking-wider">
              {t.comparison.subtitle} {servicesToCompare.length} solutions in "{servicesToCompare[0].category}"
            </p>
        </div>
      </div>

      {/* --- Desktop Table View --- */}
      <Card className="hidden lg:block border-none shadow-2xl bg-card/30 backdrop-blur-md overflow-hidden rounded-3xl">
        <div className="bg-gradient-to-r from-primary/10 via-transparent to-transparent h-1.5 w-full" />
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="min-w-full divide-y divide-white/5 table-fixed">
              <TableHeader>
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="w-[250px] font-bold uppercase text-[10px] tracking-[0.3em] sticky left-0 bg-card z-10 px-8">{t.comparison.vectors}</TableHead>
                  {servicesToCompare.map(service => (
                    <TableHead key={service.id} className="w-72 p-8 text-center border-l border-white/5">
                      <div className="flex flex-col items-center gap-6">
                        <BrandIdentity name={service.seller.name} logoPath={service.logoPath} logoUrl={service.logoUrl} size="md" className="h-20 w-32 shadow-2xl ring-1 ring-white/5" />
                        <div className="flex flex-col justify-start items-center space-y-2">
                          <h3 className="font-bold text-lg uppercase tracking-tight line-clamp-2 leading-tight h-14">{service.title}</h3>
                          <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{service.seller.name}</p>
                        </div>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-white/5">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableCell className="font-bold uppercase text-xs tracking-wider text-muted-foreground/60 sticky left-0 bg-card z-10 align-middle px-8">{t.comparison.financial}</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-center align-middle p-8 border-l border-white/5">
                      <div className="text-3xl font-black tracking-tighter">${service.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                      <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-2">{t.comparison.per} {service.priceModel}</div>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow className="hover:bg-transparent border-white/5">
                  <TableCell className="font-bold uppercase text-xs tracking-wider text-muted-foreground/60 sticky left-0 bg-card z-10 align-middle px-8">{t.comparison.sentiment}</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-center align-middle p-8 border-l border-white/5">
                       <div className="flex items-center justify-center gap-2">
                            <Star className="w-5 h-5 text-primary fill-primary" />
                            <span className="font-black text-2xl tracking-tighter">{service.rating.toFixed(1)}</span>
                        </div>
                        <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-2">({service.reviews} {t.comparison.reviews})</div>
                    </TableCell>
                  ))}
                </TableRow>
                
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableCell className="font-bold uppercase text-xs tracking-wider text-muted-foreground/60 sticky left-0 bg-card z-10 align-top pt-8 px-8">{t.comparison.strategic}</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-sm text-muted-foreground font-semibold leading-relaxed align-top p-8 border-l border-white/5 italic">
                       &quot;{service.benefits}&quot;
                    </TableCell>
                  ))}
                </TableRow>

                {allFeatures.map(feature => (
                  <TableRow key={feature} className="hover:bg-white/[0.02] border-white/5">
                    <TableCell className="font-bold text-xs uppercase tracking-wider text-muted-foreground/80 sticky left-0 bg-card z-10 align-middle px-8">{feature}</TableCell>
                    {servicesToCompare.map(service => (
                      <TableCell key={service.id} className="text-center align-middle p-6 border-l border-white/5">
                        {service.features.includes(feature) ? (
                          <div className="bg-green-500/10 p-2 rounded-full w-fit mx-auto ring-4 ring-green-500/5 shadow-inner"><CheckCircle className="h-5 w-5 text-green-500" /></div>
                        ) : (
                          <XCircle className="h-5 w-5 text-muted-foreground/10 mx-auto" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                 <TableRow className="hover:bg-transparent border-t border-white/5">
                  <TableCell className="sticky left-0 bg-card z-10 px-8"></TableCell>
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
                        <TableCell key={service.id} className="p-8 align-bottom border-l border-white/5">
                            <div className="flex flex-col gap-4 items-center">
                                <CartControls item={serviceAsCartItem} className="w-full h-14 font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg" />
                                <Button asChild className="w-full font-bold uppercase tracking-widest text-xs h-12 rounded-xl" variant="secondary">
                                    <Link href={`/services/${service.id}`}>
                                        {t.serviceDetail.procurementProfile.secureLifecycle}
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
      <div className="lg:hidden space-y-8">
        <Card className="bg-card/30 border-white/5 rounded-2xl overflow-hidden">
            <CardHeader className="pb-4 bg-muted/20 border-b border-white/5">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{t.cart.inventory}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-white/5">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex items-center gap-5 p-6">
                        <BrandIdentity name={service.seller.name} logoPath={service.logoPath} logoUrl={service.logoUrl} size="sm" className="h-12 w-20 shadow-xl" />
                        <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-base uppercase tracking-tight truncate leading-none">{service.title}</h3>
                            <p className="text-xs font-bold text-primary uppercase tracking-widest truncate mt-2">{service.seller.name}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card className="bg-card/30 border-white/5 rounded-2xl overflow-hidden">
            <CardHeader className="pb-4 bg-muted/20 border-b border-white/5">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{t.comparison.financial}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-white/5">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex justify-between items-center p-6">
                        <span className="font-bold text-xs uppercase tracking-wider truncate pr-4 text-muted-foreground/80">{service.seller.name}</span>
                        <div className="text-right flex-shrink-0">
                            <div className="text-2xl font-black tracking-tighter">${service.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{t.comparison.per} {service.priceModel}</div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
        
        <Card className="bg-card/30 border-white/5 rounded-2xl overflow-hidden">
            <CardHeader className="pb-4 bg-muted/20 border-b border-white/5">
                <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">{t.comparison.sentiment}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-white/5">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex justify-between items-center p-6">
                        <span className="font-bold text-xs uppercase tracking-wider truncate pr-4 text-muted-foreground/80">{service.seller.name}</span>
                        <div className="text-right flex-shrink-0">
                            <div className="flex items-center justify-end gap-2">
                                <Star className="w-4 h-4 text-primary fill-primary" />
                                <span className="font-black text-xl tracking-tighter">{service.rating.toFixed(1)}</span>
                            </div>
                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">({service.reviews} {t.comparison.reviews})</div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 px-4">{t.comparison.capabilityMapping}</h3>
            <div className="grid gap-4">
                {allFeatures.map(feature => (
                    <Card key={feature} className="bg-card/30 border-white/5 overflow-hidden rounded-2xl">
                        <CardHeader className="py-3 px-5 bg-muted/20 border-b border-white/5">
                            <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary/80">{feature}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4">
                            <div className="grid grid-cols-2 gap-3">
                                {servicesToCompare.map(service => (
                                    <div key={service.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-background/40 border border-white/5">
                                        <span className="font-bold text-xs uppercase truncate text-muted-foreground/70">{service.seller.name}</span>
                                        {service.features.includes(feature) ? 
                                            <CheckCircle className="h-4 w-4 text-green-500 shrink-0" /> : 
                                            <XCircle className="h-4 w-4 text-muted-foreground/10 shrink-0" />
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
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60 px-4">{t.comparison.dispatch}</h3>
            <div className="grid gap-6">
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
                        <Card key={service.id} className="bg-card/30 border-white/5 rounded-2xl overflow-hidden shadow-xl">
                            <CardHeader className="py-5 px-6 bg-muted/10 border-b border-white/5">
                                <h4 className="font-bold text-base uppercase tracking-tight truncate text-primary">{service.title}</h4>
                            </CardHeader>
                            <CardContent className="space-y-4 p-6">
                                <CartControls item={serviceAsCartItem} className="w-full h-14 font-bold uppercase text-xs tracking-widest rounded-xl" />
                                <Button asChild variant="outline" className="w-full h-12 font-bold uppercase tracking-widest text-xs border-white/10 rounded-xl">
                                    <Link href={`/services/${service.id}`}>{t.serviceDetail.capabilities}</Link>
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
