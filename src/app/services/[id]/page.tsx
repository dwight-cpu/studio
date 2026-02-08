
'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import { allGeneratedServices } from "@/lib/providers";
import { notFound, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Briefcase, DollarSign, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/back-button";
import type { Service } from '@/lib/types';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';
import { useStorageUrl } from '@/hooks/use-storage-url';

function ServiceImage({ path, name }: { path: string | null | undefined, name: string }) {
    const url = useStorageUrl(path);
    return (
        <div className="flex items-center justify-center h-full w-full bg-white p-4">
        {url ? (
             <Image
                src={url}
                alt={name}
                width={250}
                height={125}
                className="object-contain"
            />
        ) : (
            <div className="text-center text-3xl font-bold text-primary p-4 truncate">{name.split(' ')[0]}</div>
        )}
        </div>
    );
}

function SellerAvatar({ path, name }: { path: string | null | undefined, name: string }) {
    const url = useStorageUrl(path);
    return (
        <Avatar className="h-16 w-16 border-2">
            {url ? (
                <AvatarImage src={url} alt={name} />
            ) : (
                <AvatarFallback className="text-xl font-bold bg-muted text-primary">{getInitials(name)}</AvatarFallback>
            )}
        </Avatar>
    );
}


const getInitials = (name: string) => {
    if (!name) return "";
    return name.split(' ').map(n => n[0]).join('');
};

export default function ServiceDetailPage() {
  const params = useParams();
  const [service, setService] = useState<Service | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const services = allGeneratedServices;
    const foundService = services.find((s) => s.id === params.id);

    if (foundService) {
      setService(foundService);
    } else {
      // Defer notFound call to client-side to avoid issues
      if (typeof window !== 'undefined') {
        notFound();
      }
    }
  }, [params.id]);

  if (!isClient || !service) {
    // Render a skeleton or loading state on the server and initial client render
    return <div className="max-w-6xl mx-auto">Loading...</div>;
  }

  const contractUrl = new URLSearchParams({
    id: service.id,
    name: service.title,
    provider: service.seller.name,
    price: service.price.toString(),
    quantity: '1',
  });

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
    <div className="max-w-6xl mx-auto">
      <BackButton />
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2 space-y-8">
          <div className="relative w-full h-48 rounded-lg overflow-hidden border flex items-center justify-center">
            <ServiceImage path={service.logoPath} name={service.seller.name} />
          </div>
          <div>
            <Badge variant="outline">{service.category}</Badge>
            <h1 className="text-3xl font-bold tracking-tight mt-2">{service.title}</h1>
            <div className="flex items-center gap-2 mt-2 text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="font-bold text-foreground">{service.rating.toFixed(1)}</span>
                <span>({service.reviews} reviews)</span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Service Description</h2>
            <div className="mt-2 text-muted-foreground leading-relaxed space-y-4 prose prose-sm max-w-full">
              {service.description.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
           <div>
            <h2 className="text-xl font-semibold">Features</h2>
             <ul className="mt-2 text-muted-foreground leading-relaxed space-y-2 list-disc list-inside">
                {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                ))}
            </ul>
          </div>
           <div>
            <h2 className="text-xl font-semibold">Key Benefits</h2>
             <p className="mt-2 text-muted-foreground leading-relaxed">{service.benefits}</p>
          </div>
        </div>

        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seller Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <SellerAvatar path={service.seller.avatarPath} name={service.seller.name} />
                <div>
                  <p className="font-bold text-lg">{service.seller.name}</p>
                  <p className="text-sm text-muted-foreground">Pro Seller</p>
                </div>
              </div>
              <Button variant="secondary" className="w-full" asChild>
                <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Contact Seller
                </Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-2xl font-bold">
                <span>Price</span>
                <span>{service.price > 0 ? `$${service.price.toLocaleString()}` : "Contact Us"}</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-center"><Briefcase className="w-4 h-4 mr-2 text-primary"/>Standard package</li>
                  <li className="flex items-center"><DollarSign className="w-4 h-4 mr-2 text-primary"/>One-time payment</li>
              </ul>
               <div className="flex flex-col gap-2">
                {service.price > 0 ? (
                  <>
                    <CartControls item={serviceAsCartItem} />
                    <Button size="lg" className="w-full" asChild>
                      <Link href={`/contract?${contractUrl.toString()}`}>
                          Initiate Service Request
                      </Link>
                    </Button>
                  </>
                ) : (
                  <Button size="lg" className="w-full" asChild>
                    <Link href="/contact">
                      Contact Sales
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
