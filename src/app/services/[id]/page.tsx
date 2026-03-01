'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from "next/image";
import Link from "next/link";
import { allGeneratedServices } from "@/lib/providers";
import { notFound, useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Briefcase, DollarSign, MessageSquare, Send, ArrowRight, LayoutGrid, CheckCircle2, Loader2 } from "lucide-react";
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
                <p className="font-medium mb-2 text-sm uppercase tracking-widest text-muted-foreground">Your Rating</p>
                <StarRating rating={rating} onRatingChange={setRating} />
             </div>
             <div>
                <p className="font-medium mb-2 text-sm uppercase tracking-widest text-muted-foreground">Your Review</p>
                <Textarea 
                    placeholder="Share your experience with this service..." 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    className="bg-card/50"
                />
             </div>
            <Button type="submit" className="font-black uppercase tracking-widest text-[10px] h-10 px-6">
                <Send className="mr-2 h-3.5 w-3.5" />
                Submit Review
            </Button>
        </form>
    );
}

function SellerAvatar({ url, name }: { url?: string, name: string }) {
    const [hasError, setHasError] = useState(false);
    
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

  const otherServicesFromSeller = useMemo(() => {
      if (!service) return [];
      return allGeneratedServices.filter(s => s.seller.name === service.seller.name && s.id !== service.id).slice(0, 4);
  }, [service]);

  if (!isClient || !service) {
    return <div className="max-w-6xl mx-auto py-12 flex justify-center"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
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
    <div className="max-w-6xl mx-auto pb-24">
      <BackButton />
      
      <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Main Content */}
        <div className="md:col-span-8 space-y-12">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border shadow-2xl">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover"
              data-ai-hint={service.imageHint}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div className="space-y-2">
                    <Badge className="bg-primary hover:bg-primary text-[10px] font-black uppercase tracking-widest px-3 h-6 border-none">{service.category}</Badge>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white uppercase italic">{service.title}</h1>
                </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-xl">
                    <LayoutGrid className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-black uppercase italic tracking-tight">Solution Capabilities</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-white/5 shadow-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm font-medium text-muted-foreground">{feature}</span>
                    </div>
                ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-black uppercase italic tracking-tight">Strategic Context</h2>
            <div className="text-muted-foreground leading-relaxed space-y-4 prose prose-sm max-w-none text-base">
              {service.description.split('\n\n').map((paragraph, index) => (
                <p key={index} className="font-medium">{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="bg-muted/20 p-8 rounded-3xl border border-white/5">
            <h2 className="text-xl font-black uppercase italic tracking-tight mb-4">Market Benefit</h2>
             <p className="text-muted-foreground text-lg italic leading-relaxed">&quot;{service.benefits}&quot;</p>
          </div>

          {/* Other Services by Provider */}
          {otherServicesFromSeller.length > 0 && (
              <div className="space-y-6 pt-8">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                      <h2 className="text-xl font-black uppercase italic tracking-tight">More from {service.seller.name}</h2>
                      <Button asChild variant="link" className="text-xs font-black uppercase tracking-widest text-primary">
                          <Link href={`/commerce?q=${encodeURIComponent(service.seller.name)}`}>View Full Portfolio &rarr;</Link>
                      </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                      {otherServicesFromSeller.map(s => (
                          <Link key={s.id} href={`/services/${s.id}`}>
                              <Card className="hover:bg-accent/50 transition-colors border-none shadow-md bg-card/50 overflow-hidden group">
                                  <div className="relative h-24 w-full">
                                      <Image src={s.imageUrl} alt={s.title} fill className="object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
                                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                                      <div className="absolute bottom-2 left-3">
                                          <Badge variant="outline" className="text-[8px] h-4 font-black uppercase tracking-widest bg-background/80 border-primary/20 text-primary">{s.category}</Badge>
                                      </div>
                                  </div>
                                  <CardContent className="p-4 pt-2">
                                      <h3 className="font-bold text-sm line-clamp-1 group-hover:text-primary transition-colors">{s.title}</h3>
                                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mt-1">${s.price.toLocaleString()} / {s.priceModel}</p>
                                  </CardContent>
                              </Card>
                          </Link>
                      ))}
                  </div>
              </div>
          )}

          <Separator className="opacity-50" />
            
          <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-black uppercase italic tracking-tight">Market Sentiment</h2>
                <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span className="text-sm font-black text-primary">{service.rating.toFixed(1)} / 5.0</span>
                </div>
            </div>
            <div className="grid gap-6">
                {mockReviews.map((review) => (
                    <Card key={review.id} className="border-none shadow-xl bg-card/30 backdrop-blur-sm overflow-hidden">
                        <CardHeader className="flex flex-row items-center gap-4 pb-4">
                            <Avatar className="h-10 w-10 border-2 border-primary/20 shadow-md">
                                <AvatarImage src={review.avatarUrl} alt={review.author} />
                                <AvatarFallback className="font-bold">{getInitials(review.author)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <p className="font-black text-sm uppercase tracking-tight">{review.author}</p>
                                    <StarRating rating={review.rating} readOnly />
                                </div>
                                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground leading-relaxed italic">&quot;{review.comment}&quot;</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>

          <Card className="border-none shadow-2xl bg-card/50">
            <CardHeader>
                <CardTitle className="text-lg font-black uppercase italic tracking-tight">Submit Performance Record</CardTitle>
                <CardDescription className="text-xs font-medium">Verified customer feedback contributes to provider scoring.</CardDescription>
            </CardHeader>
            <CardContent>
                <ReviewForm />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="md:col-span-4 space-y-6 sticky top-24">
          <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-xl overflow-hidden">
            <div className="bg-primary h-1 w-full" />
            <CardHeader>
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Ecosystem Partner</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <SellerAvatar url={service.logoUrl} name={service.seller.name} />
                <div className="min-w-0">
                  <p className="font-black text-xl uppercase italic tracking-tighter leading-tight">{service.seller.name}</p>
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mt-1">Verified Pro Seller</p>
                </div>
              </div>
              <Button variant="outline" className="w-full h-12 font-black uppercase tracking-widest text-[10px] border-primary/20 hover:bg-primary/5 text-primary" asChild>
                <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Chat with Consultant
                </Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-xl overflow-hidden ring-2 ring-primary/20">
            <CardHeader className="bg-muted/30">
              <CardTitle className="text-xs font-black uppercase tracking-[0.2em]">Procurement Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Contract Unit</span>
                <div className="text-right">
                    <div className="text-3xl font-black tracking-tighter">
                        {service.price > 0 ? `$${service.price.toLocaleString()}` : "Custom Quote"}
                    </div>
                    <p className="text-[9px] font-black text-primary uppercase tracking-widest">per {service.priceModel}</p>
                </div>
              </div>
              
              <Separator className="bg-white/5" />
              
              <ul className="space-y-3">
                  {[
                      { icon: Briefcase, text: "Enterprise Tier Architecture" },
                      { icon: DollarSign, text: "Transparent Global Billing" },
                      { icon: Star, text: "99.99% Performance Guarantee" }
                  ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-wider text-muted-foreground/80">
                          <item.icon className="w-3.5 h-3.5 text-primary"/>
                          {item.text}
                      </li>
                  ))}
              </ul>

               <div className="flex flex-col gap-3 pt-4">
                {service.price > 0 ? (
                  <>
                    <CartControls item={serviceAsCartItem} className="h-12 w-full font-black uppercase tracking-widest" />
                    <Button size="lg" className="w-full h-14 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary/20" onClick={handleInitiateRequest}>
                        Initiate Service Request <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <Button size="lg" className="w-full h-14 font-black uppercase tracking-widest text-xs" asChild>
                    <Link href="/contact">
                      Contact Sales Desk <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 p-4 justify-center">
                <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest flex items-center gap-2">
                    <Star className="h-2.5 w-2.5" /> Secure Procurement Lifecycle
                </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
