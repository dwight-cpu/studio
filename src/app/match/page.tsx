
'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Loader2, Sparkles, AlertCircle, Star, MessageSquare, Briefcase, Award, KeyRound } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { findMatchingProviders, RecommendedService } from './action';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { CartControls } from '@/components/cart-controls';
import type { CartItem, Service } from '@/lib/types';
import { categoryDetails } from '@/lib/category-data';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { ComparisonToolbar } from '@/components/comparison-toolbar';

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
        <div className="relative h-12 w-12 flex-shrink-0 rounded-full overflow-hidden border-2 border-background bg-white shadow-md">
            {logoUrl ? (
                <Image
                    src={logoUrl}
                    alt={name}
                    fill
                    className="object-contain p-1"
                />
            ) : (
                <div className="h-full w-full flex items-center justify-center bg-muted">
                    <span className="text-[10px] font-bold text-center text-primary">{name.slice(0, 3)}</span>
                </div>
            )}
        </div>
    );
}

function RecommendationCard({ recommendation, onSelect, isSelected, selectionDisabled }: { recommendation: RecommendedService, onSelect: () => void, isSelected: boolean, selectionDisabled: boolean }) {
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
    <Card className="flex flex-col h-full overflow-hidden">
        <div className="relative h-40 w-full">
            <Image 
                src={service.imageUrl} 
                alt={service.title} 
                fill 
                className="object-cover" 
                data-ai-hint={service.imageHint}
            />
            <div className="absolute top-2 right-2">
                <ProviderLogo name={service.seller.name} logoPath={service.logoPath} />
            </div>
        </div>
        <CardHeader>
            <CardTitle className="text-lg">{service.title}</CardTitle>
            <CardDescription>by {service.seller.name}</CardDescription>
            <div className="flex items-center gap-2 pt-1">
                <Star className="h-4 w-4 text-primary fill-primary" />
                <span className="font-bold">{service.rating}</span>
                <span className="text-sm text-muted-foreground">({service.reviews} reviews)</span>
            </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
             <div>
                <p className="text-sm font-semibold mb-1">Match Score: {Math.round(matchScore * 100)}%</p>
                <Progress value={matchScore * 100} />
             </div>
             <div>
                <p className="text-sm font-semibold">Reason:</p>
                <p className="text-sm text-muted-foreground line-clamp-3">{reason}</p>
             </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 items-stretch">
            <div className="flex flex-col sm:flex-row gap-2">
                <CartControls item={cartItem} />
                 <Button asChild variant="secondary" size="sm" className="w-full flex-grow">
                    <Link href={`/dashboard/messages?recipient=${service.seller.id}`}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Chat
                    </Link>
                </Button>
            </div>
             <Button asChild variant="outline" size="sm" className="w-full">
                <Link href={`/services/${service.id}`}>View Details</Link>
            </Button>
             <div className="flex items-center space-x-2 pt-2 border-t w-full mt-2">
                <Checkbox
                    id={`compare-${service.id}`}
                    onCheckedChange={onSelect}
                    checked={isSelected}
                    disabled={selectionDisabled && !isSelected}
                />
                <label
                    htmlFor={`compare-${service.id}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    Compare
                </label>
            </div>
        </CardFooter>
    </Card>
  )
}

export default function MatchPage() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendedService[] | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<Service[]>([]);
  const router = useRouter();
  const { toast } = useToast();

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
  
  const hasMoreRecommendations = recommendations && recommendations.length > 3;
  const displayedRecommendations = isExpanded ? recommendations : recommendations?.slice(0, 3);
  const hiddenCount = recommendations ? recommendations.length - 3 : 0;

  const handleSelectService = (service: Service) => {
    const isSelected = selectedForComparison.some(s => s.id === service.id);

    if (isSelected) {
        setSelectedForComparison(selectedForComparison.filter(s => s.id !== service.id));
    } else {
        if (selectedForComparison.length >= 4) {
            toast({
                variant: 'destructive',
                title: 'Selection Limit Reached',
                description: 'You can compare a maximum of 4 services.'
            });
            return;
        }
        setSelectedForComparison([...selectedForComparison, service]);
    }
  };
  
  const handleCompare = () => {
    const ids = selectedForComparison.map(s => s.id).join(',');
    router.push(`/compare?ids=${ids}`);
  };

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
                                <FormLabel className="flex items-center gap-2">
                                    <Briefcase className="h-4 w-4 text-primary" />
                                    Service Category
                                </FormLabel>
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
                                <FormLabel className="flex items-center gap-2">
                                    <Award className="h-4 w-4 text-primary" />
                                    Required Expertise
                                </FormLabel>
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
                                <FormLabel className="flex items-center gap-2">
                                    <KeyRound className="h-4 w-4 text-primary" />
                                    Primary Keyword
                                </FormLabel>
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
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {displayedRecommendations?.map(rec => (
                        <RecommendationCard 
                            key={rec.id} 
                            recommendation={rec}
                            onSelect={() => handleSelectService(rec)}
                            isSelected={selectedForComparison.some(s => s.id === rec.id)}
                            selectionDisabled={selectedForComparison.length >= 4 && !selectedForComparison.some(s => s.id === rec.id)}
                        />
                    ))}
                </div>
                {hasMoreRecommendations && (
                    <div className="text-center pt-4">
                        <Button variant="secondary" onClick={() => setIsExpanded(!isExpanded)}>
                            {isExpanded ? 'Show Less' : `Show ${hiddenCount} More Provider${hiddenCount > 1 ? 's' : ''}`}
                        </Button>
                    </div>
                )}
            </div>
        )}
        <ComparisonToolbar 
            selectedServices={selectedForComparison}
            onCompare={handleCompare}
            onClear={() => setSelectedForComparison([])}
        />
    </div>
  );
}
