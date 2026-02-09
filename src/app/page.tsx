'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Handshake, Search, Sparkles, Globe, UserPlus, ShoppingCart, Edit } from 'lucide-react';
import { categoryIconMap } from '@/lib/category-icons';
import { categoryDetails } from '@/lib/category-data';
import { motion } from 'framer-motion';
import { useCollection, useFirestore, useMemoFirebase, useDoc, useUser } from '@/firebase';
import { collection, orderBy, query, doc } from 'firebase/firestore';
import type { HomepageFeaturedCategory, Testimonial, HomepageContent } from '@/lib/types';
import { defaultFeaturedCategories, defaultTestimonials } from '@/lib/homepage-data';
import { Skeleton } from '@/components/ui/skeleton';
import { ImageEditDialog } from '@/components/admin/image-edit-dialog';

function CategoryCard({ category }: { category: { name: string, icon: string } }) {
    const Icon = categoryIconMap[category.icon] || Globe;
    const details = categoryDetails[category.name];
    const description = details ? `${details.keywords.slice(0, 3).join(', ')}...` : 'Explore solutions';

    return (
        <Link href={`/commerce?category=${encodeURIComponent(category.name)}`} className="block h-full">
            <motion.div
                className="h-full"
                whileHover={{ y: -8, scale: 1.03 }}
            >
                <Card className="group h-full flex flex-col items-center text-center p-6 transition-colors duration-300 ease-in-out hover:bg-accent">
                    <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:bg-primary transition-colors">
                        <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <CardTitle className="text-lg font-semibold">{category.name}</CardTitle>
                    <CardDescription className="mt-2 text-sm text-muted-foreground flex-grow">{description}</CardDescription>
                </Card>
            </motion.div>
        </Link>
    );
}

const howItWorksSteps = [
    {
        icon: Search,
        title: "1. Describe Your Needs",
        description: "Use our AI-powered tool to describe your project requirements, goals, and technology needs."
    },
    {
        icon: Sparkles,
        title: "2. Get AI-Powered Matches",
        description: "Our system analyzes your request and matches you with a curated list of vetted service providers."
    },
    {
        icon: Handshake,
        title: "3. Connect with Top Providers",
        description: "Review profiles, compare solutions, and initiate contact to start your project."
    }
];


export default function HomePage() {
  const firestore = useFirestore();
  const { user, profile } = useUser();
  const [isHeroEditDialogOpen, setIsHeroEditDialogOpen] = useState(false);
  const [isPartnerEditDialogOpen, setIsPartnerEditDialogOpen] = useState(false);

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
  const isLoading = isLoadingCategories || isLoadingTestimonials || isLoadingHero || isLoadingPartner;

  return (
    <div className="relative flex flex-col gap-16 md:gap-24">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground">
                Intelligence that Connects IT Buyers and Sellers
              </h1>
              <p className="max-w-xl mt-4 text-muted-foreground text-lg">
                Your dedicated marketplace for sourcing and providing high-quality technology solutions.
                Connect with experts and grow your business.
              </p>
            </div>
            <div className="relative h-64 md:h-[450px] w-full">
              {isLoadingHero ? <Skeleton className="h-full w-full"/> : (
                <>
                  <Image 
                    src={heroContent.imageUrl} 
                    alt={heroContent.imageHint} 
                    fill 
                    className="object-cover"
                    data-ai-hint={heroContent.imageHint}
                    priority
                  />
                  {isUserAdmin && (
                    <Button onClick={() => setIsHeroEditDialogOpen(true)} className="absolute top-2 right-2 z-10" size="sm">
                      <Edit className="mr-2 h-4 w-4" /> Edit
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="py-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="transition-all hover:scale-105">
                <Link href="/commerce">
                  <ShoppingCart className="mr-2" /> Browse Marketplace
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="transition-all hover:scale-105 hover:bg-accent">
                <Link href="/match">
                  <Sparkles className="mr-2" /> Find a Provider
                </Link>
              </Button>
            </div>
        </Card>
      </motion.section>

      {/* Featured Categories Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Explore Our Marketplace</h2>
            <p className="text-muted-foreground mt-2">Find expert solutions across a wide range of IT categories.</p>
        </div>
        {isLoadingCategories ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-48" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((category, i) => (
                <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                    <CategoryCard category={category as {name: string, icon: string}} />
                </motion.div>
            ))}
          </div>
        )}
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-2">A streamlined process to connect you with the right technology partner.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            {howItWorksSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                    <motion.div 
                        key={step.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="border-2 border-primary/20 bg-card p-6 rounded-full mb-4">
                            <Icon className="h-10 w-10 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold">{step.title}</h3>
                        <p className="text-muted-foreground mt-2">{step.description}</p>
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
      >
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Trusted by Industry Leaders</h2>
            <p className="text-muted-foreground mt-2">Hear what our customers are saying about Letnix.</p>
        </div>
         {isLoadingTestimonials ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-52" />)}
            </div>
          ) : (
          <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, i) => (
                  <motion.div
                      key={(testimonial as Testimonial).id || i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                      <Card className="flex flex-col h-full">
                          <CardContent className="pt-6 flex-grow">
                              <p className="italic text-muted-foreground">&quot;{testimonial.testimonial}&quot;</p>
                          </CardContent>
                          <CardHeader className="flex-row items-center gap-4">
                              <Avatar className="h-12 w-12 border">
                                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                  <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div>
                                  <CardTitle className="text-base">{testimonial.name}</CardTitle>
                                  <CardDescription>{testimonial.title}</CardDescription>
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
      >
        <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12">
                     <h2 className="text-3xl font-bold">Become a Letnix Partner</h2>
                     <p className="text-muted-foreground mt-4 max-w-xl">Are you an IT service provider looking to expand your reach? Join our network to connect with high-intent clients and grow your business.</p>
                     <div className="mt-8">
                        <Button asChild size="lg">
                            <Link href="/listings/create">
                                <UserPlus className="mr-2" /> Join the Marketplace
                            </Link>
                        </Button>
                     </div>
                </div>
                <div className="relative h-64 md:h-full w-full min-h-[250px] order-first md:order-last">
                    {isLoadingPartner ? <Skeleton className="h-full w-full"/> : (
                      <>
                        <Image 
                            src={partnerContent.imageUrl}
                            alt={partnerContent.imageHint}
                            fill
                            className="object-cover"
                            data-ai-hint={partnerContent.imageHint}
                        />
                         {isUserAdmin && (
                           <Button onClick={() => setIsPartnerEditDialogOpen(true)} className="absolute top-2 right-2 z-10" size="sm">
                             <Edit className="mr-2 h-4 w-4" /> Edit
                           </Button>
                        )}
                      </>
                    )}
                </div>
            </div>
        </Card>
      </motion.section>

      {isUserAdmin && (
        <>
          <ImageEditDialog
            isOpen={isHeroEditDialogOpen}
            onOpenChange={setIsHeroEditDialogOpen}
            contentId="heroImage"
            title="Main Hero Image"
            currentImageUrl={heroContent.imageUrl}
            currentImageHint={heroContent.imageHint}
          />
          <ImageEditDialog
            isOpen={isPartnerEditDialogOpen}
            onOpenChange={setIsPartnerEditDialogOpen}
            contentId="partnerCtaImage"
            title="Partner CTA Image"
            currentImageUrl={partnerContent.imageUrl}
            currentImageHint={partnerContent.imageHint}
          />
        </>
      )}
    </div>
  );
}
