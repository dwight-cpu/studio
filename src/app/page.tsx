
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Briefcase, Sparkles, Zap } from 'lucide-react';
import { allGeneratedServices } from '@/lib/providers';
import Image from 'next/image';
import type { Service } from '@/lib/types';
import { useUser } from '@/firebase';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { Skeleton } from '@/components/ui/skeleton';

function ServiceImage({ service }: { service: Service }) {
  const url = useStorageUrl(service.logoPath);

  if (!url) {
    return (
      <div className="relative h-48 w-full flex items-center justify-center p-4">
        <Skeleton className="h-24 w-48" />
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full">
      <Image
        src={url}
        alt={service.title}
        width={240}
        height={160}
        className="object-contain p-4 h-full w-full"
      />
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl">
      <CardHeader className="p-0">
        <ServiceImage service={service} />
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <p className="text-sm text-primary font-semibold">{service.category}</p>
        <CardTitle className="mt-1 text-lg font-bold line-clamp-2">{service.title}</CardTitle>
        <div className="mt-auto pt-4">
            <Link href={`/services/${service.id}`} className="w-full" passHref>
                <Button className="w-full" variant="secondary">
                    View Service <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const { user, isUserLoading } = useUser();
  const services = allGeneratedServices;

  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {/* Hero Section */}
      <section className="bg-card p-4 sm:p-8 rounded-xl shadow-lg border">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground">
                Find IT Solutions that meet your business needs
                </h1>
                <p className="max-w-2xl mx-auto md:mx-0 mt-4 text-muted-foreground text-lg">
                Your dedicated marketplace for sourcing and providing high-quality technology solutions.
                Connect with experts and grow your business.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href="/services">
                    <Briefcase className="mr-2" /> Browse Technology Services
                    </Link>
                </Button>
                </div>
            </div>
            <div className="relative h-64 md:h-full w-full rounded-lg overflow-hidden min-h-[250px]">
                 <Image src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1784&auto=format&fit=crop" alt="Business team collaborating" fill className="object-cover" data-ai-hint="business team women" />
            </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section>
          <h2 className="text-3xl font-bold text-center mb-8">Why Letnix IT Marketplace?</h2>
          <div className="grid md:grid-cols-3 gap-8">
              <Card>
                  <CardHeader>
                      <div className="flex justify-center mb-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                            <Zap className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <CardTitle className="text-center">Efficient Matching</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-center text-muted-foreground">Our AI-powered tools connect you with the perfect service provider or client in minutes, not days.</p>
                  </CardContent>
              </Card>
               <Card>
                  <CardHeader>
                        <div className="flex justify-center mb-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <Briefcase className="h-8 w-8 text-primary" />
                            </div>
                        </div>
                      <CardTitle className="text-center">Curated Professionals</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-center text-muted-foreground">Access a network of vetted IT experts and agencies with proven track records of success.</p>
                  </CardContent>
              </Card>
               <Card>
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                        <div className="bg-primary/10 p-3 rounded-full">
                            <Sparkles className="h-8 w-8 text-primary" />
                        </div>
                    </div>
                      <CardTitle className="text-center">Streamlined Workflow</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-center text-muted-foreground">From service requests to contract initiation, manage your entire process on one platform.</p>
                  </CardContent>
              </Card>
          </div>
      </section>


      {/* Featured Services Section */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Services</h2>
          <Button variant="link" asChild>
            <Link href="/services">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.slice(0, 4).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}
