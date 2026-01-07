
"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { findMatchingServices, MatchServiceOutput } from '../action';
import { Loader, Star, Link as LinkIcon, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { categoryDetails } from '@/lib/category-data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  projectNeeds: z.string().min(10, "Please provide more details about your project needs."),
  serviceCategory: z.string().min(1, "Service category is required."),
  keywords: z.string().min(1, "Please select a keyword."),
  expertise: z.string().min(1, "Please select a required expertise."),
  userRatingsWeight: z.number().min(0).max(1),
});

type FormValues = z.infer<typeof formSchema>;

const categoryOptions = Object.keys(categoryDetails).sort((a, b) => a.localeCompare(b));

export function MatchForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<MatchServiceOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectNeeds: "",
      serviceCategory: undefined,
      keywords: undefined,
      expertise: undefined,
      userRatingsWeight: 0.5,
    },
  });

  const selectedCategory = form.watch("serviceCategory");

  useEffect(() => {
    // Reset keywords and expertise when category changes
    form.setValue("keywords", "");
    form.setValue("expertise", "");
  }, [selectedCategory, form]);

  const keywordsOptions = selectedCategory ? categoryDetails[selectedCategory]?.keywords || [] : [];
  const expertiseOptions = selectedCategory ? categoryDetails[selectedCategory]?.expertise || [] : [];

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    setError(null);
    setResults(null);
    
    const response = await findMatchingServices(values);
    
    if (response.success && response.data) {
      setResults(response.data);
    } else {
      setError(response.error || 'An unknown error occurred.');
    }
    
    setIsSubmitting(false);
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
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
                            <SelectValue placeholder="Select a service category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categoryOptions.map(category => (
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
                          <FormLabel>Keywords</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a keyword" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {keywordsOptions.map(keyword => (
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
                          <FormLabel>Required Expertise</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a required expertise" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {expertiseOptions.map(expertise => (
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
                name="projectNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Needs</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your project in detail... for example, 'I need a new phone system for 500 employees with international calling capabilities and CRM integration.'" rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="userRatingsWeight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Ratings Weight: {Math.round(field.value * 100)}%</FormLabel>
                    <FormControl>
                       <Slider
                        defaultValue={[field.value]}
                        min={0}
                        max={1}
                        step={0.1}
                        onValueChange={(value) => field.onChange(value[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                Find Providers
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Matching Providers</h2>
        {isSubmitting && (
            <div className="flex flex-col justify-center items-center h-full border rounded-md p-8">
                <Loader className="h-8 w-8 animate-spin text-primary"/>
                <p className="text-muted-foreground mt-4">AI is analyzing your request...</p>
                <p className="text-sm text-muted-foreground mt-1 text-center">This may take a moment. Please wait.</p>
            </div>
        )}
        {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Matching Failed</AlertTitle>
              <AlertDescription>
                {`UNKNOWN: ${error}`} Please try refining your search or try again later.
              </AlertDescription>
            </Alert>
        )}
        {results && results.matchedProviders.length > 0 && (
          <div className="space-y-4">
            {results.matchedProviders.map(provider => {
              const contractUrl = new URLSearchParams({
                id: provider.providerId,
                name: selectedCategory || "AI Recommended Service",
                provider: provider.providerName,
                price: '100', // Default price as AI doesn't provide it
                quantity: '1',
              });
              return (
              <Card key={provider.providerId}>
                <CardContent className="p-4 flex items-center gap-4">
                    <Image 
                        src={`https://picsum.photos/seed/${provider.providerId}/80/80`} 
                        alt={provider.providerName}
                        width={80}
                        height={80}
                        className="rounded-md"
                        data-ai-hint="company logo"
                    />
                  <div className='flex-1'>
                    <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{provider.providerName}</h3>
                        <Link href={provider.providerUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            <LinkIcon className="h-4 w-4" />
                        </Link>
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <p>Match:</p>
                          <p className="font-bold text-foreground">{(provider.matchScore * 100).toFixed(0)}%</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="w-4 h-4 text-primary fill-primary" />
                          <span className="font-bold text-foreground">{provider.userRating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Button asChild variant="secondary" size="sm">
                      <Link href={`/contract?${contractUrl.toString()}`}>Select Solution</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )})}
          </div>
        )}
        {results && results.matchedProviders.length === 0 && !isSubmitting && (
            <div className="flex flex-col justify-center items-center h-full border rounded-md p-8">
                <p className="text-muted-foreground font-semibold">No Providers Found</p>
                <p className="text-sm text-muted-foreground mt-2 text-center">Try adjusting your project needs or filters for a better match.</p>
            </div>
        )}
        {!results && !isSubmitting && !error && (
             <div className="flex flex-col justify-center items-center h-full border rounded-md p-8">
                <p className="text-muted-foreground">Your matching providers will appear here.</p>
             </div>
        )}
      </div>
    </div>
  );
}
