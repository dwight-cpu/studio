
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, ArrowRight, Star, AlertCircle, Sparkles } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { categoryDetails } from '@/lib/category-data';
import { findMatchingProviders, type RecommendedService } from '../action';
import { Progress } from '@/components/ui/progress';
import { CartControls } from '@/components/cart-controls';
import type { CartItem } from '@/context/cart-context';

const formSchema = z.object({
  projectDescription: z.string().optional(),
  serviceCategory: z.string({ required_error: 'Please select a service category.' }),
  expertise: z.string({ required_error: 'Please select a required expertise.' }),
  keywords: z.string({ required_error: 'Please select a keyword.' }),
});

type FormValues = z.infer<typeof formSchema>;

const serviceCategories = Object.keys(categoryDetails).sort();

function ResultSkeleton() {
  return (
      <Card className="flex flex-col">
          <CardHeader>
              <Skeleton className="h-40 w-full rounded-md" />
          </CardHeader>
          <CardContent className="space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-12 w-full" />
          </CardContent>
          <CardFooter>
               <Skeleton className="h-10 w-full" />
          </CardFooter>
      </Card>
  );
}

export function MatchForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<RecommendedService[]>([]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectDescription: '',
      keywords: '',
    },
  });

  const selectedCategory = form.watch('serviceCategory');
  const expertiseOptions = selectedCategory ? categoryDetails[selectedCategory]?.expertise.sort() : [];
  const keywordOptions = selectedCategory ? categoryDetails[selectedCategory]?.keywords.sort() : [];
  
  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setResults([]);

    const payload = {
        ...values,
        projectDescription: values.projectDescription || undefined,
    };
    
    const response = await findMatchingProviders(payload);

    if (response.error) {
      setError(response.error);
    } else if (response.recommendations) {
      setResults(response.recommendations);
    } else {
       setError('An unknown error occurred. The server returned an empty response.');
    }
    
    setIsLoading(false);
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle>Describe Your Project</CardTitle>
            <CardDescription>Fill in the details below, and our AI will find the best providers for your needs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="serviceCategory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {serviceCategories.map((category) => (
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
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords / Technologies</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!selectedCategory}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={selectedCategory ? "Select a keyword" : "Choose a category first"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {keywordOptions.map((keyword) => (
                            <SelectItem key={keyword} value={keyword}>{keyword}</SelectItem>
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
                      <FormLabel>Expertise Required</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!selectedCategory}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={selectedCategory ? "Select expertise" : "Choose a category first"} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {expertiseOptions.map((expertise) => (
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
                  name="projectDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Description (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., 'We need to migrate our on-premise servers to a hybrid cloud environment...'" {...field} rows={5} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Analyzing...' : 'Find Matches'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2 space-y-6">
        <h2 className="text-2xl font-bold">AI-Powered Recommendations</h2>
        {isLoading && (
            <div className="grid sm:grid-cols-2 gap-6">
                <ResultSkeleton />
                <ResultSkeleton />
                <ResultSkeleton />
                <ResultSkeleton />
            </div>
        )}
        {error && (
             <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Matching Failed</AlertTitle>
                <AlertDescription>
                    {error}
                </AlertDescription>
            </Alert>
        )}
        {!isLoading && !error && results.length === 0 && (
             <Card className="flex flex-col items-center justify-center p-8 text-center">
                 <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
                 <h3 className="text-xl font-semibold">Ready to Find Your Match</h3>
                 <p className="text-muted-foreground mt-2">Fill out the form to get started. Your personalized provider recommendations will appear here.</p>
             </Card>
        )}
        {results.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-6">
            {results.map((service) => {
              const serviceAsCartItem: CartItem = {
                  id: service.id,
                  name: service.title,
                  provider: service.seller.name,
                  price: service.price,
                  quantity: 1,
                  imageUrl: service.imageUrl,
                  imageHint: service.imageHint,
              };
              return (
              <Card key={service.id} className="flex flex-col">
                <CardHeader>
                  <div className="relative h-40 w-full">
                    <Image src={service.imageUrl} alt={service.title} fill className="rounded-md object-cover" data-ai-hint={service.imageHint} />
                  </div>
                  <CardTitle className="pt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                       <p className="text-sm font-semibold text-primary">AI Match Score</p>
                       <p className="text-sm font-bold">{Math.round(service.matchScore * 100)}%</p>
                    </div>
                    <Progress value={service.matchScore * 100} className="h-2"/>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">AI Recommendation</p>
                    <p className="text-sm text-muted-foreground mt-1">&quot;{service.reason}&quot;</p>
                  </div>
                </CardContent>
                <CardFooter className="flex-col items-start gap-3">
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    <span className="font-bold">{service.rating.toFixed(1)}</span>
                    <span className="text-muted-foreground">({service.reviews} reviews)</span>
                  </div>
                   <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2">
                      <CartControls item={serviceAsCartItem} />
                      <Button asChild className="w-full sm:w-auto">
                        <Link href={`/services/${service.id}`}>
                          View <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                </CardFooter>
              </Card>
            )})}
          </div>
        )}
      </div>
    </div>
  );
}
