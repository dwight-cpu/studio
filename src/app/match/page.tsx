'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Loader2, Sparkles, AlertCircle, Star, MessageSquare } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { findMatchingProviders, RecommendedService } from './action';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';
import { categoryDetails } from '@/lib/category-data';

const formSchema = z.object({
  serviceCategory: z.string().min(1, "Please select a service category."),
  expertise: z.string().min(1, "Please select a required expertise."),
  keywords: z.string().min(1, "Please select a primary keyword."),
  projectDescription: z.string().optional(),
});

type MatchFormValues = z.infer<typeof formSchema>;

function ProviderLogo({ name, logoPath }: { name: string, logoPath: string }) {
    const logoUrl = useStorageUrl(logoPath);
    return (
        <div className="relative h-20 w-20 flex-shrink-0">
            {logoUrl ? (
                <Image
                    src={logoUrl}
                    alt={name}
                    fill
                    className="object-contain rounded-md border bg-white p-1"
                />
            ) : (
                <div className="h-20 w-20 flex items-center justify-center rounded-md border bg-muted">
                    <span className="text-xs font-bold text-center text-primary">{name}</span>
                </div>
            )}
        </div>
    );
}

function RecommendationCard({ recommendation }: { recommendation: RecommendedService }) {
  const { matchScore, reason, ...service } = recommendation;
  const cartItem: CartItem = {
      id: service.id,
      name: service.title,
      provider: service.seller.name,
      price: service.price,
      quantity: 1,
      logoPath: service.logoPath,
      logoHint: service.logoHint,
  };
  return (
    <Card className="overflow-hidden">
        <div className="grid md:grid-cols-3">
             <div className="relative h-48 md:h-full w-full min-h-[150px]">
                <Image 
                    src={service.imageUrl} 
                    alt={service.title} 
                    fill 
                    className="object-cover" 
                    data-ai-hint={service.imageHint}
                />
            </div>
            <div className="md:col-span-2">
                <CardHeader>
                    <div className="flex items-start gap-4">
                        <ProviderLogo name={service.seller.name} logoPath={service.logoPath} />
                        <div className="flex-1">
                            <CardTitle>{service.title}</CardTitle>
                            <CardDescription>by {service.seller.name}</CardDescription>
                            <div className="flex items-center gap-2 mt-1">
                                <Star className="h-4 w-4 text-primary fill-primary" />
                                <span className="font-bold">{service.rating}</span>
                                <span className="text-sm text-muted-foreground">({service.reviews} reviews)</span>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div>
                        <p className="text-sm font-semibold mb-1">Match Score: {Math.round(matchScore * 100)}%</p>
                        <Progress value={matchScore * 100} />
                     </div>
                     <div>
                        <p className="text-sm font-semibold">Reason for Recommendation:</p>
                        <p className="text-sm text-muted-foreground">{reason}</p>
                     </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row gap-2 items-stretch">
                    <CartControls item={cartItem} />
                    <Button asChild variant="secondary" className="w-full sm:w-auto">
                        <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Chat with Seller
                        </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full sm:w-auto">
                        <Link href={`/services/${service.id}`}>View Details</Link>
                    </Button>
                </CardFooter>
            </div>
        </div>
    </Card>
  )
}

export default function MatchPage() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendedService[] | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const categories = Object.keys(categoryDetails).sort();
  
  const keywordsByCategory = Object.entries(categoryDetails).reduce(
    (acc, [category, details]) => {
      acc[category] = details.keywords;
      return acc;
    },
    {} as Record<string, string[]>
  );

  const expertiseByCategory = Object.entries(categoryDetails).reduce(
    (acc, [category, details]) => {
      acc[category] = details.expertise;
      return acc;
    },
    {} as Record<string, string[]>
  );

  const form = useForm<MatchFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        serviceCategory: '',
        expertise: '',
        keywords: '',
        projectDescription: ''
    }
  });

  const selectedCategory = form.watch('serviceCategory');

  async function onSubmit(values: MatchFormValues) {
    setError(null);
    setRecommendations(null);
    setIsExpanded(false);
    startTransition(async () => {
      const result = await findMatchingProviders(values);
      if (result.error) {
        setError(result.error);
      } else if (result.recommendations) {
        setRecommendations(result.recommendations);
      }
    });
  }
  
  const hasMoreRecommendations = recommendations && recommendations.length > 4;
  const displayedRecommendations = isExpanded ? recommendations : recommendations?.slice(0, 4);
  const hiddenCount = recommendations ? recommendations.length - 4 : 0;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Sparkles className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Find Technology Partners</h1>
          <p className="text-muted-foreground mt-1">
            Describe your project needs to get matched with the right service providers.
          </p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle>Describe Your Project</CardTitle>
            <CardDescription>Fill out the form below, and we'll match you with the best providers for your needs.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                    <FormField
                        control={form.control}
                        name="serviceCategory"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Service Category</FormLabel>
                                <Select onValueChange={(value) => {
                                    field.onChange(value);
                                    form.setValue('keywords', '');
                                    form.setValue('expertise', '');
                                }} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select a category..." /></SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {categories.map(category => (
                                        <SelectItem key={category} value={category}>{category}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="expertise"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Required Expertise</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                                    <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select expertise..." /></SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {(expertiseByCategory[selectedCategory] || []).map(expertise => (
                                        <SelectItem key={expertise} value={expertise}>{expertise}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="keywords"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Primary Keyword</FormLabel>
                                 <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                                    <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select a keyword..." /></SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {(keywordsByCategory[selectedCategory] || []).map(keyword => (
                                        <SelectItem key={keyword} value={keyword}>{keyword}</SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                 <FormField
                    control={form.control}
                    name="projectDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Project Description (Optional)</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Describe your project, goals, and any specific requirements..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Find Providers
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

        {isPending && (
            <div className="flex flex-col items-center justify-center text-center gap-4 p-8">
                <Loader2 className="h-12 w-12 text-primary animate-spin" />
                <h3 className="text-xl font-semibold">Finding Matches...</h3>
                <p className="text-muted-foreground">Our AI is analyzing your needs to find the best providers.</p>
            </div>
        )}

        {error && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>No Matches Found</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {recommendations && (
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <Sparkles className="text-primary h-6 w-6" />
                    <h2 className="text-2xl font-bold">Your Top Matches</h2>
                </div>
                {displayedRecommendations?.map(rec => (
                    <RecommendationCard key={rec.id} recommendation={rec} />
                ))}
                {hasMoreRecommendations && (
                    <div className="text-center pt-4">
                        <Button variant="secondary" onClick={() => setIsExpanded(!isExpanded)}>
                            {isExpanded ? 'Show Less' : `Show ${hiddenCount} More Provider${hiddenCount > 1 ? 's' : ''}`}
                        </Button>
                    </div>
                )}
            </div>
        )}
    </div>
  );
}
