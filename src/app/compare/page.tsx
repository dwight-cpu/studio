'use client';

import React, { Suspense } from 'react';
import Image from "next/image";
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
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

function ServiceLogo({ path, name }: { path: string, name: string }) {
    const url = useStorageUrl(path);
    return (
        <div className="relative h-16 w-32 flex items-center justify-center bg-white border rounded-md p-2">
            {url ? (
                <Image
                    src={url}
                    alt={name}
                    width={128}
                    height={64}
                    className="object-contain"
                />
            ) : (
                 <div className="text-center font-bold text-primary p-1 truncate">{name}</div>
            )}
        </div>
    );
}

function MobileServiceLogo({ path, name }: { path: string, name: string }) {
    const url = useStorageUrl(path);
    return (
        <div className="relative h-12 w-20 flex-shrink-0 flex items-center justify-center bg-white border rounded-md p-1">
            {url ? (
                <Image
                    src={url}
                    alt={name}
                    width={80}
                    height={48}
                    className="object-contain"
                />
            ) : (
                 <div className="text-center font-bold text-primary p-1 truncate text-xs">{name}</div>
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
      <div className="text-center">
        <h2 className="text-2xl font-bold">No services selected for comparison.</h2>
        <p className="text-muted-foreground mt-2">Please go back to the services page and select at least one service to compare.</p>
         <Button asChild className="mt-4">
          <Link href="/services">
            <ArrowRight className="mr-2 h-4 w-4" /> Back to Services
          </Link>
        </Button>
      </div>
    );
  }

  const allFeatures = getAllFeatures(servicesToCompare);

  return (
    <div className="flex flex-col gap-8">
      <BackButton />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Service Comparison</h1>
        <p className="text-muted-foreground mt-1">
          Comparing {servicesToCompare.length} services from the &quot;{servicesToCompare[0].category}&quot; category.
        </p>
      </div>

      {/* --- Desktop Table View --- */}
      <Card className="hidden md:block">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="min-w-full divide-y divide-border table-fixed">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px] font-semibold text-lg sticky left-0 bg-background z-10">Features</TableHead>
                  {servicesToCompare.map(service => (
                    <TableHead key={service.id} className="w-64 p-4 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <ServiceLogo path={service.logoPath} name={service.seller.name} />
                        <div className="h-24 flex flex-col justify-start items-center">
                          <h3 className="font-bold text-foreground text-base">{service.title}</h3>
                          <p className="text-muted-foreground text-sm mt-1">{service.seller.name}</p>
                        </div>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-border">
                <TableRow>
                  <TableCell className="font-semibold sticky left-0 bg-background z-10 align-middle">Pricing</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-center align-middle">
                      <div className="text-2xl font-bold">${service.price.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">per month</div>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell className="font-semibold sticky left-0 bg-background z-10 align-middle">Rating</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-center align-middle">
                       <div className="flex items-center justify-center gap-1">
                            <Star className="w-5 h-5 text-primary fill-primary" />
                            <span className="font-bold text-lg">{service.rating.toFixed(1)}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">({service.reviews} reviews)</div>
                    </TableCell>
                  ))}
                </TableRow>
                
                <TableRow>
                  <TableCell className="font-semibold sticky left-0 bg-background z-10 align-top pt-4">Benefits</TableCell>
                  {servicesToCompare.map(service => (
                    <TableCell key={service.id} className="text-sm text-muted-foreground align-top p-4">
                       {service.benefits}
                    </TableCell>
                  ))}
                </TableRow>

                {allFeatures.map(feature => (
                  <TableRow key={feature}>
                    <TableCell className="font-semibold sticky left-0 bg-background z-10 align-middle">{feature}</TableCell>
                    {servicesToCompare.map(service => (
                      <TableCell key={service.id} className="text-center align-middle">
                        {service.features.includes(feature) ? (
                          <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                        ) : (
                          <XCircle className="h-6 w-6 text-muted-foreground/50 mx-auto" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                 <TableRow>
                  <TableCell className="sticky left-0 bg-background z-10"></TableCell>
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
                        <TableCell key={service.id} className="p-4 align-bottom">
                            <div className="flex flex-col gap-2 items-center">
                                <CartControls item={serviceAsCartItem} />
                                <Button asChild className="w-full" size="sm" variant="outline">
                                    <Link href={`/services/${service.id}`}>
                                        View Details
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
      <div className="md:hidden space-y-6">
        <Card>
            <CardHeader><CardTitle>Services</CardTitle></CardHeader>
            <CardContent className="space-y-4 divide-y">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex items-center gap-3 pt-4 first:pt-0">
                        <MobileServiceLogo path={service.logoPath} name={service.seller.name} />
                        <div className="min-w-0 flex-1">
                            <h3 className="font-semibold truncate">{service.title}</h3>
                            <p className="text-sm text-muted-foreground truncate">{service.seller.name}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Pricing</CardTitle></CardHeader>
            <CardContent className="space-y-3 divide-y">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex justify-between items-center pt-3 first:pt-0">
                        <span className="font-medium truncate pr-4">{service.title}</span>
                        <div className="text-right flex-shrink-0">
                            <div className="text-lg font-bold">${service.price.toLocaleString()}</div>
                            <div className="text-xs text-muted-foreground">per month</div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader><CardTitle>Rating</CardTitle></CardHeader>
            <CardContent className="space-y-3 divide-y">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="flex justify-between items-center pt-3 first:pt-0">
                        <span className="font-medium truncate pr-4">{service.title}</span>
                        <div className="text-right flex-shrink-0">
                            <div className="flex items-center justify-end gap-1">
                                <Star className="w-5 h-5 text-primary fill-primary" />
                                <span className="font-bold text-lg">{service.rating.toFixed(1)}</span>
                            </div>
                            <div className="text-xs text-muted-foreground">({service.reviews} reviews)</div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Benefits</CardTitle></CardHeader>
            <CardContent className="space-y-4 divide-y">
                {servicesToCompare.map(service => (
                    <div key={service.id} className="pt-4 first:pt-0">
                        <h4 className="font-semibold mb-1 truncate">{service.title}</h4>
                        <p className="text-sm text-muted-foreground">{service.benefits}</p>
                    </div>
                ))}
            </CardContent>
        </Card>

        {allFeatures.map(feature => (
            <Card key={feature}>
                <CardHeader><CardTitle className="text-base">{feature}</CardTitle></CardHeader>
                <CardContent className="space-y-3 divide-y">
                    {servicesToCompare.map(service => (
                        <div key={service.id} className="flex justify-between items-center pt-3 first:pt-0">
                            <span className="font-medium text-sm truncate pr-4">{service.title}</span>
                            {service.features.includes(feature) ? 
                                <CheckCircle className="h-5 w-5 text-green-500" /> : 
                                <XCircle className="h-5 w-5 text-muted-foreground/50" />
                            }
                        </div>
                    ))}
                </CardContent>
            </Card>
        ))}

        <Card>
            <CardHeader><CardTitle>Actions</CardTitle></CardHeader>
            <CardContent className="space-y-6 divide-y">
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
                        <div key={service.id} className="pt-6 first:pt-0">
                            <h4 className="font-semibold mb-3 truncate">{service.title}</h4>
                            <div className="flex flex-col gap-2">
                                <CartControls item={serviceAsCartItem} />
                                <Button asChild variant="outline">
                                    <Link href={`/services/${service.id}`}>View Details</Link>
                                </Button>
                            </div>
                        </div>
                    )
                })}
            </CardContent>
        </Card>
      </div>

    </div>
  );
}


export default function ComparePage() {
    return (
        <Suspense fallback={
          <div className="flex h-[80vh] w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        }>
            <ComparePageContent />
        </Suspense>
    );
}
