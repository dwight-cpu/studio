'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Handshake, Search, Sparkles, Globe, UserPlus, ShoppingCart, Edit, GitCompareArrows, Rocket, DollarSign } from 'lucide-react';
import { categoryIconMap } from '@/lib/category-icons';
import { categoryDetails } from '@/lib/category-data';
import { motion } from 'framer-motion';
import { useCollection, useFirestore, useMemoFirebase, useDoc, useUser } from '@/firebase';
import { collection, orderBy, query, doc } from 'firebase/firestore';
import type { HomepageFeaturedCategory, Testimonial, HomepageContent } from '@/lib/types';
import { defaultFeaturedCategories, defaultTestimonials } from '@/lib/homepage-data';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

function CategoryCard({ category }: { category: { name: string; icon: string; color?: string } }) {
    const Icon = categoryIconMap[category.icon] || Globe;
    const details = categoryDetails[category.name];
    const description = details ? `${details.keywords.slice(0, 3).join(', ')}...` : 'Explore solutions';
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
                whileHover={{ y: -8, scale: 1.03 }}
            >
                <Card className="group h-full flex flex-col items-center text-center p-4 md:p-6 transition-colors duration-300 ease-in-out hover:bg-accent">
                    <div className={cn("p-3 md:p-4 rounded-full mb-3 md:mb-4 transition-colors", styles.bg, styles.hoverBg)}>
                        <Icon className={cn("h-6 w-6 md:h-8 md:w-8 transition-colors", styles.icon, "group-hover:text-primary-foreground")} />
                    </div>
                    <CardTitle className="text-sm md:text-lg font-semibold leading-tight">{category.name}</CardTitle>
                    <CardDescription className="mt-2 text-[10px] md:text-sm text-muted-foreground flex-grow line-clamp-2 md:line-clamp-none">{description}</CardDescription>
                </Card>
            </motion.div>
        </Link>
    );
}

const howItWorksSteps = [
    {
        icon: Search,
        title: "1. Describe Your Needs",
        description: "Use our AI-powered tool to describe your project requirements, goals, and technology needs.",
        iconColor: "text-chart-1"
    },
    {
        icon: Sparkles,
        title: "2. Get AI-Powered Matches",
        description: "Our system analyzes your request and matches you with a curated list of vetted service providers.",
        iconColor: "text-chart-3"
    },
    {
        icon: Handshake,
        title: "3. Connect with Top Providers",
        description: "Review profiles, compare solutions, and initiate contact to start your project.",
        iconColor: "text-chart-2"
    }
];


export default function HomePage() {
  const firestore = useFirestore();
  const { user, profile } = useUser();

  const categoriesQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'homepageFeaturedCategories'), orderBy('order')) : null,
    [firestore]
  );
  const testimonialsQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc')) : null,
    [firestore]
  );
  const heroImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'heroImage') : null, [firestore]);
  const partnerImageQuery = useMemoFirebase(() => firestore ? doc(firestore, 'homepageContent', 'partnerCtaImage') : null, [firestore]);

  const { data: categoriesFromDB, isLoading: isLoadingCategories } = useCollection<HomepageFeaturedCategory>(categoriesQuery);
  const { data: testimonialsFromDB, isLoading: isLoadingTestimonials } = useCollection<Testimonial>(testimonialsQuery);
  const { data: heroImageData, isLoading: isLoadingHero } = useDoc<HomepageContent>(heroImageQuery);
  const { data: partnerImageData, isLoading: isLoadingPartner } = useDoc<HomepageContent>(partnerImageQuery);

  const featuredCategories = (categoriesFromDB && categoriesFromDB.length > 0)
    ? categoriesFromDB
    : defaultFeaturedCategories;
  
  const testimonials = (testimonialsFromDB && testimonialsFromDB.length > 0)
    ? testimonialsFromDB
    : defaultTestimonials;

  const defaultHeroImage = {
    imageUrl: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1470&auto=format&fit=crop",
    imageHint: "IT services marketplace"
  };

  const defaultPartnerImage = {
    imageUrl: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1470&auto=format&fit=crop",
    imageHint: "business partnership meeting"
  };

  const heroContent = heroImageData || defaultHeroImage;
  const partnerContent = partnerImageData || defaultPartnerImage;

  const isUserAdmin = user && !user.isAnonymous && (profile?.role === 'Admin' || user.email === 'dwight@volicron.com');

  return (
    <div className="relative flex flex-col gap-12 md:gap-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="overflow-hidden border-none shadow-none lg:border lg:shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <div className="p-6 md:p-12">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-foreground leading-tight">
                The AI Marketplace That Simplifies IT Purchasing
              </h1>
                <div className="relative h-40 md:h-64 w-full my-6 rounded-xl overflow-hidden">
                 {isLoadingHero ? <Skeleton className="h-full w-full"/> : (
                      <Image 
                        src={heroContent.imageUrl} 
                        alt={heroContent.imageHint} 
                        fill 
                        className="object-cover"
                        data-ai-hint={heroContent.imageHint}
                        priority
                      />
                  )}
                </div>
                <div className="max-w-xl mt-4 space-y-4 text-base md:text-lg">
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <li className="flex items-center gap-2">
                      <GitCompareArrows className="h-4 w-4 text-chart-1 shrink-0" />
                      <span className="text-muted-foreground text-sm">Compare vendors</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Rocket className="h-4 w-4 text-chart-3 shrink-0" />
                      <span className="text-muted-foreground text-sm">Fast decisions</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-chart-2 shrink-0" />
                      <span className="text-muted-foreground text-sm">Cost visibility</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="transition-all hover:scale-105 w-full sm:w-auto h-12">
                    <Link href="/commerce">
                      <ShoppingCart className="mr-2 h-5 w-5" /> Browse Marketplace
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="transition-all hover:scale-105 hover:bg-accent w-full sm:w-auto h-12">
                    <Link href="/match">
                      <Sparkles className="mr-2 h-5 w-5" /> Find a Provider
                    </Link>
                  </Button>
                </div>
            </div>
             <div className="p-6 md:p-12 bg-accent/30 h-full">
                <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold">Explore Categories</h2>
                    <p className="text-sm text-muted-foreground mt-2">Vetted solutions for every enterprise need.</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                    {isLoadingCategories ? (
                        [...Array(6)].map((_, i) => <Skeleton key={i} className="h-32 md:h-40 rounded-xl" />)
                    ) : (
                        featuredCategories.slice(0,6).map((category, i) => (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                            >
                                <CategoryCard category={category as {name: string, icon: string, color?: string}} />
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
          </div>
        </Card>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="px-4"
      >
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-2">A streamlined process to connect you with the right technology partner.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                    <motion.div 
                        key={step.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="flex flex-col items-center text-center group"
                    >
                        <div className="border-2 border-primary/20 bg-card p-6 rounded-full mb-4 group-hover:bg-primary/5 transition-colors">
                            <Icon className={cn("h-10 w-10", step.iconColor)} />
                        </div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                        <p className="text-muted-foreground mt-2 text-sm md:text-base">{step.description}</p>
                    </motion.div>
                )
            })}
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
         initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="px-4"
      >
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Industry Trust</h2>
            <p className="text-muted-foreground mt-2">Hear what our customers are saying about Letnix.</p>
        </div>
         {isLoadingTestimonials ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-52" />)}
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {testimonials.map((testimonial, i) => (
                  <motion.div
                      key={(testimonial as Testimonial).id || i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                      <Card className="flex flex-col h-full hover:shadow-md transition-shadow">
                          <CardContent className="pt-6 flex-grow">
                              <p className="italic text-muted-foreground text-sm md:text-base leading-relaxed">&quot;{testimonial.testimonial}&quot;</p>
                          </CardContent>
                          <CardHeader className="flex-row items-center gap-4 pt-0">
                              <Avatar className="h-10 w-10 border shrink-0">
                                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                  <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div className="min-w-0">
                                  <CardTitle className="text-sm font-bold truncate">{testimonial.name}</CardTitle>
                                  <CardDescription className="text-xs truncate">{testimonial.title}</CardDescription>
                              </div>
                          </CardHeader>
                      </Card>
                  </motion.div>
              ))}
          </div>
        )}
      </motion.section>

      {/* Partner Call-to-Action */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="px-4 md:px-0"
      >
        <Card className="overflow-hidden border-none lg:border lg:shadow-sm">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12">
                     <h2 className="text-2xl md:text-3xl font-bold">Become a Letnix Partner</h2>
                     <p className="text-muted-foreground mt-4 max-w-xl text-sm md:text-base">Are you an IT service provider looking to expand your reach? Join our network to connect with high-intent clients and grow your business.</p>
                     <div className="mt-8">
                        <Button asChild size="lg" className="w-full sm:w-auto h-12">
                            <Link href="/listings/create">
                                <UserPlus className="mr-2 h-5 w-5" /> Join the Marketplace
                            </Link>
                        </Button>
                     </div>
                </div>
                <div className="relative h-48 md:h-full w-full min-h-[250px] order-first md:order-last">
                    {isLoadingPartner ? <Skeleton className="h-full w-full"/> : (
                        <Image 
                            src={partnerContent.imageUrl}
                            alt={partnerContent.imageHint}
                            fill
                            className="object-cover"
                            data-ai-hint={partnerContent.imageHint}
                        />
                    )}
                </div>
            </div>
        </Card>
      </motion.section>

      {isUserAdmin && (
        <div className="fixed bottom-4 right-4 md:right-24 z-50">
            <Button asChild size="icon" className="h-12 w-12 rounded-full shadow-lg">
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
