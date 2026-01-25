
'use client';

import React, { Suspense } from 'react';
import Image from "next/image";
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { allGeneratedServices } from '@/lib/providers';
import type { Service } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, CheckCircle, ArrowRight } from 'lucide-react';
import { BackButton } from '@/components/back-button';
import { Separator } from '@/components/ui/separator';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Skeleton } from '@/components/ui/skeleton';

function ServiceLogo({ path, name }: { path: string, name: string }) {
    const url = useStorageUrl(path);
    if (!url) return <Skeleton className="h-full w-full rounded-md" />;
    return (
        <Image
            src={url}
            alt={name}
            width={200}
            height={100}
            className="rounded-md object-contain"
        />
    );
}

function ComparisonCard({ service }: { service: Service }) {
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
    <Card className="flex flex-col">
      <CardHeader className="text-center">
        <div className="relative h-20 w-full mb-4">
            <ServiceLogo path={service.logoPath} name={service.title} />
        </div>
        <CardTitle className="text-xl h-12 line-clamp-2">{service.title}</CardTitle>
        <CardDescription>{service.seller.name}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-6">
        <div className="text-center">
            <p className="text-3xl font-bold">${service.price.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">per month</p>
        </div>
        <Separator />
        <div className="space-y-4">
            <h4 className="font-semibold text-center text-primary">Key Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
                {service.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 shrink-0" />
                    <span>{feature}</span>
                </li>
                ))}
            </ul>
        </div>
        <Separator />
         <div className="space-y-4">
            <h4 className="font-semibold text-center text-primary">Core Benefits</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{service.benefits}</p>
        </div>
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <div className="flex items-center gap-1 text-xs">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="font-bold">{service.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({service.reviews} reviews)</span>
        </div>
        <div className="w-full flex flex-col items-center gap-2">
            <CartControls item={serviceAsCartItem} />
            <Button asChild className="w-full" size="sm" variant="outline">
                <Link href={`/services/${service.id}`}>
                    View Details
                </Link>
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}


function ComparePageContent() {
  const searchParams = useSearchParams();
  const ids = searchParams.get('ids')?.split(',') || [];
  const servicesToCompare = allGeneratedServices.filter(service => ids.includes(service.id));

  if (servicesToCompare.length === 0) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">No services selected for comparison.</h2>
        <p className="text-muted-foreground mt-2">Please go back to the services page and select at least two services to compare.</p>
         <Button asChild className="mt-4">
          <Link href="/services">
            <ArrowRight className="mr-2 h-4 w-4" /> Back to Services
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <BackButton />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Service Comparison</h1>
        <p className="text-muted-foreground mt-1">
          Comparing {servicesToCompare.length} services from the &quot;{servicesToCompare[0].category}&quot; category.
        </p>
      </div>
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${servicesToCompare.length > 3 ? 3 : servicesToCompare.length} xl:grid-cols-${servicesToCompare.length > 4 ? 4 : servicesToCompare.length} gap-6`}>
        {servicesToCompare.map(service => (
          <ComparisonCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}


export default function ComparePage() {
    return (
        <Suspense fallback={<div>Loading comparison...</div>}>
            <ComparePageContent />
        </Suspense>
    )
}
