'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Briefcase, Handshake, Search, Sparkles, Globe, Shield, Headset, ShieldAlert, Server, UserPlus, ShoppingCart, Phone } from 'lucide-react';
import { categoryIconMap } from '@/lib/category-icons';
import { categoryDetails } from '@/lib/category-data';
import { motion } from 'framer-motion';

const featuredCategories = [
    { name: 'SD-WAN', icon: 'Globe' },
    { name: 'Cloud Security Services (SSE)', icon: 'Shield' },
    { name: 'Contact Center', icon: 'Headset' },
    { name: 'Managed Detection and Response (MDR)', icon: 'ShieldAlert' },
    { name: 'Data Center Services', icon: 'Server' },
    { name: 'VoIP Solutions', icon: 'Phone' },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "IT Director, Innovate Corp",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
    imageHint: "professional woman portrait",
    testimonial: "Letnix's marketplace transformed how we source IT services. The AI matchmaking connected us with the perfect partner for our SD-WAN deployment, saving us weeks of research."
  },
  {
    name: "David Lee",
    title: "CTO, NextGen Solutions",
    avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop",
    imageHint: "male executive portrait",
    testimonial: "The platform's intuitive design and powerful search capabilities made it easy to find the exact security solution we needed. A fantastic resource for any IT professional."
  },
  {
    name: "Jessica Rodriguez",
    title: "Operations Manager, Global Logistics",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    imageHint: "female executive portrait",
    testimonial: "As a partner, Letnix has been a game-changer for our business. We've gained access to qualified leads that we wouldn't have found otherwise. The platform is a true growth engine."
  }
];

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
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground">
          Intelligence that Connects IT Buyers and Sellers
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground text-lg">
          Your dedicated marketplace for sourcing and providing high-quality technology solutions.
          Connect with experts and grow your business.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <Button asChild size="lg" className="w-full">
            <Link href="/commerce">
              <ShoppingCart className="mr-2" /> Browse Marketplace
            </Link>
          </Button>
          <Button asChild size="lg" className="w-full">
            <Link href="/match">
              <Sparkles className="mr-2" /> Find a Provider
            </Link>
          </Button>
        </div>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((category, i) => (
                <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                    <CategoryCard category={category} />
                </motion.div>
            ))}
        </div>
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
        <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
                <motion.div
                    key={testimonial.name}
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
      </motion.section>

      {/* Partner Call-to-Action */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="bg-card border rounded-lg p-8 md:p-12"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                 <h2 className="text-3xl font-bold">Become a Letnix Partner</h2>
                 <p className="text-muted-foreground mt-4">Are you an IT service provider looking to expand your reach? Join our network to connect with high-intent clients and grow your business.</p>
            </div>
            <div className="flex justify-center md:justify-end">
                 <Button asChild size="lg">
                    <Link href="/listings/create">
                        <UserPlus className="mr-2" /> Join the Marketplace
                    </Link>
                </Button>
            </div>
        </div>
      </motion.section>
    </div>
  );
}
