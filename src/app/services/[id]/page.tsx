'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from "next/image";
import Link from "next/link";
import { allGeneratedServices } from "@/lib/providers";
import { notFound, useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Briefcase, DollarSign, MessageSquare, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/back-button";
import type { Service, Review } from '@/lib/types';
import { CartControls } from '@/components/cart-controls';
import { useCart, type CartItem } from '@/context/cart-context';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

// --- MOCK DATA ---
const mockReviews: Review[] = [
    { id: 'rev1', author: 'Alex R.', avatarUrl: 'https://picsum.photos/seed/alex/100/100', rating: 5, comment: 'Exceptional service and seamless integration. The team was knowledgeable and supportive throughout the entire process. Highly recommend!', date: '2023-11-01' },
    { id: 'rev2', author: 'Samantha B.', avatarUrl: 'https://picsum.photos/seed/samantha/100/100', rating: 4, comment: 'Very happy with the outcome. The solution improved our performance significantly. There were some minor delays in the initial phase, but the team communicated well.', date: '2023-10-22' },
    { id: 'rev3', author: 'David C.', avatarUrl: 'https://picsum.photos/seed/david/100/100', rating: 5, comment: 'A truly professional and top-tier provider. They delivered exactly what was promised, on time and on budget. Will definitely work with them again.', date: '2023-09-15' },
];

/**
 * Standardized Brand Identity Mapping for the Letnix Platform.
 */
const brandColorMap: Record<string, string> = {
    'verizon': 'linear-gradient(135deg, #FF0000, #CD0000)',
    't-mobile': 'linear-gradient(135deg, #E20074, #B1005C)',
    'cisco': 'linear-gradient(135deg, #00BCEB, #0096C1)',
    'microsoft': 'linear-gradient(135deg, #00A4EF, #0078D7)',
    'amazon': 'linear-gradient(135deg, #FF9900, #E47911)',
    'aws': 'linear-gradient(135deg, #FF9900, #E47911)',
    'google': 'linear-gradient(135deg, #4285F4, #34A853)',
    'crowdstrike': 'linear-gradient(135deg, #FF0000, #000000)',
    'palo alto': 'linear-gradient(135deg, #00ADEF, #008BCE)',
    'equinix': 'linear-gradient(135deg, #E31B23, #0054A6)',
    'at&t': 'linear-gradient(135deg, #00A8E0, #007EB3)',
    'comcast': 'linear-gradient(135deg, #E30613, #00529B)',
    'ringcentral': 'linear-gradient(135deg, #0073AE, #FF8B01)',
    'zscaler': 'linear-gradient(135deg, #0072C6, #005A9E)',
    'fortinet': 'linear-gradient(135deg, #ED1C24, #C1121C)',
    'checkpoint': 'linear-gradient(135deg, #CC0000, #990000)',
    'deloitte': 'linear-gradient(135deg, #86BC25, #628D19)',
    'pwc': 'linear-gradient(135deg, #D04A02, #EB8C00)',
    'ey': 'linear-gradient(135deg, #FFE600, #FFDB00)',
    'kpmg': 'linear-gradient(135deg, #00338D, #005EB8)',
    'nice': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'genesys': 'linear-gradient(135deg, #FF4F19, #E33600)',
    'talkdesk': 'linear-gradient(135deg, #4B0082, #3A006D)',
    'five9': 'linear-gradient(135deg, #00AEEF, #0087BD)',
    'salesforce': 'linear-gradient(135deg, #00A1E0, #0070D2)',
    'hubspot': 'linear-gradient(135deg, #FF7A59, #FF5C35)',
    'zoom': 'linear-gradient(135deg, #2D8CFF, #0B5FFF)',
};

function getBrandColor(name: string) {
    const lowerName = name.toLowerCase();
    for (const [brand, color] of Object.entries(brandColorMap)) {
        if (lowerName.includes(brand)) return color;
    }
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = Math.abs(hash % 360);
    return `linear-gradient(135deg, hsl(${h}, 70%, 45%), hsl(${(h + 40) % 360}, 70%, 35%))`;
}

function StarRating({ rating, onRatingChange, readOnly = false }: { rating: number, onRatingChange?: (newRating: number) => void, readOnly?: boolean }) {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={readOnly}
                    onClick={() => onRatingChange?.(star)}
                    className={`transition-colors ${readOnly ? 'cursor-default' : 'hover:text-primary'}`}
                >
                    <Star className={`h-5 w-5 ${star <= rating ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
                </button>
            ))}
        </div>
    );
}

function ReviewForm() {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) {
            toast({ variant: 'destructive', title: 'Rating Required', description: 'Please select a star rating.' });
            return;
        }
        if (comment.length < 10) {
            toast({ variant: 'destructive', title: 'Comment Too Short', description: 'Please provide a more detailed comment.' });
            return;
        }
        toast({ title: 'Review Submitted', description: 'Thank you for your feedback!' });
        setRating(0);
        setComment('');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             <div>
                <p className="font-medium mb-2">Your Rating</p>
                <StarRating rating={rating} onRatingChange={setRating} />
             </div>
             <div>
                <p className="font-medium mb-2">Your Review</p>
                <Textarea 
                    placeholder="Share your experience with this service..." 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                />
             </div>
            <Button type="submit">
                <Send className="mr-2 h-4 w-4" />
                Submit Review
            </Button>
        </form>
    );
}

function SellerAvatar({ url, name }: { url?: string, name: string }) {
    const [hasError, setHasError] = useState(false);
    
    // Intelligent Brand Stamp logic (Up to 8 characters)
    const initials = useMemo(() => {
        const clean = name.replace(/(Inc\.|Inc|Corp\.|Corp|LLC|Ltd\.|Ltd|Networks|Systems|Solutions|Business|Platform|Services)$/i, '').trim();
        if (clean.length <= 8) return clean.toUpperCase();
        
        const words = clean.split(/[\s-]+/).filter(w => w.length > 0);
        if (words.length >= 2) {
            const abbr = words.map(w => w[0]).join('').toUpperCase();
            if (abbr.length >= 2) return abbr.substring(0, 8);
        }
        return clean.substring(0, 8).toUpperCase();
    }, [name]);

    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    return (
        <Avatar className="h-16 w-16 border-2 bg-white shadow-sm overflow-hidden">
            {url && !hasError ? (
                <AvatarImage 
                    src={url} 
                    alt={name} 
                    className="object-contain p-1" 
                    onError={() => setHasError(true)}
                />
            ) : (
                <AvatarFallback 
                    className={cn(
                        "font-black text-white uppercase tracking-tighter text-center leading-none px-1 h-full w-full flex items-center justify-center",
                        initials.length > 6 ? "text-[8px]" : initials.length > 4 ? "text-[10px]" : "text-[14px]"
                    )}
                    style={{ background: brandGradient }}
                >
                    {initials}
                </AvatarFallback>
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
  const { addToCart, isItemInCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    const services = allGeneratedServices;
    const foundService = services.find((s) => s.id === params.id);

    if (foundService) {
      setService(foundService);
    } else {
      if (typeof window !== 'undefined') {
        notFound();
      }
    }
  }, [params.id]);

  if (!isClient || !service) {
    return <div className="max-w-6xl mx-auto">Loading...</div>;
  }

  const serviceAsCartItem: CartItem = {
      id: service.id,
      name: service.title,
      provider: service.seller.name,
      price: service.price,
      quantity: 1,
      logoPath: service.logoUrl || service.logoPath,
      logoHint: service.logoHint,
  };

  const handleInitiateRequest = () => {
    if (!isItemInCart(serviceAsCartItem.id)) {
      addToCart(serviceAsCartItem);
    }
    router.push('/commerce/summary');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <BackButton />
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2 space-y-8">
          <div className="relative w-full h-64 rounded-lg overflow-hidden border">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.imageHint}
            />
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

          <Separator />
            
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Customer Reviews</h2>
            <div className="space-y-6">
                {mockReviews.map((review) => (
                    <div key={review.id} className="flex gap-4">
                        <Avatar>
                            <AvatarImage src={review.avatarUrl} alt={review.author} />
                            <AvatarFallback>{getInitials(review.author)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <p className="font-semibold">{review.author}</p>
                                <StarRating rating={review.rating} readOnly />
                            </div>
                            <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            <p className="text-sm mt-2">{review.comment}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>

          <Separator />

           <div className="space-y-6">
            <h2 className="text-xl font-semibold">Leave a Review</h2>
            <ReviewForm />
          </div>

        </div>

        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seller Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <SellerAvatar url={service.logoUrl} name={service.seller.name} />
                <div>
                  <p className="font-bold text-lg">{service.seller.name}</p>
                  <p className="text-sm text-muted-foreground">Pro Seller</p>
                </div>
              </div>
              <Button variant="secondary" className="w-full" asChild>
                <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Chat with Seller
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
                    <Button size="lg" className="w-full" onClick={handleInitiateRequest}>
                        Initiate Service Request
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
