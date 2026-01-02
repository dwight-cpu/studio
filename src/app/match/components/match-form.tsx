
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { findMatchingServices, MatchServiceOutput } from '../action';
import { Loader, Star, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  projectNeeds: z.string().min(20, "Please provide more details about your project needs."),
  serviceCategory: z.string().min(3, "Service category is required."),
  keywords: z.string().min(3, "Please provide some keywords."),
  expertise: z.string().min(3, "Required expertise is needed."),
  userRatingsWeight: z.number().min(0).max(1),
});

type FormValues = z.infer<typeof formSchema>;

export function MatchForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<MatchServiceOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const serviceCategories = [
      "Connectivity",
      "Security Services",
      "Unified Communications",
      "POTS Replacement",
      "Cloud Solutions",
      "Data Analytics",
      "IT Support",
      "Mobile Development"
  ]

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectNeeds: "",
      serviceCategory: "",
      keywords: "",
      expertise: "",
      userRatingsWeight: 0.5,
    },
  });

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
                name="projectNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Needs</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe your project in detail..." rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                          {serviceCategories.map(category => (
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
                    <FormControl>
                      <Input placeholder="e.g., SD-WAN, MSSP, CCaaS, Cloud Migration" {...field} />
                    </FormControl>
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
                    <FormControl>
                      <Input placeholder="e.g., PCI Compliance, Azure Architecture, iOS Dev" {...field} />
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
                    <FormLabel>User Ratings Weight: {field.value * 100}%</FormLabel>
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
            <div className="flex justify-center items-center h-64">
                <Loader className="h-8 w-8 animate-spin text-primary"/>
            </div>
        )}
        {error && <p className="text-destructive">{error}</p>}
        {results && results.matchedProviders.length > 0 && (
          <div className="space-y-4">
            {results.matchedProviders.map(provider => (
              <Card key={provider.providerId}>
                <CardContent className="p-4 flex justify-between items-center gap-4">
                  <div className='flex-1'>
                    <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{provider.providerName}</h3>
                        <Link href={provider.providerUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            <LinkIcon className="h-4 w-4" />
                        </Link>
                    </div>
                    <p className="text-sm text-muted-foreground">Match Score: {(provider.matchScore * 100).toFixed(0)}%</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-primary fill-primary" />
                      <span className="font-bold">{provider.userRating.toFixed(1)}</span>
                    </div>
                    <Button asChild variant="secondary" size="sm">
                      <Link href="/commerce">Go to Commerce</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        {results && results.matchedProviders.length === 0 && !isSubmitting && (
            <p className="text-muted-foreground">No providers found matching your criteria.</p>
        )}
        {!results && !isSubmitting && !error && (
            <p className="text-muted-foreground">Results will be displayed here.</p>
        )}
      </div>
    </div>
  );
}
