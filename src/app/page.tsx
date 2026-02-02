'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Briefcase, Handshake, Search, Sparkles, Globe, Shield, Headset, ShieldAlert, Server, Phone, UserPlus, ShoppingCart } from 'lucide-react';
import { categoryIconMap } from '@/lib/category-icons';
import { categoryDetails } from '@/lib/category-data';

const featuredCategories = [
    { name: 'SD-WAN', icon: 'Globe' },
    { name: 'Cloud Security Services (SSE)', icon: 'Shield' },
    { name: 'Contact Center', icon: 'Headset' },
    { name: 'Managed Detection and Response (MDR)', icon: 'ShieldAlert' },
    { name: 'Data Center Services', icon: 'Server' },
    { name: 'VoIP Solutions', icon: 'Phone' },
];

function CategoryCard({ category }: { category: { name: string, icon: string } }) {
    const Icon = categoryIconMap[category.icon] || Globe;
    const details = categoryDetails[category.name];
    const description = details ? `${details.keywords.slice(0, 3).join(', ')}...` : 'Explore solutions';

    return (
        <Link href={`/services?category=${encodeURIComponent(category.name)}`} passHref>
            <Card className="group h-full flex flex-col items-center text-center p-6 transition-all duration-300 ease-in-out hover:bg-accent hover:-translate-y-2">
                <div className="bg-primary/10 p-4 rounded-full mb-4 group-hover:bg-primary transition-colors">
                    <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <CardTitle className="text-lg font-semibold">{category.name}</CardTitle>
                <CardDescription className="mt-2 text-sm text-muted-foreground flex-grow">{description}</CardDescription>
            </Card>
        </Link>
    );
}

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground">
          Intelligence that Connects IT Buyers and Sellers
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground text-lg">
          Your dedicated marketplace for sourcing and providing high-quality technology solutions.
          Connect with experts and grow your business.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <Button asChild size="lg" className="w-full">
            <Link href="/services">
              <Briefcase className="mr-2" /> Browse Services
            </Link>
          </Button>
          <Button asChild size="lg" className="w-full">
            <Link href="/match">
              <Sparkles className="mr-2" /> Find a Provider
            </Link>
          </Button>
          <Button asChild size="lg" className="w-full">
            <Link href="/commerce">
              <ShoppingCart className="mr-2" /> Commerce Space
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Categories Section */}
      <section>
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Explore Our Marketplace</h2>
            <p className="text-muted-foreground mt-2">Find expert solutions across a wide range of IT categories.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCategories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section>
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-2">A streamlined process to connect you with the right technology partner.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
                <div className="border-2 border-primary/20 bg-card p-6 rounded-full mb-4">
                    <Search className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">1. Describe Your Needs</h3>
                <p className="text-muted-foreground mt-2">Use our AI-powered tool to describe your project requirements, goals, and technology needs.</p>
            </div>
            <div className="flex flex-col items-center">
                <div className="border-2 border-primary/20 bg-card p-6 rounded-full mb-4">
                    <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">2. Get AI-Powered Matches</h3>
                <p className="text-muted-foreground mt-2">Our system analyzes your request and matches you with a curated list of vetted service providers.</p>
            </div>
            <div className="flex flex-col items-center">
                <div className="border-2 border-primary/20 bg-card p-6 rounded-full mb-4">
                    <Handshake className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">3. Connect with Top Providers</h3>
                <p className="text-muted-foreground mt-2">Review profiles, compare solutions, and initiate contact to start your project.</p>
            </div>
        </div>
      </section>

      {/* Partner Call-to-Action */}
      <section className="bg-card border rounded-lg p-8 md:p-12">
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
      </section>
    </div>
  );
}
