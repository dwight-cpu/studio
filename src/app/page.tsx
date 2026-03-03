
'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Handshake, Search, Sparkles, Globe, UserPlus, ShoppingCart, Edit, Rocket, DollarSign, ShieldCheck, Zap, ArrowRight, CheckCircle2, Star, LayoutGrid } from 'lucide-react';
import { categoryIconMap } from '@/lib/category-icons';
import { categoryDetails } from '@/lib/category-data';
import { motion, AnimatePresence } from 'framer-motion';
import { useCollection, useFirestore, useMemoFirebase, useDoc, useUser } from '@/firebase';
import { collection, orderBy, query, doc } from 'firebase/firestore';
import type { HomepageFeaturedCategory, Testimonial, HomepageContent } from '@/lib/types';
import { defaultFeaturedCategories, defaultTestimonials } from '@/lib/homepage-data';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { getCompanyLogoUrl } from '@/lib/providers';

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
    'ibm': 'linear-gradient(135deg, #006699, #0043ce)',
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

function TrustBarLogo({ name, url }: { name: string, url: string }) {
    const [hasError, setHasError] = useState(false);

    const initials = useMemo(() => {
        const clean = name.replace(/(Inc\.|Inc|Corp\.|Corp|LLC|Ltd\.|Ltd|Networks|Systems|Solutions|Business|Platform|Services)$/i, '').trim();
        if (clean.length <= 12) return clean.toUpperCase();
        const words = clean.split(/[\s-]+/).filter(w => w.length > 0);
        if (words.length >= 2) {
            return words.map(w => w[0]).join('').toUpperCase().substring(0, 12);
        }
        return clean.substring(0, 12).toUpperCase();
    }, [name]);

    const brandGradient = useMemo(() => getBrandColor(name), [name]);

    return (
        <div className="relative h-12 w-36 hover:scale-105 transition-transform duration-300 rounded-lg overflow-hidden flex items-center justify-center group shadow-sm border border-white/10 bg-card/50">
            {url && !hasError ? (
                <div className="h-full w-full bg-white p-2 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                        src={url} 
                        alt={name} 
                        className="h-full w-full object-contain filter grayscale group-hover:grayscale-0 transition-all" 
                        onError={() => setHasError(true)}
                        referrerPolicy="no-referrer"
                    />
                </div>
            ) : (
                <div 
                    className={cn(
                        "h-full w-full flex items-center justify-center font-black text-white text-center uppercase p-2 leading-none",
                        initials.length > 8 ? "text-[10px] tracking-tight" : "text-[12px] tracking-widest"
                    )}
                    style={{ background: brandGradient }}
                >
                    <span className="drop-shadow-md">{initials}</span>
                </div>
            )}
        </div>
    );
}

const whyUsItems = [
    {
        title: "Vetted Experts",
        description: "Every service provider is rigorously screened for technical proficiency and financial stability.",
        icon: ShieldCheck,
        color: "text-chart-1",
        bg: "bg-chart-1/10"
    },
    {
        title: "AI-Powered Matching",
        description: "Our intelligence engine maps your unique technical requirements to the perfect partner capabilities.",
        icon: Sparkles,
        color: "text-chart-3",
        bg: "bg-chart-3/10"
    },
    {
        title: "Cost Transparency",
        description: "Compare standardized pricing across hundreds of providers to optimize your technology budget.",
        icon: DollarSign,
        color: "text-chart-2",
        bg: "bg-chart-2/10"
    }
];

const howItWorksSteps = [
    {
        icon: Search,
        title: "1. Scope Needs",
        description: "Define your technical goals using our assisted discovery tools.",
        iconColor: "text-chart-1"
    },
    {
        icon: Sparkles,
        title: "2. Smart Match",
        description: "Our AI presents the top 3 vetted providers for your specific profile.",
        iconColor: "text-chart-3"
    },
    {
        icon: Handshake,
        title: "3. Fast-Track",
        description: "Directly initiate service requests and finalize contracts seamlessly.",
        iconColor: "text-chart-2"
    }
];

function CategoryCard({ category }: { category: { name: string; icon: string; color?: string } }) {
    const Icon = categoryIconMap[category.icon] || Globe;
    const details = categoryDetails[category.name];
    const description = details ? `${details.keywords.slice(0, 2).join(', ')}...` : 'Solutions';
    const colorClass = category.color || 'text-primary';

    const colorStyles: { [key: string]: { icon: string; bg: string; hoverBg: string } } = {
        'text-chart-1': { icon: 'text-chart-1', bg: 'bg-chart-1/10', hoverBg: 'group-hover:bg-chart-1' },
        'text-chart-2': { icon: 'text-chart-2', bg: 'bg-chart-2/10', hoverBg: 'group-hover:bg-chart-2' },
        'text-chart-3': { icon: 'text-chart-3', bg: 'bg-chart-3/10', hoverBg: 'group-hover:bg-chart-3' },
        'text-chart-4': { icon: 'text-chart-4', bg: 'bg-chart-4/10', hoverBg: 'group-hover:bg-chart-4' },
        'text-chart-5': { icon: 'text-chart-5', bg: 'bg-chart-5/10', hoverBg: 'group-hover:bg-chart-5' },
        'text-primary': { icon: 'text-primary', bg: 'bg-primary/10', hoverBg: 'group-hover:bg-primary' },
    };

    const styles = colorStyles[colorClass] || colorStyles['text-primary'];

    return (
        <Link href={`/commerce?category=${encodeURIComponent(category.name)}`} className="block h-full">
            <motion.div
                className="h-full"
                whileHover={{ y: -4, scale: 1.02 }}
            >
                <Card className="group h-full flex flex-col items-center text-center p-4 transition-colors duration-300 ease-in-out hover:bg-accent border-muted/40 bg-card/50">
                    <div className={cn("p-2.5 rounded-full mb-2 transition-colors", styles.bg, styles.hoverBg)}>
                        <Icon className={cn("h-5 w-5 transition-colors", styles.icon, "group-hover:text-primary-foreground")} />
                    </div>
                    <CardTitle className="text-xs font-bold leading-tight uppercase tracking-wider">{category.name}</CardTitle>
                    <CardDescription className="mt-1 text-[9px] text-muted-foreground font-medium uppercase tracking-widest line-clamp-1">{description}</CardDescription>
                </Card>
            </motion.div>
        </Link>
    );
}

export default function HomePage() {
  const firestore = useFirestore();
  const { user, profile } = useUser();

  const partnerLogos = useMemo(() => [
    { name: 'Cisco', url: getCompanyLogoUrl('Cisco') },
    { name: 'AWS', url: getCompanyLogoUrl('AWS') },
    { name: 'Microsoft', url: getCompanyLogoUrl('Microsoft') },
    { name: 'Google', url: getCompanyLogoUrl('Google') },
    { name: 'CrowdStrike', url: getCompanyLogoUrl('CrowdStrike') },
    { name: 'Palo Alto Networks', url: getCompanyLogoUrl('Palo Alto Networks') },
    { name: 'Verizon', url: getCompanyLogoUrl('Verizon') },
    { name: 'IBM', url: getCompanyLogoUrl('IBM') },
  ], []);

  const categoriesQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'homepageFeaturedCategories'), orderBy('order')) : null,
    [firestore]
  );
  const testimonialsQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc')) : null,
    [firestore]
  );
  
  const partnerImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'partnerCtaImage') : null, [firestore]);

  const { data: categoriesFromDB, isLoading: isLoadingCategories } = useCollection<HomepageFeaturedCategory>(categoriesQuery);
  const { data: testimonialsFromDB, isLoading: isLoadingTestimonials } = useCollection<Testimonial>(testimonialsQuery);
  const { data: partnerImageData, isLoading: isLoadingPartner } = useDoc<HomepageContent>(partnerImageQuery);

  const featuredCategories = useMemo(() => {
    const list = (categoriesFromDB && categoriesFromDB.length > 0)
      ? [...categoriesFromDB]
      : [...defaultFeaturedCategories];
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [categoriesFromDB]);
  
  const testimonials = (testimonialsFromDB && testimonialsFromDB.length > 0)
    ? testimonialsFromDB
    : defaultTestimonials;

  const defaultPartnerImage = {
    imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1470&auto=format&fit=crop",
    imageHint: "business partnership meeting"
  };

  const partnerContent = partnerImageData || defaultPartnerImage;

  const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

  return (
    <div className="relative flex flex-col gap-16 md:gap-24 pb-16 md:pb-24">
      {/* Optimized Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pt-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center px-2 sm:px-4 md:px-0">
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                    <Zap className="h-3 w-3" />
                    Revolutionizing IT Procurement
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] md:leading-[1]">
                    The Intelligent Marketplace for Enterprise IT
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                    Source, compare, and deploy connectivity, security, and infrastructure services with AI-driven precision.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <Button asChild size="lg" className="h-14 px-8 text-base font-bold shadow-lg shadow-primary/20 w-full sm:w-auto">
                        <Link href="/commerce">
                            Marketplace <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base font-bold border-2 w-full sm:w-auto">
                        <Link href="/match">
                            Smart Match
                        </Link>
                    </Button>
                </div>
                
                {/* Standardized Trust Section */}
                <div className="flex flex-wrap items-center gap-4 pt-2 sm:pt-4">
                    <div className="flex items-center gap-3 bg-muted/20 p-2 pr-4 rounded-2xl border border-white/5 shadow-xl w-full sm:w-auto justify-center sm:justify-start">
                        <div className="flex -space-x-2.5">
                            {[1, 2, 3, 4].map(i => (
                                <Avatar key={i} className="border-2 border-background h-8 w-8">
                                    <AvatarImage src={`https://picsum.photos/seed/user${i}/100/100`} />
                                    <AvatarFallback>U</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                        <div className="text-[11px] sm:text-sm font-black uppercase tracking-tight whitespace-nowrap">
                            500+ Businesses trust Letnix
                        </div>
                    </div>
                    <div className="relative h-12 w-48 rounded-xl overflow-hidden border border-white/10 shadow-lg hidden md:block">
                        <Image 
                            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" 
                            alt="Ecosystem Scale" 
                            fill 
                            className="object-cover" 
                            data-ai-hint="team work"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent mix-blend-overlay" />
                    </div>
                </div>
            </div>

            <div className="lg:col-span-7">
                <div className="bg-muted/20 p-4 sm:p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                        <LayoutGrid className="h-64 w-64 text-primary" strokeWidth={0.5} />
                    </div>
                    <div className="relative z-10 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg sm:text-xl font-black uppercase italic tracking-tight">Explore by Domain</h2>
                            <Button asChild variant="ghost" className="h-8 px-3 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/10">
                                <Link href="/commerce">View All <ArrowRight className="ml-1.5 h-3 w-3" /></Link>
                            </Button>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                            {isLoadingCategories ? (
                                [...Array(6)].map((_, i) => <Skeleton key={i} className="h-24 rounded-2xl" />)
                            ) : (
                                featuredCategories.slice(0, 6).map((category, i) => (
                                    <motion.div
                                        key={category.name}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <CategoryCard category={category as {name: string, icon: string, color?: string}} />
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </motion.section>

      {/* Trust Bar */}
      <section className="bg-muted/30 py-12 -mx-4 md:-mx-8 border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-8 opacity-60">
                Partnering with Global Technology Leaders
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 lg:gap-12">
                {partnerLogos.map(logo => (
                    <Link 
                        key={logo.name} 
                        href={`/commerce?q=${encodeURIComponent(logo.name)}`}
                        className="block"
                    >
                        <TrustBarLogo name={logo.name} url={logo.url} />
                    </Link>
                ))}
            </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tight">The Letnix Advantage</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">We bridge the gap between complex enterprise needs and world-class service delivery.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {whyUsItems.map((item, i) => (
                <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                >
                    <Card className="h-full border-none shadow-md bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", item.bg)}>
                                <item.icon className={cn("h-6 w-6", item.color)} />
                            </div>
                            <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{item.description}</p>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-4 bg-muted/20 py-16 sm:py-24 -mx-4 md:-mx-8 border-y border-white/5">
        <div className="container mx-auto">
            <div className="text-center mb-16 sm:mb-20">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tight">Streamlined Procurement</h2>
                <p className="text-muted-foreground text-sm sm:text-lg mt-4">From initial discovery to deployment in three simple steps.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px bg-white/10 -z-10" />
                {howItWorksSteps.map((step, i) => {
                    const Icon = step.icon;
                    return (
                        <div key={step.title} className="flex flex-col items-center text-center space-y-6">
                            <div className="w-20 h-20 rounded-2xl bg-card border border-white/5 shadow-2xl flex items-center justify-center relative">
                                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-black px-2 py-1 rounded-md shadow-lg">0{i+1}</span>
                                <Icon className={cn("h-8 w-8", step.iconColor)} />
                            </div>
                            <div className="space-y-2 max-w-[250px]">
                                <h3 className="text-xl font-bold uppercase tracking-tight">{step.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="flex justify-center gap-1 opacity-50">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-chart-3 fill-chart-3" />)}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tight">User Success Stories</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">See how Letnix is accelerating growth for IT teams globally.</p>
        </div>
         {isLoadingTestimonials ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />) || []}
            </div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {testimonials.map((testimonial, i) => (
                  <motion.div
                      key={(testimonial as Testimonial).id || i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                  >
                      <Card className="h-full flex flex-col border-white/5 shadow-2xl bg-card/30 backdrop-blur-md">
                          <CardContent className="pt-8 flex-grow">
                              <div className="text-4xl font-black text-primary opacity-10 mb-[-1rem] leading-none">“</div>
                              <p className="italic text-muted-foreground leading-relaxed text-sm md:text-base font-medium">&quot;{testimonial.testimonial}&quot;</p>
                          </CardContent>
                          <CardHeader className="flex-row items-center gap-4 pt-0">
                              <Avatar className="h-12 w-12 border-2 border-primary/20 shadow-xl">
                                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                  <AvatarFallback className="font-bold">{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div className="min-w-0">
                                  <CardTitle className="text-base font-bold truncate">{testimonial.name}</CardTitle>
                                  <CardDescription className="text-xs truncate font-black uppercase tracking-widest text-primary/70">{testimonial.title}</CardDescription>
                              </div>
                          </CardHeader>
                      </Card>
                  </motion.div>
              ))}
          </div>
        )}
      </section>

      {/* Partner Call-to-Action */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="px-4"
      >
        <Card className="overflow-hidden border-none shadow-2xl bg-primary text-primary-foreground">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                <div className="p-6 sm:p-8 md:p-16 space-y-6 sm:space-y-8 order-last md:order-first">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-widest">
                        Partner Opportunities
                     </div>
                     <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight uppercase italic">Scale Your IT Sales Engine</h2>
                     <p className="text-primary-foreground/80 text-base sm:text-lg leading-relaxed max-w-xl font-medium">
                        Join our curated ecosystem of pro sellers. Get access to verified high-intent leads and close complex enterprise deals faster with our automation tools.
                     </p>
                     <div className="pt-4">
                        <Button asChild size="lg" variant="secondary" className="h-14 px-10 text-base font-black uppercase tracking-widest shadow-xl w-full sm:w-auto">
                            <Link href="/listings/create">
                                Apply to Join <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                     </div>
                </div>
                <div className="relative aspect-video sm:aspect-square md:aspect-auto h-full min-h-[300px] sm:min-h-[400px] overflow-hidden">
                    {isLoadingPartner ? <Skeleton className="h-full w-full"/> : (
                        <Image 
                            src={partnerContent.imageUrl}
                            alt={partnerContent.imageHint}
                            fill
                            className="object-cover"
                            data-ai-hint={partnerContent.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
                </div>
            </div>
        </Card>
      </motion.section>

      {isUserAdmin && (
        <div className="fixed bottom-4 right-4 md:right-24 z-50">
            <Button asChild size="icon" className="h-12 w-12 rounded-full shadow-2xl border-2">
                <Link href="/dashboard/admin/homepage">
                    <Edit className="h-5 w-5" />
                    <span className="sr-only">Edit Page Content</span>
                </Link>
            </Button>
        </div>
      )}
    </div>
  );
}
