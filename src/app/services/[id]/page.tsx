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
    { id: 'rev1', author: 'Alex R.', avatarUrl: 'https://source.unsplash.com/random/100x100/?man,portrait', rating: 5, comment: 'Exceptional service and seamless integration. The team was knowledgeable and supportive throughout the entire process. Highly recommend!', date: '2023-11-01' },
    { id: 'rev2', author: 'Samantha B.', avatarUrl: 'https://source.unsplash.com/random/100x100/?woman,portrait', rating: 4, comment: 'Very happy with the outcome. The solution improved our performance significantly. There were some minor delays in the initial phase, but the team communicated well.', date: '2023-10-22' },
    { id: 'rev3', author: 'David C.', avatarUrl: 'https://source.unsplash.com/random/100x100/?person,portrait', rating: 5, comment: 'A truly professional and top-tier provider. They delivered exactly what was promised, on time and on budget. Will definitely work with them again.', date: '2023-09-15' },
];

function getBrandColor(name: string) {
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
        // In a real app, you would submit this data to a server.
        // For now, we'll just simulate success.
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
    
    // Synchronized Abbreviation Logic
    const initials = useMemo(() => {
        const clean = name.replace(/(Inc\.|Inc|Corp\.|Corp|LLC|Ltd\.|Ltd|Networks|Systems|Solutions|Business|Platform|Services)$/i, '').trim();
        const words = clean.split(/[\s-]+/).filter(w => w.length > 0);
        if (words.length >= 2) return words.map(w => w[0]).join('').toUpperCase().substring(0, 4);
        if (clean.length <= 5) return clean.toUpperCase();
        return clean.substring(0, 4).toUpperCase();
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
                        "font-bold text-white uppercase tracking-tighter",
                        initials.length > 3 ? "text-sm" : "text-xl"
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
