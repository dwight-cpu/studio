'use client';
import { useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Handshake, Search, Sparkles, Globe, UserPlus, ShoppingCart, Zap, ArrowRight, ShieldCheck, Star, Briefcase, MessageSquare, DollarSign } from 'lucide-react';
import { categoryIconMap } from '@/lib/category-icons';
import { categoryDetails } from '@/lib/category-data';
import { motion } from 'framer-motion';
import { useCollection, useFirestore, useMemoFirebase, useDoc, useUser, useMetadata } from '@/firebase';
import { collection, orderBy, query, doc } from 'firebase/firestore';
import type { HomepageFeaturedCategory, Testimonial, HomepageContent, CompanyIdentity } from '@/lib/types';
import { defaultFeaturedCategories, defaultTestimonials } from '@/lib/homepage-data';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { getCompanyLogoUrl, slugify } from '@/lib/providers';
import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { BrandIdentity } from '@/components/brand-identity';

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
                <Card className="group h-full flex flex-col items-center text-center p-4 sm:p-6 transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary/20 border-border border-2 bg-card">
                    <div className={cn("p-4 rounded-full mb-4 transition-colors", styles.bg, styles.hoverBg)}>
                        <Icon className={cn("h-8 w-8 transition-colors", styles.icon, "group-hover:text-primary-foreground")} />
                    </div>
                    <CardTitle className="text-xs font-bold leading-tight uppercase tracking-wider text-foreground">{category.name}</CardTitle>
                    <CardDescription className="mt-2 text-[11px] text-muted-foreground font-semibold uppercase tracking-widest line-clamp-1">{description}</CardDescription>
                </Card>
            </motion.div>
        </Link>
    );
}

export default function HomePage() {
  const firestore = useFirestore();
  const { user } = useUser();
  const { companyIdentities } = useMetadata();
  const { language } = useLanguage();
  const t = translations[language];

  const heroImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'heroImage') : null, [firestore]);
  const { data: heroImageData } = useDoc<HomepageContent>(heroImageQuery);

  const partnerMarqueeQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'partnerMarquee') : null, [firestore]);
  const { data: partnerMarqueeData } = useDoc<any>(partnerMarqueeQuery);

  const identityMap = useMemo(() => {
      const map = new Map<string, string>();
      companyIdentities?.forEach(id => {
          if (id.customLogoUrl) map.set(id.id, id.customLogoUrl);
      });
      return map;
  }, [companyIdentities]);

  const displayedPartners = useMemo(() => {
      if (partnerMarqueeData?.partners && partnerMarqueeData.partners.length > 0) {
          return partnerMarqueeData.partners.map((name: string) => ({
              name,
              slug: slugify(name)
          }));
      }
      // System defaults
      return [
        { name: 'Cisco', slug: 'cisco' },
        { name: 'AWS', slug: 'aws' },
        { name: 'Microsoft Azure', slug: 'microsoft-azure' },
        { name: 'Google Cloud', slug: 'google-cloud' },
        { name: 'CrowdStrike', slug: 'crowdstrike' },
        { name: 'Palo Alto Networks', slug: 'palo-alto-networks' },
        { name: 'Verizon', slug: 'verizon' },
        { name: 'IBM', slug: 'ibm' },
      ];
  }, [partnerMarqueeData]);

  const whyUsItems = useMemo(() => [
    {
        title: t.advantages.vetted.title,
        description: t.advantages.vetted.desc,
        icon: ShieldCheck,
        color: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        title: t.advantages.matching.title,
        description: t.advantages.matching.desc,
        icon: Sparkles,
        color: "text-indigo-600",
        bg: "bg-indigo-50"
    },
    {
        title: t.advantages.transparency.title,
        description: t.advantages.transparency.desc,
        icon: DollarSign,
        color: "text-cyan-600",
        bg: "bg-cyan-50"
    }
  ], [t]);

  const howItWorksSteps = useMemo(() => [
    {
        icon: Search,
        title: t.howItWorks.step1Title,
        description: t.howItWorks.step1Desc,
        iconColor: "text-blue-600",
        iconBg: "bg-blue-50",
        href: "/match"
    },
    {
        icon: Sparkles,
        title: t.howItWorks.step2Title,
        description: t.howItWorks.step2Desc,
        iconColor: "text-indigo-600",
        iconBg: "bg-indigo-50",
        href: "/match"
    },
    {
        icon: Handshake,
        title: t.howItWorks.step3Title,
        description: t.howItWorks.step3Desc,
        iconColor: "text-cyan-600",
        iconBg: "bg-cyan-50",
        href: "/commerce"
    }
  ], [t]);

  const categoriesQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'homepageFeaturedCategories'), orderBy('order')) : null,
    [firestore]
  );
  const testimonialsQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc')) : null,
    [firestore]
  );
  
  const { data: categoriesFromDB, isLoading: isLoadingCategories } = useCollection<HomepageFeaturedCategory>(categoriesQuery);
  const { data: testimonialsFromDB, isLoading: isLoadingTestimonials } = useCollection<Testimonial>(testimonialsQuery);

  const featuredCategories = useMemo(() => {
    const list = (categoriesFromDB && categoriesFromDB.length > 0)
      ? [...categoriesFromDB]
      : [...defaultFeaturedCategories];
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [categoriesFromDB]);
  
  const testimonials = (testimonialsFromDB && testimonialsFromDB.length > 0)
    ? testimonialsFromDB
    : defaultTestimonials;

  return (
    <div className="relative flex flex-col gap-16 md:gap-24 pb-16 md:pb-24">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pt-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center px-2 sm:px-4 md:px-0">
            <div className="lg:col-span-5 space-y-6 sm:y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-black uppercase tracking-widest">
                    <Zap className="h-3 w-3" />
                    {t.hero.eyebrow}
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.1] md:leading-[1] text-foreground italic">
                    {t.hero.headline}
                </h1>
                <p className="text-base text-foreground/80 leading-relaxed max-w-xl font-semibold">
                    {t.hero.subheadline}
                </p>

                <div className="py-6 space-y-8 border-t border-border/50">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/70 flex items-center gap-2">
                        <ArrowRight className="h-3.5 w-3.5" /> {t.howItWorks.title}
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <Button asChild size="lg" className="h-14 px-10 text-[11px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 w-full sm:w-auto">
                            <Link href="/commerce">
                                {t.buttons.getStarted} <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="h-14 px-10 text-[11px] font-black uppercase tracking-widest border-2 bg-white w-full sm:w-auto shadow-sm">
                            <Link href="/match">
                                {t.buttons.smartMatch}
                            </Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {howItWorksSteps.map((step, i) => (
                            <Link key={i} href={step.href} className="flex flex-col gap-4 group/step hover:translate-y-[-2px] transition-all duration-300">
                                <div className={cn(
                                    "w-14 h-14 rounded-2xl flex items-center justify-center border-2", 
                                    step.iconBg, step.iconColor, 
                                    "border-white shadow-sm ring-1 ring-black/5 shrink-0 group-hover/step:border-primary/20 group-hover/step:shadow-md transition-all"
                                )}>
                                    <step.icon className="h-7 w-7 group-hover/step:scale-110 transition-transform" />
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-[11px] font-black uppercase leading-tight tracking-tight text-foreground group-hover/step:text-primary transition-colors">{step.title.split('. ')[1]}</p>
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-relaxed">{step.description}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <div className="lg:col-span-7">
                <div className="bg-white p-4 sm:p-6 md:p-8 rounded-3xl border-2 border-border shadow-xl relative overflow-hidden">
                    <div className="relative z-10 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-black uppercase italic tracking-tight text-foreground">Explore by Domain</h2>
                            <Button asChild variant="ghost" className="h-8 px-3 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5">
                                <Link href="/commerce">{t.buttons.viewAll} <ArrowRight className="ml-1.5 h-3 w-3" /></Link>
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

      <section className="grid md:grid-cols-2 gap-8 px-4">
          <Card className="p-8 border-2 border-border shadow-xl bg-card hover:border-primary/20 transition-all group rounded-[2rem] overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Briefcase className="h-32 w-32" />
              </div>
              <div className="relative z-10 space-y-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Briefcase className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                      <h3 className="text-2xl font-black uppercase italic tracking-tight text-foreground">{t.contact.salesInquiry}</h3>
                      <p className="text-muted-foreground font-black text-[10px] uppercase tracking-[0.2em] leading-relaxed">
                          {t.contact.salesInquiryDesc}
                      </p>
                  </div>
                  <Button asChild className="h-14 px-8 font-black uppercase tracking-widest text-[11px] shadow-xl shadow-primary/20 rounded-xl">
                      <Link href="/contact">Request Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
              </div>
          </Card>
          <Card className="p-8 border-2 border-border shadow-xl bg-card hover:border-indigo-500/20 transition-all group rounded-[2rem] overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                  <MessageSquare className="h-32 w-32" />
              </div>
              <div className="relative z-10 space-y-6">
                  <div className="bg-indigo-500/10 w-16 h-16 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                      <MessageSquare className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                      <h3 className="text-2xl font-black uppercase italic tracking-tight text-foreground">{t.contact.techSupport}</h3>
                      <p className="text-muted-foreground font-black text-[10px] uppercase tracking-[0.2em] leading-relaxed">
                          {t.contact.techSupportDesc}
                      </p>
                  </div>
                  <Button asChild variant="outline" className="h-14 px-8 font-black uppercase tracking-widest text-[11px] border-2 border-indigo-500/20 text-indigo-600 hover:bg-indigo-500/5 rounded-xl">
                      <Link href="/dashboard/messages">Initialize Support Thread <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
              </div>
          </Card>
      </section>

      <section className="bg-muted/30 py-12 -mx-4 md:-mx-8 border-y-2 border-border overflow-hidden">
        <div className="container mx-auto px-4 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-8 opacity-80">
                Partnering with Global Technology Leaders
            </p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 lg:gap-12">
                {displayedPartners.map(logo => (
                    <Link 
                        key={logo.name} 
                        href={`/commerce?q=${encodeURIComponent(logo.name)}`}
                        className="block group"
                    >
                        <BrandIdentity 
                            name={logo.name} 
                            logoUrl={identityMap.get(logo.slug) || getCompanyLogoUrl(logo.name)} 
                            size="custom" 
                            className="h-12 w-36 bg-white border-2 border-border shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300" 
                            grayscale={false}
                        />
                    </Link>
                ))}
            </div>
        </div>
      </section>

      <section className="px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tight text-foreground">{t.advantages.title}</h2>
            <p className="text-foreground/80 text-sm sm:text-base font-bold uppercase tracking-widest">{t.advantages.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {whyUsItems.map((item, i) => (
                <div key={item.title} className="h-full">
                    <Card className="h-full border-2 border-border shadow-md bg-white hover:shadow-xl transition-all duration-300">
                        <CardHeader>
                            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6", item.bg)}>
                                <item.icon className={cn("h-10 w-10", item.color)} />
                            </div>
                            <CardTitle className="text-xl font-bold text-foreground">{item.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed font-semibold">{item.description}</p>
                        </CardContent>
                    </Card>
                </div>
            ))}
        </div>
      </section>

      <section className="px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="flex justify-center gap-1 opacity-50">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-primary fill-primary" />)}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tight text-foreground">User Success Stories</h2>
            <p className="text-foreground/80 text-sm sm:text-base font-bold uppercase tracking-widest">See how Letnix is accelerating growth for IT teams globally.</p>
        </div>
         {isLoadingTestimonials ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />) || []}
            </div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {testimonials.map((testimonial, i) => (
                  <div key={testimonial.id || i} className="h-full">
                      <Card className="h-full flex flex-col border-2 border-border shadow-lg bg-white hover:shadow-2xl transition-all duration-300">
                          <CardContent className="pt-8 flex-grow">
                              <div className="text-4xl font-black text-primary opacity-10 mb-[-1rem] leading-none">“</div>
                              <p className="italic text-muted-foreground leading-relaxed text-sm md:text-base font-semibold">&quot;{testimonial.testimonial}&quot;</p>
                          </CardContent>
                          <CardHeader className="flex-row items-center gap-4 pt-0">
                              <Avatar className="h-12 w-12 border-2 border-primary/20 shadow-sm bg-white">
                                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                  <AvatarFallback className="font-bold">{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div className="min-w-0">
                                  <CardTitle className="text-base font-bold truncate text-foreground">{testimonial.name}</CardTitle>
                                  <CardDescription className="text-[10px] truncate font-black uppercase tracking-widest text-primary/70">{testimonial.title}</CardDescription>
                              </div>
                          </CardHeader>
                      </Card>
                  </div>
              ))}
          </div>
        )}
      </section>
    </div>
  );
}
