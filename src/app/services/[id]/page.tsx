'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from "next/image";
import Link from "next/link";
import { allGeneratedServices, buildDynamicService, slugify } from "@/lib/providers";
import { notFound, useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Briefcase, DollarSign, MessageSquare, Send, ArrowRight, LayoutGrid, CheckCircle2, Loader2, ShieldCheck, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/back-button";
import type { Service, Review } from '@/lib/types';
import { CartControls } from '@/components/cart-controls';
import { useCart, type CartItem } from '@/context/cart-context';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { BrandIdentity } from '@/components/brand-identity';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useFirestore, useCollection, useMemoFirebase, useMetadata } from '@/firebase';
import { collection } from 'firebase/firestore';

const mockReviews: Review[] = [
    { id: 'rev1', author: 'Alex R.', avatarUrl: 'https://picsum.photos/seed/alex/100/100', rating: 5, comment: 'Exceptional service and seamless integration. The team was knowledgeable and supportive throughout the entire process. Highly recommend!', date: '2023-11-01' },
    { id: 'rev2', author: 'Samantha B.', avatarUrl: 'https://picsum.photos/seed/samantha/100/100', rating: 4, comment: 'Very happy with the outcome. The solution improved our performance significantly. There were some minor delays in the initial phase, but the team communicated well.', date: '2023-10-22' },
    { id: 'rev3', author: 'David C.', authorAvatarUrl: 'https://picsum.photos/seed/david/100/100', rating: 5, comment: 'A truly professional and top-tier provider. They delivered exactly what was promised, on time and on budget. Will definitely work with them again.', date: '2023-09-15' },
];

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
                    <Star className={`h-4 w-4 ${star <= rating ? 'text-primary fill-primary' : 'text-muted-foreground/30'}`} />
                </button>
            ))}
        </div>
    );
}

function ReviewForm() {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const { toast } = useToast();
    const { language } = useLanguage();
    const t = translations[language];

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
        <form onSubmit={handleSubmit} className="space-y-6">
             <div className="space-y-2">
                <p className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">{t.serviceDetail.reviewForm.selectRating}</p>
                <StarRating rating={rating} onRatingChange={setRating} />
             </div>
             <div className="space-y-2">
                <p className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">{t.serviceDetail.reviewForm.feedback}</p>
                <Textarea 
                    placeholder={t.serviceDetail.reviewForm.placeholder} 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    className="bg-card/50 text-sm font-medium resize-none leading-relaxed"
                />
             </div>
            <Button type="submit" className="font-black uppercase tracking-widest text-xs h-11 px-8 shadow-lg shadow-primary/20">
                <Send className="mr-2 h-3.5 w-3.5" />
                {t.serviceDetail.reviewForm.submit}
            </Button>
        </form>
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
  const { language } = useLanguage();
  const t = translations[language];
  const firestore = useFirestore();
  const { companyIdentities } = useMetadata();

  // Map custom identities for high-fidelity logo resolution
  const identityMap = useMemo(() => {
      const map = new Map<string, string>();
      companyIdentities?.forEach(id => {
          if (id.customLogoUrl) map.set(id.id, id.customLogoUrl);
      });
      return map;
  }, [companyIdentities]);

  // Fetch dynamic categories to support viewing details of added partners
  const dynamicTaxonomyQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'dynamicCategories') : null), [firestore]);
  const { data: dynamicTaxonomy, isLoading: isTaxonomyLoading } = useCollection<{ name: string, companies: string | string[] }>(dynamicTaxonomyQuery);

  useEffect(() => {
    setIsClient(true);
    
    // 1. Check static registry first
    const services = allGeneratedServices;
    let foundService = services.find((s) => s.id === params.id);

    // 2. If not found, check dynamic registry (once taxonomy is loaded)
    if (!foundService && dynamicTaxonomy) {
        dynamicTaxonomy.forEach(cat => {
            const companyList = Array.isArray(cat.companies) 
                ? cat.companies 
                : cat.companies.split(',').map(c => c.trim()).filter(c => c.length > 0);
            
            companyList.forEach((companyName, index) => {
                const dynamicSvc = buildDynamicService(cat.name, companyName, index);
                if (dynamicSvc.id === params.id) {
                    foundService = dynamicSvc;
                }
            });
        });
    }

    if (foundService) {
      setService(foundService);
    }
  }, [params.id, dynamicTaxonomy]);

  const otherServicesFromSeller = useMemo(() => {
      if (!service) return [];
      return allGeneratedServices.filter(s => s.seller.name === service.seller.name && s.id !== service.id).slice(0, 4);
  }, [service]);

  if (!isClient || (isTaxonomyLoading && !service)) {
    return <div className="max-w-6xl auto py-12 flex justify-center"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
  }

  // Final fallback if taxonomy loaded and still no service
  if (!service && !isTaxonomyLoading) {
      return (
          <div className="max-w-xl mx-auto py-32 text-center space-y-8">
              <div className="bg-primary/10 p-10 rounded-full w-fit mx-auto ring-8 ring-primary/5">
                  <Info className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-4xl font-black uppercase italic tracking-tighter">Route Not Found</h1>
              <p className="text-muted-foreground font-medium">The specific technical profile you are looking for is currently offline.</p>
              <Button asChild className="h-12 px-10 font-bold uppercase tracking-widest text-xs shadow-lg">
                  <Link href="/commerce">Explore Marketplace</Link>
              </Button>
          </div>
      )
  }

  if (!service) return null;

  const serviceAsCartItem: CartItem = {
      id: service.id,
      name: service.title,
      provider: service.seller.name,
      price: service.price,
      quantity: 1,
      logoPath: service.logoPath,
      logoHint: service.logoHint,
  };

  const handleInitiateRequest = () => {
    if (!isItemInCart(serviceAsCartItem.id)) {
      addToCart(serviceAsCartItem);
    }
    router.push('/commerce/summary');
  };

  const currentCustomLogo = identityMap.get(slugify(service.seller.name));

  return (
    <div className="max-w-6xl mx-auto pb-24 px-4 sm:px-0">
      <BackButton />
      
      <div className="grid md:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Main Content */}
        <div className="md:col-span-8 space-y-12">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/5 shadow-2xl group">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              data-ai-hint={service.imageHint}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 space-y-3">
                <Badge className="bg-primary hover:bg-primary text-[10px] font-bold uppercase tracking-[0.2em] px-4 h-7 border-none shadow-xl">
                    {service.category}
                </Badge>
                <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tight text-white uppercase italic leading-tight drop-shadow-2xl break-words">
                    {service.title}
                </h1>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-2.5 rounded-2xl shadow-inner">
                    <LayoutGrid className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-black font-headline uppercase italic tracking-tight">{t.serviceDetail.capabilities}</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
                {service.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-white/5 shadow-sm hover:border-primary/20 transition-colors group">
                        <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-semibold text-muted-foreground leading-snug">{feature}</span>
                    </div>
                ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-black font-headline uppercase italic tracking-tight">{t.serviceDetail.strategicContext}</h2>
            <div className="text-muted-foreground leading-relaxed space-y-6 max-w-none text-base font-medium italic border-l-2 border-primary/20 pl-6">
              {service.description.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="bg-muted/20 p-10 rounded-[2rem] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <ShieldCheck className="h-32 w-32 text-primary" />
            </div>
            <h2 className="text-xl font-black font-headline uppercase italic tracking-tight mb-6 flex items-center gap-2">
                <Star className="h-5 w-5 text-chart-3" />
                {t.serviceDetail.valueProp}
            </h2>
             <p className="text-muted-foreground text-lg leading-relaxed font-semibold">&quot;{service.benefits}&quot;</p>
          </div>

          {/* Other Services by Provider */}
          {otherServicesFromSeller.length > 0 && (
              <div className="space-y-8 pt-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-6 gap-4">
                      <h2 className="text-2xl font-black font-headline uppercase italic tracking-tight break-words">{t.serviceDetail.ecosystem}: {service.seller.name}</h2>
                      <Button asChild variant="outline" className="h-10 px-6 font-bold uppercase tracking-widest text-[10px] border-primary/20 text-primary hover:bg-primary/5">
                          <Link href={`/commerce?q=${encodeURIComponent(service.seller.name)}`}>{t.common.viewAll} <ArrowRight className="ml-2 h-3.5 w-3.5" /></Link>
                      </Button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                      {otherServicesFromSeller.map(s => (
                          <Link key={s.id} href={`/services/${s.id}`}>
                              <Card className="hover:bg-accent/50 transition-all duration-300 border-none shadow-xl bg-card/50 overflow-hidden group hover:-translate-y-1">
                                  <div className="relative h-32 w-full">
                                      <Image src={s.imageUrl} alt={s.title} fill className="object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
                                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                                      <div className="absolute bottom-3 left-4">
                                          <Badge variant="outline" className="text-[9px] h-5 font-bold uppercase tracking-widest bg-background/80 border-primary/20 text-primary">{s.category}</Badge>
                                      </div>
                                  </div>
                                  <CardContent className="p-5 pt-3">
                                      <h3 className="font-bold text-base line-clamp-1 group-hover:text-primary transition-colors">{s.title}</h3>
                                      <div className="flex items-center justify-between mt-2">
                                          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">${s.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / {s.priceModel}</p>
                                          <div className="flex items-center gap-1 text-primary">
                                              <Star className="h-3 w-3 fill-primary" />
                                              <span className="text-[10px] font-black">{s.rating}</span>
                                          </div>
                                      </div>
                                  </CardContent>
                              </Card>
                          </Link>
                      ))}
                  </div>
              </div>
          )}

          <Separator className="opacity-50" />
            
          <div className="space-y-10">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black font-headline uppercase italic tracking-tight">{t.serviceDetail.sentiment}</h2>
                <div className="flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20 shadow-inner">
                    <Star className="h-5 w-5 text-primary fill-primary" />
                    <span className="text-lg font-black text-primary">{service.rating.toFixed(1)} / 5.0</span>
                </div>
            </div>
            <div className="grid gap-8">
                {mockReviews.map((review) => (
                    <Card key={review.id} className="border-none shadow-xl bg-card/30 backdrop-blur-md overflow-hidden hover:bg-card/40 transition-colors">
                        <CardHeader className="flex flex-row items-center gap-5 pb-6">
                            <Avatar className="h-12 w-12 border-2 border-primary/20 shadow-lg bg-card">
                                <AvatarImage src={review.avatarUrl} alt={review.author} />
                                <AvatarFallback className="font-bold text-lg">{getInitials(review.author)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                                    <p className="font-bold text-base uppercase tracking-tight">{review.author}</p>
                                    <StarRating rating={review.rating} readOnly />
                                </div>
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground font-medium leading-relaxed italic">&quot;{review.comment}&quot;</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>

          <Card className="border-none shadow-2xl bg-card/50 overflow-hidden">
            <div className="bg-primary/10 px-8 py-6 border-b border-white/5">
                <CardTitle className="text-xl font-black font-headline uppercase italic tracking-tight">{t.serviceDetail.reviewForm.title}</CardTitle>
                <CardDescription className="text-xs font-semibold uppercase tracking-wider mt-1">{t.serviceDetail.reviewForm.subtitle}</CardDescription>
            </div>
            <CardContent className="p-8">
                <ReviewForm />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="md:col-span-4 space-y-8 sticky top-24">
          <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-xl overflow-hidden group">
            <div className="bg-primary h-1.5 w-full" />
            <CardHeader className="pb-6">
              <CardTitle className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">{t.comparison.vectors.split(' ')[1]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="flex items-center gap-5">
                <BrandIdentity 
                    name={service.seller.name} 
                    logoPath={!currentCustomLogo ? service.logoPath : undefined} 
                    logoUrl={currentCustomLogo || service.logoUrl} 
                    size="md" 
                    className="h-20 w-28 rounded-xl shadow-2xl ring-1 ring-white/5 group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="min-w-0 flex-1">
                  <p className="font-black text-xl uppercase italic tracking-tighter leading-tight group-hover:text-primary transition-colors break-words">
                    {service.seller.name}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Verified Pro Seller</p>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full h-14 font-bold uppercase tracking-widest text-[11px] border-primary/20 hover:bg-primary/5 text-primary rounded-xl shadow-lg" asChild>
                <Link href={`/dashboard/messages?recipient=${service.seller.id}&serviceId=${service.id}`}>
                  <MessageSquare className="mr-3 h-4 w-4" />
                  {t.buttons.consult}
                </Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-2xl bg-card/80 backdrop-blur-xl overflow-hidden ring-2 ring-primary/20 rounded-[2rem]">
            <CardHeader className="bg-muted/30 px-8 py-6">
              <CardTitle className="text-[10px] font-bold uppercase tracking-[0.3em]">{t.serviceDetail.procurementProfile.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 p-8">
              <div className="flex items-end justify-between gap-4">
                <div className="space-y-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{t.serviceDetail.procurementProfile.contractUnit}</span>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest truncate">{t.comparison.per} {service.priceModel}</p>
                </div>
                <div className="text-right shrink-0">
                    <div className="text-4xl font-black tracking-tighter leading-none">
                        {service.price > 0 ? `$${service.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : t.marketplace.contactSales.split(' ')[1]}
                    </div>
                </div>
              </div>
              
              <Separator className="bg-white/5" />
              
              <ul className="space-y-4">
                  {[
                      { icon: Briefcase, text: t.serviceDetail.procurementProfile.architecture },
                      { icon: DollarSign, text: t.serviceDetail.procurementProfile.billing },
                      { icon: Star, text: t.serviceDetail.procurementProfile.guarantee }
                  ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/90">
                          <item.icon className="w-4 h-4 text-primary shrink-0"/>
                          <span className="line-clamp-2">{item.text}</span>
                      </li>
                  ))}
              </ul>

               <div className="flex flex-col gap-4 pt-4">
                {service.price > 0 ? (
                  <>
                    <CartControls item={serviceAsCartItem} className="h-14 w-full font-bold uppercase tracking-widest text-[11px] rounded-xl" />
                    <Button size="lg" className="w-full h-16 font-bold uppercase tracking-widest text-xs shadow-2xl shadow-primary/30 rounded-xl" onClick={handleInitiateRequest}>
                        {t.serviceDetail.procurementProfile.initiate} <ArrowRight className="ml-3 h-5 w-5" />
                    </Button>
                  </>
                ) : (
                  <Button size="lg" className="w-full h-16 font-bold uppercase tracking-widest text-xs rounded-xl shadow-2xl shadow-primary/30" asChild>
                    <Link href="/contact">
                      {t.marketplace.contactSales} <ArrowRight className="ml-3 h-5 w-5" />
                    </Link>
                  </Button>
                )}
              </div>
              
              <div className="pt-4 border-t border-white/5">
                <div className="flex items-start gap-3 text-[10px] text-muted-foreground leading-relaxed font-medium italic">
                    <Info className="h-3 w-3 mt-0.5 shrink-0" />
                    <span>{t.common.disclaimer}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 p-6 justify-center">
                <div className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4 text-muted-foreground/40" />
                    <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-[0.2em]">{t.serviceDetail.procurementProfile.secureLifecycle}</p>
                </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
